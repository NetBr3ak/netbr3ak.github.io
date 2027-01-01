// Ten steps from the lowest value to the highest. A space is a value the file marks as missing.
const RAMP = '.-:=+*o#%@';

// Draws the last two dimensions of a dataset as text. Each character is one stored value, not a mean.
export function drawText(values, shape, fill, columns) {
  const [height, width] = shape.slice(-2);
  const plane = values.subarray(0, height * width);
  let min = Infinity;
  let max = -Infinity;
  const missing = (value) => value === fill || !Number.isFinite(Number(value));
  for (const value of plane) {
    if (missing(value)) continue;
    if (value < min) min = value;
    if (value > max) max = value;
  }
  const cols = Math.min(columns, width);
  // A character of the page's typeface is 0.6 em wide on a line of 1 em.
  const rows = Math.max(1, Math.min(height, Math.round((cols * 0.6 * height) / width)));
  const at = (row, column) =>
    [Math.floor(((row + 0.5) * height) / rows), Math.floor(((column + 0.5) * width) / cols)];
  const range = Number(max) - Number(min) || 1;
  const lines = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, column) => {
      const [y, x] = at(row, column);
      const value = plane[y * width + x];
      if (missing(value)) return ' ';
      return RAMP[Math.min(9, Math.floor((10 * (Number(value) - Number(min))) / range))];
    }).join('').trimEnd());
  return { text: lines.join('\n'), rows, cols, min, max, at, value: (y, x) => plane[y * width + x] };
}
