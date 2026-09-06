import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const documentation = await readFile('.openspec-kit/standards/documentation.md', 'utf8');
const fixtures = JSON.parse(await readFile('tests/procedural-writing-fixtures.json', 'utf8'));

test('ordinary human procedures require followable decisions without state machinery', () => {
  const item = fixtures.humanProcedure;
  assert.ok(item.actor && item.orderedActions.length && item.criteria && item.stop);
  assert.equal(item.requiresStateMachinery, false);
  assert.equal('authoritativeSource' in item, false);
  assert.match(documentation, /procedure for a human or agent/);
});

test('stateful agent procedures additionally preserve decision-bearing state', () => {
  const item = fixtures.statefulAgentProcedure;
  assert.ok(item.authoritativeSource && item.precedence && item.reconstruction);
  assert.deepEqual(item.uncertainState, ['missing', 'conflicting', 'stale']);
  assert.equal(item.requiresStateMachinery, true);
  for (const phrase of [/authoritatively supplies decision-bearing state/, /source precedence/, /reconstructed or requalified/, /missing,\s+conflicting, or stale/]) assert.match(documentation, phrase);
});
