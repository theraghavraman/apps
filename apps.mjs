// Every app on the page. Versions, dates and download links are not kept here: they come from GitHub.
//
// To add an app, copy a line and change it:
//   repo    the repository name on GitHub          site    where the app's name links to
//   open    address, if it runs in the browser     snap    name in the Snap Store, if it is there
//   button  text of the button while there is nothing to download yet; runs lists its systems for the filter
//   ground, ink, accent, on    card colour, text, button, text on the button
//   wide    true for a card as wide as the page; facts fills it with details, links adds links under them
const P = 'https://theraghavraman.github.io/';

export const groups = [
  { title: 'An operating system and a browser', apps: [
    { repo: 'ajar-os', name: 'Ajar', line: 'A whole operating system for the PC you already have. It opens Windows programs, apps from other Linux systems and almost any file.', site: P + 'ajar-os/', button: 'Get Ajar', wide: true,
      facts: [['Try it first', 'It starts from a USB stick. Nothing is installed until you say so.'], ['Your apps', 'Windows .exe and .msi, .deb, .rpm, AppImage, Flatpak, Android, and some Mac apps as an experiment.'], ['Your look', '14 desktops and 8 themes, each change easy to undo.'], ['Safe updates', 'If one goes wrong, restart and choose the version before.'], ['Needs', 'A 64-bit Intel or AMD PC, 40 GB of space and an 8 GB USB stick.'], ['Good to know', 'Tested in virtual machines only so far, so try a spare PC first.']],
      links: [['Install guide', 'https://github.com/theraghavraman/ajar-os/blob/main/INSTALL.md'], ['Known problems', 'https://github.com/theraghavraman/ajar-os/blob/main/KNOWN-PROBLEMS.md']],
      icon: 'icon-ajar.svg', shot: ['ajar-desktop.webp', 'The Ajar desktop, started from a USB stick, with its welcome window'], ground: '#14263a', ink: '#e8eef5', accent: '#ffd27a', on: '#14263a' },
    { repo: 'coggg', name: 'CoGgg', line: 'A small browser with its own engine. Click anything and it explains why it looks that way.', site: P + 'coggg/', wide: true,
      facts: [['Its own engines', 'One draws pages, one runs scripts. Both are written from scratch in Rust, without Chromium, WebKit or Gecko.'], ['Every day', 'Tabs, bookmarks, films, voice calls, passkeys, Chrome extensions and saving as PDF.'], ['Private', 'No account, no tracking, and cookies from third parties are always blocked.'], ['Good to know', 'No camera or sync yet. Keep your usual browser for banking.']],
      links: [['CoGgg JS, its JavaScript engine', P + 'coggg-js/']],
      icon: 'icon-coggg.svg', shot: ['coggg-inspect.webp', 'CoGgg showing which CSS rule won and how a box got its size'], ground: '#c9dcfb', ink: '#14223c', accent: '#1d4ed8', on: '#fff' },
  ] },
  { title: 'Data and developer tools', apps: [
    { repo: 'dataforge', name: 'DataForge', line: 'Draw a data pipeline, run it, and export it as SQL, PySpark or dbt.', site: P + 'dataforge/about/', open: P + 'dataforge/',
      icon: 'icon-dataforge.svg', shot: ['dataforge-preview.webp', 'A pipeline on the DataForge canvas with a preview of its rows'], ground: '#dfe5eb', ink: '#17212b', accent: '#a85802', on: '#fff' },
    { repo: 'etl-validation-toolkit', name: 'ETLGuard', line: 'Finds the bad rows in a CSV, Excel or API feed before they load.', site: P + 'etl-validation-toolkit/about/', open: P + 'etl-validation-toolkit/',
      icon: 'icon-etl.svg', shot: ['etl-validation-toolkit-rejected.webp', 'ETLGuard listing rejected rows with the reason for each'], ground: '#0b1019', ink: '#f3f6f9', accent: '#a9eb8e', on: '#0d1a0c' },
    // noVersion: ReData's one release is older than the version its page offers.
    { repo: 'redata', name: 'ReData', line: 'Copies tables, files and API data into DuckDB, reading only what changed.', site: P + 'redata/about/', open: P + 'redata/', noVersion: true,
      icon: 'icon-redata.svg', shot: ['redata-connections.webp', 'The connections page in ReData'], ground: '#ed7b39', ink: '#24170b', accent: '#24170b', on: '#fff3ea' },
    { repo: 'IDRA', name: 'IDRA', line: 'Records a desktop session on your computer and turns it into a clean dataset.', site: P + 'IDRA/', button: 'See how to run it',
      icon: 'icon-IDRA.webp', shot: ['IDRA-dashboard.webp', 'The recording overview in IDRA'], ground: '#0b0f17', ink: '#f1f5f9', accent: '#34d399', on: '#03150e' },
  ] },
  { title: 'Media and files', apps: [
    { repo: 'flexplayer', name: 'FlexPlayer', line: 'Plays your videos and music, and remembers where you stopped.', site: P + 'flexplayer/', snap: 'flexplayer',
      icon: 'icon-flexplayer.webp', shot: ['flexplayer-player.webp', 'FlexPlayer playing a colourful fractal video'], ground: '#0b0c10', ink: '#f4f5f7', accent: '#ffa33b', on: '#1d1000' },
    { repo: 'leafcog', name: 'Leafcog', line: 'Read, organize, fill in and comment on PDFs, and capture any part of a page.', site: P + 'leafcog/', snap: 'leafcog',
      icon: 'icon-leafcog.svg', shot: ['leafcog-viewer.webp', 'A PDF open in Leafcog with the tools beside it'], ground: '#1f4d3a', ink: '#f3f0e6', accent: '#e9c46a', on: '#1b2a14' },
    { repo: 'omni-suite', name: 'Omni Suite', line: '28 tools for PDFs, photos, video and more, all offline. For Android and Mac.', site: P + 'omni-suite/', button: 'See how to get it', runs: ['android', 'mac'],
      icon: 'icon-omni-suite.webp', tiles: [['PDF', '#e11d48', '#f97316'], ['Office', '#0891b2', '#2563eb'], ['Photo', '#db2777', '#f59e0b'], ['Image', '#8b5cf6', '#ec4899'], ['Video', '#dc2626', '#ea580c'], ['Audio', '#c026d3', '#f43f5e'], ['Ebook', '#db2777', '#7c3aed'], ['Data', '#2563eb', '#06b6d4']], ground: '#cde5e8', ink: '#0f1d2b', accent: '#0b6c74', on: '#fff' },
  ] },
  { title: 'Learn, play and unwind', apps: [
    { repo: 'wayword', name: 'Wayword', line: '13 languages from A1 to B2, one stop at a time.', site: P + 'wayword/',
      icon: 'icon-wayword.svg', phones: [['wayword-line.webp', 'A Wayword lesson map drawn as a train line'], ['wayword-welcome.webp', 'The Wayword welcome screen']], ground: '#d4145a', ink: '#fff', accent: '#ffc23c', on: '#3a0a1c' },
    { repo: 'sixfold', name: 'Sixfold', line: '61 short games across seven skills, for a few minutes a day.', site: P + 'sixfold/',
      icon: 'icon-sixfold.svg', phones: [['sixfold-today.webp', "Today's workout in Sixfold"], ['sixfold-thin-ice.webp', 'The Thin Ice memory game in Sixfold']], ground: '#123a42', ink: '#fff', accent: '#ffc940', on: '#17292d' },
    { repo: 'stillspace', name: 'Stillspace', line: 'Guided meditation, breathing, sleep sounds and a private journal.', site: P + 'stillspace/',
      icon: 'icon-stillspace.svg', phones: [['stillspace-today.webp', 'The Today screen in Stillspace'], ['stillspace-breathe.webp', 'A breathing exercise in Stillspace']], ground: '#2b6352', ink: '#fffefa', accent: '#ffe4a6', on: '#203c35' },
    { repo: 'riya', name: 'Riya', line: 'Chess with ten bots, 100,000 puzzles, twelve variants and lessons.', site: P + 'riya/download/', open: P + 'riya/', snap: 'riya',
      icon: 'icon-riya.svg', shot: ['riya-game.webp', 'A game against a bot in Riya'], ground: '#e0d1ea', ink: '#292338', accent: '#6b469c', on: '#fff' },
    { repo: 'mindgames', name: 'Mind Games', line: '54 puzzles, with sixteen kinds of Sudoku, logic grids and duels.', site: P + 'mindgames/about/', open: P + 'mindgames/', snap: 'mind-games',
      icon: 'icon-mindgames.svg', shot: ['mindgames-killer-sudoku.webp', 'A Killer Sudoku in Mind Games'], ground: '#ffe15a', ink: '#23262e', accent: '#23262e', on: '#fff' },
  ] },
];

// Smaller projects that only need a browser: repository, name, what it does.
export const web = [
  ['codeproof', 'CodeProof', 'Checks JavaScript, TypeScript or Python code in the tab, without uploading it.'],
  ['sandbox', 'Redmark Forge Sandbox', 'Small tools for hidden messages, encryption, file forensics and encoding.'],
  ['space', 'SPACE', 'Searches public space-mission catalogues and opens the files they use.'],
  ['solar-system-explorer', 'Solar System Explorer', 'A live model of the planets that you can turn and zoom.'],
  ['earth-atlas', 'Earth Atlas', 'A world atlas on a globe or flat map, with G20 and BRICS tabs. Loads about 18 MB.'],
  ['earth-map', 'Earth', 'A globe of plant cover, tectonic plates, the crust and the sea bed. Loads about 15 MB.'],
  ['cosmara', 'Cosmara', 'A universe simulator in 3D. Loads about 10 MB.'],
].map(([repo, name, line]) => ({ repo, name, line, open: P + repo + '/' }));
