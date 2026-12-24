
// ---- In the visitor's browser ----
const $ = (id) => document.getElementById(id);
const { checked, apps, states } = JSON.parse($('data').textContent);
const ua = navigator.userAgent, touchMac = /Mac/.test(ua) && navigator.maxTouchPoints > 1;
const mine = /Android/.test(ua) ? 'android' : /iPhone|iPad/.test(ua) || touchMac ? 'ios' : /Mac/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'windows' : /Linux/.test(ua) ? 'linux' : '';

const drawCard = (repo) => {
  const card = $(repo);
  card.dataset.on = runsOn(apps[repo], states[repo]);
  card.querySelector('.get').innerHTML = getHTML(apps[repo], states[repo], mine);
};
const drawRecent = () => { $('recent').innerHTML = recentHTML(Object.values(apps), states, new Date()); };

const filter = () => {
  const on = document.querySelector('#pick input:checked').value;
  for (const c of document.querySelectorAll('.app')) c.hidden = on !== 'all' && !c.dataset.on.split(' ').includes(on);
  for (const g of document.querySelectorAll('.group:not(#web)')) g.hidden = !g.querySelector('.app:not([hidden])');
  $('web').hidden = on !== 'all' && on !== 'browser';
};
$('pick').addEventListener('change', filter);
// A link to a card that the filter hides shows everything again first.
$('recent').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && $(a.hash.slice(1)).hidden) { $('on-all').checked = true; filter(); } });

// The page is rebuilt every hour. For anything newer, ask GitHub which projects changed since,
// then look only at the releases of those.
let since = Date.parse(checked), last = 0;
const api = async (path) => { const r = await fetch('https://api.github.com/' + path); if (!r.ok) throw r.status; return r.json(); };
async function check() {
  if (Date.now() - last < 300000) return;
  last = Date.now();
  try {
    const repos = await api(`users/${OWNER}/repos?per_page=100&sort=pushed`);
    // Three hours of slack: the files of a release can arrive long after the push that started it.
    const moved = repos.filter((r) => apps[r.name] && Date.parse(r.pushed_at) > since - 108e5).map((r) => r.name);
    await Promise.all(moved.map(async (repo) => {
      const releases = slim(await api(`repos/${OWNER}/${repo}/releases?per_page=20`));
      if (JSON.stringify(releases) === JSON.stringify(states[repo].releases)) return;
      states[repo].releases = releases;
      drawCard(repo);
    }));
    drawRecent(); filter();
    since = last;
    $('checked').textContent = 'Checked with GitHub just now';
  } catch { /* GitHub is out of reach: the versions from the last build stay, with their date. */ }
}
for (const repo in apps) drawCard(repo);
drawRecent(); filter(); check();
document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
