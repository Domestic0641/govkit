import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const standard = await read('.openspec-kit/standards/documentation.md');
const manage = await read('.agents/skills/osgk-manage-documentation/SKILL.md');
const execute = await read('.agents/skills/osgk-change-execute/SKILL.md');
const fixtures = JSON.parse(await read('tests/fresh-reader-conditional-fixtures.json'));

test('producer evaluation is mandatory and Fresh Reader remains conditional', () => {
  assert.match(standard, /mandatory for every new or materially revised document covered by this\s+contract/);
  assert.match(standard, /small, already-clear change needs\s+only the smallest useful check/);
  assert.match(standard, /evaluation does not by\s+itself dispatch a Fresh Reader/);
  assert.match(standard, /dispatch one context-isolated\s+Fresh Reader only when/);
  assert.match(standard, /Substantial writing alone does not\s+make a Fresh Reader mandatory/);
  for (const trigger of ['materially new or rewritten owner guidance', 'route- or permission-heavy agent instructions', 'bounded journey through supplied passages and links', 'unresolved high-risk density']) assert.match(standard, new RegExp(trigger));
});

test('reader packet, limits, rerun, and counterevidence remain complete', () => {
  for (const phrase of ['intended audience and task', 'risk-specific comprehension questions', 'stable actual passages', 'scope constraints']) {
    assert.match(standard, new RegExp(phrase));
  }
  assert.match(standard, /Human\s+Acceptance/);
  assert.match(standard, /Repeat a completed reading only\s+after a material change/);
  assert.match(standard, /Later owner evidence[\s\S]+invalidates that passage's earlier\s+usability result/);
  assert.match(standard, /Feedback alone\s+still grants no edit authority/);
});

test('Manage Documentation is a thin consumer with its unique duties', () => {
  assert.match(manage, /documentation\.md#decide-documentation-responsibility/);
  assert.match(manage, /documentation\.md#documentation-requirements/);
  assert.match(manage, /documentation\.md#plan-produce-and-evaluate-documentation/);
  for (const duty of [/freeze any selected independent-reader packet/, /Disposition the\s+returned comments/, /Stop for owner selection/, /exact-path checkpoint/]) assert.match(manage, duty);
  assert.doesNotMatch(manage, /materially new or rewritten owner guidance|bounded journey through supplied passages and links/);
});

test('fixtures and execution preserve conditional behavior', () => {
  assert.deepEqual(fixtures.dispatch.map(({ trigger }) => trigger), ['owner-guidance', 'routing-permissions', 'bounded-supplied-journey', 'unresolved-high-risk-density']);
  for (const item of fixtures.dispatch) assert.ok(item.positive.length > 20 && item.negative.length > 20);
  const executeStep = execute.match(/5\. For substantive writing,[\s\S]*?(?=\n6\.)/)?.[0] ?? '';
  assert.match(executeStep, /documentation\.md#produce-and-evaluate-the-documentation/);
  assert.doesNotMatch(executeStep, /Fresh Reader|stable packet/);
});
