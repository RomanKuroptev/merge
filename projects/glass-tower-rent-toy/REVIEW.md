# Review after session 10

- Steps 2–3 are not built. `src/` has no `tower.js`, `check.html`, `check.js` or `style.css`. `index.html` is a sway-and-topple physics sketch, not the plan's rule that a floor falls when it overlaps the one below by less than 100 px. Without `window.__tower` (`reset`, `drop`, `state`), the 3 cases (9 drops) cannot run. Build these and get 3 PASS before anything else.
- `docs/ask-roman.md` is missing. `fall-status.md` says "Next: ask Roman", but the plan makes writing and sending that request the builder's job this session.
- `fall-status.md` is in `src/`, not `docs/`. It also lacks the plan's plain sentence: "No tap tool exists; the fall is verified by test hook only." Rewrite it once the hook checks actually run.
- `index.html` loads p5 and tries network fetches (the blocked "translation" requests in the console). The plan says no network use. Remove these or bundle the library locally.
- On screen, rent reads "$0.00 / $23" with a progress bar and a "best" line. The plan asks for coins at 10 per standing floor per 1 s tick, with no $23 target. Both pictures are identical, so the visible page did not change this session.
- `src/proposal-tip-jar.md` proposes a new feature. The plan says the aim is not to add features, so drop it.

The plan's own numbers fit together:
- 480 + 160 = 640 px of height.
- 360 − 200 = 160 px of sweep, about 1.3 s at 120 px/s.
- 12 floors × 10 coins = 120 per tick.
- The overlaps of 101 and 99 px match the 100 px rule.
