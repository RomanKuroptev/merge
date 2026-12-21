**Plan: Glass tower rent toy**

Plain status first: I have no tools, and I know of no tap-scripting tool for this page. Nothing in this plan creates one. Until Roman provides a way to send real taps, the fall can only be checked through a test hook. The plan keeps the toy runnable, checks the fall again through that hook, and writes the question to Roman down so it can be sent.

**What it is**
A one-screen toy. Glass floors slide back and forth above a tower. Each tap drops the current floor onto the stack. Every floor that stays up adds rent. If a floor overhangs the one below too far, the tower falls. The aim is not to add features. It is to rerun the tower, check the fall again, and then either get a real tap tool from Roman or record that the fall stays test-hook only.

**How it should feel**
- The phone is held upright, and a tap anywhere drops the floor.
- Floors look like pale translucent slabs, with the rent counter at the top.
- A fall reads clearly: the floors tilt and slide off, then "Fell at floor N" appears with a tap-to-restart prompt.
- There is no scrolling and no zoom.

**Its numbers**
- **Play area:** 360 × 640 logical px, scaled to fit the screen.
- **Floors:** 40 px tall, base floor 200 px wide, at most 12 floors. 12 × 40 = 480 px, which leaves 160 px for the counter and the sliding floor.
- **Sliding speed:** 120 px/s. One sweep across the 160 px of free width takes about 1.3 s, which is enough time to tap.
- **Fall rule:** the tower falls if a floor overlaps the one below by less than 100 px (half of 200). An overlap of 100 px or more stands, and the floor is not trimmed.
- **Rent:** 10 coins per standing floor per 1 s tick. A full tower of 12 floors earns 120 per tick.
- **Fall animation:** 0.8 s, then the restart prompt.
- **Check page cases:** 3 scripted cases, totalling 9 drops.
  - Case 1: offsets 0, 0, 0. Stands with 3 floors.
  - Case 2: offsets 0, 99, 0. Stands with 3 floors, because 99 px of overhang leaves 101 px of overlap.
  - Case 3: offsets 0, 101, 0. Falls at floor 2, because 101 px of overhang leaves 99 px of overlap. The third drop is ignored after the fall.
  - Total: 3 + 3 + 3 = 9 drops.

**Its files**
- `src/index.html`: the page.
- `src/tower.js`: game logic, plus the test hook `window.__tower`.
  - `reset()` starts a fresh tower.
  - `drop(offsetPx)` places a floor at a set offset, bypassing timing.
  - `state()` returns the floor count, rent, and whether the tower has fallen.
- `src/style.css`: styling.
- `src/check.html` and `src/check.js`: load the tower, run the 3 cases through the hook, and print PASS or FAIL for each.
- `docs/ask-roman.md`: the request to Roman. It asks for a way to send real pointer taps to `src/index.html` at chosen times and screen positions, so a fall can be produced the way a person would produce it.
- `docs/fall-status.md`: the dated result of this run. It names the tool if Roman supplied one. Otherwise it says plainly: "No tap tool exists; the fall is verified by test hook only."

There is no network use, no storage and no cookies.

**Order to build it in**
1. **Static tower.** Build the page with the base floor and one sliding floor. Tapping drops the floor and stacks it. This runs in a browser.
2. **Fall and rent.** Add the overlap rule, the fall animation, the rent tick and restart. A person can now play the toy by hand on a phone.
3. **Test hook and check page.** Add `window.__tower` and `check.html`, then run the 3 cases. All 3 should pass. If any fails, fix `tower.js` before going further.
4. **Write to Roman.** Write `docs/ask-roman.md` and send it to Roman. That step is the builder's job.
5. **Record the result.** Write `docs/fall-status.md`.
   - If Roman provides a tap tool, rerun case 3 with real taps and record the result.
   - If he does not, state plainly that there is still no tap tool and that the fall stays test-hook only.
