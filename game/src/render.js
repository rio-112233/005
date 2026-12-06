// Drawing only: the loom's state and the current screen in, pixels out. The 1280x720
// playfield is scaled to fit the window and centred, the margin filled with the backdrop.
import { FIELD, FONT, GRID, PALETTE, ROUND_SECONDS } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

function tileRect(tile) {
  return {
    x: GRID.x + tile.col * (GRID.tile + GRID.gap),
    y: GRID.y + tile.row * (GRID.tile + GRID.gap),
    size: GRID.tile,
  };
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  function toLogical(cssX, cssY) {
    const ratio = window.devicePixelRatio || 1;
    return {
      x: (cssX * ratio - view.x) / view.scale,
      y: (cssY * ratio - view.y) / view.scale,
    };
  }

  function tileAt(x, y) {
    for (let row = 0; row < GRID.rows; row += 1) {
      for (let col = 0; col < GRID.cols; col += 1) {
        const r = tileRect({ col, row });
        if (x >= r.x && x < r.x + r.size && y >= r.y && y < r.y + r.size) {
          return { col, row, index: row * GRID.cols + col };
        }
      }
    }
    return null;
  }

  const fonts = new Map();
  function text(value, x, y, size, color, align = 'left', bold = false) {
    const key = `${size}${bold ? 'b' : ''}`;
    if (!fonts.has(key)) fonts.set(key, `${bold ? '700 ' : ''}${size}px ${FONT}`);
    context.font = fonts.get(key);
    context.fillStyle = color;
    context.textAlign = align;
    context.fillText(value, x, y);
  }

  function roundRect(x, y, w, h, r) {
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + w, y, x + w, y + h, r);
    context.arcTo(x + w, y + h, x, y + h, r);
    context.arcTo(x, y + h, x, y, r);
    context.arcTo(x, y, x + w, y, r);
    context.closePath();
  }

  function panel(x, y, w, h) {
    context.fillStyle = PALETTE.panel;
    roundRect(x, y, w, h, 14);
    context.fill();
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 2;
    context.stroke();
  }

  function drawGrid(state, path, hintPath) {
    const pathSet = new Set((path || []).map((t) => t.index));
    const hintSet = new Set(hintPath || []);
    for (const tile of state.tiles) {
      if (tile.gone) continue;
      const r = tileRect(tile);
      const isGold = tile.letter === state.golden;
      const inPath = pathSet.has(tile.index);
      const inHint = hintSet.has(tile.index);
      context.fillStyle = inHint ? PALETTE.tileHint : inPath ? PALETTE.tilePath : isGold ? '#4a3d16' : PALETTE.tile;
      roundRect(r.x, r.y, r.size, r.size, 12);
      context.fill();
      context.strokeStyle = inHint ? PALETTE.tileHint : isGold ? PALETTE.tileGold : PALETTE.tileEdge;
      context.lineWidth = isGold || inPath || inHint ? 4 : 2;
      context.stroke();
      text(tile.letter, r.x + r.size / 2, r.y + r.size / 2 + 24, 64, isGold ? PALETTE.tileGold : PALETTE.text, 'center', true);
      if (isGold) {
        context.fillStyle = PALETTE.tileGold;
        context.beginPath();
        context.arc(r.x + r.size - 18, r.y + 18, 7, 0, Math.PI * 2);
        context.fill();
      }
    }
    // The woven path, as a line through the chosen tiles.
    if (path && path.length > 1) {
      context.strokeStyle = PALETTE.accent;
      context.lineWidth = 6;
      context.lineCap = 'round';
      context.beginPath();
      path.forEach((t, i) => {
        const r = tileRect(t);
        const cx = r.x + r.size / 2;
        const cy = r.y + r.size / 2;
        if (i === 0) context.moveTo(cx, cy);
        else context.lineTo(cx, cy);
      });
      context.stroke();
    }
  }

  function drawSide(state, currentWord) {
    const x = 712;
    panel(x, 48, 520, 624);
    text('LETTERLOOM', x + 24, 104, 34, PALETTE.text, 'left', true);
    text('weave words · chase the gold', x + 24, 132, 17, PALETTE.muted);
    // Timer bar.
    const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
    context.fillStyle = '#10131a';
    roundRect(x + 24, 152, 472, 18, 9);
    context.fill();
    context.fillStyle = frac < 0.25 ? PALETTE.timerLow : PALETTE.timer;
    if (frac > 0) {
      roundRect(x + 24, 152, 472 * frac, 18, 9);
      context.fill();
    }
    text(`${Math.ceil(state.timeLeft)}s left`, x + 24, 196, 18, PALETTE.muted);
    // Subtle drop shadow so the score stays readable over the panel.
    text(`Score ${state.score}`, x + 498, 198, 20, 'rgba(0, 0, 0, 0.45)', 'right', true);
    text(`Score ${state.score}`, x + 496, 196, 20, PALETTE.text, 'right', true);
    // Golden letter banner.
    context.fillStyle = '#4a3d16';
    roundRect(x + 24, 212, 472, 64, 12);
    context.fill();
    context.strokeStyle = PALETTE.tileGold;
    context.lineWidth = 2;
    context.stroke();
    text('GOLDEN LETTER', x + 44, 240, 16, PALETTE.tileGold, 'left', true);
    text(state.golden, x + 44, 266, 20, PALETTE.text, 'left', true);
    text('every word must carry it', x + 180, 256, 17, PALETTE.muted);
    // Current word being woven.
    text('NOW WEAVING', x + 24, 316, 15, PALETTE.muted, 'left', true);
    text(currentWord || '— drag across tiles —', x + 24, 352, 30, currentWord ? PALETTE.accent : PALETTE.muted, 'left', true);
    // Feedback line.
    context.fillStyle = state.messageGood ? PALETTE.good : PALETTE.bad;
    context.font = `16px ${FONT}`;
    context.textAlign = 'left';
    wrapText(state.message, x + 24, 384, 472, 22);
    // Found words.
    text(`WOVEN WORDS  (${state.words.length})`, x + 24, 452, 15, PALETTE.muted, 'left', true);
    const shown = state.words.slice(0, 6);
    shown.forEach((entry, i) => {
      text(entry.word, x + 24, 482 + i * 26, 18, PALETTE.text);
      text(`+${entry.points}`, x + 496, 482 + i * 26, 18, PALETTE.good, 'right');
    });
    // Buttons and hints.
    text(`Hint (H): ${state.hintsLeft} left   ·   Shuffle (S): ${state.shufflesLeft} left`, x + 24, 652, 16, PALETTE.muted);
  }

  function wrapText(value, x, y, maxWidth, lineHeight) {
    const words = value.split(' ');
    let line = '';
    let cy = y;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (context.measureText(test).width > maxWidth && line) {
        context.fillText(line, x, cy);
        line = word;
        cy += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) context.fillText(line, x, cy);
  }

  function drawTitle(best) {
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    panel(190, 56, 900, 608);
    text('LETTERLOOM', 640, 150, 72, PALETTE.tileGold, 'center', true);
    text('weave words through the loom — every word must carry the golden letter', 640, 196, 20, PALETTE.text, 'center');
    const lines = [
      ['THE TWIST', 'One letter on the board glows gold. Every word you weave must', 'contain it — and a word that uses it twice scores double gold.'],
      ['HOW TO PLAY', 'Drag across touching tiles (up, down, sideways, diagonal) to spell', 'a word of 3 letters or more, then let go to weave it. Woven tiles', 'crumble and fresh letters drop in. 90 seconds on the clock.'],
      ['SCORING', 'Longer words score more. A streak of good words adds +10 each.', 'Hints (H) light a word for you · Shuffle (S) re-rolls the board.'],
      ['CONTROLS', 'Mouse or touch: drag across tiles, release to submit.', 'Keyboard: H hint · S shuffle · Esc clear · Enter submit.'],
    ];
    let y = 250;
    for (const [head, ...body] of lines) {
      text(head, 260, y, 19, PALETTE.accent, 'left', true);
      y += 30;
      for (const line of body) {
        text(line, 260, y, 19, PALETTE.text);
        y += 28;
      }
      y += 14;
    }
    context.fillStyle = PALETTE.tileGold;
    roundRect(490, 580, 300, 56, 12);
    context.fill();
    text('START WEAVING', 640, 616, 24, '#14161f', 'center', true);
    text(`Best score: ${best ?? 0}`, 640, 652, 16, PALETTE.muted, 'center');
  }

  function drawOver(state, best) {
    context.fillStyle = 'rgba(10, 12, 18, 0.72)';
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    panel(340, 110, 600, 500);
    text("TIME'S UP!", 640, 190, 54, PALETTE.tileGold, 'center', true);
    text(`Score  ${state.score}`, 640, 268, 40, PALETTE.text, 'center', true);
    text(`Best  ${best}`, 640, 312, 20, PALETTE.muted, 'center');
    const rows = [
      `Words woven: ${state.words.length}`,
      `Best word: ${state.bestWord || '—'}  (+${state.bestPoints})`,
      `Best streak: ${state.bestStreak}`,
      `Accuracy: ${state.attempts ? Math.round((100 * state.valid) / state.attempts) : 0}%  (${state.valid}/${state.attempts} woven)`,
    ];
    rows.forEach((row, i) => text(row, 640, 366 + i * 34, 20, PALETTE.text, 'center'));
    context.fillStyle = PALETTE.tileGold;
    roundRect(490, 530, 300, 56, 12);
    context.fill();
    text('WEAVE AGAIN', 640, 566, 24, '#14161f', 'center', true);
  }

  function draw(state, screen, path, currentWord, best) {
    resize();
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    if (screen === SCREEN_TITLE) {
      drawTitle(best);
      return;
    }
    drawGrid(state, path, state.hintPath);
    drawSide(state, currentWord);
    if (screen === SCREEN_OVER) drawOver(state, best);
    if (screen === SCREEN_PAUSED) {
      context.fillStyle = 'rgba(10, 12, 18, 0.72)';
      context.fillRect(0, 0, FIELD.width, FIELD.height);
      text('PAUSED — press P to carry on', 640, 360, 34, PALETTE.text, 'center', true);
    }
  }

  return { draw, resize, toLogical, tileAt };
}
