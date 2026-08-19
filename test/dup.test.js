import { test } from 'node:test';
import assert from 'node:assert/strict';

import { double } from '../src/dup.js';

test('double returns twice the input', () => {
  assert.equal(double(4), 8);
});
