// iBrainrot – an unofficial brainrot overlay for iRacing (not affiliated with iRacing)
//
// Any number of always-on-top, click-through windows over the sim. Each window is either:
//   gameplay – Subway Surfers / Minecraft parkour / ASMR / crashes from YouTube, offline generated sims
//              (ring escape, bouncing logo, falling sand, Plinko, marble race), your own videos, or a
//              shuffle between several – optionally switching every N minutes
//   feed     – Instagram Reels / TikTok / YouTube Shorts, auto-scrolling
// Plus a story reader (text-to-speech with captions) on top of one gameplay window, and a radio
// (phonk / lofi, sound only). Presets switch the whole layout at once. Lives in the system tray.

const {
  app, BrowserWindow, WebContentsView, Tray, Menu, nativeImage, globalShortcut, screen, shell, dialog,
  ipcMain, net, session, Notification,
} = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { pathToFileURL } = require('url');
const { execFile } = require('child_process');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.setAppUserModelId('local.ibrainrot');

// ---------------------------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------------------------
const SOURCES = {
  subway: { label: 'Subway Surfers', kind: 'youtube' },
  minecraft: { label: 'Minecraft parkour', kind: 'youtube' },
  asmr: { label: 'Satisfying / ASMR', kind: 'youtube' },
  crashes: { label: 'Car crashes & mega ramps', kind: 'youtube' },
  ring: { label: 'Ring escape', kind: 'sim' },
  logo: { label: 'Bouncing logo', kind: 'sim' },
  sand: { label: 'Falling sand', kind: 'sim' },
  plinko: { label: 'Plinko', kind: 'sim' },
  marbles: { label: 'Marble race', kind: 'sim' },
  folder: { label: 'My videos folder', kind: 'folder' },
};
const YT_KEYS = ['subway', 'minecraft', 'asmr', 'crashes'];
const SIM_KEYS = ['ring', 'logo', 'sand', 'plinko', 'marbles'];

// Long videos, played through YouTube's own embedded player from a random point.
const YT_POOLS = {
  subway: [
    { id: 'eRXE8Aebp7s' }, { id: 'otJi-iSJ-Ts' }, { id: 'cBjA5a5OL-c' },
    { id: 'qSEhRY-gnZ0' }, { id: 'wdVxq9WHVIo' }, { id: 'QPW3XwBoQlw', aspect: '9:16' },
  ],
  minecraft: [
    { id: '0c4KWfPhgWA' }, { id: 'tiOl_mcAsF4' }, { id: '_A3po0HYwkY' }, { id: 'eBExtYRpuqI' },
    { id: '_-2ZUciZgls' }, { id: 'n_Dv4JMiwK8' }, { id: 'zcF7ma66HBQ' },
  ],
  asmr: [
    { id: 'Kta9uDyeRh0' }, { id: 'E_crghD_BEw' }, { id: 'Ulo2QpqlHaQ' }, { id: '0HI7wvEfN6M' },
    { id: '4kUJS1c3V1E' }, { id: 'etp46Aca_UM' }, { id: 'i8bpbZKicuU' },
  ],
  crashes: [
    { id: '42OiIwbVcMQ' }, { id: 'fjDoeGDtWk0' }, { id: 'lNWRTLxCZrk' }, { id: '64RvhCyGFlM' },
    { id: 'ZwposMhYWCI' }, { id: 'AR67-ueL8EI' }, { id: 'eTNgyyGOBv4' }, { id: 'F5YSVs3qEf0' },
    { id: '7vW62rBzBlw' }, { id: 'XzdScuo-XS4' },
  ],
};
const RADIO_STATIONS = {
  phonk: { label: 'Phonk', videos: ['LspS09DOPDc', 'TA93rxjmW9s', 'Ee70AEcSaqg', 'cyCFYJ1SW1w', 'KX_lWgwA3sM', 'HH6DQcE7dAM'] },
  lofi: { label: 'Lofi', videos: ['jfKfPfyJRdk', 'rFZHOHl-L8A', '4xDzrJKXOOY', '28KRPhVzCus'] },
};
const PLATFORMS = {
  instagram: { label: 'Instagram Reels', url: 'https://www.instagram.com/reels/' },
  tiktok: { label: 'TikTok', url: 'https://www.tiktok.com/foryou' },
  shorts: { label: 'YouTube Shorts', url: 'https://www.youtube.com/shorts' },
};
const MAX_WINDOWS = 10;

// When the overlay is shown (edit mode always shows it).
const SHOW_MODES = {
  always: 'Always',
  iracing: 'While iRacing is running',
  caution: 'Only during cautions (full-course yellow)',
  yellow: 'During any yellow flag (caution or local yellow)',
};

// iRacing SessionFlags bits (from the iRacing SDK)
const FLAG = {
  checkered: 0x1, white: 0x2, green: 0x4, yellow: 0x8, yellowWaving: 0x100, oneLapToGreen: 0x200,
  caution: 0x4000, cautionWaving: 0x8000,
};

// Per-window defaults
const GAMEPLAY_DEFAULTS = {
  type: 'gameplay', enabled: true, muted: true, fit: 'cover',
  play: 'subway',                          // a SOURCES key, or "shuffle"
  shuffleFrom: [...YT_KEYS, ...SIM_KEYS],  // used when play = "shuffle"
  switchEvery: 0,                          // seconds; 0 = never
};
const FEED_DEFAULTS = {
  type: 'feed', enabled: true, muted: false, platform: 'instagram', zoom: 0.8,
  autoAdvance: true,
  advanceAfter: 'end', // "end" = when the clip finishes, or a number of seconds (5, 10, 20…)
};
const CHAT_DEFAULTS = { type: 'chat', enabled: true, muted: true, viewers: 1000 }; // viewers: 10 | 100 | 1000 | 10000 (sets chat speed)
const AURA_DEFAULTS = { type: 'aura', enabled: true, muted: true };
const TYPE_DEFAULTS = { gameplay: GAMEPLAY_DEFAULTS, feed: FEED_DEFAULTS, chat: CHAT_DEFAULTS, aura: AURA_DEFAULTS };
const gameplayWin = (id, o = {}) => ({ id, volume: 100, ...GAMEPLAY_DEFAULTS, ...o });
const feedWin = (id, o = {}) => ({ id, volume: 100, ...FEED_DEFAULTS, ...o });
const chatWin = (id, o = {}) => ({ id, ...CHAT_DEFAULTS, ...o });
const auraWin = (id, o = {}) => ({ id, ...AURA_DEFAULTS, ...o });

// ---------------------------------------------------------------------------------------------
// Settings  (%APPDATA%\iBrainrot\settings.json)
// ---------------------------------------------------------------------------------------------
const DEFAULTS = {
  showWhen: 'iracing',     // see SHOW_MODES: always | iracing | caution | yellow
  cautionHideAt: 'green',  // caution modes: hide at "green" or at "onetogo" (one lap to green)
  iracingProcesses: ['iRacingSim64DX11.exe', 'iRacingSim64DX12.exe'],
  startWithWindows: false,
  opacity: 1.0,
  allMuted: false,
  activePreset: 'classic',

  windows: [gameplayWin('gp1'), feedWin('feed1')],

  pools: YT_POOLS,
  videosFolder: '',            // empty = %APPDATA%\iBrainrot\videos
  feedPlaysPerVideo: 1,        // feeds in "end" mode: how many plays count as finished
  feedMaxSecondsPerVideo: 45,  // feeds in "end" mode: skip clips longer than this (0 = never)

  story: {
    enabled: false,
    muted: false,
    windowId: '',       // which gameplay window shows it ('' = the first one)
    source: 'builtin',  // "builtin" or "reddit" (Reddit often blocks anonymous access; then built-in is used)
    subreddits: ['AmItheAsshole', 'AITAH', 'tifu', 'pettyrevenge', 'MaliciousCompliance'],
    rate: 1.1,
    volume: 100,
  },

  radio: { station: 'off', muted: false, volume: 35 },

  fx: { enabled: true, voice: true, shake: true, volume: 70, when: 'always', level: 'spicy' }, // event sounds; when: always | overlay; level: mild | spicy | unhinged
  performance: false,       // lower video quality + 30 fps sims, to leave GPU for iRacing
  launchWithIRacing: false, // Windows: sleep in the tray (no windows) until the sim starts
  arrange: { display: 0 },  // auto-arrange target screen (display id; 0 = main screen)
  obsPort: 47210,           // local web server port (OBS browser sources)
  obsMode: false,           // make overlay windows capturable by OBS "Window Capture"

  hotkeys: {
    editMode: 'Control+Alt+O',
    hide: 'Control+Alt+H',
    next: 'Control+Alt+N',
    nextGameplay: 'Control+Alt+G',
    muteFeed: 'Control+Alt+M',
    muteGameplay: 'Control+Alt+S',
    muteAll: 'Control+Alt+X',
    nextPreset: 'Control+Alt+P',
    openHub: 'Control+Alt+B',
  },

  buttons: {},                // action -> wheel / button-box button { id, index, name }
  theme: { app: 'brainrot', chat: 'dark', aura: 'glow' }, // see ui/themes.js
  customPresets: {},
  bounds: {},                  // window id -> position/size
};

// Built-in presets. Each one sets the whole experience: windows (with chat audience size), story,
// radio, event sounds, performance and opacity. `layout` auto-arranges the windows the first time a
// preset is used (after that your own positions are kept). Window ids are per preset so every preset
// remembers its own positions.
const fxSet = (level, extra = {}) => ({ enabled: true, voice: true, shake: true, volume: 70, level, ...extra });
const NO_STORY = { enabled: false };
const NO_RADIO = { station: 'off' };
const PRESETS = [
  { id: 'classic', label: 'Classic – Subway + Reels', s: {
    windows: [gameplayWin('gp1', { play: 'subway' }), feedWin('feed1')],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('spicy'), performance: false, opacity: 1, layout: 'sides' } },

  { id: 'streamer', label: 'Fake streamer – Subway, Reels, live chat, aura', s: {
    windows: [gameplayWin('st-gp', { play: 'subway' }), feedWin('st-feed', { advanceAfter: 'end' }),
      chatWin('st-chat', { viewers: 1000 }), auraWin('st-aura')],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('spicy'), performance: false, opacity: 1, layout: 'sides' } },

  { id: 'wall', label: 'Brainrot wall – Subway, ASMR, shuffle, Reels, chat', s: {
    windows: [gameplayWin('wall-gp1', { play: 'subway' }), gameplayWin('wall-gp2', { play: 'asmr' }),
      gameplayWin('wall-gp3', { play: 'shuffle', switchEvery: 300 }), feedWin('wall-feed'), chatWin('wall-chat', { viewers: 1000 })],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('spicy'), performance: false, opacity: 1, layout: 'sides' } },

  { id: 'full', label: 'Full brainrot – everything at once (10 windows)', s: {
    windows: [
      gameplayWin('fb-subway', { play: 'subway' }), gameplayWin('fb-minecraft', { play: 'minecraft' }),
      gameplayWin('fb-asmr', { play: 'asmr' }), gameplayWin('fb-crashes', { play: 'crashes' }),
      gameplayWin('fb-sims', { play: 'shuffle', shuffleFrom: [...SIM_KEYS], switchEvery: 60 }),
      feedWin('fb-reels', { platform: 'instagram', muted: true, advanceAfter: 10 }),
      feedWin('fb-tiktok', { platform: 'tiktok', muted: true, advanceAfter: 10 }),
      feedWin('fb-shorts', { platform: 'shorts', muted: true, advanceAfter: 10 }),
      chatWin('fb-chat', { viewers: 1000 }), auraWin('fb-aura'),
    ],
    // everything visible; sound = story voice + phonk + event sounds (10 videos with sound is just noise)
    story: { enabled: true, muted: false, windowId: 'fb-subway' }, radio: { station: 'phonk', muted: false, volume: 25 },
    fx: fxSet('unhinged'), performance: false, opacity: 1, layout: 'sides' } },

  { id: 'chaos', label: 'Maximum chaos – 10,000 viewers, unhinged sounds', s: {
    windows: [
      gameplayWin('chaos-gp1', { play: 'shuffle', switchEvery: 60 }), gameplayWin('chaos-gp2', { play: 'shuffle', shuffleFrom: [...SIM_KEYS], switchEvery: 60 }),
      feedWin('chaos-reels', { platform: 'instagram', muted: true, advanceAfter: 5 }), feedWin('chaos-tiktok', { platform: 'tiktok', muted: true, advanceAfter: 5 }),
      chatWin('chaos-chat', { viewers: 10000 }), auraWin('chaos-aura'),
    ],
    story: { enabled: true, muted: false, windowId: 'chaos-gp1', rate: 1.3 }, radio: { station: 'phonk', muted: false, volume: 35 },
    fx: fxSet('unhinged', { volume: 85 }), performance: false, opacity: 1, layout: 'grid' } },

  { id: 'caution', label: 'Oval caution party – only shows under yellow', s: {
    showWhen: 'caution',
    windows: [gameplayWin('caution-gp', { play: 'subway' }), feedWin('caution-feed'), chatWin('caution-chat', { viewers: 1000 }), auraWin('caution-aura')],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('spicy'), performance: false, opacity: 1, layout: 'sides' } },

  { id: 'story', label: 'Story time – parkour, stories, small chat', s: {
    windows: [gameplayWin('story-gp', { play: 'minecraft' }), chatWin('story-chat', { viewers: 100 })],
    story: { enabled: true, muted: false, windowId: 'story-gp', rate: 1.1 }, radio: NO_RADIO,
    fx: fxSet('mild'), performance: false, opacity: 1, layout: 'sides' } },

  { id: 'asmr', label: 'ASMR chill – satisfying videos, lofi, tiny chat', s: {
    windows: [gameplayWin('asmr-gp', { play: 'asmr', muted: false, switchEvery: 1800 }), chatWin('asmr-chat', { viewers: 10 })],
    story: NO_STORY, radio: { station: 'lofi', muted: false, volume: 20 }, fx: fxSet('mild', { volume: 45 }), performance: false, opacity: 0.9, layout: 'sides' } },

  { id: 'latenight', label: 'Late night – falling sand, soap cutting, lofi', s: {
    windows: [gameplayWin('ln-sand', { play: 'sand', muted: false }), gameplayWin('ln-asmr', { play: 'asmr' }), chatWin('ln-chat', { viewers: 10 })],
    story: NO_STORY, radio: { station: 'lofi', muted: false, volume: 30 }, fx: fxSet('mild', { volume: 35, shake: false }),
    performance: false, opacity: 0.85, layout: 'bottom' } },

  { id: 'marbles', label: 'Marble race watch party – marbles, plinko, hype chat', s: {
    windows: [gameplayWin('mr-marbles', { play: 'marbles', muted: false }), gameplayWin('mr-plinko', { play: 'plinko' }),
      chatWin('mr-chat', { viewers: 1000 }), auraWin('mr-aura')],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('spicy'), performance: false, opacity: 1, layout: 'sides' } },

  { id: 'sims', label: 'Offline – generated sims, chat and aura, no internet', s: {
    windows: [gameplayWin('sims-gp', { play: 'shuffle', shuffleFrom: [...SIM_KEYS], switchEvery: 300, muted: false }),
      chatWin('sims-chat', { viewers: 100 }), auraWin('sims-aura')],
    story: { enabled: true, muted: false, windowId: 'sims-gp', source: 'builtin' }, radio: NO_RADIO, fx: fxSet('spicy'),
    performance: false, opacity: 1, layout: 'sides' } },

  { id: 'potato', label: 'Potato PC – light on the GPU', s: {
    windows: [gameplayWin('potato-gp', { play: 'shuffle', shuffleFrom: ['logo', 'plinko', 'marbles'], switchEvery: 600 }),
      chatWin('potato-chat', { viewers: 100 }), auraWin('potato-aura')],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('spicy'), performance: true, opacity: 1, layout: 'sides' } },

  { id: 'focus', label: 'Focus – just aura and a quiet chat, mild sounds', s: {
    windows: [auraWin('focus-aura'), chatWin('focus-chat', { viewers: 10 })],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('mild', { volume: 40, shake: false }), performance: false, opacity: 0.9, layout: 'top' } },

  { id: 'audio', label: 'Audio brainrot – sounds and phonk, almost no windows', s: {
    windows: [auraWin('audio-aura')],
    story: NO_STORY, radio: { station: 'phonk', muted: false, volume: 35 }, fx: fxSet('unhinged', { volume: 85 }),
    performance: false, opacity: 1, layout: 'top' } },

  { id: 'light', label: 'Light – just Reels, muted', s: {
    windows: [feedWin('light-feed', { muted: true })],
    story: NO_STORY, radio: NO_RADIO, fx: fxSet('mild'), performance: false, opacity: 1, layout: 'sides' } },
];const CUSTOM_SLOTS = ['custom1', 'custom2', 'custom3'];

const VIDEO_EXT = /\.(mp4|webm|mkv|mov|m4v)$/i;
const EDIT_PAD = 6;
const EDIT_BAR = 30;

// --profile=<dir> runs with a separate settings/login folder (handy for testing).
const profileArg = process.argv.find((a) => a.startsWith('--profile='));
if (profileArg) app.setPath('userData', path.resolve(profileArg.slice('--profile='.length)));
const USER_DIR = app.getPath('userData');
// Renamed from "Brainrot Overlay": copy the old settings, presets, logins and videos over once.
if (!profileArg) {
  const OLD_DIR = path.join(app.getPath('appData'), 'Brainrot Overlay');
  try {
    if (!fs.existsSync(path.join(USER_DIR, 'settings.json')) && fs.existsSync(path.join(OLD_DIR, 'settings.json'))) {
      const skip = /^(Singleton|lockfile$|LOCK$)|Cache|Crashpad|blob_storage|GPUCache|DawnGraphite|DawnWebGPU/i;
      fs.mkdirSync(USER_DIR, { recursive: true });
      fs.cpSync(OLD_DIR, USER_DIR, { recursive: true, force: false, errorOnExist: false, filter: (src) => !skip.test(path.basename(src)) });
      console.log('[migrate] copied settings and logins from "Brainrot Overlay"');
    }
  } catch (e) { console.error('[migrate] failed:', e.message); }
}
const SETTINGS_PATH = path.join(USER_DIR, 'settings.json');
const DEFAULT_VIDEOS_DIR = path.join(USER_DIR, 'videos');
const UI = path.join(__dirname, 'ui');

// Errors go to %APPDATA%\iBrainrot\brainrot.log (tray 'Open log file') instead of crashing the app.
const LOG_PATH = path.join(USER_DIR, 'brainrot.log');
function logError(where, e) {
  const line = `${new Date().toISOString()} [${where}] ${e && e.stack ? e.stack : e}\n`;
  console.error(line.trim());
  try {
    if (fs.existsSync(LOG_PATH) && fs.statSync(LOG_PATH).size > 1e6) fs.renameSync(LOG_PATH, LOG_PATH + '.old');
    fs.appendFileSync(LOG_PATH, line);
  } catch {}
}
process.on('uncaughtException', (e) => logError('uncaught', e));
process.on('unhandledRejection', (e) => logError('unhandled promise', e));
app.on('render-process-gone', (_e, wc, d) => logError('page crashed', `${d.reason} (${d.exitCode}) ${wc.getURL().slice(0, 80)}`));
app.on('child-process-gone', (_e, d) => logError('process gone', `${d.type}: ${d.reason} (${d.exitCode})`));

function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
function merge(base, over) {
  const out = { ...base };
  for (const [k, v] of Object.entries(over || {})) out[k] = isObj(v) && isObj(base[k]) ? merge(base[k], v) : v;
  return out;
}
const clone = (v) => JSON.parse(JSON.stringify(v));
const normalizeWindow = (w) => ({ volume: 100, ...(TYPE_DEFAULTS[w.type] || GAMEPLAY_DEFAULTS), ...w });

// Settings from older versions had exactly one "gameplay" and one "feed" section.
function migrate(raw) {
  if (Array.isArray(raw.windows)) return raw;
  const out = { ...raw };
  const g = raw.gameplay || {}, f = raw.feed || {}, b = raw.bounds || {};
  const gw = gameplayWin('gp1', {
    enabled: g.enabled ?? true, muted: g.muted ?? true, fit: g.fit || 'cover',
    play: g.play || (g.source === 'folder' ? 'folder' : 'subway'),
    ...(g.shuffleFrom ? { shuffleFrom: g.shuffleFrom } : {}), switchEvery: g.switchEvery || 0,
  });
  const fw = feedWin('feed1', {
    enabled: f.enabled ?? true, muted: f.muted ?? false, platform: f.platform || 'instagram', zoom: f.zoom ?? 0.8,
    autoAdvance: f.autoAdvance ?? true, advanceAfter: f.advanceAfter ?? 'end',
  });
  out.windows = [gw, fw];
  out.bounds = { ...(b.gameplay ? { gp1: b.gameplay } : {}), ...(b.feed ? { feed1: b.feed } : {}) };
  if (g.pools) out.pools = g.pools;
  if (g.videosFolder) out.videosFolder = g.videosFolder;
  if (f.playsPerVideo) out.feedPlaysPerVideo = f.playsPerVideo;
  if (f.maxSecondsPerVideo !== undefined) out.feedMaxSecondsPerVideo = f.maxSecondsPerVideo;
  delete out.gameplay; delete out.feed;
  return out;
}

let cfg = DEFAULTS;
let firstRun = false;
function loadSettings() {
  fs.mkdirSync(USER_DIR, { recursive: true });
  fs.mkdirSync(DEFAULT_VIDEOS_DIR, { recursive: true });
  if (!fs.existsSync(SETTINGS_PATH)) {
    firstRun = true;
    cfg = merge(DEFAULTS, {});
    writeSettings();
    return;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
    cfg = merge(DEFAULTS, migrate(raw));
    cfg.windows = cfg.windows.map(normalizeWindow).slice(0, MAX_WINDOWS);
    // Older versions: a single on/off "only while iRacing is running" switch.
    if (typeof raw.onlyWhenIRacingRunning === 'boolean' && !raw.showWhen) cfg.showWhen = raw.onlyWhenIRacingRunning ? 'iracing' : 'always';
    delete cfg.onlyWhenIRacingRunning;
    if (!SHOW_MODES[cfg.showWhen]) cfg.showWhen = 'iracing';
  } catch (e) {
    dialog.showErrorBox('iBrainrot', `settings.json is not valid JSON, using defaults for now.\n\n${e.message}`);
    cfg = merge(DEFAULTS, {});
    cfg._doNotSave = true; // never overwrite a file the user is in the middle of fixing
  }
}
function writeSettings() {
  if (cfg._doNotSave) return;
  try { fs.writeFileSync(SETTINGS_PATH, JSON.stringify(cfg, null, 2)); } catch (e) { console.error(e); }
}
let saveTimer;
function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(writeSettings, 400); }

// Any manual change means we're no longer exactly on a preset.
function changed() { cfg.activePreset = ''; saveSoon(); refreshTray(); }

const specOf = (id) => cfg.windows.find((w) => w.id === id);

// ---------------------------------------------------------------------------------------------
// Local web server – YouTube's embedded player refuses to run from file:// pages
// ---------------------------------------------------------------------------------------------
let serverPort = 0;
const sseClients = new Set();
const SERVED = { '/gameplay.html': 'gameplay.html', '/sims.html': 'sims.html', '/chat.html': 'chat.html', '/chat-lines.js': 'chat-lines.js',
  '/aura.html': 'aura.html', '/obs.html': 'obs.html', '/themes.js': 'themes.js' };
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Pushes live updates (race events, aura, source changes) to OBS browser sources.
function broadcast(obj) {
  const line = `data: ${JSON.stringify(obj)}\n\n`;
  for (const res of sseClients) { try { res.write(line); } catch {} }
}

// What an OBS browser source for a window should show.
function obsState(id) {
  const spec = specOf(id), w = wins.get(id);
  if (!spec) return { note: 'This window no longer exists.' };
  if (spec.type === 'chat') return { url: `/chat.html?sse=1&viewers=${Number(spec.viewers) || 1000}&theme=${cfg.theme?.chat || 'dark'}` };
  if (spec.type === 'aura') return { url: `/aura.html?sse=1&theme=${cfg.theme?.aura || 'glow'}` };
  if (spec.type === 'feed') return { note: 'Instagram / TikTok / Shorts can\'t run inside OBS. Turn on OBS mode in the tray and add this window with Window Capture.' };
  const src = w?.gp.source, kind = SOURCES[src]?.kind;
  if (kind === 'youtube') return { url: `/gameplay.html?${new URLSearchParams({ videos: JSON.stringify(cfg.pools?.[src] || YT_POOLS[src] || []), fit: spec.fit || 'cover' })}` };
  if (kind === 'sim') return { url: `/sims.html?sim=${src}` };
  return { note: 'Your own videos can\'t be shown in OBS this way – use Window Capture.' };
}
function broadcastSource(w) { broadcast({ kind: 'source', id: w.id, state: obsState(w.id) }); }

function obsIndexHTML() {
  const base = `http://127.0.0.1:${serverPort}`;
  const rows = cfg.windows.map((s) => {
    const url = `${base}/obs.html?id=${encodeURIComponent(s.id)}`, st = obsState(s.id);
    const cell = st.url
      ? `<input readonly value="${url}" onclick="this.select()"><button onclick="navigator.clipboard.writeText('${url}');this.textContent='Copied ✓'">Copy</button>`
      : `<i>${escapeHtml(st.note)}</i>`;
    return `<tr><td><b>${escapeHtml(windowLabel(s))}</b></td><td>${cell}</td></tr>`;
  }).join('');
  return `<!doctype html><meta charset="utf-8"><title>iBrainrot – OBS links</title>
<style>body{font:14px system-ui,'Segoe UI',sans-serif;background:#15151d;color:#eee;padding:24px;max-width:960px}
td{padding:8px;border-bottom:1px solid #2a2a36;vertical-align:top}input{width:430px;background:#22222c;color:#eee;border:1px solid #333;padding:5px}
button{margin-left:6px;padding:5px 10px;cursor:pointer}h1{margin-top:0}</style>
<h1>📺 OBS browser sources</h1>
<p>In OBS: <b>Sources → + → Browser</b>, paste a link and set a size – e.g. <b>1080×1920</b> for gameplay, <b>400×600</b> for chat,
<b>600×260</b> for the aura meter. Keep iBrainrot running. Sources follow the app live (shuffles, race events, aura).</p>
<table>${rows}</table>
<p>Feed windows (Reels, TikTok, Shorts) can't run inside OBS – turn on <b>OBS mode</b> in the tray menu and add them with <b>Window Capture</b>.</p>`;
}

function startServer() {
  const handler = (req, res) => {
    const u = new URL(req.url, 'http://localhost');
    const lines = /^\/(chat-lines(-\d+)?\.js)$/.exec(u.pathname); // chat content files
    if (SERVED[u.pathname] || lines) {
      const file = lines ? lines[1] : SERVED[u.pathname];
      const type = file.endsWith('.js') ? 'text/javascript' : 'text/html';
      res.writeHead(200, { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-store' });
      try { res.end(fs.readFileSync(path.join(UI, file))); } catch { res.writeHead(404); res.end(); }
    } else if (u.pathname === '/obs' || u.pathname === '/obs/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(obsIndexHTML());
    } else if (u.pathname === '/obs/state') {
      res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obsState(u.searchParams.get('id'))));
    } else if (u.pathname === '/events') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      res.write(`data: ${JSON.stringify({ kind: 'aura', aura: { total: aura.total, reset: true } })}\n\n`);
      sseClients.add(res);
      req.on('close', () => sseClients.delete(res));
    } else {
      res.writeHead(404); res.end();
    }
  };
  // A fixed port so OBS links keep working; falls back to any free port if it's taken.
  return new Promise((resolve) => {
    const srv = http.createServer(handler);
    srv.once('error', () => {
      const s2 = http.createServer(handler);
      s2.listen(0, '127.0.0.1', () => { serverPort = s2.address().port; logError('server', `port ${cfg.obsPort} is busy – using ${serverPort}`); resolve(); });
    });
    srv.listen(Number(cfg.obsPort) || 47210, '127.0.0.1', () => { serverPort = srv.address().port; resolve(); });
  });
}const ytPlayerURL = (params) => `http://127.0.0.1:${serverPort}/gameplay.html?${new URLSearchParams(params)}`;

// ---------------------------------------------------------------------------------------------
// Windows
// ---------------------------------------------------------------------------------------------
let editMode = false;
let hidden = false;
let iracingRunning = process.platform !== 'win32';
const wins = new Map(); // id -> runtime window

function chromeLikeUA() {
  // Sites serve degraded pages to "Electron" user agents; look like plain Chrome.
  return app.userAgentFallback
    .replace(/ Electron\/\S+/, '')
    .replace(/\(KHTML, like Gecko\) \S+ Chrome\//, '(KHTML, like Gecko) Chrome/');
}

function windowLabel(spec) {
  const n = cfg.windows.indexOf(spec) + 1;
  if (spec.type === 'feed') return `${n} · ${(PLATFORMS[spec.platform]?.label || 'Feed').toUpperCase()}`;
  if (spec.type === 'chat') return `${n} · LIVE CHAT`;
  if (spec.type === 'aura') return `${n} · AURA`;
  return `${n} · ${spec.play === 'shuffle' ? 'SHUFFLE' : (SOURCES[spec.play]?.label || 'Gameplay').toUpperCase()}`;
}

// New windows without a saved position: gameplay fills from the left, feeds from the right.
function defaultBounds(spec) {
  const wa = screen.getPrimaryDisplay().workArea;
  if (spec.type === 'aura') return { x: Math.round(wa.x + wa.width / 2 - 170), y: wa.y + 20, width: 340, height: 150 };
  if (spec.type === 'chat') {
    const ci = Math.max(0, cfg.windows.filter((x) => x.type === 'chat').indexOf(spec));
    return { x: wa.x + 20 + ci * 320, y: wa.y + 20, width: 300, height: 420 };
  }
  const n = cfg.windows.length;
  const h = Math.round(wa.height * (n <= 2 ? 0.5 : n <= 4 ? 0.45 : 0.36)); // smaller when there are many
  const w = Math.round((h * 9) / 16);
  const sameType = cfg.windows.filter((x) => x.type === spec.type);
  const i = Math.max(0, sameType.indexOf(spec));
  const perRow = Math.max(1, Math.floor((wa.width / 2 - 20) / (w + 16)));
  const col = i % perRow, row = Math.floor(i / perRow);
  const y = wa.y + wa.height - h - 20 - row * (h + 16);
  const x = spec.type === 'feed' ? wa.x + wa.width - 20 - w - col * (w + 16) : wa.x + 20 + col * (w + 16);
  return { x, y, width: w, height: h };
}

function createWindow(spec) {
  const id = spec.id;
  const win = new BrowserWindow({
    ...(cfg.bounds?.[id] || defaultBounds(spec)),
    frame: false,
    resizable: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    show: false,
    minWidth: 160,
    minHeight: 120,
    backgroundColor: '#000000',
    title: windowLabel(spec),
    ...(process.platform === 'win32' && !cfg.obsMode ? { type: 'toolbar' } : {}), // keeps it out of Alt+Tab (OBS mode: capturable)
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false, preload: path.join(UI, 'frame-preload.js') },
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setOpacity(cfg.opacity);
  win.loadFile(path.join(UI, 'frame.html'), {
    query: { type: spec.type, label: windowLabel(spec), hint: `drag here · edges resize · ${cfg.hotkeys.editMode} locks`, muted: spec.muted ? '1' : '0' },
  });

  const view = new WebContentsView({
    webPreferences: {
      partition: spec.type === 'feed' ? 'persist:feed' : 'persist:gameplay',
      backgroundThrottling: false, contextIsolation: true, sandbox: true,
    },
  });
  view.webContents.setUserAgent(chromeLikeUA());
  win.contentView.addChildView(view);

  const w = {
    id, type: spec.type, win, view, extra: [], pendingBadge: null, closing: false,
    gp: { source: null, startedAt: Date.now() },
    adv: { key: null, lastT: 0, since: Date.now(), loops: 0, lastNext: 0, noVideoSince: null, busy: false },
    preferredMethod: null, lastUserInput: 0, lastSynthetic: 0, loadedPlatform: null,
  };
  w.reload = () => loadContent(w, true);
  wins.set(id, w);

  win.webContents.on('did-finish-load', () => { applyMode(w); syncPadBindings(); themeFrame(w); });
  win.on('resize', () => layout(w));
  win.on('moved', () => saveBounds(w));
  win.on('resized', () => saveBounds(w));
  win.on('close', (e) => { if (!quitting && !w.closing) e.preventDefault(); }); // only the tray menu closes

  view.webContents.on('did-finish-load', () => {
    if (w.pendingBadge) { flashBadge(w, w.pendingBadge, 2500); w.pendingBadge = null; }
    if (w.type === 'feed') view.webContents.setZoomFactor(specOf(id)?.zoom || 1);
    applyVolume(w);
    applyPaused(w);
    if (w.type === 'aura') pushAura(w);
    if (w.type === 'chat') pushChatSize(w);
    if (w.type === 'chat' || w.type === 'aura') themeView(w);
  });
  // Self-healing: reload on renderer crash or network failure.
  view.webContents.on('render-process-gone', () => setTimeout(() => !w.closing && w.reload(), 2000));
  view.webContents.on('did-fail-load', (_e, code, _desc, _url, isMainFrame) => {
    if (isMainFrame && code !== -3) setTimeout(() => !w.closing && w.reload(), 10000);
  });
  if (w.type === 'feed') {
    // Real clicks/keys/scrolls in a feed pause its auto-scroll for a while.
    view.webContents.on('input-event', (_e, input) => {
      if (Date.now() - w.lastSynthetic < 800) return;
      if (['mouseDown', 'keyDown', 'rawKeyDown', 'mouseWheel', 'gestureScrollBegin'].includes(input.type)) w.lastUserInput = Date.now();
    });
  }

  layout(w);
  loadContent(w);
  return w;
}

function loadContent(w, reload = false) {
  if (w.type === 'feed') loadFeed(w);
  else if (w.type === 'chat') w.view.webContents.loadFile(path.join(UI, 'chat.html'));
  else if (w.type === 'aura') w.view.webContents.loadFile(path.join(UI, 'aura.html'));
  else if (reload) loadSource(w, w.gp.source || pickSource(w));
  else startGameplay(w);
}

function destroyWindow(w) {
  if (storyHost === w) detachStory();
  w.closing = true;
  wins.delete(w.id);
  // Detach the page first, destroy the window, and only then close the page – closing a page that is
  // still attached to a window can take the whole app down.
  try { w.win.contentView.removeChildView(w.view); } catch (e) { logError('detach view', e); }
  try { w.win.destroy(); } catch (e) { logError('destroy window', e); }
  setTimeout(() => { try { if (!w.view.webContents.isDestroyed()) w.view.webContents.close(); } catch (e) { logError('close page', e); } }, 50);
}

// Bring the open windows in line with cfg.windows (used on start, presets, add/remove).
function syncWindows() {
  if (sleeping()) { for (const w of [...wins.values()]) destroyWindow(w); return; }
  const wanted = new Set(cfg.windows.map((s) => s.id));
  for (const w of [...wins.values()]) {
    const spec = specOf(w.id);
    if (!wanted.has(w.id) || spec.type !== w.type) destroyWindow(w);
  }
  for (const spec of cfg.windows) {
    const w = wins.get(spec.id);
    if (!w) { createWindow(spec); continue; }
    const b = cfg.bounds?.[spec.id];
    if (b) w.win.setBounds(b);
    w.win.setOpacity(cfg.opacity);
    setFrameLabel(w);
    if (spec.type === 'feed') { if (w.loadedPlatform !== spec.platform) loadFeed(w); }
    else if (w.playKey !== playKey(spec)) startGameplay(w); // only restart windows whose source changed
  }
  for (const w of wins.values()) applyMode(w);
  attachStory();
  syncMuteButtons();
  updateVisibility();
}

function saveBounds(w) {
  if (shaking) return; // don't save the jitter of a screen shake
  cfg.bounds = { ...(cfg.bounds || {}), [w.id]: w.win.getBounds() };
  saveSoon();
}

function setFrameLabel(w) {
  const spec = specOf(w.id);
  if (!spec) return;
  w.win.setTitle(windowLabel(spec));
  w.win.webContents.executeJavaScript(`document.getElementById('label').textContent = ${JSON.stringify(windowLabel(spec))}`).catch(() => {});
}

function layout(w) {
  const [cw, ch] = w.win.getContentSize();
  const b = editMode
    ? { x: EDIT_PAD, y: EDIT_BAR, width: Math.max(0, cw - 2 * EDIT_PAD), height: Math.max(0, ch - EDIT_BAR - EDIT_PAD) }
    : { x: 0, y: 0, width: cw, height: ch };
  w.view.setBounds(b);
  for (const v of w.extra) v.setBounds(b); // layers on top (story captions)
}

function applyMode(w) {
  w.win.setIgnoreMouseEvents(!editMode);
  w.win.setFocusable(editMode); // never steal focus from iRacing while locked
  w.win.setResizable(editMode);
  w.win.webContents.executeJavaScript(`document.body.classList.toggle('edit', ${editMode})`).catch(() => {});
  layout(w);
}

function setEditMode(on) {
  editMode = on;
  if (cfg.launchWithIRacing) applySleep(); // edit mode wakes the windows up even without iRacing
  console.log(`[mode] ${on ? 'edit (clickable)' : 'locked (click-through)'}`);
  for (const w of wins.values()) applyMode(w);
  updateVisibility();
  refreshTray();
}

// ---- Badges & mute ---------------------------------------------------------------------------
// Briefly shows a badge inside a window (works while locked/click-through too).
function flashBadge(w, text, ms = 1500) {
  if (!w) return;
  const js = `(() => {
    let b = document.getElementById('__brainrot_badge');
    if (!b) {
      b = document.createElement('div'); b.id = '__brainrot_badge';
      b.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;' +
        'background:rgba(0,0,0,.78);color:#fff;font:600 15px system-ui,"Segoe UI",sans-serif;white-space:nowrap;' +
        'padding:8px 14px;border-radius:999px;pointer-events:none;transition:opacity .3s';
      document.documentElement.appendChild(b);
    }
    b.textContent = ${JSON.stringify(text)}; b.style.opacity = '1';
    clearTimeout(window.__brainrotBadgeT);
    window.__brainrotBadgeT = setTimeout(() => { b.style.opacity = '0'; }, ${ms});
  })()`;
  w.view.webContents.executeJavaScript(js).catch(() => {});
}
function flashAll(text, ms) { for (const w of wins.values()) flashBadge(w, text, ms); }

function syncMuteButtons() {
  for (const w of wins.values()) {
    w.win.webContents.executeJavaScript(`window.setMuted && window.setMuted(${!!specOf(w.id)?.muted})`).catch(() => {});
  }
}

function setMuted(id, muted) {
  const spec = specOf(id);
  if (!spec) return;
  spec.muted = muted;
  flashBadge(wins.get(id), muted ? '🔇 Muted' : '🔊 Sound on');
}
function toggleMute(id) {
  const spec = specOf(id);
  if (!spec) return;
  setMuted(id, !spec.muted);
  changed(); updateVisibility(); syncMuteButtons();
}
// Hotkeys for a whole type: if anything of that type is audible, mute all of it; otherwise unmute all.
function toggleMuteType(type) {
  const list = cfg.windows.filter((s) => s.type === type);
  if (!list.length) return;
  const mute = list.some((s) => !s.muted);
  for (const s of list) setMuted(s.id, mute);
  changed(); updateVisibility(); syncMuteButtons();
}
function toggleAllMute() {
  cfg.allMuted = !cfg.allMuted;
  saveSoon(); updateVisibility(); refreshTray();
  flashAll(cfg.allMuted ? '🔇 Everything muted' : '🔊 Sound back on');
}

ipcMain.on('toggle-mute', (e) => {
  const w = [...wins.values()].find((x) => x.win.webContents === e.sender);
  if (w) toggleMute(w.id);
});

// Is there a caution / yellow right now (per the chosen mode)?
function flagActive() {
  if (Date.now() < previewUntil) return true; // tray "Preview a caution"
  if (sim.state !== 'connected') return false;
  const f = sim.flags;
  const caution = (f & (FLAG.caution | FLAG.cautionWaving)) !== 0;
  const local = (f & (FLAG.yellow | FLAG.yellowWaving)) !== 0;
  // "Hide at one lap to green": treat the last caution lap as green already.
  if (cfg.cautionHideAt === 'onetogo' && (f & FLAG.oneLapToGreen)) return false;
  return cfg.showWhen === 'yellow' ? caution || local : caution;
}

function overlayVisible() {
  if (hidden) return false;
  if (editMode) return true;
  switch (cfg.showWhen) {
    case 'always': return true;
    case 'caution':
    case 'yellow': return flagActive();
    default: return iracingRunning;
  }
}

function updateVisibility() {
  const visible = overlayVisible();
  for (const w of wins.values()) {
    const spec = specOf(w.id);
    if (!spec) continue;
    const show = visible && spec.enabled;
    if (show && !w.win.isVisible()) { w.win.showInactive(); applyPaused(w); }
    if (!show && w.win.isVisible()) { w.win.hide(); applyPaused(w); }
    if (show) w.win.setAlwaysOnTop(true, 'screen-saver');
    w.view.webContents.setAudioMuted(!!spec.muted || cfg.allMuted || !show);
  }
  if (radioWin) radioWin.webContents.setAudioMuted(cfg.radio.muted || cfg.allMuted || !visible);
  if (fxWin) fxWin.webContents.setAudioMuted(!cfg.fx.enabled || cfg.allMuted || (cfg.fx.when === 'overlay' && !visible));
  applyStory();
}

// ---------------------------------------------------------------------------------------------
// Gameplay windows: single source or shuffle, each with its own switch timer
// ---------------------------------------------------------------------------------------------
// ---- Volume, pausing hidden windows, performance mode -----------------------------------------
const FEED_VOLUME_JS = (v) => `(() => {
  window.__brainrotVol = ${v};
  const set = (el) => { try { el.volume = window.__brainrotVol; } catch {} };
  document.querySelectorAll('video, audio').forEach(set);
  if (!window.__brainrotVolHook) {
    window.__brainrotVolHook = true;
    document.addEventListener('play', (e) => set(e.target), true);
    document.addEventListener('loadedmetadata', (e) => set(e.target), true);
  }
})()`;
function applyVolume(w) {
  const spec = specOf(w.id);
  if (!spec || (w.type !== 'gameplay' && w.type !== 'feed')) return;
  const v = Math.max(0, Math.min(100, Number(spec.volume ?? 100)));
  const js = w.type === 'feed' ? FEED_VOLUME_JS(v / 100) : `window.setVolume && window.setVolume(${v})`;
  w.view.webContents.executeJavaScript(js).catch(() => {});
}
function setWindowVolume(id, v) {
  const spec = specOf(id);
  if (!spec) return;
  spec.volume = v;
  const w = wins.get(id);
  if (w) { applyVolume(w); flashBadge(w, `🔊 Volume ${v}%`); }
  changed();
}

// Hidden windows stop playing – saves CPU/GPU for the sim (important in caution mode).
function applyPaused(w) {
  if (!w || w.closing) return;
  const paused = !w.win.isVisible();
  if (w.type === 'feed') { if (paused) w.view.webContents.executeJavaScript("document.querySelectorAll('video').forEach((v) => v.pause())").catch(() => {}); }
  else if (w.type === 'gameplay') w.view.webContents.executeJavaScript(`window.setPaused && window.setPaused(${paused})`).catch(() => {});
}

function setPerformance(on) {
  cfg.performance = on; changed();
  for (const w of wins.values()) if (w.type === 'gameplay') startGameplay(w); // reload with the new quality
  notify('Performance mode', on ? 'On – lower video quality and 30 fps sims, to leave more GPU for iRacing.' : 'Off – full quality.');
}

function pickSource(w) {
  const spec = specOf(w.id);
  if (!spec) return 'subway';
  if (spec.play !== 'shuffle') return SOURCES[spec.play] ? spec.play : 'subway';
  const list = (spec.shuffleFrom || []).filter((k) => SOURCES[k]);
  if (!list.length) return 'subway';
  const others = list.length > 1 ? list.filter((k) => k !== w.gp.source) : list;
  return others[Math.floor(Math.random() * others.length)];
}

function loadSource(w, src) {
  const spec = specOf(w.id);
  const wc = w.view.webContents;
  const kind = SOURCES[src]?.kind;
  const fit = spec?.fit || 'cover';
  if (kind === 'youtube') {
    wc.loadURL(ytPlayerURL({ videos: JSON.stringify(cfg.pools?.[src] || YT_POOLS[src] || []), fit, lowres: cfg.performance ? '1' : '' }));
  } else if (kind === 'sim') {
    wc.loadFile(path.join(UI, 'sims.html'), { query: { sim: src, fps: cfg.performance ? '30' : '60' } });
  } else {
    const dir = cfg.videosFolder || DEFAULT_VIDEOS_DIR;
    let files = [];
    let error = '';
    try {
      files = fs.statSync(dir).isDirectory()
        ? fs.readdirSync(dir).filter((f) => VIDEO_EXT.test(f)).sort().map((f) => path.join(dir, f))
        : [dir];
    } catch { error = `Folder not found: ${dir}`; }
    if (!files.length && !error) error = `No .mp4/.webm files in ${dir}`;
    wc.loadFile(path.join(UI, 'player.html'), {
      query: { list: JSON.stringify(files.map((f) => pathToFileURL(f).href)), fit, error },
    });
  }
}

const playKey = (spec) => JSON.stringify([spec.play, spec.play === 'shuffle' ? spec.shuffleFrom : null]);

// (Re)start a gameplay window with a freshly picked source.
function startGameplay(w) {
  if (!w || w.type !== 'gameplay') return;
  w.playKey = playKey(specOf(w.id) || {});
  w.gp.source = pickSource(w);
  w.gp.startedAt = Date.now();
  w.pendingBadge = `▶ ${SOURCES[w.gp.source].label}`;
  loadSource(w, w.gp.source);
  setFrameLabel(w);
  console.log(`[gameplay] ${w.id}: ${w.gp.source}`);
  broadcastSource(w);
  refreshTray();
}

// Switch to something else: another source when shuffling, otherwise another video / new round.
function switchGameplay(w) {
  if (!w || w.type !== 'gameplay') return;
  const spec = specOf(w.id);
  if (spec.play === 'shuffle' || SOURCES[w.gp.source]?.kind === 'folder') { startGameplay(w); return; }
  w.gp.startedAt = Date.now();
  w.view.webContents.executeJavaScript('window.nextGameplay && window.nextGameplay()').catch(() => {});
  const kind = SOURCES[w.gp.source]?.kind;
  flashBadge(w, `▶ ${SOURCES[w.gp.source].label} – ${kind === 'sim' ? 'new round' : 'another video'}`, 2200);
}

function startSwitchTimers() {
  setInterval(() => {
    for (const w of wins.values()) {
      const spec = specOf(w.id);
      if (w.type !== 'gameplay' || !spec?.enabled) continue;
      const secs = Number(spec.switchEvery) || 0;
      if (secs > 0 && Date.now() - w.gp.startedAt >= secs * 1000) switchGameplay(w);
    }
  }, 5000);
}

// ---------------------------------------------------------------------------------------------
// Story reader (a transparent layer on top of one gameplay window)
// ---------------------------------------------------------------------------------------------
let storyView = null;
let storyHost = null;
let stories = [];
let storiesFetchedAt = 0;
const BUILTIN_STORIES = JSON.parse(fs.readFileSync(path.join(UI, 'stories.json'), 'utf8'));

function makeStoryView() {
  storyView = new WebContentsView({ webPreferences: { backgroundThrottling: false, contextIsolation: true, sandbox: true } });
  storyView.setBackgroundColor('#00000000');
  storyView.webContents.loadFile(path.join(UI, 'story.html'));
  storyView.webContents.on('did-finish-load', () => { pushStories(); applyStory(); });
  storyView.webContents.on('render-process-gone', () => setTimeout(() => storyView.webContents.reload(), 2000));
}

function storyTarget() {
  const gws = cfg.windows.filter((s) => s.type === 'gameplay' && s.enabled);
  const chosen = gws.find((s) => s.id === cfg.story.windowId) || gws[0];
  return chosen ? wins.get(chosen.id) : null;
}

function detachStory() {
  if (!storyHost) return;
  try { storyHost.win.contentView.removeChildView(storyView); } catch {}
  storyHost.extra = storyHost.extra.filter((v) => v !== storyView);
  storyHost = null;
}

function attachStory() {
  if (!storyView) return;
  const target = storyTarget();
  if (target === storyHost) return;
  detachStory();
  if (!target) return;
  target.win.contentView.addChildView(storyView);
  target.extra.push(storyView);
  storyHost = target;
  layout(target);
}

function cleanText(s) {
  return String(s || '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')      // markdown links
    .replace(/https?:\/\/\S+/g, '')               // bare urls
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x200B;/g, '')
    .replace(/[*_~`>#^|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchReddit() {
  const out = [];
  for (const sub of cfg.story.subreddits || []) {
    try {
      const r = await net.fetch(`https://www.reddit.com/r/${encodeURIComponent(sub)}/top.json?t=week&limit=40&raw_json=1`, {
        headers: { 'User-Agent': chromeLikeUA(), Accept: 'application/json' },
      });
      if (!r.ok) { console.log(`[story] r/${sub}: HTTP ${r.status}`); continue; }
      const j = await r.json();
      for (const c of j?.data?.children || []) {
        const d = c.data || {};
        if (d.over_18 || d.stickied || !d.selftext || d.selftext === '[removed]' || d.selftext === '[deleted]') continue;
        const body = cleanText(d.selftext);
        if (body.length < 300 || body.length > 3500) continue;
        out.push({ sub: `r/${d.subreddit}`, title: cleanText(d.title), body });
      }
    } catch (e) { console.log(`[story] r/${sub}: ${e.message}`); }
  }
  return out;
}

let storiesLoading = null;
function loadStories(force = false) {
  if (storiesLoading) return storiesLoading;
  if (!force && stories.length && Date.now() - storiesFetchedAt < 2 * 3600 * 1000) return Promise.resolve();
  storiesLoading = (async () => {
    let list = [];
    if (cfg.story.source === 'reddit') list = await fetchReddit();
    if (!list.length) list = BUILTIN_STORIES;
    stories = list;
    storiesFetchedAt = Date.now();
    console.log(`[story] ${stories.length} stories (${list === BUILTIN_STORIES ? 'built-in' : 'reddit'})`);
    pushStories();
  })().finally(() => { storiesLoading = null; });
  return storiesLoading;
}

function pushStories() {
  storyView?.webContents.executeJavaScript(`window.storyCtl && storyCtl.setStories(${JSON.stringify(stories)})`).catch(() => {});
}

function applyStory() {
  if (!storyView) return;
  attachStory();
  const active = !!cfg.story.enabled && overlayVisible() && !!storyHost;
  const muted = !!cfg.story.muted || cfg.allMuted;
  if (active && !stories.length) loadStories();
  storyView.webContents.executeJavaScript(
    `window.storyCtl && storyCtl.update(${JSON.stringify({ active, muted, rate: Number(cfg.story.rate) || 1.1, volume: Number(cfg.story.volume ?? 100) / 100 })})`,
  ).catch(() => {});
}

// ---------------------------------------------------------------------------------------------
// Radio (hidden window, sound only)
// ---------------------------------------------------------------------------------------------
let radioWin = null;
function applyRadio(reload = true) {
  if (!radioWin) {
    radioWin = new BrowserWindow({
      show: false, width: 400, height: 300, skipTaskbar: true,
      webPreferences: { partition: 'persist:gameplay', backgroundThrottling: false, contextIsolation: true, sandbox: true },
    });
    radioWin.webContents.setUserAgent(chromeLikeUA());
    radioWin.on('close', (e) => { if (!quitting) e.preventDefault(); });
  }
  if (reload) {
    const st = sleeping() ? null : RADIO_STATIONS[cfg.radio.station];
    if (!st) radioWin.loadURL('about:blank');
    else radioWin.loadURL(ytPlayerURL({ videos: JSON.stringify(st.videos), volume: String(cfg.radio.volume ?? 35) }));
  } else {
    radioWin.webContents.executeJavaScript(`window.setVolume && setVolume(${Number(cfg.radio.volume) || 35})`).catch(() => {});
  }
  updateVisibility();
}

// ---------------------------------------------------------------------------------------------
// Presets
// ---------------------------------------------------------------------------------------------
function allPresets() {
  const custom = CUSTOM_SLOTS.filter((id) => cfg.customPresets?.[id])
    .map((id, i) => ({ id, label: cfg.customPresets[id].label || `Custom ${i + 1}`, s: cfg.customPresets[id].s }));
  return [...PRESETS, ...custom];
}

function snapshot() {
  const bounds = {};
  for (const w of wins.values()) bounds[w.id] = w.win.getBounds();
  return {
    opacity: cfg.opacity,
    windows: clone(cfg.windows),
    story: { enabled: cfg.story.enabled, muted: cfg.story.muted, windowId: cfg.story.windowId, source: cfg.story.source, rate: cfg.story.rate },
    radio: { ...cfg.radio },
    bounds,
  };
}

function saveCustom(slot) {
  const n = CUSTOM_SLOTS.indexOf(slot) + 1;
  cfg.customPresets = { ...(cfg.customPresets || {}), [slot]: { label: `Custom ${n}`, s: snapshot() } };
  cfg.activePreset = slot;
  saveSoon(); refreshTray();
  notify('Preset saved', `Saved the current windows and their positions as Custom ${n}.`);
}

async function applyPreset(presetId) {
  const p = allPresets().find((x) => x.id === presetId);
  if (!p) return;
  const before = { radio: cfg.radio.station, storySource: cfg.story.source, performance: cfg.performance, showWhen: cfg.showWhen, preset: cfg.activePreset };
  const { windows, bounds, layout, ...rest } = clone(p.s);
  // Only the caution preset changes when the overlay shows; leaving it restores the previous choice.
  if (rest.showWhen && before.showWhen !== rest.showWhen) cfg.showWhenBeforePreset = before.showWhen;
  if (!rest.showWhen && before.preset === 'caution' && cfg.showWhenBeforePreset) { rest.showWhen = cfg.showWhenBeforePreset; delete cfg.showWhenBeforePreset; }
  cfg = merge(cfg, rest);
  if (windows) cfg.windows = windows.map(normalizeWindow);
  if (bounds) cfg.bounds = { ...(cfg.bounds || {}), ...bounds };
  cfg.activePreset = presetId;
  syncWindows();
  syncFlagReader();
  for (const w of wins.values()) w.win.setOpacity(cfg.opacity);
  if (cfg.performance !== before.performance) for (const w of wins.values()) if (w.type === 'gameplay') startGameplay(w);
  for (const w of wins.values()) if (w.type === 'chat') pushChatSize(w);
  if (cfg.showWhen !== before.showWhen) { lastFlagActive = !(needsFlags() && flagActive()); onFlagsChanged(); }
  if (cfg.radio.station !== before.radio) applyRadio(true); else applyRadio(false);
  if (cfg.story.source !== before.storySource) loadStories(true);
  // First time this preset is used: arrange its windows neatly.
  if (layout && cfg.windows.some((s) => !cfg.bounds?.[s.id])) arrangeWindows(layout, true);
  updateVisibility();
  saveSoon(); refreshTray();
  for (const w of wins.values()) w.pendingBadge = `Preset: ${p.label}`;
  for (const w of wins.values()) if (w.type === 'feed') flashBadge(w, `Preset: ${p.label}`, 2500);
  console.log(`[preset] ${presetId} – ${cfg.windows.length} windows, sounds ${cfg.fx.level}, show ${cfg.showWhen}`);
  if (presetId === 'caution') notify('Oval caution party', 'The overlay now only appears under a full-course yellow. Use Show overlay > Preview a caution to see it.');
  await checkLogin();
}
function nextPreset() {
  const list = allPresets();
  const i = list.findIndex((p) => p.id === cfg.activePreset);
  applyPreset(list[(i + 1) % list.length].id);
}

// ---------------------------------------------------------------------------------------------
// Adding / removing windows
// ---------------------------------------------------------------------------------------------
const newId = (prefix) => `${prefix}${Date.now().toString(36)}${Math.floor(Math.random() * 1e3)}`;

function addWindow(spec) {
  if (cfg.windows.length >= MAX_WINDOWS) { notify('iBrainrot', `That's ${MAX_WINDOWS} windows – the maximum.`); return; }
  cfg.windows.push(normalizeWindow(spec));
  changed();
  syncWindows();
  syncFlagReader();
  setEditMode(true); // so you can put it where you want
  if (spec.type === 'feed') checkLogin();
}

function removeWindow(id) {
  cfg.windows = cfg.windows.filter((s) => s.id !== id);
  if (cfg.bounds) delete cfg.bounds[id];
  changed();
  syncWindows();
  syncFlagReader();
}

// ---------------------------------------------------------------------------------------------
// Feed windows (Reels / TikTok / Shorts) with auto-advance
// ---------------------------------------------------------------------------------------------
const FIND_BEST_VIDEO = `
  const vids = [...document.querySelectorAll('video')];
  let best = null, bestArea = 0;
  for (const v of vids) {
    const r = v.getBoundingClientRect();
    const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
    const h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
    if (w * h > bestArea) { bestArea = w * h; best = v; }
  }
`;

const PROBE_JS = `(() => {
  ${FIND_BEST_VIDEO}
  if (!best || bestArea < 2000) return null;
  if (best.paused && best.readyState > 2) best.play().catch(() => {});
  const r = best.getBoundingClientRect();
  return { key: best.currentSrc || ('el' + vids.indexOf(best) + '@' + Math.round(r.top)), t: best.currentTime };
})()`;

const SCROLL_JS = `(() => {
  ${FIND_BEST_VIDEO}
  let el = best && best.parentElement;
  while (el && el !== document.body) {
    const s = getComputedStyle(el);
    if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 10) {
      el.scrollBy({ top: el.clientHeight, behavior: 'smooth' });
      return 'container';
    }
    el = el.parentElement;
  }
  (document.scrollingElement || document.documentElement).scrollBy({ top: innerHeight, behavior: 'smooth' });
  return 'window';
})()`;

// ---- Login handling -------------------------------------------------------------------------
// All feed windows share one persistent session ("persist:feed"), so one login covers every feed
// window and survives restarts. Cookies are flushed to disk as soon as they change.
const LOGIN_COOKIE = {
  instagram: { domain: 'instagram.com', name: 'sessionid', site: 'Instagram', required: true },
  tiktok: { domain: 'tiktok.com', name: 'sessionid', site: 'TikTok', required: false },
  shorts: { domain: 'youtube.com', name: 'SID', site: 'YouTube', required: false },
};
const feedSession = () => session.fromPartition('persist:feed');
const loggedIn = {}; // platform -> bool

async function platformLoggedIn(platform) {
  const c = LOGIN_COOKIE[platform];
  if (!c || !c.required) return true; // works logged-out, or custom URL we can't check
  const cookies = await feedSession().cookies.get({ name: c.name });
  return cookies.some((k) => k.domain.replace(/^\./, '').endsWith(c.domain) && k.value);
}
async function refreshLoginState() {
  for (const p of Object.keys(LOGIN_COOKIE)) loggedIn[p] = await platformLoggedIn(p);
}
// Unlock and ask to log in if an enabled feed window needs a login we don't have.
async function checkLogin() {
  await refreshLoginState();
  const need = cfg.windows.find((s) => s.type === 'feed' && s.enabled && loggedIn[s.platform] === false);
  if (!need) return true;
  setEditMode(true);
  promptLogin(need.platform);
  return false;
}

function notify(title, body) {
  if (Notification.isSupported()) new Notification({ title, body, icon: appIcon() }).show();
  else tray?.displayBalloon?.({ title, content: body });
}

function promptLogin(platform) {
  const site = LOGIN_COOKIE[platform]?.site || 'the feed';
  notify(`Log in to ${site}`, `Click into the ${site} window and log in. You stay logged in after that. Press ${cfg.hotkeys.editMode} to lock when done.`);
}

function watchLogin() {
  const ses = feedSession();
  let flushTimer;
  ses.cookies.on('changed', () => {
    clearTimeout(flushTimer);
    flushTimer = setTimeout(async () => {
      ses.cookies.flushStore().catch(() => {});
      const before = { ...loggedIn };
      await refreshLoginState();
      const newly = Object.keys(loggedIn).find((p) => before[p] === false && loggedIn[p] && LOGIN_COOKIE[p].required);
      if (newly && editMode) notify('Logged in', `Saved – you stay logged in. Press ${cfg.hotkeys.editMode} to lock the overlay.`);
    }, 1000);
  });
}

function loadFeed(w) {
  const spec = specOf(w.id);
  if (!spec) return;
  w.loadedPlatform = spec.platform;
  w.view.webContents.loadURL(PLATFORMS[spec.platform]?.url || spec.platform);
  setFrameLabel(w);
}

async function probe(wc) {
  try { return await wc.executeJavaScript(PROBE_JS, true); } catch { return null; }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const USER_PAUSE_MS = 20000;

// Move a feed window to the next clip. Tries ArrowDown, scrolling the clip's scroll container, then
// a mouse-wheel event – stopping as soon as the clip on screen changes. Everything is injected into
// the page itself, never the OS keyboard/mouse, so iRacing is unaffected.
async function nextClip(w, reason = 'manual') {
  if (!w || w.type !== 'feed' || w.adv.busy) return;
  const adv = w.adv;
  adv.busy = true;
  const wc = w.view.webContents;
  const before = (await probe(wc))?.key ?? adv.key;
  adv.lastNext = Date.now();
  adv.loops = 0;
  adv.since = Date.now();

  const attempts = [
    ['key', () => {
      wc.sendInputEvent({ type: 'keyDown', keyCode: 'Down' });
      wc.sendInputEvent({ type: 'keyUp', keyCode: 'Down' });
    }],
    ['scroll', () => wc.executeJavaScript(SCROLL_JS, true).catch(() => {})],
    ['wheel', () => {
      const { width, height } = w.view.getBounds();
      wc.sendInputEvent({ type: 'mouseWheel', x: Math.round(width / 2), y: Math.round(height / 2), deltaX: 0, deltaY: -600 });
    }],
  ];
  if (w.preferredMethod) attempts.sort((a, b) => (b[0] === w.preferredMethod) - (a[0] === w.preferredMethod));
  let how = 'nothing worked';
  for (const [name, fn] of attempts) {
    if (w.closing) break;
    w.lastSynthetic = Date.now();
    await fn();
    await wait(1300);
    const r = await probe(wc);
    if (r && r.key !== before) { how = name; w.preferredMethod = name; break; }
  }
  adv.busy = false;
  adv.lastNext = Date.now();
  console.log(`[feed] ${w.id}: next (${reason}) via ${how}`);
}

function startAutoAdvance() {
  setInterval(() => {
    for (const w of wins.values()) if (w.type === 'feed') tickFeed(w);
  }, 1000);
}

async function tickFeed(w) {
  const spec = specOf(w.id);
  const adv = w.adv;
  if (!spec || !spec.enabled || !spec.autoAdvance || !overlayVisible() || adv.busy || w.closing) return;
  if (loggedIn[spec.platform] === false) return;               // don't type into a login form
  if (Date.now() - w.lastUserInput < USER_PAUSE_MS) return;     // you're using it yourself
  const r = await probe(w.view.webContents);
  const now = Date.now();

  if (!r) {
    adv.noVideoSince ??= now;
    if (now - adv.noVideoSince > 10000 && now - adv.lastNext > 5000) nextClip(w, 'no video on screen');
    return;
  }
  adv.noVideoSince = null;

  if (r.key !== adv.key) { Object.assign(adv, { key: r.key, lastT: r.t, since: now, loops: 0 }); return; }
  if (now - adv.lastNext < 2500) { adv.lastT = r.t; return; }

  if (adv.lastT > 1 && r.t + 1 < adv.lastT) adv.loops++; // playhead jumped back => clip looped
  adv.lastT = r.t;

  const fixedSecs = Number(spec.advanceAfter);
  if (fixedSecs > 0) {
    // Timed mode: move on every N seconds, whether the clip has finished or not.
    if (now - adv.since >= fixedSecs * 1000) nextClip(w, `every ${fixedSecs}s`);
    return;
  }
  const maxMs = (cfg.feedMaxSecondsPerVideo || 0) * 1000;
  if (adv.loops >= (cfg.feedPlaysPerVideo || 1)) nextClip(w, 'clip finished');
  else if (maxMs && now - adv.since > maxMs) nextClip(w, 'max time reached');
}

// ---------------------------------------------------------------------------------------------
// iRacing detection
// ---------------------------------------------------------------------------------------------
function pollIRacing() {
  if (process.platform !== 'win32') return;
  execFile('tasklist', ['/NH', '/FO', 'CSV'], { windowsHide: true, maxBuffer: 8 * 1024 * 1024 }, (err, out) => {
    const list = (out || '').toLowerCase();
    const running = !err && cfg.iracingProcesses.some((p) => list.includes(`"${p.toLowerCase()}"`));
    if (running !== iracingRunning) { iracingRunning = running; refreshTray(); applySleep(); }
    updateVisibility(); // also re-asserts always-on-top
  });
}

// ---------------------------------------------------------------------------------------------
// iRacing flags (for "only during cautions")
//
// iRacing publishes live telemetry in a shared-memory block ("Local\IRSDKMemMapFileName", layout
// from the iRacing SDK). A small PowerShell script built into Windows reads the SessionFlags value
// 4× a second and prints it whenever it changes – no extra software, no native modules.
// ---------------------------------------------------------------------------------------------
const FLAG_READER_PS = String.raw`
$ErrorActionPreference = 'Stop'
try { Add-Type -AssemblyName System.Core } catch {}
$names = @('SessionFlags','PlayerCarMyIncidentCount','PlayerCarPosition','OnPitRoad','Lap','LapBestLapTime','IsOnTrack','SessionState','SessionNum','SessionUniqueID','CarLeftRight')
$inv = [Globalization.CultureInfo]::InvariantCulture
$acc = $null; $mmf = $null; $vars = $null; $infoVer = -1; $types = ''; $last = ''; $quiet = 0
while ($true) {
  try {
    if (-not $acc) {
      $mmf = [System.IO.MemoryMappedFiles.MemoryMappedFile]::OpenExisting('Local\IRSDKMemMapFileName', [System.IO.MemoryMappedFiles.MemoryMappedFileRights]::Read)
      $acc = $mmf.CreateViewAccessor(0, 0, [System.IO.MemoryMappedFiles.MemoryMappedFileAccess]::Read)
      $vars = $null; $infoVer = -1
    }
    $status = $acc.ReadInt32(4)
    if (($status -band 1) -eq 0) { $vars = $null; $infoVer = -1; $out = 'disconnected' }
    else {
      if (-not $vars) {
        $vars = @{}
        $numVars = $acc.ReadInt32(24); $varHdr = $acc.ReadInt32(28)
        $nameBytes = New-Object byte[] 32
        for ($i = 0; $i -lt $numVars; $i++) {
          $base = $varHdr + $i * 144
          [void]$acc.ReadArray($base + 16, $nameBytes, 0, 32)
          $n = [System.Text.Encoding]::ASCII.GetString($nameBytes).Split([char]0)[0]
          if ($names -contains $n) { $vars[$n] = @($acc.ReadInt32($base), $acc.ReadInt32($base + 4)) }
        }
      }
      $upd = $acc.ReadInt32(12)
      if ($upd -ne $infoVer) {
        $infoVer = $upd
        $len = $acc.ReadInt32(16); $ioff = $acc.ReadInt32(20)
        $yb = New-Object byte[] $len
        [void]$acc.ReadArray($ioff, $yb, 0, $len)
        $yaml = [System.Text.Encoding]::GetEncoding(28591).GetString($yb)
        $types = ''
        foreach ($m in [regex]::Matches($yaml, 'SessionNum:\s*(\d+)[\s\S]*?SessionType:\s*([^\r\n]+)')) {
          $types += $m.Groups[1].Value + '=' + ($m.Groups[2].Value.Trim() -replace '[^A-Za-z ]', '') + ';'
        }
      }
      $numBuf = $acc.ReadInt32(32); $best = 0; $bestTick = -1
      for ($b = 0; $b -lt $numBuf; $b++) { $t = $acc.ReadInt32(48 + $b * 16); if ($t -gt $bestTick) { $bestTick = $t; $best = $b } }
      $bufOff = $acc.ReadInt32(48 + $best * 16 + 4)
      $parts = @()
      foreach ($n in $names) {
        $s = 'null'
        if ($vars.ContainsKey($n)) {
          $ty = $vars[$n][0]; $o = $bufOff + $vars[$n][1]
          switch ($ty) {
            1 { $s = [string][int]$acc.ReadByte($o) }
            2 { $s = $acc.ReadInt32($o).ToString($inv) }
            3 { $s = $acc.ReadUInt32($o).ToString($inv) }
            4 { $x = [double]$acc.ReadSingle($o); if ([double]::IsNaN($x) -or [double]::IsInfinity($x)) { $s = 'null' } else { $s = ([math]::Round($x, 3)).ToString($inv) } }
            5 { $x = $acc.ReadDouble($o); if ([double]::IsNaN($x) -or [double]::IsInfinity($x)) { $s = 'null' } else { $s = ([math]::Round($x, 3)).ToString($inv) } }
          }
        }
        $parts += '"' + $n + '":' + $s
      }
      $out = 'T {' + ($parts -join ',') + ',"Types":"' + $types + '"}'
    }
  } catch {
    if ($acc) { try { $acc.Dispose() } catch {} ; $acc = $null }
    if ($mmf) { try { $mmf.Dispose() } catch {} ; $mmf = $null }
    $out = 'nosim'
  }
  $quiet++
  if ($out -ne $last -or $quiet -ge 40) { [Console]::Out.WriteLine($out); [Console]::Out.Flush(); $last = $out; $quiet = 0 }
  Start-Sleep -Milliseconds 250
}
`;
const sim = { state: 'nosim', flags: 0 };   // state: nosim | disconnected | noflags | connected
let previewUntil = 0;
let flagReader = null;
let lastFlagActive = false;

function startFlagReader() {
  if (process.platform !== 'win32' || flagReader) return;
  const { spawn } = require('child_process');
  const encoded = Buffer.from(FLAG_READER_PS, 'utf16le').toString('base64');
  flagReader = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', encoded],
    { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
  let buf = '';
  flagReader.stdout.on('data', (d) => {
    buf += d.toString();
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      handleTelemetryLine(line);
    }
  });
  flagReader.stderr.on('data', (d) => logError('flag reader', d.toString().trim().slice(0, 500)));
  flagReader.on('exit', (code) => {
    flagReader = null;
    if (!quitting && needsTelemetry()) { logError('flag reader', `stopped (${code}), restarting`); setTimeout(startFlagReader, 5000); }
  });
}
function stopFlagReader() { if (flagReader) { const p = flagReader; flagReader = null; p.kill(); } }
const needsFlags = () => cfg.showWhen === 'caution' || cfg.showWhen === 'yellow';
const needsTelemetry = () => needsFlags() || !!cfg.fx?.enabled || cfg.windows.some((s) => s.type === 'chat' || s.type === 'aura');
function syncFlagReader() { if (needsTelemetry()) startFlagReader(); else stopFlagReader(); }

function handleTelemetryLine(line) {
  if (!line) return;
  if (line.startsWith('T ')) {
    let t;
    try { t = JSON.parse(line.slice(2)); } catch { return; }
    sim.state = 'connected';
    sim.flags = Number(t.SessionFlags) >>> 0;
    onTelemetry(t);
  } else {
    sim.state = line; sim.flags = 0;
    onTelemetry(null);
  }
  onFlagsChanged();
}

// Called whenever the flags (or the preview) change.
function onFlagsChanged() {
  const active = needsFlags() && flagActive();
  if (active !== lastFlagActive) {
    lastFlagActive = active;
    console.log(`[flags] ${active ? 'CAUTION – showing overlay' : 'caution over – hiding overlay'} (flags 0x${sim.flags.toString(16)}, ${sim.state})`);
    updateVisibility();
    if (active) setTimeout(() => flashAll(cfg.showWhen === 'yellow' ? '🟡 Yellow flag – brainrot time' : '🟡 Caution – brainrot time', 2500), 300);
  }
  refreshTray();
}

// ---------------------------------------------------------------------------------------------
// Race events from telemetry → live chat, aura meter, event sounds, screen shake
// ---------------------------------------------------------------------------------------------
let prevT = null;
let lapIncidents = 0;
const aura = { total: 0, session: null };
const AURA_DELTAS = { overtake: 750, lostPosition: -500, incident: -1000, bestLap: 1500, cleanLap: 100, green: 250,
  cleanStreak: 500, milestone: 250, alongside: 50 };
const AURA_REASON = { overtake: 'overtake', lostPosition: 'lost a place', incident: 'crash out', bestLap: 'personal best',
  cleanLap: 'clean lap', green: 'survived the caution', checkered: 'finish', cleanStreak: 'clean streak', milestone: 'lap milestone',
  alongside: 'wheel to wheel' };
let cleanStreak = 0;
let lastAlongside = 0;

function sessionTypeOf(t) {
  const m = new Map(String(t.Types || '').split(';').filter(Boolean).map((p) => p.split('=')));
  return (m.get(String(t.SessionNum)) || '').toLowerCase();
}

function onTelemetry(t) {
  if (!t) { if (prevT) raceEvent({ type: 'stop' }, { quiet: true }); prevT = null; return; }
  const p = prevT;
  prevT = t;
  const key = `${t.SessionUniqueID}/${t.SessionNum}`;
  if (aura.session !== key) {
    // New session: fresh aura, and don't fire events from the first sample.
    aura.session = key; aura.total = 0; lapIncidents = 0; cleanStreak = 0; pushAuraAll({ reset: true });
    return;
  }
  if (!p) return;
  const isRace = sessionTypeOf(t).includes('race');
  const racing = !!t.IsOnTrack && t.SessionState >= 3 && t.SessionState <= 5;
  const caution = (f) => (f & (FLAG.caution | FLAG.cautionWaving)) !== 0;

  if (t.PlayerCarMyIncidentCount > p.PlayerCarMyIncidentCount) {
    const amount = t.PlayerCarMyIncidentCount - p.PlayerCarMyIncidentCount;
    lapIncidents += amount;
    raceEvent({ type: 'incident', amount, total: t.PlayerCarMyIncidentCount });
  }
  if (isRace && racing && !t.OnPitRoad && p.PlayerCarPosition > 0 && t.PlayerCarPosition > 0 && t.PlayerCarPosition !== p.PlayerCarPosition) {
    const d = p.PlayerCarPosition - t.PlayerCarPosition;
    raceEvent(d > 0 ? { type: 'overtake', gained: d, pos: t.PlayerCarPosition, prev: p.PlayerCarPosition }
      : { type: 'lostPosition', lost: -d, pos: t.PlayerCarPosition, prev: p.PlayerCarPosition });
  }
  if (t.OnPitRoad && !p.OnPitRoad) raceEvent({ type: 'pitIn' });
  if (!t.OnPitRoad && p.OnPitRoad) raceEvent({ type: 'pitOut' });
  if (t.LapBestLapTime > 0 && p.LapBestLapTime > 0 && t.LapBestLapTime < p.LapBestLapTime - 0.0005) raceEvent({ type: 'bestLap', time: t.LapBestLapTime });
  if (t.Lap > p.Lap && p.Lap > 0 && t.IsOnTrack && !t.OnPitRoad) {
    if (lapIncidents === 0) {
      cleanStreak++;
      if (cleanStreak % 5 === 0) raceEvent({ type: 'cleanStreak', laps: cleanStreak, lap: t.Lap });
      else raceEvent({ type: 'cleanLap', lap: t.Lap });
    } else cleanStreak = 0;
    lapIncidents = 0;
    if (t.Lap % 10 === 0) setTimeout(() => raceEvent({ type: 'milestone', lap: t.Lap }), 2500);
  }
  if (t.PlayerCarMyIncidentCount > p.PlayerCarMyIncidentCount) cleanStreak = 0;
  // A car right beside you (the spotter's "car left/right"): suspense, at most every 25 s.
  const beside = (v) => v >= 2 && v <= 6;
  if (isRace && racing && !t.OnPitRoad && beside(t.CarLeftRight) && !beside(p.CarLeftRight) && Date.now() - lastAlongside > 25000) {
    lastAlongside = Date.now();
    raceEvent({ type: 'alongside', side: [0, 0, 'left', 'right', 'both', 'left', 'right'][t.CarLeftRight] });
  }
  if (isRace && (t.SessionFlags & FLAG.white) && !(p.SessionFlags & FLAG.white)) raceEvent({ type: 'whiteFlag' });
  if (isRace && p.SessionState < 4 && t.SessionState === 4) raceEvent({ type: 'raceStart' });
  if (caution(t.SessionFlags) && !caution(p.SessionFlags)) raceEvent({ type: 'caution' });
  if (!caution(t.SessionFlags) && caution(p.SessionFlags) && t.SessionState === 4) raceEvent({ type: 'green' });
  if (isRace && (t.SessionFlags & FLAG.checkered) && !(p.SessionFlags & FLAG.checkered)) raceEvent({ type: 'checkered', pos: t.PlayerCarPosition });
}

function pushAura(w) {
  w.view.webContents.executeJavaScript(`window.onAura && onAura(${JSON.stringify({ total: aura.total, reset: true })})`).catch(() => {});
}
function pushAuraAll(extra = {}) {
  const a = { total: aura.total, ...extra };
  for (const w of wins.values()) if (w.type === 'aura') w.view.webContents.executeJavaScript(`window.onAura && onAura(${JSON.stringify(a)})`).catch(() => {});
  broadcast({ kind: 'aura', aura: a });
}

function raceEvent(e, opts = {}) {
  // Add live context (lap, total incidents, position) so the chat can use it in its lines.
  if (prevT) e = { lap: prevT.Lap > 0 ? prevT.Lap : undefined, total: prevT.PlayerCarMyIncidentCount, pos: prevT.PlayerCarPosition > 0 ? prevT.PlayerCarPosition : undefined, ...e };
  if (e.type !== 'stop') console.log(`[race] ${e.type}${e.amount ? ' x' + e.amount : ''}${e.pos ? ' P' + e.pos : ''}`);
  let delta = AURA_DELTAS[e.type] || 0;
  if (e.type === 'overtake') delta *= e.gained || 1;
  if (e.type === 'lostPosition') delta *= e.lost || 1;
  if (e.type === 'incident') delta *= e.amount || 1;
  if (e.type === 'checkered') delta = e.pos === 1 ? 10000 : e.pos <= 3 ? 5000 : 1500;
  if (delta) { aura.total += delta; pushAuraAll({ delta, reason: AURA_REASON[e.type] }); }
  for (const w of wins.values()) if (w.type === 'chat') w.view.webContents.executeJavaScript(`window.onRaceEvent && onRaceEvent(${JSON.stringify(e)})`).catch(() => {});
  broadcast({ kind: 'race', event: e });
  if (opts.quiet) { fxWin?.webContents.executeJavaScript("fx.play({ type: 'stop' })").catch(() => {}); return; }
  playFx(e);
  if (e.type === 'incident' && cfg.fx.enabled && cfg.fx.shake && overlayVisible()) shakeWindows(Math.min(3, e.amount || 1));
}

// ---- Event sounds (hidden window) -----------------------------------------------------------
let fxWin = null;
function makeFxWindow() {
  fxWin = new BrowserWindow({ show: false, width: 300, height: 200, skipTaskbar: true,
    webPreferences: { backgroundThrottling: false, contextIsolation: true, sandbox: true } });
  fxWin.loadFile(path.join(UI, 'fx.html'));
  fxWin.on('close', (e) => { if (!quitting) e.preventDefault(); });
  updateVisibility();
}
function playFx(e) {
  if (!fxWin || !cfg.fx.enabled) return;
  if (cfg.fx.when === 'overlay' && !overlayVisible() && e.type !== 'pitOut') return;
  const opts = { volume: (Number(cfg.fx.volume) || 70) / 100, voice: !!cfg.fx.voice && !cfg.allMuted, level: cfg.fx.level || 'spicy' };
  fxWin.webContents.executeJavaScript(`fx.play(${JSON.stringify(e)}, ${JSON.stringify(opts)})`).catch(() => {});
}

// ---- Screen shake on crashes ----------------------------------------------------------------
let shaking = false;
function shakeWindows(size = 1) {
  if (shaking) return;
  shaking = true;
  const list = [...wins.values()].filter((w) => w.win.isVisible()).map((w) => ({ w, b: w.win.getBounds() }));
  const amp = 6 + size * 6;
  let i = 0;
  const timer = setInterval(() => {
    i++;
    const done = i > 14, k = done ? 0 : amp * (1 - i / 15);
    for (const { w, b } of list) {
      if (w.closing) continue;
      const dx = done ? 0 : Math.round((Math.random() * 2 - 1) * k), dy = done ? 0 : Math.round((Math.random() * 2 - 1) * k);
      try { w.win.setPosition(b.x + dx, b.y + dy); } catch {}
    }
    if (done) { clearInterval(timer); setTimeout(() => { shaking = false; }, 300); }
  }, 35);
}

// ---- Simulated race (tray menu / --simulate-race): try chat, aura and sounds without iRacing ----
let simTimer = null;
function simulateRace() {
  if (simTimer) return;
  const state = { SessionUniqueID: 990000 + Math.floor(Math.random() * 999), SessionNum: 2, Types: '0=Practice;1=Qualify;2=Race;',
    SessionState: 3, SessionFlags: 0x4, PlayerCarMyIncidentCount: 0, PlayerCarPosition: 12, OnPitRoad: 0, Lap: 0, LapBestLapTime: -1, IsOnTrack: 1 };
  const steps = [
    [0, {}], [2, { SessionState: 4, Lap: 1 }], [4, { PlayerCarPosition: 10 }], [7, { PlayerCarMyIncidentCount: 2 }],
    [9, { Lap: 2, LapBestLapTime: 31.4 }], [11, { Lap: 3, LapBestLapTime: 30.9 }], [13, { PlayerCarPosition: 11 }],
    [15, { SessionFlags: 0xC000 }], [17, { OnPitRoad: 1 }], [23, { OnPitRoad: 0 }], [26, { SessionFlags: 0x4 }],
    [28, { PlayerCarPosition: 8 }], [30, { Lap: 4 }], [32, { PlayerCarMyIncidentCount: 6 }], [35, { PlayerCarPosition: 6, Lap: 5 }],
    [33.5, { CarLeftRight: 3 }], [34.5, { CarLeftRight: 1 }], [36, { SessionFlags: 0x6 }],
    [38, { SessionFlags: 0x5, SessionState: 5 }], [44, null],
  ];
  steps.sort((a, b) => a[0] - b[0]); // play the steps in time order
  const t0 = Date.now();
  let i = 0;
  console.log('[sim] simulated race started');
  notify('Simulated race', 'A fake 45-second race is running – watch the chat, the aura meter and listen to the sounds.');
  simTimer = setInterval(() => {
    const sec = (Date.now() - t0) / 1000;
    while (i < steps.length && sec >= steps[i][0]) {
      const change = steps[i][1]; i++;
      if (change === null) { clearInterval(simTimer); simTimer = null; handleTelemetryLine('nosim'); console.log('[sim] simulated race finished'); return; }
      Object.assign(state, change);
    }
    handleTelemetryLine('T ' + JSON.stringify(state));
  }, 250);
}

// ---- Launch with iRacing: sleep (no windows) while the sim isn't running ---------------------
const sleeping = () => process.platform === 'win32' && !!cfg.launchWithIRacing && !iracingRunning && !editMode;
let wasSleeping = null;
function applySleep() {
  const s = sleeping();
  if (s === wasSleeping) return;
  wasSleeping = s;
  console.log(`[sleep] ${s ? 'iRacing not running – windows closed' : 'awake'}`);
  if (s) { for (const w of [...wins.values()]) destroyWindow(w); } else syncWindows();
  applyRadio(true);
}
function setLaunchWithIRacing(on) {
  cfg.launchWithIRacing = on; changed();
  app.setLoginItemSettings({ openAtLogin: on || cfg.startWithWindows, path: process.env.PORTABLE_EXECUTABLE_FILE || process.execPath });
  applySleep();
  if (on) notify('Launch with iRacing', 'The app now starts with Windows and sleeps in the tray – no windows, almost no resources – until iRacing starts.');
}

// ---- OBS mode: normal (capturable) windows instead of tool windows ----------------------------
function setObsMode(on) {
  cfg.obsMode = on; changed();
  if (process.platform === 'win32') { for (const w of [...wins.values()]) destroyWindow(w); syncWindows(); }
  if (on) shell.openExternal(`http://127.0.0.1:${serverPort}/obs`);
}

function previewCaution(seconds = 20) {
  previewUntil = Date.now() + seconds * 1000;
  onFlagsChanged();
  setTimeout(onFlagsChanged, seconds * 1000 + 100);
}

function setShowWhen(mode) {
  cfg.showWhen = mode; saveSoon();
  lastFlagActive = !(needsFlags() && flagActive()); // force a fresh evaluation
  syncFlagReader();
  onFlagsChanged();
  updateVisibility();
}

// ---------------------------------------------------------------------------------------------
// Tray
// ---------------------------------------------------------------------------------------------
let tray = null;
let quitting = false;

function appIcon() {
  const img = nativeImage.createFromPath(path.join(__dirname, 'build', 'icon.png'));
  return img.isEmpty() ? nativeImage.createEmpty() : img;
}

function setOpacity(v) {
  cfg.opacity = v; changed();
  for (const w of wins.values()) w.win.setOpacity(v);
}
function toggle(obj, key, after) { obj[key] = !obj[key]; changed(); after?.(); updateVisibility(); syncMuteButtons(); }

function setStartWithWindows(on) {
  cfg.startWithWindows = on; saveSoon();
  app.setLoginItemSettings({ openAtLogin: on || !!cfg.launchWithIRacing, path: process.env.PORTABLE_EXECUTABLE_FILE || process.execPath });
  refreshTray();
}

function resetPositions() {
  cfg.bounds = {}; saveSoon();
  for (const w of wins.values()) w.win.setBounds(defaultBounds(specOf(w.id)));
  setEditMode(true);
}

const SWITCH_CHOICES = [['Never', 0], ['Every 1 minute', 60], ['Every 5 minutes', 300], ['Every 10 minutes', 600],
  ['Every 30 minutes', 1800], ['Every 60 minutes', 3600]];
const radioItem = (label, checked, click) => ({ label, type: 'radio', checked, click });
const volumeItem = (spec) => ({
  label: `Volume (${spec.volume ?? 100}%)`,
  submenu: [100, 75, 50, 25, 10].map((v) => radioItem(`${v}%`, Number(spec.volume ?? 100) === v, () => setWindowVolume(spec.id, v))),
});

// Chat speed = how big the fake audience is.
const CHAT_SIZES = [
  ['Tiny stream – about 10 viewers (a message every few seconds)', 10],
  ['Small stream – about 100 viewers', 100],
  ['Big stream – about 1,000 viewers', 1000],
  ['Huge stream – about 10,000 viewers (wall of spam)', 10000],
];
function pushChatSize(w) {
  const v = Number(specOf(w.id)?.viewers) || 1000;
  w.view.webContents.executeJavaScript(`window.setChatSize && setChatSize(${v})`).catch(() => {});
}
function setChatSize(id, v) {
  const spec = specOf(id);
  if (!spec) return;
  spec.viewers = v; changed();
  const w = wins.get(id);
  if (w) pushChatSize(w);
  broadcastSource(w || { id });
}

function simpleMenu(spec) {
  return [
    { label: 'Show', type: 'checkbox', checked: spec.enabled, click: () => toggle(spec, 'enabled') },
    ...(spec.type === 'aura' ? [{ label: `Aura now: ${aura.total.toLocaleString()} – reset to 0`, click: () => { aura.total = 0; pushAuraAll({ reset: true }); refreshTray(); } }] : []),
    ...(spec.type === 'chat' ? [{ label: `Chat speed (${(Number(spec.viewers) || 1000).toLocaleString('en')} viewers)`, submenu: CHAT_SIZES.map(([label, v]) =>
      radioItem(label, (Number(spec.viewers) || 1000) === v, () => setChatSize(spec.id, v))) }] : []),
    ...(spec.type === 'chat' || spec.type === 'aura' ? [{ label: 'Simulate a race to try it', click: simulateRace }] : []),
    { type: 'separator' },
    { label: 'Remove this window', click: () => removeWindow(spec.id) },
  ];
}

function fxMenu() {
  const f = cfg.fx;
  const set = (k, v) => { f[k] = v; changed(); syncFlagReader(); updateVisibility(); };
  return [
    { label: 'On', type: 'checkbox', checked: f.enabled, click: () => set('enabled', !f.enabled) },
    { label: 'Voice lines', type: 'checkbox', checked: f.voice, click: () => set('voice', !f.voice) },
    { label: 'Screen shake on crashes', type: 'checkbox', checked: f.shake, click: () => set('shake', !f.shake) },
    { label: `Brainrot level (${({ mild: 'Mild', spicy: 'Spicy', unhinged: 'Unhinged' })[f.level || 'spicy']})`, submenu: [
      radioItem('😌 Mild – one sound, fewer voice lines', f.level === 'mild', () => set('level', 'mild')),
      radioItem('🌶️ Spicy – combos and voice lines', (f.level || 'spicy') === 'spicy', () => set('level', 'spicy')),
      radioItem('🤪 Unhinged – extra random chaos and squeaky echoes', f.level === 'unhinged', () => set('level', 'unhinged')),
    ] },
    { label: `Volume (${f.volume}%)`, submenu: [100, 85, 70, 50, 35, 20].map((v) => radioItem(`${v}%`, Number(f.volume) === v, () => set('volume', v))) },
    { label: 'Play them', submenu: [
      radioItem('Always during a session', f.when !== 'overlay', () => set('when', 'always')),
      radioItem('Only while the overlay is showing', f.when === 'overlay', () => set('when', 'overlay')),
    ] },
    { type: 'separator' },
    { label: '🧪 Simulate a race (45 s) – chat, aura and sounds', click: simulateRace },
    { label: 'Test a sound', submenu: [
      ['💥 Small tap (1x)', 'incident', { amount: 1 }], ['💥 Crash (2x)', 'incident', { amount: 2 }], ['💥 Big crash (4x)', 'incident', { amount: 4 }],
      ['⬆️ Overtake', 'overtake', { gained: 1, pos: 5 }], ['👀 Car alongside', 'alongside', { side: 'left' }], ['🏳️ Last lap (white flag)', 'whiteFlag'],
      ['🔥 Clean streak', 'cleanStreak', { laps: 5 }], ['🎉 Lap milestone', 'milestone', { lap: 20 }], ['✅ Clean lap', 'cleanLap'],
      ['⬇️ Lost a place', 'lostPosition', { lost: 1, pos: 6 }], ['🟡 Caution', 'caution'], ['🟢 Green flag', 'green'],
      ['🛞 Pit in (elevator music)', 'pitIn'], ['🛞 Pit out', 'pitOut'], ['🟣 Personal best', 'bestLap', { time: 30.512 }],
      ['🚦 Race start', 'raceStart'], ['🏁 Win', 'checkered', { pos: 1 }],
    ].map(([label, type, extra]) => ({ label, click: () => raceEvent({ type, ...(extra || {}) }) })) },
  ];
}

function arrangeMenu() {
  const displays = screen.getAllDisplays(), primary = screen.getPrimaryDisplay();
  const cur = displays.find((d) => d.id === cfg.arrange?.display) || primary;
  return [
    { label: 'Sides – keep the middle of the screen free', click: () => arrangeWindows('sides') },
    { label: 'Bottom row', click: () => arrangeWindows('bottom') },
    { label: 'Top row', click: () => arrangeWindows('top') },
    { label: 'Grid – fill the screen', click: () => arrangeWindows('grid') },
    { type: 'separator' },
    { label: 'On screen', submenu: displays.map((d, i) => radioItem(`Screen ${i + 1}${d.id === primary.id ? ' (main)' : ''} – ${d.size.width}×${d.size.height}`,
      d.id === cur.id, () => { cfg.arrange = { display: d.id }; saveSoon(); refreshTray(); })) },
  ];
}

function arrangeWindows(mode, quiet = false) {
  const d = screen.getAllDisplays().find((x) => x.id === cfg.arrange?.display) || screen.getPrimaryDisplay();
  const wa = d.workArea, m = 12, ar = 9 / 16;
  const specs = cfg.windows.filter((s) => s.enabled);
  const tiles = specs.filter((s) => s.type !== 'aura');
  const auras = specs.filter((s) => s.type === 'aura');
  const n = tiles.length;
  const top = auras.length ? 150 + m : 0; // aura meters sit at the top centre
  const out = {};
  if (n && mode === 'sides') {
    const perSide = Math.ceil(n / 2), rows = Math.min(3, perSide);
    const h = Math.floor((wa.height - m * (rows + 1)) / rows), w = Math.floor(h * ar);
    tiles.forEach((s, i) => {
      const left = i % 2 === 0, k = Math.floor(i / 2), col = Math.floor(k / rows), row = k % rows;
      const x = left ? wa.x + m + col * (w + m) : wa.x + wa.width - m - w - col * (w + m);
      out[s.id] = { x, y: wa.y + m + row * (h + m), width: w, height: h };
    });
  } else if (n && (mode === 'bottom' || mode === 'top')) {
    let h = Math.floor((wa.height - top) * 0.36), w = Math.floor(h * ar);
    if (n * (w + m) + m > wa.width) { w = Math.floor((wa.width - m * (n + 1)) / n); h = Math.floor(w / ar); }
    const x0 = wa.x + Math.floor((wa.width - (n * w + (n - 1) * m)) / 2);
    const y = mode === 'top' ? wa.y + m + top : wa.y + wa.height - h - m;
    tiles.forEach((s, i) => { out[s.id] = { x: x0 + i * (w + m), y, width: w, height: h }; });
  } else if (n) {
    let best = null;
    const avail = wa.height - top;
    for (let cols = 1; cols <= n; cols++) {
      const rows = Math.ceil(n / cols);
      const w = Math.min((wa.width - m * (cols + 1)) / cols, ((avail - m * (rows + 1)) / rows) * ar);
      if (!best || w > best.w) best = { cols, rows, w };
    }
    const w = Math.floor(best.w), h = Math.floor(w / ar);
    const x0 = wa.x + Math.floor((wa.width - (best.cols * w + (best.cols - 1) * m)) / 2);
    const y0 = wa.y + top + Math.floor((avail - (best.rows * h + (best.rows - 1) * m)) / 2);
    tiles.forEach((s, i) => { out[s.id] = { x: x0 + (i % best.cols) * (w + m), y: y0 + Math.floor(i / best.cols) * (h + m), width: w, height: h }; });
  }
  auras.forEach((s, i) => {
    out[s.id] = { x: Math.round(wa.x + wa.width / 2 - 170 + (i - (auras.length - 1) / 2) * 352), y: wa.y + m, width: 340, height: 150 };
  });
  cfg.bounds = cfg.bounds || {};
  for (const [id, b] of Object.entries(out)) { cfg.bounds[id] = b; wins.get(id)?.win.setBounds(b); }
  saveSoon();
  console.log(`[arrange] ${mode}: ${Object.keys(out).length} windows`);
  if (!quiet) notify('Windows arranged', `${Object.keys(out).length} windows arranged. Fine-tune in edit mode (${prettyKey(cfg.hotkeys.editMode)}).`);
}

const sourceLabel = (key) => SOURCES[key].label + (SOURCES[key].kind === 'sim' ? '  (generated)' : '');

function gameplayMenu(spec) {
  const w = wins.get(spec.id);
  const setPlay = (key) => { spec.play = key; changed(); startGameplay(w); };
  const storyHere = cfg.story.enabled && storyHost?.id === spec.id;
  return [
    { label: `Now: ${w?.gp.source ? SOURCES[w.gp.source].label : '–'}`, enabled: false },
    { label: 'Show', type: 'checkbox', checked: spec.enabled, click: () => toggle(spec, 'enabled') },
    { label: 'Sound', type: 'checkbox', checked: !spec.muted, click: () => toggleMute(spec.id) },
    volumeItem(spec),
    { label: 'Switch now', click: () => switchGameplay(w) },
    { label: 'Story reader on this window', type: 'checkbox', checked: storyHere,
      click: () => {
        if (storyHere) cfg.story.enabled = false; else { cfg.story.enabled = true; cfg.story.windowId = spec.id; }
        changed(); updateVisibility();
      } },
    { type: 'separator' },
    { label: 'Videos', enabled: false },
    ...YT_KEYS.map((k) => radioItem(sourceLabel(k), spec.play === k, () => setPlay(k))),
    { label: 'Generated (offline)', enabled: false },
    ...SIM_KEYS.map((k) => radioItem(sourceLabel(k), spec.play === k, () => setPlay(k))),
    { type: 'separator' },
    radioItem(sourceLabel('folder'), spec.play === 'folder', () => setPlay('folder')),
    radioItem('🔀 Shuffle – random between selected', spec.play === 'shuffle', () => setPlay('shuffle')),
    { label: 'Shuffle between', submenu: [...YT_KEYS, ...SIM_KEYS, 'folder'].map((key) => ({
      label: SOURCES[key].label, type: 'checkbox', checked: (spec.shuffleFrom || []).includes(key),
      click: () => {
        const set = new Set(spec.shuffleFrom || []);
        if (set.has(key)) set.delete(key); else set.add(key);
        spec.shuffleFrom = [...set]; changed();
      },
    })) },
    { label: 'Switch to something else', submenu: SWITCH_CHOICES.map(([label, v]) => radioItem(label, Number(spec.switchEvery || 0) === v,
      () => { spec.switchEvery = v; if (w) w.gp.startedAt = Date.now(); changed(); })) },
    { type: 'separator' },
    { label: 'Remove this window', click: () => removeWindow(spec.id) },
  ];
}

function feedMenu(spec) {
  const w = wins.get(spec.id);
  const setPlatform = async (p) => { spec.platform = p; changed(); if (w) loadFeed(w); await checkLogin(); };
  return [
    { label: 'Show', type: 'checkbox', checked: spec.enabled, click: () => toggle(spec, 'enabled') },
    { label: 'Sound', type: 'checkbox', checked: !spec.muted, click: () => toggleMute(spec.id) },
    volumeItem(spec),
    { label: 'Auto-scroll', type: 'checkbox', checked: spec.autoAdvance, click: () => toggle(spec, 'autoAdvance') },
    { label: 'Scroll to next reel', enabled: spec.autoAdvance, submenu: [
      ['When the reel ends', 'end'], ['Every 5 seconds', 5], ['Every 10 seconds', 10], ['Every 20 seconds', 20],
    ].map(([label, v]) => radioItem(label, String(spec.advanceAfter) === String(v),
      () => { spec.advanceAfter = v; if (w) w.adv.since = Date.now(); changed(); })) },
    { label: 'Next clip', click: () => nextClip(w, 'menu') },
    { type: 'separator' },
    ...Object.entries(PLATFORMS).map(([key, p]) => radioItem(p.label, spec.platform === key, () => setPlatform(key))),
    { type: 'separator' },
    { label: 'Remove this window', click: () => removeWindow(spec.id) },
  ];
}

// Menus are plain text: strip every emoji from labels (and the tooltip).
const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}️‍⃣]/gu;
const plain = (s) => String(s).replace(EMOJI, '').replace(/\s{2,}/g, ' ').replace(/^\s*[–-]\s*/, '').trim();
function noEmoji(items) {
  for (const it of items) {
    if (typeof it.label === 'string') it.label = plain(it.label);
    if (Array.isArray(it.submenu)) noEmoji(it.submenu);
  }
  return items;
}

// The menu is rebuilt on the next tick (never while it is still handling a click), and every click
// handler runs after the menu has closed – replacing a menu from inside its own click handler can
// crash the app.
let trayTimer = null;
let trayMenu = null;
function refreshTray() {
  pushHub();
  if (!tray || trayTimer) return;
  trayTimer = setTimeout(() => { trayTimer = null; try { buildTray(); } catch (e) { logError('tray', e); } }, 0);
}
function deferClicks(items) {
  for (const it of items) {
    if (typeof it.click === 'function') {
      const fn = it.click;
      it.click = () => setTimeout(() => { try { const r = fn(); if (r && r.catch) r.catch((e) => logError('menu', e)); } catch (e) { logError('menu', e); } }, 0);
    }
    if (Array.isArray(it.submenu)) deferClicks(it.submenu);
  }
  return items;
}
function buildTray() {
  if (!tray) return;
  const hk = cfg.hotkeys;
  const st = cfg.story, r = cfg.radio;
  const status = (() => {
    if (cfg.showWhen === 'always') return 'Always on';
    if (cfg.showWhen === 'iracing') return iracingRunning ? 'iRacing detected – overlay active' : 'Waiting for iRacing…';
    if (Date.now() < previewUntil) return '🟡 Caution preview – overlay showing';
    if (process.platform === 'win32' && sim.state !== 'connected') return 'Waiting for an iRacing session…';
    return flagActive() ? '🟡 Caution – overlay showing' : '🟢 Green – hidden until the next caution';
  })();
  const full = cfg.windows.length >= MAX_WINDOWS;
  const addGameplay = (play, extra = {}) => () => addWindow(gameplayWin(newId('gp'), { play, ...extra }));

  tray.setToolTip(plain(`iBrainrot – ${status}`));
  trayMenu = Menu.buildFromTemplate(noEmoji(deferClicks([
    { label: 'Open iBrainrot Hub (all settings)…', accelerator: hk.openHub, click: () => openHub() },
    { type: 'separator' },
    { label: status, enabled: false },
    { type: 'separator' },
    { label: 'Presets', submenu: [
      ...allPresets().map((p) => radioItem(p.label, cfg.activePreset === p.id, () => applyPreset(p.id))),
      { type: 'separator' },
      { label: 'Next preset', accelerator: hk.nextPreset, click: nextPreset },
      { label: 'Save current setup as', submenu: CUSTOM_SLOTS.map((id, i) => ({
        label: `Custom ${i + 1}${cfg.customPresets?.[id] ? '  (overwrite)' : ''}`, click: () => saveCustom(id) })) },
    ] },
    { type: 'separator' },
    { label: `Windows (${cfg.windows.length})`, enabled: false },
    ...cfg.windows.map((spec) => ({
      label: `${windowLabel(spec).replace(/ · /, '. ')}${spec.enabled ? '' : '  (hidden)'}${spec.muted ? '  🔇' : ''}`,
      submenu: spec.type === 'feed' ? feedMenu(spec) : spec.type === 'gameplay' ? gameplayMenu(spec) : simpleMenu(spec),
    })),
    { label: '➕ Add window', enabled: !full, submenu: [
      { label: 'Gameplay', enabled: false },
      ...YT_KEYS.map((k) => ({ label: SOURCES[k].label, click: addGameplay(k) })),
      { label: 'Generated sim', submenu: SIM_KEYS.map((k) => ({ label: SOURCES[k].label, click: addGameplay(k) })) },
      { label: '🔀 Shuffle – videos', click: addGameplay('shuffle', { shuffleFrom: [...YT_KEYS], switchEvery: 600 }) },
      { label: '🔀 Shuffle – sims', click: addGameplay('shuffle', { shuffleFrom: [...SIM_KEYS], switchEvery: 300 }) },
      { label: '🔀 Shuffle – everything', click: addGameplay('shuffle', { switchEvery: 600 }) },
      { label: SOURCES.folder.label, click: addGameplay('folder') },
      { type: 'separator' },
      { label: 'Feed', enabled: false },
      ...Object.entries(PLATFORMS).map(([key, p]) => ({ label: p.label, click: () => addWindow(feedWin(newId('feed'), { platform: key })) })),
      { type: 'separator' },
      { label: 'Reacts to your race', enabled: false },
      { label: '💬 Live chat', click: () => addWindow(chatWin(newId('chat'))) },
      { label: '✨ Aura meter', click: () => addWindow(auraWin(newId('aura'))) },
    ] },
    { type: 'separator' },
    { label: 'Edit layout / log in', type: 'checkbox', checked: editMode, accelerator: hk.editMode, click: () => setEditMode(!editMode) },
    { label: '🎮 Controls – keyboard shortcuts & wheel buttons', submenu: controlsMenu() },
    { label: '🔊 Event sounds', submenu: fxMenu() },
    { label: '🧩 Auto-arrange windows', submenu: arrangeMenu() },
    { label: '⚡ Performance mode (lower quality, saves GPU)', type: 'checkbox', checked: !!cfg.performance, click: () => setPerformance(!cfg.performance) },
    { label: 'Hide overlay', type: 'checkbox', checked: hidden, accelerator: hk.hide, click: () => { hidden = !hidden; updateVisibility(); refreshTray(); } },
    { label: 'Mute everything', type: 'checkbox', checked: cfg.allMuted, accelerator: hk.muteAll, click: toggleAllMute },
    { label: 'Show overlay', submenu: [
      ...Object.entries(SHOW_MODES).map(([key, label]) => radioItem(label, cfg.showWhen === key, () => setShowWhen(key))),
      { type: 'separator' },
      { label: 'In caution mode, hide at', enabled: needsFlags(), submenu: [
        radioItem('Green flag', cfg.cautionHideAt !== 'onetogo', () => { cfg.cautionHideAt = 'green'; saveSoon(); onFlagsChanged(); }),
        radioItem('One lap to green (focus on the restart)', cfg.cautionHideAt === 'onetogo', () => { cfg.cautionHideAt = 'onetogo'; saveSoon(); onFlagsChanged(); }),
      ] },
      { label: 'Preview a caution (20 seconds)', enabled: needsFlags(), click: () => previewCaution(20) },
    ] },
    { type: 'separator' },
    { label: 'Story reader', submenu: [
      { label: 'On', type: 'checkbox', checked: st.enabled, click: () => toggle(st, 'enabled') },
      { label: 'Voice', type: 'checkbox', checked: !st.muted, click: () => toggle(st, 'muted') },
      { label: 'Next story', click: () => storyView?.webContents.executeJavaScript('storyCtl.next()').catch(() => {}) },
      { label: `Voice volume (${st.volume ?? 100}%)`, submenu: [100, 75, 50, 25].map((v) => radioItem(`${v}%`, Number(st.volume ?? 100) === v, () => { st.volume = v; changed(); applyStory(); })) },
      { label: 'Show on', submenu: cfg.windows.filter((s) => s.type === 'gameplay').map((s) =>
        radioItem(windowLabel(s), storyTarget()?.id === s.id, () => { st.windowId = s.id; st.enabled = true; changed(); updateVisibility(); })) },
      { type: 'separator' },
      radioItem('Built-in stories', st.source !== 'reddit', () => { st.source = 'builtin'; changed(); loadStories(true); }),
      radioItem('Stories from Reddit (falls back to built-in if blocked)', st.source === 'reddit', () => { st.source = 'reddit'; changed(); loadStories(true); }),
      { type: 'separator' },
      ...[['Normal speed', 1], ['Fast', 1.15], ['Faster', 1.3]].map(([label, v]) =>
        radioItem(label, Math.abs((st.rate || 1.1) - v) < 0.06, () => { st.rate = v; changed(); applyStory(); })),
    ] },
    { label: 'Radio', submenu: [
      radioItem('Off', !RADIO_STATIONS[r.station], () => { r.station = 'off'; changed(); applyRadio(true); }),
      ...Object.entries(RADIO_STATIONS).map(([key, s]) => radioItem(s.label, r.station === key, () => { r.station = key; changed(); applyRadio(true); })),
      { type: 'separator' },
      { label: 'Sound', type: 'checkbox', checked: !r.muted, click: () => toggle(r, 'muted') },
      { label: 'Next stream', enabled: !!RADIO_STATIONS[r.station], click: () => radioWin?.webContents.executeJavaScript('window.nextGameplay && nextGameplay()').catch(() => {}) },
      { label: 'Volume', submenu: [15, 25, 35, 50, 75, 100].map((v) => radioItem(`${v}%`, Number(r.volume) === v, () => { r.volume = v; changed(); applyRadio(false); })) },
    ] },
    { label: 'Opacity', submenu: [1, 0.9, 0.75, 0.5].map((v) => radioItem(`${Math.round(v * 100)}%`, Math.abs(cfg.opacity - v) < 0.01, () => setOpacity(v))) },
    { type: 'separator' },
    { label: '🏁 Launch with iRacing (sleeps in the tray until the sim starts)', type: 'checkbox', checked: !!cfg.launchWithIRacing, click: () => setLaunchWithIRacing(!cfg.launchWithIRacing) },
    { label: '📺 OBS / streaming', submenu: [
      { label: 'OBS mode (windows can be added with Window Capture)', type: 'checkbox', checked: !!cfg.obsMode, click: () => setObsMode(!cfg.obsMode) },
      { label: 'Open OBS browser-source links…', click: () => shell.openExternal(`http://127.0.0.1:${serverPort}/obs`) },
    ] },
    { label: 'Start with Windows', type: 'checkbox', checked: cfg.startWithWindows, click: () => setStartWithWindows(!cfg.startWithWindows) },
    { label: 'Reset window positions', click: resetPositions },
    { label: 'Open settings file', click: () => shell.openPath(SETTINGS_PATH) },
    { label: 'Open log file', click: () => { if (!fs.existsSync(LOG_PATH)) fs.writeFileSync(LOG_PATH, ''); shell.openPath(LOG_PATH); } },
    { label: 'Open my videos folder', click: () => shell.openPath(cfg.videosFolder || DEFAULT_VIDEOS_DIR) },
    { label: 'Reload settings', click: () => { app.relaunch(); quitting = true; app.exit(0); } },
    { type: 'separator' },
    { label: 'Quit', click: () => { quitting = true; app.quit(); } },
  ])));
  tray.setContextMenu(trayMenu);
}

function createTray() {
  tray = new Tray(appIcon().resize({ width: 16, height: 16 }));
  tray.on('click', () => tray.popUpContextMenu());
  tray.on('double-click', () => openHub());
  refreshTray();
}

// ---------------------------------------------------------------------------------------------
// Controls: every action can have a keyboard shortcut (cfg.hotkeys) and/or a wheel / button-box
// button (cfg.buttons). Actions act on every window of their type.
// ---------------------------------------------------------------------------------------------
const eachWin = (type, fn) => { for (const w of wins.values()) if (w.type === type && specOf(w.id)?.enabled) fn(w); };
const ACTIONS = {
  next: { label: 'Next reel / TikTok / Short', run: (via) => eachWin('feed', (w) => nextClip(w, via)) },
  nextGameplay: { label: 'Switch gameplay to something else', run: () => eachWin('gameplay', switchGameplay) },
  muteAll: { label: 'Mute / unmute everything', run: toggleAllMute },
  muteFeed: { label: 'Mute / unmute feeds', run: () => toggleMuteType('feed') },
  muteGameplay: { label: 'Mute / unmute gameplay', run: () => toggleMuteType('gameplay') },
  hide: { label: 'Hide / show overlay', run: () => { hidden = !hidden; updateVisibility(); refreshTray(); } },
  nextPreset: { label: 'Next preset', run: nextPreset },
  editMode: { label: 'Edit layout / lock', run: () => setEditMode(!editMode) },
  openHub: { label: 'Open the iBrainrot Hub (settings)', run: () => openHub() },
};

function runAction(action, via) {
  const a = ACTIONS[action];
  if (!a) return;
  try { a.run(via); } catch (e) { logError(`action ${action}`, e); }
}

function registerHotkeys(quiet = false) {
  globalShortcut.unregisterAll();
  const hk = cfg.hotkeys || {};
  const failed = [];
  for (const action of Object.keys(ACTIONS)) {
    const accel = hk[action];
    if (!accel) continue;
    try { if (!globalShortcut.register(accel, () => runAction(action, 'shortcut'))) failed.push(accel); } catch { failed.push(accel); }
  }
  if (failed.length && !quiet) notify('iBrainrot', `Shortcut already in use: ${failed.join(', ')}. Change it under Controls in the tray menu.`);
  return failed;
}

// Wheel / button-box buttons are read in the overlay windows (Gamepad API); a press arrives here.
const lastPad = {};
ipcMain.on('pad-action', (_e, action) => {
  if (Date.now() - (lastPad[action] || 0) < 300) return; // several windows report the same press
  lastPad[action] = Date.now();
  runAction(action, 'wheel button');
});
function syncPadBindings() {
  const json = JSON.stringify(cfg.buttons || {});
  for (const w of wins.values()) w.win.webContents.executeJavaScript(`window.setPadBindings && setPadBindings(${json})`).catch(() => {});
  bindWin?.webContents.executeJavaScript(`window.setPadBindings && setPadBindings(${json})`).catch(() => {});
}

// Feed windows' own "⏭ Next" button (edit mode).
ipcMain.on('frame-next', (e) => {
  const w = [...wins.values()].find((x) => x.win.webContents === e.sender);
  if (w) nextClip(w, 'button');
});

// ---- The "press a key or a wheel button" window ----------------------------------------------
let bindWin = null;
let bindAction = null;
const prettyKey = (accel) => (accel ? accel.replace(/Control/g, 'Ctrl').replace(/\+/g, ' + ') : '');
const padLabel = (b) => (b ? `${b.name || 'Controller'} – button ${b.index + 1}` : '');

function openBindWindow(action) {
  bindAction = action;
  if (bindWin && !bindWin.isDestroyed()) { bindWin.webContents.reload(); bindWin.show(); bindWin.focus(); return; }
  bindWin = new BrowserWindow({
    width: 460, height: 330, resizable: false, minimizable: false, maximizable: false, alwaysOnTop: true,
    title: 'Set control', backgroundColor: '#15151d', autoHideMenuBar: true, show: false,
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false, preload: path.join(UI, 'bind-preload.js') },
  });
  bindWin.setAlwaysOnTop(true, 'screen-saver');
  bindWin.loadFile(path.join(UI, 'bind.html'));
  bindWin.once('ready-to-show', () => { bindWin.show(); bindWin.focus(); });
  bindWin.webContents.on('did-finish-load', () => { syncPadBindings(); themeApp(bindWin.webContents); });
  bindWin.on('closed', () => { bindWin = null; registerHotkeys(true); });
  globalShortcut.unregisterAll(); // so pressing an existing shortcut can be captured
}

ipcMain.handle('bind-info', () => ({
  action: bindAction,
  label: ACTIONS[bindAction]?.label,
  key: prettyKey(cfg.hotkeys?.[bindAction]),
  pad: padLabel(cfg.buttons?.[bindAction]),
}));
ipcMain.handle('bind-set-key', (_e, accel) => {
  const other = Object.keys(ACTIONS).find((a) => a !== bindAction && cfg.hotkeys?.[a] === accel);
  if (other) return { ok: false, message: `${prettyKey(accel)} is already used for “${ACTIONS[other].label}”.` };
  // make sure the OS lets us have it
  let ok = false;
  try { ok = globalShortcut.register(accel, () => {}); } catch {}
  globalShortcut.unregisterAll();
  if (!ok) return { ok: false, message: `${prettyKey(accel)} is taken by another program. Try a different combination.` };
  cfg.hotkeys = { ...cfg.hotkeys, [bindAction]: accel };
  saveSoon(); refreshTray();
  return { ok: true, message: `Saved: ${prettyKey(accel)}` };
});
ipcMain.handle('bind-set-pad', (_e, pad) => {
  const other = Object.keys(ACTIONS).find((a) => a !== bindAction && cfg.buttons?.[a]?.id === pad.id && cfg.buttons[a].index === pad.index);
  if (other) return { ok: false, message: `That button is already used for “${ACTIONS[other].label}”.` };
  cfg.buttons = { ...(cfg.buttons || {}), [bindAction]: { id: pad.id, index: pad.index, name: pad.name } };
  saveSoon(); refreshTray(); syncPadBindings();
  return { ok: true, message: `Saved: ${padLabel(cfg.buttons[bindAction])}` };
});
ipcMain.handle('bind-clear', (_e, kind) => {
  if (kind === 'key') cfg.hotkeys = { ...cfg.hotkeys, [bindAction]: '' };
  else { const b = { ...(cfg.buttons || {}) }; delete b[bindAction]; cfg.buttons = b; syncPadBindings(); }
  saveSoon(); refreshTray();
  return { ok: true, message: kind === 'key' ? 'Keyboard shortcut removed' : 'Wheel button removed' };
});
ipcMain.on('bind-close', () => bindWin?.close());

function controlsMenu() {
  return Object.entries(ACTIONS).map(([action, a]) => {
    const key = prettyKey(cfg.hotkeys?.[action]);
    const pad = cfg.buttons?.[action] ? `🎮 button ${cfg.buttons[action].index + 1}` : '';
    const now = [key, pad].filter(Boolean).join('  ·  ') || 'not set';
    return { label: `${a.label}:   ${now}  — change…`, click: () => openBindWindow(action) };
  });
}

// ---------------------------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------
// Themes
// ---------------------------------------------------------------------------------------------
const themeApp = (wc) => wc?.executeJavaScript(`window.applyBrTheme && applyBrTheme('app', ${JSON.stringify(cfg.theme?.app || 'brainrot')})`).catch(() => {});
const themeFrame = (w) => themeApp(w.win.webContents);
function themeView(w) {
  if (w.type === 'chat') w.view.webContents.executeJavaScript(`window.setChatTheme && setChatTheme(${JSON.stringify(cfg.theme?.chat || 'dark')})`).catch(() => {});
  if (w.type === 'aura') w.view.webContents.executeJavaScript(`window.setAuraTheme && setAuraTheme(${JSON.stringify(cfg.theme?.aura || 'glow')})`).catch(() => {});
}
function applyThemes() {
  for (const w of wins.values()) { themeFrame(w); themeView(w); }
  if (hubWin && !hubWin.isDestroyed()) themeApp(hubWin.webContents);
  if (bindWin && !bindWin.isDestroyed()) themeApp(bindWin.webContents);
  broadcast({ kind: 'theme', chat: cfg.theme?.chat, aura: cfg.theme?.aura });
}

// ---------------------------------------------------------------------------------------------
// iBrainrot Hub – the main settings window
// ---------------------------------------------------------------------------------------------
let hubWin = null;
function openHub() {
  if (hubWin && !hubWin.isDestroyed()) { hubWin.show(); hubWin.focus(); return; }
  hubWin = new BrowserWindow({
    width: 1120, height: 780, minWidth: 880, minHeight: 600, title: 'iBrainrot', show: false,
    backgroundColor: '#121218', autoHideMenuBar: true, icon: appIcon(),
    webPreferences: { contextIsolation: true, sandbox: true, preload: path.join(UI, 'settings-preload.js') },
  });
  hubWin.loadFile(path.join(UI, 'settings.html'));
  hubWin.once('ready-to-show', () => { hubWin.show(); hubWin.focus(); });
  hubWin.webContents.on('did-finish-load', () => themeApp(hubWin.webContents));
  hubWin.on('close', (e) => { if (!quitting) { e.preventDefault(); hubWin.hide(); } }); // closing just hides it
}

function hubState() {
  const displays = screen.getAllDisplays(), primary = screen.getPrimaryDisplay();
  return {
    cfg,
    runtime: {
      platform: process.platform, version: app.getVersion(), editMode, hidden, iracingRunning,
      sim: sim.state, flagActive: needsFlags() && flagActive(), preview: Date.now() < previewUntil,
      aura: aura.total, serverPort, sleeping: sleeping(), loggedIn: { ...loggedIn }, storyHost: storyHost?.id || null,
      windows: cfg.windows.map((s) => {
        const w = wins.get(s.id);
        return { id: s.id, label: windowLabel(s), now: w?.gp?.source || null, open: !!w, visible: !!w && w.win.isVisible() };
      }),
    },
    lists: {
      SOURCES, YT_KEYS, SIM_KEYS, PLATFORMS, CHAT_SIZES, SWITCH_CHOICES, SHOW_MODES, MAX_WINDOWS, CUSTOM_SLOTS,
      RADIO: Object.fromEntries(Object.entries(RADIO_STATIONS).map(([k, v]) => [k, v.label])),
      PRESETS: allPresets().map((p) => ({ id: p.id, label: p.label, custom: CUSTOM_SLOTS.includes(p.id) })),
      ACTIONS: Object.fromEntries(Object.entries(ACTIONS).map(([k, a]) => [k, a.label])),
      displays: displays.map((d, i) => ({ id: d.id, label: `Screen ${i + 1}${d.id === primary.id ? ' (main)' : ''} – ${d.size.width}×${d.size.height}` })),
    },
  };
}
let hubTimer = null;
function pushHub() {
  if (!hubWin || hubWin.isDestroyed() || hubTimer) return;
  hubTimer = setTimeout(() => {
    hubTimer = null;
    if (hubWin && !hubWin.isDestroyed()) { try { hubWin.webContents.send('hub-state', hubState()); } catch (e) { logError('hub', e); } }
  }, 120);
}

// Change one global setting from the hub, with the same side effects as the tray menu.
function applySetting(pathStr, value) {
  const [a, b] = String(pathStr).split('.');
  switch (a) {
    case 'showWhen': setShowWhen(value); break;
    case 'cautionHideAt': cfg.cautionHideAt = value; saveSoon(); onFlagsChanged(); break;
    case 'opacity': setOpacity(Number(value)); break;
    case 'performance': if (!!value !== !!cfg.performance) setPerformance(!!value); break;
    case 'allMuted': if (!!value !== !!cfg.allMuted) toggleAllMute(); break;
    case 'startWithWindows': setStartWithWindows(!!value); break;
    case 'launchWithIRacing': setLaunchWithIRacing(!!value); break;
    case 'obsMode': if (!!value !== !!cfg.obsMode) setObsMode(!!value); break;
    case 'fx': cfg.fx = { ...cfg.fx, [b]: value }; changed(); syncFlagReader(); updateVisibility(); break;
    case 'story': cfg.story = { ...cfg.story, [b]: value }; changed(); if (b === 'source') loadStories(true); updateVisibility(); break;
    case 'radio': cfg.radio = { ...cfg.radio, [b]: value }; changed(); applyRadio(b === 'station'); break;
    case 'theme': cfg.theme = { ...cfg.theme, [b]: value }; saveSoon(); applyThemes(); break;
    case 'arrange': cfg.arrange = { ...cfg.arrange, [b]: value }; saveSoon(); break;
    case 'feedPlaysPerVideo': case 'feedMaxSecondsPerVideo': cfg[a] = Number(value); saveSoon(); break;
    default: return { ok: false, message: `Unknown setting ${pathStr}` };
  }
  refreshTray();
  return { ok: true };
}

// Change one setting of one window.
function setWindowProp(id, key, value) {
  const spec = specOf(id), w = wins.get(id);
  if (!spec) return { ok: false, message: 'That window no longer exists.' };
  switch (key) {
    case 'enabled': spec.enabled = !!value; changed(); updateVisibility(); break;
    case 'muted': setMuted(id, !!value); changed(); updateVisibility(); syncMuteButtons(); break;
    case 'volume': setWindowVolume(id, Number(value)); break;
    case 'play': spec.play = value; changed(); if (w) startGameplay(w); break;
    case 'shuffleFrom': spec.shuffleFrom = Array.isArray(value) ? value : []; changed(); break;
    case 'switchEvery': spec.switchEvery = Number(value) || 0; if (w) w.gp.startedAt = Date.now(); changed(); break;
    case 'fit': spec.fit = value; changed(); if (w) startGameplay(w); break;
    case 'platform': spec.platform = value; changed(); if (w) loadFeed(w); checkLogin(); break;
    case 'autoAdvance': spec.autoAdvance = !!value; changed(); break;
    case 'advanceAfter': spec.advanceAfter = value === 'end' ? 'end' : Number(value); if (w) w.adv.since = Date.now(); changed(); break;
    case 'zoom': spec.zoom = Number(value); if (w) w.view.webContents.setZoomFactor(spec.zoom); changed(); break;
    case 'viewers': setChatSize(id, Number(value)); break;
    case 'storyHere': if (value) { cfg.story.enabled = true; cfg.story.windowId = id; } else cfg.story.enabled = false; changed(); updateVisibility(); break;
    default: return { ok: false, message: `Unknown window setting ${key}` };
  }
  if (w) setFrameLabel(w);
  refreshTray();
  return { ok: true };
}

function moveWindow(id, dir) {
  const i = cfg.windows.findIndex((s) => s.id === id), j = i + dir;
  if (i < 0 || j < 0 || j >= cfg.windows.length) return;
  [cfg.windows[i], cfg.windows[j]] = [cfg.windows[j], cfg.windows[i]];
  changed();
  for (const w of wins.values()) setFrameLabel(w);
}

function hubAction(action, arg) {
  const A = {
    preset: () => applyPreset(arg),
    saveCustom: () => saveCustom(arg),
    addWindow: () => {
      const make = { gameplay: () => gameplayWin(newId('gp'), arg.opts || {}), feed: () => feedWin(newId('feed'), arg.opts || {}),
        chat: () => chatWin(newId('chat'), arg.opts || {}), aura: () => auraWin(newId('aura')) }[arg?.type];
      if (make) addWindow(make());
    },
    removeWindow: () => removeWindow(arg),
    moveWindow: () => moveWindow(arg.id, arg.dir),
    switchGameplay: () => switchGameplay(wins.get(arg)),
    nextClip: () => nextClip(wins.get(arg), 'hub'),
    arrange: () => arrangeWindows(arg),
    resetPositions: () => resetPositions(),
    editMode: () => setEditMode(typeof arg === 'boolean' ? arg : !editMode),
    hide: () => { hidden = typeof arg === 'boolean' ? arg : !hidden; updateVisibility(); refreshTray(); },
    muteAll: () => toggleAllMute(),
    simulate: () => simulateRace(),
    testEvent: () => raceEvent(arg),
    previewCaution: () => previewCaution(20),
    bind: () => openBindWindow(arg),
    resetAura: () => { aura.total = 0; pushAuraAll({ reset: true }); refreshTray(); },
    nextStory: () => storyView?.webContents.executeJavaScript('storyCtl.next()').catch(() => {}),
    nextStream: () => radioWin?.webContents.executeJavaScript('window.nextGameplay && nextGameplay()').catch(() => {}),
    openSettingsFile: () => shell.openPath(SETTINGS_PATH),
    openLog: () => { if (!fs.existsSync(LOG_PATH)) fs.writeFileSync(LOG_PATH, ''); shell.openPath(LOG_PATH); },
    openVideos: () => shell.openPath(cfg.videosFolder || DEFAULT_VIDEOS_DIR),
    openObs: () => shell.openExternal(`http://127.0.0.1:${serverPort}/obs`),
    reload: () => { app.relaunch(); quitting = true; app.exit(0); },
    quit: () => { quitting = true; app.quit(); },
  };
  if (!A[action]) return { ok: false, message: `Unknown action ${action}` };
  try { const r = A[action](); if (r && r.catch) r.catch((e) => logError(`hub ${action}`, e)); } catch (e) { logError(`hub ${action}`, e); return { ok: false, message: e.message }; }
  pushHub();
  return { ok: true };
}

ipcMain.handle('hub-state', () => hubState());
ipcMain.handle('hub-set', (_e, p, v) => applySetting(p, v));
ipcMain.handle('hub-win', (_e, id, k, v) => setWindowProp(id, k, v));
ipcMain.handle('hub-do', (_e, a, arg) => hubAction(a, arg));

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => setEditMode(true));

  app.whenReady().then(async () => {
    loadSettings();
    await startServer();
    await refreshLoginState();

    makeStoryView();
    syncWindows();
    applyRadio(true);
    makeFxWindow();
    applySleep();
    setInterval(() => broadcast({ kind: 'ping' }), 20000); // keeps OBS event streams alive
    saveSoon(); // writes migrated settings in the new format

    createTray();
    registerHotkeys();
    startAutoAdvance();
    startSwitchTimers();
    watchLogin();
    if (process.argv.includes('--feed-debug')) {
      // Every 10 s: log what each window shows and save snapshots next to settings.json.
      setInterval(async () => {
        for (const w of wins.values()) {
          const img = await w.view.webContents.capturePage().catch(() => null);
          if (img) fs.writeFileSync(path.join(USER_DIR, `debug-${w.id}.png`), img.toPNG());
          const info = w.type === 'feed' ? JSON.stringify(await probe(w.view.webContents)) : w.gp.source;
          console.log('[debug]', w.id, w.type, info, w.win.isVisible() ? 'visible' : 'hidden', w === storyHost ? '+story' : '');
        }
      }, 10000);
    }
    pollIRacing();
    setInterval(pollIRacing, 3000);
    syncFlagReader();
    if (process.argv.includes('--simulate-race')) setTimeout(simulateRace, 3000);
    if (process.argv.includes('--simulate-flags')) {
      // Developer aid: a fake race – green, caution at 6 s, one to go at 14 s, green at 20 s, caution again at 28 s.
      const seq = [[0, 0x4], [6, 0xC000], [14, 0x4200], [20, 0x4], [28, 0xC000], [36, 0x4]];
      const t0 = Date.now();
      setInterval(() => {
        const s = (Date.now() - t0) / 1000;
        const f = seq.filter(([at]) => s >= at).pop()[1];
        if (sim.state !== 'connected' || sim.flags !== f) { sim.state = 'connected'; sim.flags = f; onFlagsChanged(); }
      }, 250);
    }
    setInterval(() => { if (cfg.story.enabled) loadStories(); }, 30 * 60 * 1000);

    // --preset=<id> (e.g. a desktop shortcut "iBrainrot.exe --preset=wall") starts in that preset.
    const presetArg = process.argv.find((a) => a.startsWith('--preset='));
    if (presetArg) await applyPreset(presetArg.slice('--preset='.length));

    // Start unlocked (clickable) on first launch, when positions are missing, or when a login is needed.
    const ok = await checkLogin();
    if (ok) setEditMode(firstRun || cfg.windows.some((s) => !cfg.bounds?.[s.id]));
    if (firstRun) openHub();
    if (ok && firstRun) notify('iBrainrot is running', `Position the windows, then press ${cfg.hotkeys.editMode} to lock.`);
  });

  app.on('before-quit', () => { quitting = true; stopFlagReader(); feedSession().cookies.flushStore(); });
  app.on('will-quit', () => globalShortcut.unregisterAll());
  app.on('window-all-closed', () => {}); // keep running in the tray
}
