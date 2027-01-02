// Run: node --test test/
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const text = (path) => readFileSync(new URL(`../docs/${path}`, import.meta.url), 'utf8');

test('both pages name the limits that the controls and the reader keep', () => {
  const [, mebibytes] = text('assets/page.js').match(/MAX_BYTES = (\d+) \* 2 \*\* 20/);
  for (const path of ['index.html', 'pl/index.html']) {
    const html = text(path);
    const numbers = (id) => html.match(new RegExp(`id="${id}">([^<]+)<`))[1].match(/\d+/g);
    for (const field of ['from', 'to']) {
      const [, min, max, step] = html.match(new RegExp(`id="${field}" min="(\\d+)" max="(\\d+)" step="(\\d+)"[^>]*aria-describedby="bounds"`));
      assert.deepEqual(numbers('bounds'), [min, max, step]);
    }
    assert.match(html, /id="file"[^>]*aria-describedby="limit"/);
    assert.equal(numbers('limit').at(-1), mebibytes);
  }
});
