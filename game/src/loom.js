// The loom: the 5x5 grid, the golden letter, the timer, the score and the rules that
// turn a dragged path of tiles into a woven word.
import {
  DOUBLE_GOLD_BONUS,
  GOLDEN_EVERY,
  GRID,
  HINTS,
  ROUND_SECONDS,
  SHUFFLES,
  STREAK_BONUS,
  WORD_POINTS,
} from './config.js';
import { WORDS, drawLetter, drawWord, isPrefix, isWord } from './words.js';

export const EVENT_NONE = 0;
export const EVENT_WORD = 1;
export const EVENT_BAD = 2;
export const EVENT_OVER = 4;

const GOLDEN_POOL = 'ETAOINSHRDLU';
const DIRS = [
  [-1, -1], [0, -1], [1, -1],
  [-1, 0], [1, 0],
  [-1, 1], [0, 1], [1, 1],
];

function index(col, row) {
  return row * GRID.cols + col;
}

function neighbours(cell) {
  const out = [];
  for (const [dc, dr] of DIRS) {
    const c = cell.col + dc;
    const r = cell.row + dr;
    if (c >= 0 && c < GRID.cols && r >= 0 && r < GRID.rows) out.push(index(c, r));
  }
  return out;
}

export function createLoom(random) {
  const state = {
    tiles: [],
    golden: 'E',
    score: 0,
    streak: 0,
    bestStreak: 0,
    timeLeft: ROUND_SECONDS,
    words: [],
    found: new Set(),
    attempts: 0,
    valid: 0,
    bestWord: '',
    bestPoints: 0,
    hintsLeft: HINTS,
    shufflesLeft: SHUFFLES,
    hintPath: null,
    hintLeft: 0,
    message: 'Drag through letters to weave a word.',
    messageGood: true,
    over: false,
    seeded: 0,
  };

  function fillGrid() {
    // Seed the grid with one real word's letters so a word is always in reach,
    // then fill the rest from the weighted bag.
    const seed = drawWord(random).toUpperCase();
    const letters = seed.split('');
    while (letters.length < GRID.cols * GRID.rows) letters.push(drawLetter(random));
    for (let i = letters.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    state.tiles = letters.map((letter, i) => ({
      letter,
      col: i % GRID.cols,
      row: Math.floor(i / GRID.cols),
      gone: false,
    }));
    state.seeded += 1;
  }

  function pickGolden() {
    const present = [...new Set(state.tiles.filter((t) => !t.gone).map((t) => t.letter))];
    const pool = GOLDEN_POOL.split('').filter((letter) => present.includes(letter));
    const choice = pool.length > 0 ? pool : present;
    state.golden = choice[Math.floor(random() * choice.length)];
    // Make sure the golden letter appears at least twice on the board.
    let count = state.tiles.filter((t) => !t.gone && t.letter === state.golden).length;
    for (const tile of state.tiles) {
      if (count >= 2) break;
      if (!tile.gone && tile.letter !== state.golden && !GOLDEN_POOL.includes(tile.letter)) {
        tile.letter = state.golden;
        count += 1;
      }
    }
  }

  /** Depth-first search for any valid word on the board (used for hints and seeding). */
  function findWord() {
    const used = new Set();
    const path = [];
    function dfs(cell, text) {
      if (text.length >= 3 && isWord(text) && text.includes(state.golden.toLowerCase()) && !state.found.has(text)) {
        return [...path];
      }
      if (text.length >= 7) return null;
      for (const next of neighbours(cell)) {
        if (used.has(next)) continue;
        const tile = state.tiles[next];
        if (tile.gone) continue;
        const nextText = text + tile.letter.toLowerCase();
        if (!isWord(nextText) && !isPrefix(nextText)) continue;
        used.add(next);
        path.push(next);
        const found = dfs(state.tiles[next], nextText);
        if (found) return found;
        path.pop();
        used.delete(next);
      }
      return null;
    }
    for (let i = 0; i < state.tiles.length; i += 1) {
      const tile = state.tiles[i];
      if (tile.gone) continue;
      const text = tile.letter.toLowerCase();
      if (!isWord(text) && !isPrefix(text)) continue;
      used.add(i);
      path.push(i);
      const found = dfs(tile, text);
      if (found) return found;
      path.pop();
      used.delete(i);
    }
    return null;
  }

  /** Stamp a real word containing the golden letter along a random path, so the
   *  board always holds at least one weave. Used when a refill leaves it dry. */
  function stampWord() {
    const candidates = [...WORDS].filter(
      (w) => w.length >= 4 && w.length <= 6 && w.includes(state.golden.toLowerCase()),
    );
    if (candidates.length === 0) return;
    const word = candidates[Math.floor(random() * candidates.length)].toUpperCase();
    let col = Math.floor(random() * GRID.cols);
    let row = Math.floor(random() * GRID.rows);
    const path = [[col, row]];
    while (path.length < word.length) {
      const options = DIRS.map(([dc, dr]) => [col + dc, row + dr]).filter(
        ([c, r]) =>
          c >= 0 && c < GRID.cols && r >= 0 && r < GRID.rows &&
          !path.some(([pc, pr]) => pc === c && pr === r),
      );
      if (options.length === 0) return;
      [col, row] = options[Math.floor(random() * options.length)];
      path.push([col, row]);
    }
    path.forEach(([c, r], i) => {
      const tile = state.tiles[index(c, r)];
      tile.letter = word[i];
      tile.gone = false;
    });
  }

  function ensurePlayable() {
    for (let tries = 0; tries < 5 && !findWord(); tries += 1) stampWord();
  }

  function refill() {
    // Collapse each column: tiles above fall into the gaps, new letters drop in.
    for (let col = 0; col < GRID.cols; col += 1) {
      let write = GRID.rows - 1;
      for (let row = GRID.rows - 1; row >= 0; row -= 1) {
        const tile = state.tiles[index(col, row)];
        if (!tile.gone) {
          if (write !== row) {
            state.tiles[index(col, write)].letter = tile.letter;
            state.tiles[index(col, write)].gone = false;
          }
          write -= 1;
        }
      }
      for (let row = write; row >= 0; row -= 1) {
        state.tiles[index(col, row)].letter = drawLetter(random);
        state.tiles[index(col, row)].gone = false;
      }
    }
  }

  function reset() {
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.timeLeft = ROUND_SECONDS;
    state.words = [];
    state.found = new Set();
    state.attempts = 0;
    state.valid = 0;
    state.bestWord = '';
    state.bestPoints = 0;
    state.hintsLeft = HINTS;
    state.shufflesLeft = SHUFFLES;
    state.hintPath = null;
    state.hintLeft = 0;
    state.message = 'Drag through letters to weave a word.';
    state.messageGood = true;
    state.over = false;
    fillGrid();
    pickGolden();
    // Re-roll a board that holds no golden word at all, then stamp one in.
    for (let tries = 0; tries < 20 && !findWord(); tries += 1) fillGrid();
    pickGolden();
    ensurePlayable();
  }

  function scoreWord(word) {
    const base = WORD_POINTS[Math.min(word.length, 7)] ?? WORD_POINTS[7];
    const goldCount = [...word].filter((c) => c.toUpperCase() === state.golden).length;
    let points = base + STREAK_BONUS * Math.min(state.streak, 10);
    let note = '';
    if (goldCount >= 2) {
      points += DOUBLE_GOLD_BONUS;
      note = ' Double gold!';
    }
    return { points, note };
  }

  /** Submit a path of tile indexes. Returns an event flag. */
  function submit(path) {
    if (state.over || path.length === 0) return EVENT_NONE;
    const word = path.map((i) => state.tiles[i].letter.toLowerCase()).join('');
    state.attempts += 1;
    if (word.length < 3) {
      state.streak = 0;
      state.message = `"${word.toUpperCase()}" is too short — weave 3 letters or more.`;
      state.messageGood = false;
      return EVENT_BAD;
    }
    if (!word.includes(state.golden.toLowerCase())) {
      state.streak = 0;
      state.message = `"${word.toUpperCase()}" has no golden ${state.golden} — every word must carry it.`;
      state.messageGood = false;
      return EVENT_BAD;
    }
    if (state.found.has(word)) {
      state.streak = 0;
      state.message = `"${word.toUpperCase()}" is already woven. Find a fresh word.`;
      state.messageGood = false;
      return EVENT_BAD;
    }
    if (!isWord(word)) {
      state.streak = 0;
      state.message = `"${word.toUpperCase()}" is not in the loom's book. Try another path.`;
      state.messageGood = false;
      return EVENT_BAD;
    }
    const { points, note } = scoreWord(word);
    state.score += points;
    state.valid += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.found.add(word);
    state.words.unshift({ word: word.toUpperCase(), points });
    if (points > state.bestPoints) {
      state.bestPoints = points;
      state.bestWord = word.toUpperCase();
    }
    state.message = `+${points} — "${word.toUpperCase()}"!${note} Streak ${state.streak}.`;
    state.messageGood = true;
    for (const i of path) state.tiles[i].gone = true;
    refill();
    ensurePlayable();
    if (state.valid % GOLDEN_EVERY === 0) {
      pickGolden();
      state.message += ` The loom re-threads: new golden letter ${state.golden}.`;
    }
    return EVENT_WORD;
  }

  function hint() {
    if (state.over || state.hintsLeft <= 0) return false;
    const path = findWord();
    if (!path) return false;
    state.hintsLeft -= 1;
    state.hintPath = path;
    state.hintLeft = 2.5;
    const word = path.map((i) => state.tiles[i].letter).join('');
    state.message = `Hint: try "${word}" — follow the green tiles.`;
    state.messageGood = true;
    return true;
  }

  function shuffle() {
    if (state.over || state.shufflesLeft <= 0) return false;
    state.shufflesLeft -= 1;
    fillGrid();
    pickGolden();
    for (let tries = 0; tries < 20 && !findWord(); tries += 1) fillGrid();
    pickGolden();
    ensurePlayable();
    state.streak = 0;
    state.hintPath = null;
    state.message = 'Shuffled! Fresh letters on the loom.';
    state.messageGood = true;
    return true;
  }

  function step(dt) {
    if (state.over) return EVENT_NONE;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (state.hintLeft > 0) {
      state.hintLeft -= dt;
      if (state.hintLeft <= 0) state.hintPath = null;
    }
    if (state.timeLeft <= 0.0001) {
      state.timeLeft = 0;
      state.over = true;
      return EVENT_OVER;
    }
    return EVENT_NONE;
  }

  reset();
  return { state, reset, submit, hint, shuffle, step, findWord, index };
}
