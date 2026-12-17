// Tests for `govkit advance <name>`: trusted policy binding, non-bypass guards, trailers, idempotent dispatch, and real-git CLI smoke test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {advance, oneLineGateTrace} from '../../govkit/bin/lib/advance.mjs';
import {next, start, open, route as realRoute, followsOf} from '../../govkit/bin/lib/action.mjs';
import {hold} from '../../govkit/bin/lib/level.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';
import {parseGateTrailers} from '../../govkit/bin/lib/gates-core.mjs';
import {recordNew, recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {inRepo, git, ctx, kitRoot, KIT, NOLAUNCH, seed, approveIntent, openChange, firstLook, draftChecked, writeItem, itemBody, fill, read, refused, CHANGE_PLAN as RAW_CHANGE_PLAN, route} from './fixtures.mjs';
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

function setupOpenPlan(repo, {name = 'p1', risk = 'middle', openness = 'low', reach = 'low', simple = false, files = ['src/a.js'], modelsLine = 'planner=middle.planner, worker=executor'} = {}) {
  seed(repo);
  seedTrustedGates(repo);
  approveIntent(repo, {name: 'p0'});
  const c = ctx(repo, {GOVKIT_SESSION: 's1'});
  start(c, {action: 'planning', name});
  firstLook(c, name);
  const wt = openChange(c, {name, items: 'alpha', format: 'change.md'}).worktree;
  const planPath = join(wt, 'plans', name, 'change.md');
  let plan = CHANGE_PLAN(name, ['alpha']);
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
    .replaceAll('Where: here', 'Where: a worker');
  if (extra.length) {
    plan = plan.replace(/^Write:.*$/m, `Write: \`README.md\` \`new: search.txt\` ${extra.map(f => `\`new: ${f}\``).join(' ')}`);
  }
  writeFileSync(planPath, plan);
  const d = draftsIn(wt, name);
  fill(join(d, 'plan-ledger.approval.md'));
  fill(join(d, 'governance-ledger.approval.md'));
  return {wt, d, planPath};
}

test('advance: trusted gates.yaml passed into followsOf, weaker branch edit ignored, and invalid config fails closed', () => inRepo(repo => {
  const {wt} = setupOpenPlan(repo, {risk: 'middle', openness: 'low', reach: 'low'});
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
  const {wt, planPath} = setupOpenPlan(repo, {risk: 'middle', openness: 'low', reach: 'low'});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'});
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
  const {wt, planPath} = setupOpenPlan(repo, {risk: 'middle', openness: 'low', reach: 'low'});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'});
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
  const {wt} = setupOpenPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: ['govkit/foo.mjs']});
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
  const {wt} = setupOpenPlan(repo, {risk: 'middle', openness: 'low', reach: 'low'});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'});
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

    seed(repo);
    seedTrustedGates(repo);
    approveIntent(repo, {name: 'p0'});
    const c = ctx(repo, {GOVKIT_SESSION: 'smoke'});
    start(c, {action: 'planning', name: 'p1'});
    firstLook(c, 'p1');
    const wt = openChange(c, {name: 'p1', items: 'alpha', format: 'change.md'}).worktree;

    // Low-risk, low-reach, simple, single-file in-context plan -> auto-skip G3 and G7 auto-merge
    let plan = CHANGE_PLAN('p1', ['alpha'])
      .replace(/^Review:.*\nWhy:.*\n?/m, '')
      .replace('# Plan', '## Ratings & models\n\nRisk: low: small note\nOpenness: low: one way\nReach: low: one file\nPath: simple: owner yes\n\n# Plan')
      .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered')
      .replaceAll('Where: here', 'Where: a worker')
      .replace(/^- Proof:.*$/m, '- Proof: node -e "process.exit(0)"\n- Expected: passes.');
    writeFileSync(join(wt, 'plans/p1/change.md'), plan);
    const d = draftsIn(wt, 'p1');
    fill(join(d, 'plan-ledger.approval.md'));
    route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
    route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'});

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
