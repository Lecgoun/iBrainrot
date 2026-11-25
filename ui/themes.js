// Themes (all original colour schemes). Shared by the hub, overlay frames, dialogs, chat and aura.
// applyBrTheme(kind, id) sets CSS variables named --t-<name> on the page.
(function () {
  const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  const MONO = '"Cascadia Mono", Consolas, "Courier New", monospace';
  const ROUND = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
  const SERIF = 'Georgia, "Times New Roman", serif';
  const PAINT = '"Comic Sans MS", "Comic Neue", "Chalkboard SE", "Comic Sans", cursive';
  const PLAT = 'Inter, Roobert, "Helvetica Neue", Helvetica, Arial, sans-serif';
  const YT = 'Roboto, Arial, sans-serif';

  const T = {
    app: {
      brainrot: { label: 'Brainrot Red', vars: { bg: '#121218', panel: '#1b1b24', panel2: '#24242f', text: '#eeeef5', muted: '#9a9ab0', accent: '#e5362b', accent2: '#ff8a5c', border: '#2e2e3d', font: SANS } },
      midnight: { label: 'Midnight', vars: { bg: '#0b1020', panel: '#121a30', panel2: '#19233f', text: '#e6ecff', muted: '#8b97bf', accent: '#4c7dff', accent2: '#7aa2ff', border: '#25314f', font: SANS } },
      neon: { label: 'Neon Arcade', vars: { bg: '#07060d', panel: '#110f1c', panel2: '#191529', text: '#f4f0ff', muted: '#a49bc7', accent: '#ff2fd6', accent2: '#22f3ff', border: '#2c2448', font: ROUND } },
      vapor: { label: 'Vaporwave', vars: { bg: '#1a0f2e', panel: '#24163f', panel2: '#2f1d52', text: '#ffe9fb', muted: '#c9a9d9', accent: '#ff71ce', accent2: '#01cdfe', border: '#3e2867', font: SERIF } },
      terminal: { label: 'Retro Terminal', vars: { bg: '#050805', panel: '#0a110a', panel2: '#0f190f', text: '#a6ffa6', muted: '#56a356', accent: '#33ff66', accent2: '#ccff33', border: '#173217', font: MONO } },
      gold: { label: 'Gold Rush', vars: { bg: '#14110a', panel: '#1e190e', panel2: '#292113', text: '#fff4d6', muted: '#bca876', accent: '#ffc83d', accent2: '#ff9f1c', border: '#3b3019', font: SANS } },
      mint: { label: 'Mint Fresh', vars: { bg: '#0b1614', panel: '#11201d', panel2: '#172a26', text: '#e4fff8', muted: '#86b8aa', accent: '#2fe0b0', accent2: '#9cf6a1', border: '#20372f', font: SANS } },
      light: { label: 'Clean Light', vars: { bg: '#f3f4f8', panel: '#ffffff', panel2: '#eceef4', text: '#1b1d24', muted: '#666b7c', accent: '#e5362b', accent2: '#ff7a45', border: '#dcdfe8', font: SANS } },
    },

    chat: {
      // Platform look-alikes: same colours, fonts, spacing and header as the real chats (badges are simple shapes, no logos).
      twitchDark: { label: 'Twitch Dark', layout: 'twitch', title: 'Stream chat', vars: { bg: '#18181b', head: '#18181b', text: '#efeff1', border: '#2f2f35', live: '#eb0400', sys: 'rgba(145,71,255,.14)', sysline: '#9147ff', good: 'rgba(0,219,132,.12)', goodline: '#00db84', warn: 'rgba(255,165,0,.12)', warnline: '#ffa500', at: '#efeff1', sub: '#9147ff', font: PLAT, size: '13px' },
        names: ['#ff4040', '#7a7aff', '#22b022', '#e05555', '#ff7f50', '#9acd32', '#ff4500', '#3cb371', '#daa520', '#d2691e', '#5f9ea0', '#1e90ff', '#ff69b4', '#a35dff', '#00ff7f'] },
      twitchLight: { label: 'Twitch Light', layout: 'twitch', title: 'Stream chat', vars: { bg: '#ffffff', head: '#ffffff', text: '#0e0e10', border: '#e6e6ea', live: '#eb0400', sys: 'rgba(145,71,255,.09)', sysline: '#9147ff', good: 'rgba(0,160,95,.09)', goodline: '#00a05f', warn: 'rgba(230,140,0,.10)', warnline: '#e68c00', at: '#0e0e10', sub: '#9147ff', font: PLAT, size: '13px' },
        names: ['#ff0000', '#0000ff', '#008000', '#b22222', '#ff7f50', '#7aa520', '#ff4500', '#2e8b57', '#daa520', '#d2691e', '#5f9ea0', '#1e90ff', '#ff69b4', '#8a2be2', '#00b35a'] },
      kickDark: { label: 'Kick Dark', layout: 'kick', title: 'Chat', vars: { bg: '#0b0e0f', head: '#0b0e0f', text: '#ffffff', border: '#24272c', live: '#53fc18', sys: 'rgba(83,252,24,.08)', sysline: '#53fc18', good: 'rgba(83,252,24,.08)', goodline: '#53fc18', warn: 'rgba(255,189,0,.10)', warnline: '#ffbd00', at: '#ffffff', sub: '#53fc18', font: PLAT, size: '14px' },
        names: ['#ff9d00', '#fa4600', '#deb2ff', '#00ccb3', '#75fd46', '#bc66ff', '#ff6767', '#b9d6f6', '#00fff2', '#fff500', '#ff00f2', '#4c9bff', '#ff3d5e', '#72aced', '#93ebe0'] },
      kickLight: { label: 'Kick Light', layout: 'kick', title: 'Chat', vars: { bg: '#ffffff', head: '#ffffff', text: '#0b0e0f', border: '#e4e4e7', live: '#2fb30a', sys: 'rgba(47,179,10,.08)', sysline: '#2fb30a', good: 'rgba(47,179,10,.08)', goodline: '#2fb30a', warn: 'rgba(230,160,0,.10)', warnline: '#e6a000', at: '#0b0e0f', sub: '#2fb30a', font: PLAT, size: '14px' },
        names: ['#d97f00', '#e03e00', '#9b5bd6', '#00a38f', '#3ba516', '#9b3ee0', '#e04848', '#4f7fb0', '#00a8a0', '#b8a000', '#d000c6', '#1475e1', '#e9113c', '#3f7fc9', '#2e9e90'] },
      youtubeDark: { label: 'YouTube Dark', layout: 'youtube', title: 'Top chat', vars: { bg: '#0f0f0f', head: '#0f0f0f', text: '#f1f1f1', author: 'rgba(255,255,255,.7)', border: 'rgba(255,255,255,.1)', live: '#ff0000', sys: '#e62117', sysline: '#e62117', good: '#1de9b6', goodline: '#1de9b6', warn: '#ffca28', warnline: '#ffca28', at: '#f1f1f1', font: YT, size: '13px' },
        names: ['#5c6bc0', '#ef6c00', '#00897b', '#8e24aa', '#e53935', '#3949ab', '#039be5', '#7cb342', '#f4511e', '#6d4c41', '#546e7a', '#d81b60', '#00acc1', '#fdd835'] },
      youtubeLight: { label: 'YouTube Light', layout: 'youtube', title: 'Top chat', vars: { bg: '#ffffff', head: '#ffffff', text: '#0f0f0f', author: 'rgba(0,0,0,.6)', border: 'rgba(0,0,0,.1)', live: '#ff0000', sys: '#e62117', sysline: '#e62117', good: '#1de9b6', goodline: '#1de9b6', warn: '#ffca28', warnline: '#ffca28', at: '#0f0f0f', font: YT, size: '13px' },
        names: ['#5c6bc0', '#ef6c00', '#00897b', '#8e24aa', '#e53935', '#3949ab', '#039be5', '#7cb342', '#f4511e', '#6d4c41', '#546e7a', '#d81b60', '#00acc1', '#fdd835'] },
      paint: { label: 'MS Paint', vars: { bg: '#ffffff', head: '#c0c0c0', text: '#000000', border: '#000000', live: '#ff0000', sys: 'rgba(255,255,0,.6)', sysline: '#000000', good: 'rgba(0,255,0,.35)', goodline: '#000000', warn: 'rgba(255,128,64,.35)', warnline: '#000000', at: '#0000ff', font: PAINT, size: '14px' },
        names: ['#ff0000', '#0000ff', '#008000', '#ff00ff', '#ff8000', '#008080', '#800080', '#804000', '#8000ff'] },
      dark: { label: 'Stream Dark', vars: { bg: '#0e0e14', head: '#17171f', text: '#e8e8f0', border: '#26263a', live: '#e5362b', sys: 'rgba(229,54,43,.18)', sysline: '#e5362b', good: 'rgba(70,200,120,.16)', goodline: '#46c878', warn: 'rgba(255,210,63,.16)', warnline: '#ffd23f', at: '#9ab4ff', font: SANS, size: '13px' },
        names: ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#38d9a9', '#4dabf7', '#9775fa', '#f783ac', '#63e6be', '#ff8787', '#74c0fc', '#e599f7'] },
      purple: { label: 'Purple Night', vars: { bg: '#18181b', head: '#1f1f24', text: '#efeff1', border: '#303036', live: '#e91916', sys: 'rgba(145,71,255,.22)', sysline: '#a970ff', good: 'rgba(0,200,140,.18)', goodline: '#00c88c', warn: 'rgba(255,200,0,.16)', warnline: '#ffc800', at: '#bf94ff', font: SANS, size: '13px' },
        names: ['#ff4f9a', '#bf94ff', '#00d1b2', '#ff8f3f', '#4db8ff', '#9be15d', '#ff6b6b', '#ffd166', '#a29bfe', '#fd79a8'] },
      neon: { label: 'Neon', vars: { bg: '#07060d', head: '#120f20', text: '#f4f0ff', border: '#2c2448', live: '#ff2fd6', sys: 'rgba(255,47,214,.16)', sysline: '#ff2fd6', good: 'rgba(34,243,255,.14)', goodline: '#22f3ff', warn: 'rgba(255,240,0,.14)', warnline: '#fff000', at: '#22f3ff', font: ROUND, size: '13px' },
        names: ['#ff2fd6', '#22f3ff', '#b6ff00', '#ffef00', '#ff6a00', '#a855ff', '#00ff9c', '#ff3b6b'] },
      vapor: { label: 'Vaporwave', vars: { bg: '#1a0f2e', head: '#25163f', text: '#ffe9fb', border: '#3e2867', live: '#ff71ce', sys: 'rgba(255,113,206,.18)', sysline: '#ff71ce', good: 'rgba(5,255,161,.14)', goodline: '#05ffa1', warn: 'rgba(255,251,150,.14)', warnline: '#fffb96', at: '#01cdfe', font: SERIF, size: '13.5px' },
        names: ['#ff71ce', '#01cdfe', '#05ffa1', '#b967ff', '#fffb96', '#ff9de2', '#8be9fd'] },
      terminal: { label: 'Retro Terminal', vars: { bg: '#050805', head: '#0b130b', text: '#a6ffa6', border: '#173217', live: '#33ff66', sys: 'rgba(51,255,102,.12)', sysline: '#33ff66', good: 'rgba(204,255,51,.12)', goodline: '#ccff33', warn: 'rgba(255,200,60,.12)', warnline: '#ffc83c', at: '#ccff33', font: MONO, size: '12.5px' },
        names: ['#33ff66', '#7dff9b', '#ccff33', '#00e5a0', '#9dffd1', '#66ff00'] },
      gold: { label: 'Gold Rush', vars: { bg: '#14110a', head: '#1f190d', text: '#fff4d6', border: '#3b3019', live: '#ff9f1c', sys: 'rgba(255,200,61,.16)', sysline: '#ffc83d', good: 'rgba(120,220,120,.14)', goodline: '#7bdc78', warn: 'rgba(255,159,28,.16)', warnline: '#ff9f1c', at: '#ffd97a', font: SANS, size: '13px' },
        names: ['#ffc83d', '#ff9f1c', '#ffe08a', '#e0a96d', '#f6bd60', '#ffd166', '#d4a373'] },
      light: { label: 'Clean Light', vars: { bg: '#ffffff', head: '#f1f2f6', text: '#1b1d24', border: '#dcdfe8', live: '#e5362b', sys: 'rgba(229,54,43,.10)', sysline: '#e5362b', good: 'rgba(40,170,90,.12)', goodline: '#28aa5a', warn: 'rgba(230,170,0,.14)', warnline: '#e6aa00', at: '#2f5fd0', font: SANS, size: '13px' },
        names: ['#d6336c', '#e8590c', '#2b8a3e', '#1971c2', '#6741d9', '#0c8599', '#c2255c', '#5f3dc4', '#e67700'] },
      big: { label: 'Big Text', vars: { bg: '#0e0e14', head: '#17171f', text: '#ffffff', border: '#26263a', live: '#e5362b', sys: 'rgba(229,54,43,.2)', sysline: '#e5362b', good: 'rgba(70,200,120,.18)', goodline: '#46c878', warn: 'rgba(255,210,63,.18)', warnline: '#ffd23f', at: '#9ab4ff', font: SANS, size: '17px' },
        names: ['#ff8787', '#ffc078', '#ffe066', '#8ce99a', '#66d9e8', '#74c0fc', '#b197fc', '#faa2c1'] },
    },

    aura: {
      paint: { label: 'MS Paint', vars: { bg: '#ffffff', text: '#000000', label: '#ff0000', font: PAINT, glow: '0%', shadow: '0px' },
        ranks: ['#ff0000', '#ff8040', '#808080', '#008080', '#0000ff', '#008000', '#ff00ff', '#8000ff', '#000000'] },
      glow: { label: 'Glow', vars: { bg: '#0e0e14', text: '#ffffff', label: 'rgba(255,255,255,.75)', font: SANS, glow: '70%', shadow: '18px' }, ranks: null },
      neon: { label: 'Neon', vars: { bg: '#07060d', text: '#ffffff', label: '#22f3ff', font: ROUND, glow: '85%', shadow: '26px' },
        ranks: ['#ff2fd6', '#ff6a00', '#a855ff', '#22f3ff', '#00ff9c', '#b6ff00', '#ffef00', '#ff2fd6', '#ffffff'] },
      vapor: { label: 'Vaporwave', vars: { bg: '#1a0f2e', text: '#ffe9fb', label: '#01cdfe', font: SERIF, glow: '80%', shadow: '20px' },
        ranks: ['#ff4d6d', '#ff9de2', '#c9a9d9', '#01cdfe', '#8be9fd', '#b967ff', '#ff71ce', '#fffb96', '#05ffa1'] },
      terminal: { label: 'Retro Terminal', vars: { bg: '#050805', text: '#a6ffa6', label: '#56a356', font: MONO, glow: '45%', shadow: '8px' },
        ranks: ['#ff5555', '#ffaa55', '#56a356', '#7dff9b', '#33ff66', '#66ff00', '#ccff33', '#eaff99', '#ffffff'] },
      gold: { label: 'Gold', vars: { bg: '#14110a', text: '#fff4d6', label: '#ffc83d', font: SANS, glow: '75%', shadow: '22px' },
        ranks: ['#8a6a3a', '#a7804a', '#bca876', '#d4a373', '#e0a96d', '#f6bd60', '#ffc83d', '#ffd97a', '#fff1b8'] },
      minimal: { label: 'Minimal', vars: { bg: '#111114', text: '#f2f2f5', label: 'rgba(255,255,255,.55)', font: SANS, glow: '0%', shadow: '0px' }, ranks: null },
      retro: { label: '8-bit', vars: { bg: '#1d1b2f', text: '#fefefe', label: '#ffd23f', font: MONO, glow: '55%', shadow: '0px' },
        ranks: ['#ff004d', '#ffa300', '#83769c', '#29adff', '#00e436', '#ff77a8', '#ffec27', '#ffccaa', '#fff1e8'], upper: true },
      light: { label: 'Clean Light', vars: { bg: '#ffffff', text: '#1b1d24', label: '#666b7c', font: SANS, glow: '55%', shadow: '0px' }, ranks: null },
    },
  };

  window.BR_THEMES = T;

  // Overall look: 'paint' (meme, default) or 'serious'. Remembered locally so pages open in the right look without a flash.
  const setStyle = (style) => { document.documentElement.dataset.style = style === 'serious' ? 'serious' : 'paint'; };
  try { setStyle(localStorage.getItem('brStyle') || 'paint'); } catch { setStyle('paint'); }
  // Font for the Meme look (a CSS font stack); remembered locally like the style.
  try { const f = localStorage.getItem('brFont'); if (f) document.documentElement.style.setProperty('--paint', f); } catch {}
  window.applyBrFont = function (stack) {
    if (stack) document.documentElement.style.setProperty('--paint', stack);
    try { localStorage.setItem('brFont', stack || ''); } catch {}
  };
  window.applyBrStyle = function (style) {
    setStyle(style);
    try { localStorage.setItem('brStyle', document.documentElement.dataset.style); } catch {}
  };
  window.applyBrTheme = function (kind, id) {
    const theme = (T[kind] && (T[kind][id] || Object.values(T[kind])[0])) || null;
    if (!theme) return null;
    const root = document.documentElement;
    for (const [k, v] of Object.entries(theme.vars)) root.style.setProperty(`--t-${k}`, k === 'font' && v === PAINT ? `var(--paint, ${PAINT})` : v);
    root.dataset[`${kind}Theme`] = id;
    window.dispatchEvent(new CustomEvent('br-theme', { detail: { kind, id, theme } }));
    return theme;
  };
})();
