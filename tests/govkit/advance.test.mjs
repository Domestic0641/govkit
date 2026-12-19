// Tests for `govkit advance <name>`: trusted policy binding, non-bypass guards, trailers, idempotent dispatch, and real-git CLI smoke test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {advance, oneLineGateTrace} from '../../govkit/bin/lib/advance.mjs';
import {accepted} from '../../govkit/bin/lib/complete.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {draftDir} from '../../govkit/bin/lib/action.mjs';
import {next, start, open, route as realRoute, followsOf} from '../../govkit/bin/lib/action.mjs';
import {hold} from '../../govkit/bin/lib/level.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';
import {parseGateTrailers} from '../../govkit/bin/lib/gates-core.mjs';
import {freshDecision} from '../../govkit/bin/lib/deliver-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {recordNew, recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {inRepo, built, git, ctx, kitRoot, KIT, NOLAUNCH, seed, approveIntent, openChange, firstLook, draftChecked, writeItem, itemBody, fill, read, refused, CHANGE_PLAN as RAW_CHANGE_PLAN, route} from './fixtures.mjs';
import {draftsIn, execute, passDeliveryReview} from './flow.mjs';

const CHANGE_PLAN = (name = 'p1', items = ['alpha']) => RAW_CHANGE_PLAN(name, items, `Items: ${items.join(', ')}\n\nA sample intent.`);

function seedTrustedGates(repo, transform = x => x) {
  const dir = join(repo, 'govkit', 'config'), file = join(dir, 'gates.yaml');
  mkdirSync(dir, {recursive: true});
  const text = transform(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8'));
  writeFileSync(file, text);
  git(repo, 'add', 'govkit/config/gates.yaml');
  git(repo, 'commit', '-q', '-m', 'seed trusted gates.yaml');
  return file;
}

function setupOpenPlan(repo, {name = 'p1', risk = 'middle', openness = 'low', reach = 'low', simple = false, files = ['src/a.js'], modelsLine = 'planner=middle.planner, worker=executor', where = 'a worker', proof = null, smoke = null, write = null, written = false} = {}) {
  seed(repo);
  seedTrustedGates(repo);
  approveIntent(repo, {name: 'p0'});
  const c = ctx(repo, {GOVKIT_SESSION: 's1'});
  start(c, {action: 'planning', name});
  firstLook(c, name);
  const wt = openChange(c, {name, items: 'alpha', format: 'change.md'}).worktree;
  const planPath = join(wt, 'plans', name, 'change.md');
  let plan = CHANGE_PLAN(name, ['alpha']);
  if (/^here:/i.test(where)) {
    plan = plan.replace('# Plan', '## Capability deltas\n\nnone\n\n# Plan');
  }
  const ratingBlock = [
    '## Ratings & models',
    '',
    `Risk: ${risk}: test`,
    `Openness: ${openness}: test`,
    `Reach: ${reach}: test`,
    ...(simple ? ['Path: simple: owner yes'] : []),
    ...(modelsLine ? [`Models: ${modelsLine}`] : []),
    '',
  ].join('\n');
  const extra = files.filter(f => !['README.md', 'search.txt'].includes(f));
  const parts = `## Parts affected\n\n- \`README.md\`: test part · used by: tests\n- \`new: search.txt\`: test part · used by: tests\n${extra.map(f => `- \`new: ${f}\`: test part · used by: tests\n`).join('')}- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n`;
  plan = plan.replace(/^Review:.*\nWhy:.*\n?/m, '')
    .replace('# Plan', `${ratingBlock}# Plan`)
    .replace('## Simpler alternatives considered', parts + '## Simpler alternatives considered')
    .replaceAll('Where: here', /^here:/i.test(where) ? `Verify: command\nWhere: ${where}` : `Where: ${where}`);
  if (extra.length) {
    plan = plan.replace(/^Write:.*$/m, `Write: \`README.md\` \`new: search.txt\` ${extra.map(f => `\`new: ${f}\``).join(' ')}`);
  }
  if (proof) {
    plan = plan.replace(/^Proof:.*$/m, proof);
  }
  if (write) plan = plan.replace(/^Write:.*$/m, `Write: ${write}`).replace(/^- 1\.1 .*$/m, `- 1.1 ${write}: the file is made`).replace(/^- 1\.2 .*\n/m, '');
  if (smoke) plan = plan.replace('## Simpler alternatives considered', `## Smoke\n\n${smoke}\n\n## Simpler alternatives considered`);
  writeFileSync(planPath, plan);
  const d = draftsIn(wt, name);
  fill(join(d, 'plan-ledger.approval.md'));
  fill(join(d, 'governance-ledger.approval.md'));
  if (written) {
    route(ctx(wt), {action: 'planning', name, route: 'plan written', check: true});
    route(ctx(wt), {action: 'planning', name, route: 'plan written', owner: 'yes'});
  }
  return {wt, d, planPath};
}
const openPlan = (repo, opts = {}) => built(repo, setupOpenPlan, opts);

test('advance: trusted gates.yaml passed into followsOf, weaker branch edit ignored, and invalid config fails closed', () => inRepo(repo => {
  const {wt} = openPlan(repo, {risk: 'middle', openness: 'low', reach: 'low'});
  const loaded = loadGatesConfig(repo, {kitRoot});
  const fol = followsOf(read(join(wt, 'plans/p1/change.md')), false, false, loaded.config);
  assert.ok(fol.gates && fol.gates.byGate[3].mode === 'required');

  // Weaker edit on change branch is ignored
  mkdirSync(join(wt, 'govkit', 'config'), {recursive: true});
  writeFileSync(join(wt, 'govkit', 'config', 'gates.yaml'), readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8').replace(/in_context_max_lines:\s*\d+/, 'in_context_max_lines: 9999'));
  git(wt, 'add', 'govkit/config/gates.yaml');
  git(wt, 'commit', '-q', '-m', 'weaker branch gates');
  const check = advance(ctx(wt), 'p1', {check: true});
  assert.equal(check.digest, loaded.digest);
  assert.match(check.output, /^Gates \[sha256:/);

  // Invalid config on trusted main fails closed
  const mainGates = join(repo, 'govkit', 'config', 'gates.yaml');
  writeFileSync(mainGates, 'version: 99\n');
  git(repo, 'add', 'govkit/config/gates.yaml');
  git(repo, 'commit', '-q', '-m', 'invalid trusted gates');
  assert.throws(() => advance(ctx(wt), 'p1', {check: true}), /Invalid gates config/i);
}));

test('advance: manual rating and model tampering refused across advance and route', () => inRepo(repo => {
  const {wt, planPath} = openPlan(repo, {risk: 'middle', openness: 'low', reach: 'low', written: true});
  start(ctx(wt), {action: 'plan-review', name: 'p1'});

  // Tamper Risk lower without `govkit level`
  const original = read(planPath);
  writeFileSync(planPath, original.replace(/^Risk: middle:.*$/m, 'Risk: low: tampered'));
  refused('rating-lowered', () => advance(ctx(wt), 'p1', {check: true}), 'stop');
  refused('rating-lowered', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}), 'stop');

  // Restore Risk, tamper Models: without `govkit models set`
  writeFileSync(planPath, original.replace(/^Models:.*$/m, 'Models: planner=low.planner, worker=executor'));
  refused('model-tampered', () => advance(ctx(wt), 'p1', {check: true}), 'stop');
  refused('model-tampered', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}), 'stop');
}));

test('advance: # Intent scope invalidation, open-finding block, and hold/review/proof non-bypass', () => inRepo(repo => {
  const {wt, planPath} = openPlan(repo, {risk: 'middle', openness: 'low', reach: 'low', written: true});
  start(ctx(wt), {action: 'plan-review', name: 'p1'});

  // # Intent scope invalidation
  const original = read(planPath);
  writeFileSync(planPath, original.replace(/^Items:.*$/m, 'Items: alpha, beta'));
  refused('intent-scope-changed', () => advance(ctx(wt), 'p1', {check: true}), 'owner-action');
  writeFileSync(planPath, original);

  // Hold non-bypass
  hold(ctx(wt), {name: 'p1', go: false, owner: 'hold it'});
  refused('held', () => advance(ctx(wt), 'p1', {check: true}), 'stop');
  hold(ctx(wt), {name: 'p1', go: true, owner: 'go ahead'});

  // Open-finding block across advance and compatibility routes
  const ledgerPath = join(wt, 'plans', 'p1', 'ledger.md');
  writeFileSync(ledgerPath, read(ledgerPath) + '\n- [open] missing edge case · evidence: test · touches: tasks\n');
  refused('open-findings', () => advance(ctx(wt), 'p1', {check: true}), 'stop');
  refused('open-findings', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}), 'stop');
}));

test('advance: protected floor, late diff expansion ratchet, and valid trusted policy change invalidation', () => inRepo(repo => {
  // Low ratings touching protected prefix govkit/ -> protected floor blocks G3 skip & G7 auto-merge
  const {wt} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: ['govkit/foo.mjs']});
  const checkProtected = advance(ctx(wt), 'p1', {check: true});
  assert.equal(checkProtected.verdict.protectedSurface.protected, true);
  assert.equal(checkProtected.verdict.byGate[3].mode, 'required');
  assert.equal(checkProtected.verdict.byGate[7].mode, 'owner-accept');

  // Late diff expansion (> 40 lines) ratchets G5 isolated=true
  mkdirSync(join(wt, 'src'), {recursive: true});
  writeFileSync(join(wt, 'src', 'big.js'), Array.from({length: 55}, (_, i) => `export const x${i} = ${i};`).join('\n') + '\n');
  git(wt, 'add', 'src/big.js');
  git(wt, 'commit', '-q', '-m', 'expand diff');
  const checkExpanded = advance(ctx(wt), 'p1', {check: true});
  assert.equal(checkExpanded.verdict.byGate[5].isolated, true);
  assert.equal(checkExpanded.verdict.byGate[5].mode, 'worker');

  // Valid trusted policy change invalidates prior advance state
  const statePath = join(wt, '.govkit', 'hand', 'advance-p1.json');
  mkdirSync(join(wt, '.govkit', 'hand'), {recursive: true});
  writeFileSync(statePath, JSON.stringify({plan: 'p1', policyDigest: checkExpanded.digest, phase: 'dispatched', action: 'plan-review', handId: 'h1'}));
  seedTrustedGates(repo, t => t.replace(/in_context_max_lines:\s*\d+/, 'in_context_max_lines: 60'));
  const afterPolicy = advance(ctx(wt), 'p1', {check: true});
  assert.equal(afterPolicy.policyChanged, true);
  assert.notEqual(afterPolicy.digest, checkExpanded.digest);
}));

test('advance: idempotent restart before dispatch AND after dispatch, plus cross-command agreement', () => inRepo(repo => {
  const {wt} = openPlan(repo, {risk: 'middle', openness: 'low', reach: 'low', written: true});
  start(ctx(wt), {action: 'plan-review', name: 'p1'});

  // Cross-command agreement: next agrees plan-review is next
  const nx = next(ctx(wt), {name: 'p1'});
  assert.match(nx.output, /plan-review/);

  // Before dispatch crash state: phase='dispatching', handId=null -> advance dispatches cleanly once
  const stateDir = join(wt, '.govkit', 'hand');
  mkdirSync(stateDir, {recursive: true});
  writeFileSync(join(stateDir, 'advance-p1.json'), JSON.stringify({
    plan: 'p1',
    policyDigest: loadGatesConfig(repo, {kitRoot}).digest,
    phase: 'dispatching',
    gate: 3,
    action: 'plan-review',
    handId: null,
  }));

  // Use fake launcher? With NOLAUNCH, hand() throws if no launcher, so simulate a real hand record for after-dispatch recovery
  // and verify before-dispatch proceeds into hand() (which attempts dispatch instead of reusing null).
  assert.throws(() => advance(ctx(wt), 'p1'), /no launcher|launcher|hand/i);

  // After dispatch: an existing hand record in .govkit/hand/<id>/hand.json is reused idempotently without calling hand() again
  const handId = 'plan-review-20261217000001';
  mkdirSync(join(stateDir, handId), {recursive: true});
  writeFileSync(join(stateDir, handId, 'hand.json'), JSON.stringify({
    id: handId,
    plan: 'p1',
    target: 'plan p1',
    action: 'plan-review',
    unit: 'plan-review',
    state: 'running',
    started: new Date().toISOString(),
  }));
  writeFileSync(join(stateDir, 'advance-p1.json'), JSON.stringify({
    plan: 'p1',
    policyDigest: loadGatesConfig(repo, {kitRoot}).digest,
    phase: 'dispatched',
    gate: 3,
    action: 'plan-review',
    handId,
  }));
  const reused = advance(ctx(wt), 'p1');
  assert.equal(reused.reused, true);
  assert.equal(reused.handId, handId);
  assert.match(reused.output, /reused existing plan-review hand/);
}));

test('advance: real non-mocked CLI smoke run in temp git repo (git commit, interpret-trailers, merge, cleanup)', () => {
  const repo = mkdtempSync(join(tmpdir(), 'govkit-advance-smoke-'));
  try {
    git(repo, 'init', '-q', '-b', 'main');
    git(repo, 'config', 'user.name', 'Smoke Test');
    git(repo, 'config', 'user.email', 'smoke@example.com');
    writeFileSync(join(repo, 'README.md'), 'hello\n');
    git(repo, 'add', '-A');
    git(repo, 'commit', '-q', '-m', 'init');

    const {wt} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'a worker', written: true});

    // Deliver task 1 + evidence + deliver-check + delivery-review: passed
    execute(wt, 'p1', {'search.txt': 'done\n'});
    passDeliveryReview(wt, 'p1');

    // Real non-mocked CLI invocation: `node govkit/bin/govkit.mjs advance p1`
    const out = execFileSync('node', [KIT, 'advance', 'p1'], {cwd: wt, env: NOLAUNCH, encoding: 'utf8'});
    assert.match(out, /^Gates \[sha256:[0-9a-f]{12}\]: .*G3=pass\(skipped\).*G7=pass\(auto-merge\)/);

    // Verify real git interpret-trailers + Govkit-Gate trailers on main merge history
    const log = git(repo, 'log', '-n', '5', '--format=%B', 'main');
    assert.match(log, /Govkit-Gate: gate=7 status=pass mode=auto-merge/);
    const parsed = parseGateTrailers(log);
    assert.ok(parsed.some(tr => tr.gate === 7 && tr.status === 'pass' && tr.mode === 'auto-merge'));
  } finally {
    rmSync(repo, {recursive: true, force: true});
    assert.equal(existsSync(repo), false, 'temp repo must be removed on exit');
  }
});

test('advance: no-review path end-to-end (missing/failed/stale proof, changed Intent, then clean auto-merge)', () => inRepo(repo => {
  const proof = 'Proof: `test "$(cat search.txt)" = "pass"` passes when search.txt is pass.';
  const {wt} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt', proof, written: true});

  // Before execution: in-context mode ready
  const readyExec = advance(ctx(wt), 'p1');
  assert.equal(readyExec.mode, 'in-context');

  // Execute in-context (this session) with failing content
  execute(wt, 'p1', {'search.txt': 'fail\n'}, 'no', 'this session');

  // 1. Missing proof -> refused (retry-safe), no delivery-review dispatched
  refused('gate-failed', () => advance(ctx(wt), 'p1'), 'retry-safe');

  // 2. Failed proof -> refused (stop), distinct from escalation
  const failRun = deliverCheckCommand(ctx(wt), {name: 'p1'});
  assert.equal(failRun.dc.verdicts.tasks[1], 'failed');
  refused('gate-failed', () => advance(ctx(wt), 'p1'), 'stop');

  // 3. Passing proof made stale by policy change, changed # Intent, then fresh deliver-check -> no-review auto-merge
  inRepo(repo2 => {
    const {wt: wt2, planPath: planPath2} = openPlan(repo2, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt', proof, written: true});
    execute(wt2, 'p1', {'search.txt': 'pass\n'}, 'no', 'this session');
    const passRun = deliverCheckCommand(ctx(wt2), {name: 'p1'});
    assert.equal(passRun.dc.verdicts.tasks[1], 'passed');

    // Stale proof after trusted policy digest changes -> refused (retry-safe)
    seedTrustedGates(repo2, t => t.replace(/in_context_max_lines:\s*\d+/, 'in_context_max_lines: 45'));
    refused('gate-failed', () => advance(ctx(wt2), 'p1'), 'retry-safe');

    // Changed # Intent -> refused (owner-action)
    const currentPlan = read(planPath2);
    writeFileSync(planPath2, currentPlan.replace(/^Items:.*$/m, 'Items: alpha, beta'));
    refused('intent-scope-changed', () => advance(ctx(wt2), 'p1'), 'owner-action');
    writeFileSync(planPath2, currentPlan);

    // Fresh passing deliver-check -> no-review auto-merge succeeds
    const freshRun = deliverCheckCommand(ctx(wt2), {name: 'p1'});
    assert.equal(freshRun.dc.verdicts.tasks[1], 'passed');
    const done = advance(ctx(wt2), 'p1');
    assert.equal(done.completed, true);
    assert.equal(done.verdict.byGate[6].reviewerMode, 'none');
    assert.equal(done.verdict.byGate[7].mode, 'auto-merge');
  });
}));

test('advance: Gate 5 worker dispatch and idempotent reuse via evaluateTaskExecution', () => inRepo(repo => {
  const {wt} = openPlan(repo, {risk: 'middle', openness: 'low', reach: 'low', written: true});
  // Commit a passed plan-review trailer + ledger entry
  const revDir = draftsIn(wt, 'p1');
  start(ctx(wt), {action: 'plan-review', name: 'p1'});
  fill(join(revDir, 'plan-ledger.plan-review.md'), {extra: {summary: 'PLAN-REVIEW-MARK', reviewer: 'independent · test'}});
  git(wt, 'add', '-A');
  git(wt, 'commit', '--allow-empty', '-q', '-m', 'plan-review: passed (plan p1)\n\nGovkit-Action: plan-review\nGovkit-Route: passed\nGovkit-Target: plan p1\nGovkit-To: execute\n');

  const check = advance(ctx(wt), 'p1', {check: true});
  assert.equal(check.verdict.byGate[5].mode, 'worker');

  // First dispatch attempts hand() for unit=tasks (throws no-launcher after writing dispatching state)
  assert.throws(() => advance(ctx(wt), 'p1'), /no launcher|launcher|hand/i);
  const statePath = join(wt, '.govkit', 'hand', 'advance-p1.json');
  const st = JSON.parse(readFileSync(statePath, 'utf8'));
  assert.equal(st.gate, 5);
  assert.equal(st.action, 'execute');
  assert.equal(st.phase, 'dispatching');

  // Existing execute hand is reused idempotently
  const handId = 'tasks-20261218000001';
  mkdirSync(join(wt, '.govkit', 'hand', handId), {recursive: true});
  writeFileSync(join(wt, '.govkit', 'hand', handId, 'hand.json'), JSON.stringify({
    id: handId, plan: 'p1', target: 'plan p1', action: 'execute', unit: 'tasks', state: 'running', started: new Date().toISOString(),
  }));
  writeFileSync(statePath, JSON.stringify({...st, phase: 'dispatched', handId}));
  const reused = advance(ctx(wt), 'p1');
  assert.equal(reused.reused, true);
  assert.equal(reused.handId, handId);
}));

test('advance: idempotent isolated delivery-review dispatch blocking merge on oversized and unplanned low-risk edits', () => inRepo(repo => {
  // Case A: oversized low-risk edit (>50 diffLines) escalates Gate 6 to isolated delivery-review
  const {wt} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt', written: true});
  const bigBody = Array.from({length: 55}, (_, i) => `line ${i}`).join('\n') + '\n';
  execute(wt, 'p1', {'search.txt': bigBody}, 'no', 'this session');
  deliverCheckCommand(ctx(wt), {name: 'p1'});

  const check = advance(ctx(wt), 'p1', {check: true});
  assert.equal(check.verdict.byGate[5].isolated, true);
  assert.equal(check.verdict.byGate[6].reviewerMode, 'isolated');

  // Attempts isolated delivery-review dispatch (blocks merge)
  assert.throws(() => advance(ctx(wt), 'p1'), /no launcher|launcher|hand/i);
  const statePath = join(wt, '.govkit', 'hand', 'advance-p1.json');
  const st = JSON.parse(readFileSync(statePath, 'utf8'));
  assert.equal(st.gate, 6);
  assert.equal(st.action, 'delivery-review');

  // Idempotent reuse on restart, still blocking merge
  const handId = 'delivery-review-20261218000001';
  mkdirSync(join(wt, '.govkit', 'hand', handId), {recursive: true});
  writeFileSync(join(wt, '.govkit', 'hand', handId, 'hand.json'), JSON.stringify({
    id: handId, plan: 'p1', target: 'plan p1', action: 'delivery-review', unit: 'delivery-review', state: 'running', started: new Date().toISOString(),
  }));
  writeFileSync(statePath, JSON.stringify({...st, phase: 'dispatched', handId}));
  const reused = advance(ctx(wt), 'p1');
  assert.equal(reused.reused, true);
  assert.equal(reused.escalated, true);
  assert.equal(reused.completed, undefined);

  // Case B: unplanned low-risk edit also escalates to isolated delivery-review (not hard proof failure)
  inRepo(repo2 => {
    const {wt: wt2} = openPlan(repo2, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt', written: true});
    execute(wt2, 'p1', {'search.txt': 'ok\n', 'unplanned.txt': 'surprise\n'}, 'no', 'this session');
    deliverCheckCommand(ctx(wt2), {name: 'p1'});
    const checkUnplanned = advance(ctx(wt2), 'p1', {check: true});
    assert.ok(checkUnplanned.verdict.byGate[6].reasons.some(r => r.startsWith('excluded-edit-in-allowed-file:unplanned.txt')));
    assert.throws(() => advance(ctx(wt2), 'p1'), /no launcher|launcher|hand/i);
    const st2 = JSON.parse(readFileSync(join(wt2, '.govkit', 'hand', 'advance-p1.json'), 'utf8'));
    assert.equal(st2.gate, 6);
    assert.equal(st2.action, 'delivery-review');
    const handId2 = 'delivery-review-20261218000002';
    mkdirSync(join(wt2, '.govkit', 'hand', handId2), {recursive: true});
    writeFileSync(join(wt2, '.govkit', 'hand', handId2, 'hand.json'), JSON.stringify({
      id: handId2, plan: 'p1', target: 'plan p1', action: 'delivery-review', unit: 'delivery-review', state: 'running', started: new Date().toISOString(),
    }));
    writeFileSync(join(wt2, '.govkit', 'hand', 'advance-p1.json'), JSON.stringify({...st2, phase: 'dispatched', handId: handId2}));
    const reusedUnplanned = advance(ctx(wt2), 'p1');
    assert.equal(reusedUnplanned.reused, true);
    assert.equal(reusedUnplanned.escalated, true);
    assert.equal(reusedUnplanned.completed, undefined);
  });
}));

test('advance: Gate 7 vetoes in complete.mjs block auto-merge and stale/head-drift block even with owner', () => inRepo(repo => {
  const {wt} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt', written: true});
  execute(wt, 'p1', {'search.txt': 'ok\n'}, 'no', 'this session');
  passDeliveryReview(wt, 'p1');

  const t = targetOf('p1');
  const dir = draftDir(wt, t, 'open');
  const msg = 'completion: accepted (plan p1)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p1\nGovkit-To: integrated\n';

  // Manual scenario, waiver, and text-limit raise vetoes block auto-merge (owner-action)
  refused('gate-failed', () => accepted({...ctx(wt), gateSnapshot: {records: {manualScenariosPresent: true}}}, {t, entries: [], dir, started: null, message: msg}), 'owner-action');
  refused('gate-failed', () => accepted({...ctx(wt), gateSnapshot: {records: {waiverRequested: true}}}, {t, entries: [], dir, started: null, message: msg}), 'owner-action');
  refused('gate-failed', () => accepted({...ctx(wt), gateSnapshot: {records: {limitRaiseRequested: true}}}, {t, entries: [], dir, started: null, message: msg}), 'owner-action');

  // Stale proof and HEAD drift veto even with --owner
  refused('gate-failed', () => accepted({...ctx(wt), gateSnapshot: {staleProof: true}}, {t, entries: [], dir, started: null, message: msg, owner: 'yes merge it'}), 'retry-safe');
  refused('gate-failed', () => accepted({...ctx(wt), gateSnapshot: {expectedHead: '0000000000000000000000000000000000000000'}}, {t, entries: [], dir, started: null, message: msg, owner: 'yes merge it'}), 'retry-safe');

  // Open finding in ledger blocks completion
  const ledgerPath = join(wt, 'plans', 'p1', 'ledger.md');
  writeFileSync(ledgerPath, read(ledgerPath) + '\n- [open] unresolved issue · evidence: test · touches: delivery\n');
  git(wt, 'add', 'plans/p1/ledger.md');
  git(wt, 'commit', '-q', '-m', 'add open finding');
  refused('open-findings', () => accepted(ctx(wt), {t, entries: [], dir, started: null, message: msg}), 'retry-safe');
}));

test('advance: 2-task in-context plans preserve where for Gate 6 none eligibility and isolated escalation', () => inRepo(repo => {
  // 1. Clean small low-risk 2-task in-context plan -> Gate 5 in-context, Gate 6 reviewerMode=none
  const {wt, planPath} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt'});
  const single = read(planPath);
  const twoTask = single.replace(
    /### 1\.[^\n]*\n[\s\S]*?(?=\n## Verification|\n# Delivery|$)/,
    [
      '### 1. First task',
      '',
      'Realizes: Notes can be searched',
      'Write: `new: search.txt`',
      'Read: `capabilities/notes.md`',
      '- 1.1 new: `search.txt`: the search file is made',
      'Proof: `test -f search.txt` shows the file',
      'Verify: command',
      'Where: here: search.txt',
      '',
      '### 2. Second task',
      '',
      'Realizes: Notes can be searched',
      'Write: `README.md`',
      'Read: `capabilities/notes.md`',
      '- 2.1 `README.md`: the find command is described',
      'Proof: `test -f README.md` shows the file',
      'Verify: command',
      'Where: here: README.md',
      '',
    ].join('\n'),
  );
  writeFileSync(planPath, twoTask);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'});

  writeFileSync(join(wt, 'search.txt'), 'ok\n');
  git(wt, 'add', 'search.txt');
  git(wt, 'commit', '-q', '-m', 'task 1');
  deliverCheckCommand(ctx(wt), {name: 'p1'});

  const cleanCheck = advance(ctx(wt), 'p1', {check: true});
  assert.equal(cleanCheck.verdict.byGate[5].mode, 'in-context');
  assert.equal(cleanCheck.verdict.byGate[5].isolated, false);
  assert.equal(cleanCheck.verdict.byGate[6].reviewerMode, 'none');

  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const parsedTwoTask = parsePlan(twoTask);
  const cleanFresh = freshDecision({name: 'p1', plan: parsedTwoTask, lines: 1, fileCount: 1, files: ['search.txt'], gatesConfig});
  assert.equal(cleanFresh.mode, 'none');
  assert.equal(cleanFresh.none, true);

  // 2. 2-task in-context plan with middle risk or 51-150L diff -> Gate 5 in-context, Gate 6 reviewerMode=isolated
  const bigFresh = freshDecision({name: 'p1', plan: parsedTwoTask, lines: 55, fileCount: 1, files: ['search.txt'], gatesConfig});
  assert.equal(bigFresh.mode, 'isolated');
  assert.equal(bigFresh.fresh, true);

  const bigBody = Array.from({length: 55}, (_, i) => `line ${i}`).join('\n') + '\n';
  writeFileSync(join(wt, 'search.txt'), bigBody);
  git(wt, 'add', 'search.txt');
  git(wt, 'commit', '-q', '-m', 'expand diff over 50 lines');
  deliverCheckCommand(ctx(wt), {name: 'p1'});

  const isolatedCheck = advance(ctx(wt), 'p1', {check: true});
  assert.equal(isolatedCheck.verdict.byGate[5].mode, 'in-context');
  assert.equal(isolatedCheck.verdict.byGate[5].isolated, true);
  assert.equal(isolatedCheck.verdict.byGate[6].reviewerMode, 'isolated');

  const midPlan = parsePlan(twoTask.replace(/^Risk: low:.*$/m, 'Risk: middle: test').replace(/^Path: simple:.*\n/m, ''));
  const midFresh = freshDecision({name: 'p1', plan: midPlan, lines: 1, fileCount: 1, files: ['search.txt'], gatesConfig});
  assert.equal(midFresh.mode, 'isolated');
  assert.equal(midFresh.fresh, true);
}));

test('advance: a small in-context CLI edit with a passing check is refused without a valid smoke declaration and a review; a non-CLI edit is not asked', () => {
  const cmd = 'test "$(cat bin/tool.mjs)" = "pass"', proof = `Proof: \`${cmd}\` passes when the tool file says pass.`;
  const cli = {risk: 'low', openness: 'low', reach: 'low', simple: true, files: ['bin/tool.mjs'], write: '`new: bin/tool.mjs`', where: 'here: bin/tool.mjs', proof, written: true};
  // What Gate 6 says (the dry run), and that the real advance does not complete the change.
  const refusedReason = wt => {
    const g = advance(ctx(wt), 'p1', {check: true}).verdict.byGate[6];
    assert.throws(() => advance(ctx(wt), 'p1'), e => !e.completed);
    return g.reasons.join(' ') || `mode ${g.reviewerMode}`;
  };
  const ready = (opts) => inRepo(repo => {
    const {wt} = openPlan(repo, {...cli, ...opts});
    mkdirSync(join(wt, 'bin'), {recursive: true});
    execute(wt, 'p1', {'bin/tool.mjs': 'pass\n'}, 'no', 'this session');
    assert.equal(deliverCheckCommand(ctx(wt), {name: 'p1'}).dc.verdicts.tasks[1], 'passed');
    return refusedReason(wt);
  });
  // undeclared
  assert.match(ready({}), /smoke:undeclared/);
  // exemption on an applicable path
  assert.match(ready({smoke: 'not applicable: the edit is small'}), /smoke:unjustified-exemption/);
  // a proof the task does not hold
  assert.match(ready({smoke: '`node bin/other.mjs` (Task 1) runs the real tool'}), /smoke:unbound-proof/);
  // valid and passing, yet the real changed path is still reviewed: Gate 6 asks for the review it would otherwise skip
  inRepo(repo => {
    const {wt} = openPlan(repo, {...cli, smoke: `\`${cmd}\` (Task 1) runs the real tool file`});
    mkdirSync(join(wt, 'bin'), {recursive: true});
    execute(wt, 'p1', {'bin/tool.mjs': 'pass\n'}, 'no', 'this session');
    deliverCheckCommand(ctx(wt), {name: 'p1'});
    assert.equal(refusedReason(wt), 'mode same-context', 'a valid smoke is no reason to fail, but the applicable change is still reviewed, not completed');
  });
  // a non-CLI edit with no declaration completes with no review
  inRepo(repo => {
    const {wt} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt', proof: 'Proof: `test "$(cat search.txt)" = "pass"` passes when search.txt is pass.', written: true});
    execute(wt, 'p1', {'search.txt': 'pass\n'}, 'no', 'this session');
    deliverCheckCommand(ctx(wt), {name: 'p1'});
    const done = advance(ctx(wt), 'p1');
    assert.equal(done.completed, true);
    assert.equal(done.verdict.byGate[6].reviewerMode, 'none');
  });
});
