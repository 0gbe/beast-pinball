# Beast PinBall changelog

## v3.7 — 2026-12-18 (the Beast toys stand on the table)

### Release notes
- **The Beast characters are grounded (Ogbe, pt53u).** Before, each toy was a flat cut-out floating a little above a small dark puck, and on phones the overhead camera tipped the cut-outs sideways (the camo BEAST on the apron was turned almost on its side). Now every toy and the camo BEAST stand upright in a low-profile standee mount: a dark flanged base with a chrome bevel ring, a slot cradle with a front lip that holds the feet, and two small hex bolts. A crisp dark contact shadow sits under each base, with a soft shadow cast toward the player.
- **The mounts stay bolted down.** When the toys hop, bop or peek during a pause, only the figure moves; the mount and its shadow stay on the playfield.
- **Old School.** The toys there already stood on printed pads; the light halo behind them is softer near the feet, and a dark contact shadow plus a thin light edge now mark where the shoes meet the pad.
- **Unchanged:** the real AKCB toy sprites (not redrawn), the Vice City sunset look, full-screen phone layout, credits (game by Ogbe, art made by akidcalledbeast), the 19 s Void, sounds, High Scores and the leaderboard.

## v3.6 — 2026-12-16 (GTA 6 colours: a sunset over Vice Beach)

### Release notes
- **A new look in the GTA 6 / Vice City palette (Ogbe, pt52u).** The playfield is now a painted sunset scene: an indigo night sky that runs through dusky purple and magenta to coral, orange and gold at the horizon, soft cloud banks lit from below, an art-deco skyline, palm silhouettes on both walls, teal water with sun glitter, and the flipper area as dark wet asphalt with long coloured reflections. The eye is the setting sun.
- **Higher quality art.** Phones now paint the playfield at 2048x3413 (was 1440x2400), desktop stays at 4K, with mipmaps and anisotropic filtering. Crisper labels with a soft drop shadow, a chrome-to-sunset BEAST title, the bumper stage as a rooftop pool with water caustics.
- **Lights, chrome and grade to match.** Every lamp, insert and GI bulb takes the sunset palette (rose, coral, gold, aqua, violet; rich but never highlighter neon). A golden-hour key light with a magenta sky fill and a teal water bounce; chrome and the clear coat reflect a sunset studio. Desktop gets a filmic grade (indigo-teal shadows, warm gold highlights).
- **The Void is the same coast at night.** A violet sky with stars and a moon over the water, the skyline and palms in silhouette, the light show in rose, gold and aqua.
- **Old School gets the palette too.** The art is regraded into the sunset colours, with palm silhouettes, and the trims, pads, bumper rings and ramps use the same rose / orange / aqua / violet / gold.
- **Unchanged:** the real AKCB toys and camo BEAST sprite, credits (game by Ogbe, art made by akidcalledbeast), full-screen phone layout, High Scores, leaderboard, the 19 s Void, and the quiet sound. `?v35=1` shows the v3.5 look and `?pro=0` the v3.4 table.

## v3.5 — 2026-12-15 (a professional table, quieter sound, a lit-up Void)

### Release notes
- **The table is rebuilt like a real pinball machine (Ogbe, pt51u).** The 3D table now has standing steel guide walls and a tall outer wall with a bone trim, chrome posts with black rubber rings and star caps, real slingshots (a rubber band around three posts, under a printed plastic that shows the real BEAST toy art), pop bumpers with a skirt, a chrome ring and a printed cap that lights up when hit, printed drop-target faces, bone lane guides, a printed ramp decal, and a printed apron with the rules card and the credits (game by Ogbe, art made by akidcalledbeast).
- **A playfield that looks printed for a real game.** Dark shot lanes for the ramps, orbits and skill shot, a bumper dial, the eye set inside a lamp band, toy pads, inlane and outlane guide lines, rulers along the walls, orbit path dots, shot labels, the BEAST wordmark and the real camo BEAST art as a quiet print layer. Same calm AKCB palette, no neon.
- **Lots of lights.** A lit insert layout: chevrons that chase toward lit ramps and orbits, a ring of lamps around the pop bumpers that flashes toward the bumper you hit, a ring around the eye that fills up as you get closer to The Void, lamps for the drop targets, scoop, lanes and skill shot, plus about 70 GI bulbs along the walls and the arch. All lamps are one instanced draw.
- **The Void (bonus table) is a light show.** Two lamp rings chasing in opposite directions, spokes pulsing out of the core, a sparkle ring on every live golden eye, lamp columns and diagonal arrays running up, chevrons up the middle, a 19-lamp countdown of the seconds left, and a burst of light every time you collect an eye. Tasteful warm gold and bone, no neon.
- **Quieter sound (Ogbe, pt51u).** The master is 7 dB lower than v3.4, and the loudest cues are cut most (jackpot, The Void, tilt about 9 to 10 dB lower in total). Same sounds, same iPhone sound unlock.
- **Old School gets the same upgrade as far as 2D goes.** The same lamp layouts and light shows (the Void included), GI bulbs and warm light pools, rubber bands on the slings, and the credits on the apron.
- **Speed.** Phones (medium) use a lighter material on the new hardware and skip the floor light on the main table, so they hold the v3.4 frame rate. `?pro=0` shows the v3.4 table.

## v3.4 — 2026-12-14 (AAA graphics: real materials, real light, a cinematic finish)

### Release notes
- **Real materials.** Everything on the 3D table now uses physically based metal and roughness, lit by a soft photo-studio light that is generated in the game (no download). The playfield sits under a thick, glossy clear coat that catches the studio softbox. Guide rails, side rails and the lockdown bar are brushed chrome. Ramp plastics are slightly see-through.
- **Real light.** The ball keeps its soft contact shadow (plus a soft shadow map on computers), and lit inserts now glow into the field around them with a soft bloom. Soft shading is baked into the corners and under the ramps.
- **A cinematic finish.** The table gets a soft bloom on the brightest highlights only, and the far end of the table goes slightly soft (a light depth of field). Filmic tone mapping and the AKCB colour grade are kept, with a soft vignette and fine film grain. Edges are smoothed with 4x multisampling. There is no neon and no glow haze.
- **Sharper art with depth.** On computers the playfield print is painted at 4K (2456 x 4093). Phones get a scaled-down version. The ramps are now 3D: moulded plastic channels with walls, a ribbed surface and chrome rails, and the wire ramp is real chrome wire. The BEAST toys are still the real akidcalledbeast art, pixel for pixel, but now have depth. Each one is lit with a soft key light and a vinyl highlight, and has a thin vinyl edge behind it. The depth comes from a relief map made from the sprite itself, so nothing is redrawn. Faint wipe marks and hairline scuffs on the glass catch the light.
- **Sound that works on iPhone, and is easier on the ears (Ogbe, t49u).** Sound now starts on your first tap. It comes back on its own after a call, Siri, an alarm or the lock screen, after you switch apps, and when Safari restores the page from its back/forward cache. It plays even with the ring/silent switch on: the game uses Safari's 'playback' audio session where it exists, and a silent media clip on older iOS. The mix is softer. Overall level is about 38% lower (-4 dB of RMS in normal play) and the top end is a little smoother. A gentle compressor and a limiter keep anything from peaking: the worst stack of sounds tops out near -10 dBFS. The loudest moments are toned down: The Void, jackpots, drain, tilt and bumper bursts. No more than three copies of one sound can play at once (one jackpot at a time). The sounds themselves are the same original synthesized effects, with no music.
- **Tiers.** High (computers) gets everything. Medium (phones) gets a lighter version: the same materials, studio light, 3D ramps, baked shading, insert halos and toy depth (1 edge layer) and a 1440-pixel print, but no post-processing pass, so it holds the v3.3 frame rate. Low stays at the v3.3 look. If a device can't hold its frame rate, it lowers the resolution first (dynamic resolution) and then the tier. The full-screen fit, the audio, The Void's 19 seconds and every rule are unchanged.

### How it works
- `AAA` gate in `render3d.js` (AKCB look and `?aaa!=0`). The per-tier flags in `QSET` are `post`, `hdr`, `dof`, `grain`, `fxaa`, `charLayers`, `scuffs` and `pfW`. `?aaa=0` shows the v3.3 look. `?post=0`, `?dof=0`, `?toys=0` and `?pf4k=0` each switch one part off.
- Env: a procedural HDR studio (key softbox, side strips, a warm bounce card and a cool rim strip) put through PMREM.
- Materials: `aaaField` (clear coat), `chromeMat` (metalness 1 with a brushed-streak roughness map) and `plasticMat` (translucent, with a rib normal map).
- 3D ramps: `makeRampAAA`, a profile swept along the ramp curve.
- Glass scuffs: `makeScuffs`. Baked AO: `makeAoOverlay` (corners and ramp bands).
- Insert halos: `haloTex`. `HOT()` runs lit inserts above 1.0 in the HDR buffer so they bloom.
- Toys: `toyNormalTex` (a bevel from the sprite's own alpha plus relief from its shading, turned into a normal map) and `toyMat` (a colour-preserving lit shader, plus the edge layers).
- Post (high only): `renderCine`. The scene renders into a target (MSAA 4x and half-float on high). Then come a 2-level separable blur and one final pass for DoF, bloom (energy above the threshold only), ACES, the grade, vignette, grain and dither (a FXAA variant exists but no tier uses it).
- Audio (`js/audio.js`):
  - `MASTER` is now -5.2 dB (was -1 dB). The glue compressor is -24 dB at 2.5:1 with a knee of 12, the limiter is at -6 dB, and the air shelf is -3 dB at 6.5 kHz.
  - The `TAME` table sets a gain trim and a per-voice high shelf at 4.5 kHz for teleport/welcome (The Void), jackpot, drain, tilt, tiltwarn, bumper, multiball, wizard and sputter.
  - Overlaps are capped at 3 voices per sound (jackpot 1, bumper 3 with a 50 ms gap).
  - iOS lifecycle: `wake()` (resume, the suspend-then-resume kick for 'interrupted', rebuilding a closed context), gesture listeners (`touchend`, `pointerup`, `pointerdown`, `click`, `keydown`), `visibilitychange` / `pageshow` / `focus`, and a `statechange` watcher.
  - Tests: `tests/v34-ios-audio.mjs` (WebKit iPhone 13). Before/after levels are in NOTES.md.
- The warm-up now compiles the render-target program variants and the post programs, so there is still no first-hit stutter.
- `R3.cineInfo()` and `R3._printCanvas()` are test hooks.

## v3.3 — 2026-12-09 (calmer, steadier, smoother; table only on the whole screen; includes v3.2)

### Release notes
- **Full-screen table (Ogbe, t47u).** The 3D play camera frames the *playfield* edge to edge and never pulls back to fit the backbox or backglass: the far end sits just under the score bar and the apron on the bottom edge, with the outer rails reaching or bleeding a little past the sides. Measured on iPhone 16 Pro (402x874 and in-app 402x650-720) the playfield covers at least 95% of the width (median row) and over 99% of the height under the score bar; the far end narrows with perspective (narrowest rows about 89-96% on the shortest in-app views). In landscape it fills the height and is centred. Old School scales to fill the screen in portrait (no margins); landscape fills the height, centred.
- **Quiet HUD.** On the 3D table the score bar shows only the score, the ball number and the Void meter (with a thin bar filling toward the next Void). Missions, multiball, 2X BEAST and Wizard Mode, the Beat-My-Score target and the weekly crown now appear as short, clean callouts under the score bar when they matter, then fade out. The daily challenge line on the apron and the crown plate on the backglass appear only briefly. Old School keeps its own HUD.
- **Steady Cam.** During play the 3D table holds still: no idle sway, no shake, and no camera cuts or slow-motion for parties, multiball, storms, ramps, skill shots or drains. The Void and Wizard Mode keep their camera moves. `?steady=0` brings back the old camera.
- **120 Hz Glide.** Physics still runs in fixed 1/120 s steps, so the game plays exactly the same. Each frame now draws the ball and flippers blended between the last two physics steps, so motion is smooth at any refresh rate, up to 120 Hz on ProMotion iPhones like the 16 Pro. The game never caps the frame rate, and ball spin follows real frame time. `?glide=0` turns this off.
- **No first-hit stutter.** While the table loads and the ball rests in the shooter lane, both tables (the main table and The Void) are built and every shader, texture and effect is compiled and uploaded, including The Void's, storm and rain lighting. The first bumper hit, Beast Party, multiball or Void trip no longer hitches.
- **One typeface.** One refined sans (Helvetica Neue on iPhone and Mac, with the same stack everywhere else) and one scale of sizes and weights across the HUD, menus, High Scores, backglass, crown plate, insert labels and score display. No italics or heavy display faces in the AKCB look.
- **Table only, on the whole screen.** No white or light-grey studio space shows anywhere. The page, Safari's theme bar, the 3D background, the score bar and the menu backdrop are dark cabinet ink. A matte-ink cabinet body, a tall cabinet head and a front deck with a lockdown bar surround the table. The camera puts the rails edge to edge, prefers the table over the whole backbox, and sits the front of the cabinet on the bottom edge. Old School has no light margins either.
- **Characters you can see.** The real AKCB sprites (never redrawn) are about 2.2 times taller on the 3D table and drawn at their true shape (before, they were squeezed into a 2:3 card). They tilt toward the camera so the steep phone view no longer squashes them, and they show their true colours without lighting, tone-mapping or fog washing them out. Each one has a soft ink outline and a contact shadow so it stands out from the playfield. Their colliders are unchanged, so the ball path and gameplay are the same. On Old School they are 14% larger, with a soft light backing against the dark playfield.
- **HIGH SCORES on the main menu.** A clear HIGH SCORES button sits right under the title (sharing its row with HOW TO PLAY, so the menu is no taller than before), visible without scrolling on every iPhone 16 Pro view: Safari, the in-app browser and landscape. It opens the online leaderboard, and MENU returns to the main menu without starting a game.

### How it works
- Quiet HUD: `R.quietHud()` (3D + AKCB look), `quietPlay()` in `render.js`, `quietToasts()` in `game.js` (rising edges per game), `R.toast()` (`#bp-toast`), `R.chShowUntil` / `R.crownShowUntil`. `?quiet=0` restores the pills.
- Steady Cam: `STEADY` in `render3d.js` (`startCam` drops non-Void/Wizard cuts during play and counts them in `R3.steadySkipped`; no shake; the 2D overlay shake is zeroed with it).
- Glide: `G.glide` in `game.js` (snapshots before each `safeStep`, `alpha = acc / STEP`, applied around `R.frame` and restored in a `finally`).
- Warm-up: `R3.warmup()` / `R3.warm` (`renderer.compile` in the table, Void and storm/rain lighting, `initTexture`, and one real draw into a single pixel, so nothing flashes).
- Background: `cabinetSurround`, `cabinetHead`, `lockdownBar`, ink clear/fog, `FIT_MX` 0.004, bottom-aligned fit (`?fitc=1` centres it); `R3.bgProbe` is a test hook.
- Tests: `tests/v33-polish.mjs` (65 checks) and `tests/v251-fit.mjs`, now with a background-exposure check on every 3D viewport and the HIGH SCORES button on every menu viewport.

## v3.2 — 2026-12-09 (the table fits the screen + a sharper picture; includes v3.1)

### Release notes
- **The table fits the screen.** On tall iPhones the 3D table used to sit in the middle with empty space above and below, and in landscape it shrank to a stamp. Now the score display is pinned to the top and the 3D view fills everything below it. The camera is worked out for each screen shape: it picks the tilt that shows the most of the playfield, uses a longer lens so the far end stays wide, and shows the whole backglass when there is room for it. The whole table, flippers and apron included, is in view with no zoom or crop.
- **Landscape menus.** In landscape the menu and the High Scores screen split into two columns, so every button and the top scores are visible without scrolling.
- **Sharper.** Old School draws at the screen's native pixel ratio (up to 3x on Pro iPhones, stepping down on slow devices). The playfield art is painted at a higher resolution with better filtering at grazing angles, and the toy figures no longer shimmer. The backglass display is drawn at 2x.
- **Nicer materials.** The AKCB playfield gets a gentle clear-coat gloss that picks up the studio softbox, plus soft baked contact shading under the toys and rails. The palette is unchanged.
- Overlays drawn over the 3D table (Void countdown and ring, popups, sparks) follow the new camera, and the Party Photo crops the same area as before.

## v3.1 — 2026-12-08 (online leaderboard on LootLocker; includes v3.0)

### Release notes
- **Global high scores.** Everyone now shares one leaderboard. Each table (3D and Old School) has its own **ALL-TIME**, **THIS WEEK** and **TODAY** list, top 10, in tabs on the High Scores screen. The small 3D TABLE / OLD SCHOOL switch above the tabs shows the other table. Weekly resets Monday 00:00 UTC and daily resets 00:00 UTC; LootLocker does the resets.
- **X handles.** After a game you enter your X handle (with or without the @). It must be 1 to 15 letters, numbers or `_`; anything else shows a message and nothing is saved. It is stored without the @, shown as `@handle`, and links to `x.com/handle`. Your own row is marked **YOU**. The Pass & Play placeholders P1 and P2 stay on this device.
- **The Weekly Crown is global.** The crown on the menu is the #1 of this week's global board for the table. If LootLocker cannot be reached it falls back to this device's best of the week.
- **Never in the way.** Every network call times out in 4 seconds or less. The board always opens at once with this device's scores, then fills in the global list. If you are offline, or LootLocker is down, the game works exactly as before: the board says OFFLINE, and scores wait in a retry queue that is kept across reloads and uploads when you are back online. A score is only sent to a board when it beats your current entry there, so a lower score never replaces a better one.

### How it works
- `LootLockerScores` in `js/scores.js`, configured in `js/config.js` (`lootlocker`: API domain, game 109353, the client `dev_` Game API key, six boards `bp3d_*` / `bp2d_*`). Only the client key is used, and it is meant to ship in the browser; no server or admin key is in the game.
- A guest session (`player_identifier` kept in localStorage); the session token is cached and refreshed once on a 401 or on LootLocker's 403 "invalid session token". The player name is set with `PATCH game/player/name`. A score goes to the three boards of its table with `POST game/leaderboards/{key}/submit`, and the lists come from `GET .../list?count=10`.
- Local fallback is per table and per period (UTC day, Monday week). Automated browsers (`navigator.webdriver`) never contact the real boards unless the URL has `?ll=test`; `?ll=0` turns the online board off.
- Tests: `tests/ll-mock.mjs` (an intercepted LootLocker API), `tests/ll-adapter.mjs` (43 checks: success, timeout, 401 and 403 refresh, offline queue, 5xx retry, invalid names), `tests/ll-ui.mjs` (34 checks on a 402 x 720 iPhone, with the `43-lb-*` screenshots) and `tests/ll-soak.mjs` (3D soak with the network dead).

## v3.0 — 2026-12-08 (AKCB table remake + the new BEAST; includes v2.5.1)

### Release notes
- **A new look.** The 3D table is rebuilt in the akidcalledbeast style: a calm light-studio cabinet, matte vinyl toy parts, an ink and bone palette taken from the official renders, and a clean gallery-poster backglass. To get the older looks back, use `?style=v25` or `?style=classic`.
- **Meet the new BEAST.** The real AKCB BEAST vinyl figure (white head, wire glasses with amber AK/CB lenses, camo field jacket, olive shorts, white boots) joins the crew. He is the 5th figure in the menu lineup and on the backglass, and he stands on the table as a small standee just below the right inlane, beside the right flipper, on both the 3D and the Old School tables. He is decorative: he wobbles when the ball rolls past and hops with the others at a party, but he is not a target. The four hit toys and Beast Wake-Up work exactly as before, and he has no collider, so the ball can never get stuck on him. Art by akidcalledbeast.
- **Fits the iPhone (from v2.5.1).** The whole table fits the iPhone 16 Pro in-app browser (402 x 680 to 760).
- **Quieter (from v2.5.1).** There is no background music, and the sound effects are softer.

### The new BEAST, technically
- The cutout is from `akcb-study/new-char/camo-beast.jpg`, made with rembg `birefnet-general`, which was the best of isnet, u2net and birefnet. Edge colours are decontaminated against a reconstructed studio backdrop, so there is no grey halo. Only the semi-transparent edge pixels were touched; the art itself was not redrawn or recoloured. The script is `akcb-study/new-char/work/matte.py`.
- Files: `camo-beast-cutout-full.png` (504x1213), `camo-beast-shadow-full.png` (with a soft contact shadow), `camo-beast-game-{180,360,720}.png`, and `assets/chars/beast.png` (360 px tall, like the other four). In the game he gets the same contact shadow, pad and small scale as the other toys. The `beast` key in `js/assets-data.js` is the only new one; every other sprite is byte-identical.
- In the code he is `def.standees` in `js/tables.js`, kept separate from `def.chars`. `tests/v30-beast.mjs` checks him.

## v3.0 PREVIEW notes (the AKCB remake work)

Ogbe felt the 3D table still looked basic. v3.0 is a full visual redesign of the 3D table, built on v2.5.1 (iPhone fit, no music, softer sound effects; also unpushed). The goal is a modern, calm and sophisticated look that follows the A Kid Called Beast (AKCB) art, with no neon and no highlighter colours. The gameplay, physics, shot layout, the eyeball ball, the toys (the real characters, small, art unchanged), the 19-second Void and all sounds are unchanged.

### The study (`akcb-study/`)
- 56 official BEAST renders plus 14 images from akidcalledbeast.com are in `akcb-study/refs/`. The palette was found with weighted k-means in Lab, with the light studio backdrop separated from the characters (`palette.py`, `palette.json`).
- `ART-DIRECTION.md` holds the palette, the style traits, the do and avoid rules, and how each colour maps to the 3D materials and lights. `board.png` is the mood board.
- **Palette:** studio `#cacbd0`, mist `#dcdde1`, bone `#e6e3de`, putty `#c4bdba`, stone `#afa8a5`, ink `#1c1a1d`, graphite `#423f42`, cocoa `#47291f`, cinnamon `#7d5846`, camel `#a88e78` and olive `#4b5840`. The accents (brick `#99323d`, denim `#262f5d` and mustard `#ad903f`) are used only in small amounts.

### What changed
- **Scene and light.** The table sits in a light grey photo studio, with fog in the same grey. One soft warm-white key light, a cool-grey sky fill and a warm-grey bounce replace the coloured lights. The reflections come from a neutral softbox environment. Bloom and glow are gone: high keeps antialiasing and the film grade, and med renders directly.
- **Playfield.** A new flat-colour print on the cool grey of the BEAST photo backdrop:
  - an olive knit quarter circle (like the balaclavas) and a camel quarter circle up top;
  - a bone stage under the pop bumpers;
  - a cocoa knit ring around a bone disc holding the painted eye;
  - a denim quilted "puffer" field behind the flippers, with one brick tab;
  - a stone shooter lane, with lots of empty space.
- **Parts** are matte designer vinyl, like the toys:
  - Bumpers have a putty base, a body in cocoa, olive or ink, and a bone cap. A hit squashes them a little, with no glow.
  - Slings have an ink body and a bone plate with one small accent chevron.
  - Flippers are bone with ink rubber, and the neon underglow is gone.
  - Rails and trim are bone vinyl and posts are ink. The ramps are solid vinyl bands: a bone deck with an ink rail, and a graphite deck with a bone rail.
  - Drop targets are bone with a denim face. The inserts are flat printed discs and rounded label pills: dim when unlit, full accent colour when lit.
  - The toys stand on bone pedestals.
- **Cabinet.** Satin ink-black with tone-on-tone BEAST side panels and graphite speaker grilles. The flasher lamps and the skyline equalizer are gone.
- **Backglass.** A gallery poster: the ink BEAST wordmark, a graphite PINBALL, a brick rule and "by Ogbe" in cinnamon. The four real characters stand on soft shadows either side of the title. The credit strip reads "art made by akidcalledbeast". The DMD is ink glass with bone and mustard type.
- **The Void.** A dark studio: ink and graphite, with the Void art as a quiet ink-to-camel duotone and one dim spotlight. The countdown and ring are thin and calm.
- **HUD and menus.** A light frosted studio band with ink type, and line icons for pause and sound. Menus use light panels with ink buttons. The page around the table is studio grey, so there are no black bars on phones. Sparks and popups use the palette instead of additive neon. The teleport spiral is ink, bone and cocoa.
- **Old School** keeps its retro 2D table, and its HUD and buttons use the calm ink version of the UI.
- The older looks are still available: `?style=v25` shows the v2.5 look, `?style=classic` the v2.4 neon look, and `?akcb=0` turns the remake off.

### Checks
- Look tests: new `tests/v30-akcb.mjs`, 69 checks, all passing on dev and on publish-copy.
- iPhone fit: `tests/v251-fit.mjs`, 76 checks, all passing. One earlier run timed out while waiting for the table to start and passed on the rerun.
- Neon-era visual suites (v23 Skyline Equalizer, v18 Neon Sputter on the neon HUD border) now run on `?style=v25`, where the v2.5 look lives. Their checks are unchanged.
- The AKCB HUD keeps the tilt-warning sputter: its quiet panels dim on "off" frames, checked in both 3D and Old School.
- 3D soaks, 60 sim-min, on the final code: 1P and 2P both had 0 stuck, 0 ejects, 0 out-of-bounds and 0 errors. The Void was entered and left 39/39 times in each.
- Void timing: 1P 19.93–20.89 s (40 visits), 2P 19.95–20.90 s (39 visits).
- fps, WebKit iPhone 13 at dsf 3, interleaved medians of 3: med went from 57.6 (live v2.5) to 60.9, low from 59.9 to 60.1, and 2D from 61.9 to 62.1.

## v2.5.1 PREVIEW — 2026-12-08 (iPhone fit, no music, softer sound effects; shipped in v3.0)

Three fixes from Ogbe's report from his iPhone 16 Pro (402x874). He opens the game from a link in the Grok Bot app, so it runs in an in-app browser whose visible height is smaller than the phone screen (about 680-760 px). Shown to Ogbe as screenshots first.

### 3D table fits every iPhone
- **Cause.** The 3D camera used a fixed pose that did not frame the 600-wide table: the side walls and the shooter lane were off screen, so everything looked zoomed in and cropped.
- **Fit-to-table camera.** The camera is now solved from the table's own bounds and the canvas aspect ratio (field of view 46 degrees, a 3% side margin, flippers, apron and the top of the playfield always inside the frame). The solver is plain math, cached per aspect, and picks the tilt and distance itself; the ball-follow sway is smaller so the walls never leave the frame.
- **Real visible size.** Layout now uses `visualViewport` (when not pinch-zoomed), `env(safe-area-inset-*)` (notch, Dynamic Island, home bar), and `dvh` with a fallback, instead of `innerHeight` / `100vh`. It re-fits on resize, orientation change, visualViewport resize/scroll (Safari toolbar collapse), page show and tab return.
- **Menus and panels** keep their padding inside the safe insets and never taller than the visible height; the table note sits above the home bar.
- Checked at 19 phone viewports (iPhone SE, mini, 12/13/14, 14/15 Pro, Pro Max, 16 Pro in-app 680/720/760 and home-screen mode, landscape): `tests/v251-fit.mjs`, 76 checks. Screenshots: `screenshots-v1/40-v251-*`.

### No music, softer sound effects
- **Music removed.** The background music (live sequencer, its drum / bass / keys / pad / pluck kit and the ambience) is gone, along with the Void's own track. Only sound effects remain; the 🔊 button is now purely a sound-effects mute. The sound set drops from 87 to 71 sounds and the page shrinks by about 330 KB.
- **On-Beat Bumpers retired.** They needed an audible beat to aim at, so with no music they no longer exist (no bonus, no drum hit, no ON BEAT message). Toy Bop's little dance and the backglass equalizer keep a silent tempo.
- **Coqui Chorus** is now a short sound effect: six little frog calls answering each other (about 3 seconds, original synthesis), no beat under it. **Milestone Melody** stays: one soft bell note per 100,000 points.
- **Softer, better balanced.** Every sound was re-mastered: about 1.5 dB lower, gentle top-end roll-off (low-pass plus a -2 dB shelf above 4.5 kHz), eased attacks and a softer 2.5 ms onset, and the loudest moments (stingers, jackpots, Void) pulled down more so nothing pokes out. At runtime the master is 1 dB lower with a gentle air cut and a 3 ms voice fade-in. Net: sound effects are about 2.4 dB quieter on average (1 to 3.2 dB), the loudest moments about 3 dB, and the top end about 3.7 dB softer. iOS audio unlock is unchanged. Checks: `tests/v251-audio.mjs`.

## v2.5 — 2026-12-08 (modern 3D restyle + four new touches; live)

Released 2026-12-08 with Ogbe's go-ahead. It holds the modern 3D restyle from the 2026-12-07 preview (described below) plus four ideas Ogbe approved on 2026-12-08. All four follow the same quiet modern style, work with `?style=classic` too, and need no new sounds (they reuse the existing, already mastered wink sound). The Void still lasts 19 seconds.

### New in v2.5
- **Skill Shot Peek.** While the ball rests on the plunger at the start of a ball, the eyeball glances up at the lit E-Y-E skill-shot lane every few seconds and blinks, hinting where to aim. Old School: you see the ball itself look up the lane and blink. 3D: the waiting ball sits below the camera's view of the table, so the backglass display mirrors it with a small eyeball, E-Y-E with the lit letter in amber, and the line "PLUNGE FOR SKILL SHOT". The lit lane on the table blinks with the eye, and the 3D ball turns to face you and closes its lids for the blink. Everything lets go the moment you plunge.
- **Golden Afterglow.** Coming back from The Void, every insert on the table glows soft gold, and in 3D the key and fill lights warm slightly. Over about 4.5 seconds it all eases back to normal. It is a gentle tint, not a flash. Works on Old School and on both 3D styles.
- **Stats Locker.** A small card at the bottom of the title screen keeps your lifetime totals on this device: games, Void trips, Beast Parties, best combo and TAGGED. The numbers are saved in your browser (localStorage) and survive reloads, and bad saved data simply resets the card. It matches the modern menu (thin hairline card, amber heading, sans numbers) and the classic menu.
- **Hide and Seek.** Leave the title screen idle for about 7 seconds and the eyeball hides behind one of the four crew toys (the real AKCB characters, still small), peeking out over a head or past a shoulder now and then. Tap that toy and it gives a little wink, the eyeball winks back, and your next game starts with a **25,000-point head start**. In Pass & Play both players get it. You get one head start at a time, it doesn't stack, and it is used up by the next game.

### Checks
- New test `tests/v25b-features.mjs`: each feature on modern 3D, classic 3D and Old School, including iPhone-size menus, 2-player, the head start being used up, and no console errors.
- fps (WebKit, iPhone 13, 3 interleaved runs, medians), soaks (3D 1P and 2P) and the full test matrix were rerun for the release. The numbers are in NOTES.md.

## v2.5 PREVIEW — 2026-12-07 (shipped in v2.5 on 2026-12-08)

A modern restyle of the **3D table**, approved by Ogbe at 9:50 PM AST on 2026-12-07, together with the three upgrades from the 9:48 PM brief: Glass Inserts, Wet Eyeball Sheen and Film Grade. **Old School (2D) is unchanged** (pixel-identical to v2.4 in the frozen-day check). Every element can be compared on its own: `?style=classic` brings back the v2.4 3D look; `?pal=0 ?mat=0 ?light=0 ?print=0 ?hud=0 ?glass=0 ?sheen=0 ?grade=0` each turn off one element; `BP.R3.setLook(name, on)` switches one at runtime.

### 3D table only
- **Curated palette.** Three colours from the AKCB art: deep ink navy, warm amber (the lenses and the eye rim) and olive (the camo), with bone and steel as neutrals. A single pass at table build maps every neon colour onto the palette and cuts glow back so light is an accent: bumper caps, sling art, flipper underglow, cabinet lamps, the skyline windows, flasher colours, the Graffiti Tag letters.
- **Premium materials.** Brushed aluminium rails and trim (anisotropic brushed roughness on high), frosted acrylic ramps and covers, satin black cabinet panels and side art, matte rubber.
- **Soft architectural lighting.** One soft warm overhead key light and a neutral sky fill replace the coloured tube lights; a baked ambient-occlusion overlay (same cost as the old neon pool overlay) grounds the bumpers, toys and slings and darkens the edges.
- **Art-print playfield.** The main table reads like a large illustrated AKCB print: ink paper with fine grain, a big amber disc holding the painted eye from the original playfield art, an olive field and disc, a duotone print of the real AKCB figure, thin quiet lane lines and lots of negative space, with a small "ART MADE BY AKIDCALLEDBEAST" signature by the apron. Matte paper with a clear coat on high. The Void uses the original Void art as an ink/amber duotone. Existing akidcalledbeast art only; the toys on the table stay small and are the real characters.
- **Minimal modern HUD.** Clean sans-serif type, 1-pixel hairlines and frosted-glass panels for the 3D HUD, popups, the challenge chip and The Void countdown; the backbox DMD is bone and amber type on ink glass; the backglass is re-set in quiet type ("BEAST / PINBALL / by Ogbe", the art credit on its own strip). The title menu and the in-game overlays take the same look when the 3D table is picked; with Old School picked they stay as they were.
- **Glass Inserts.** Every insert is a domed piece of coloured glass: the label and a fresnel-ring base sit under the dome (parallax as the camera moves), the overhead softbox and a clear-coat highlight reflect in the glass, and a thin bezel seats it in the playfield. Unlit they look like dim coloured glass; lit, a lamp hotspot glows and blooms. One shared shader, no extra draw calls.
- **Wet Eyeball Sheen.** A wet clear coat on the eyeball (clearcoat on high, glossier standard material on med/low), a clear cornea over the iris, a soft highlight that stays toward the light while the eye rolls, and a soft contact shadow that moves with the ball (fades on ramps). The metal rails pick up a faint fresnel reflection of the palette (amber one side, steel the other): the env map does most of it on high, a cheap fake on med/low.
- **Film Grade.** In the final post pass, in the correct order: ACES tone map, then a gentle desaturation with warm highlights and cool shadows, then the sRGB encode, then a light vignette and fine animated grain. Low (no post pass) gets a static CSS vignette. `?grade=0` turns it off.
- **Fix: the 3D eyeball shows its iris.** The iris and pupil were small spheres buried inside the white of the ball, so the 3D eyeball never showed them. They are now thin caps on the surface that turn with the gaze, with a dark limbal ring; open lids no longer draw a thin ring around the ball.

The game must never get stuck. The Void still lasts 19 seconds on both tables. "by Ogbe" is the game credit; the art is "made by akidcalledbeast". No new sounds.

## v2.4 — 2026-12-07 (includes v2.3; gunmetal flippers are the 3D default)

Released 2026-12-07 after Ogbe approved going live ("Put v2.3 + v2.4 live with gunmetal flippers."). Built on 2026-12-06 from ideas Ogbe approved (Milestone Melody, Pass & Play, Coqui Chorus from 12/5; Starstruck Pupil, Weekly Crown, Toy Bop from 12/6). Includes the v2.3 features (Graffiti Tag, Skyline Equalizer, premium 3D flippers). Satin **gunmetal** is the default 3D flipper finish; `?flip=brushed` or `?flip=black` still overrides it, as does `BP.R3.setFlipperFinish(name)`. Previous live tree: `backup-v2.2-live/`. Preview/publish trees: `backup-v2.3-preview/`, `backup-v2.4-live/`.

### Both tables
- **Pass & Play (1P / 2P).** The title menu has a **1 Player / 2 Players** switch (remembered; the N key toggles it) that works with Old School and 3D. Players alternate ball by ball (P1 ball 1, P2 ball 1, P1 ball 2 ... P2 ball 3), a "PLAYER 2 UP" callout and a soft two-note chime play between balls, and both scores show on the HUD (a P1 / P2 strip over the live score on Old School, the DMD line and the HUD strip in 3D). Each player keeps their own score, E-Y-E lanes, kickback, toy lights, multiball and mission progress, Graffiti Tag letters, extra balls, The Void ladder, wizard readiness and one-shot bonuses. The game ends with a winner callout (P1 WINS / P2 WINS / TIE GAME) and a chord; the winner enters their name first, then the other player; each score goes on the high score list and the Share / Beat My Score link carries the score of the player being entered. The Daily Challenge is 1 player only (dimmed in 2P, off during a 2P game).
- **Milestone Melody.** Every 100,000 points one soft bell note (original FM synthesis, two registers) walks a 16-note A minor pentatonic tune in the song's key, and each time you reach the next Void threshold it resolves on a full A minor 9 chord. Quiet in the sfx bus, rate-limited (min 0.55 s; a big jump plays only the newest milestone), silent inside The Void.
- **Coquí Chorus.** Hidden feat: five left orbits in a row (another shot breaks the row; 12 s max between orbits). Once per game (per player) a little coquí frog chorus ("co-QUÍ!", original FM/chirp synthesis, three pitches) joins the music for four bars, scheduled on the live sequencer (a call and its answer, then a build, then a fade), and pays a surprise +150,000 with a small "CO-QUI!" callout and a nod to Puerto Rico.
- **Starstruck Pupil.** On a Super Jackpot (and, on the 3D table, the start of Wizard Mode) the eyeball's pupil pops into a golden five-point star with a few twinkles for about 2 seconds, then eases back. On the 3D table the eyeball turns to face the camera while it shines.
- **Weekly Crown.** The best score of the week on this device (Pass & Play scores count; no online board) gets a spray-paint crown next to its name on the title screen, on its high-score row, and on a small plate on the 3D backglass. The week runs Monday to Sunday in America/Puerto_Rico time and the crown resets every Monday 00:00 PR time.
- **Toy Bop.** After a quiet few seconds (no big scoring, no mission / multiball / event / wizard) the four little AKCB toys bob together on the beat for exactly one bar, then freeze. Visual only: small, the real characters, no physics change.

### Sounds (87 buffers, was 79)
New, all original synthesis: `mile` (2), `milechord`, `coqui` (3), `turn`, `star`. Mixed and mastered with the existing tools (quiet LUFS targets, true peak below -1 dBTP).

The game must never get stuck. The Void still lasts 19 seconds on both tables. "by Ogbe" is the game credit; the art is "made by akidcalledbeast".

Release verification (2026-12-06 preview, shipped 2026-12-07): bundle `publish-copy/js/beast-pinball.js` is 2,613,492 bytes, sha256 `46fc6d69c8fc42d20ce58c6362a83b872144a5872f7aaa3093a0b2502b886d7e`. WebKit iPhone 13 DSF3 3-run median fps vs the v2.3 preview: med 59.5 vs 61.8, low 61.7 vs 61.6, 2D 62.1 vs 62.2 (med is 2.3 fps under that preview bar; low/2D match). 60-min soaks in 3D 1P, 2D 1P and 3D Pass & Play: 0 stuck, 0 out-of-bounds, 0 console errors.

## v2.3 — included in the v2.4 release (2026-12-07)

Previewed 2026-12-04 on top of live v2.2 from three ideas Ogbe approved that day; shipped live as part of v2.4 on 2026-12-07.

### Both tables
- **Graffiti Tag.** Every ramp you make sprays one neon letter of **B-E-A-S-T** on the street floor (left of the eye, above the multiplier row). On the 3D table the letters are decals on the playfield; on Old School they are a matching overlay. Spelling the whole word pays **TAGGED**: 200,000, plus 50,000 for each earlier TAGGED in the same game (cap 400,000), multiplied by 2X/3X like any score, with a callout, flare, and a stinger. The word stays lit about 3 seconds and clears. Progress is saved per game (it survives a drain, like the E-Y-E lanes and missions) and resets on a new game. No letters while tilted. New original synthesized sounds: `spray` (3 variants) and `tagged`.

### 3D table only
- **Skyline Equalizer.** The neon skyline windows on the backglass light up like an equalizer in time with the music (a small analyser on the master bus; when sound is muted or locked it follows the beat clock instead) and flare on big hits, jackpots, parties and TAGGED. It is one extra draw call with no texture uploads. The towers are taller at the sides so the skyline is visible around the title; the title and DMD stay clear.
- **Premium flippers.** New modelled bats with a rounded tapered shape and a real bevel, a dark rubber ring with visible thickness, a chrome pivot cap with a hex bolt, a neon underglow in the side colour, and a flash when you flip. Finish: satin gunmetal (default). Brushed steel and piano black are available with `?flip=brushed` / `?flip=black`. Physics is unchanged.

The game must never get stuck. The Void still lasts 19 seconds on both tables. "by Ogbe" is the game credit; the art is "made by akidcalledbeast".

## v2.2 — 2026-12-04 (3D Table + Old School, both live)

Released today. This folds the unreleased v2.0 and v2.1 previews into one public release. Both tables are live on the title screen.

**Old School Table** is still the v1.11 2D game: the same physics, scoring, cameras, On-Beat Bumpers, Polaroid Party, Eye Roll, Beat My Score Link, Night Owl, Peekaboo Pause, and The Void at 19 seconds.

**Credits:** "by Ogbe" is the game credit only. Art remains "made by akidcalledbeast". The AKCB toys stay small and use the real character art.

### Both tables
- The title menu has two neon buttons, **Old School Table** and **3D Table**, that work with tap, click and keyboard (arrows / O / 3, then Enter or Space). The last choice is remembered in localStorage.
- three.js is loaded only after 3D Table is picked. If WebGL is missing, or 3D is clearly too slow on a phone, the game offers or switches to Old School instead of stuttering. `?2d=1` (or `__pin.setQuality('2d')`) forces the 2D table.

### 3D Table
Built from the akidcalledbeast developer's note that the earlier live game felt like an early prototype, and from Ogbe's OK to put 3D, camera moves, animations and events to work, then to polish the look, the feel and iPhone performance.

**Look.** A full cabinet with side art, speaker grilles, chrome side-rail caps, a lockdown bar and backbox trim, and a neon-skyline backglass that reads **BEAST PinBall**, **by Ogbe**, and **art made by akidcalledbeast**, plus a live DMD. The playfield is a real 3D table: the painted eye sits under a clear glass dome, inserts have printed labels and an additive glow, ramps are translucent decks with chrome rails, solid sling plastics carry printed neon arrows (pink left, lime right, flashing on hit), and the four AKCB toys stand on small glowing pedestals. Flippers are chrome bats with a neon underglow edge and lit rubber. Filmic ACES tone mapping and sRGB output run in the final pass (they were previously skipped because the scene renders into a render target). A neon studio environment map (softboxes and neon tubes) makes chrome and metal read. Quality tiers: **high** bloom, planar puddle reflections, AO, shadows, clearcoat and a cube-map reflection on the eyeball; **med** bloom and flashers, no shadows / planar / cube-ball / AO; **low** no bloom.

**Play (3D only).** Flipper power has a slow take-up for a live catch and peaks mid-stroke, with a deadened bounce when the ball settles on a raised flipper. The ball is slightly heavier, with decaying sidespin / Magnus drift. Ramp exits and a gentle orbit assist feed the flippers instead of the outlanes. Finish all four missions → Beast Mode, then **Wizard Mode — Eye of the Beast** (3X, 40 seconds). The plunge has a 3D skill-shot camera. Phone haptics where `navigator.vibrate` exists. Tighter 3D screen shake.

**Events (3D table presentation, same rules on both tables unless noted).** Beast Stampede, Eye Storm multiball, a timed Rain shower, and Ramp Combo, each with an on-table callout, a camera move, and an original synthesized sound. During a live ball the flippers stay on screen. 2D physics remains the source of truth.

**Sound (3D only).** New original synthesized sounds, mastered through the existing pipeline (Opus + MP3, limiter −1.2 dBFS): `wizard` (Eye of the Beast opening), `wizardEnd` (the eye closing) and `skill3d` (the 3D skill shot). Old School still plays `skill`. All other sounds are unchanged from v1.11 plus the v2.0 event set (75 sounds in total).

**Performance.** Two framing bugs are fixed: the 3D viewport was multiplied by the pixel ratio twice (on retina phones the table was zoomed and cropped, with the flippers cut off), and tone mapping never ran off-screen. Medium and low tiers ("lean") replace eight dynamic neon/spot lights with a baked additive neon-glow overlay, keep image-based reflections only on chrome, glass and the eyeball, run bloom at quarter resolution in two post passes, and drop clearcoat. Low draws straight to the canvas. Medium's pixel-ratio cap is 1.15, with down-only dynamic resolution in 0.05 steps to the tier floor (high 1.2 / med 1.0 / low 0.9) when a 1.5 s window drops under 58.5 fps, before any feature is dropped.

The game must never get stuck. The Void still lasts 19 seconds on both tables.

## v1.11 — 2026-12-02 (Eye Roll, Beat My Score Link, Night Owl)
Three of today's ideas, approved by Ogbe and released exactly as previewed. Physics, tables, scoring (apart from the Night Owl bonus), characters, Big Eye, the On-Beat Bumpers and Polaroid Party, the 19-second Void and the v1.6/v1.10 sound mix are unchanged. No art credit to Ogbe anywhere; the title still says "by Ogbe".
* Eye Roll: on a full tilt the eyeball rolls its iris one slow annoyed turn (no eyelid) before the ball drains. Visual only; the drain flow is unchanged.
* Beat My Score Link: Share on X now links to `?beat=<score>&by=<NAME>`. A friend sees "BEAT OGBE'S 1,240,000" on the title screen and in the HUD, gets a callout when they pass it, and the game-over pill shows how they did against it. The link is sanitised (1-8 digits, name A-Z0-9 up to 8 characters).
* Night Owl: 00:00-03:59 Puerto Rico time (Intl, America/Puerto_Rico), a small moon glints in a street puddle and the first Beast Party of the game pays +25,000 "NIGHT OWL".
* No new sounds (68 as in v1.10). Physics, tables, scoring (apart from the Night Owl bonus), characters, Big Eye, the On-Beat Bumpers and Polaroid Party are unchanged.

## v1.10 — 2026-12-01 (Peekaboo Pause, On-Beat Bumpers, Polaroid Party)
Three of today's ideas, approved by Ogbe and released exactly as previewed. Physics, tables, scoring rules (apart from the small on-beat bonus), the v1.9 characters / Big Eye / outlanes, the v1.9.1 iPhone sound fix, the 19-second Void and the v1.6 sound mix are unchanged. No art credit to Ogbe anywhere; the title still says "by Ogbe".
* Peekaboo Pause: the pause panel shows the eyeball. It follows your mouse or finger, looks around by itself when nothing moves, and blinks slowly every few seconds. It uses its own dark lids, never the Sleepy Eye / Millionaire Wink eyelid, and costs about 0.1 ms a frame (it only runs while paused).
* On-Beat Bumpers: a pop-bumper hit that lands on the music's beat (92 BPM on the table, 140 BPM in the Void) scores a small +1,500 bonus (x2 in the Void) with a new original MPC-style drum hit, a cyan ring on the bumper and an "ON BEAT" popup. At most once every 2.2 s, so it stays occasional (about 1 hit in 7 for the autoplay bot).
* Polaroid Party: a Beast Party fires a one-off camera flash with viewfinder corners and a shutter click and keeps a polaroid of that moment. The game-over screen shows it small next to a SAVE PHOTO button: downloads a PNG on desktop and Android, opens the iPhone share sheet (Save Image) on iOS, with an open-the-image fallback. No party that game = nothing extra on the screen.
* Sound: 2 new originals, `onbeat` (3 tunings) and `shutter`, designed, mastered and encoded like the v1.6 sounds (Opus + MP3, limiter -1.2 dBFS); 68 sounds in total, all others byte-identical.

## v1.9.1 — 2026-12-01 (iPhone sound fix)
Ogbe reported no sound on iPhone; the fix is approved and released. Only js/audio.js changed (sounds, mix and gameplay are identical).
* iOS plays Web Audio in the "ambient" audio session, so the side ring/silent switch mutes the whole game. The game now asks for the "playback" session (`navigator.audioSession.type`, iOS 16.4+) and, on older iOS, loops a silent HTML audio clip started on the first tap (the unmute-ios-audio trick).
* Decoding can no longer leave the game silent: every decode is time-boxed (Opus probe 4 s, each sound 15 s) and falls back to the MP3 set, and if the early offline decode produced no sounds the real audio context decodes again on the first tap.
* iOS still needs one tap (PLAY) to unlock audio, as before.

## v1.9 — 2026-12-01 (new characters, Big Eye moves, fewer outlane drains)
Approved by Ogbe as previewed (eye pace, divider height and credits unchanged). Requests: add the new characters (camo main character on the high-score list, 3 pixel characters on the game-over screen), make the big eye in the middle of the table move on big moments, and reduce outlane drains. Art credit on screen: "made by akidcalledbeast" (never Ogbe). The title still says "by Ogbe" (game credit only).
* Main character (white bear-headed AKCB figure in a camo jacket): re-cut from the original render (the first cut-out still had a big grey background halo). Shown with a soft cyan neon glow beside the HIGH SCORES list (full height on wide screens, in the board header on phones) with the line "made by akidcalledbeast"; the #1 row also gets a lime edge.
* Pixel crew (green beanie, gorilla in camo, hooded mask): three crisp pixel tiles at the top of the GAME OVER screen, drawn from the 32 px sources at an integer scale with imageSmoothingEnabled=false, neon frames matching their backgrounds, a cheap stepped idle bob (off with prefers-reduced-motion). Sizes: 88 px (desktop), 56 px, 40 px (short phones) so the screen still fits without scrolling on iPhone SE.
* Big Eye: the painted eye in the middle of the main table now sometimes darts, looks around or shakes. Triggers: JACKPOT / SUPER JACKPOT / BEAST MODE (shake), BEAST MULTIBALL / BEAST PARTY (look-around), MISSION COMPLETE / SUPER EYE / EXTRA BALL (dart), combos of 3X+ (dart, 5X+ shake), THE VOID (shake) and the Millionaire Wink (look-around). At most one move every 5 s, main table only. Idle = the untouched painting (no cost). The ball's eyelid logic is not touched.
* Outlanes: the divider between each inlane and outlane is now taller (top moved from y=726 up to y=640) with a rubber post on top. Balls flying across from the other flipper used to sail over the short divider into the outlane. The wall channel stays open (kickback and orbits work as before). Autoplay bot, 1,200 drained balls each: outlane drains 76.8% -> 46.4% of all drains (921 -> 557, -40%); 0 stuck nudges, 0 out-of-bounds.
* Not changed: gameplay rules, scoring, sounds, the painted playfields, the 4 small AKCB toys, the Void.
* Tests: `tests/v19-features.mjs` (characters, crisp pixels, fit on iPhone 13/SE/Pixel 5), `tests/v19-bigeye.mjs` (triggers, rate limit, seam check), `tests/outlane.mjs` (drain rate). Screenshots 23-v19-* and 24-v19-*.

## v1.8.1 — 2026-11-27 (readable eyelids)
Ogbe's note: the eyelid has to be obvious, and only during the Sleepy Eye / wink moments.
* New eyelid for Sleepy Eye and the Millionaire Wink: a hot-pink shaded upper lid dome lit from the top-left like the ball, a soft shadow under it, a light crease, a thick dark lash line with little lashes, a dark outline against the table, and a small lower lid that squeezes up. The old near-black lids blended into the dark table and scoop at real ball size; the new one reads from across the screen.
* Sleepy Eye: the heavy lid droops half-way across the iris (the drowsy eye now drifts to look down/ahead so the lid sits over it) and snaps open and disappears on WAKE UP!.
* Millionaire Wink: the tilted lid sweeps fully shut into a smile-curved seam with lashes and opens again over 0.85 s (was 0.8 s), then disappears.
* At every other moment no eyelid is drawn at all: the eyeball is pixel-identical to v1.7 (checked by the Eye Mood pixel test and new in-game eyelid-pixel tests).

## v1.8 — 2026-11-27 (Sleepy Eye, Neon Sputter, Next Rival, Millionaire Wink)
Four of today's ideas, approved by Ogbe. Physics, collision geometry, scoring rules, the v1.7 painted playfields, street-art HUD, the 4 small AKCB toys, the 19-second Void with its countdown ticks and the v1.6 sound mix are unchanged.
* Sleepy Eye: cradle the eyeball on a raised flipper for 8 seconds and its eyelids slowly droop (about 2.4 s to half-closed). The next flip (the other flipper, or re-flipping within half a second of letting it roll) snaps it wide awake with a "WAKE UP!" callout, a bright pluck and +10,000 (doubled like everything else in 2X modes and The Void). It resets with no bonus if the ball rolls away, drains, the game is paused or tilted. The normal awake eye is pixel-identical to before.
* Neon Sputter: each tilt warning makes the neon trim (HUD border and pills, the table's edge trim, the apron neon lines, the insert lights and flasher domes) stutter on and off like a failing street sign for 0.9 s, with a new original buzz-and-crackle sound tucked under the warning honk, then it steadies. It stops instantly on pause, full TILT, a new ball or game over.
* Next Rival: the game-over screen shows one small pill under your score with the score just above yours on the high-score board and how close you came (e.g. "12,400 SHORT OF BRIM"), "#1 NEW HIGH SCORE!" when you beat the top score, or "TIED WITH ... FOR #1". It fits with no overlap or scrolling on desktop, iPhone 13, iPhone SE and Pixel 5, and name entry and SHARE ON X work as before.
* Millionaire Wink: the first time your score passes 1,000,000 in a game, the eyeball turns to look at you and gives one slow, cheeky wink (0.8 s) with a soft sparkly "ting". Once per game; purely visual, so physics and Eye Mood are untouched.
* Sound: 3 new original sounds (sputter, wakeup, wink) designed in `tools/sound/design.py` and mastered like the rest (no clipping); every existing v1.6 sound is byte-identical. `tools/sound/add_sounds.py` adds sounds without re-encoding the others.

## v1.7 — 2026-11-27 (visual polish: painted playfields, street-art HUD)
Art direction: the bar set by @akidcalledbeast's game (rain-slicked streets, glossy reflections, crisp grounded shadows, bold street-art HUD). Layout, physics, collision geometry, scoring and the v1.6 sound are unchanged.
* Painted playfields: the main table is now a high-resolution painted rain-soaked street (neon puddles, lane lines, a painted metal-rimmed eye) and The Void is a painted obsidian-water vortex with bioluminescent cyan, magenta, violet and gold currents. Both are optimized JPEGs (`assets/playfield-main.jpg` 70 KB, `assets/playfield-void.jpg` 91 KB, from `tools/optimize-playfield-art.py`) embedded in `js/assets-data.js`, so the single-file publish copy needs no extra requests. The painted eye's pupil sits right under the VOID insert (EXTRA BALL on its lower lid) with a subtle cyan ring around it; the Void's golden vortex sits right behind the giant eyeball. They load before the first frame; until then (or if one ever failed) the table falls back to plain dark asphalt / obsidian and redraws once the image arrives.
* Cleaner zones: the procedural centre eye, box-junction grid, zebra crossing, dashed paint, road lettering, spray decals, puddles, grain and the Void's procedural ripples / spiral / rings are gone, so the painted art breathes. High contrast is kept for the active parts: subtle wet reflections only under the bumpers, slingshots, ramps and toy pads, and soft grounded drop shadows under ramps, rails, gates, bumpers, slingshots, posts, flippers, drop targets and the toys; a light depth vignette.
* New street-art HUD replaces the orange dot-matrix look: a charcoal score box with a thick neon border (cyan in play, violet in the Void and for callouts), a huge bold italic score with a dark outline and lime glow, slanted pill tags (BALL 1 in cyan, VOID 250K / missions / JACKPOTS in magenta, MULTIBALL! or 2X BEAST in the middle), lime /// motion ticks and a graffiti crown. Callouts (BEAST PARTY!, SKILL SHOT!, JACKPOT!, MULTIBALL...) appear on a tilted hot-magenta brush-stroke banner with the detail line in a wide pill. The Void shows THE VOID (magenta), 2X SCORE and a live pulsing countdown that flashes red in the last 5 seconds. Attract mode cycles BEAST PINBALL + BY OGBE, PRESS START, high scores, the eyeball, REACH 250,000 and Today's Challenge. On phones with big touch buttons the small side-panel label is hidden so nothing overlaps. (The 128x32 display still runs underneath, unseen, so nothing in the game logic changed.)
* Hardware kept from the first pass: pickup-style pop bumpers (magenta, lime, cyan) with chrome skirts, glossy caps and bloom; tinted acrylic ramps with chrome rails and screws; chrome rails and gates, rubber-ringed posts, street-art slingshots with under-glow, a deep neon-rimmed scoop; sculpted flipper bats; glowing toy pickup pads that pulse on Wake-Up / Beast Party; beveled glass inserts with neon bloom; reactive cyan / magenta / lime flashers; ball contact shadow + gloss (Eye Mood untouched); neon apron panels with the Today's Challenge pill; The Void's golden-eye halos, chrome core ring and the non-overlapping countdown.
* Menus: charcoal panels with cyan borders and cyan / lime ringed pause and sound buttons (same sizes and layout). "by Ogbe" / "BY OGBE" stay the game credit only.
* Faster than v1.6: cached sprites instead of per-frame gradients and blur filters. Busy 3-ball scene (`tests/v17-perf.mjs`, 3-run average, v1.6 -> v1.7): desktop render 30.0 -> 12.0 ms per frame on the main table and 18.8 -> 13.3 ms in The Void; iPhone 13 18.8 -> 7.5 ms / 10.6 -> 7.7 ms; live 30 -> 60 fps.

## v1.6 — 2026-11-26
* Totally original sound: every sound in the game was replaced by a new, cohesive set designed and rendered from scratch with our own synthesis code (`tools/sound/`). No samples, presets, sound libraries or third-party audio. The sound is wet and watery (bubbles, drips, plinks), with vinyl-toy knocks and squeaks and punchy MPC/SPD-style drums.
* 38 game sounds (61 files with variations) covering flippers, bumpers, slings, drops, spinner, lanes, ramps, scoop, toys, Beast Wake-Up, Beast Party drum, multiball, jackpots, the Void teleport, the Void ticks, the heartbeat, drain, ball save, launch, Today's Challenge, high score, tilt and the menu buttons. Plus a new music engine: a swung boom-bap groove for the main table and a half-time watery groove for the Void, sequenced live from the rendered kit, so it never loops exactly.
* Mixed and mastered: every sound is loudness-matched per category, cleaned with EQ, gently compressed and limited to -1.5 dBTP (each file is -1.0 dBTP or lower after encoding). In the game there are category buses, music ducking under big moments, a shared reverb, stereo placement by table position, small pitch/level changes on every hit, voice limits, and a master glue compressor, limiter and soft clipper, so a 4-ball multiball pile-up never clips. A rendered gameplay capture measures -16.3 LUFS integrated with a -2.5 dBFS peak.
* The spoken callouts (browser text-to-speech voices, which aren't ours) are retired. Stingers now carry those moments: combo, lit, mission, beast mode, ball saved, challenge complete, welcome to the Void.
* Sounds are embedded as base64 Opus with an MP3 fallback for Safari and older iOS (1.3 MB). They are decoded at page load, and iOS audio still unlocks on the first tap.

## v1.5 — 2026-11-25
* Heartbeat Drain: when the ball heads for the drain (the moment the eyeball's pupil shrinks in fear), a soft synthesized heartbeat plays and the table edges pulse a dim red. At most one beat every 0.9 s. It fades out quickly when the ball is saved, and stops when it drains, on pause and at game over. The plunger lane never triggers it.
* Share Your Score: a SHARE ON X button on the game-over screen opens a ready-to-post X message (x.com/intent/post) with your score, today's challenge name and whether you beat it, and the game link. Phones use the system share sheet when available and fall back to the X link. Works with mouse, touch and keyboard (Enter/Space on the button) and doesn't touch the name entry or the high score list.
## v1.4 — 2026-11-25
* Eye Mood: the eyeball's iris follows your combo streak. Calm (the classic look) normally, a focused electric-blue iris on a 2X combo, and a bloodshot red "frenzy" glow at 3X and up. It eases back to calm a couple of seconds after the combo ends.
* Beast Wake-Up: each of the 4 toys on the main table wakes up (glows, brightens and hops) when you hit it or the shot right next to it: Hypno = left orbit, Brim = right ramp, Hood = left inlane, Racc = right inlane. Wake all 4 for a BEAST PARTY: dot-matrix callout, synthesized drum hit, 75,000 (+25,000 for each further party in a game, up to 200,000). The toys go back to sleep after the party and at the start of every ball.
* Today's Challenge: one goal per day, picked from the date (Puerto Rico time) out of 10 (Ramp Rush, Void Walker, Wake the Beasts, Bumper Bash, Spin Doctor, Drop Zone, Toy Tapper, Combo Craze, Multiball Mania, Half a Million). Shown on the title screen and the dot-matrix attract loop, with a progress line on the apron while you play. Finishing it gives +100,000 and a callout. Games that finish it go on a "Today's Challenge" board (name, score, time to finish), saved on this device. A global Supabase board is optional and off by default.
## v1.3 — 2026-11-25
* The Void: a soft tick plays once per second during the last 5 seconds of the countdown (5, 4, 3, 2, 1).

## v1.2 — 2026-11-23
* Removed the art credits that named Ogbe as the artist (title screen, playfield apron, dot-matrix attract page, page description, README). The game credit "by Ogbe" stays.

## v1.1 — 2026-11-23
* The Void bonus round now lasts 19 seconds (was 60). Countdown, ring and DMD timer match; 6 s ball save on return kept.
* Title screen shows "Beast PinBall" with "by Ogbe" underneath; dot-matrix attract mode shows "BY OGBE".

## v1 — 2026-11-23
First playable version of **Beast PinBall**.
* Main table: 3 pop bumpers, 2 slingshots, E-Y-E top lanes with skill shot + lane change → bonus multiplier (up to 6X),
  left orbit + spinner, left plastic ramp and right wireform ramp (cross-feeding the inlanes), eye scoop,
  3-bank drop targets, 4 character standup toys, kickback, ball save, tilt with 2 warnings, combos, 4 missions,
  Beast Multiball (3 balls, jackpots, super jackpot), Beast Mode 2x, extra ball, end-of-ball bonus.
* Bonus table "The Void" at 250K / 1M / 2.5M / 5M / 8M …: 60 s (19 s from v1.1), golden eyes, giant watching eye bumper.
* Eyeball ball: rolling veins, gaze, spinning iris, dilation, blinking.
* 128x32 orange dot-matrix display with attract mode; Web Audio synth SFX + music; speech callouts.
* Keyboard + touch controls; portrait layout scales to any screen.
* High scores with name entry (local now; Supabase-ready global adapter).
* Tests: 60-min fast-forward soak, tunneling stress test, shot map, 6-min real-time e2e with screenshots.
