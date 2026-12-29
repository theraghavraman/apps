// Builds the page into dist/: node build.mjs
// Reads every app's releases from GitHub, so running it again is all an update takes.
// GITHUB_TOKEN is optional; without it GitHub allows about 60 requests an hour, enough for two runs.
import fs from 'node:fs';
import { groups, web } from './apps.mjs';
import { OWNER, SYSTEMS, esc, slim, day, newest, runsOn, getHTML, recentHTML } from './latest.mjs';

const apps = groups.flatMap((g) => g.apps);
const headers = { accept: 'application/vnd.github+json', 'user-agent': 'apps-page', ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };
async function api(path) {
  for (let i = 1; ; i++) {
    const r = await fetch(`https://api.github.com/repos/${OWNER}/${path}`, { headers }).catch((e) => ({ status: e.message }));
    if (r.ok) return r.json();
    if (i === 3 || r.status === 404 || r.status === 403) throw new Error(`GitHub answered ${r.status} for ${path}`);
    await new Promise((ok) => setTimeout(ok, i * 1500));
  }
}
const now = new Date().toISOString();
const changed = async (repo) => (await api(`${repo}/commits?per_page=1`))[0].commit.committer.date;
const [states, webDates] = await Promise.all([
  Promise.all(apps.map(async ({ repo }) => { const [r, c] = await Promise.all([api(`${repo}/releases?per_page=20`), changed(repo)]); return [repo, { releases: slim(r), changed: c }]; })).then(Object.fromEntries),
  Promise.all(web.map((w) => changed(w.repo))),
]);

const picture = (a) => a.shot ? `<div class="art shot"><img src="img/${a.shot[0]}" alt="${esc(a.shot[1])}" width="1200" height="750" loading="lazy" decoding="async"></div>`
  : a.phones ? `<div class="art phones">${a.phones.map(([f, alt]) => `<img src="img/${f}" alt="${esc(alt)}" width="420" height="877" loading="lazy" decoding="async">`).join('')}</div>`
  : `<div class="art tiles" aria-hidden="true">${a.tiles.map(([n, x, y]) => `<b style="background:linear-gradient(135deg,${x},${y})">${n}</b>`).join('')}</div>`;
const facts = (a) => a.facts ? `<dl class="facts">${a.facts.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>` : '';
const links = (a) => a.links ? `<p class="see">${a.links.map(([t, u]) => `<a href="${u}">${esc(t)}</a>`).join('')}</p>` : '';
const card = (a) => `<article class="app${a.wide ? ' wide' : ''}" id="${a.repo}" data-on="${runsOn(a, states[a.repo])}" style="--g:${a.ground};--k:${a.ink};--a:${a.accent};--o:${a.on}">
<div class="say"><h3><a href="${a.site}">${esc(a.name)}</a></h3><p>${esc(a.line)}</p></div>
<div class="get">${getHTML(a, states[a.repo])}</div>
${facts(a)}${links(a)}${picture(a)}</article>`;

const filters = [['all', 'Everything'], ...Object.entries(SYSTEMS).filter(([k]) => k !== 'macintel'), ['browser', 'Browser']];
const small = Object.fromEntries(apps.map(({ repo, name, site, open, snap, button, runs, noVersion, icon }) => [repo, { repo, name, site, open, snap, button, runs, noVersion, icon }]));
const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
const code = fs.readFileSync(new URL('latest.mjs', import.meta.url), 'utf8').replace(/^export /gm, '') + fs.readFileSync(new URL('page.js', import.meta.url), 'utf8');
const url = `https://${OWNER}.github.io/apps/`;
const count = apps.length - 1; // without Ajar, which is a system rather than an app
const about = `${count} free apps for phone, computer and browser, and an operating system, always with the newest version to download.`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Apps by Raghav Raman</title>
<meta name="description" content="${about}">
<meta name="theme-color" content="#182d24">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="Apps by Raghav Raman"><meta property="og:description" content="${about}"><meta property="og:image" content="${url}img/share.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/icon.svg">
<link rel="preload" href="fonts/InstrumentSerif-Regular.woff2" as="font" type="font/woff2" crossorigin>
<style>${fs.readFileSync(new URL('page.css', import.meta.url), 'utf8')}</style>
</head>
<body>
<header class="hero"><div class="w">
<div class="hi"><h1>Apps by Raghav&nbsp;Raman</h1><p>${count} free apps for your phone, computer and browser, and an operating system for your PC. The source code of each is on GitHub.</p><p class="links"><a href="https://${OWNER}.github.io/the_raghav_raman/">Portfolio</a><a href="https://github.com/${OWNER}">GitHub</a></p></div>
<section class="new" aria-labelledby="new"><h2 id="new">Newest versions</h2><ol id="recent">${recentHTML(apps, states, now)}</ol><p id="checked" role="status">Checked with GitHub on ${day(now)}</p></section>
</div></header>
<main class="w">
<fieldset class="pick" id="pick"><legend>Show apps for</legend>${filters.map(([k, t]) => `<label><input type="radio" name="on" id="on-${k}" value="${k}"${k === 'all' ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
${groups.map((g) => `<section class="group"><h2>${g.title}</h2><div class="cards">${g.apps.map(card).join('\n')}</div></section>`).join('\n')}
<section class="group" id="web"><h2>More to open in your browser</h2><ul class="web">${web.map((w, i) => `<li><a href="${w.open}"><b>${esc(w.name)}</b><span>${esc(w.line)}</span><time datetime="${webDates[i]}">Changed ${day(webDates[i])}</time></a></li>`).join('')}</ul></section>
</main>
<footer><div class="w"><p>The Mac and Windows apps aren't signed with a paid certificate, so your computer may warn you the first time. Each app's own page says what to do.</p><a href="https://github.com/${OWNER}/apps">Source of this page</a></div></footer>
<script type="application/json" id="data">${json({ checked: now, apps: small, states })}</script>
<script type="module">${code}</script>
</body>
</html>
`;
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('static', 'dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
// The app pages read this copy when GitHub's own answer is out of reach. The hourly job compares it with the page online.
fs.writeFileSync('dist/releases.json', JSON.stringify({ checked: now, source: process.env.GITHUB_SHA ?? '', apps: states, web: webDates }));
for (const a of apps) { const n = newest(a.repo, states[a.repo].releases); console.log(a.name.padEnd(12), (n.version ?? '-').padEnd(7), Object.entries(n.files).map(([k, f]) => `${k}:${decodeURIComponent(f.url.split('/').pop())}`).join('  ')); }
