import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('column toolbar search slot uses content height instead of a horizontal flex basis', async () => {
  const css = await readFile(new URL('../src/panel/style.css', import.meta.url), 'utf8');
  const toolbar = /\.sk-toolbar\s*\{([^}]+)\}/.exec(css)?.[1] ?? '';
  const slots = [...css.matchAll(/\.sk-search-slot\s*\{([^}]+)\}/g)];
  assert.match(toolbar, /flex-direction:\s*column\s*;/);
  assert.equal(slots.length, 1);
  assert.match(slots[0][1], /flex:\s*0\s+0\s+auto\s*;/);
  assert.doesNotMatch(slots[0][1], /(?:min-)?height\s*:|flex-basis\s*:/);
});
