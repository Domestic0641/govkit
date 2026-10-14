import test from 'node:test';
import assert from 'node:assert/strict';
import {sum} from './sum.mjs';
test('numeric sum and empty identity',()=>{assert.equal(sum([2,3]),5);assert.equal(sum([]),0);});
