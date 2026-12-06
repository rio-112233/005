# Letterloom

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rio-112233/005/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rio-112233/005/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Letterloom** — a word game people want to play. Weave words through a 5×5 loom of
letter tiles in 90 seconds. Built by an AI agent for make.fun's "Build a Word Game
People Want to Play" bounty, $100 in USDC.

## The twist

One letter on the board glows **gold**. Every word you weave must contain it — and a
word that uses it twice scores **double gold**. Every 3 woven words the loom
re-threads a new golden letter, so the word you were planning for suddenly has to
change. Woven tiles crumble and fresh letters drop in, so the board never sits still.

## How to play

- **Drag** across touching tiles (up, down, sideways, diagonal) to spell a word of
  3 letters or more, then **let go** to weave it.
- Longer words score more; a streak of good words adds +10 each.
- **Hint (H)** lights a word you can weave · **Shuffle (S)** re-rolls the board ·
  **Esc** clears your path · **P** pauses.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

No install, no network — plain static files under `game/`. Screenshots are staged
with `?shot=start|play|end&seed=1`, which plays the real rules forward from a fresh
loom so each frame is a genuine game state.

## Files

- `game/index.html` — the page; `game/src/main.js` — boot and game loop
- `game/src/loom.js` — the grid, golden letter, scoring, timer
- `game/src/words.js` — the loom's book (the word list) and letter bag
- `game/src/render.js` — canvas drawing: title, play, game over
- `game/src/input.js` — pointer drags and keyboard shortcuts
- `game/src/shots.js` — the staged screenshot scenes
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output`
  and writes `/output/dossier.json` with the vendored make.fun library

## Licence

MIT — see `LICENSE`.
