import assert from 'node:assert/strict';
import test from 'node:test';
import {frameInputFromArgs} from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';

test('CLI accepts displayed mode labels and keeps canonical lowercase state', () => {
  for (const mode of ['operate', 'direct', 'read-only']) {
    for (const label of [mode, mode.toUpperCase()]) {
      assert.deepEqual(frameInputFromArgs(['establish', '--mode', label]), {workingMode: mode});
    }
  }
  const args = ['establish', '--mode', 'governed', '--target', 'confirm-governed-frame', '--entry', 'osgk-change-execute', '--provenance', 'Owner authorized execution'];
  const upper = [...args];
  upper[2] = 'GOVERNED';
  assert.deepEqual(frameInputFromArgs(upper), frameInputFromArgs(args));
});

test('mode normalization retains strict argument checks', () => {
  for (const mode of ['unknown', ' DIRECT ']) {
    assert.throws(() => frameInputFromArgs(['establish', '--mode', mode]), {code: 'establishment-mode-invalid'});
  }
  assert.throws(() => frameInputFromArgs(['establish', '--mode', 'GOVERNED']), {code: 'establishment-governed-argument-required'});
  assert.throws(() => frameInputFromArgs(['establish', '--mode', 'DIRECT', '--target', 'x']), {code: 'establishment-frame-arguments-forbidden'});
  assert.throws(() => frameInputFromArgs(['establish', '--mode', 'DIRECT', '--mode', 'direct']), {code: 'establishment-option-duplicate'});
});
