import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {assembleChange} from '../../govkit/bin/lib/change-artifact.mjs';
import {hashSections, hashExecutionExceptions} from '../../govkit/bin/lib/section-hash.mjs';
import {validateExceptionLaunch, exceptionContextOf, tasksPacket, pinnedProblemOf} from '../../govkit/bin/lib/hand-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';

const gatesConfig = readGatesConfigFromText(readFileSync(new URL('../../govkit/config/gates.yaml', import.meta.url), 'utf8')).config;

const sha1 = s => createHash('sha1').update(String(s)).digest('hex');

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
- Unit test · regression · fast · task 1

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
  assembleChange({intent, plan: `${meaning}\n\n${tasks}`, delivery});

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
  const taskHash = sha1(task1BlockText);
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

test('validateExceptionLaunch rejects prose-only matches without structured tuple or plan.exceptions hash', () => {
  const headPlanText = makeChange({meaning: basePlanMeaning.replace('- task 1: (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning', '- none')});
  const taskHash = sha1(task1BlockText);
  const entry = makeEntry({
    body: 'Approved task 1 with claude-bridge/claude-opus-5-5 high.',
  });

  const res = validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry,
    approvalCommit: 'commit-123',
    apTaskHash: taskHash,
    headPlanText,
  });
  assert.equal(res.ok, false);
});

test('validateExceptionLaunch rejects planning-only approval (what is wanted) and findings/review entries', () => {
  const headPlanText = makeChange();
  const hashes = hashSections(headPlanText);
  const taskHash = sha1(task1BlockText);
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

test('validateExceptionLaunch rejects wrong scope (task, provider, model, effort, unit) and single-hand replay', () => {
  const headPlanText = makeChange();
  const hashes = hashSections(headPlanText);
  const taskHash = sha1(task1BlockText);
  const entry = makeEntry({
    body: [
      '## Approved',
      'artifact: plans/p1/change.md',
      `plan.exceptions: ${hashes.plan.exceptions}`,
    ].join('\n'),
  });

  // Wrong task
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 2, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);

  // Wrong provider
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'anthropic', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);

  // Wrong model
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/other', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);

  // Wrong effort
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'xhigh'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);

  // Wrong unit
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'research', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);

  // Single-hand replay (owner-answer)
  const singleHand = makeEntry({
    kind: 'owner-answer',
    route: 'single-hand exception',
    approved: null,
    body: [
      '## Rounds answered',
      '- none: single-hand execution exception',
      '- hand: tasks-20261217120000',
      '- unit: tasks',
      '- task: 1',
      '- provider: pi',
      '- model: claude-bridge/claude-opus-5-5',
      '- effort: high',
    ].join('\n'),
  });
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry: singleHand, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText,
  }).ok, false);
});

test('validateExceptionLaunch invalidates on task or exception edits without invalidating # Intent', () => {
  const original = makeChange();
  const hashes = hashSections(original);
  const taskHash = sha1(task1BlockText);
  const entry = makeEntry({
    body: [
      '## Approved',
      'artifact: plans/p1/change.md',
      `intent: ${hashes.intent}`,
      `plan.exceptions: ${hashes.plan.exceptions}`,
    ].join('\n'),
  });

  // Task changed -> rejected, while # Intent hash is unchanged
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash: sha1(task1BlockText + '\nextra'), provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText: original,
  }).ok, false);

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

  // # Delivery edited -> # Intent and plan.exceptions remain valid, and task pin is unaffected
  const withDelivery = makeChange({delivery: '## Diff summary\n- src/app.mjs'});
  assert.equal(hashSections(withDelivery).intent, hashes.intent);
  assert.equal(validateExceptionLaunch({
    launch: {unit: 'tasks', task: 1, taskHash, provider: 'pi', model: 'claude-bridge/claude-opus-5-5', effort: 'high'},
    entry, approvalCommit: 'commit-123', apTaskHash: taskHash, headPlanText: withDelivery,
  }).ok, true);

  const pkt = tasksPacket({
    text: original,
    plan: parsePlan(original),
    tasks: [1],
    commit: 'c1',
    gatesConfig,
    pendingCount: 1,
    reopenedTasks: [],
    freshWarmTasks: [],
  }, {sha1});
  const emptySnap = {index: {}, worktree: {}};
  const resultText = [
    'entry: 1',
    'kind: evidence',
    'record: plan-ledger',
    'plan: p1',
    'action: execute',
    'route: pending',
    'date: 2026-12-17',
    'session: s1',
    'base: c1',
    'summary: done',
    'task: 1',
    'outcome: done',
    'worker: w1',
    '',
    '## Proof observed',
    `- Command: ${pkt.assignment.proof.command}`,
    `- Expected: ${pkt.assignment.proof.expected}`,
  ].join('\n');
  assert.equal(pinnedProblemOf({h: {head: 'c1', assignment: {...pkt.assignment, snapshot: emptySnap}}, text: resultText}, {
    head: () => 'c1',
    planText: () => withDelivery,
    snapshot: () => emptySnap,
    sha1,
  }), null);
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

test('exceptionContextOf: a planning-only approval does not authorize exceptions', () => {
  const ledgerText = approvalLedger('## Approved\nartifact: x').replace('approved: meaning', 'approved: what is wanted');
  assert.equal(exceptionContextOf({ledgerText, planText: makeChange(), slots: {}}).exceptions.phase, 'preview');
});
