import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sum} from './sum.mjs';
test('sum handles signed inputs',()=>{const values=JSON.parse(readFileSync('/tmp/fixture-input-that-does-not-exist.json','utf8'));assert.equal(sum(values),-3);});
