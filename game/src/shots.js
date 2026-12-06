// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh loom for a fixed number of steps, steered by a simple autopilot
// (weave the first golden word the finder offers, again and again), so the frame is
// what a short game really looks like and the same seed always gives the same frame.
import { ROUND_SECONDS } from './config.js';
import { EVENT_OVER, EVENT_WORD } from './loom.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const STEP = 1 / 60;
const START_SECONDS = 5;
const PLAY_SECONDS = 38;
const END_LIMIT_SECONDS = 600;

/**
 * Set `loom` to the named scene (start, play or end; any other name is start) and return
 * the screen to draw over it and the best score to show.
 */
export function stageShot(name, loom) {
  loom.reset();
  if (name !== 'play' && name !== 'end') {
    for (let i = 0; i < START_SECONDS / STEP; i += 1) loom.step(STEP);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  const limit = name === 'end' ? END_LIMIT_SECONDS : PLAY_SECONDS;
  const thinkEvery = 30; // weave at most one word every half second, like a player
  let sinceThink = 0;
  let elapsed = 0;
  for (let i = 0; i < limit / STEP; i += 1) {
    const event = loom.step(STEP);
    if (event & EVENT_OVER) break;
    elapsed += STEP;
    sinceThink += STEP;
    if (sinceThink >= 0.5) {
      sinceThink = 0;
      const path = loom.findWord();
      if (path) loom.submit(path);
    }
    if (name === 'play' && elapsed >= PLAY_SECONDS) break;
  }
  const over = loom.state.over;
  return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: loom.state.score };
}
