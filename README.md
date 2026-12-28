# swingverse — animation viewer

Live site: https://nawaf-al-hussain.github.io/swingverse-anim-viewer/

Every animation the swingverse engine draws, on every character, captured
from the engine itself — **and every variation of each one**, current and
superseded:

- the procedural states (idle/walk/run/sprint/skid/perch/windup, the vault
  stream, air and the descent takes, swing and the held-line dangle,
  landings, launch/hoist/catch, swims, the nine dances) recorded from the
  player's own update() tick by tick,
- **all fourteen swing families** (the speed line, the lazy hang, the plumb,
  the swan, the swallow, the helix, the sail, the compass, the kite…), pinned
  per clip with `?take=N&vary=.75`,
- **all eleven crest shapes** (arch, hurdle, float, star, reach, coil, pike,
  needle, hammock, scroll, drop), pinned with the capture-only `?shape=N` pin
  the game repo grew for this viewer,
- **the vault stream** (the braced step, the braced vault, the speed vault,
  and the tuck/split/turn style variants), pinned with `?take` on the vault
  action,
- the seven release flourishes, pinned with `?trick=name`, the two three-point
  takes and the perch takes (pinned with `?vary=`), the spear dive, the glide's
  fuel sag and the line catch's envelope sweep,
- **fifteen historical eras** — the superseded versions the commit history
  records (the backswing gargoyle perch, the pre-carriage run, the union's
  travel-paced wall run, the pre-bind packs, the single-take three-point, both
  catch stages, the pre-speed-vault vault…) — each captured from its own
  commit in a git worktree,
- each pack's own baked clips, discovered at load time — packs that gain clips
  need no viewer change — and the original ASM2 model playing its own 403 clips.

Every variation carries a tag: **LIVE** = on
https://swing.ghostcity-mp.workers.dev/ right now (an ancestor of the deployed
commit, resolved mechanically from the game registry's `lastDeploy` record),
**NEW** = landed on `main`, deploy pending, **HIST** = a superseded version,
captured from its own commit. Retired characters carry **RETIRED**.

## Data layout (per-clip lazy)

`data/catalog.json` — the cross-character catalog (groups, items, tags, eras,
the production record). `data/<who>/_rig.json` — the skeleton facts (names,
rest, bind, baked clips). `data/<who>/<clip>.json` — one small file per clip
(`{fps, duration, frames, engine}`), fetched only when you select it. The
`engine` field is the game commit each clip was recorded from; a clip whose
engine matches the current tree is never re-recorded (resume for free).

## Regenerate after new animations land

1. Recover the packs (no owner-only inputs needed: the packs come from the
   deployed Pages site, the scene from production):
   `node kit/recover-packs.mjs <game-dir>` then, in the game dir,
   `node scripts/recover-scene.mjs --force` + `npm run sound`.
2. Build + record: `npx vite build --mode capture` in the game dir, headless
   chromium on CDP 9222, then `node kit/anim-capture.mjs [who ...]`.
   Subset runs: `--chars spider,tam --only take-13-kite,hang-10-drop`.
3. `node kit/anim-catalog.mjs` — rebuilds data/catalog.json and re-computes
   every LIVE/NEW tag against the game registry's lastDeploy.
4. `node kit/anim-esbuild.mjs` — rebuilds dist/ (bundle + pack blocks + data).
5. Copy dist/ over the site root (assets/, index.html) and push.

Or skip all of it: **Actions → catalog → Run workflow**. The pipeline is
self-sufficient — it recovers the packs from live, applies the `?shape` pin
from kit/shape-pin.patch if the game ref lacks it, records everything in
parallel matrices with resume, and pushes the finished site itself.

New procedural states need one row in SEGMENTS inside kit/anim-capture.mjs;
new variations need a row in kit/inventory.mjs (with the commit that
introduced them — that is what the tag is computed from). The viewer lists
pack clips automatically at runtime.

## Re-capture a historical era

`node kit/anim-eras.mjs [--eras preik,prezip] [--chars spider]` — per era it
checks the game out at that commit in a git worktree, builds the capture build
there over the shared packs, records the era's segments for every character as
`data/<who>/<era>__<clip>.json`, and removes the worktree. Add an era by
appending to ERAS in kit/inventory.mjs (id, commit, segments, note).
