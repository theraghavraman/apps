// Finds the newest download for each system in a list of GitHub releases, and draws it.
// The build runs this file, and so does the page in the visitor's browser.
export const OWNER = 'theraghavraman';
export const SYSTEMS = { android: 'Android', mac: 'Mac', macintel: 'Mac (Intel)', windows: 'Windows', linux: 'Linux' };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const version = (tag) => tag.replace(/^\D+/, '');

/** GitHub's answer, cut down to what the page needs. Drafts and test versions are left out. */
export const slim = (list) => list.filter((r) => !r.draft && !r.prerelease)
  .sort((a, b) => b.published_at.localeCompare(a.published_at)).slice(0, 6)
  .map((r) => ({ tag: r.tag_name, date: r.published_at, files: r.assets.map((f) => [f.name, f.size]) }));

/** Which system a file is for, and how good a pick it is (0 is best). Other files give null. */
export function sort(name) {
  const n = name.toLowerCase(), arm = /arm64|aarch64/.test(n), intel = /x64|x86_64|amd64|intel/.test(n);
  if (/source|provenance|inventory|extension|-cli-|-web-/.test(n)) return null;
  if (n.endsWith('.apk')) return ['android', arm ? 0 : /armeabi|x86/.test(n) ? 3 : 1];
  if (n.endsWith('.dmg')) return [intel && !arm ? 'macintel' : 'mac', 0];
  if (n.endsWith('.msi') || n.endsWith('.exe')) return ['windows', (arm ? 5 : 0) + (/portable/.test(n) ? 2 : 0)];
  if (n.endsWith('.zip') && /mac|darwin/.test(n)) return ['mac', 4];
  if (n.endsWith('.zip') && /win/.test(n)) return ['windows', (arm ? 5 : 0) + 4];
  const linux = ['.appimage', '.deb', '.rpm', '.tar.gz'].findIndex((e) => n.endsWith(e));
  if (linux >= 0 && (linux < 3 || /linux/.test(n))) return ['linux', (arm ? 5 : 0) + linux];
  return null;
}

/** The newest version of an app and its best file per system. While a new release is still
    uploading, a system that is missing from it keeps the file from the release before. */
export function newest(repo, releases) {
  const files = {};
  let top = null;
  for (const r of releases) {
    const best = {};
    for (const [name, size] of r.files) {
      const s = sort(name);
      if (s && !(best[s[0]]?.rank <= s[1])) best[s[0]] = { rank: s[1], size, version: version(r.tag), url: `https://github.com/${OWNER}/${repo}/releases/download/${encodeURIComponent(r.tag)}/${encodeURIComponent(name)}` };
    }
    if (Object.keys(best).length) top ??= r;
    for (const k in best) files[k] ??= best[k];
  }
  top ??= releases[0];
  return { files, version: top && version(top.tag), date: top?.date };
}

const zone = { timeZone: 'Asia/Kolkata' };
export const day = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', ...zone });
const dayNumber = (d) => Math.round(Date.parse(new Date(d).toLocaleDateString('en-CA', zone)) / 864e5);
export const ago = (iso, now) => { const n = dayNumber(now) - dayNumber(iso); return n <= 0 ? 'Today' : n === 1 ? 'Yesterday' : n < 14 ? `${n} days ago` : day(iso); };
const mb = (bytes) => (bytes >= 1e7 ? Math.round(bytes / 1048576) : (bytes / 1048576).toFixed(1)) + ' MB';

/** Every way to get an app: its files, the Snap Store and the browser. */
export function ways(app, got) {
  const w = {};
  for (const k in SYSTEMS) if (got.files[k]) w[k] = { url: got.files[k].url, note: mb(got.files[k].size) + (got.files[k].version === got.version ? '' : `, version ${got.files[k].version}`) };
  if (w.mac && w.macintel) w.mac.note = `Apple silicon, ${w.mac.note}`;
  if (app.snap && !w.linux) w.linux = { url: `https://snapcraft.io/${app.snap}`, note: 'Snap Store' };
  if (app.open) w.browser = { url: app.open };
  return w;
}

/** The systems a card belongs to in the filter. */
export const runsOn = (app, state) => [...new Set([...(app.runs || []), ...Object.keys(ways(app, newest(app.repo, state.releases))).map((k) => (k === 'macintel' ? 'mac' : k))])].join(' ');

/** The version line and buttons on a card. `mine` is the visitor's own system, if known. */
export function getHTML(app, state, mine) {
  const got = newest(app.repo, state.releases), w = ways(app, got), keys = Object.keys(w);
  const first = w[mine] ? mine : w.browser ? 'browser' : keys[0];
  const name = (k) => k === 'browser' ? 'Open in the browser' : `Download for ${SYSTEMS[k]}`;
  const line = got.version && !app.noVersion ? `Version ${got.version}, ${day(got.date)}` : `Last change ${day(state.changed)}`;
  const main = first ? `<a class="main" href="${esc(w[first].url)}">${name(first)}${w[first].note ? ` <small>${esc(w[first].note)}</small>` : ''}</a>` : `<a class="main" href="${esc(app.site)}">${esc(app.button)}</a>`;
  const rest = keys.filter((k) => k !== first).map((k) => `<a href="${esc(w[k].url)}"${w[k].note ? ` title="${esc(w[k].note)}"` : ''}>${k === 'browser' ? 'Browser' : SYSTEMS[k]}</a>`);
  return `<p class="ver">${esc(line)}</p>${main}${rest.length ? `<p class="also">Also for ${rest.join(' ')}</p>` : ''}`;
}

/** The newest releases across all apps, for the list at the top. */
export function recentHTML(apps, states, now) {
  return apps.filter((a) => !a.noVersion).map((a) => ({ a, got: newest(a.repo, states[a.repo].releases) })).filter((x) => x.got.date)
    .sort((x, y) => y.got.date.localeCompare(x.got.date)).slice(0, 5)
    .map(({ a, got }) => `<li><a href="#${esc(a.repo)}"><img src="img/${esc(a.icon)}" width="52" height="52" alt=""><b>${esc(a.name)}</b><span>${esc(got.version)}</span><time datetime="${esc(got.date)}">${ago(got.date, now)}</time></a></li>`).join('');
}
