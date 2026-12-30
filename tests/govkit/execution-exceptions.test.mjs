import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {hashSections, hashExecutionExceptions} from '../../govkit/bin/lib/section-hash.mjs';
import {validateExceptionLaunch, exceptionContextOf} from '../../govkit/bin/lib/hand-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {checkPlan, planWarnings} from '../../govkit/bin/lib/plan-check-core.mjs';
import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {ctx, kitRoot} from './fixtures.mjs';

const sha256 = s => createHash('sha256').update(String(s)).digest('hex');

const baseIntent = `Items: alpha

## Purpose
Keep worker ceiling enforcement exact.

## Ratings & models
Risk: low
Openness: low
Reach: low`;

const basePlanMeaning = `## Executive summary
- Wire structured execution-exception validation.

## Execution exceptions
- task 1: (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning

## Actions that need a yes
- none: branch-only`;

const baseTasks = `## Tasks

### Tests
- V1 [suite everyday] Unit test · regression · fast · cheaper: no lower layer catches it · task 1

### Documentation
- none, because internal.

### 1. Implement exception check
Realizes: Executive summary
Write: \`src/app.mjs\`
Read: none
Verify: command
Actions: none
- 1.1 \`src/app.mjs\`: implement
Proof: \`echo ok\` prints ok
Where: a worker`;

const makeChange = ({intent = baseIntent, meaning = basePlanMeaning, tasks = baseTasks, delivery = null} = {}) =>
  `# Intent\n\n${intent}\n\n# Plan\n\n${meaning}\n\n${tasks}\n${delivery === null ? '' : `\n# Delivery\n\n${delivery}\n`}`;

const makeEntry = ({kind = 'approval', route = 'plan approved', approved = 'meaning', authority = 'yes, approved', body}) => {
  const raw = [
    'entry: 1',
    `kind: ${kind}`,
    'record: plan-ledger',
    'plan: p1',
    'action: planning',
    `route: ${route}`,
    `date: 2026-12-17`,
    'session: s1',
    'base: abc1234',
    'authority: ' + authority,
    'summary: test',
    ...(approved !== null ? [`approved: ${approved}`] : []),
    '',
    body,
  ].join('\n');
  return parseLedger(raw).entries[0];
};

const task1BlockText = `### 1. Implement exception check\nRealizes: Executive summary\nWrite: \`src/app.mjs\`\nRead: none\nVerify: command\nActions: none\n- 1.1 \`src/app.mjs\`: implement\nProof: \`echo ok\` prints ok\nWhere: a worker`;

test('validateExceptionLaunch accepts build-authorizing approval with matching plan.exceptions hash, taskHash, and tuple', () => {
  const headPlanText = makeChange();
  const hashes = hashSections(headPlanText);
  const taskHash = sha256(task1BlockText);
  const entry = makeEntry({
    body: [
      '## Approved',
      'artifact: plans/p1/change.md',
      `intent: ${hashes.intent}`,
      `plan.meaning: ${hashes.plan.meaning}`,
      `plan.exceptions: ${hashes.plan.exceptions}`,
      `plan.tasks: ${hashes.plan.tasks}`,
      '',
      '## Shown to the owner',
      '- Exception: task 1 on medium.planner (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning',
    ].join('\n'),
  });

  const res = validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry,
    approvalCommit: 'commit-123',
    apTaskHash: taskHash,
    headPlanText,
  });
  assert.equal(res.ok, true);
  assert.equal(res.ownerWords, 'yes, approved');
  assert.equal(res.approvalCommit, 'commit-123');
});

test('validateExceptionLaunch rejects planning-only approval (what is wanted) and findings/review entries', () => {
  const headPlanText = makeChange();
  const hashes = hashSections(headPlanText);
  const taskHash = sha256(task1BlockText);
  const validBody = [
    '## Approved',
    'artifact: plans/p1/change.md',
    `plan.exceptions: ${hashes.plan.exceptions}`,
    '',
    '## Shown to the owner',
    '- Exception: task 1 on medium.planner (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning',
  ].join('\n');

  const planningOnly = makeEntry({approved: 'what is wanted', body: validBody});
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry: planningOnly,
    approvalCommit: 'commit-123',
    apTaskHash: taskHash,
    headPlanText,
  }).ok, false);

  const findingsApproval = makeEntry({route: 'findings', body: validBody});
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry: findingsApproval,
    approvalCommit: 'commit-123',
    apTaskHash: taskHash,
    headPlanText,
  }).ok, false);

  const reviewEntry = makeEntry({kind: 'plan-review', route: 'passed', approved: null, body: validBody});
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry: reviewEntry,
    approvalCommit: 'commit-123',
    apTaskHash: taskHash,
    headPlanText,
  }).ok, false);
});

test('validateExceptionLaunch rejects another provider or unit', () => {
  const headPlanText = makeChange();
  const hashes = hashSections(headPlanText);
  const taskHash = sha256(task1BlockText);
  const entry = makeEntry({
    body: [
      '## Approved',
      'artifact: plans/p1/change.md',
      `plan.exceptions: ${hashes.plan.exceptions}`,
    ].join('\n'),
  });

  // Wrong provider
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'anthropic', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);

  // Wrong unit
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'research', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);
});

test('validateExceptionLaunch invalidates on task or exception edits without invalidating # Intent', () => {
  const original = makeChange();
  const hashes = hashSections(original);
  const taskHash = sha256(task1BlockText);
  const entry = makeEntry({
    body: [
      '## Approved',
      'artifact: plans/p1/change.md',
      `intent: ${hashes.intent}`,
      `plan.exceptions: ${hashes.plan.exceptions}`,
    ].join('\n'),
  });

  // Minor task wording edit -> still valid when plan.exceptions hash matches
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash: sha256(task1BlockText + '\nextra'), provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText: original,
  }).ok, true);

  // Exception section edited -> rejected, while # Intent hash is unchanged
  const editedExceptions = makeChange({
    meaning: basePlanMeaning.replace('needs extra reasoning', 'edited reason'),
  });
  assert.equal(hashSections(editedExceptions).intent, hashes.intent);
  assert.notEqual(hashExecutionExceptions(editedExceptions), hashes.plan.exceptions);
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText: editedExceptions,
  }).ok, false);

  // # Delivery edited -> # Intent and plan.exceptions remain valid
  const withDelivery = makeChange({delivery: '## Diff summary\n- src/app.mjs'});
  assert.equal(hashSections(withDelivery).intent, hashes.intent);
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText: withDelivery,
  }).ok, true);
});

const approvalLedger = body => ['entry: 1', 'kind: approval', 'record: plan-ledger', 'plan: p1', 'action: planning', 'route: plan approved', 'date: 2026-12-17', 'session: s1', 'base: abc1234', 'authority: yes, approved', 'summary: test', 'approved: meaning', '', body].join('\n');

test('exceptionContextOf: no committed approval is a preview of the plan\'s own exception lines', () => {
  const planText = makeChange();
  const ctx = exceptionContextOf({ledgerText: '', planText, slots: {}});
  assert.equal(ctx.exceptions.phase, 'preview');
  assert.match(ctx.exceptions.text, /task 1: \(pi, claude-bridge\/claude-opus-5-5, high\)/);
});

test('exceptionContextOf: a committed approval carries its hash, which matches until the exceptions change', () => {
  const planText = makeChange();
  const hashes = hashSections(planText);
  const ledgerText = approvalLedger(['## Approved', 'artifact: plans/p1/change.md', `plan.exceptions: ${hashes.plan.exceptions}`].join('\n'));
  const fresh = exceptionContextOf({ledgerText, planText, slots: {}}).exceptions;
  assert.equal(fresh.phase, 'approved');
  assert.equal(fresh.approvedHash, fresh.currentHash);
  const stale = exceptionContextOf({ledgerText, planText: makeChange({meaning: basePlanMeaning.replace('high) —', 'xhigh) —')}), slots: {}}).exceptions;
  assert.notEqual(stale.approvedHash, stale.currentHash, 'an edited exception no longer matches what was approved');
  const unhashed = exceptionContextOf({ledgerText: approvalLedger('## Approved\nartifact: plans/p1/change.md'), planText, slots: {}}).exceptions;
  assert.equal(unhashed.approvedHash, null);
});

test('exceptionContextOf: an approval of the Intent only does not authorize exceptions', () => {
  for (const approved of ['what is wanted', 'intent']) {
    const ledgerText = approvalLedger('## Approved\nartifact: x').replace('approved: meaning', `approved: ${approved}`);
    assert.equal(exceptionContextOf({ledgerText, planText: makeChange(), slots: {}}).exceptions.phase, 'preview', approved);
  }
});

test('a task writing only agent instructions takes a planner slot with no exception; code above the ceiling still needs one', () => {
  const gatesConfig = readGatesConfigFromText(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8')).config;
  const slot = model => ({provider: 'pi', model, thinking: 'medium'});
  const slots = {executor: slot('small'), 'strong-executor': slot('small'), 'medium.planner': slot('large')};
  const planOf = (write, profile) => parsePlan(makeChange({tasks: baseTasks.replace('Write: `src/app.mjs`', `Write: ${write}`) + (profile ? `\nProfile: ${profile}: the work needs it` : '')}));
  const stops = (write, profile) => checkPlan(planOf(write, profile), {gatesConfig, ceiling: {slots, exceptions: {text: ''}}}).filter(x => /agent instructions|ceiling/.test(x));
  const instructions = '`govkit/cards/execute.md`, `docs/AGENTS.md`, `govkit/design.md`, `tests/TESTING.md`';
  assert.deepEqual(stops(instructions, 'medium.planner'), []);
  assert.deepEqual(stops(instructions, null), []);
  for (const profile of ['executor', 'strong-executor']) assert.match(stops(instructions, profile).join('|'), /only agent instructions, so name a planner tier/, String(profile));
  assert.match(stops('`src/app.mjs`', 'medium.planner').join('|'), /above the worker ceiling/);
  const mixed = '`govkit/cards/execute.md`, `src/app.mjs`';
  assert.match(stops(mixed, 'medium.planner').join('|'), /above the worker ceiling/);
  assert.match(planWarnings(planOf(mixed, 'executor'), gatesConfig).join('|'), /mixes agent instructions and other files/);
});
