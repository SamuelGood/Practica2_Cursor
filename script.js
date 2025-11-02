const buttons = document.querySelectorAll('.side-nav button');
const heroTitle = document.getElementById('heroTitle');
const heroSub = document.getElementById('heroSub');
const heroPromo = document.getElementById('heroPromo');
const releaseEntries = document.getElementById('releaseEntries');
const clientEntries = document.getElementById('clientEntries');
const goodsEntries = document.getElementById('goodsEntries');
const tickerText = document.getElementById('tickerText');

const modes = {
  launch: {
    title: 'Epic Motion. Pure Flash.',
    subtitle: 'Streaming direct from the neon mainframe · Dolby MIDI Surround',
    ticker: '★ HYPERPIXEL LAUNCH TRAILER — PRESS PLAY — FULL SCREEN RECOMMENDED — HYPERPIXEL LAUNCH TRAILER ★',
    heroState: 'launch',
    release: [
      '<strong>02·14·02</strong> — HyperPixel drops the <strong>CYBERWAVE ANTHOLOGY</strong>.',
      '<strong>02·20·02</strong> — Premiere of <strong>NEON APEX PILOT</strong> streaming all weekend.',
      '<strong>03·01·02</strong> — New <strong>ActionFX Flash Kit</strong> now in the vault.'
    ],
    clients: [
      '☆ <strong>GALAXYCAST TV</strong>',
      '☆ <strong>MECHA ARENA ARCADE</strong>',
      '☆ <strong>STARLITE FM 99.9</strong>',
      '☆ <strong>CYBERIA SKATECREW</strong>'
    ],
    goods: [
      'Grab the <strong>Launch Poster Pack</strong> for your CRT wallpaper.',
      'Download exclusive <strong>Motion Icon Set</strong> for Windows XP.',
      'Sync the trailer to your <strong>MiniDisc</strong> for offline hype.'
    ]
  },
  behind: {
    title: 'Inside The Vector Vault.',
    subtitle: 'Storyboard leaks · Wireframe breakdowns · Animator commentary',
    ticker: '★ BEHIND THE SCENES — MAKING OF ZERO-G FLIGHT — SECRET LAYERS UNLOCKED — BEHIND THE SCENES ★',
    heroState: 'behind',
    release: [
      '<strong>03·04·02</strong> — Dev diary: <strong>Rendering Nebula Flares in Flash 5</strong>.',
      '<strong>03·08·02</strong> — Meet lead animator <strong>PULSEKAT</strong> in our studio cam.',
      '<strong>03·12·02</strong> — Download the <strong>Layered FLA files</strong> (password: HYPER).'
    ],
    clients: [
      '☆ <strong>PIXELFORGE STUDIOS</strong>',
      '☆ <strong>RETRO WAVE TV</strong>',
      '☆ <strong>SYNTHEX LABS</strong>',
      '☆ <strong>GALACTIC TOYS</strong>'
    ],
    goods: [
      'Watch the <strong>commentary track</strong> with live doodles.',
      'Snag the <strong>vector model sheets</strong> in AI + EPS.',
      'Upload your questions to the <strong>crew webcam chat</strong>.'
    ]
  },
  wallpaper: {
    title: 'Wallpaper Vault: Visual Overdrive.',
    subtitle: '1280 × 960 · Dual monitor kits · Loop-ready backgrounds',
    ticker: '★ WALLPAPER VAULT — SKINS FOR DAYS — DOWNLOAD .ZIP — WALLPAPER VAULT ★',
    heroState: 'wallpaper',
    release: [
      '<strong>03·01·02</strong> — New <strong>Strobe City Skyline</strong> desktop pack.',
      '<strong>03·05·02</strong> — <strong>Holo Grid</strong> animated GIF backgrounds uploaded.',
      '<strong>03·09·02</strong> — <strong>Mech Wings</strong> layered PSD now available.'
    ],
    clients: [
      '☆ <strong>WINAMP SKIN SOCIETY</strong>',
      '☆ <strong>NEO-LAN CAFÉ</strong>',
      '☆ <strong>ASCII DREAM BBS</strong>',
      '☆ <strong>PHOTON ARCADE</strong>'
    ],
    goods: [
      'Download the <strong>Wallpaper Mega Pack v3</strong> (24 MB ZIP).',
      'Apply our <strong>Rainmeter layout</strong> for live stats.',
      'Submit your desktop to the <strong>gallery showcase</strong>.'
    ]
  },
  soundtrack: {
    title: 'Soundtrack Zone: MIDI Ignition.',
    subtitle: '32-bit stereo · FM synth remixes · Bonus tracker files',
    ticker: '★ SOUNDTRACK ZONE — TURN IT UP — NEW MIDI DROP — SOUNDTRACK ZONE ★',
    heroState: 'soundtrack',
    release: [
      '<strong>02·27·02</strong> — <strong>HyperTheme v3</strong> (MP3 + XM) released.',
      '<strong>03·03·02</strong> — Collab with <strong>DJ CYBRSPKR</strong> live on Shoutcast.',
      '<strong>03·11·02</strong> — Download <strong>Bonus Loop Pack</strong> for FruityLoops.'
    ],
    clients: [
      '☆ <strong>SHOUTCAST PRIME</strong>',
      '☆ <strong>NEON NIGHT RADIO</strong>',
      '☆ <strong>LASERDISC LOUNGE</strong>',
      '☆ <strong>RETRO RHYTHM CREW</strong>'
    ],
    goods: [
      'Stream the <strong>equalizer visualizer</strong> in Flash.',
      'Burn the <strong>Audio CD image</strong> for your Discman.',
      'Download <strong>ringtone cuts</strong> for Nokia &amp; Sony Ericsson.'
    ]
  },
  message: {
    title: 'Message Board Transmission.',
    subtitle: 'Threaded chats · ASCII art signatures · Midnight meetups',
    ticker: '★ MESSAGE BOARD — POST YOUR HANDLE — REFRESH OFTEN — MESSAGE BOARD ★',
    heroState: 'message',
    release: [
      '<strong>03·06·02</strong> — New forum theme: <strong>Photon Flux</strong>.',
      '<strong>03·07·02</strong> — <strong>Fan art contest</strong> entries now live.',
      '<strong>03·10·02</strong> — Launching <strong>midnight mod chats</strong> on ICQ.'
    ],
    clients: [
      '☆ <strong>FLASHKIT COMMUNITY</strong>',
      '☆ <strong>RETROFORUM 2K</strong>',
      '☆ <strong>PIXEL PALACE</strong>',
      '☆ <strong>SUBSPACE HUB</strong>'
    ],
    goods: [
      'Claim your <strong>legacy badge</strong> — 100 posts unlocks holo flair.',
      'Copy-paste the <strong>ASCII signature pack</strong>.',
      'Vote in the <strong>next collab project</strong> poll.'
    ]
  },
  join: {
    title: 'Join The HyperCrew.',
    subtitle: 'Animators · Vector engineers · MIDI bards · Apply within',
    ticker: '★ JOIN HYPERCREW — SEND YOUR DEMO REEL — WE ARE HIRING — JOIN HYPERCREW ★',
    heroState: 'join',
    release: [
      '<strong>03·02·02</strong> — Recruiting <strong>Flash tween sorcerers</strong> (remote OK).',
      '<strong>03·08·02</strong> — Seeking <strong>After Effects compositors</strong> for hybrid work.',
      '<strong>03·15·02</strong> — <strong>Internship intake</strong> opens for summer 2002.'
    ],
    clients: [
      '☆ <strong>YOU?</strong> — Pitch your universe.',
      '☆ <strong>ANIMESTORM STUDIOS</strong>',
      '☆ <strong>VECTOR VANGUARD</strong>',
      '☆ <strong>DIGITAL DREAMCASTERS</strong>'
    ],
    goods: [
      'Download the <strong>crew handbook (PDF)</strong>.',
      'Submit reels via <strong>FTP://hyperpixel/upload</strong>.',
      'Join the <strong>NextGen talent chat</strong> Sunday 8PM GMT.'
    ]
  }
};

const modeKeys = Object.keys(modes);

function renderEntries(container, lines) {
  container.innerHTML = lines.map((line) => `<div>${line}</div>`).join('');
}

function activateMode(modeName) {
  const mode = modes[modeName];
  if (!mode) return;

  document.body.dataset.mode = modeName;
  heroTitle.textContent = mode.title;
  heroSub.textContent = mode.subtitle;
  tickerText.textContent = mode.ticker;
  heroPromo.setAttribute('data-state', mode.heroState || modeName);

  renderEntries(releaseEntries, mode.release);
  renderEntries(clientEntries, mode.clients);
  renderEntries(goodsEntries, mode.goods);

  buttons.forEach((button) => {
    const isActive = button.dataset.mode === modeName;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => activateMode(button.dataset.mode));
});

if (!modeKeys.includes(document.body.dataset.mode)) {
  activateMode('launch');
}
