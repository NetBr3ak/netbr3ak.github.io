// Ten steps from the lowest value to the highest. A space is a value the file marks as missing.
const RAMP = '.-:=+*o#%@';
const MAX_COLS = 120;
const MAX_ROWS = 60;

// The stored values that stand for a plane: each character is one of them, not a mean.
export function sample([height, width], columns) {
  const cols = Math.min(columns, MAX_COLS, width);
  // A character of the page's typeface is 0.6 em wide on a line of 1 em.
  const rows = Math.max(1, Math.min(height, MAX_ROWS, Math.round((cols * 0.6 * height) / width)));
  return {
    rows, cols,
    y: (row) => Math.floor(((row + 0.5) * height) / rows),
    x: (column) => Math.floor(((column + 0.5) * width) / cols),
  };
}

const isMissing = (value, fill) => value === fill || !Number.isFinite(Number(value));

// The lowest and the highest value, or null when the file marks every value as missing.
export function extent(values, fill) {
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (isMissing(value, fill)) continue;
    if (value < min) min = value;
    if (value > max) max = value;
  }
  return min > max ? null : { min, max };
}

// `cells` holds the rows of the sample, each value already picked.
export function drawCells(cells, fill, { min, max }) {
  const range = Number(max) - Number(min) || 1;
  return cells.map((row) => row.map((value) => (isMissing(value, fill)
    ? ' '
    : RAMP[Math.min(9, Math.floor((10 * (Number(value) - Number(min))) / range))])).join('').trimEnd()).join('\n');
}

// Draws the last two dimensions of a dataset that is in memory.
export function drawText(values, shape, fill, columns) {
  const [height, width] = shape.slice(-2);
  const plane = values.subarray(0, height * width);
  const { rows, cols, y, x } = sample([height, width], columns);
  const cells = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, column) => plane[y(row) * width + x(column)]));
  const found = extent(plane, fill);
  return { text: found ? drawCells(cells, fill, found) : '', rows, cols, cells, min: found?.min, max: found?.max };
}
