# DNA ASCII Intro Retiming Design

## Goal

Retune the existing DNA/ASCII portrait intro from a rushed two-second sequence into a smooth, creative 3.5-second cinematic reveal. Preserve direct `file://` operation, reduced-motion behavior, the explicit `?motion=on` replay override, and the hard-finish safety contract.

## Motion Direction

Use a cinematic genetic scan rather than a uniform global slowdown. DNA characters should mutate at a restrained cadence while the portrait resolves with eased progress. The completed ASCII portrait receives a readable hold, then crossfades into the co-located photo as the crimson panels separate. The final hero enters behind that transition in a controlled stagger.

All primary motion remains limited to `transform` and `opacity`. No permanent animation, new dependency, canvas library, or layout-property animation is introduced.

## Timeline

| Time | Event |
| --- | --- |
| 0–180 ms | Solid crimson opening pause and scroll lock |
| 180–1450 ms | Seeded DNA characters resolve into the ASCII portrait using smoothstep progress |
| 400–1550 ms | Cyan scanline crosses the portrait with a softer glow trail |
| 1450–1750 ms | Completed ASCII portrait holds |
| 1750–2850 ms | ASCII/photo crossfade and crimson panel separation |
| 2400–3400 ms | Header, hero copy, portrait, actions, and metadata enter in short staggered groups |
| 3500 ms | Normal completion and scroll unlock |
| 3800 ms | Emergency hard finish if animation frames or transition events stall |

The inline no-script fail-safe must use the same 3800 ms emergency boundary.

## ASCII Behavior

- Keep the portrait resolution order seeded and stable.
- Apply smoothstep easing to linear elapsed progress so the resolve accelerates gently and settles without an abrupt stop.
- Mutate only unresolved `A/C/G/T` cells at a restrained 110 ms cadence.
- Keep output deterministic for the same portrait, elapsed time, and seed.
- Once a cell resolves to the luminance map, it remains resolved; mutation must not alter resolution order.

## CSS Motion

- Extend panel separation to 1100 ms with a symmetric cinematic easing curve.
- Run the ASCII/photo crossfade for the same 1100 ms interval, from 1750–2850 ms.
- Fade the intro labels over 550 ms as the portrait transition starts.
- Fade the revealed intro photo out over 550 ms from panel completion at 2850 ms to the final hero completion at 3400 ms.
- Start hero motion at 2400 ms: header `600 ms / 0 ms delay`, copy `700 / 80`, portrait `700 / 160`, actions `600 / 240`, and metadata `600 / 400`. Every group finishes by 3400 ms.
- Run the scanline for 1150 ms after a 400 ms delay and the progress line for 1450 ms after the 180 ms opening pause.
- Keep movement distances small: no more than the existing 0.75–1.25 rem offsets and 1.5–3.5% scale changes.
- Preserve the existing reduced-motion CSS branch unless `.motion-override` is explicitly present.

## Runtime and Resilience

- Add a named `heroStart` timing value instead of retaining the current magic `1600` threshold.
- Finish normally at 3500 ms and retain an idempotent 3800 ms hard-timeout cleanup.
- Missing portrait images must not delay completion or retain scroll lock.
- The classic deferred script, embedded ASCII JSON, frozen `PortfolioCore`, and direct-file behavior remain unchanged.

## Verification

- Update unit tests for every timing boundary, normal completion, and emergency completion.
- Test smoothstep progression and deterministic mutation: identical elapsed time produces identical output, while adjacent mutation steps can change unresolved DNA without changing locked pixels.
- Assert the inline fail-safe matches the 3800 ms hard finish.
- Verify reduced motion still skips the intro and `?motion=on` still enables it.
- Run the complete Node suite and JavaScript syntax check.
- Visually verify the replayed intro for pacing, panel continuity, text overlap, overflow, and console errors at desktop and mobile widths.
