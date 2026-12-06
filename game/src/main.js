// Boot and the one loop: input is read every frame, the loom advances in fixed 1/60 s
// steps (several in a slow frame, none in a fast one), and the renderer paints what is
// there. The game moves between four screens: title, play, paused and game over.
//
// ?seed=N fixes the letter pattern. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createRandom } from './random.js';
import { createLoom, EVENT_BAD, EVENT_OVER, EVENT_WORD } from './loom.js';
import { ACTION_CLEAR, ACTION_HINT, ACTION_SHUFFLE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const loom = createLoom(createRandom(seed));
const renderer = createRenderer(canvas);
const input = createInput(canvas, renderer.toLogical, renderer.tileAt);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function currentWord() {
  return input.path.map((t) => loom.state.tiles[t.index].letter).join('');
}

function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const scene = stageShot(name, loom);
  let painted = 0;
  function paint() {
    renderer.draw(loom.state, scene.screen, [], '', scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  input.onsubmit = (path) => {
    if (screen !== SCREEN_PLAY) return;
    const event = loom.submit(path);
    if (event & (EVENT_WORD | EVENT_BAD)) announce(loom.state.message);
    if (loom.state.score > best) {
      best = loom.state.score;
      saveBest(best);
    }
  };
  input.onaction = (action) => {
    if (screen !== SCREEN_PLAY) return;
    if (action === ACTION_HINT) loom.hint();
    else if (action === ACTION_SHUFFLE) loom.shuffle();
    else if (action === ACTION_CLEAR) announce('Cleared. Drag a fresh path.');
  };

  canvas.addEventListener('pointerdown', () => {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
      loom.reset();
      screen = SCREEN_PLAY;
      announce('Weaving! Every word must carry the golden letter.');
    }
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'p' || event.key === 'P') {
      if (screen === SCREEN_PLAY) screen = SCREEN_PAUSED;
      else if (screen === SCREEN_PAUSED) screen = SCREEN_PLAY;
    }
  });

  function frame(now) {
    const delta = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    if (screen === SCREEN_PLAY) {
      accumulator += delta;
      while (accumulator >= STEP) {
        accumulator -= STEP;
        if (loom.step(STEP) & EVENT_OVER) {
          screen = SCREEN_OVER;
          if (loom.state.score > best) {
            best = loom.state.score;
            saveBest(best);
          }
          announce(`Time's up! Score ${loom.state.score}.`);
          break;
        }
      }
    }
    renderer.draw(loom.state, screen, input.path, currentWord(), best);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
