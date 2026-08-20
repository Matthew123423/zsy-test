import { test } from 'node:test';
import assert from 'node:assert/strict';

import { fact } from '../src/fact.js';

test('fact(5) equals 120', () => {
  assert.equal(fact(5), 120);
});

test('fact(0) equals 1', () => {
  assert.equal(fact(0), 1);
});
