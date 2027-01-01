// Reads HDF4 off the main thread, so a large or broken file cannot freeze the page.
import init, { File } from './hdfour/hdfour_wasm.js';
import { drawCells, drawText, extent, sample } from './ascii.js';

// A plane larger than this was compressed, or the page would have refused its file. It is read row by row.
const WHOLE = 16 * 2 ** 20;
const MAX_SETS = 40;

let ready;
let file;

const text = (value) => new TextDecoder().decode(Uint8Array.from(value)).replace(/\0+$/, '');
const describe = ({ name, dtype, shape, attributes }, index) => {
  const attribute = (key) => attributes.find((item) => item.name === key)?.value;
  const units = attribute('units');
  return {
    index, name, dtype, shape: Array.from(shape),
    fill: attribute('_FillValue')?.[0],
    scale: Number(attribute('scale_factor')?.[0] ?? 1),
    offset: Number(attribute('add_offset')?.[0] ?? 0),
    units: units ? text(units) : '',
  };
};

const commands = {
  open({ bytes }) {
    const next = File.fromBytes(new Uint8Array(bytes));
    const sets = next.datasets().slice(0, MAX_SETS).map(describe);
    if (!sets.length) {
      next.free();
      throw Error('no datasets');
    }
    file?.free();
    file = next;
    return sets;
  },
  draw({ set, columns }) {
    const rank = set.shape.length;
    const [height, width] = [1, 1, ...set.shape].slice(-2);
    if (!height || !width) return {};
    // Of more than two dimensions the page shows the first plane.
    const read = (y, x, rows, cols) => (rank
      ? file.readWindow(set.index, [...set.shape.map(() => 0), y, x].slice(-rank), [...set.shape.map(() => 1), rows, cols].slice(-rank))
      : file.read(set.index));
    // A narrow table has no picture in it, so it stays a table.
    if (width < 24 || height < 12) {
      const [rows, cols] = [Math.min(height, 24), Math.min(width, 12)];
      const values = read(0, 0, rows, cols);
      return { table: Array.from({ length: rows }, (_, row) => Array.from(values.subarray(row * cols, (row + 1) * cols), Number)) };
    }
    if (height * width * read(0, 0, 1, 1).BYTES_PER_ELEMENT <= WHOLE) {
      return drawText(read(0, 0, height, width), [height, width], set.fill, columns);
    }
    const { rows, cols, y, x } = sample([height, width], columns);
    const ends = [];
    const cells = Array.from({ length: rows }, (_, row) => {
      const values = read(y(row), 0, 1, width);
      const found = extent(values, set.fill);
      if (found) ends.push(found.min, found.max);
      return Array.from({ length: cols }, (_, column) => values[x(column)]);
    });
    const found = extent(ends);
    return { text: found ? drawCells(cells, set.fill, found) : '', rows, cols, cells, ...found, partial: true };
  },
};

self.onmessage = async ({ data: { id, command, ...input } }) => {
  try {
    // A download that failed once may work the next time.
    await (ready ??= init().catch(() => {
      ready = undefined;
      throw Error('not started');
    }));
    postMessage({ id, result: commands[command](input) });
  } catch (error) {
    postMessage({ id, error: String(error?.message ?? error) });
  }
};
