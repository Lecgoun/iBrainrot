# iBrainrot

*Rotting at the apex.* An unofficial brainrot overlay for iRacing. Not affiliated with or endorsed by iRacing.

A Windows tray app that puts **as many brainrot windows as you like** on top of iRacing. For example: one Subway Surfers window, one ASMR window, one random shuffle and one Reels feed, all at once.

There are two kinds of window:

| Window | What it plays |
|---|---|
| **Gameplay** | Long **Subway Surfers**, **Minecraft parkour**, **satisfying / ASMR**, or **car crash and mega ramp** videos from YouTube, each starting at a random point. It can also play five **generated sims** that run offline (Ring escape, Bouncing logo, Falling sand, Plinko, Marble race), or your own video files. Each window can also **shuffle** between sources and switch every few minutes. |
| **Feed** | Instagram Reels, TikTok or YouTube Shorts. It scrolls by itself. |

There are two more window types: a **💬 live chat** and a **✨ aura meter**. Both react to your race, along with **event sounds**. See below.

There are two extras:
- **Story reader:** reads stories aloud over a gameplay window you choose, with large word-by-word captions.
- **Radio:** phonk or lofi. Sound only, no window.

**Presets** switch the whole layout at once.

When the overlay is locked, clicks pass straight through every window and none of them ever takes keyboard focus, so iRacing keeps your wheel and keyboard input. By default the overlay only appears while the sim is running.

## Install

1. Unzip `iBrainrot-1.0.0-win-x64.zip` anywhere you like.
2. Run **`iBrainrot.exe`**. The app isn't signed, so Windows SmartScreen will warn you: click *More info*, then *Run anyway*.
3. **In iRacing, use windowed or borderless mode.** Nothing can draw over exclusive full screen. VR is not supported.

## iBrainrot Hub (settings window)

The **iBrainrot Hub** is the main window of the app. You can open it in three ways:
- the tray menu → **Open iBrainrot Hub**
- **double-clicking** the tray icon
- **Ctrl+Alt+B**

It also opens automatically the first time you start the app. Closing it only hides it, and the overlay keeps running.

| Page | What's there |
|---|---|
| **Home** | Live status (waiting for iRacing, caution, green), aura, preset cards, Custom 1–3, quick switches, simulate a race |
| **Windows** | Add any window type. Each window has a card with show, sound, a volume slider, source and shuffle sources, the switch timer, video fit, story on/off, feed platform, scroll timing and zoom, chat speed and aura reset. Windows can also be moved up or down and removed. |
| **Event sounds** | On/off, voice lines, screen shake, brainrot level, volume, when they play, and a test button for every event |
| **Story & Radio** | The story reader (window, source, speed, voice volume) and the radio (station, sound, volume, next stream) |
| **Race & iRacing** | iRacing and live-data status, when to show the overlay, caution options, launch with iRacing, start with Windows, feed timing |
| **Controls** | Every action with its keyboard shortcut and wheel button, and **Change** to rebind it |
| **Layout & Performance** | Auto-arrange and choice of screen, edit layout, reset positions, opacity, performance mode |
| **Themes** | Pick a look for the app, the chat and the aura meter, with live previews |
| **Streaming** | OBS mode and the browser-source links, with copy buttons |
| **Advanced** | Settings file, error log, videos folder, reload, quit |

The tray menu is still there as a quick shortcut, and everything in it is also in the Hub.

## Themes

Pick these on the Hub's **Themes** page. Every theme is an original colour scheme, and changes apply instantly, including in OBS sources.

- **App** (the Hub, edit-mode frames and dialogs): Brainrot Red, Midnight, Neon Arcade, Vaporwave, Retro Terminal, Gold Rush, Mint Fresh, Clean Light
- **Live chat**: Stream Dark, Purple Night, Neon, Vaporwave, Retro Terminal, Gold Rush, Clean Light, Big Text
- **Aura meter**: Glow, Neon, Vaporwave, Retro Terminal, Gold, Minimal, 8-bit, Clean Light

## Windows

Everything is in the **tray icon** (the red steering wheel next to the clock).

- **➕ Add window** adds a window. The choices are:
  - Subway Surfers, Minecraft parkour, Satisfying / ASMR, or Car crashes
  - a generated sim
  - 🔀 Shuffle: videos, sims, or everything
  - your own videos folder
  - a feed: Instagram Reels, TikTok or YouTube Shorts

  The overlay switches to edit mode so you can drag the new window into place. You can have up to 10 windows.
- **Each window has its own submenu**, numbered 1, 2, 3… to match the label on the window. It has these options:
  - **Show** and **Sound**
  - **Gameplay windows:** pick the source, or 🔀 Shuffle (choose which sources under *Shuffle between*). *Switch to something else* can be never, or every 1, 5, 10, 30 or 60 minutes. *Story reader on this window* puts the story captions on this window.
  - **Feed windows:** platform, auto-scroll, and *Scroll to next reel* (when the reel ends, or every 5, 10 or 20 seconds).
  - **Remove this window**
- **Edit mode (Ctrl+Alt+O):** red borders appear. Drag a window by its bar and resize it from the edges. Each window has its own 🔇/🔊 button. Press Ctrl+Alt+O again to lock.
- **All feed windows share one login.** Log in to Instagram once in any feed window and every feed window is logged in, and it stays that way after a restart.

## Only during cautions (oval yellow flags)

In the tray menu, **Show overlay** decides when the overlay appears:

| Choice | When the overlay shows |
|---|---|
| Always | All the time |
| While iRacing is running | Whenever the sim is open (the default) |
| **Only during cautions** | Only under a full-course yellow. It hides again at the green flag. |
| During any yellow flag | Full-course cautions and local yellows |

In the caution modes:
- **In caution mode, hide at → One lap to green** hides the overlay a lap early, so you can focus on the restart.
- **Preview a caution (20 seconds)** shows what it looks like without racing.
- When a caution starts, every window briefly shows a **🟡 Caution – brainrot time** badge.
- The tray status line shows what is happening: waiting for a session, 🟡 caution, or 🟢 green.
- Sound plays only while the overlay is showing.

The app reads the flag from iRacing's own live telemetry, using a small script built into Windows (PowerShell), 4 times a second. Nothing extra needs installing.

## Brainrot that reacts to your race

The app reads iRacing's live telemetry. It reacts to incidents, overtakes and lost places, a car alongside, pit road, personal bests, clean laps and clean streaks, lap milestones, cautions and green flags, the race start, the last lap (white flag), and the checkered flag.

### 💬 Live chat

Add it with **➕ Add window → 💬 Live chat**.

- A fake stream chat with a viewer count and dozens of fake viewers. They chat on their own all the time.
- On every race event they react with a burst of messages: "HE'S HIM", "W", "L + ratio", "insurance is crying", "WE'RE SO BACK"…
- Each event also gets a highlighted system line, for example "⬆️ Gained a place – now P8" or "💥 Incident +4x".
- **About 5,500 original hand-written lines**: general chatter, memes and brainrot, spam, and reactions to all 16 race events. On top of that there's a sentence generator with **millions of combinations**, a spam generator (keyboard smashes, chants, emote walls), and templates that use live race data ("8x before lap 13 is insane", "P6 and climbing").
- **Chat speed = audience size.** In the window's submenu, **Chat speed** has four settings:

  | Setting | Messages | Feel |
  |---|---|---|
  | **10 viewers** | one every ~4–11 seconds | about 8 regulars, almost no spam |
  | **100 viewers** | one every ~1.5–4 seconds | |
  | **1,000 viewers** | one every ~0.5–2 seconds | the default |
  | **10,000 viewers** | several every second | a wall of spam, with huge reaction bursts |

  The viewer count, the mix of messages and how many different people talk all scale with it.
- **Viewers have personalities.** Some always type in caps, some only send emojis, some make typos, and some reply to each other ("@drift_lord he's right").
- **Repeats are rare.** Every list is shuffled like a deck. In an hour of chat (about 3,000 messages) fewer than 1% of lines repeat, and none within roughly 25 minutes. The chat also speeds up for a while after big moments.

### ✨ Aura meter

Add it with **➕ Add window → ✨ Aura meter**.

| Event | Aura |
|---|---|
| Overtake | +750 per place |
| Lost a place | −500 per place |
| Incident | −1,000 per x |
| Personal best lap | +1,500 |
| Clean lap | +100 |
| Survived a caution (green flag) | +250 |
| Finish | +10,000 for a win, +5,000 for a podium, +1,500 otherwise |

Ranks go from *negative aura 💀* through NPC, mid, kinda him, HIM and SIGMA up to **FINAL BOSS** and **UNIVERSAL AURA**. Aura resets every session.

### 🔊 Event sounds

The app synthesizes every sound itself, so there are no audio files. There are about 40 comedy sounds: a deep boom, bonks and metal clangs, springy boings, slide whistles, rubber-duck squeaks, clown honks, a deflating balloon, record scratches, a rimshot, a drumroll, a kazoo, a "dun dun dunnn" sting, a heavenly choir, a bass drop, airhorns, a siren, party horns, 8-bit coins, power-ups and a game-over tune, laser pews, shattering glass, a cash register, a crowd "ooooh", applause and a heartbeat.

**Every event picks a random combo**, so the same event rarely sounds the same twice.

| Event | Example combos |
|---|---|
| Small tap (1x) | bonk + boing, duck squeaks, clang |
| Crash (2x) | clang + record scratch, boom + glass, slide whistle + bonk + rimshot |
| Big crash (4x+) | mega boom + glass + scratch + rimshot, boom + crowd "ooooh" + deflating balloon, game-over tune + sad trombone, all with a **screen shake** |
| Overtake | airhorns, triple clown honk + coin, power-up + choir, cash register + airhorn, laser pews |
| Lost a place | sad trombone, slide whistle + deflate, game-over tune, muted-trumpet wah-wah |
| Caution | siren + dramatic sting, drumroll, kazoo tune |
| Green flag | whoosh + bass drop, rocket + power-up |
| Pit road | elevator music until you leave the pits |
| Personal best | choir + coin shower, fanfare + cash register |
| 🆕 Car alongside | a suspense heartbeat |
| 🆕 Last lap (white flag) | drumroll + dramatic sting |
| 🆕 Clean streak (every 5 clean laps) | coin combo + power-up |
| 🆕 Lap milestone (every 10 laps) | party horn + kazoo |
| Win | choir + fanfare + airhorns + bass drop + applause |

**Voice lines** are shouted in random silly voices: deep, demon, chipmunk, hype, robot or announcer. Examples: "BRO IS COOKED", "THE CAR IS NOW MODERN ART", "HE IS HIM", "RETURN TO SENDER", "LAST LAP".

The **brainrot level** setting has three choices:
- **😌 Mild:** one sound per event and fewer voice lines.
- **🌶️ Spicy:** the default. Sound combos and voice lines.
- **🤪 Unhinged:** random extra chaos sounds and squeaky chipmunk echoes.

Everything is under tray → **🔊 Event sounds**: on/off, voice lines, screen shake, volume, brainrot level, and whether the sounds play **always during a session** or **only while the overlay is showing**. **🧪 Simulate a race** and **Test a sound** let you hear everything without iRacing.

## More options

- **Volume per window:** each window's submenu has **Volume**: 100, 75, 50, 25 or 10%. The story voice and the event sounds have their own volume too.
- **⚡ Performance mode:** YouTube windows stream a lower quality and the generated sims run at 30 fps, which leaves more GPU for iRacing. Whether or not it's on, **hidden windows always pause** (in caution mode, for example), so nothing plays when you can't see it.
- **🧩 Auto-arrange windows:**
  - **Sides** puts the windows down both edges and keeps the middle of the screen free.
  - **Bottom row**, **Top row** and **Grid** are the other layouts.
  - **On screen** picks the monitor, so everything can go on a second screen.
- **🏁 Launch with iRacing:** the app starts with Windows and sleeps in the tray with no windows open and almost no resources used. It wakes up when iRacing starts and goes back to sleep when iRacing closes. Edit mode wakes it up too, so you can set up the layout.
- **📺 OBS / streaming:**
  - **Open OBS browser-source links…** lists a link for each gameplay, chat and aura window. Add them in OBS as **Browser** sources, and they follow the app live.
  - Feeds (Reels, TikTok, Shorts) can't run inside OBS. Turn on **OBS mode** and add them with **Window Capture** instead.
  - The links use port 47210 (the `obsPort` setting).

## Presets

In the tray menu, open **Presets**, or press **Ctrl+Alt+P** to cycle through them.

Each preset sets up the whole experience: the windows (including the live chat's audience size), the aura meter, the event-sound level, the story reader, the radio, performance mode and opacity. **The first time you use a preset, its windows are arranged automatically.** After that it remembers your own positions, separately for each preset.

| Preset | Windows | Chat | Sounds | Extras |
|---|---|---|---|---|
| **Classic** | Subway + Reels | – | Spicy | |
| **Fake streamer** | Subway, Reels, live chat, aura | 1,000 | Spicy | |
| **Brainrot wall** | Subway, ASMR, shuffle, Reels, chat | 1,000 | Spicy | |
| **Full brainrot** | 10 windows: every source, all three feeds, chat, aura | 1,000 | Unhinged | Story, phonk |
| **Maximum chaos** | 2 fast shuffles, Reels + TikTok every 5 s, chat, aura | 10,000 | Unhinged, loud | Fast story, phonk |
| **Oval caution party** | Subway, Reels, chat, aura | 1,000 | Spicy | **Only shows under a full-course yellow.** Leaving the preset restores your previous show setting. |
| **Story time** | Minecraft parkour with stories, chat | 100 | Mild | Story |
| **ASMR chill** | Satisfying videos with sound, chat | 10 | Mild, quiet | Lofi, 90% opacity |
| **Late night** | Falling sand, soap cutting, chat | 10 | Mild, no shake | Lofi, 85% opacity |
| **Marble race watch party** | Marble race, Plinko, chat, aura | 1,000 | Spicy | |
| **Offline** | Sim shuffle, chat, aura (no internet needed) | 100 | Spicy | Built-in stories |
| **Potato PC** | Light sims, chat, aura | 100 | Spicy | **Performance mode on** |
| **Focus** | Aura and a quiet chat only | 10 | Mild, no shake | 90% opacity |
| **Audio brainrot** | Just the aura meter | – | Unhinged, loud | Phonk |
| **Light** | Reels, muted | – | Mild | |

**Save current setup as → Custom 1, 2 or 3** stores your own setup, including window positions.

You can also start straight into a preset. For example, make a desktop shortcut to `"iBrainrot.exe" --preset=streamer`. The preset names are `classic`, `streamer`, `wall`, `full`, `chaos`, `caution`, `story`, `asmr`, `latenight`, `marbles`, `sims`, `potato`, `focus`, `audio`, `light`, `custom1`, `custom2` and `custom3`.

## Controls: shortcuts, wheel buttons and the Next button

Every action can have a **keyboard shortcut** and/or a **button on your wheel or button box**. To change one, go to the tray menu → **🎮 Controls**, click the action, then press the key combination or the wheel button you want. Remove takes a binding off again.

| Action | Default shortcut |
|---|---|
| Next reel / TikTok / Short (every feed window) | Ctrl+Alt+N |
| Switch gameplay to something else | Ctrl+Alt+G |
| Mute / unmute everything | Ctrl+Alt+X |
| Mute / unmute feeds | Ctrl+Alt+M |
| Mute / unmute gameplay | Ctrl+Alt+S |
| Hide / show overlay | Ctrl+Alt+H |
| Next preset | Ctrl+Alt+P |
| Edit layout / lock | Ctrl+Alt+O |

- **Wheel buttons** work with anything Windows sees as a game controller: most wheels, button boxes and gamepads. iRacing still receives the button too, so pick one that does nothing in the sim. Wheel buttons are read by the overlay windows, so they only work while the overlay is showing. Keyboard shortcuts always work.
- **The ⏭ Next button:** in edit mode, every feed window has a **⏭ Next** button in its red bar, next to 🔇/🔊.
- **Conflicts:** a shortcut that is already used by another action, or by another program, is refused with a message.

## Story reader and radio

- **Story reader:**
  - It uses your computer's own voice. With **Voice** turned off, the captions keep going silently.
  - 20 original stories are built in.
  - Reddit is available as a source, but Reddit usually blocks anonymous apps. When it does, the app uses the built-in stories instead.
  - To choose which window shows it, use **Story reader → Show on**.
- **Radio:** **Radio → Phonk or Lofi**, with volume and next-stream controls.

## Settings file

Open it from the tray menu with **Open settings file**. It lives at `%APPDATA%\iBrainrot\settings.json`. After editing it, choose **Reload settings** from the tray menu.

`windows` is a list. Each entry is one window:

```json
{ "id": "gp1", "type": "gameplay", "play": "subway", "muted": true, "switchEvery": 0 }
{ "id": "gp2", "type": "gameplay", "play": "shuffle", "shuffleFrom": ["asmr", "ring", "plinko"], "switchEvery": 600 }
{ "id": "feed1", "type": "feed", "platform": "instagram", "advanceAfter": 10, "muted": false }
```

| Key | Meaning |
|---|---|
| `play` | `subway`, `minecraft`, `asmr`, `crashes`, `ring`, `logo`, `sand`, `plinko`, `marbles`, `folder` or `shuffle` |
| `switchEvery` | How often to switch, in seconds. `0` means never. |
| `platform` | `instagram`, `tiktok`, `shorts`, or any URL |
| `advanceAfter` | `"end"` scrolls when the reel finishes. A number scrolls every N seconds. |
| `pools.*` | The YouTube video lists for each source: `{ "id": "<YouTube ID>" }`. For vertical videos, add `"aspect": "9:16"`. |
| `showWhen` | `always`, `iracing`, `caution` or `yellow` |
| `cautionHideAt` | `green` or `onetogo` |
| `hotkeys`, `buttons` | Keyboard shortcuts and wheel buttons per action. These are easiest to set from the tray menu under 🎮 Controls. |
| `story`, `radio`, `iracingProcesses` | As shown in the tray menu |

Settings from older versions are converted automatically.

## Building it yourself (on Windows)

```
npm install
npm run dist
```

## Notes

- **YouTube videos** play through YouTube's own embedded player, so YouTube may show an ad now and then. If a video is removed or stops allowing embeds, the app skips it automatically.
- **Feed windows** pause auto-scroll for 20 seconds when you click or scroll in them yourself. They never scroll while you're logged out of Instagram.
- **The generated sims and built-in stories** are original and need no internet.
- **If something goes wrong,** errors are written to `%APPDATA%\iBrainrot\brainrot.log`. Open it from the tray menu with **Open log file**.
- **Performance:** every window is its own small browser. Each video window uses some GPU and CPU, so if iRacing's frame rate drops, use fewer windows or the generated sims.
