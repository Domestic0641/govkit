// The verification run's contracts: what makes evidence the same (identity), one recoverable check generation (lifecycle),
// and how a finished check reaches the responsible session (notification).
// Decisions on fake processes and time, with a minimum real Git snapshot and the actual start/next boundaries.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, rmSync, readFileSync, existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
import {deliverCheck, passOfEntries} from '../../govkit/bin/lib/deliver.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {git, inRepo, seed, approveIntent, PLAN, built, kitRoot} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';

// The modules the run and its identities are built in; each test says plainly when one is missing.
const V = await import('../../govkit/bin/lib/verification-inputs.mjs').catch(() => null);
const R = await import('../../govkit/bin/lib/verification-run.mjs').catch(() => null);

import {fake, cleanup} from './hand-shared.mjs';
after(cleanup);

const T = {name: 'p1', label: 'plan p1'};
const PROOF = '`test -f search.txt` shows the file';
function buildDelivered(repo, {proof = PROOF} = {}) {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "test -s search.txt"]\n  timeout: 20\n');
  commit(repo, 'trusted default check');
  approveIntent(repo);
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
  const planPath = join(wt, 'plans/p1/plan.md'), text = git(wt, 'show', 'HEAD:plans/p1/plan.md');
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
  const p1 = V.projectInputs(wt, {name: 'p1'});
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo trusted"]\n  timeout: 20\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted settings');
  assert.equal(V.sameInputs(f0, V.proofInputs(wt, {name: 'p1', task: 1})).same, true, 'the project settings are not a proof input');
  assert.equal(V.sameInputs(p1, V.projectInputs(wt, {name: 'p1'})).same, false, 'the checker or trusted settings changed');
}));

test('identity: the project check is read from the default branch, never a weaker copy on the change branch', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo trusted-settings"]\n  timeout: 20\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'trusted settings');
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["true"]\n'); commit(wt, 'a weaker copy');
  const dc = check(wt);
  assert.match(dc.mech, /- Project check: `sh -c echo trusted-settings` passed/);
  assert.equal(dc.state, 'passed');
}));

test('identity: legacy and forged summaries are history, not merge evidence', () => {
  const entry = body => ({number: 7, header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: 'b'.repeat(40)}], body: `## Mechanical check\n${body}\n`});
  const legacy = entry(`- Checked on: code ${sha40} · default branch main · project check passed`);
  assert.equal(passOfEntries([legacy]), null, 'a legacy pass names no inputs to recheck');
  const full = entry(`- Inputs: project ${'c'.repeat(64)}\n- Checked on: code ${sha40} · default branch main · project check passed`);
  const pass = passOfEntries([full]);
  assert.equal(pass, null, 'even a plausible input digest does not authenticate a hand-written summary');
});

test('identity: a changed Proof line reruns that proof alone and reuses the project check', () => inRepo(repo => {
  const wt = delivered(repo, {proof: '`echo one` shows it'});
  const said = [], first = check(wt, {say: l => said.push(l)});
  assert.equal(first.state, 'passed');
  const planPath = join(wt, 'plans/p1/plan.md');
  writeFileSync(planPath, git(wt, 'show', 'HEAD:plans/p1/plan.md').replace('`echo one` shows it', '`echo two` shows it')); commit(wt, 'a changed proof');
  said.length = 0;
  const again = check(wt, {prior: [first], say: l => said.push(l)});
  assert.match(again.proofs, /echo two/);
  assert.doesNotMatch(again.proofs, /echo one/);
  assert.ok(said.every(line => !line.startsWith('running') || !line.includes("project's check")));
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
  // Keep a real process only for the OS cleanup boundary; the fixture records the
  // child PID in its disposable checkout so failure still cleans up that child.
  const wt = delivered(repo, {proof: '`sh hang-fixture.sh` times out'});
  writeFileSync(join(wt, 'hang-fixture.sh'), 'sleep 5 &\nchild=$!\nprintf "%s\\n" "$child" > child.pid\nwait "$child"\n');
  commit(wt, 'synthetic hanging proof');
  const marker = join(wt, 'child.pid');
  const alive = pid => {
    try { process.kill(pid, 0); return true; }
    catch (e) { if (e.code !== 'ESRCH') throw e; return false; }
  };
  try {
    const dc = check(wt, {limit: 0.2, project: false});
    assert.match(dc.proofs, /hang: stopped at 0\.8 s/);
    assert.ok(dc.flags.includes('proof timed out, task 1'));
    const pid = Number(readFileSync(marker, 'utf8'));
    assert.ok(pid > 1, 'the hanging proof started its child');
    assert.equal(alive(pid), false, 'the child is no longer running');
  } finally {
    if (existsSync(marker)) {
      const pid = Number(readFileSync(marker, 'utf8'));
      try { if (pid > 1) process.kill(pid, 'SIGKILL'); }
      catch (e) { if (e.code !== 'ESRCH') throw e; }
    }
  }
}));

test('lifecycle: the check waits its turn outside the measured time', () => inRepo(repo => {
  const wt = delivered(repo);
  const file = join(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit-check.lock');
  writeFileSync(file, `${process.pid} fixture-holder\n`);
  let time = 0;
  const dc = check(wt, {clock: () => time, say: line => {
    if (line.startsWith('waiting')) { time += 100_000; rmSync(file); }
  }, lockPollMs: 0});
  assert.equal(time, 100_000, 'the lock was already held before execution');
  assert.equal(dc.times.total, 0, 'the wait is not charged to the project run');
}));

// ---- notification: use the same CLI the responsible session invokes after missing a wake.
const cli = (wt, env, ...args) => {
  const r = spawnSync(process.execPath, [join(kitRoot, 'bin/govkit.mjs'), ...args], {cwd: wt, env: {...process.env, ...env}, encoding: 'utf8', timeout: 5000});
  assert.ifError(r.error);
  return {status: r.status, out: r.stdout + r.stderr};
};
test('notification: a dropped notice is recovered by timed next, and the result is taken once', () => inRepo(repo => {
  const wt = delivered(repo);
  const host = fake({'send': {out: {delivered: false}}});
  const env = {GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  const launch = cli(wt, env, 'deliver-check', 'p1');
  const recovered = cli(wt, env, 'next', 'p1', '--timed');
  assert.equal(launch.status, 0, launch.out);
  assert.ok(host.calls().some(args => args[0] === 'heartbeat' || args[0] === 'send'), 'the CLI must use the host adapter, not only create a local result');
  assert.equal(recovered.status, 0, recovered.out);
  assert.match(recovered.out, /finished check.*passed/i);
  const taken = cli(wt, env, 'deliver-check', 'p1', '--result');
  assert.equal(taken.status, 0, taken.out);
  assert.match(taken.out, /project check.*passed/i);
  assert.doesNotMatch(cli(wt, env, 'next', 'p1', '--timed').out, /finished check/i);
}));

test('notification: without a host that can notify, the check runs in the foreground and says so', () => inRepo(repo => {
  const wt = delivered(repo);
  const r = cli(wt, {GOVKIT_LAUNCHER: 'none', PASEO_AGENT_ID: ''}, 'deliver-check', 'p1');
  assert.equal(r.status, 0, r.out);
  assert.match(r.out, /verification: foreground \([^)]*cannot notify[^)]*\)/);
  assert.match(r.out, /Project check: .*passed/);
}));
