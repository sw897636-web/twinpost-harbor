# Twinpost Harbor — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sw897636-web/twinpost-harbor/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sw897636-web/twinpost-harbor/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two postcards of the same place arrive side by side at Twinpost Harbor — but
the copy was retouched on the way. Find every change before the post boat
leaves.

An entry for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## Play

Open `game/index.html` in a desktop browser (or serve the folder with
`node serve.ts` and visit http://localhost:8080). It plays fully offline:
no network requests, no libraries, no image or audio files — every scene is
painted in code and every chime is synthesized.

- **Six postcards**, easiest first: Harbor Dawn (7 changes), Lantern Market
  (8), Glasshouse Garden (9), Snowbell Village (10), Midnight Library (11),
  and Harbor Dusk (12).
- **Click or tap either picture** to circle a change; found changes are
  ringed on both postcards, with a big counter of how many remain.
- **Keyboard play**: arrow keys move the magnifier, Tab switches postcard,
  Enter marks, H asks the postmaster for a hint, R restarts, Esc returns to
  the menu. Number keys 1–6 pick a postcard on the title screen.
- **Time pressure**: each postcard has a countdown and a draining time bar;
  a wrong guess costs 5 seconds and breaks your streak. Hints cost 150
  points and cool down for 12 seconds.
- **Scoring**: 100 points per find plus streak bonuses, a time bonus on
  completion, and up to three stars per postcard (saved between visits).
  Run out of time and the missed changes glow gold so you can learn them.
- Works with mouse, touch, and keyboard, and scales to phone screens.

## Layout

- `game/index.html` + `game/style.css` — the page shell.
- `game/src/main.js` — game state, input, HUD, markers, overlays.
- `game/src/scenes.js` — the six levels, their difference lists and budgets.
- `game/src/paint-*.js` — one procedural scene painter per place; both
  postcards run the same painter, differing only at the listed changes.
- `game/src/paint-kit.js` — shared deterministic drawing helpers.
- `game/src/sound.js` — synthesized WebAudio chimes.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to
  `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
  vendored make.fun library in `vendor/makefun-game.ts`.
- `screenshots/` — real renders of the game; the first is the cover.

## License

MIT — see `LICENSE`.
