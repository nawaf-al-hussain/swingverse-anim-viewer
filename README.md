# swingverse — animation viewer

Live site: https://nawaf-al-hussain.github.io/swingverse-anim-viewer/

Every animation the swingverse engine draws, on every character, captured
from the engine itself: the procedural states (idle/walk/run/sprint/skid/
perch, air, swing, landings, swims, the six dances) recorded from the
player's own update() tick by tick, plus each pack's own baked clips
(discovered at load time — packs that gain clips need no viewer change).

## Regenerate after new animations land

1. Build + serve the capture build, then record:
   `node kit/anim-capture.mjs [who ...]`   (writes kit data into ../data)
2. `node kit/anim-catalog.mjs`
3. `node kit/anim-esbuild.mjs` (rebuilds dist/ from src/ + the pack blocks)
4. Push this repo again.

New procedural states need one row in SEGMENTS inside kit/anim-capture.mjs.
The viewer lists pack clips automatically at runtime.
