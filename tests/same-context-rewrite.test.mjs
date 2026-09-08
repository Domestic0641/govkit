import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

test('same-context rewrite owns one bounded START to RECONCILE procedure', async () => {
  const skill = await read('.agents/skills/osgk-same-context-rewrite/SKILL.md');
  for (const heading of ['## START', '## REWRITE', '## RECONCILE / COMPLETE']) assert.match(skill, new RegExp(`^${heading}$`, 'mu'));
  assert.match(skill, /current conversation/);
  assert.match(skill, /actual rewrite attempt/);
  assert.match(skill, /every necessary permission, condition, exception, safeguard/);
  assert.match(skill, /Return the rewritten text/);
  for (const forbidden of [/dispatch another context/, /create\s+durable state/, /establish approval or review/, /return `PASS`/, /already clear/]) assert.match(skill, forbidden);
  assert.doesNotMatch(skill, /fresh.reader|Fresh Reader/u);
});

test('representative passages exercise simplification, retention, safeguards, and ambiguity', async () => {
  const fixtures = JSON.parse(await read('tests/same-context-rewrite-fixtures.json'));
  assert.deepEqual(fixtures.cases.map(item => item.classification), ['simplified', 'retained', 'simplified', 'unresolved']);
  assert.ok(fixtures.cases.every(item => item.input.length > 20));
  assert.ok(fixtures.cases.find(item => item.classification === 'retained').reason);
  assert.deepEqual(fixtures.cases.find(item => item.classification === 'unresolved').expected, null);
  assert.deepEqual(fixtures.cases.find(item => item.id === 'permission-or-stop').mustPreserve, ['permission', 'stop', 'publish', 'deploy']);
});

test('targets map independently to readers and outputs remain separate', async () => {
  const skill = await read('.agents/skills/osgk-same-context-rewrite/SKILL.md');
  assert.match(skill, /List every passage supplied for rewriting/u);
  assert.match(skill, /For each passage, record the intended reader/u);
  assert.match(skill, /Different passages may have different readers or purposes/u);
  assert.match(skill, /normative \[Documentation requirements\]/u);
  assert.match(skill, /does not decide completeness, factual accuracy, placement/u);
  assert.match(skill, /rewritten text and coverage reconciliation separately/u);
  assert.match(skill, /Keep operation metadata out of the rewritten content/u);
});
