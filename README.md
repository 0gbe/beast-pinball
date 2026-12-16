# Beast PinBall

A browser pinball game by **Ogbe**, starring the vinyl-toy crew and an eyeball for a ball. Art made by **akidcalledbeast**.

**Play:** https://0gbe.github.io/beast-pinball/  (published from the `beast-pinball/` folder of 0gbe/0gbe.github.io)

**v3.6** paints the table in the GTA 6 / Vice City palette: a sunset scene over the water with palms and a skyline, sunset-coloured lights and chrome, a night-coast Void, and Old School regraded to match.

**v3.5** remakes the table like a professional pinball machine: real hardware, a dense printed playfield, lots of lights, a light-show Void bonus table, and quieter sound.

**v3.4** is the AAA graphics upgrade. The 3D table gets real materials under a soft studio light: a glossy clear-coat playfield, brushed chrome rails and see-through 3D ramps. Lit inserts glow, and the corners and the field under the ramps are softly shaded. On computers a cinematic finish adds soft bloom, a light depth of field toward the far end, a filmic grade, a vignette, fine grain and smoothed edges. On computers the playfield is printed at 4K, and phones get a scaled-down version. The BEAST toys gain depth and lighting but stay the real akidcalledbeast art. Phones get a lighter version, and slower devices lower the resolution first. Sound now works reliably on iPhone, even with the silent switch on and after calls or switching apps, and the mix is softer and gentler.

**v3.3** makes the screen calm and steady, and shows only the table. The 3D score bar shows just the score, the ball and the Void meter, and everything else appears as short callouts. The camera holds still except for The Void and Wizard Mode. The ball and flippers glide smoothly at up to 120 Hz, and nothing is compiled mid-game, so the first hit no longer stutters. One typeface runs through everything. No white or light background shows anywhere, the AKCB characters are bigger and clearer, and a HIGH SCORES button sits on the main menu. The table fills the whole screen edge to edge, in 3D and in Old School. Gameplay, audio, the online leaderboard and Void timing are unchanged.

**v3.2** makes the 3D table fill the screen on every iPhone (portrait, landscape and in-app browser heights), puts the landscape menu and High Scores in two columns, and sharpens the picture (native-resolution Old School, higher-resolution playfield art, a soft clear-coat gloss). The online leaderboard, X handles and Void timing are unchanged.

**v3.1** adds a global online leaderboard (LootLocker): All-Time, This Week and Today tabs for each table, with your X handle as your name, a global Weekly Crown, and an offline fallback with a retry queue. The client-side Game API key in `js/config.js` is public by design; no server key is used.

**v3.0** remakes the 3D table in the akidcalledbeast (AKCB) style. It has a light studio cabinet, matte vinyl toy parts and a gallery-poster backglass (`?style=v25` gives the v2.5 look and `?style=classic` the original neon). It adds the new BEAST, the camo-jacket vinyl figure, as a 5th figure in the menu and backglass lineups and as a small decorative standee by the right flipper. It fits the iPhone 16 Pro in-app browser, plays no music and has softer sound effects. All character art is made by akidcalledbeast.

**v2.5** (includes v2.3 and v2.4) has two tables on the title screen: **Old School Table** and **3D Table** (WebGL, lazy-loaded three.js), plus Pass & Play (1 or 2 players). The last table and player-count are remembered. `?2d=1` forces Old School. On the 3D table the flippers default to a satin gunmetal finish; `?flip=brushed` or `?flip=black` overrides it. The 3D table has a modern, restrained look (`?style=classic` brings back the original neon). Small extras: the eyeball glances at the lit skill-shot lane, the table glows gold after The Void, a Stats Locker card on the title screen, and a Hide and Seek game with the crew toys.

* Static site, no build step. All paths are relative (works from the `/beast-pinball/` sub-path).
* Character sprites and the original sound set (Opus + MP3) are embedded as data URIs inside `js/beast-pinball.js`, so most of the repo is text-only. `js/three.min.js` is the vendored three.js r160 used only after 3D Table is picked.
* Controls: `Z` / Left Shift = left flipper, `/` / Right Shift = right flipper, hold `Space` = plunger,
  `X` `.` `↑` = nudge, `P` pause, `M` sound. On phones: tap left/right half, hold bottom-right to plunge.
* High scores are saved per device until a Supabase project is connected; see `backend/README.md`
  and paste the project URL + publishable key into `js/config.js`.

## Files
```
index.html (page + styles)
js/beast-pinball.js  the whole game in one file, sections in this order:
  assets-data (sprites as data URIs), physics (960 Hz collisions), tables, eyeball,
  dmd (dot-matrix), sounds-data (the original sound set, base64 Opus + MP3), audio
  (Web Audio engine), scores (high score adapters), render, render3d, game
js/three.min.js      three.js r160, loaded only for 3D Table
js/config.js         leaderboard config (Supabase URL + publishable key)
backend/             Supabase SQL + setup guide;  NOTES.md design notes;  CHANGELOG.md
```

Local play: `python3 -m http.server` in this folder, then open http://localhost:8000/
