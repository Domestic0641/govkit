// The verification run's contracts: what makes evidence the same (identity), one recoverable check generation (lifecycle),
// and how a finished check reaches the responsible session (notification).
// Decisions on fake processes and time, with a minimum real Git snapshot and the actual start/next boundaries.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, rmSync, readFileSync, existsSync, appendFileSync} from 'node:fs';
import {spawnSync, spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {deliverCheck, deliverCheckCommand, passOfEntries} from '../../govkit/bin/lib/deliver.mjs';
import {withCheckLock} from '../../govkit/bin/lib/check-lock.mjs';
import {start, reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {removeChange} from '../../govkit/bin/lib/complete.mjs';
import {git, inRepo, seed, approveIntent, PLAN, built, kitRoot} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';

async function plannedModule(name) {
  try { return await import(`../../govkit/bin/lib/${name}.mjs`); }
  catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND' || !e.message.includes(`/${name}.mjs`)) throw e; }
}
const R = await plannedModule('verification-run');
const V = await plannedModule('verification-inputs');

import {hand} from '../../govkit/bin/lib/hand.mjs';
import {recordNew} from '../../govkit/bin/lib/record-cmd.mjs';
import {fake, cleanup, ctx as hostCtx, packetOf} from './hand-shared.mjs';
after(cleanup);

const T = {name: 'p1', label: 'plan p1'};
const PROOF = '`echo one >> "${GOVKIT_FIXTURE_TRACE:-/dev/null}"; cat search.txt` exits 0 and prints `DELIVERED-FILE`';
const second = `
### 2. Confirm the readme

Realizes: Notes can be searched
Read: none
Write: \`README.md\`
Mechanical: ineligible: fixture runs in this session
- 2.1 \`README.md\`: confirm documentation
Proof: \`echo two >> "\${GOVKIT_FIXTURE_TRACE:-/dev/null}"; test -s README.md\` exits 0
Where: here
`;
function buildDelivered(repo, {proof = PROOF} = {}) {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo project >> ${GOVKIT_FIXTURE_TRACE:-/dev/null}; grep -qx DELIVERED-FILE search.txt"]\n  timeout: 20\n');
  commit(repo, 'trusted default check');
  approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, `Proof: ${proof}`) + second});
  passPlanReview(wt);
  execute(wt, 'p1');
  return wt;
}
const delivered = (repo, o = {}) => built(repo, buildDelivered, o);
const check = (wt, o = {}) => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, T).commit, ...o});
const commit = (wt, m) => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
// The shell commands themselves record execution outside the candidate.
function counted(wt, options = {}) {
  const file = join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'test.trace');
  const old = process.env.GOVKIT_FIXTURE_TRACE;
  writeFileSync(file, ''); process.env.GOVKIT_FIXTURE_TRACE = file;
  try {
    const dc = check(wt, options);
    const trace = readFileSync(file, 'utf8').split('\n').filter(Boolean);
    return {dc, trace, runs: trace.length};
  } finally { if (old === undefined) delete process.env.GOVKIT_FIXTURE_TRACE; else process.env.GOVKIT_FIXTURE_TRACE = old; }
}

test('identity: equivalent inputs reuse both proofs and project; a proof edit only reruns that task', () => inRepo(repo => {
  const wt = delivered(repo), first = counted(wt);
  assert.equal(first.dc.state, 'passed');
  assert.equal(first.runs, 3);
  const prior = [first.dc];
  assert.equal(counted(wt, {prior}).runs, 0);
  const plan = join(wt, 'plans/p1/plan.md');
  writeFileSync(plan, readFileSync(plan, 'utf8').replace(PROOF, '`echo changed >> "${GOVKIT_FIXTURE_TRACE:-/dev/null}"; printf changed` exits 0 and prints `changed`'));
  commit(wt, 'change one proof');
  const again = counted(wt, {prior});
  assert.deepEqual(again.trace, ['changed']);
  assert.match(again.dc.proofs, /printf changed/);
  assert.match(again.dc.proofs, /test -s README.md/);
  assert.equal(again.dc.state, 'passed');
}));

for (const mode of ['base', 'settings', 'checker', 'environment', 'snapshot']) {
  test(`identity: changed ${mode} cannot reuse affected evidence`, () => inRepo(repo => {
    const wt = delivered(repo), context = {checker: 'v1', env: {NODE_OPTIONS: '--no-warnings'}};
    const first = counted(wt, {context});
    assert.equal(first.dc.state, 'passed');
    const next = structuredClone(context);
    if (mode === 'base') { writeFileSync(join(repo, 'later.txt'), 'x'); commit(repo, 'advance default'); }
    if (mode === 'settings') {
      writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo settings >> ${GOVKIT_FIXTURE_TRACE:-/dev/null}; exit 1"]\n  timeout: 30\n');
      commit(repo, 'new trusted settings');
    }
    if (mode === 'checker') next.checker = 'v2';
    if (mode === 'environment') next.env.NODE_OPTIONS = '--trace-warnings';
    if (mode === 'snapshot') { writeFileSync(join(wt, 'search.txt'), 'wrong\n'); commit(wt, 'wrong candidate'); }
    const again = counted(wt, {prior: [first.dc], context: next});
    assert.equal(again.runs, ['base', 'settings'].includes(mode) ? 1 : 3);
    assert.equal(again.dc.state, ['settings', 'snapshot'].includes(mode) ? 'failed' : 'passed');
  }));
}

test('identity: weaker branch settings cannot mask a failing trusted check', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'govkit.yaml'), 'check:\n  command: ["true"]\n');
  writeFileSync(join(wt, 'search.txt'), 'wrong\n'); commit(wt, 'weaker settings and broken candidate');
  assert.equal(check(wt).state, 'failed');
}));

for (const forged of [false, true]) test(`identity: ${forged ? 'forged' : 'legacy'} pass is history only`, () => {
  const base = 'b'.repeat(40);
  const entry = {number: 7, header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: base}],
    body: `## Mechanical check\n${forged ? `- Inputs: project ${'c'.repeat(64)}\n` : ''}- Checked on: code ${'a'.repeat(40)} · default branch ${base} · project check passed\n`};
  assert.equal(passOfEntries([entry]), null);
});

test('identity: mutating a failed result into a same-code pass does not authenticate it', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'search.txt'), 'wrong\n'); commit(wt, 'broken file');
  const failed = check(wt);
  assert.equal(failed.state, 'failed');
  const prior = [{...failed, state: 'passed', flags: [], project: '- Project check: passed'}];
  assert.equal(check(wt, {prior}).state, 'failed');
}));

test('lifecycle: both processes read committed bytes, never staged or dirty bytes', () => inRepo(repo => {
  const wt = delivered(repo);
  writeFileSync(join(wt, 'search.txt'), 'staged\n'); git(wt, 'add', 'search.txt');
  writeFileSync(join(wt, 'search.txt'), 'dirty\n');
  const dc = check(wt);
  assert.match(dc.proofs, /\n\s+DELIVERED-FILE\b/);
  assert.equal(dc.state, 'passed');
  assert.equal(readFileSync(join(wt, 'search.txt'), 'utf8'), 'dirty\n');
  assert.equal(git(wt, 'show', ':search.txt').trim(), 'staged');
}));

const lock = repo => join(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit-check.lock');
test('lifecycle: visible lock wait precedes the run clock; cleanup cannot remove another owner', () => inRepo(repo => {
  const file = lock(repo), notices = [];
  writeFileSync(file, `${process.pid} first\n`);
  let now = 0;
  const start = withCheckLock(repo, 'project', line => {
    notices.push(line); now += 100000; rmSync(file);
  }, () => { writeFileSync(file, `${process.pid} successor\n`); return now; }, 0);
  assert.equal(start, 100000);
  assert.match(notices.join('\n'), /wait/i);
  assert.equal(readFileSync(file, 'utf8'), `${process.pid} successor\n`);
}));

test('lifecycle: contention is visible but not billed to the project check', t => inRepo(repo => {
  const wt = delivered(repo), file = lock(repo), notices = [];
  writeFileSync(file, `${process.pid} occupied\n`);
  let now = 0;
  t.mock.method(Atomics, 'wait', () => { now += 100000; rmSync(file); });
  const dc = check(wt, {tasks: [], say: line => notices.push(line), clock: () => now});
  assert.equal(now, 100000);
  assert.match(notices.join('\n'), /wait/i);
  assert.equal(dc.times.total, 0);
  assert.equal(existsSync(file), false);
}));

// Fake process registry survives a fresh read of the project-local run record.
function machine(wt) {
  const children = new Map();
  let now = 0, launches = 0;
  const host = {
    clock: () => now,
    launch() { const id = `child-${++launches}`; children.set(id, 'live'); return id; },
    state: id => children.get(id) ?? 'unknown',
    stopTree(id) { children.set(id, 'stopped'); }
  };
  const options = () => ({name: 'p1', inputs: V.projectInputs(wt, {name: 'p1'}), host, ceiling: 80});
  return {host, children, advance: ms => { now += ms; }, launches: () => launches,
    begin: () => R.begin(wt, options()), recover: () => R.recover(wt, options()),
    finish: (id, output) => R.finish(wt, {...options(), id, state: 'passed', output})};
}
for (const scenario of ['reattach', 'launch interrupted', 'timeout and late finish', 'terminal restart']) {
  test(`lifecycle: ${scenario}`, () => inRepo(repo => {
    const wt = delivered(repo);
    if (!R) {
      const initial = counted(wt), repeated = counted(wt);
      assert.equal(repeated.runs, 0, `no durable generation: restart ran ${repeated.runs} commands after ${initial.dc.state}`);
      return;
    }
    const m = machine(wt);
    if (scenario === 'launch interrupted') {
      const launch = m.host.launch;
      m.host.launch = () => { launch(); throw new Error('lost acknowledgement'); };
      try { m.begin(); } catch (e) { assert.match(e.message, /lost acknowledgement/); }
      m.host.launch = launch;
      assert.notEqual(m.recover().state, 'passed');
      assert.equal(m.begin().started, false);
      assert.equal(m.launches(), 1);
      return;
    }
    const a = m.begin();
    assert.ok(a.id);
    assert.equal(a.state, 'running');
    assert.equal(m.recover().id, a.id);
    const b = m.begin();
    assert.equal(b.id, a.id); assert.equal(b.started, false); assert.equal(m.launches(), 1);
    if (scenario === 'reattach') return;
    if (scenario === 'timeout and late finish') {
      m.advance(80001);
      assert.equal(m.recover().state, 'timed out');
      assert.equal(m.children.get('child-1'), 'stopped');
      const newer = m.begin();
      assert.notEqual(newer.id, a.id);
      assert.equal(m.finish(a.id, 'late').refused, 'stale');
      assert.equal(m.recover().id, newer.id);
      assert.equal(m.recover().state, 'running');
      return;
    }
    m.children.set('child-1', 'stopped');
    assert.ok(m.finish(a.id, 'verified').ok);
    assert.equal(m.finish(a.id, 'overwrite').refused, 'stale');
    const recovered = machine(wt).recover();
    assert.deepEqual([recovered.id, recovered.state, recovered.output], [a.id, 'passed', 'verified']);
  }));
}


// A claim's ownership boundary across real processes: the child reads the module as it ships and answers through a file.
const RUN_URL = pathToFileURL(join(kitRoot, 'bin', 'lib', 'verification-run.mjs')).href;
const CLAIM_CHILD = `
import {begin} from ${JSON.stringify(RUN_URL)};
import {appendFileSync, existsSync} from 'node:fs';
const [repo, out, inputs, gate] = process.argv.slice(1);
// Both contenders start together, so that the claim, not the spawn order, decides.
const pause = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
for (let end = Date.now() + 5000; !existsSync(gate) && Date.now() < end;) pause(10);
const host = {clock: () => Date.now(), launch() { appendFileSync(out, 'L\\n'); return 'pid-child'; }, state: () => 'live', stopTree() {}};
const r = begin(repo, {name: 'p1', inputs: JSON.parse(inputs), host, ceiling: 600});
appendFileSync(out, JSON.stringify({started: r.started, state: r.state}) + '\\n');
`;
// The parent must not block its own event loop waiting for exit events: it waits on the contenders' own output, then stops any left.
const waitLines = (file, n, kids, ms = 10000) => {
  const pause = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  for (let end = Date.now() + ms; Date.now() < end;) {
    const lines = existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : [];
    if (lines.filter(l => l !== 'L').length >= n) return lines;
    pause(20);
  }
  const lines = existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : [];
  return lines;
};
test('lifecycle: two processes contending for one claim launch one check', () => inRepo(repo => {
  const wt = delivered(repo), out = join(repo, 'claims.txt'), gate = join(repo, 'claims.go'), inputs = JSON.stringify({id: 'same'});
  const kids = [1, 2].map(() => spawn(process.execPath, ['--input-type=module', '-e', CLAIM_CHILD, wt, out, inputs, gate], {stdio: 'ignore'}));
  writeFileSync(gate, 'go');
  const lines = waitLines(out, 2, kids), launches = lines.filter(l => l === 'L'), results = lines.filter(l => l !== 'L').map(l => JSON.parse(l));
  for (const k of kids) try { k.kill('SIGKILL'); } catch { /* already ended */ }
  assert.equal(launches.length, 1, `one launch across two processes: ${launches.length}`);
  assert.equal(results.filter(r => r.started).length, 1, 'exactly one process claims the generation');
  assert.ok(results.every(r => ['running', 'starting'].includes(r.state)), `the other reattaches or waits: ${JSON.stringify(results)}`);
}));

test('lifecycle: a newer generation fences a late old finisher and a stale terminal lookup', () => inRepo(repo => {
  const wt = delivered(repo), m = machine(wt), a = m.begin();
  m.advance(80001);
  assert.equal(m.recover().state, 'timed out');
  const b = m.begin();
  assert.notEqual(b.id, a.id, 'a proved stop lets a newer generation start');
  assert.equal(m.finish(a.id, 'late').refused, 'stale', 'the old finisher cannot publish');
  assert.ok(m.finish(b.id, 'verified').ok);
  assert.equal(m.recover().output, 'verified');
  // A finished result is stale when the inputs asked for are not the ones it was produced from.
  assert.equal(R.recover(wt, {name: 'p1', inputs: {id: 'different'}, host: m.host}).state, 'stale');
  assert.equal(R.finish(wt, {name: 'p1', id: b.id, state: 'passed', inputs: {id: 'different'}}).refused, 'stale');
}));

test('lifecycle: a lost initiator whose tree is not proved stopped blocks a new generation', () => inRepo(repo => {
  const wt = delivered(repo), out = join(repo, 'launches.txt'), inputs = JSON.stringify({id: 'same'});
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', CLAIM_CHILD, wt, out, inputs], {encoding: 'utf8', timeout: 10000});
  assert.ifError(r.error); assert.equal(r.status, 0, r.stderr);
  const count = () => readFileSync(out, 'utf8').split('\n').filter(l => l === 'L').length;
  assert.equal(count(), 1, 'the initiator claimed and launched once, then died');
  const host = {clock: () => Date.now(), launch() { appendFileSync(out, 'L\n'); return 'pid-orphan'; }, state: () => 'unknown', stopTree() { return false; }};
  const again = R.begin(wt, {name: 'p1', inputs: {id: 'same'}, host, ceiling: 600});
  assert.equal(again.started, false, 'nothing competes with work that may still run');
  assert.equal(again.state, 'uncertain', 'an unproved stop is uncertain, never a lost-safe retry');
  assert.equal(R.recover(wt, {name: 'p1', host}).state, 'uncertain');
  assert.equal(count(), 1, 'no second launch');
}));

// Real CLI/adapter with a fake host only. Record the heartbeat's actual recipient,
// lose the completion message, then replay its scheduled wake in a new process.
const cli = (wt, env, ...args) => {
  const r = spawnSync(process.execPath, [join(kitRoot, 'bin/govkit.mjs'), ...args], {cwd: wt,
    env: {PATH: process.env.PATH, HOME: wt, GOVKIT_LAUNCHER: 'none', ...env}, encoding: 'utf8', timeout: 8000});
  assert.ifError(r.error);
  assert.equal(r.status, 0, r.stderr + r.stdout);
  return r.stdout + r.stderr;
};
test('notification: scheduled next takes a missed terminal notice once for its responsible session', () => inRepo(repo => {
  const wt = delivered(repo), host = fake({send: {code: 1, err: 'notice dropped'}});
  const env = {GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  const log = join(repo, '.git', 'recipient');
  writeFileSync(host.l.cli, readFileSync(host.l.cli, 'utf8').replace('const answers =',
    `if (argv[0] === 'heartbeat' && argv[1] === 'create') fs.writeFileSync(${JSON.stringify(log)}, process.env.PASEO_AGENT_ID);\nconst answers =`));
  const launch = cli(wt, env, 'deliver-check', 'p1');
  const wake = host.calls().find(args => args[0] === 'heartbeat' && args[1] === 'create');
  assert.ok(wake, `no recovery wake scheduled: ${launch}`);
  assert.equal(readFileSync(log, 'utf8'), env.PASEO_AGENT_ID);
  assert.match(wake[2], /next p1 --timed/);
  assert.match(launch, /running|waiting|started/i);
  // Wait on a file event, not a sleep or a timing prediction about the child.
  const wait = spawnSync(process.execPath, ['-e', `
    const fs = require('fs'), file = process.argv[1];
    const watch = fs.watch(file, ready);
    function ready() { if (fs.readFileSync(file, 'utf8').includes('["send"')) watch.close(); }
    ready();`, join(host.l.cli, '..', 'calls.jsonl')], {timeout: 5000});
  assert.ifError(wait.error); assert.equal(wait.status, 0);
  assert.ok(host.calls().some(a => a[0] === 'send' && a.includes(env.PASEO_AGENT_ID)));
  assert.ok(!host.calls().some(a => a[0] === 'run'));
  const take = () => cli(wt, env, 'next', 'p1', '--timed');
  assert.match(take(), /check[^\n]*passed/i);
  const ledger = join(wt, 'plans/p1/ledger.md'), before = readFileSync(ledger, 'utf8');
  assert.doesNotMatch(take(), /check[^\n]*passed/i);
  assert.equal(readFileSync(ledger, 'utf8'), before);
  assert.equal(host.calls().filter(a => a[0] === 'send').length, 1);
}));
test('notification: foreground fallback reports both the mode and actual outcome', () => inRepo(repo => {
  const out = cli(delivered(repo), {}, 'deliver-check', 'p1');
  assert.match(out, /foreground/i);
  assert.match(out, /project check: .*passed/i);
}));

// The normal delivery start and the explicit command take the same initiator: on a host that can notify and wake a session the
// check is one claimed background generation, and packet or record creation only ever reads it. A pending run is never a pass.
const waitTerminal = (wt, ms = 10000) => {
  const end = Date.now() + ms;
  for (let r = R.readRun(wt, 'p1'); !(r && ['passed', 'failed', 'timed out'].includes(r.state)) && Date.now() < end; r = R.readRun(wt, 'p1'))
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 25);
  return R.readRun(wt, 'p1');
};
test('notification: the normal delivery start launches one background check, and packet or record reads launch none', () => inRepo(repo => {
  // The first task's proof is slow enough that the run is still going while the packet and the record are made.
  const wt = delivered(repo, {proof: '`sleep 3; cat search.txt` exits 0 and prints `DELIVERED-FILE`'}), host = fake(),
    env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'});
  const first = R.readRun(wt, 'p1');
  assert.ok(first, 'the normal delivery start claimed a check generation');
  assert.equal(first.generation, 1);
  assert.match(String(first.state), /starting|running/);
  assert.ok(host.calls().some(a => a[0] === 'heartbeat' && a[1] === 'create'), 'the host that can recover is given the timed wake');
  assert.ok(!host.calls().some(a => a[0] === 'run'), 'no agent is launched to supervise the check');
  // Reading for a reviewer packet, and creating the delivery-review record, consume the stated state and start nothing.
  const id = hand(hostCtx(wt, {launcher: fake().l}), {name: 'p1', unit: 'delivery-review'}).id;
  assert.equal(R.readRun(wt, 'p1').generation, 1, 'packet assembly launched no second check');
  assert.match(packetOf(wt, id), /no mechanical check is recorded|check is (starting|running)/i, 'the packet states that the check has no result yet');
  recordNew(hostCtx(wt, {env}), {name: 'p1', kind: 'delivery-review'});
  assert.equal(R.readRun(wt, 'p1').generation, 1, 'record creation launched no check');
  // The one generation ends as its own record: nothing has to be restarted to read it.
  const done = waitTerminal(wt);
  assert.ok(done && ['passed', 'failed', 'timed out'].includes(done.state), `the run did not reach a terminal state: ${JSON.stringify(done)}`);
  assert.equal(done.generation, 1, 'no second generation was ever claimed');
}));
// The check's timed wake-up is kept with the claimed run it was set for, and removed with it: the record loses its ids and the host
// loses the timer, so a check that has ended and a change that has ended leave none behind.
const wakeDeletes = host => host.calls().filter(a => a[0] === 'schedule' && a[1] === 'delete').map(a => a[2]);
const unless = (fn, ms = 20000) => {
  for (let end = Date.now() + ms; Date.now() < end;) { const v = fn(); if (v) return v; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 25); }
  return fn();
};
const SLOW_PROOF = '`sleep 3; cat search.txt` exits 0 and prints `DELIVERED-FILE`';
// The detached child reads its launcher from this process's environment, as it does in a real run; the parent's fake is given here.
const withLauncherEnv = (host, fn) => {
  const was = {GOVKIT_PASEO_CLI: process.env.GOVKIT_PASEO_CLI, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID};
  process.env.GOVKIT_PASEO_CLI = host.l.cli; process.env.PASEO_AGENT_ID = 'responsible-session';
  try { return fn(); } finally {
    for (const [k, v] of Object.entries(was)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  }
};
test('wakeup: the check wake-up is stored on its run record and removed when the background check ends', () => inRepo(repo => {
  const wt = delivered(repo, {proof: SLOW_PROOF}), host = fake(),
    env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  withLauncherEnv(host, () => {
    start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'});
    assert.ok(host.calls().some(a => a[0] === 'heartbeat' && a[1] === 'create'), 'the check set its timed wake-up');
    assert.deepEqual(R.readRun(wt, 'p1').wakeupIds, ['hb1'], 'the timer is kept with the run it was set for');
    const done = waitTerminal(wt);
    assert.equal(done.state, 'passed');
    assert.deepEqual(unless(() => wakeDeletes(host).length ? wakeDeletes(host) : null), ['hb1'], 'the ended check removed its timer');
    assert.equal(unless(() => R.readRun(wt, 'p1').wakeupIds === undefined), true, 'the ended check keeps no timer on its record');
  });
}));
test('wakeup: the check wake-up is removed when the change ends', () => inRepo(repo => {
  const wt = delivered(repo, {proof: SLOW_PROOF}), host = fake(),
    env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  // This child finds no launcher, so it cannot remove the timer: it stays on the record, as a timer that outlived its check does.
  start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'});
  assert.deepEqual(R.readRun(wt, 'p1').wakeupIds, ['hb1']);
  waitTerminal(wt);
  assert.deepEqual(R.readRun(wt, 'p1').wakeupIds, ['hb1'], 'the timer no child could remove is still on the record');
  // The run's storage is found where the kit keeps it, so that its removal can be seen as well as read.
  const runDir = join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit', 'verification', 'p1');
  assert.ok(existsSync(join(runDir, 'run.json')), 'the finished check kept its record before the change ended');
  removeChange(hostCtx(wt, {env, launcher: host.l}), {name: 'p1', label: 'plan p1', n: 1}, {force: true});
  assert.deepEqual(wakeDeletes(host), ['hb1'], `the ended change did not remove the check timer: ${JSON.stringify(host.calls())}`);
  assert.equal(R.readRun(wt, 'p1'), null, 'the ended change removed the check\'s run record');
  assert.equal(existsSync(runDir), false, 'the ended change removed the check\'s storage');
}));

// A run that may still be going holds its own storage: cleanup keeps it with the reason, and only a run whose stop is known
// is removed. This is the refusal side of the change's cleanup, not just its removal.
test('forget: a run that may still be running keeps its storage and says why; a terminal one is removed', () => inRepo(repo => {
  seed(repo);
  const began = R.begin(repo, {name: 'p1', inputs: 'inputs-1'});
  assert.equal(began.state, 'running');
  const runDir = join(git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit', 'verification', 'p1');
  assert.ok(existsSync(join(runDir, 'run.json')), 'the claimed run kept its record');
  const fg = R.forget(repo, {name: 'p1'});
  assert.equal(fg.removed, false, 'a run that may still be going is not removed');
  assert.match(String(fg.why), /running/, `the refusal names the run and its state: ${fg.why}`);
  assert.ok(existsSync(runDir), 'its storage is kept');
  assert.equal(R.readRun(repo, 'p1')?.id, began.id, 'its record is kept as it was');
  // Once the run reaches a terminal state, the same call removes it: the refusal was about the live run, not the storage.
  R.finish(repo, {name: 'p1', id: began.id, state: 'failed'});
  const after = R.forget(repo, {name: 'p1'});
  assert.equal(after.removed, true, 'a terminal run is removed');
  assert.equal(existsSync(runDir), false, 'its storage is gone');
  assert.equal(R.readRun(repo, 'p1'), null, 'its record is gone');
}));

// The passed result of a background check is the start's result: a second start on the same code reads it as its own and claims
// no second generation, so the same check is never run twice for one delivery.
const storedCheck = wt => { try { return JSON.parse(readFileSync(join(draftsIn(wt), '.start.json'), 'utf8')).deliverCheck; } catch { return null; } };
test('reuse: a second delivery start after a passed background check reuses the passed result and starts no second generation', () => inRepo(repo => {
  const wt = delivered(repo), host = fake(),
    env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  assert.match(start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'}).output, /the check is running \(run [^)]+\)/);
  const done = waitTerminal(wt);
  assert.equal(done.state, 'passed');
  assert.equal(done.generation, 1);
  // The child stores the check after it publishes the run: wait for the record the second start reads, not for the state alone.
  assert.equal(unless(() => storedCheck(wt)?.state === 'passed'), true, `the passed check was not stored with the start: ${JSON.stringify(storedCheck(wt))}`);
  const passed = storedCheck(wt), wakes = () => host.calls().filter(a => a[0] === 'heartbeat' && a[1] === 'create').length, before = wakes();
  const out = start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'}).output;
  const after = R.readRun(wt, 'p1');
  assert.equal(after.generation, 1, 'the passed check is reused: no second generation is claimed');
  assert.equal(after.id, done.id);
  assert.equal(after.state, 'passed');
  assert.equal(wakes(), before, 'no wake-up is set for a check that is not started');
  // The start holds the very result the background run published, not a fresh one.
  assert.deepEqual(storedCheck(wt), passed, 'the passed result is reused as it stands');
  assert.equal(passed.state, 'passed');
  // The start says it reused the passed check, in front of the stored result it carries unchanged.
  assert.match(out, new RegExp(`## Mechanical check\\n\\nReused: the check of this code already passed \\(run ${done.id}\\); no new check was started\\.\\n\\nTasks: all\\.`), `the reuse start did not print the reuse line: ${out}`);
  assert.deepEqual(storedCheck(wt), passed, 'the start printed the reuse line without changing the stored check');
  assert.match(out, /- Checked on: code [0-9a-f]{40} · default branch [0-9a-f]{40} · project check passed/);
  assert.match(out, /flags: none/);
}));

// A failed check is a result, not a gap: the next start returns the stored failure as it stands instead of quietly running the same
// check again, and only `--fresh` asks for another attempt.
test('reuse: a stored failed result is returned as it stands and starts no second run; --fresh starts one', () => inRepo(repo => {
  const wt = delivered(repo), host = fake(),
    env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  // A failing candidate, so the run's terminal result is a failure that a restart must report rather than hide behind a new run.
  writeFileSync(join(wt, 'search.txt'), 'wrong\n'); commit(wt, 'broken candidate');
  assert.match(start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'}).output, /the check is running \(run [^)]+\)/);
  const done = waitTerminal(wt);
  assert.equal(done.state, 'failed');
  assert.equal(unless(() => storedCheck(wt)?.state === 'failed'), true, `the failed check was not stored with the start: ${JSON.stringify(storedCheck(wt))}`);
  const failed = storedCheck(wt), wakes = () => host.calls().filter(a => a[0] === 'heartbeat' && a[1] === 'create').length, before = wakes();
  // The explicit check command, on a host that could start a background run, returns the stored failure instead.
  const out = deliverCheckCommand(hostCtx(wt, {env}), {name: 'p1'}).output;
  const again = R.readRun(wt, 'p1');
  assert.equal(again.generation, 1, 'the stored failed result is reused: no second generation is claimed');
  assert.equal(again.id, done.id);
  assert.equal(again.state, 'failed');
  assert.equal(wakes(), before, 'no wake-up is set for a check that is not started');
  // The whole stored check is printed, with its reuse line in front of it, and the stored result itself is unchanged.
  assert.match(out, /Reused: the check of this code already failed \(run [^)]+\); no new check was started\./);
  assert.match(out, /^# Mechanical delivery check: plan p1$/m, 'the reused result is the whole stored check, not a state line');
  assert.match(out, /^## Proofs run$/m);
  assert.deepEqual(storedCheck(wt), failed, 'the failed result is reused as it stands');
  // --fresh is how another attempt is asked for: it claims a new generation instead of returning the stored failure.
  const fresh = deliverCheckCommand(hostCtx(wt, {env}), {name: 'p1', fresh: true});
  assert.equal(fresh.running, true);
  assert.notEqual(fresh.id, done.id);
  const newer = R.readRun(wt, 'p1');
  assert.equal(newer.generation, 2, '--fresh started a new run');
  assert.match(String(newer.state), /starting|running/);
  waitTerminal(wt);
}));
