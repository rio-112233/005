// Input: pointer drags across tiles to weave a path, plus keyboard shortcuts.
// The path is handed to the caller on release; Escape clears it, H hints, S shuffles.
import { GRID } from './config.js';

export const ACTION_CONFIRM = 'confirm';
export const ACTION_CLEAR = 'clear';
export const ACTION_HINT = 'hint';
export const ACTION_SHUFFLE = 'shuffle';

export function createInput(canvas, toLogical, tileAt) {
  let path = [];
  let dragging = false;
  let onSubmit = null;
  let onAction = null;

  function tileFromEvent(event) {
    const rect = canvas.getBoundingClientRect();
    const point = toLogical(event.clientX - rect.left, event.clientY - rect.top);
    return tileAt(point.x, point.y);
  }

  function adjacent(a, b) {
    return Math.abs(a.col - b.col) <= 1 && Math.abs(a.row - b.row) <= 1;
  }

  function addTile(tile) {
    if (!tile) return;
    const last = path[path.length - 1];
    if (last && last.index === tile.index) return;
    if (path.some((t) => t.index === tile.index)) return;
    if (last && !adjacent(last, tile)) return;
    path.push(tile);
  }

  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    dragging = true;
    path = [];
    addTile(tileFromEvent(event));
  });
  canvas.addEventListener('pointermove', (event) => {
    if (dragging) addTile(tileFromEvent(event));
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    if (path.length > 0 && onSubmit) onSubmit([...path]);
    path = [];
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', () => {
    dragging = false;
    path = [];
  });
  canvas.addEventListener('pointerleave', endDrag);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      path = [];
      if (onAction) onAction(ACTION_CLEAR);
    } else if (event.key === 'Enter') {
      if (path.length > 0 && onSubmit) onSubmit([...path]);
      path = [];
    } else if (event.key === 'h' || event.key === 'H') {
      if (onAction) onAction(ACTION_HINT);
    } else if (event.key === 's' || event.key === 'S') {
      if (onAction) onAction(ACTION_SHUFFLE);
    }
  });

  return {
    get path() {
      return path;
    },
    set onsubmit(fn) {
      onSubmit = fn;
    },
    set onaction(fn) {
      onAction = fn;
    },
  };
}
