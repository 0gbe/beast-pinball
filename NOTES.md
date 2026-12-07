# Beast PinBall — design notes

Title: **Beast PinBall**. Repo will be `0gbe/beast-pinball`, served at https://0gbe.github.io/beast-pinball/.
Art: four 3D vinyl-toy characters (Ogbe's NFTs; Ogbe is not the artist, so never credit the art to him). Style = soft studio render, toy-like, glossy.

## Pillars
1. **It never gets stuck.** Reliability beats everything.
2. **Rich, not simple art.** Lit inserts, glow, metal rails, plastic ramps, particles, shake, DMD. From v1.7 the bar is @akidcalledbeast's own game: wet street, reflections, grounded shadows, chunky neon HUD.
3. **The crew is on the table, small.** Characters are toys standing on the playfield, never the background.
4. **The ball is an eye.** It rolls, looks around, blinks, dilates.

## What we borrowed from the classics
| From | Feature here |
|---|---|
| Twilight Zone / Addams Family | skill shot into blinking top lane; combos across ramps + orbit; callouts |
| Medieval Madness | center drop bank guarding the scoop ("knock the door down") |
| Attack from Mars | multiball with jackpots on ramps, super jackpot at the scoop after 2 jackpots |
| Theatre of Magic | mission progression (4 character missions → wizard-ish "Beast Mode" 2x) |
| Space Cadet / Pinball FX | readable inserts that tell you what to shoot, digital bonus table, teleport FX |
| Every Williams/Bally | slingshots, pop bumpers, spinner on orbit, kickback, ball save, tilt warnings, E-Y-E lanes w/ lane change → bonus X |

## Table layout (logical 600x1000 units, ball r=11)
* Playfield x 20..540, shooter lane 540..580 with one-way gate at the top.
* Top: E-Y-E rollover lanes (skill shot). 3 pop bumpers. Left orbit with spinner.
* Mid: left ramp (plastic, cyan) → right inlane; right ramp (wireform, magenta) → left inlane. Ramps are
  "path" shots: once the ball crosses the mouth upward fast enough it rides a spline, so it can never stall on a ramp.
* Eye scoop (center) behind a 3-bank of drop targets. Scoop awards: super jackpot > start multiball > start mission > 10K.
* Characters as standup targets: HYPNO (floral, upper left), BRIM (hat, right), HOOD (hoodie, left), RACC (raccoon, right).
  Hit all 4 → multiball lit.
* Slings, inlanes/outlanes, kickback (left outlane), one-way wire gates at both side walls that steer falling balls
  back toward the flippers (added after soak tests showed side-wall balls dropping straight into the outlanes).

## Bonus table "The Void"
Triggered when score ≥ threshold (250K, 1M, 2.5M, 5M, 8M, then +4M). Only fires when exactly one ball is in normal
play on the main table (never mid-multiball / ramp / scoop). Hypno-spiral teleport transition (from HYPNO's glasses).
19 s countdown (was 60 s in the first build; shortened at Ogbe's request) (DMD + big on-table number + ring). Ring of 6 bumpers around a giant eye "core" bumper that watches the
ball, 12 golden eyes (one pink super eye). Drains on the bonus table are free (ball re-served from the top). 2x scoring.
Return: same transition, ball appears in the eye scoop and is kicked out with a 6 s ball save. Next threshold is at
least +250K above the current score so you can't chain teleports.

## Physics / anti-stuck
* Fixed 120 Hz game step × 8 substeps = 960 Hz collision. Velocity cap 3200 u/s → max 3.3 units per substep vs ball radius 11:
  no tunneling (verified: 1,500 max-speed wall shots + 600 max-speed flipper drops, 0 escapes).
* Flippers are swept capsules with surface velocity (ω × r) applied at the contact point.
* Friction is Coulomb-style and only on real impacts (no static friction), so balls can't "stick" on posts or slopes.
* Geometry rules learned from soak tests: no flat tops (ramp mouths have pointed roofs), no gaps narrower than
  a ball next to a toy (moved RACC), inlane guides end above the flipper base (no notch).
* Watchdog: ball moving < 26 units in 4 s (outside the plunger, not cradled on a held flipper) → nudge; 3rd time → eject
  via the scoop (main) or re-serve (bonus). Out-of-bounds / NaN → re-serve into the shooter lane without losing the ball.

## Eyeball
Veins are 3D polylines on a unit sphere rotated by a rolling orientation matrix (axis ⟂ velocity, angle = distance / r).
Iris gaze = velocity direction when fast, nearest target when slow, the player when held in the scoop; foreshortened ellipse.
Iris striations spin with rolling distance. Impacts dilate the pupil; strong hits blink (knit balaclava eyelids, max ~1/s).
Pupil shrinks ("scared") when it's falling toward the drain.

## Leaderboard
`js/scores.js` adapter: LocalScores (localStorage) + SupabaseScores (REST, publishable key on `apikey` header) wrapped in
HybridScores (remote when configured, local fallback). Names are A-Z 0-9 and a few symbols, max 12 chars.
Recommended backend: Supabase free tier (sign in with GitHub). See backend/README.md.

## Ideas for the daily updates
* Real ramp-under/over layering with ball shadows on plastics; habitrail sounds.
* A character "mode" art cut-in on the DMD (pixelated character portraits).
* Lock-based multiball (lock 2 eyes in the scoop), mystery award, extra-ball lane.
* More bonus tables (rotate: The Void, Hat Heist, Raccoon Alley).
* Mobile haptics (`navigator.vibrate`) on flips/bumpers; nudge by device shake.
* Replay score / match animation; per-player initials with daily/weekly global boards.
* Settings: ball save time, music volume, left-handed controls.

## v1.4 features (how they work)
* Eye Mood: `G.eyeMood` 0..2 eases toward the combo target (2X combo = 1 focused, 3X+ = 2 frenzy) while the 4 s combo window is open, then back to 0 at 0.8/s. `drawEye` uses the original colours when mood is 0 (tested pixel-identical to v1.3).
* Beast Wake-Up: `G.beastsAwake[4]` is separate from the multiball `charsLit`. Triggers: toy hit, or HYPNO = left orbit (upward spinner shot), BRIM = right ramp, HOOD = left inlane, RACC = right inlane. Party = 75K + 25K per extra party (cap 200K), 2.5 s, then reset; reset each ball.
* Daily Challenge: `challengeFor(day)` = FNV hash of the Puerto Rico date into the 10-goal pool, never the same goal two days running. Board: localStorage `beastPinball.daily.v1` (last 14 days); optional Supabase table `daily_scores` when `dailyTable` is set in config.js. Achievability is checked with `tests/daily-tune.mjs` (autoplay completion rates).

## v1.5 features (how they work)
* Heartbeat Drain: `heartbeat()` runs each step; danger = any ball in play with y > 900, vy > 300, not in the plunger lane (the same test as the scared pupil). One `heartbeat` SFX per 0.9 s at most; `G.heartPulse` drives a dim red edge gradient and fades at 4/s once the danger ends. It is cleared on drain, pause and game over.
* Share Your Score: `shareText()` = "I scored N on Beast PinBall by @_0gbe" + today's challenge result + "Can you beat it?" (game credit only; never an art credit). Desktop opens `https://x.com/intent/post?text=…&url=https://0gbe.github.io/beast-pinball/`. Coarse-pointer devices try `navigator.share` first (a cancel counts as done) and fall back to the intent URL. Focused overlay buttons keep native Enter/Space.

## v1.6 sound (how it works)
* **Everything is original.** Each sound is generated by our own Python DSP (`tools/sound/dsp.py`, numpy/scipy only) in `tools/sound/design.py`. Techniques: modal and FM synthesis, Karplus-Strong, a Minnaert bubble model for the wet sounds, polyBLEP oscillators, filter sweeps, transient shaping, tape saturation, and convolution reverb with IRs we generate ourselves. No samples. Renders are deterministic (seeded with crc32 of name and variant).
* **Pipeline:** `python3 tools/sound/design.py` renders `sound-masters/*.wav` (48 kHz mono, plus report.json). Then `python3 tools/sound/encode.py` makes Opus (48 kbps; 56 for keys and pad) and MP3 (LAME V6), checks the decoded true peak of every file (≤ -1.0 dBTP, re-trimming if needed) and writes `js/sounds-data.js` (`window.BEAST_SOUNDS = {opus, mp3}`, base64). `node tests/audio-demo.mjs` renders `audio-demo/gameplay-demo.*` and `audio-demo/sound-board.*` through the real game audio graph in an OfflineAudioContext. Headless real-time audio is too slow to record, so the events from a fast-forwarded autoplay are logged and rendered sample-exactly.
* **Mastering per sound:** HP/DC cleanup, category EQ (frequency slots: flippers and hits in the low-mid "thock", spinner and ticks up top, stingers full range, music carved at 2.5 kHz), gentle 2:1 compression, then loudness normalized to a category target (momentary-max LUFS: flip -20.5, hit -18.5, spin -27, tick -25, heart -23, stinger -15, big -13.5, warn -17, ui -25, music kit -19, ambience -30), and a true-peak limiter at -1.5 dBTP.
* **Runtime (`js/audio.js`):**
  * `DEF` sets each sound's bus, gain, pitch/velocity drift, max voices, retrigger gap, stereo width, reverb send and music duck depth.
  * Variants play round-robin with a random pick.
  * Graph: category buses → master EQ → glue compressor (-20 dB, 2:1) → -5 dB trim (the compressor adds makeup gain) → limiter (-4 dB, 20:1, 1 ms) → 4x-oversampled soft clipper (ceiling -1.2 dBFS) → mute gain.
  * Music bus: -9.5 dB, EQ dip at 2.5 kHz, ducked by stingers.
  * Sounds are decoded at load on an OfflineAudioContext. The AudioContext is created on the first gesture (with a silent buffer for the iOS unlock) and resumed on later gestures and when the tab becomes visible.
  * If the browser can't decode Opus it uses the MP3 set.
  * `callout()` is now a no-op.
* **Music:** `SONGS.main` is 92 BPM boom-bap with 60% swing (Am9-Fm9-Dm9-Em9 keys, A-minor bass, pentatonic plucks, bubbles). `SONGS.bonus` is 140 BPM half-time with phrygian plucks, a watery pad and 32nd-note hat rolls. A 25 ms lookahead scheduler runs about 0.2 s ahead, and humanized velocities and random rims and bubbles keep it from looping.
* **Loudness check (v1.6):**
  * Gameplay demo: -16.3 LUFS integrated, -2.5 dBFS peak, 0 clipped samples.
  * Music alone: about -19 LUFS.
  * Worst-case pile-up test (300+ overlapping sounds plus stingers): peak -2.0 dBFS.
* **Tests:** `node tests/v16-sound.mjs` checks decode, the MP3 fallback, that every triggered sound is mapped, gap limiting, the pile-up ceiling, that there is no TTS, mute, the iPhone 13 tap unlock, and 0 console errors.

## v1.7 visuals (how it works)
* **Reference:** @akidcalledbeast's game as seen in @Rafsby's clips (`/workspace/akcb-ref/rafsby-thumb1.jpg`, `rafsby-thumb2.jpg`): wet asphalt and wood with glossy reflections, crisp grounded shadows, chunky charcoal HUD boxes with electric cyan `#00C8FF`, acid lime `#D4FF00` and hot magenta `#FF1F8E` borders, spray-paint crowns and ticks. Palette lives in `NEON` in `js/render.js`; toy pad colours are `CHAR_NEON` (Hypno magenta, Brim lime, Hood cyan, Racc violet).
* **Layers (all in `js/render.js`):**
  * `buildBg(G, which)`: one offscreen canvas per table and scale (rebuilt on resize). Floor (`mainFloor` / `voidFloor`: `paintArt()` draws the painted playfield (see below), then a light darkening wash, the cyan ring around the painted eye at (280,652), the shooter-lane channel, and the Void's THE VOID lettering + golden-eye halos), static wet reflections (`reflect()` = additive glow streaks), neon trim, `apron()`, then soft shadows via `softShadow()` (the shape is drawn 5000 units off-canvas and only its blurred shadow lands back; works in Safari, no `ctx.filter`), chrome rails/gates/posts, sling plastics, ramp mouths, scoop, unlit inserts, toy pads (with silhouette cast shadows), bumper bases, and a light vignette last. If a toy image wasn't loaded yet, the canvas is marked `missing` and rebuilt once it is.
  * `buildFg(G)`: the acrylic ramps (tint, frosted edges, chrome side rails, screws, glints) + a faint glass streak, drawn after the playfield balls and before ramp-riding balls.
  * Per frame: cached sprites only (`sprite()` / `glow()` / `ring()`; cache cleared on resize): lit insert lenses + additive bloom, bumper floor-ring pulse + hit bloom + spinning sticker + gloss cap, flipper bat + shadow sprites (mirrored for the right bat so the highlight stays on top), toy glows/rings, ball contact shadow / reflection / gloss, golden-eye halos, flasher pools.
* **Reactive flashers:** `updateFx()` watches existing state only (bumper/sling flash rising, drop targets going down, a ball entering a ramp, `beastsAwake` count rising, Beast Party, Multiball, core-eye hits) and drives `R.fx.{cyan,lime,mag}`, decaying at 3.2/s. No game logic or scoring changes.
* **Eyeball:** `BP.drawEye` is untouched (the v1.4 test still compares it pixel-for-pixel with v1.3); the shadow, reflection and gloss are drawn around it in `frame()`.
* **The Void countdown:** number baseline y=646 (between the eyes at (200,620) and (360,620)), label at y=672 below them.
* **Painted playfields (2nd pass):** source art `assets/playfield-main-art.jpg` / `assets/playfield-void-art.jpg` (720x1280). `python3 tools/optimize-playfield-art.py` crops the part that shows on the table, scales it (main k=600/720 so the painted pupil lands on the VOID insert at table (280,650); void k=0.85 so the golden vortex lands behind the giant eye at (280,330)), softens it slightly and writes `assets/playfield-main.jpg` (~70 KB) and `assets/playfield-void.jpg` (~91 KB). `tools/build-assets-data.py` embeds them as `pfmain` / `pfvoid` JPEG data URIs. In `render.js`, `ART.main` / `ART.bonus` hold the table rect each image fills and the fallback base colour; `paintArt()` fills the base colour, draws the image and fades its bottom edge into the base. If an image isn't decoded yet the background is marked `missing` and rebuilt when it arrives. To re-align, edit the crop/scale in the optimize script and the rect in `ART`.
* **Removed in the 2nd pass:** `asphalt()`, `puddle()`, `streetPaint()`, `sprayDecals()`, `centerEye()`, the box junction / zebra / road text, and the Void's procedural ripples, spiral and rings (the painted art does that job now).
* **HUD (2nd pass, replaces the orange DMD look):** `game.js` `updateDMD()` still renders the hidden 128x32 DMD (tests read `G.dmd`) and also fills `G.hud` = `{kind:'play'|'msg'|'bonus'|'attract', ...}`. `drawHUD()` in `render.js` paints the HUD into `R.hudC` and redraws only when `JSON.stringify(G.hud)` changes. Pieces: `hudBack` (charcoal, magenta side panel behind the pause/sound buttons; its small BEAST PINBALL label is hidden when `R.hudBtnBottom` > 127, i.e. big phone buttons), `hbox` (score box with /// ticks + crown), `hpill` (slanted pills), `brushTag` (magenta brush stroke behind callouts), `htext` (italic 900, auto-fit, dark stroke + glow). Layout: box (14,10,502,82), bottom row y=100 h=36 with left (x14 w178), centre (x202 w126), right (x338 w178) pills. `hype()` adds "!" to big callouts (PARTY, MULTIBALL, JACKPOT, SKILL SHOT...), never to OVER / FAILED.
* **Perf check:** `node tests/v17-perf.mjs` (busy 3-ball scene, flashing bumpers). v1.6 baseline is kept in `tests/fixtures/render-v1.6.js` (+ `style-v1.6.css`, `index-v1.6.html`). Screens: `TAG=after node tests/v17-shots.mjs` -> `screenshots-v1/19-after-*.png`; 2nd pass `node tests/shots17b.mjs` -> `screenshots-v1/20-v17b-{main,void,mobile}.png` (`HUD=1` also writes HUD crops to /tmp).

## v1.8 features (how they work)
* **Sleepy Eye** (`game.js` `sleepyEye()` runs every physics step): `cradled(b, D)` = ball in play, speed < 60, a pressed + enabled flipper fully raised, and the ball sitting on top of it (closest point on the flipper axis < r + 12 + 5). `b.restT` counts the cradle time; from 8 s `b.droop` ramps 0..1 over 2.4 s. A new flipper press while `restT >= 8` (or within the 0.5 s grace after it rolled off) calls `wakeUp()`: `add(10000)`, `G.msg('WAKE UP!', '+10,000')`, sound `wakeup`, popup. Leaving the flipper (0.15 s grace before 8 s, 0.5 s after), drain, pause (`togglePause`) and tilt reset it via `resetSleep()`. `frameFx` eases the visual lid `b.lid` (snaps open on wake, eases open on reset); `BP.drawEye(..., { droop })` draws the lids only when droop > 0.
* **Neon Sputter**: the tilt-warning branch of `nudge()` calls `sputter()` (`G.sputterAt` / `G.sputterUntil = clock + 0.9`, sound `sputter`). `G.neonLevel()` returns 1 (steady), 0.5 or 0.12 from a deterministic stutter (first 1/26 s always dark, steady for the last 18 %). `render.js` puts it in `R.neon` each frame: `hbox` / `hpill` multiply their neon stroke + glow by it (it is part of the HUD cache key), lit inserts and flasher glows are dimmed by it, and `neonSputter()` blacks out the pre-rendered table-edge trim and apron neon on "off" frames (slightly over-bright on "on" frames). `sputterStop()` (+ `BP.audio.stop('sputter')`) runs on pause, full tilt, `startBall` and game over.
* **Next Rival**: `showEntry()` calls `showRival()`, which re-reads the board (`G.store.list(10)`) and uses `G.nextRival(score, list)`: the lowest score that is still above yours -> "GAP SHORT OF NAME"; nothing above -> "#1 NEW HIGH SCORE!" (or "TIED WITH NAME FOR #1"); score 0 -> no line. Shown in `#entry-rival` (CSS `.rival`, `.rival.top` in lime, single line with ellipsis).
* **Millionaire Wink**: `step()` calls `millionaireWink()` the first time `G.score >= 1,000,000` in a game (`G.winked`, reset by `resetGameState`). `G.winkAmount()` gives the lid curve over 0.85 s (ease shut 38 %, hold, ease open) and `G.winkLook()` blends the gaze toward the player in `frameFx` (visual `b.gx/gy` only). `drawEye(..., { wink })` draws one tilted lid + smile lash line.
* **Eyelids (v1.8.1)**: `eyeball.js` `drawLids(ctx, x, y, r, k, wink)` runs after the rim/glints, only when `opts.droop` or `opts.wink` > 0.002 (so the normal eye is untouched). Upper lid = circle(1.07 r)-clipped dome above a curved edge (`edgeU`, bulging down 0.3 r), radial gradient `LID` (#ff8fc8 -> #e0408a -> #7a1446), drop shadow, crease highlight, 0.2 r dark lash line + 4 lashes, dark dome outline; lower lid edge `edgeL`. Sleepy: edge reaches about the iris centre at k = 1; wink: rotated -0.26 rad, fully shut at k = 1. `BP.lidDraws` counts lid draws (test hook). `tests/shots181.mjs` -> `screenshots-v1/22-v181-*.png`.
* **Sounds**: `tools/sound/design.py` has `sputter` (warn, -21 LUFS), `wakeup` (stinger, -17) and `wink` (ui, -22); `python3 tools/sound/add_sounds.py sputter wakeup wink` masters and encodes only those and merges them into `js/sounds-data.js`. `BP.audio.stop(name)` fades out a playing sound.
* **Tests**: `node tests/v18-features.mjs` (all 4 features, mobile fit, 20 sim minutes of autoplay) -> `screenshots-v1/21-v18-*.png` and `test-report-v1.8.json`.

## v1.9 (how it works)
* **Characters:** `assets/characters/main-camo.png` is re-cut by `tools/cutout-main.py` from the original 1500 px render (local isnet model, hole fill, 3 px erode, edge colour decontamination), 302x720, embedded as WebP in assets-data.js as `camo`. The pixel crew (`pxbeanie`, `pxgorilla`, `pxhood`) are the lossless 32 px PNGs (about 1 KB each). `#board` has two hero images (`.hero-side` for wide screens, `.hero-in` in the panel header on phones). `drawPixelCrew()` in game.js draws the three canvases on the game-over screen.
* **Credits:** only "made by akidcalledbeast" appears next to the art. The "by Ogbe" credit stays on the title.
* **Big Eye:** `G.bigEyeKick(kind, force)` (game.js) is called from `G.msg` for the trigger words and from `millionaireWink()`. `drawBigEye()` (render.js) redraws the iris disc from the painting (`R.imgs.pfmain`) at an offset inside the lid shape over a sclera fill, then re-draws the VOID and EXTRA BALL unlit inserts. Offsets come from `R.bigEyeOffset(kind, tau, dur, sgn)`. 5 s cooldown (`BIG_EYE_GAP`).
* **Outlanes:** divider top is y=640 (was 726), see `lower()` in tables.js. Measure with `BALLS=1200 W=4 node tests/outlane.mjs` (uses `stats.drainL/R/C` and `outEnterL/R`). Before = 76.8% of drains through outlanes, after = 46.4%. Other things tried: a second one-way gate on the wall (left outlane nearly sealed, kickback rarely used) and a 668 divider plus gate (created a trap: 2,800 stuck nudges). Both rejected.

## v1.9.1 iPhone sound (how it works)
* Cause: iOS Safari plays Web Audio in the "ambient" session; the ring/silent switch mutes it (HTML audio is not muted). `iosPlayback()` in audio.js sets `navigator.audioSession.type = 'playback'`, else (older iOS) loops a silent `<audio>` (data URI WAV) started inside the first tap. Ogg Opus only decodes on iOS 18.4+, older iOS uses the MP3 set (the decode probe is time-boxed and falls back).
* Check without a phone: `SCEN=normal|opus-rejects|opus-hangs|offline-fails|audiosession node /workspace/pwtest/wk-audio.mjs` (Playwright WebKit, iPhone 13 UA; URL env var picks local or live; copy kept in tests/wk-audio.mjs). Playwright WebKit on Linux is not real iOS: it cannot reproduce the silent switch, so the fix is verified by the API calls and by simulating decoder failures.

## v1.10 (how it works)
* **Peekaboo Pause:** the pause panel has a 120 px `#peek` canvas (240 px backing) with the real eyeball renderer (`BP.drawEye`). While paused, game.js `peekTick` runs on rAF at about 30 fps (only while paused; it stops on resume/quit): the gaze follows `pointermove`/`pointerdown` (mouse or finger) for 2.4 s after the last move, then looks around by itself (new target every 1.1-2.7 s, now and then straight ahead). A slow 0.9 s blink every 2-5 s uses plain dark lids drawn in game.js, so the Sleepy Eye / Millionaire Wink lids (`BP.lidDraws`) are never touched. Cost about 0.1 ms per frame. Test hooks: `__pin.peek` (gaze, lid, frames, ms).
* **On-Beat Bumpers:** `BP.audio.beat()` gives the signed distance (seconds) to the nearest quarter-note of the live music (92 BPM table, 140 BPM Void), measured on the audio clock minus output latency (`SEQ.t0` is the time of step 0 and is shifted whenever the scheduler skips time, e.g. muted or tab throttled). With no live music (muted / not unlocked) `G.beat()` uses the same tempo on the game clock, so a silent game plays the same. A bumper hit within min(75 ms, 15% of a beat) of the beat, and at least 2.2 s after the last one, adds +1,500 (x2 in the Void; Beast 2X also applies through `add`), plays `onbeat` (layered MPC-style hit, three tunings A/E/D), pulses a cyan ring on that bumper and shows an "ON BEAT +1,500" popup; the HUD line only appears if the HUD is idle. Autoplay bot: about 14% of bumper hits and 1.5 a minute.
* **Sounds:** `tools/sound/design.py` has `onbeat` (stinger, -16 LUFS momentary max, 3 variants: tuned tom + sub, 4-layer clap, rim click, short room) and `shutter` (ui, -21 LUFS: two dry camera clicks + soft whirr). `python3 tools/sound/add_sounds.py onbeat shutter` masters and encodes just those (Opus + MP3, decoded true peak <= -1.0 dBTP, mastered to -1.5 dBTP) and merges them into `js/sounds-data.js`; every other sound is byte-identical. 68 sounds in total. Demo: `tests/onbeat-demo.mjs` -> `audio-demo/on-beat-demo.mp3` (+ `on-beat-demo-index.txt`).
* **Polaroid Party:** `beastParty()` sets `G.snapReq`, `G.camFlash` (white flash, 0.3 s, 0.3x with prefers-reduced-motion), `G.camBrk` (viewfinder corners, 0.6 s) and plays `shutter`. At the end of that frame `drawCamera()` (render.js) copies a 600x600 square of the canvas (the four toys + the big eye) into a 660x770 cream polaroid canvas (neon tape, "BEAST PARTY!" caption, the party score, "BEAST PINBALL BY OGBE", the three pixel crew sprites drawn crisp). The latest party of the game is kept in `G.polaroid` until the next game starts. The game-over panel shows it small (54-104 px, tilted) with a SAVE PHOTO button (hidden if there was no party). Save: iPhone/iPad = share sheet with a PNG `File` (it has Save Image), falling back to opening the PNG in a tab to touch-and-hold; elsewhere = download `beast-pinball-party.png`. The PNG blob is prepared before the tap so share/open stay inside the gesture.
* **Tests:** `node tests/v110-features.mjs` (all three, mobile fit, iOS save paths, 0 console errors), `node tests/v110-shots.mjs` (on-beat HUD), `node tests/onbeat-demo.mjs`. Screenshots `screenshots-v1/26-v110-*`.

## Publishing (text-only repo)
**Live game:** https://0gbe.github.io/beast-pinball/ served by the GitHub *user site* repo **0gbe/0gbe.github.io**
(GitHub Pages publishes user-site repos from `main` automatically; the user can't sign in on the web to enable
Pages on a project repo). The game lives in the folder `beast-pinball/` of that repo; the repo root has a small
`index.html` that redirects to `beast-pinball/` and a `.nojekyll`.

**Daily update procedure**
1. Edit the dev source in `/workspace/eyeball-pinball` (split js/*.js, css/, assets/), run the tests.
2. Rebuild `publish-copy/` with `python3 tools/build-publish.py` (does all of this): `python3 tools/build-assets-data.py`, concatenate js in this order: assets-data, physics,
   tables, eyeball, dmd, sounds-data, audio, scores, render, game → `js/beast-pinball.js`; inline css/style.css into index.html;
   keep `js/config.js` separate (Supabase keys). No og:image (binary PNGs can't be pushed).
3. Re-test publish-copy in headless Chromium from a `/beast-pinball/` sub-path (0 console errors, sprites load).
4. ONE `push_files` commit to **0gbe/0gbe.github.io**, branch `main`, every path prefixed `beast-pinball/`.
   The connector allows max 4 `$file:` arguments per call, so pass the 4 big files (index.html, js/beast-pinball.js,
   README.md, NOTES.md) as `$file:` and the small ones (config.js, CHANGELOG.md, backend/*, .nojekyll) as literal text.
   Updating existing files with push_files needs no SHAs.
5. Optional mirror: same files (no prefix) to **0gbe/beast-pinball** (source mirror; Pages is NOT enabled there).
6. Poll https://0gbe.github.io/beast-pinball/ until it serves the new version (Pages builds take ~1-2 min).

## Suggested ideas
* 2026-11-24: Soft "tick" (existing audio tick sound, currently unused) once per second during the last 5 seconds of The Void countdown, synced with the red flashing number. Status: approved by Ogbe 2026-11-25, built in v1.3.
* 2026-11-25: Eye Mood: the eyeball's iris changes color with your combo streak (calm, focused, bloodshot "frenzy" glow). Status: approved by Ogbe 2026-11-25, built in v1.4.
* 2026-11-25: Blink Save: once per ball, a perfectly timed double-flip makes the eyeball "blink" and phase through the drain once. Status: passed (not chosen by Ogbe, 2026-11-25).
* 2026-11-25: Beast Wake-Up: hitting each of the 4 small characters lights them up; light all 4 for a short "Beast Party" jackpot with a drum hit. Status: approved by Ogbe 2026-11-25, built in v1.4.
* 2026-11-25: Daily Challenge: one seeded goal per day (e.g. 3 ramps in 20s) with its own mini leaderboard. Status: approved by Ogbe 2026-11-25, built in v1.4.
* 2026-11-25: Ghost Replay: a faint ghost eyeball replays the top high score's last ball on the attract screen. Status: passed (not chosen by Ogbe, 2026-11-25).
* 2026-11-25: Stare-Down Hurry-Up: knocking down all 3 drop targets starts a 150K value counting down on the DMD; shoot the eye scoop before it runs out to collect what's left. Status: passed (not chosen by Ogbe, 2026-11-25).
* 2026-11-25: Dizzy Eye: a big spinner rip (e.g. 20+ spins) makes the eyeball's iris swirl dizzily for a few seconds, and the next shot scores a "Dizzy" bonus. Status: passed (not chosen by Ogbe, 2026-11-25).
* 2026-11-25: Heartbeat Drain: when the ball heads for the drain (the existing "scared" pupil moment), a soft heartbeat thump plays and the table edges pulse dim red. Status: approved by Ogbe 2026-11-25, built in v1.5.
* 2026-11-25: Share Your Score: a Share button on game over opens a ready-to-post X message with the score, today's challenge result and the game link. Status: approved by Ogbe 2026-11-25, built in v1.5.
* 2026-11-25: Secret Beanie Code: a hidden flipper code on the title screen (e.g. L L R R L R) gives the eyeball a tiny green beanie for that game, a nod to Ogbe's own BEAST. Status: passed (not chosen by Ogbe, 2026-11-25).
* 2026-11-26: Follow the Leader: one toy flashes at a time on the main table; hit it within a few seconds and the next one lights, with the value doubling along the chain (different from Beast Wake-Up, which takes any order). Status: passed (2026-11-26).
* 2026-11-26: Called Shot: while the eyeball rests on a held flipper, its iris stares at one lit shot; make that exact shot within 3 seconds for a "Called Shot" bonus. Status: passed (2026-11-26).
* 2026-11-26: Rising Tide: soft rain ripples and drip sounds grow on the wet street puddles as your score gets close to the next Void threshold, so you can feel the teleport coming. Status: passed (2026-11-26).
* 2026-11-26: Personal Best Pace: a small line on the DMD at the start of each ball shows how far ahead or behind you are versus your own best game at that same ball. Status: passed (2026-11-26).
* 2026-11-26: Raccoon Bandit: once a game at random, RACC "steals" the lit bonus value with a cheeky squeak; hit RACC within 10 seconds to win it back doubled. Status: passed (2026-11-26).
* 2026-11-27: Gold Bumper Fever: every 50 pop-bumper hits turns the 3 bumpers gold for 10 seconds, and each hit while gold scores 5x. Status: passed (not chosen by Ogbe, 2026-11-27).
* 2026-11-27: Sleepy Eye: if the eyeball rests on a held flipper for 8+ seconds its eyelids slowly droop, and the next flip snaps it awake with a small "WAKE UP!" bonus. Status: approved by Ogbe 2026-11-27, built in v1.8.
* 2026-11-27: Neon Sputter: on each tilt warning the table's neon trim flickers and buzzes like a failing street sign for a moment, then steadies. Status: approved by Ogbe 2026-11-27, built in v1.8.
* 2026-11-27: Next Rival: the game-over screen shows the score just above yours on the high-score board and how close you came (e.g. "12,400 short of JAY"). Status: approved by Ogbe 2026-11-27, built in v1.8.
* 2026-11-27: Millionaire Wink: the first time your score passes 1,000,000 in a game, the eyeball turns to the player and gives a slow one-eyelid wink. Status: approved by Ogbe 2026-11-27, built in v1.8.
* 2026-12-01: Loop Champ: back-to-back left orbit loops build a "LOOP 2X, 3X…" count on the HUD, and each loop in the chain scores more than the last until the ball leaves the orbit. Status: passed (not chosen by Ogbe, 2026-12-01).
* 2026-12-01: Peekaboo Pause: while the game is paused, the eyeball looks around and follows your mouse or finger, with an occasional slow blink. Status: approved by Ogbe 2026-12-01, built and released in v1.10.
* 2026-12-01: On-Beat Bumpers: a pop-bumper hit that lands right on the music's beat adds a punchy MPC-style drum hit and a small bonus. Status: approved by Ogbe 2026-12-01, built and released in v1.10.
* 2026-12-01: Challenge Streak: the title screen counts how many days in a row you've beaten Today's Challenge, and the streak is added to the Share on X text. Status: passed (not chosen by Ogbe, 2026-12-01).
* 2026-12-01: Polaroid Party: a Beast Party flashes like a camera, and a polaroid snapshot of that moment shows up on the game-over screen, ready to save. Status: approved by Ogbe 2026-12-01, built and released in v1.10.
* 2026-12-02: Secret Soft Plunge: a gentle plunge that just dribbles the ball over the top gate earns a hidden "Secret Skill Shot" worth more than the normal E-Y-E skill shot. Status: passed (not chosen by Ogbe, 2026-12-02).
* 2026-12-02: Eye Roll: on a full tilt, the eyeball slowly rolls its iris up and around in an exasperated eye-roll before the ball drains. Status: approved by Ogbe 2026-12-02, built and released in v1.11.
* 2026-12-02: Wet Trail: when the eyeball moves fast it leaves a short glistening wet streak on the painted street that fades out within a second. Status: passed (not chosen by Ogbe, 2026-12-02).
* 2026-12-02: Beat My Score Link: the Share on X link carries your score, so a friend who opens it sees a "BEAT OGBE'S 1,240,000"-style target line under the HUD for their game. Status: approved by Ogbe 2026-12-02, built and released in v1.11.
* 2026-12-02: Night Owl: if you play between midnight and 4 AM Puerto Rico time, a small moon glints in a street puddle and your first Beast Party pays a "Night Owl" bonus. Status: approved by Ogbe 2026-12-02, built and released in v1.11.
* 2026-12-03: Eye Chart: after a mission is finished, the 3 drop targets show tiny eye-chart letters that get smaller each time you clear the bank, and each clear in a row pays more. Status: skipped 12/3, focus moved to 3D.
* 2026-12-03: Kickback Tear: when the kickback saves the ball, the eyeball squeezes out one little tear that drips and splashes on the wet street. Status: skipped 12/3, focus moved to 3D.
* 2026-12-03: Bonus Count Roll: the end-of-ball bonus tally plays as an SPD-style tom roll, with the table inserts lighting up one by one in time with the count. Status: skipped 12/3, focus moved to 3D.
* 2026-12-03: Hall of Eyes: each name on the high-score board gets a tiny eyeball beside it, its iris tinted calm, focused or frenzy by the best combo mood reached in that game. Status: skipped 12/3, focus moved to 3D.
* 2026-12-03: Hiccups: a rare bumper frenzy (about 10 pop-bumper hits in 3 seconds) gives the eyeball the hiccups for a few seconds, a little visual hop with bubbly 'hic' sounds (no physics change). Status: skipped 12/3, focus moved to 3D.
* 2026-12-03: Ogbe skipped today's daily ideas and asked to focus everything on making the 3D table look and play better. On 2026-12-03 he approved all five top-5 3D upgrades. Stage 1 (look, upgrades 1-4), stage 2 (look polish, 3D-only feel, wizard mode, v21 tests, 60-minute 3D soak, official fps) and stage 3 (iPhone performance, closer to the concept art, wizard/skill3d sounds) were released together as v2.2 on 2026-12-04. Both tables are live at https://0gbe.github.io/beast-pinball/. Backups: backup-v2.0-preview/, backup-v2.1-stage2/.
* 2026-12-04: Graffiti Tag: each ramp you make sprays one neon letter of B-E-A-S-T on the street floor, and spelling the whole word pays a big "TAGGED" bonus. Status: approved by Ogbe 2026-12-04, built in v2.3 (PREVIEW, not pushed yet).
* 2026-12-04: Double Take: during Eye Storm multiball, when two eyeballs roll close to each other they turn and give each other a quick surprised double-take. Status: skipped 12/4.
* 2026-12-04: Skyline Equalizer: the windows of the neon skyline on the 3D backglass light up in time with the music and flare brighter on big hits and jackpots. Status: approved by Ogbe 2026-12-04, built in v2.3 (PREVIEW, not pushed yet).
* 2026-12-04: Trophy Shelf: first-time feats (first Wizard Mode, first Eye Storm, beating a friend's link) unlock tiny trophies on the title screen that you can brag about in your Share on X post. Status: skipped 12/4.
* 2026-12-04: Street Pigeon: once in a while a little pigeon lands on a table rail, and hitting the ball near it makes it flap away for a surprise bonus. Status: skipped 12/4.
* 2026-12-05: Lights Out: completing the E-Y-E lanes three times in one ball dims the table inserts for 20 seconds, and every shot made in the dark scores double. Status: skipped 12/5.
* 2026-12-05: Neon Catchlight: the eyeball's iris picks up a tiny coloured reflection of whatever neon flashes near it (a bumper, a sling, a toy pad), like a real eye catching light. Status: skipped 12/5.
* 2026-12-05: Milestone Melody: every 100,000 points plays one short note in the song's key, so your score climbs a little tune that resolves at each Void threshold. Status: suggested 2026-12-05.
* 2026-12-05: Pass & Play: a 2-player mode on one device where players take turns ball by ball, with both names and scores on the HUD and a winner callout at the end. Status: approved by Ogbe 2026-12-06, built in v2.4 (PREVIEW, not pushed yet).
* 2026-12-05: Coqui Chorus: once a game, after a hidden feat (5 left orbits in a row), a short coqui frog chorus ("co-qui!") joins the music for a few bars with a surprise bonus, a nod to Puerto Rico. Status: approved by Ogbe 2026-12-06, built in v2.4 (PREVIEW, not pushed yet).
* 2026-12-06: Mystery Scoop: every 5th shot into the eye scoop spins a mystery award on the DMD (like light kickback, +5 Void seconds, a Graffiti letter, or a big point grab). Status: skipped 12/6.
* 2026-12-06: Starstruck Pupil: on a super jackpot or the start of Wizard Mode, the eyeball's pupil briefly turns into a sparkly star before it goes back to normal. Status: suggested 2026-12-06.
* 2026-12-06: Plunger Riser: holding the plunger plays a rising synth riser and fills the shooter lane with light like a power meter, so a full pull feels charged. Status: skipped 12/6.
* 2026-12-06: Weekly Crown: the week's top scorer gets a spray-paint crown next to their name on the title screen (and the 3D backglass), and it resets every Monday. Status: approved by Ogbe 2026-12-06, built in v2.4 (PREVIEW, not pushed yet).
* 2026-12-06: Toy Bop: once in a while, during a quiet moment, the four little toys bob together to the music for one bar, then freeze like nothing happened. Status: approved by Ogbe 2026-12-06, built in v2.4 (PREVIEW, not pushed yet).

## v1.11 (how it works)
* Eye Roll: a full tilt (3rd warning, `nudge()`) stamps `G.tiltAt`. For ~1.5 s after it, `frameFx` overrides each eyeball's gaze with `eyeRollGaze(tau)`: starts 0.12 s after the tilt, then one slow turn (about 330 degrees, left - up - right - down) on a circle of radius 0.88, eased in and out, ~1.35 s long. Visual only: physics, drain, bonus and the next-ball flow are untouched. No eyelid. Drain after a tilt takes ~1.9 s median (p10 1.3 s), so the roll is usually finished or nearly finished when the ball goes; if it drains first, the roll just stops with the ball.
* Beat My Score Link: the Share on X / native share link is `https://0gbe.github.io/beast-pinball/?beat=<score>&by=<NAME>`. `parseBeat()` accepts only 1-8 digits (> 0) for `beat` and reduces `by` to A-Z0-9, max 8 characters; anything else is ignored and the game is normal. Text only ever reaches the canvas or `textContent`, never innerHTML. With a valid link: title-screen pill "BEAT OGBE'S 1,240,000"; in-game centre HUD pill "BEAT OGBE'S / 1,240,000" (2X BEAST and multiball take that pill while they run); the full line also queues after the ball-1 intro; passing it fires one "BEAT OGBE!" callout (message, popup, small sound `lit`, pill turns lime); at game over ONE pill replaces the Next Rival line: "502,400 SHORT OF OGBE'S 1,240,000", "YOU BEAT OGBE'S 500,000!" or "BEAT OGBE + #1 HIGH SCORE!". No link = Next Rival exactly as before. The name comes from the name box if typed, else the last saved name.
* Night Owl: `G.prHour()` uses `Intl.DateTimeFormat` with `timeZone: 'America/Puerto_Rico'` (never the device zone). 00:00-03:59 = night. Decided when a game starts (`G.nightOwl`). At night the main table shows a small moon glint (crescent, ripples, an occasional twinkle) in the lower-right blue street puddle (not in The Void), and the first Beast Party of that game pays +25,000 extra (`NIGHT OWL +25,000` popup + HUD line; x2 under Beast 2X like any award). Test hook: `__pin.setHour(h | Date | null)`. No new sound.
* Tests: `tests/v111-features.mjs` (+ `tests/v111-shots.mjs` for the eye-roll frames); v15 share-URL assertions updated for the `?beat=` link.

* 2026-12-02: 3D table, dynamic cameras, animations and timed events, after feedback from the developer of akidcalledbeast that the live game felt like an early prototype. Status: approved by Ogbe 2026-12-02, released in v2.2 on 2026-12-04.

## v2.0–v2.2 (how it works) — released as v2.2 on 2026-12-04
* Menu: **Old School Table** (`#btn-play-2d`) is the v1.11 2D path. **3D Table** (`#btn-play-3d`) lazy-loads `js/vendor/three.min.js` (or `js/three.min.js` in the published copy) and starts the WebGL table. Last choice is `localStorage.beastPinball.table` (`2d` or `3d`). `#btn-play` (hidden) starts the remembered table, or Old School if there isn't one; `?2d=1` still forces Old School for `#btn-play`. Keyboard: arrows move between the buttons, `O` or `2` starts Old School, `3` starts 3D, Enter/Space activates the focused button. If WebGL is missing, 3D falls back to Old School. If 3D stays clearly too slow on a phone after dropping to low quality, the game offers a switch and may auto-switch; **Keep 3D** sticks. Hook: `__pin.startTable('2d'|'3d')`.
* Rendering: `js/render3d.js` + vendored `js/vendor/three.min.js` (r160). three.js is not loaded until 3D Table is picked. The 2D canvas still draws the HUD, popups, TILT, the Void timer, the polaroid and the camera flash. The WebGL canvas sits behind it and shows the table. `js/physics.js` is unchanged and remains the source of truth.
* Quality: high (desktop default, shadows, devicePixelRatio cap 1.5), med (phones, no shadows), low (no AA). Auto-drops if fps stays under 48 / 36. 2D fallback if WebGL or three.js is missing. Test hook: `__pin.setQuality('high'|'med'|'low'|'2d'|'auto')`.
* Cameras: `__pin.startCam(name)` / `BP.R3.startCam`. Live-play cameras are forced to keep both flippers in the lower half of the view (`__pin.flippersVisible()`). `G.timeScale` slows physics only in the real rAF loop; `__pin.simulate` always runs at full speed.
* Events (once per game unless forced): Rain (~90 s in), Beast Stampede (after the first Beast Party + ~35 s), Eye Storm (~120 s, if not already in multiball). Ramp Combo fires when the left and right ramps are made within 4 s. Hook: `__pin.startEvent('rain'|'stampede'|'storm'|'rampcombo')`.
* Sounds: `stampede`, `storm`, `rain`, `rampcombo` — original synthesis through `tools/sound/design.py` + `add_sounds.py`, same master limiter (-1.2 dBFS). v1.10 On-Beat / Polaroid and v1.11 Eye Roll / beat link / Night Owl are unchanged.
* Tests: `tests/v20-features.mjs`, `tests/v20-shots.mjs`, `tests/v20-menu-shots.mjs`. Screenshots in `screenshots-v1/28-v20-*` and `screenshots-v1/29-v20-*`.


## v2.2 stage 3 progress (PREVIEW, not pushed) — started 2026-12-04 01:51 AST
* Goal: WebKit iPhone 13 3D med >= 60 fps (stage 2 = 52.9), closer to concept art, wizard/skill sounds, date-frozen old suites.
* Backup of stage 2 tree: backup-v2.1-stage2/ (js, tests, css, index.html, docs, publish-copy).
* 01:5x-02:2x AST: profiled (tests/perf/v22-profile.mjs). SwiftShader med is fragment-bound: 8 point lights + spot on MeshStandard dominate; draw calls ~130, tris ~11k are not the issue. WebKit-Linux fps is noisy (stage-2 recheck 59.8 / 62.5 vs the 52.9 reported).
* Done in js/render3d.js: QSET lean (med/low) = hemi+dir+amb+1 flasher; neon/neon2/neon3/neon4/eyeSpot/spot replaced by a baked additive neon-pool overlay (makeGlowOverlay); clearcoat only on high (glossMat); canvas antialias off (scene renders into RT), MSAA x4 on high RT; quarter-res bloom on med/low; inserts -> MeshBasic (brighter, blooms); toy pedestal glow rings (toy art/size unchanged); cabinet: Basic/Lambert big panels, chrome trim + lockdown bar, speaker grilles, neon backglass skyline. SwiftShader med 5.7 -> 11.2 fps.
* ~02:40 AST: two real bugs found and fixed in 3D: (1) three's setViewport already multiplies by pixel ratio, so the old pr-multiplied viewport/scissor zoomed+cropped the table on retina phones (pr 1.25 med) and misaligned bloom; WebGL canvas now covers only the table rect (R3.view), polaroid crop updated (render.js src3 branch only). (2) the scene renders into a render target where three skips tone mapping, so ACES/exposure/sRGB never ran; final post pass now does ACES+sRGB(+dither). Retuned exposure 1.05, lights, emissives, bloom threshold 0.62. Insert labels printed on 3D inserts. Env map got studio softboxes (chrome reads).
* WebKit-Linux is llvmpipe (CPU GL): fps is noisy and only a proxy; use tests/perf/v22-bench.mjs (uncapped render ms) + interleaved fps medians.

### v2.2 stage 3 — progress (Dec 4, cont.)
- Perf root cause #2: image-based reflections (scene.environment on every MeshStandard) were ~2.7 ms/frame on the WebKit proxy. Lean tiers (med/low) now keep the env map only on metal/chrome (metalness >= 0.5), transparent gloss parts and the eyeball (`applyEnvPolicy`); high is unchanged.
- Low draws straight to the canvas (three does ACES+sRGB on the default framebuffer); med bloom fused: bright+H-blur in one quarter-res pass, V-blur folded into the final mix (scene + 2 passes).
- Med pixel-ratio cap 1.25 -> 1.15, plus down-only dynamic resolution (R3.drsPr, 0.05 steps to the tier floor: high 1.2 / med 1.0 / low 0.9) when a 1.5 s window is < 58.5 fps. `R3.drsOff` disables it (bench).
- Look: solid sling plastics with printed neon arrows (pink/lime, flash on hit), chrome flipper bats with neon underglow edge (pink L / lime R).
- Sounds (3D only): `wizard`, `wizardEnd`, `skill3d` designed in tools/sound/design.py, encoded with add_sounds.py (all other sounds byte-identical). Old School still plays `skill`.
- WebKit iPhone13 DSF3 interleaved medians (3 runs): stage2 med 41.1 / low 53.0 / 2D 62.2 -> stage3 med 59.7 / low 62.1 / 2D 62.2 (before DRS threshold tweak).
- Date flake fixed: tests/fixtures/fixed-day.mjs freezes day 2026-12-02 (VOID WALKER) + hour 14:00 via window.__BP_FIXED_DAY/HOUR hooks in dayKey()/prHour() (only when called without an explicit date). v14 also failed at night (Night Owl +25k). v14 22/0, v110 36/0, v111 40/0.
- Dec 04 03:16 AST: fps final logged (fps-matrix-dsf3-final2 / dsf1-final / chromium-swiftshader-stage3); soaks + matrix launched (test-logs-v22/m-summary.txt).
- Dec 04 03:29 AST: soaks PASS — 3D 60 min: 18 games, stuck 0, oob 0, Void 38/38, 0 console errors; 2D 60 min: 12 games, stuck 0, oob 0, Void 39/39, 0 errors. v22-features ALL PASS. publish-copy rebuilt 2,276,782 B sha ad58a6f0. v21 med expectation updated (AO off on med).

### v2.2 stage 3 — wrap-up (Dec 4, ~3:50 AM AST)
- Matrix complete (test-logs-v22/MATRIX.txt). First pass: v21 failed on the old "med has AO" check (updated, rerun PASS 16/16); v16 failed on the 72-sound count (now 75, rerun PASS 10/10); v110 hit a mid-run TimeoutError waiting for #entry after all date-sensitive checks had already passed (rerun PASS 36/36). wk-audio all 5 scenarios rerun (75 buffers). Everything else from the first pass stayed green, including both 60-min soaks and e2e.
- Screenshots screenshots-v1/33-v22-* match the current build (shot 00:17 AST-box 03:17, last render3d.js edit 00:00).
- publish-copy 2,276,782 B, sha256 ad58a6f03513d8a5. PREVIEW ONLY, nothing pushed.


## v2.2 release (2026-12-04 AST)
Released as v2.2 on 2026-12-04. Live: https://0gbe.github.io/beast-pinball/. Both tables. Changelog folded v2.0 and v2.1 previews into this release. Credits unchanged: "by Ogbe" is the game credit only; art "made by akidcalledbeast".

Live SHAs after publish (2026-12-04 morning AST): 0gbe/0gbe.github.io `d76687ef9c1811c8e0c17125434bb65e48872068` (game files in `fd3f2d8e26117811dff56852dd27fd723f358b76`, NOTES follow-up). Mirror 0gbe/beast-pinball `ae744c88ba81159e36c8e8ab09298e5ed6b45be0` (game files in `eb54be95e9f368e7795adcc3ac9c39fc783dfb34`, NOTES follow-up). Git blob SHAs and live Pages bytes all match publish-copy, including js/beast-pinball.js sha256 ad58a6f03513d8a5 (2,276,782 B) and js/three.min.js. Two commits per repo because push_files allows only four $file: arguments.

## v2.3 preview (stage 4, started Dec 4 21:58 AST) — NOT RELEASED, NOT PUSHED
Backup of live v2.2: `backup-v2.2-live/` (js, tests, css, index.html, tools, docs, publish-copy = live bytes, bundle sha ad58a6f0). Rollback = copy back.
Brief: (1) Graffiti Tag both tables (B-E-A-S-T per ramp made; TAGGED bonus; spray-hiss sound), (2) Skyline Equalizer on 3D backglass (cheap, no med-tier fps loss), (3) premium 3D flippers (bevelled bat, rubber ring w/ thickness, pivot bolt, gunmetal/satin/brushed finishes + 2-3 options in screenshots, neon underglow, flash on flip; physics unchanged). Shots: screenshots-v1/35-v23-*. Do NOT push until the user approves the screenshots.
- [Dec 4, ~22:05 AST] v2.3 progress: sounds `spray` (3 variants) + `tagged` added via tools/sound (sounds-data.js now 79 buffers (75 + 3 spray variants + tagged)), audio.js DEF wired, game.js Graffiti Tag logic done (G.tag per game, rampMade→tagLetter, TAGGED = 200k+50k/round cap 400k via add(), clears 3.4 s after payout, __pin.tag/tagRamp). NEXT: 2D overlay (render.js), 3D decal, flippers, skyline.
- [~22:10 AST] 2D overlay (R.paintTagLetter/drawTag) + 3D decal (makeTagDecal/updateTag, R3.tagKick) built; screenshots look good (scratch-v23/). tests/v23-shots.mjs started (ONLY=tag3d,tagged3d,tag2d,tagged2d,...). NEXT: flippers, skyline.
- [~22:15 AST] Flippers rebuilt (makeFlipper: rounded tapered bevelled bat + rubber ring w/ hole + chrome cap/hex bolt + underglow lip/halo + flip flash), finishes gunmetal(default)/brushed/black via R3.setFlipperFinish / ?flip=; camera 'flipper' close-up. NEXT: skyline equalizer (paintBackglass window layer + audio.levels), then tests/perf/matrix.
- [~22:20 AST] Skyline Equalizer built (render3d: eqWin recorded in paintBackglass, taller towers, makeEqLayer ShaderMaterial one draw call, updateEq, flare via R3.flash/score jumps/giFlash/tagKick; audio.levels() lazy AnalyserNode + beat-clock fallback). Screens good (scratch-v23). NEXT: v23-features test, update v16 sound count, fps vs v2.2, matrix, soaks, publish-copy, docs.
- [~22:30 AST] tests/v23-features.mjs ALL PASS; v16 sound test 79 ALL PASS. NEXT: fps vs v2.2 (backup served :8768), matrix, soaks, publish.


## v2.3 (how it works) — PREVIEW, not pushed
* **Graffiti Tag (both tables, main table only).** `G.tag = { n, rounds, at, doneAt, clearAt, spr }`, reset in `resetGameState()` so it is per GAME (it survives a drain/new ball, like the E-Y-E lanes and missions) and clears on a new game. `rampMade()` calls `tagLetter()`: one letter of B-E-A-S-T per ramp made (not while tilted), `spray` sound (3 variants), popup + particles. The 5th letter pays **TAGGED = 200,000 + 50,000 per earlier TAGGED this game, cap 400,000**, through `add()` (so 2X/3X apply), with a `TAGGED` callout, the `tagged` stinger, GI flash, and in 3D a jackpot flash + skyline flare. The word stays lit for 3.4 s, then clears (never blocks anything). Letter positions `G.tagLetters` are on the free street band at table y~750 between the eye and the multiplier row. Art is shared: `R.paintTagLetter()` (render.js) strokes neon marker letters with drips; 2D draws cached sprites in `drawTag()`, 3D uses five small decal planes with textures painted once (`makeTagDecal`/`updateTag`, only opacity/scale change per frame). Hooks: `__pin.tagRamp('L'|'R')`, `__pin.tag()`.
* **Skyline Equalizer (3D backglass).** `paintBackglass()` records every window slot (skipping those under the title text and DMD frame) and draws taller towers at the sides; `makeEqLayer()` turns the slots into ONE additive `ShaderMaterial` mesh (~450 quads, one draw call, no texture uploads). The vertex shader lights each window as an equalizer bar from 16 band levels (`uLev`) plus a flare (`uFlare`). Levels come from `BP.audio.levels()` (lazy `AnalyserNode`, fftSize 512, on the master bus, read every other frame); when muted / no audio / music not running it falls back to a beat-clock pseudo spectrum from `BP.audio.beat()`. Flare triggers: `R3.flash()` (jackpot, party...), score jumps of 20k+/50k+, GI flash, TAGGED. Decays in ~0.5 s.
* **Premium flippers (3D).** `makeFlipper()` is rebuilt: rounded tapered bat with a real bevel (ExtrudeGeometry, bevelSegments 4) with a baked satin sheen map, a dark rubber ring that is a real extruded outline-with-hole (visible thickness), chrome pivot cap + collar + hex bolt, neon underglow (thin lip + additive halo) in the side colour, and a flash on press (`userData.flash`). Three finishes: `gunmetal` (recommended default), `brushed`, `black`; switch with `BP.R3.setFlipperFinish(name)` or `?flip=brushed`. Camera `'flipper'` for close-ups. Physics (`len`, `rb`, `rt`, speeds, angles) is untouched.
* **Sounds.** `spray` (3 variants, ui -20 LUFS) and `tagged` (stinger) via tools/sound; the sound bank is now 79 buffers.
* Tests: `tests/v23-features.mjs`, `tests/v23-shots.mjs` (ONLY=tag3d,tagged3d,tag2d,tagged2d,play,flipper,eq), v16 sound counts = 79.
- [~22:50 AST] matrix started: test-logs-v23/run-matrix.sh (m-summary.txt). fps: bench shows v23 ~+0.5-1.0 ms vs v22 (noisy); fps matrix medians noisy (med 59.1-61.7 vs v22 57.3-61.9).
- [22:48 AST] Interrupted once; matrix still running in background (v23,v22,v21,v20,v19,bigeye,void-ticks,v14 all PASS so far; see test-logs-v23/m-summary.txt). Remaining after matrix: soaks both modes, final fps matrix (REP 5, box was noisy), shots to screenshots-v1/35-v23-*, publish-copy rebuild, report. DO NOT PUSH.
- [23:23 AST] Matrix DONE all PASS (v23 24, v22 10, v21 16, v20 26, v19 24, bigeye 8, void-ticks ok, v14 22, v15 18, v16 10, v17 ok, v18 39, v110 36, v111 40, tunnel ok, e2e 10). Next: wk-audio 5 scenarios, soaks, fps, shots, publish.
- [23:30 AST] wk-audio 5 scenarios OK (79 buffers), soaks 60-min 3D (16 games) + 2D (14 games) 0 stuck/oob/errors. Running final fps matrix (test-logs-v23/fps-final-dsf3.txt).
- [23:50 AST] Finished preview wrap-up. Did not push.
  Screenshots in screenshots-v1/35-v23-*: play-3d, tag-3d/2d, tagged-3d/2d, eq-idle/flare, flipper-gunmetal (recommended)/brushed/black/flash, flipper-compare.
  publish-copy rebuilt: js/beast-pinball.js 2,395,429 B, sha256 8669e7c33d33b61a… (v2.2 was 2,276,782 B, ad58a6f03513d8a5).
  FPS (WebKit iPhone 13, DSF3, 3-run median, 10s warm, vs v2.2 on :8768): med 61.6 vs 60.1; low 61.0 vs 62.1; 2D 60.4 vs 62.2. All vsync-capped ~62; med is at/above v2.2. Earlier uncapped bench was ~+0.5–1.0 ms/frame (still ~110+ headroom fps). A longer 5-run was abandoned mid-way because it overlapped shots/build and went noisy.
  Tests already done this preview: matrix all PASS, v23-features 24, v16 sounds 79, wk-audio 5 scenarios, 60-min soaks 3D (16 games) + 2D (14 games), 0 stuck/oob/errors.

## v2.4 preview (stage 5, started Dec 6 21:16 AST) — NOT RELEASED, NOT PUSHED
Backup of the v2.3 preview tree: backup-v2.3-preview/ (publish-copy bundle sha 8669e7c33d33b61a). Brief: (1) Milestone Melody (every 100k one note in song key, chord at each Void threshold, quiet, rate-limited, original synth), (2) Pass & Play 2P (menu 1P/2P both tables; alternate ball by ball; HUD/DMD both scores; 'Player 2 up' callout; winner callout; per-player state: missions, E-Y-E lanes, Tag letters, extra balls, Void, wizard; high scores + Beat My Score link sensible; daily challenge defined; never stuck), (3) Coqui Chorus (once per game after 5 left orbits in a row; FM/chirp 'co-qui' frogs join music a few bars; bonus + small callout). Rules: never stuck, Void 19 s, 'by Ogbe' credit only, art by akidcalledbeast, AKCB toys small/real, original synthesis, med fps >= v2.3. Ideas: mark the 3 approved/built; Lights Out, Neon Catchlight (12/5) and Mystery Scoop, Starstruck Pupil, Plunger Riser, Weekly Crown, Toy Bop (12/6) skipped. Report screenshots 36-v24-*: menu 1P/2P, 2P HUD in 3D and 2D, Player 2 up, winner, Coqui callout, Melody moment, bundle size+sha, fps vs v2.3, tests, soaks incl 2P.
- [Dec 6 21:18 AST] SCOPE CHANGE from parent: v2.4 preview ALSO builds (approved 12/6): (4) Starstruck Pupil (super jackpot or Wizard Mode start -> pupil briefly a sparkly star, both tables), (5) Weekly Crown (week's top score gets a spray-paint crown next to its name on the title screen and the 3D backglass; resets every Monday America/Puerto_Rico; local weekly best in localStorage; Pass & Play scores count), (6) Toy Bop (when the table is quiet, the 4 AKCB toys bob together to the music for one bar then freeze; small, real characters, no physics effect). SKIPPED: Mystery Scoop, Plunger Riser (12/6), Lights Out, Neon Catchlight (12/5). Extra screenshots 36-v24-*: star pupil 3D+2D, crown on title + backglass, Toy Bop mid-bop.
- [21:40 AST] v2.4 sounds added via tools/sound: mile(2 variants A4/A5), milechord, coqui(3), turn, star -> 87 buffers (was 79). NEXT: audio.js DEF + melody/chorus API, game.js players/melody/coqui/star/crown/bop, render HUD, menu UI.
- [AST] audio.js done (chorus/mileNote/DEF), scores.js weekly crown store done (BP.weekly). NEXT: game.js (players, melody, coqui, star, bop, crown), render.js HUD, render3d (DMD, star, plate, bop), index.html/css.
- [AST] game.js/render.js/render3d.js/eyeball.js/index/css v2.4 code written (untested). NEXT: smoke test, fix v16 counts, tests/v24-features.mjs, shots, matrix.
- [AST] v2.4 code written + tests/v24-features.mjs 80 PASS (menu, 2P, melody, coqui, star, crown, bop, sounds). NEXT: screenshots (tests/v24-shots.mjs -> 36-v24-*), visual QA, matrix, soaks (incl 2P), fps vs v2.3, publish-copy, NOTES/CHANGELOG/README.
- [AST] shots 36-v24-* taken (menu-1p/2p, hud-2p-3d/2d, p2up, winner, coqui, melody, star(+zoom), crown-title/backglass, bop(+zoom)); starting matrix test-logs-v24 (nohup).


## v2.4 (how it works) — PREVIEW, not pushed
- **Pass & Play** (game.js): `G.playerCount` (menu, localStorage `beastPinball.players`, `?players=2`), `G.cur`, `G.round`, `G.P[i]` snapshots of the per-player fields in `PF` (score, ballNum, extraBalls, lanes, inlanes, kickback, charsLit, multiballLit, jackpots, mission fields, nextBonusAt/bonusCount, tag, wizardReady, rampCount, partyCount, winked, owlPaid, targetHit, coq, mel). Live `G.*` always belongs to `G.cur`; `pSave/pLoad` swap. Flow in the end-of-ball step: extra ball -> same player; else `nextTurn()`; P2's last ball -> `gameOver()`. `G.ch = null` in 2P (daily is 1P only). Entries: `G.entries` (winner first), `G.entryIdx`, `G.entryScore`; `entSc()` feeds the rival line, share text and Beat My Score URL in 2P. HUD: `G.hud.pl = [cur, s1, s2]`, `G.hud.bt` ("P1 BALL 2"); 3D DMD line 2 "P1 B2  P2 880,250". Test hooks: `__pin.setPlayers(n)`, `pSave/pLoad/nextTurn`.
- **Milestone Melody**: `melodyTick()` in the step (before the Void teleport check) with `G.mel = {k, chordFor, at}` per player; `AU.mileNote(k)` (repitched `mile` buffer, `MELODY` semitone table), chord = `milechord` at `G.nextBonusAt`.
- **Coquí Chorus**: `coquiOrbit()` from the spinner's ORBIT hook (`shot()` resets the row on other shots), `coquiFeat()`, `AU.chorus(4)` -> `chorusStep` in `scheduleStep` (main theme only). `A.stats.coquiCalls` counts calls.
- **Starstruck Pupil**: `G.starAmount()` envelope from `G.starT0` (2.2 s); 2D `starPupil/starSparkles` in eyeball.js; 3D `makeStarPupil/starEye` in render3d.js (star on the iris + 5 sparks, eyeball slerps to face the camera).
- **Weekly Crown**: `BP.weekly` in scores.js (`weekStart`, `get`, `record`, `rename`; one localStorage record `beastPinball.weekly.v1`; test hooks `window.__BP_NOW`, `__BP_FIXED_DAY`); `R.sprayCrown` in render.js; title pill `#crown-pill`, board row `.crowned`, 3D plate `makeCrownPlate/updateCrownPlate`. Recorded at game over with a provisional name, renamed when the player saves their name.
- **Toy Bop**: `bopTick()` (quiet >= 4 s, gap >= 24 s), `startBop()` (aligned to the next beat, 4 beats), `G.bopLift()` read by `drawChar` (2D, +7 px) and `updateChars` (3D, +9 units).
- Tests: `tests/v24-features.mjs` (80+ checks), `tests/v24-shots.mjs` (36-v24-*), soak with `PLAYERS=2 TABLE=3d|2d MIN=60 node tests/soak.mjs`.
- [22:10 AST] interrupted during matrix; v110 beat-clock fail + v19 crown <img> fail (board counts imgs) + v23 eq flare flaky to fix; then re-run matrix, soaks, fps, publish-copy.
- [22:20 AST] matrix run1 (pre crown-span fix): only v19 crown <img> fails + flaky v23 eq flare/v110 beat+party; logs in test-logs-v24/run1. Crown icon now span. Running matrix run2 (final).

- [23:02 AST] matrix run2 DONE (test-logs-v24/m-summary.txt). v24 83/0, v22/v20/v19/v19-bigeye/void/v14/v15/v16/v18/v110/v111/tunnel/e2e pass. Failures under box load: v23 Skyline EQ flare 0.84 < 0.9 (hitch dt decays the peak during the 30 ms wait), v21 start3d timeout, v17 page.goto timeout. v110 beat-clock after-mute passed this run (failed run1: onGrid 0 from stale outputLatency). Stabilized rather than ignored: (1) eqBoost now writes uFlare immediately; flare decay dt capped at 50 ms so a hitch can't wipe the peak; v23 samples S.flare/uFlare right after flash('jackpot',1) then still checks decay at 1.5 s. (2) v110 after-mute grid uses a fresh latency; party flash takes the rAF peak over 80 ms and waits until camFlash is gone before the 'after' lum. NEXT: rerun v23/v110 (x3), v21, v17, wk-audio 5 SCEN; then fps vs v2.3, soaks, publish-copy. PREVIEW, no push.

- [23:18 AST] Stabilized suites rerun on a quiet box (test-logs-v24/rerun/): v23 24/0 three times (flare=1, uFlare=1, decayed=0). v110 36/0 three times after the party wait also covered camBrk (first party-fix left brk~0.2 because the shutter fades slower than the flash; now waits until both are gone; peak still rAF-sampled). Beat-clock after-mute onGrid=3, lat=0.032 all three. v21 16/0 (was start3d timeout under matrix load). v17 ok (desktop live 60 fps, iPhone 60.2; was page.goto timeout under load). NEXT: wk-audio 5 SCEN, fps vs v2.3, soaks, publish-copy. PREVIEW, no push.

- [23:19 AST] wk-audio 5 SCEN all rc=0, 87 buffers, peaks 0.65–0.70, 0 dropped/missing (test-logs-v24/wk-audio-5.log): normal=opus; opus-rejects and opus-hangs fall back to mp3; offline-fails still plays via AudioContext (opus); audiosession type=playback (no silent <audio>). NEXT: fps vs v2.3 (v2.3 on :8769), then soaks, publish-copy. PREVIEW, no push.

- [23:25 AST] FPS vs v2.3 (WebKit iPhone 13, DSF=3, WARM=10s, WIN=8s, 3-run median, interleaved; v2.3 served at :8769, log test-logs-v24/fps-dsf3.txt): v2.3 med 61.8 / low 61.6 / 2D 62.2; v2.4 med 59.5 / low 61.7 / 2D 62.1. Low and 2D are at vsync with v2.3. Med median is 2.3 fps under v2.3 (runs overlap: v24 58.2/59.5/61.4 vs v23 58.9/61.8/61.8; p95 20 vs 18 ms). Official bar was med >= v2.3; calling this out as an issue (no obvious per-frame hog found in the v2.4 hooks — crown plate / star / bop are idle during the fps window). NEXT: 60-min soaks (3D 1P, 2D 1P, 2P 3D), publish-copy. PREVIEW, no push.

- [23:27 AST] Soaks (fast-forward 60 sim min, wall ~26 s each, test-logs-v24/soak-*-60.log): 3D 1P 20 games, 2D 1P 9 games, 3D 2P 8 games (players=2). All three: stuck 0, oob 0, ejects 0, console errors 0, stuckSpots []. Void 40/39 (3D 1P, one still inside at cut-off), 38/38 (2D), 41/41 (2P). Melody/bop/stars all fired; Coquí Chorus did not appear in autoplay (5 left orbits in a row is rare; covered by v24-features). publish-copy rebuilt 2,613,492 B sha256 46fc6d69c8fc42d20ce58c6362a83b872144a5872f7aaa3093a0b2502b886d7e (v2.3 was 2,395,429 B / 8669e7c3…). Screenshots 36-v24-* not retaken (later fixes were test timing + eqBoost writing uFlare immediately / 50 ms decay cap; no visible still change). PREVIEW COMPLETE pending Ogbe's OK. DO NOT PUSH.


## v2.4 live (2026-12-07, Ogbe approved 01:19 AM ET / 02:19 AST)
- [02:20 AST] User approved: "Put v2.3 + v2.4 live with gunmetal flippers." Confirmed in publish-copy bundle: `R3.flipperFinish` defaults to gunmetal and `?flip=(gunmetal|brushed|black)` still overrides; `setFlipperFinish` applies the three finishes. JS bundle unchanged (2,613,492 B, sha256 46fc6d69c8fc42d20ce58c6362a83b872144a5872f7aaa3093a0b2502b886d7e) — no rebuild needed (only docs/README/CHANGELOG updated for the release). Keeping backup-v2.2-live and earlier backups intact; adding backup-v2.4-live/ of the publish tree. NEXT: backup, push_files to 0gbe/0gbe.github.io (beast-pinball/) and 0gbe/beast-pinball in two commits, wait for Pages, verify sha, live shots 37-live-v24-*, smoke both tables.

- [02:26 AST] LIVE. Gunmetal confirmed default; ?flip=brushed and setFlipperFinish(brushed|black) work on the live site. No JS rebuild (bundle still 2,613,492 B, sha256 46fc6d69c8fc42d20ce58c6362a83b872144a5872f7aaa3093a0b2502b886d7e). backup-v2.4-live/ holds the publish tree; earlier backups left intact.
  Commits (message: "Beast PinBall v2.4 (includes v2.3)"):
  - 0gbe/0gbe.github.io (live) game files `9cd4eb89267461a89dfa560d40c66b6ff09a92b4` (NOTES follow-up SHA added in this file's commit).
  - 0gbe/beast-pinball (mirror) game files `d5022e27a0497d9f6d384e48b0febbc263dde49e`.
  GitHub Pages was serving the new bundle by 02:23:57 AST. Live https://0gbe.github.io/beast-pinball/ js/beast-pinball.js, index.html, README.md, CHANGELOG.md, js/three.min.js, js/config.js, backend/*, .nojekyll are all byte-identical to publish-copy and to the mirror (raw GitHub main).
  Live smoke (tests/v24-live.mjs, test-logs-v24/live-v24.log): both tables, 3D med/low, iPhone 13 3D and Old School, ?2d=1, ?flip=brushed — 0 stuck, 0 oob, 0 console errors, Void 19 s, 87 buffers. One test FAIL was the credits check running after the title was dismissed (innerText no longer had those lines). Credits are correct on the live title ("by Ogbe") and the 3D backglass ("by Ogbe" / "art made by akidcalledbeast"); never "art made by Ogbe".
  Screenshots: screenshots-v1/37-live-v24-menu.png, 37-live-v24-oldschool.png, 37-live-v24-3d.png, 37-live-v24-3d-phone.png.
