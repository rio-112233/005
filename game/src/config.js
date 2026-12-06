// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** The grid: 5 columns by 5 rows of letter tiles. */
export const GRID = { cols: 5, rows: 5, x: 48, y: 48, tile: 116, gap: 8 };

/** Seconds in one round. */
export const ROUND_SECONDS = 90;

/** Fixed simulation step, in seconds. */
export const STEP = 1 / 60;

/** Points for a word of each length (index by length, 3 and up). */
export const WORD_POINTS = { 3: 30, 4: 50, 5: 80, 6: 120, 7: 170 };

/** Bonus points per step of the current streak, and for using the golden letter twice. */
export const STREAK_BONUS = 10;
export const DOUBLE_GOLD_BONUS = 40;

/** How many hints and shuffles a round allows. */
export const HINTS = 3;
export const SHUFFLES = 2;

/** After this many woven words the loom re-threads a new golden letter. */
export const GOLDEN_EVERY = 3;

/** How long a hint path stays lit, in seconds. */
export const HINT_SECONDS = 2.5;

export const PALETTE = {
  backdrop: '#14161f',
  panel: '#1e2230',
  panelEdge: '#333a4d',
  tile: '#2a3042',
  tileEdge: '#454f68',
  tilePath: '#3d6fb4',
  tileGold: '#f2c94c',
  tileGoldEdge: '#d9a521',
  tileHint: '#7bc96f',
  text: '#eef1f5',
  muted: '#9aa3b5',
  good: '#7bc96f',
  bad: '#e5534b',
  accent: '#4fc3f7',
  timer: '#4fc3f7',
  timerLow: '#e5534b',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'letterloom.best';
