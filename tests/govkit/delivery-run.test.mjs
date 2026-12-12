// The verification run's contracts: what makes evidence the same (identity), one recoverable check generation (lifecycle),
// and how a finished check reaches the responsible session (notification).
// Decisions on fake processes and time, with a minimum real Git snapshot and the actual start/next boundaries.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync} from 'node:fs';
import {spawnSync, spawn} from 'node:child_process';
import {join} from 'node:path';
import {deliverCheck, passOfEntries} from '../../govkit/bin/lib/deliver.mjs';
import {reviewedPlan, start, next} from '../../govkit/bin/lib/action.mjs';
import {withCheckLock} from '../../govkit/bin/lib/check-lock.mjs';
import {git, inRepo, ctx, seed, approveIntent, PLAN, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';

// The modules the run and its identities are built in; each test says plainly when one is missing.
const V = await import('../../govkit/bin/lib/verification-inputs.mjs').catch(() => null);
const R = await import('../../govkit/bin/lib/verification-run.mjs').catch(() => null);

const T = {name: 'p1', label: 'plan p1'};
const PROOF = '`test -f search.txt` shows the file';
function buildDelivered(repo, {proof = PROOF} = {}) {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`)});
  passPlanReview(wt);
  execute(wt, 'p1');
  return wt;
}
const delivered = (repo, o = {}) => built(repo, buildDelivered, o);
const check = (wt, o = {}) => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, T).commit, ...o});
const commit = (wt, m) => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
const treeOf = (wt, ref = 'HEAD') => git(wt, 'rev-parse', `${ref}^{tree}`).trim();
const sha40 = 'a'.repeat(40);

// ---- identity
test('identity: equivalent inputs are the same evidence, and a changed proof command is not', () => inRepo(repo => {
  assert.ok(V, 'the verification-inputs module is not yet built');
  const wt = delivered(repo), one = V.proofInputs(wt, {name: 'p1', task: 1});
  const same = V.sameInputs(one, V.proofInputs(wt, {name: 'p1', task: 1}));
  assert.equal(same.same, true);
  const planPath = join(wt, 'plans/p1/plan.md'), text = git(wt, ['show', 'HEAD:plans/p1/plan.md']);
  writeFileSync(planPath, text.replace(PROOF, '`test -s search.txt` shows the file')); commit(wt, 'a changed proof');
  const other = V.sameInputs(one, V.proofInputs(wt, {name: 'p1', task: 1}));
  assert.equal(other.same, false);
  assert.match(other.why, /proof|command/);
}));

test('identity: a moved base or a changed trusted setting invalidates the project evidence and leaves a proof alone', () => inRepo(repo => {
  assert.ok(V, 'the verification-inputs module is not yet built');
  const wt = delivered(repo), p0 = V.projectInputs(wt, {name: 'p1'}), f0 = V.proofInputs(wt, {name: 'p1', task: 1});
  writeFileSync(join(repo, 'later.txt'), 'x\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'the default branch moved');
  assert.equal(V.sameInputs(p0, V.projectInputs(wt, {name: 'p1'})).same, false, 'a moved base is different project evidence');
  assert.equal(V.sameInputs(f0, V.proofInputs(wt, {name: 'p1', task: 1})).same, true, 'the proof reads no default base');
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo trusted"]\n  timeout: 20\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted settings');
  assert.equal(V.sameInputs(f0, V.proofInputs(wt, {name: 'p1', task: 1})).same, true, 'the project settings are not a proof input');
  assert.equal(V.sameInputs(p0, V.projectInputs(wt, {name: 'p1'})).same, false);
}));

test('identity: the project check is read from the default branch, never a weaker copy on the change branch', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo trusted-settings"]\n  timeout: 20\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted settings');
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["true"]\n'); commit(wt, 'a weaker copy');
  const dc = check(wt);
  assert.match(dc.mech, /- Project check: `sh -c echo trusted-settings` passed/);
  assert.equal(dc.state, 'passed');
}));

test('identity: a recorded pass without input identity is history, not merge evidence; one with it covers its code', () => {
  const entry = body => ({number: 7, header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: 'b'.repeat(40)}], body: `## Mechanical check\n${body}\n`});
  const legacy = entry(`- Checked on: code ${sha40} · default branch main · project check passed`);
  assert.equal(passOfEntries([legacy]), null, 'a legacy pass names no inputs to recheck');
  const full = entry(`- Inputs: project ${'c'.repeat(64)}\n- Checked on: code ${sha40} · default branch main · project check passed`);
  const pass = passOfEntries([full]);
  assert.ok(pass, 'a pass with its inputs is merge evidence');
  assert.match(pass.inputs, /^[0-9a-f]{16,}$/);
});

test('identity: a changed Proof line reruns that proof alone and reuses the project check', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`echo one` shows it'});
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo x >> ../../ran-count"]\n  timeout: 20\n'); commit(wt, 'declare a check');
  const said = [], first = check(wt, {say: l => said.push(l)});
  assert.equal(first.state, 'passed');
  const planPath = join(wt, 'plans/p1/plan.md');
  writeFileSync(planPath, git(wt, 'show', 'HEAD:plans/p1/plan.md').replace('`echo one` shows it', '`echo two` shows it')); commit(wt, 'a changed proof');
  said.length = 0;
  const again = check(wt, {prior: [first], say: l => said.push(l)});
  assert.deepEqual(said, ['running 1 proof: 120 s expected, stopped at 480 s at most']);
  assert.match(again.mech, /not run again: the proofs of task 1|not run again: the project's check/);
  assert.match(again.mech, /- Reused: .*project's check/);
}));

// ---- lifecycle
test('lifecycle: one active generation; a second claim reports it instead of starting another', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.ok(R, 'the verification-run module is not yet built');
  const inputs = V ? V.projectInputs(wt, {name: 'p1'}) : {};
  const a = R.begin(wt, {name: 'p1', inputs});
  assert.equal(a.state, 'running'); assert.ok(a.id);
  const b = R.begin(wt, {name: 'p1', inputs});
  assert.equal(b.state, 'active'); assert.equal(b.id, a.id); assert.equal(b.started, false);
  assert.equal(a.waitedSeconds, 0, 'the wait is kept outside the run clock');
}));

test('lifecycle: the run reads a pinned snapshot, never the changing folder', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.ok(R, 'the verification-run module is not yet built');
  const rec = R.begin(wt, {name: 'p1', inputs: V ? V.projectInputs(wt, {name: 'p1'}) : {}});
  assert.equal(rec.snapshot, treeOf(wt));
  writeFileSync(join(wt, 'search.txt'), 'A LATER EDIT\n');
  assert.equal(R.record(wt, {name: 'p1'}).snapshot, treeOf(wt), 'the running check keeps the snapshot it claimed');
  assert.equal(R.record(wt, {name: 'p1'}).inputDirty, true, 'the dirty input is reported, not silently used');
}));

test('lifecycle: the terminal result survives a restart and a stale or late finish is refused', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.ok(R, 'the verification-run module is not yet built');
  const rec = R.begin(wt, {name: 'p1', inputs: V ? V.projectInputs(wt, {name: 'p1'}) : {}});
  assert.deepEqual(R.finish(wt, {name: 'p1', id: rec.id, state: 'passed', output: 'ALL GOOD'}), {ok: true});
  const back = R.recover(wt, {name: 'p1'});
  assert.equal(back.state, 'passed'); assert.equal(back.output, 'ALL GOOD'); assert.equal(back.id, rec.id);
  assert.equal(R.finish(wt, {name: 'p1', id: rec.id, state: 'passed', output: 'AGAIN'}).refused, 'stale');
  assert.equal(R.recover(wt, {name: 'p1'}).output, 'ALL GOOD', 'the first terminal result stands');
}));

test('lifecycle: a hang is stopped at its ceiling and its child is cleaned up', () => inRepo(repo => {
  const wt = delivered(repo, {proof: "`sh -c 'sleep 30 # govkit-marker-hang-xyz'` shows it"});
  const dc = check(wt, {limit: 0.2, project: false});
  const before = new Set(spawnSync('pgrep', ['-f', 'govkit-marker-hang-xyz']).stdout.toString().split('\n').filter(Boolean));
  assert.match(dc.proofs, /hang: stopped at 0\.8 s/);
  assert.ok(dc.flags.includes('proof timed out, task 1'));
  const after = spawnSync('pgrep', ['-f', 'govkit-marker-hang-xyz']).stdout.toString().split('\n').filter(Boolean).filter(p => !before.has(p));
  assert.deepEqual(after, [], 'no child is left behind');
}));

test('lifecycle: the check waits its turn outside the measured time', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "sleep 0.1"]\n  timeout: 20\n'); commit(wt, 'a declared check');
  const file = join(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit-check.lock');
  const holder = spawn(process.execPath, ['-e', `require('fs').writeFileSync(${JSON.stringify(file)}, process.pid + ' 2026-01-01T00:00:00.000Z\\n', {flag: 'wx'}); setTimeout(() => require('fs').unlinkSync(${JSON.stringify(file)}), 300)`], {stdio: 'ignore'});
  while (!existsSync(file)) spawnSync('sleep', ['0.02']);
  const said = [], dc = check(wt, {say: l => said.push(l)});
  assert.match(said.join('\n'), /waiting for another check to finish/);
  assert.ok(dc.times.total < 0.3, 'the wait is not charged to the run');
  assert.ok(holder.pid);
}));

// ---- notification
test('notification: a dropped notice is recovered by next, and the result is taken once', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.ok(R, 'the verification-run module is not yet built');
  const rec = R.begin(wt, {name: 'p1', inputs: V ? V.projectInputs(wt, {name: 'p1'}) : {}});
  R.finish(wt, {name: 'p1', id: rec.id, state: 'passed', output: 'OK'});
  const out = next(ctx(wt), {name: 'p1'}).output;
  assert.match(out, new RegExp(`finished check ${rec.id}: passed`));
  assert.match(out, /govkit deliver-check p1 --result/);
  assert.deepEqual(R.take(wt, {name: 'p1'}), {delivered: true, id: rec.id, state: 'passed'});
  assert.equal(R.take(wt, {name: 'p1'}).delivered, false, 'a second take does not repeat the notice');
  assert.doesNotMatch(next(ctx(wt), {name: 'p1'}).output, /finished check/);
}));

test('notification: without a host that can notify, the check runs in the foreground and says so', () => inRepo(repo => {
  const wt = delivered(repo);
  const out = start(ctx(wt), {action: 'delivery-review', name: 'p1'}).output;
  assert.match(out, /verification: foreground \([^)]*cannot notify[^)]*\)/);
  assert.match(out, /Mechanical check/);
}));
