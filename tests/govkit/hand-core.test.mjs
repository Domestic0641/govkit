// Everyday in-memory tests for pure packet composition and exception launch validation in hand-core.mjs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tasksPacket, validateExceptionLaunch} from '../../govkit/bin/lib/hand-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {parseGatesConfig} from '../../govkit/bin/lib/gates-core.mjs';

const GATES = parseGatesConfig({
  version: 2,
  instruction_surfaces: ['AGENTS.md', 'govkit/cards/'],
  protected_surfaces: {prefixes: ['capabilities/'], capability_deltas_always_protected: true},
  thresholds: {
    research: {inline_read_budget: {max_lines: 120, tools: ['read']}, inline_max_min_risk_openness: 'low'},
    execution: {worker_max_tasks: 2, loop_min_tasks: 4, in_context_verify: 'command', in_context_require_unprotected: true},
    diff_isolation: {in_context_max_lines: 50, in_context_max_files: 3, in_context_max_hunks: 3, worker_max_lines: 300, worker_max_files: 10, worker_max_hunks: 15},
    auto_merge: {max_risk: 'low', max_openness: 'low', max_reach: 'low'},
  },
  ratchet: {monotonic: true, tier_order: ['low', 'middle', 'high'], escalation_order: ['low', 'middle', 'high']},
});

const CHANGE_TEXT = ({extraTasks = '', task1Write = '`src/a.mjs`', task1Where = 'a worker', exceptions = '- task 1: (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning'} = {}) => `# Intent

Items: alpha

## Purpose
Keep hand-core pure and exact.

## Capability deltas
- none: refactor only

## Ratings & models
Risk: middle
Openness: low
Reach: middle

# Plan

## Executive summary
- Split packet and exception helpers.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Core | hand-core.mjs | Split helpers |

## Decisions
- Keep pure decisions in hand-core.mjs.

## Execution exceptions
${exceptions}

## Actions that need a yes
- none: branch-only

## Tasks

### Tests
- V1 [suite everyday] Pure packet check · regression · fast · cheaper: no git · task 1
- V2 [suite everyday] Multi-task check · regression · fast · cheaper: no git · task 2

### Documentation
- none, because internal.

### 1. Edit alpha
Realizes: What changes where; Decisions
Write: ${task1Write}
Read: \`docs/a.md\`
Verify: command
Actions: none
- 1.1 ${task1Write}: update
Proof: \`node --test tests/a.test.mjs\` exits 0
Where: ${task1Where}
Profile: executor: simple edit${extraTasks}`;

const TASK_2_BLOCK = `

### 2. Edit beta
Realizes: What changes where
Write: \`src/b.mjs\`
Read: \`docs/b.md\`
Verify: command
Actions: none
- 2.1 \`src/b.mjs\`: update
Proof: \`node --test tests/b.test.mjs\` exits 0
Where: a worker`;

const TASK_3_INSTR_BLOCK = `

### 3. Update agent rules
Realizes: What changes where
Write: \`AGENTS.md\`
Read: none
Verify: command
Actions: none
- 3.1 \`AGENTS.md\`: tighten rule
Proof: \`test -s AGENTS.md\` exits 0
Where: a worker`;

const entryRaw = ({number = 1, kind, route, extra = '', body = '', authority = 'yes, approved'}) => [
  `entry: ${number}`,
  `kind: ${kind}`,
  'record: plan-ledger',
  'plan: p1',
  'action: execute',
  `route: ${route}`,
  'date: 2026-12-29',
  'session: s1',
  'base: abc1234',
  `authority: ${authority}`,
  'summary: test entry',
  ...(extra ? [extra] : []),
  '',
  body,
].join('\n');

const baseOpts = (overrides = {}) => {
  const text = overrides.text ?? CHANGE_TEXT();
  return {
    text,
    plan: parsePlan(text),
    tasks: [1],
    commit: 'deadbeef',
    ledgerText: '',
    drafted: [],
    gatesConfig: GATES,
    pendingCount: 1,
    reopenedTasks: [],
    freshWarmTasks: [],
    quickCheck: null,
    findingIds: null,
    ...overrides,
  };
};

test('tasksPacket builds single-task packet with terms, meaning, quick check, plan-review notes, and proof terms', () => {
  const ledgerText = entryRaw({
    number: 1,
    kind: 'plan-review',
    route: 'passed',
    body: '## Findings\n- [note] check edge case',
  });
  const pkt = tasksPacket(baseOpts({ledgerText, quickCheck: ['node', 'tools/check.mjs', '--quick']}));
  assert.deepEqual(pkt.numbers, [1]);
  assert.equal(pkt.isFixRound, false);
  assert.equal(pkt.reviewEntry, null);
  assert.equal(pkt.instructions, false);
  assert.equal(pkt.taskProfile.name, 'executor');
  assert.equal(pkt.assignment.commit, 'deadbeef');
  const terms = pkt.inputs.find(i => i.heading === 'The terms of task 1')?.body ?? '';
  assert.match(terms, /- Command: `node --test tests\/a\.test\.mjs`/);
  assert.match(terms, /- Expected: exits 0/);
  assert.match(terms, /- Write: src\/a\.mjs/);
  assert.match(terms, /- Read: docs\/a\.md/);
  assert.match(terms, /- Quick check: `node tools\/check\.mjs --quick`/);
  assert.match(terms, /- V1 \[suite everyday\]/);
  assert.ok(pkt.inputs.some(i => i.heading === 'Meaning: What changes where'));
  assert.ok(pkt.inputs.some(i => i.heading === 'Meaning: Decisions'));
  assert.match(pkt.inputs.find(i => i.heading === 'Notes from the plan review')?.body ?? '', /Entry 1: - \[note\] check edge case/);
});

test('tasksPacket omits quick check for markdown-only Write lists', () => {
  const text = CHANGE_TEXT({task1Write: '`README.md`'});
  const pkt = tasksPacket(baseOpts({text, quickCheck: 'node tools/check.mjs --quick'}));
  const terms = pkt.inputs.find(i => i.heading === 'The terms of task 1')?.body ?? '';
  assert.doesNotMatch(terms, /Quick check:/);
});

test('tasksPacket refuses missing, null, unknown, batch-without-fix, and planner-only tasks in order', () => {
  const text = CHANGE_TEXT({extraTasks: TASK_2_BLOCK});
  assert.throws(() => tasksPacket(baseOpts({text, tasks: undefined})), /give --tasks/);
  assert.throws(() => tasksPacket(baseOpts({text, tasks: null})), /--tasks takes task numbers/);
  // Missing task number takes precedence over the batch refusal.
  assert.throws(() => tasksPacket(baseOpts({text, tasks: [1, 99]})), /no task 99/);
  assert.throws(() => tasksPacket(baseOpts({text, tasks: [1, 2]})), /are a batch/);
  const hereText = CHANGE_TEXT({task1Where: 'here: low'});
  assert.throws(() => tasksPacket(baseOpts({text: hereText, tasks: [1]})), /names its Where line as here/);
});

const bodyOf = (pkt, heading) => pkt.inputs.find(i => (heading instanceof RegExp ? heading.test(i.heading) : i.heading === heading))?.body ?? '';

test('tasksPacket merges delivery fix batches, picks highest profile, and carries earlier direction', () => {
  const text = CHANGE_TEXT({extraTasks: TASK_2_BLOCK});
  const ledgerText = [
    entryRaw({
      number: 1,
      kind: 'evidence',
      route: 'delivered',
      extra: 'task: 1\noutcome: partly done',
      body: '## Direction\n> finish the helper\n\n## Done\nstarted',
    }),
    entryRaw({
      number: 2,
      kind: 'delivery-review',
      route: 'findings',
      body: [
        '## Findings',
        '- [open] result: src/a.mjs:1 wrong filter · in use: bad list · instead: filter by id',
        '- [open] result: src/b.mjs:1 wrong merge · in use: dropped path · instead: merge both',
        '- [note] minor wording note',
      ].join('\n'),
    }),
  ].join('\n\n---\n\n');
  const pkt = tasksPacket(baseOpts({text, tasks: [1, 2], ledgerText, pendingCount: 2, reopenedTasks: [1, 2]}));
  assert.equal(pkt.isFixRound, true);
  assert.equal(pkt.reviewEntry, 2);
  assert.deepEqual(pkt.assignment.write, ['src/a.mjs', 'src/b.mjs']);
  assert.deepEqual(pkt.assignment.read, ['docs/a.md', 'docs/b.md']);
  // Task 2 has no Profile line so it defaults to strong-executor, outranking task 1's executor.
  assert.equal(pkt.taskProfile.name, 'strong-executor');
  const terms = bodyOf(pkt, 'The terms of tasks 1,2');
  assert.match(terms, /Task 1 command:/);
  assert.match(terms, /Task 2 command:/);
  const fixBody = bodyOf(pkt, 'Delivery review entry 2: the lines to fix');
  assert.match(fixBody, /wrong filter/);
  assert.match(fixBody, /wrong merge/);
  assert.doesNotMatch(fixBody, /minor wording note/);
  assert.match(bodyOf(pkt, /notes \(for context only/), /minor wording note/);
  assert.match(bodyOf(pkt, "The planner's direction"), /finish the helper/);
  assert.match(bodyOf(pkt, 'The earlier result of task 1'), /This task was started before/);
});

test('tasksPacket refuses mixed instruction/code batch and accepts instruction-only task', () => {
  const mixedText = CHANGE_TEXT({extraTasks: TASK_3_INSTR_BLOCK});
  const ledgerText = entryRaw({
    number: 1,
    kind: 'delivery-review',
    route: 'findings',
    body: '## Findings\n- [open] result: src/a.mjs:1 fault · in use: bad · instead: fix\n- [open] result: AGENTS.md:1 rule · in use: bad · instead: fix',
  });
  assert.throws(
    () => tasksPacket(baseOpts({text: mixedText, tasks: [1, 3], ledgerText, pendingCount: 2})),
    /mix agent-instruction tasks with code tasks/,
  );
  const instrOnly = tasksPacket(baseOpts({text: mixedText, tasks: [3], ledgerText, pendingCount: 1, findingIds: ['1.2']}));
  assert.equal(instrOnly.instructions, true);
  assert.equal(instrOnly.isFixRound, true);
});

test('tasksPacket filters delivery findings by per-task findingIds and status on directed/plain retries', () => {
  const text = CHANGE_TEXT({extraTasks: TASK_2_BLOCK});
  const ledgerText = entryRaw({
    number: 3,
    kind: 'delivery-review',
    route: 'findings',
    body: [
      '## Findings',
      '- [open] result: src/a.mjs:1 task 1 open · in use: bad · instead: fix',
      '- [corrected] result: src/a.mjs:2 task 1 touches delivery · touches: delivery · elsewhere: checked',
      '- [accepted] result: src/a.mjs:3 accepted limit · owner: leave it',
      '- [open] result: src/b.mjs:1 task 2 open · in use: bad · instead: fix',
      '- [note] context only note',
    ].join('\n'),
  });
  // Directed retry for task 1 keeps only task 1's finding IDs.
  const directed = tasksPacket(baseOpts({text, tasks: [1], ledgerText, findingIds: ['3.1', '3.2']}));
  const dirFix = directed.inputs.find(i => i.heading === 'Delivery review entry 3: the lines to fix')?.body ?? '';
  assert.match(dirFix, /task 1 open/);
  assert.match(dirFix, /task 1 touches delivery/);
  assert.doesNotMatch(dirFix, /task 2 open/);
  assert.doesNotMatch(dirFix, /accepted limit/);
  assert.doesNotMatch(dirFix, /context only note/);
  // Plain retry with an accepted ID in findingIds still excludes accepted findings.
  const retry = tasksPacket(baseOpts({text, tasks: [1, 2], ledgerText, pendingCount: 2, findingIds: ['3.1', '3.3', '3.4']}));
  const retryFix = retry.inputs.find(i => i.heading === 'Delivery review entry 3: the lines to fix')?.body ?? '';
  assert.match(retryFix, /task 1 open/);
  assert.match(retryFix, /task 2 open/);
  assert.doesNotMatch(retryFix, /accepted limit/);
});

const approvalEntry = ({kind = 'approval', route = 'plan approved', approved = 'meaning', authority = 'yes, approved', body}) =>
  parseLedger(entryRaw({number: 1, kind, route, authority, extra: approved === null ? '' : `approved: ${approved}`, body})).entries[0];

const validLaunch = (overrides = {}) => ({
  unit: 'tasks',
  task: 1,
  taskHash: 'hash-task-1',
  provider: 'pi',
  model: 'claude-bridge/claude-opus-5-5',
  effort: 'high',
  ...overrides,
});

test('validateExceptionLaunch accepts valid approval and rejects bad targets, approvals, and mismatched exceptions', () => {
  const headPlanText = CHANGE_TEXT();
  const hashes = hashSections(headPlanText);
  const validBody = `## Approved\nartifact: plans/p1/change.md\nplan.exceptions: ${hashes.plan.exceptions}`;
  const entry = approvalEntry({body: validBody});

  const ok = validateExceptionLaunch({launch: validLaunch(), entry, approvalCommit: 'c123', apTaskHash: 'hash-task-1', headPlanText});
  assert.deepEqual(ok, {ok: true, ownerWords: 'yes, approved', approvalCommit: 'c123', exceptionsHash: hashes.plan.exceptions});

  // Target validation
  assert.match(validateExceptionLaunch({launch: null, entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /only task launches/);
  assert.match(validateExceptionLaunch({launch: validLaunch({unit: 'research'}), entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /only task launches/);
  assert.match(validateExceptionLaunch({launch: validLaunch({task: 0}), entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /valid task number/);
  assert.match(validateExceptionLaunch({launch: validLaunch({taskHash: ''}), entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /no taskHash/);
  assert.match(validateExceptionLaunch({launch: validLaunch({effort: ' '}), entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /resolved provider, model and effort/);

  // Approval validation
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry: null, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /no approval entry/);
  const singleHand = approvalEntry({kind: 'owner-answer', route: 'single-hand exception', body: '- hand: tasks-1'});
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry: singleHand, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /cannot be replayed/);
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry: approvalEntry({kind: 'plan-review', approved: null, body: validBody}), approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /does not authorize/);
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry: approvalEntry({route: 'findings', body: validBody}), approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /route "findings"/);
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry: approvalEntry({approved: 'intent', body: validBody}), approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /planning-only/);
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry: approvalEntry({authority: '  ', body: validBody}), approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /no owner authority words/);
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry, approvalCommit: ' ', apTaskHash: 'h', headPlanText}).why, /no committed approvalCommit/);
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry, approvalCommit: 'c123', apTaskHash: null, headPlanText}).why, /absent at approval commit/);

  // Plan & exception match validation
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText: 'not a valid plan'}).why, /cannot be parsed/);
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry: approvalEntry({body: '## Approved\nartifact: x'}), approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /no plan\.exceptions hash/);
  const changed = CHANGE_TEXT({exceptions: '- task 1: (pi, claude-bridge/claude-opus-5-5, high) — changed reason'});
  assert.match(validateExceptionLaunch({launch: validLaunch(), entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText: changed}).why, /changed since approval/);
  assert.match(validateExceptionLaunch({launch: validLaunch({model: 'other-model'}), entry, approvalCommit: 'c123', apTaskHash: 'h', headPlanText}).why, /no structured execution exception covers/);
});
