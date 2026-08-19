import { test } from 'node:test';
import assert from 'node:assert/strict';

import { hello } from '../src/hello.js';

test('hello returns hello-from-api', () => {
  assert.equal(hello(), 'hello-from-api');
});
