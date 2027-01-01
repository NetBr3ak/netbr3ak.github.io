// Reads HDF4 off the main thread, so a large or broken file cannot freeze the page.
import init, { File } from './hdfour/hdfour_wasm.js';
import { drawText } from './ascii.js';

const ready = init();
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
    const sets = next.datasets().map(describe);
    if (!sets.length) {
      next.free();
      return null;
    }
    file?.free();
    file = next;
    return sets;
  },
  draw({ set, columns }) {
    const values = file.read(set.index);
    const [height = 1, width = 1] = set.shape.length > 1 ? set.shape.slice(-2) : [1, set.shape[0]];
    // A narrow table has no picture in it, so it stays a table.
    if (width < 24 || height < 12) return { numbers: table(values, Math.min(width, 12), width) };
    const { text: drawn, rows, cols, at, value, min, max } = drawText(values, [height, width], set.fill, columns);
    const cells = Array.from({ length: rows }, (_, row) =>
      Array.from({ length: cols }, (_, column) => {
        const [y, x] = at(row, column);
        return [y, x, value(y, x)];
      }));
    return { text: drawn, rows, cols, min, max, cells };
  },
};

function table(values, columns, width) {
  const rows = [];
  for (let start = 0; start < values.length && rows.length < 24; start += width) {
    rows.push(Array.from(values.subarray(start, start + columns), String));
  }
  const size = Math.max(...rows.flat().map((cell) => cell.length));
  return rows.map((row) => row.map((cell) => cell.padStart(size)).join(' ')).join('\n');
}

self.onmessage = async ({ data: { id, command, ...input } }) => {
  try {
    await ready;
    const result = commands[command](input);
    postMessage({ id, result, empty: !result });
  } catch (error) {
    postMessage({ id, error: String(error?.message ?? error) });
  }
};
