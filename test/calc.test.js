import { test } from 'node:test';
import assert from 'node:assert/strict';

import { sum } from '../src/calc.js';

test('sum returns the sum of array elements', () => {
  assert.equal(sum([1, 2, 3]), 6);
});

test('sum returns 0 for an empty array', () => {
  assert.equal(sum([]), 0);
});
