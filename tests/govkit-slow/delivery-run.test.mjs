// The verification run's contracts: what makes evidence the same (identity), one recoverable check generation (lifecycle),
// and how a finished check reaches the responsible session (notification).
// Decisions on fake processes and time, with a minimum real Git snapshot and the actual start/next boundaries.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, rmSync, readFileSync, existsSync, appendFileSync, readdirSync} from 'node:fs';
import {spawnSync, spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import {deliverCheck, deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {passOfEntries} from '../../govkit/bin/lib/deliver-core.mjs';
import {withCheckLock} from '../../govkit/bin/lib/check-lock.mjs';
import {processRef} from '../../govkit/bin/lib/launch.mjs';
import {start} from '../../govkit/bin/lib/action.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {removeChange} from '../../govkit/bin/lib/complete.mjs';
import {git, inRepo, seed, approveIntent, PLAN, built, kitRoot, ctx, fill, route} from '../govkit/fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from '../govkit/flow.mjs';

async function plannedModule(name) {
  try { return await import(`../../govkit/bin/lib/${name}.mjs`); }
  catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND' || !e.message.includes(`/${name}.mjs`)) throw e; }
}
const R = await plannedModule('verification-run');
const V = await plannedModule('verification-inputs');

import {hand} from '../../govkit/bin/lib/hand.mjs';
import {recordNew} from '../../govkit/bin/lib/record-cmd.mjs';
import {fake, cleanup, ctx as hostCtx, packetOf} from '../govkit/hand-shared.mjs';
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
const traceFile = wt => join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'test.trace');
// A check whose first proof waits for a file the test makes, so a launched child stays live until the test decides; the gate
// path reaches the child through its environment, and the test owns the child it made.
const GATE = 'GOVKIT_COORDINATION_GATE';
const GATED_PROOF = '`echo one >> "${GOVKIT_FIXTURE_TRACE:-/dev/null}"; while [ ! -f "$GOVKIT_COORDINATION_GATE" ]; do sleep 0.05; done; cat search.txt` exits 0 and prints `DELIVERED-FILE`';
const commonOf = wt => git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim();
// Waits for a file to satisfy a small node test, without sleeping in this process: the watcher is its own short-lived child.
const WAITER = `
const fs = require('fs'), path = require('path'), f = process.argv[1], want = process.argv[2], end = Date.now() + Number(process.argv[3]);
const ok = () => { try { const r = JSON.parse(fs.readFileSync(f, 'utf8')); return want.split(',').includes(r.state); } catch { return false; } };
if (ok()) process.exit(0);
const w = fs.watch(path.dirname(f), () => { if (ok()) { w.close(); process.exit(0); } });
setTimeout(() => { w.close(); process.exit(ok() ? 0 : 1); }, Math.max(0, end - Date.now()));
`;
const waitRunTerminal = (file, ms = 20000) => spawnSync(process.execPath, ['-e', WAITER, file, 'passed,failed,timed out', String(ms)], {timeout: ms + 5000});
// Sends SIGKILL to a detached child's whole process group, which is the child the fixture launched: no production stop is assumed.
const killOwned = ref => {
  const pid = Number(/^pid:(\d+)/.exec(String(ref ?? ''))?.[1]);
  if (!Number.isInteger(pid) || pid <= 1) return false;
  try { process.kill(-pid, 'SIGKILL'); return true; } catch { try { process.kill(pid, 'SIGKILL'); return true; } catch { return false; } }
};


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
// The delivered route is still to be taken: the evidence is filed, and the governed route is what starts the review and the check.
function buildAwaitingDelivered(repo) {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["sh", "-c", "echo project >> ${GOVKIT_FIXTURE_TRACE:-/dev/null}; grep -qx DELIVERED-FILE search.txt"]\n  timeout: 20\n');
  commit(repo, 'trusted default check');
  approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Proof: .*/m, `Proof: ${GATED_PROOF}`) + second});
  passPlanReview(wt);
  start(ctx(wt), {action: 'execute', name: 'p1'});
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\n');
  const file = join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md');
  fill(file, {extra: {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker: 'this session · test'}});
  writeFileSync(file, readFileSync(file, 'utf8').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  return wt;
}
const awaitingDelivered = repo => built(repo, buildAwaitingDelivered);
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
test('coordination: review admission — the governed delivery route and terminal recovery admit one reviewer, from its own completed check', () => inRepo(repo => {
  const wt = awaitingDelivered(repo), host = fake(), gate = join(commonOf(wt), 'gate'), trace = traceFile(wt);
  const env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  const c = hostCtx(wt, {env, launcher: host.l});
  const hands = () => { try { return readdirSync(join(wt, '.govkit', 'hand')).filter(n => n.startsWith('delivery-review-')); } catch { return []; } };
  let child = null;
  withLauncherEnv(host, () => {
    process.env[GATE] = gate; process.env.GOVKIT_FIXTURE_TRACE = trace;
    try {
      writeFileSync(trace, '');
      // The governed delivery route starts the delivery review and its one check, and no reviewer is chosen or handed while that
      // check has no result.
      const routed = route(c, {action: 'execute', name: 'p1', route: 'delivered'});
      const rec = R.readRun(wt, 'p1');
      child = rec?.child;
      assert.ok(rec, `the governed route claimed one check generation: ${routed.output}`);
      assert.equal(rec.state, 'running', 'the claimed generation is still running');
      assert.deepEqual(hands(), [], 'no reviewer is handed while the check is pending');
      const generation = rec.generation;
      // Record-only reads: the reviewer draft and a second start read the run and start nothing, and hand nobody.
      recordNew(c, {name: 'p1', kind: 'delivery-review'});
      start(c, {action: 'delivery-review', name: 'p1'});
      assert.equal(R.readRun(wt, 'p1').generation, generation, 'the reads claimed no second generation');
      assert.deepEqual(hands(), [], 'no reviewer is handed by a record read');
      // A direct hand while the check is pending waits or is refused; it never chooses a reviewer from an unfinished result.
      let refusedHand = null;
      try { refusedHand = hand(c, {name: 'p1', unit: 'delivery-review'}); } catch (e) { refusedHand = e; }
      assert.deepEqual(hands(), [], `no reviewer is handed from a pending check: ${JSON.stringify(refusedHand?.output ?? refusedHand?.message ?? refusedHand)}`);
      assert.ok(refusedHand instanceof Error || /wait|not ready|no result|until/i.test(refusedHand?.output ?? ''), 'the refusal or wait names the unfinished check');
      // The check's own terminal result: the gated proof is released, and the one generation publishes what it ran.
      writeFileSync(gate, 'go');
      const waited = waitRunTerminal(join(commonOf(wt), 'govkit', 'verification', 'p1', 'run.json'));
      assert.equal(waited.status, 0, 'the check reached its terminal result');
      const done = R.readRun(wt, 'p1');
      assert.equal(done.state, 'passed', 'the check passed');
      assert.equal(done.id, rec.id, 'the terminal result belongs to the same claimed generation');
      assert.equal(done.generation, generation, 'no second generation was claimed');
      assert.deepEqual(readFileSync(trace, 'utf8').split('\n').filter(Boolean).sort(), ['one', 'project', 'two'], 'one actual check ran, once per command');
      // Terminal recovery is what admits the reviewer, and it admits exactly one, with this generation's completed result and doubts.
      const recovered = cli(wt, env, 'next', 'p1', '--timed');
      const made = hands();
      assert.equal(made.length, 1, `exactly one reviewer is due after the check ended: ${JSON.stringify(made)} ${recovered}`);
      assert.equal(R.readRun(wt, 'p1').generation, generation, 'the recovery started no new generation');
      assert.equal(R.readRun(wt, 'p1').state, 'passed', 'the recovery used the completed result');
      const packet = packetOf(wt, made[0]);
      assert.match(packet, /## Mechanical check/, 'the packet holds the completed current result');
      assert.match(packet, /- Checked on: code [0-9a-f]{40}/, 'the packet names the checked code');
      assert.match(packet, /- Inputs: version \d+ · project [0-9a-f]{64}/, 'the packet holds the result\u2019s run identity');
      assert.match(packet, /flags: none/, 'the packet holds the result\u2019s doubts');
      assert.doesNotMatch(packet, /no result may be recorded|check is (starting|running)/, 'no pending notice stands in for the result');
    } finally {
      try { writeFileSync(gate, 'go'); } catch { /* the repo may be gone */ }
      killOwned(child);
      delete process.env[GATE]; delete process.env.GOVKIT_FIXTURE_TRACE;
    }
  });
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
function withLauncherEnv(host, fn) {
  const was = {GOVKIT_PASEO_CLI: process.env.GOVKIT_PASEO_CLI, PASEO_AGENT_ID: process.env.PASEO_AGENT_ID};
  process.env.GOVKIT_PASEO_CLI = host.l.cli; process.env.PASEO_AGENT_ID = 'responsible-session';
  try { return fn(); } finally {
    for (const [k, v] of Object.entries(was)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  }
}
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
test('wakeup: starting a delivery review while a background check is running prints the next check time', () => inRepo(repo => {
  const wt = delivered(repo, {proof: SLOW_PROOF}), host = fake(),
    env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  withLauncherEnv(host, () => {
    const first = start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'}).output;
    const scheduled = /the next check is at (\d{4}-\d\d-\d\dT[\d:.]+Z)/.exec(first);
    assert.ok(scheduled, `the normal delivery-review start printed the next check time: ${first}`);
    const running = R.readRun(wt, 'p1');
    assert.equal(running.state, 'running');
    assert.equal(running.wakeupAt, scheduled[1], 'the run record keeps the scheduled wake time');
    const again = start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1', full: true}).output;
    assert.ok(again.includes(`the next check is at ${scheduled[1]}`), `a start while the check is still running printed its wake time: ${again}`);
    waitTerminal(wt);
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

// ---- one process reference, and one current result (plan delivery-check-coordination, tasks 2 and 3)
const D = await import('../../govkit/bin/lib/deliver.mjs');
// The check as the one initiator runs it, with the shell commands recording their own execution outside the candidate.
function countedCommand(wt, options = {}) {
  const file = traceFile(wt), old = process.env.GOVKIT_FIXTURE_TRACE;
  writeFileSync(file, ''); process.env.GOVKIT_FIXTURE_TRACE = file;
  try {
    const out = deliverCheckCommand(hostCtx(wt), {name: 'p1', ...options});
    return {out, trace: readFileSync(file, 'utf8').split('\n').filter(Boolean)};
  } finally { if (old === undefined) delete process.env.GOVKIT_FIXTURE_TRACE; else process.env.GOVKIT_FIXTURE_TRACE = old; }
}

test('coordination: process reference — a launched check is live at the production recovery boundary, not an unknown state', () => inRepo(repo => {
  const wt = delivered(repo, {proof: GATED_PROOF}), gate = join(commonOf(wt), 'gate'), host = fake();
  const env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  let child = null;
  withLauncherEnv(host, () => {
    process.env[GATE] = gate;
    try {
      // The production check start: the normal delivery-review start, on a host that can notify and wake a session, leaves one
      // generation to a detached child and returns while it is still running.
      assert.match(start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'}).output, /check is running|running \(run/, 'the check was started in the background');
      const rec = R.readRun(wt, 'p1');
      child = rec?.child;
      assert.equal(rec?.state, 'running', 'the claimed generation is running');
      // The production recovery boundary reads the very process the launcher made: a live child is `running`.
      const seen = R.recover(wt, {name: 'p1'});
      assert.equal(seen.id, rec.id, 'the recovery reads the same generation');
      assert.equal(seen.state, 'running', `a live launched child is read as running, not ${seen.state}`);
    } finally {
      // Independent cleanup on any failure: release the proof, then kill the process group this test made. Never the stop under test.
      try { writeFileSync(gate, 'go'); } catch { /* the repo may be gone */ }
      killOwned(child);
      delete process.env[GATE];
    }
  });
}));

// The lifecycle classes over supplied host facts and an injected clock: live, a proved stop, a lost owner, an unknown probe and a
// reference the host never issued are told apart, and a stop is never inferred from what the host cannot establish.
test('coordination: process reference — a proved stop, a lost owner and an unknown or unowned reference stay separate', () => inRepo(repo => {
  let now = 0, stops = 0;
  const states = new Map();
  const host = (state, stopTree = id => states.set(id, 'stopped')) => ({clock: () => now, launch: id => { states.set('owned', 'live'); return 'owned'; },
    state: typeof state === 'function' ? state : () => states.get('owned') ?? 'unknown', stopTree});
  // Live, before its ceiling: the run is running and nothing is stopped.
  const began = R.begin(repo, {name: 'p1', inputs: 'coordination', ceiling: 60, host: host(() => states.get('owned') ?? 'unknown')});
  assert.equal(began.state, 'running');
  assert.equal(R.recover(repo, {name: 'p1', inputs: 'coordination', host: host(() => states.get('owned') ?? 'unknown')}).state, 'running');
  assert.equal(stops, 0, 'a live run is not stopped');
  // Past its ceiling, the host proves the stop: the run is timed out, once.
  now = 61000;
  const proved = R.recover(repo, {name: 'p1', inputs: 'coordination', host: host(() => states.get('owned') ?? 'unknown', id => { stops += 1; states.set(id, 'stopped'); })});
  assert.equal(proved.state, 'timed out', 'a proved stop past the ceiling is a timeout');
  assert.equal(stops, 1, 'the stop is asked once');
  // A live run whose owner the facts say has stopped is lost, never a pass and never a new launch.
  const second = R.begin(repo, {name: 'p2', inputs: 'coordination', ceiling: 60, host: host(() => 'live')});
  assert.equal(second.state, 'running');
  assert.equal(R.recover(repo, {name: 'p2', inputs: 'coordination', host: host(() => 'stopped')}).state, 'lost', 'a run whose child stopped is lost');
  // A denied probe is unknown: not running, not stopped, no stop of a process the host cannot establish.
  const denied = {clock: () => now, launch: () => 'denied', state: () => { const e = new Error('permission denied'); e.code = 'EPERM'; throw e; }, stopTree: () => { stops += 1; }};
  assert.equal(R.begin(repo, {name: 'p3', inputs: 'coordination', ceiling: 60, host: denied}).state, 'running');
  now = 122000;
  assert.equal(R.recover(repo, {name: 'p3', inputs: 'coordination', host: denied}).state, 'uncertain', 'an unreadable state is uncertain');
  // A reference the host never issued cannot be stopped or read as a proved stop.
  let killed = 0;
  const unowned = {clock: () => now, launch: () => 'unowned', state: () => 'unknown', stopTree: () => { killed += 1; return 'unknown'; }};
  assert.equal(R.begin(repo, {name: 'p4', inputs: 'coordination', ceiling: 60, host: unowned}).state, 'running');
  now += 61000;
  assert.equal(R.recover(repo, {name: 'p4', inputs: 'coordination', host: unowned}).state, 'uncertain', 'an unknown reference is uncertain');
  assert.equal(killed, 1, 'the stop of an unknown reference proved nothing, so the run is uncertain, never stopped');
}));

// The production adapter's own stop decision, over one controlled owned child and injected time: the owned group is stopped and
// its stop confirmed past the ceiling, and a reused pid, a bare reference or a failed probe sends no signal and stays unknown.
test('coordination: process reference — the production adapter stops only an owned timeout and never signals a reused or unowned one', () => inRepo(repo => {
  const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {detached: true, stdio: 'ignore'});
  child.on('error', () => {});
  child.unref();
  const pid = child.pid, owned = processRef(pid);
  // Whether the controlled child can still run: a killed leader stays a zombie until this process reaps it, and a zombie runs nothing.
  const running = () => { try { return !/^\S+ \(.*\) Z/.test(readFileSync(`/proc/${pid}/stat`, 'utf8')); } catch { return false; } };
  try {
    assert.match(String(owned), new RegExp(`^pid:${pid}@\\d+$`), 'the launched child carries the start that proves its ownership');
    let now = 0;
    const host = {...D.backgroundHost({repo}), launch: () => owned, clock: () => now};
    assert.equal(host.state(owned), 'live', 'the owned group is live');
    // A reused pid, the bare number for the same pid, and a reference the host cannot read are not that authority: no signal, and unknown.
    for (const ref of [`pid:${pid}@0`, `pid:${pid}`, null]) {
      assert.equal(host.state(ref), 'unknown', `${ref} is not a state this generation owns`);
      assert.equal(host.stopTree(ref), 'unknown', `${ref} is never signalled`);
    }
    assert.equal(running(), true, 'a reference that does not own the process sent no signal');
    // The real run: claimed on the detached adapter with injected time, running before its ceiling, and not stopped.
    assert.equal(R.begin(repo, {name: 'p5', inputs: 'ownership', ceiling: 60, host}).state, 'running');
    assert.equal(R.recover(repo, {name: 'p5', inputs: 'ownership', host}).state, 'running', 'a live owned run is running');
    assert.equal(running(), true, 'a live run is not stopped before its ceiling');
    // Past the ceiling: the owned group is stopped and its stop is confirmed, so the generation is timed out, never replaced.
    now = 61000;
    assert.equal(R.recover(repo, {name: 'p5', inputs: 'ownership', host}).state, 'timed out', 'the owned timeout path is stopped and proved');
    assert.equal(running(), false, 'the owned group was stopped');
    assert.equal(R.readRun(repo, 'p5').state, 'timed out', 'the generation ends timed out on proof, not unknown');
  } finally {
    killOwned(owned);
    try { process.kill(-pid, 'SIGKILL'); } catch { /* already gone */ }
  }
}));

test('coordination: current result — the published terminal result of the same inputs is adopted, and a forged, incomplete or changed one is not', () => inRepo(repo => {
  const wt = delivered(repo);
  assert.ok(R, 'the verification-run module is not built');
  const first = counted(wt);
  assert.equal(first.dc.state, 'passed');
  assert.equal(first.runs, 3, 'the first check ran both proofs and the project check');
  const before = R.readRun(wt, 'p1');
  assert.ok(before && ['passed', 'failed', 'timed out'].includes(before.state), 'the check published its terminal result');
  // The same inputs asked again: the current generation's result is the result, so nothing runs and the whole check is returned.
  const adopted = countedCommand(wt);
  assert.deepEqual(adopted.trace, [], `the adopted result ran nothing: ${JSON.stringify(adopted.trace)}`);
  assert.match(adopted.out.output, /^# Mechanical delivery check: plan p1$/m, 'the adopted result is the whole check');
  assert.equal(R.readRun(wt, 'p1').id, before.id, 'no second generation is claimed for the same inputs');
  // A result whose recorded inputs are not the current ones is not current: the check runs again.
  const runFile = join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit', 'verification', 'p1', 'run.json');
  const sound = readFileSync(runFile, 'utf8');
  const rec = JSON.parse(sound);
  writeFileSync(runFile, JSON.stringify({...rec, inputs: 'f'.repeat(64)}, null, 2));
  const forged = countedCommand(wt);
  assert.equal(forged.trace.length, 3, 'a result recorded against other inputs is not adopted');
  // A result without its typed verdicts is incomplete, and incomplete never stands for a pass.
  writeFileSync(runFile, JSON.stringify({...JSON.parse(readFileSync(runFile, 'utf8')), output: String(rec.output).replace(/^- Verdicts: .*$/m, '')}, null, 2));
  const incomplete = countedCommand(wt,);
  assert.equal(incomplete.trace.length >= 3, true, 'an incomplete result is not adopted');
  // A changed candidate is a different result: its proofs run again.
  writeFileSync(join(wt, 'search.txt'), 'wrong\n'); commit(wt, 'a broken candidate');
  const changed = countedCommand(wt);
  assert.equal(changed.trace.length, 3, 'changed inputs are never served from the earlier result');
  // A child of an older generation cannot publish over the current one.
  const older = R.readRun(wt, 'p1').id;
  assert.notEqual(older, before.id, 'a new generation was claimed');
  assert.equal(R.finish(wt, {name: 'p1', id: before.id, state: 'passed', output: 'late'}).refused, 'stale', 'a late child is refused');
}));

// The first check wake follows the check's own observed duration, inside the run's own configured bounds, is set once for the live
// generation, is not set again on ordinary progress, and is removed with the generation it was set for.
const WAIT_CLEAR = `
const fs = require('fs'), path = require('path'), f = process.argv[1], end = Date.now() + Number(process.argv[2]);
const ok = () => { try { return !('wakeupIds' in JSON.parse(fs.readFileSync(f, 'utf8'))); } catch { return false; } };
if (ok()) process.exit(0);
const w = fs.watch(path.dirname(f), () => { if (ok()) { w.close(); process.exit(0); } });
setTimeout(() => { w.close(); process.exit(ok() ? 0 : 1); }, Math.max(0, end - Date.now()));
`;
test('coordination: check wake — the first wake follows the check\u2019s observed duration within its bounds, and ends with it', t => inRepo(repo => {
  const wt = delivered(repo), host = fake(), runFile = join(commonOf(wt), 'govkit', 'verification', 'p1', 'run.json');
  const env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  const creates = () => host.calls().filter(a => a[0] === 'heartbeat' && a[1] === 'create');
  const deletes = () => host.calls().filter(a => a[0] === 'schedule' && a[1] === 'delete').map(a => a[2]);
  // A fake clock: the check runs in this process first, and its two clock readings per command make it take 600 s.
  const base = Date.now(); let now = base;
  t.mock.method(Date, 'now', () => now);
  const first = check(wt, {clock: () => (now += 100000)});
  assert.equal(first.state, 'passed');
  const took = R.readRun(wt, 'p1');
  const duration = took.endedAt - took.startedAt;
  assert.equal(duration, 600000, 'the check\u2019s own recorded duration is known');
  withLauncherEnv(host, () => {
    // The live generation: one timer, its first wake no earlier than the check's observed duration and inside the run's bound.
    const started = deliverCheckCommand(hostCtx(wt, {env}), {name: 'p1', limit: 120});
    const out = started.output;
    assert.equal(started.running, true, 'the check is running in the background');
    const running = R.readRun(wt, 'p1');
    assert.ok(['starting', 'running'].includes(running.state), `the background check is live: ${running.state}`);
    const scheduled = /the next check is at (\d{4}-\d\d-\d\dT[\d:.]+Z)/.exec(out);
    assert.ok(scheduled, `the live check set its wake-up: ${out}`);
    const lead = Date.parse(scheduled[1]) - now;
    assert.ok(lead >= duration, `no wake before the check\u2019s own observed duration: ${lead / 1000} s, against ${duration / 1000} s; now-base ${(now - base) / 1000} s, iso ${scheduled[1]}, ceiling ${running.ceiling}`);
    assert.equal(running.ceiling, 1040, 'the run\u2019s own bound is the configured one');
    assert.ok(lead <= running.ceiling * 1000, `the first wake is inside the run\u2019s own bound: ${lead / 1000} s, against ${running.ceiling} s`);
    assert.equal(creates().length, 1, 'one timer is set for the live generation');
    assert.deepEqual(running.wakeupIds, ['hb1'], 'the timer is kept with the generation it was set for');
    // Ordinary progress: another start on the same live generation sets no second timer and moves none.
    assert.match(deliverCheckCommand(hostCtx(wt, {env}), {name: 'p1', limit: 120}).output, /is running \(run [^)]+\)/);
    assert.equal(creates().length, 1, 'no second wake-up on ordinary progress');
    assert.deepEqual(R.readRun(wt, 'p1').wakeupIds, ['hb1'], 'the one timer is unchanged');
    // Terminal: the generation ends and its own timer goes with it.
    const waited = waitRunTerminal(runFile);
    assert.equal(waited.status, 0, 'the check reached its terminal result');
    assert.equal(R.readRun(wt, 'p1').state, 'passed');
    assert.equal(spawnSync(process.execPath, ['-e', WAIT_CLEAR, runFile, '15000'], {timeout: 20000}).status, 0, 'the ended check left no timer on its record');
    assert.deepEqual(deletes(), ['hb1'], 'the ended check removed its own timer');
    assert.equal(creates().length, 1, 'no timer was set for the ended generation');
    // Reusing the passed background run populates code, onto, and inputs from the published check.
    const reused = deliverCheckCommand(hostCtx(wt, {env}), {name: 'p1', limit: 120});
    assert.equal(reused.dc.reused, true, 'the passed background run is reused');
    assert.ok(reused.dc.inputs?.project, 'reused check carries pinned inputs');
    assert.match(reused.dc.code ?? '', /^[0-9a-f]+$/, 'reused check populates code');
    assert.match(reused.dc.onto ?? '', /^[0-9a-f]+$/, 'reused check populates onto');
  });
}));

// ---- stopping and invalidating a stale or superseded running check (task 3)
test('invalidation: new inputs or --fresh stop an owned running check and invalidate it only on proof', () => inRepo(repo => {
  let now = 100, launches = 0, stops = 0;
  const children = new Map();
  const host = {
    clock: () => now,
    launch() { const id = `owned-${++launches}`; children.set(id, 'live'); return id; },
    state: id => children.get(id) ?? 'unknown',
    stopTree(id) { stops += 1; children.set(id, 'stopped'); return 'stopped'; }
  };
  const a = R.begin(repo, {name: 'p1', inputs: 'old', host, ceiling: 60});
  assert.equal(a.state, 'running');
  now = 200;
  const stale = R.invalidate(repo, {name: 'p1', inputs: 'new', host});
  assert.deepEqual([stale.state, stale.invalidated], ['invalidated', true]);
  assert.equal(stops, 1, 'the owned live tree was stopped once');
  const rec = R.readRun(repo, 'p1');
  assert.equal(rec.state, 'invalidated');
  assert.equal(rec.endedAt, 200, 'endedAt is set on the proved stop');
  const b = R.begin(repo, {name: 'p1', inputs: 'new', host, ceiling: 60});
  assert.equal(b.started, true);
  assert.equal(b.generation, 2, 'the invalidated generation was replaced by the next one');
  now = 300;
  const fresh = R.invalidate(repo, {name: 'p1', inputs: 'new', fresh: true, host});
  assert.deepEqual([fresh.state, fresh.invalidated], ['invalidated', true]);
  assert.equal(R.readRun(repo, 'p1').endedAt, 300);
  // Without fresh and with the same inputs, a running check is left alone.
  const c = R.begin(repo, {name: 'p1', inputs: 'new', host, ceiling: 60});
  assert.equal(c.started, true);
  const untouched = R.invalidate(repo, {name: 'p1', inputs: 'new', host});
  assert.equal(untouched.invalidated, false);
  assert.equal(R.readRun(repo, 'p1').state, 'running');
  assert.equal(R.readRun(repo, 'p1').endedAt, undefined);
}));

test('invalidation: an unowned or unproved or uncertain running check stays blocked and uncertain, never replaced', () => inRepo(repo => {
  let now = 0, launches = 0, stops = 0;
  // An unowned reference: the host cannot prove it or stop it.
  const unowned = {
    clock: () => now,
    launch() { launches += 1; return 'unowned'; },
    state: () => 'unknown',
    stopTree() { stops += 1; return 'unknown'; }
  };
  const a = R.begin(repo, {name: 'p1', inputs: 'old', host: unowned, ceiling: 60});
  assert.equal(a.state, 'running');
  const inv = R.invalidate(repo, {name: 'p1', inputs: 'new', host: unowned});
  assert.deepEqual([inv.state, inv.invalidated], ['uncertain', false]);
  assert.equal(stops, 0, 'an unowned reference is never signalled');
  const rec = R.readRun(repo, 'p1');
  assert.equal(rec.state, 'running');
  assert.equal(rec.id, a.id);
  assert.equal(rec.endedAt, undefined);
  const again = R.begin(repo, {name: 'p1', inputs: 'new', host: unowned, ceiling: 60});
  assert.equal(again.started, false, 'no new generation replaces an unproved run');
  assert.equal(again.id, a.id);
  assert.equal(launches, 1);
  // An owned live tree whose stop is not proved is the same blocked uncertain outcome, never marked invalidated.
  const stuck = {
    clock: () => now,
    launch() { launches += 1; return 'stuck'; },
    state: () => 'live',
    stopTree() { stops += 1; return 'unknown'; }
  };
  const b = R.begin(repo, {name: 'p2', inputs: 'old', host: stuck, ceiling: 60});
  assert.equal(b.state, 'running');
  const unproved = R.invalidate(repo, {name: 'p2', inputs: 'new', host: stuck});
  assert.deepEqual([unproved.state, unproved.invalidated], ['uncertain', false]);
  assert.equal(R.readRun(repo, 'p2').state, 'running');
  assert.equal(R.readRun(repo, 'p2').endedAt, undefined);
  // A record already uncertain stays blocked under a fresh request and is not replaced.
  const failing = {
    clock: () => now,
    launch() { launches += 1; throw new Error('lost acknowledgement'); },
    state: () => 'unknown',
    stopTree() { stops += 1; return 'unknown'; }
  };
  assert.throws(() => R.begin(repo, {name: 'p3', inputs: 'old', host: failing, ceiling: 60}), /lost acknowledgement/);
  assert.equal(R.readRun(repo, 'p3').state, 'uncertain');
  const uncertain = R.invalidate(repo, {name: 'p3', inputs: 'new', fresh: true, host: failing});
  assert.deepEqual([uncertain.state, uncertain.invalidated], ['uncertain', false]);
  const blocked = R.begin(repo, {name: 'p3', inputs: 'new', host: failing, ceiling: 60});
  assert.equal(blocked.started, false);
  assert.equal(blocked.state, 'uncertain');
  assert.equal(R.readRun(repo, 'p3').state, 'uncertain');
}));

test('invalidation: new inputs stop and invalidate an owned stale background check and start a new generation', () => inRepo(repo => {
  const wt = delivered(repo, {proof: GATED_PROOF}), host = fake(), gate = join(commonOf(wt), 'gate');
  const env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  let child = null;
  withLauncherEnv(host, () => {
    process.env[GATE] = gate;
    try {
      assert.match(start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'}).output, /running/);
      const old = R.readRun(wt, 'p1'); child = old.child;
      assert.equal(old.state, 'running');
      assert.equal(old.generation, 1);
      // New inputs while the owned check is still running: a committed harmless change moves the checked code id.
      writeFileSync(join(wt, 'README.md'), readFileSync(join(wt, 'README.md'), 'utf8') + '\nchanged\n');
      commit(wt, 'new inputs while the check runs');
      const started = start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'});
      assert.match(started.output, /running|started|next check/i);
      const newer = R.readRun(wt, 'p1');
      assert.notEqual(newer.id, old.id, 'a new generation was claimed after the proved stop');
      assert.equal(newer.generation, 2);
      child = newer.child;
      assert.ok(host.calls().some(a => a[0] === 'schedule' && a[1] === 'delete' && a[2] === 'hb1'), 'the invalidated check\'s wake-up timer was cleared');
      assert.equal(unless(() => D.backgroundHost({repo: wt}).state(old.child) === 'stopped'), true, 'the stale owned tree was stopped');
      writeFileSync(gate, 'go');
      const done = waitTerminal(wt);
      assert.equal(done.state, 'passed');
      assert.equal(done.id, newer.id);
    } finally {
      try { writeFileSync(gate, 'go'); } catch { /* the repo may be gone */ }
      killOwned(child);
      delete process.env[GATE];
    }
  });
}));

test('invalidation: --fresh stops and invalidates an owned running check and starts a new generation', () => inRepo(repo => {
  const wt = delivered(repo, {proof: GATED_PROOF}), host = fake(), gate = join(commonOf(wt), 'gate');
  const env = {GOVKIT_SESSION: 's1', GOVKIT_LAUNCHER: '', GOVKIT_PASEO_CLI: host.l.cli, PASEO_AGENT_ID: 'responsible-session'};
  let child = null;
  withLauncherEnv(host, () => {
    process.env[GATE] = gate;
    try {
      assert.match(start(hostCtx(wt, {env}), {action: 'delivery-review', name: 'p1'}).output, /running/);
      const old = R.readRun(wt, 'p1'); child = old.child;
      assert.equal(old.state, 'running');
      assert.equal(old.generation, 1);
      const fresh = deliverCheckCommand(hostCtx(wt, {env}), {name: 'p1', fresh: true});
      assert.equal(fresh.running, true, '--fresh started a new background generation');
      assert.notEqual(fresh.id, old.id);
      const newer = R.readRun(wt, 'p1');
      assert.equal(newer.generation, 2, '--fresh replaced the running generation after a proved stop');
      child = newer.child;
      assert.ok(host.calls().some(a => a[0] === 'schedule' && a[1] === 'delete' && a[2] === 'hb1'), 'the invalidated check\'s wake-up timer was cleared');
      assert.equal(unless(() => D.backgroundHost({repo: wt}).state(old.child) === 'stopped'), true, 'the superseded owned tree was stopped');
      writeFileSync(gate, 'go');
      const done = waitTerminal(wt);
      assert.equal(done.state, 'passed');
      assert.equal(done.id, newer.id);
    } finally {
      try { writeFileSync(gate, 'go'); } catch { /* the repo may be gone */ }
      killOwned(child);
      delete process.env[GATE];
    }
  });
}));
