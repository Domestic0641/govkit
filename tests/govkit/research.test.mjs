// Pure in-memory research tests: whole-token capability matching.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {matchCapabilities} from '../../govkit/bin/lib/research.mjs';

test('matchCapabilities matches whole tokens, punctuation boundaries and topic names', () => {
  assert.equal(matchCapabilities('notes', ['notes']), true, 'exact token');
  assert.equal(matchCapabilities('kit-text, notes; review.', ['notes']), true, 'punctuation boundary');
  assert.equal(matchCapabilities('notes-extra', ['notes']), false, 'partial hyphenated word does not match');
  assert.equal(matchCapabilities('mynotes', ['notes']), false, 'partial word does not match');
  assert.equal(matchCapabilities('starts-show-only-what-is-needed', ['notes', 'starts-show-only-what-is-needed']), true, 'second name');
  assert.equal(matchCapabilities('general research about workflows', ['notes']), false, 'prose without the capability name does not match');
});
