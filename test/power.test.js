import { test } from 'node:test';
import assert from 'node:assert/strict';

import { square } from '../src/power.js';

test('square(3) equals 9', () => {
  assert.equal(square(3), 9);
});

test('square(-2) equals 4', () => {
  assert.equal(square(-2), 4);
});
