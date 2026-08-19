import { test } from 'node:test';
import assert from 'node:assert/strict';

import { greet } from '../src/greet.js';

test('greet returns a greeting for a name', () => {
  assert.equal(greet('zsy'), 'Hello, zsy!');
});
