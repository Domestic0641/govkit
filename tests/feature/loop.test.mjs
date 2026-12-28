// Feature tests for the serial loop engine: cases that read a plan, record or proof input from git, lock a file store, or inspect a real process.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, writeSync, existsSync, chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {engine, executionPolicy, executionHost, workerCheck, loopTasks, loopCommand} from '../../govkit/bin/lib/loop.mjs';
import {memoryStore, emptyLoop, runLoop, progress, notify, dirtyBlocker, taskRec, authorizedPaths} from '../../govkit/bin/lib/loop-core.mjs';
import {fakePaseo} from '../govkit/fake-paseo.mjs';
import {fileStore, loopLines, leftOf} from '../../govkit/bin/lib/hand-store.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {usableSnapshot, worktreeProof, snapshotOf, draftEvidence} from '../../govkit/bin/lib/deliver.mjs';
import {hand, tasksPacket} from '../../govkit/bin/lib/hand.mjs';
import {fake, cleanup} from './hand-shared.mjs';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {inRepo, git, kitRoot, ctx, PLAN} from './fixtures.mjs';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';

after(cleanup);

const CHANGE_HEAD = '# Intent\n\n## Ratings & models\nRisk: low: bounded\nOpenness: low: known\nReach: low: local\n\n# Plan\n\n';
const PLAN_OF = kinds => `${CHANGE_HEAD}## Tasks

${kinds.map((k, i) => `### ${i + 1}. Task ${i + 1}

Realizes: something
Write: \`f${i + 1}.txt\`
Read: \`README.md\`
Verify: command
- ${i + 1}.1 \`f${i + 1}.txt\`: the file is written
Proof: \`test -f f${i + 1}.txt\`
Where: ${k === 'here' ? 'here: task boundary' : 'a worker'}
Profile: cheap-executor: a small edit
`).join('\n')}`;
const UNIFIED_PLAN = tasks => `${CHANGE_HEAD}## Tasks\n\n${tasks.map((t, i) => `### ${i + 1}. Task ${i + 1}\n\nRealizes: something\nWrite: ${t.write === null ? 'none' : (t.write ?? [`f${i + 1}.txt`]).map(x => `\`${x}\``).join(' ')}\nRead: \`README.md\`\nVerify: ${t.verify ?? 'command'}\nProfile: ${t.profile ?? 'cheap-executor'}: a small edit\nActions: none\n- ${i + 1}.1 \`${t.write?.[0] ?? `f${i + 1}.txt`}\`: the file is written\nProof: ${t.proof ?? `\`test -f f${i + 1}.txt\` shows the file`}\nWhere: ${t.where ?? 'a worker'}\n`).join('\n')}`;
const result = (task, {outcome = 'done', mark = 'all of it'} = {}) => `entry: 1
kind: evidence
record: plan-ledger
plan: demo
action: execute
route: pending
date: 2026-12-13
session: s1
base: abc1234
summary: ${mark}
task: ${task}
outcome: ${outcome}
worker: hand-${task}

## Done

${mark}

## Proof observed

passed

## Findings

none
`;
const EMPTY = {index: {}, worktree: {}};
function hostOf(over = {}) {
  const calls = {launch: [], notify: [], sleep: 0};
  const host = {
    snapshot: () => EMPTY, usable: usableSnapshot, changed: () => [], dirty: () => [],
    diff: () => 'diff --git a/f1.txt b/f1.txt\n+one\n',
    launch(loop, req) { calls.launch.push({...req}); return {ok: true, hand: `hand-${req.task}-${req.attempt}`, ref: `ref-${req.task}-${req.attempt}`}; },
    result: () => ({state: 'waiting'}),
    notify(loop, state, text) { calls.notify.push(text); return {ok: true}; },
    sleep() { calls.sleep += 1; },
    ...over,
  };
  return {host, calls};
}
function policyOf({proof = null, file = null, tasks = [1, 2]} = {}) {
  const filed = [];
  const p = {
    mode: 'execution',
    tasks: () => tasks.map(n => ({n, write: [`f${n}.txt`], read: [], profile: 'cheap-executor'})),
    proof: (loop, rec) => (proof ? proof(loop, rec) : {ok: true, verdict: 'passed', boundedOutput: '', command: `test -f f${rec.n}.txt`}),
    file: (loop, rec, got) => { filed.push({task: rec.n, hand: got?.hand}); return file ? file(loop, rec, got) : {ok: true}; },
  };
  return {p, filed};
}
const results = map => (loop, req) => { const got = map[`${req.task}:${req.attempt}`]; return got ? {...got, hand: `hand-${req.task}-${req.attempt}`} : {state: 'waiting'}; };
const returned = (task, opts) => ({...opts, state: 'returned', text: result(task, opts)});
const make = ({policy, host, store = memoryStore(), clock = () => 1_800_000_000_000}) => engine({plan: 'demo', policy, host, store, clock});
function waitPaseo(statuses) {
  let i = 0;
  let inspect = {Status: 'idle'};
  const dir = mkdtempSync(join(tmpdir(), 'fake-loop-wait-'));
  const f = fakePaseo({
    inspect: () => {
      const p = join(dir, 'inspect.json');
      return {out: existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : inspect};
    },
    wait: () => {
      const status = statuses[Math.min(i++, statuses.length - 1)];
      return {out: {status, message: status === 'timeout' ? 'Agent wait timed out.' : 'Agent is idle.'}};
    },
  });
  return {l: f.l, dir, calls: f.calls};
}
const deadPid = () => spawnSync(process.execPath, ['-e', '']).pid;

test('the loop host expands an untracked folder file by file', () => {
  inRepo(repo => {
    mkdirSync(join(repo, 'new'), {recursive: true});
    writeFileSync(join(repo, 'new', 'mine.txt'), 'mine\n');
    writeFileSync(join(repo, 'new', 'theirs.txt'), 'theirs\n');
    const dirty = executionHost({repo, ctx: null}).dirty({});
    assert.deepEqual([...dirty].sort(), ['new/mine.txt', 'new/theirs.txt'], 'the new folder is read as its files, not as one entry');
  });
});

test('a second loop run of a plan does not wait: it says it is already running and exits', () => {
  inRepo(repo => {
    const lock = `${fileStore(repo, 'demo').path}.run.lock`;
    mkdirSync(join(repo, '.govkit', 'hand'), {recursive: true});
    writeFileSync(lock, `${process.pid} ${new Date().toISOString()}\n`);
    const c = {repo, launcher: null, env: {}, kitRoot: join(repo, 'govkit')};
    try {
      mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
      writeFileSync(join(repo, 'plans', 'demo', 'change.md'), PLAN_OF(['eligible']));
      git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
      git(repo, 'checkout', '-q', '-b', 'change/demo');
      const out = loopCommand(c, {sub: 'run', name: 'demo'});
      assert.match(out.output, new RegExp(`already running \\(pid ${process.pid}\\)`));
    } finally { rmSync(lock, {force: true}); }
  });
});

test('the worktree proof runs the task\'s approved command against uncommitted edits and reports its failure without claiming a run', () => {
  inRepo(repo => {
    writeFileSync(join(repo, 'f1.txt'), 'one\n');   // uncommitted: the proof reads the worktree as it stands
    const ok = worktreeProof(repo, {name: 'demo', proof: {command: 'test -f f1.txt', expected: 'the file is there'}});
    assert.equal(ok.ok, true); assert.equal(ok.verdict, 'passed');
    assert.equal(ok.command, 'test -f f1.txt');
    assert.match(ok.inputs.id, /^[0-9a-f]{64}$/, 'the proof carries its own input record');
    const bad = worktreeProof(repo, {name: 'demo', proof: {command: 'test -f missing.txt', expected: 'the file is there'}});
    assert.equal(bad.ok, false); assert.equal(bad.verdict, 'failed');
    assert.match(bad.boundedOutput, /exit 1/);
    const slow = worktreeProof(repo, {name: 'demo', proof: {command: 'run slow-proof', expected: 'nothing'}, limit: 0.1, spawn: () => ({status: null, signal: 'SIGKILL', error: Object.assign(new Error('spawnSync ETIMEDOUT'), {code: 'ETIMEDOUT'})})});
    assert.equal(slow.verdict, 'timed out');
    assert.equal(existsSync(join(repo, '.git', 'govkit')), false, 'no verification run is claimed');
  });
});

test('V3: worktreeProof names the failing test in TAP and spec reports and asks for no times file', () => {
  inRepo(repo => {
    const seen = [];
    const spawn = (cmd, args, opts) => {
      seen.push({cmd, args, env: opts?.env ?? {}});
      const text = args[1] === 'node --test tap.test.mjs'
        ? 'TAP version 13\nnot ok 1 - tap failure name\n  ---\n  failureType: testCodeFailure\n  ---\n'
        : '✖ spec failure name (1.2ms)\nℹ tests 1\nℹ fail 1\n';
      writeSync(opts.stdio[1], text);
      return {status: 1, signal: null};
    };
    const tap = worktreeProof(repo, {name: 'demo', proof: '`node --test tap.test.mjs` passes', spawn});
    assert.equal(tap.ok, false);
    assert.match(tap.boundedOutput, /tap failure name/);
    assert.equal(tap.times, undefined);
    const spec = worktreeProof(repo, {name: 'demo', proof: '`node --test spec.test.mjs` passes', spawn});
    assert.equal(spec.ok, false);
    assert.match(spec.boundedOutput, /spec failure name/);
    assert.equal(spec.times, undefined);
    for (const call of seen) {
      assert.equal(call.env.GOVKIT_TEST_TIMES, undefined, 'no times file env var is passed');
      assert.doesNotMatch(call.args[1], /--test-reporter|test-times\.mjs/, 'no times reporter is injected');
    }
  });
});

test('executionPolicy verifies command, structural, structural-kit and observation tasks by their own mode', () => inRepo(repo => {
  const write = text => { mkdirSync(join(repo, 'plans', 'demo'), {recursive: true}); writeFileSync(join(repo, 'plans', 'demo', 'change.md'), text); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan demo'); };
  write(UNIFIED_PLAN([
    {verify: 'command', proof: '`test -f search.txt` shows the file'},
    {verify: 'structural', proof: 'none'},
    {verify: 'observation', proof: 'a reviewer reads the wording'},
  ]));
  const host = hostOf({result: (loop, req) => {
    if (req.task === 1) writeFileSync(join(repo, 'search.txt'), 'found\n');
    return {...returned(req.task), hand: `hand-${req.task}-${req.attempt}`};
  }});
  const loop = make({policy: executionPolicy({repo, name: 'demo'}), host: host.host});
  assert.equal(runLoop(loop).state, 'finished');
  assert.deepEqual(loop.state.tasks.map(t => t.attempts[0].proof.verdict), ['passed', 'structural', 'observation']);
  assert.deepEqual(loop.state.tasks.map(t => t.attempts[0].proof.command), ['test -f search.txt', null, null]);
}));

test('the loop host waits across bounded wait calls for a worker that outlives one slice, and a spent budget still stops the loop', () => {
  inRepo(repo => {
    const id = 'tasks-20261213120000';
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({state: 'returned', owner: 'loop', ref: 'a1'}));
    writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), result(1));
    const waits = waitPaseo(['timeout', 'timeout', 'idle']);
    try {
      const ctx = {repo, launcher: waits.l, env: {}};
      const got = executionHost({repo, ctx, wait: 120}).result({run: 'r1'}, {task: 1, attempt: 1, hand: id, ref: 'a1'});
      assert.equal(got.state, 'returned', 'the worker is waited for past its first slice, not read as an unverified launch');
      const slices = waits.calls().filter(c => c[0] === 'wait');
      assert.equal(slices.length, 3, 'the wait repeats until the worker is there');
      // A whole budget of timeouts is still the loop's timeout stop, and the hand is not read.
      const timed = waitPaseo(['timeout']);
      try {
        const host = executionHost({repo, ctx: {...ctx, launcher: timed.l}, wait: 1});
        assert.equal(host.result({}, {task: 1, attempt: 1, hand: id, ref: 'a1'}).state, 'timeout');
        assert.equal(timed.calls().filter(c => c[0] === 'wait').length, 1, 'the 1 s budget is one slice');
      } finally { rmSync(timed.dir, {recursive: true, force: true}); }
    } finally { rmSync(waits.dir, {recursive: true, force: true}); }
  });
});

test('a `pid:` hand is read from its process, so a plain `cli` launcher is never a launch-unknown block', () => {
  // A host that would fail the test loudly if its `wait` were asked about a process: a process ref is read from the process itself.
  const noisy = {kind: 'paseo', cli: join(tmpdir(), 'no-such-paseo-anywhere')};
  assert.equal(workerCheck({launcher: noisy, ref: `pid:${deadPid()}`, wait: 0}).state, 'idle', 'a finished process is a worker that is back');
  assert.equal(workerCheck({launcher: noisy, ref: `pid:${process.pid}`, wait: 0}).state, 'timeout', 'a live process is waited for, and a spent budget is the run\'s timeout');
  // A host with no `wait` at all is read the same way, and a worker already back is never slept on.
  let slept = 0;
  const cli = {kind: 'cli', cli: process.execPath};
  assert.equal(workerCheck({launcher: cli, ref: `pid:${deadPid()}`, wait: 5, sleep: () => { slept += 1; }, clock: () => 0}).state, 'idle');
  assert.equal(slept, 0, 'the state is read before any pause');
});

test('a finished worker that reports an error is settled by the result its hand holds, instead of being retried as a failure', () => {
  inRepo(repo => {
    // A loop-owned hand of an execute that is still started, with the worker's result already written: the session ends with an error.
    const id = 'tasks-20261214010000';
    mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
    const planText = UNIFIED_PLAN([{verify: 'observation', proof: 'none'}]);
    writeFileSync(join(repo, 'plans', 'demo', 'change.md'), planText);
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
    const commit = git(repo, 'rev-parse', 'HEAD').trim();
    writeFileSync(join(repo, '.git', 'info', 'exclude'), '.govkit/\n', {flag: 'a'});
    const loopInfo = {run: 'r1', task: 1, attempt: 1, profile: 'cheap-executor'};
    const assignment = {...tasksPacket({text: planText, plan: parsePlan(planText), tasks: [1], commit, gatesConfig: loadGatesConfig(repo, {kitRoot}).config, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).assignment, snapshot: snapshotOf(repo)};
    mkdirSync(join(repo, '.govkit', 'drafts', 'plan-demo'), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'drafts', 'plan-demo', '.start.json'), JSON.stringify({action: 'execute', target: 'demo', plan: 'demo'}));
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({id, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1],
      state: 'running', owner: 'loop', ref: 'a1', head: commit, assignment, loop: loopInfo}));
    writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), result(1).replace('## Proof observed\n\npassed', '## Proof observed\n\n- Expected: none\npassed'));
    const waits = waitPaseo(['error']);
    try {
      const real = executionHost({repo, ctx: {repo, launcher: waits.l, env: {}}, wait: 60});
      const got = real.result({run: 'r1'}, {task: 1, attempt: 1, hand: id, ref: 'a1'});
      assert.equal(got.state, 'returned', 'the worker has finished, so the result it left is read, not its last session state');
      assert.match(got.text, /all of it/);
      const h = JSON.parse(readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'));
      assert.equal(h.state, 'returned', 'the hand is taken in'); assert.equal(h.awaitingFiling, true, 'and settled before any retry is decided');
      // The engine then settles the attempt by its proof, and spends no retry on it.
      const host = {...hostOf().host, launch: () => ({ok: true, hand: id, ref: 'a1'}), result: (loop, req) => real.result(loop, req)};
      const loop = make({policy: policyOf({tasks: [1]}).p, host});
      assert.equal(progress(loop).action, 'dispatched');
      assert.equal(progress(loop).action, 'accepted', 'the attempt is settled by its proof, not retried into a second worker');
      assert.equal(taskRec(loop.state, 1).attempts.length, 1);
    } finally { rmSync(waits.dir, {recursive: true, force: true}); }
  });
});

test('a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again', () => {
  inRepo(repo => {
    // The session ends with an error while its hand is still uncertain and holds no result: the take-in cannot settle it, so the run stops for the
    // planner instead of reading the host's terminal state as a failed attempt.
    const id = 'tasks-20261214020000';
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({id, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1],
      state: 'unknown', owner: 'loop', ref: 'a1', assignment: {task: 1}, loop: {run: 'r1', task: 1, attempt: 1, profile: 'cheap-executor'}}));
    const waits = waitPaseo(['error']);
    try {
      const real = executionHost({repo, ctx: {repo, launcher: waits.l, env: {}}, wait: 60});
      const got = real.result({run: 'r1'}, {task: 1, attempt: 1, hand: id, ref: 'a1'});
      assert.equal(got.state, 'unknown', 'an unsettled hand is not a failed attempt');
      assert.match(got.why, /cannot be settled/);
      const {host} = hostOf();
      const loop = make({policy: policyOf({tasks: [1]}).p, host: {...host, launch: () => ({ok: true, hand: id, ref: 'a1'}), result: (l, req) => real.result(l, req)}});
      assert.equal(progress(loop).action, 'dispatched');
      assert.equal(progress(loop).action, 'blocked');
      assert.equal(loop.state.blocker.kind, 'launch-unknown');
      assert.equal(taskRec(loop.state, 1).attempts.length, 1, 'no second attempt is made over a hand that could not be settled');
    } finally { rmSync(waits.dir, {recursive: true, force: true}); }
  });
});

test('a dead loop host with an idle worker no longer fences restart; a running worker still does', () => {
  for (const initial of ['running', 'blocked']) inRepo(repo => {
    git(repo, 'checkout', '-b', 'change/demo');
    mkdirSync(join(repo, '.govkit', 'drafts', 'plan-demo'), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'drafts', 'plan-demo', 'change.md'), PLAN_OF(['eligible']));
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
    writeFileSync(join(repo, '.git', 'info', 'exclude'), '.govkit/\n', {flag: 'a'});
    const runId = 'run-1', handId = 'tasks-20261217000002', store = fileStore(repo, 'demo'), handFile = join(repo, '.govkit', 'hand', handId, 'hand.json');
    const seed = () => {
      store.save({...emptyLoop({plan: 'demo', run: runId}), state: initial, host: {kind: 'detached', pid: deadPid()}, ...(initial === 'blocked' ? {blocker: {kind: 'timeout', why: 'late'}} : {})});
      mkdirSync(join(repo, '.govkit', 'hand', handId), {recursive: true});
      writeFileSync(handFile, JSON.stringify({id: handId, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1], state: 'out', owner: 'loop', ref: 'sess-1', loop: {run: runId, task: 1, attempt: 1}}));
    };
    const cliDir = mkdtempSync(join(tmpdir(), 'loop-idle-cli-'));
    const cliOf = (name, status) => { const f = join(cliDir, name); writeFileSync(f, `#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "${status}"}));\n`); chmodSync(f, 0o755); return {kind: 'paseo', cli: f, operations: {wakeup: true, close: true}}; };
    const ctxOf = launcher => ({repo, launcher, env: {}, kitRoot: join(repo, 'govkit')});
    try {
      seed();
      const running = loopCommand(ctxOf(cliOf('running.mjs', 'running')), {sub: 'stop', name: 'demo'});
      assert.equal(running.state, 'unresolved', `${initial}: a running worker is still refused`);
      assert.deepEqual(running.unresolved.map(u => [u.id, u.ref]), [[handId, 'sess-1']]);
      assert.match(running.output, new RegExp(`unresolved.*${handId}.*sess-1`));
      assert.throws(() => loopCommand(ctxOf(cliOf('running.mjs', 'running')), {sub: 'start', name: 'demo', startHost: () => ({kind: 'unknown'})}), e => e.message.includes('worker-unresolved'));

      seed();
      const idle = cliOf('idle.mjs', 'idle');
      const stopped = loopCommand(ctxOf(idle), {sub: 'stop', name: 'demo'});
      assert.equal(stopped.state, 'blocked', `${initial}: an idle worker behind a dead host counts as stopped`);
      const hand = JSON.parse(readFileSync(handFile, 'utf8'));
      assert.equal(hand.state, 'failed');
      assert.match(hand.why, /loop host gone, worker idle/);
      try { loopCommand(ctxOf(idle), {sub: 'start', name: 'demo', startHost: () => ({kind: 'unknown'})}); } catch (e) { assert.ok(!e.message.includes('worker-unresolved'), 'the idle worker no longer fences the start'); }

      // A closed, archived session is a confirmed terminal exit.
      seed();
      const closed = join(cliDir, 'closed.mjs');
      writeFileSync(closed, '#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "closed", Archived: true}));\n'); chmodSync(closed, 0o755);
      const gone = loopCommand(ctxOf({kind: 'paseo', cli: closed, operations: {wakeup: true, close: true}}), {sub: 'stop', name: 'demo'});
      assert.equal(gone.state, 'blocked');
      assert.doesNotMatch(gone.output, /unresolved/);
    } finally { rmSync(cliDir, {recursive: true, force: true}); }
  });
});

test('loop start leaves execute started whether the start record said planning or was absent', () => {
  for (const before of ['planning', null]) inRepo(repo => {
    mkdirSync(join(repo, 'plans', 'demo'), {recursive: true}); mkdirSync(join(repo, '.govkit', 'drafts', 'plan-demo'), {recursive: true});
    writeFileSync(join(repo, 'plans', 'demo', 'change.md'), PLAN_OF(['eligible']));
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
    git(repo, 'update-ref', 'refs/remotes/origin/main', 'HEAD'); git(repo, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
    git(repo, 'checkout', '-q', '-b', 'change/demo'); git(repo, 'commit', '-q', '--allow-empty', '-m', 'own commit');
    writeFileSync(join(repo, '.git', 'info', 'exclude'), '.govkit/\n', {flag: 'a'});
    const startFile = join(repo, '.govkit', 'drafts', 'plan-demo', '.start.json');
    if (before) writeFileSync(startFile, JSON.stringify({action: before, target: 'plan demo'}));
    const out = loopCommand({repo, launcher: null, env: {}, kitRoot: join(repo, 'govkit')}, {sub: 'start', name: 'demo', host: hostOf().host, startHost: () => ({kind: 'unknown'})});
    assert.ok(out.run, `${before}: the loop was started`);
    assert.equal(JSON.parse(readFileSync(startFile, 'utf8')).action, 'execute', `${before}: execute is the started action`);
    // a loop start over an active loop is refused and leaves its record as it was
    const saved = fileStore(repo, 'demo').load();
    fileStore(repo, 'demo').save({...saved, state: 'running'});
    const beforeRec = fileStore(repo, 'demo').load();
    assert.throws(() => loopCommand({repo, launcher: null, env: {}, kitRoot: join(repo, 'govkit')}, {sub: 'start', name: 'demo', host: hostOf().host, startHost: () => ({kind: 'unknown'})}), /already running/);
    assert.deepEqual(fileStore(repo, 'demo').load(), beforeRec);
  });
});

test('Task admission across loopTasks and tasksPacket: reopening, escalation, 3->2 drop, stale/bare anchors', () => inRepo(repo => {
  const gatesConfig = loadGatesConfig(repo, {kitRoot}).config;
  const ratedPlan = (tasks, risk = 'low') => `# Intent
Items: item-a
## Ratings & models
Risk: ${risk}: bounded
Openness: low: known
Reach: low: local

# Plan

## Executive summary
- summary

## Tasks
### Tests
- none

### Documentation
- none

${tasks.map((t, i) => `### ${i + 1}. Task ${i + 1}

Realizes: Executive summary
Write: ${(t.write ?? [`f${i + 1}.txt`]).map(x => `\`${x}\``).join(' ')}
Read: \`README.md\`
Verify: ${t.verify ?? 'command'}
Profile: ${t.profile ?? 'executor'}: bounded edit
Actions: none
- ${i + 1}.1 \`${(t.write ?? [`f${i + 1}.txt`])[0]}\`: done
Proof: ${t.proof ?? `\`test -f f${i + 1}.txt\` shows the file`}
Where: ${t.where ?? 'a worker'}
`).join('\n')}`;

  // 1. Both directions in tasksPacket:
  //    a) here -> worker on reopening (stale anchor) and escalation (protected surface / high risk / non-command verify)
  const warmPlanText = ratedPlan([
    {where: 'here: parser boundary'},
    {where: 'here: protected boundary', write: ['capabilities/workflow.md']},
    {where: 'here: structural boundary', verify: 'structural', proof: 'none'},
  ]);
  const warmPlan = parsePlan(warmPlanText);
  const common = {text: warmPlanText, plan: warmPlan, commit: 'c1', gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []};

  // Fresh, unprotected, command-verified warm anchor -> planner-only in tasksPacket
  assert.throws(() => tasksPacket({...common, tasks: [1]}), /planner-only/);

  // Reopened without fresh anchor -> admitted for worker in tasksPacket
  assert.equal(tasksPacket({...common, tasks: [1], reopenedTasks: [1]}).numbers[0], 1);

  // Worker -> here with fresh anchor -> refused as planner-only in tasksPacket
  assert.throws(() => tasksPacket({...common, tasks: [1], reopenedTasks: [1], freshWarmTasks: [1]}), /planner-only/);

  // Escalation (protected surface, non-command verify, risk=high) forces worker even with valid warm anchor
  assert.equal(tasksPacket({...common, tasks: [2]}).numbers[0], 2);
  assert.equal(tasksPacket({...common, tasks: [3]}).numbers[0], 3);

  const highRiskText = ratedPlan([{where: 'here: high risk boundary'}], 'high');
  assert.equal(tasksPacket({text: highRiskText, plan: parsePlan(highRiskText), tasks: [1], commit: 'c1', gatesConfig, pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}).numbers[0], 1);

  // Without the approval rules nothing is admitted.
  assert.throws(() => tasksPacket({text: warmPlanText, plan: warmPlan, tasks: [1], commit: 'c1', pendingCount: 1, reopenedTasks: [], freshWarmTasks: []}), /requires gatesConfig/);

  // 3. 4 pending dropping to 3 in the serial loop (loop_min_tasks = 4):
  //    Task 1 is worker, Task 2 is `here: boundary`, Tasks 3-4 are worker.
  //    At 4 pending, task 1 is queued; task 2 is reached at remaining=3 (<4), so loopTasks stops at [1] and yields at 2 once task 1 is filed.
  mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'demo', 'change.md'), ratedPlan([
    {where: 'a worker'},
    {where: 'here: task 2 boundary'},
    {where: 'a worker'},
    {where: 'a worker'},
  ]));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'four tasks');
  assert.deepEqual(loopTasks(repo, 'demo', {kitRoot}).map(t => t.n), [1]);
  const host = hostOf({result: results({'1:1': returned(1)})});
  const basePol = executionPolicy({repo, name: 'demo'});
  const loop = make({policy: {...basePol, proof: () => ({ok: true, verdict: 'passed', boundedOutput: '', command: 'test -f f1.txt'})}, host: host.host});
  const r = runLoop(loop);
  assert.equal(r.state, 'blocked');
  assert.equal(loop.state.blocker.kind, 'where-here');
  assert.equal(loop.state.blocker.task, 2);
  assert.deepEqual(host.calls.launch.map(x => [x.task, x.attempt]), [[1, 1]], 'tasks after the yield point are not launched');

  // 4. All-here 4 tasks: at 4 pending task 1 is forced to loop; once task 1 is filed (3 pending), loop yields at task 2.
  writeFileSync(join(repo, 'plans', 'demo', 'change.md'), ratedPlan([
    {where: 'here: first boundary'},
    {where: 'here: second boundary'},
    {where: 'here: third boundary'},
    {where: 'here: fourth boundary'},
  ]));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'three here tasks');
  assert.deepEqual(loopTasks(repo, 'demo', {kitRoot}).map(t => t.n), [1]);
}));

test('a blocked loop with no pending task left in its worktree is no longer shown; with one it is', () => inRepo(repo => {
  mkdirSync(join(repo, 'plans/p1'), {recursive: true});
  writeFileSync(join(repo, 'plans/p1/change.md'), PLAN());
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'the plan');
  fileStore(repo, 'p1').save({plan: 'p1', run: 'loop-1', state: 'blocked', tasks: [], blocker: {why: 'stuck'}});
  assert.match(loopLines(ctx(repo)).join('\n'), /p1: blocked .*settle it/);
  writeFileSync(join(repo, 'plans/p1/ledger.md'), appendEntry('# Plan ledger: p1\n', 'entry: ?\nkind: evidence\ntask: 1\noutcome: done\n'));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'task 1 done');
  assert.deepEqual(loopLines(ctx(repo)), []);
}));

test('a restarted loop accepts a file exactly as its unfinished task\'s worker left it, and names one changed or modified later', () => inRepo(repo => {
  const id = 'tasks-20261214030000', handDir = join(repo, '.govkit', 'hand', id);
  mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
  const planText = UNIFIED_PLAN([{}]);
  writeFileSync(join(repo, 'plans', 'demo', 'change.md'), planText);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
  writeFileSync(join(repo, '.git', 'info', 'exclude'), '.govkit/\n', {flag: 'a'});
  mkdirSync(join(repo, '.govkit', 'drafts', 'plan-demo'), {recursive: true});
  writeFileSync(join(repo, '.govkit', 'drafts', 'plan-demo', '.start.json'), JSON.stringify({action: 'execute', target: 'demo', plan: 'demo'}));
  mkdirSync(handDir, {recursive: true});
  const head = git(repo, 'rev-parse', 'HEAD').trim(), loopInfo = {run: 'r1', task: 1, attempt: 1, profile: 'cheap-executor'};
  writeFileSync(join(handDir, 'hand.json'), JSON.stringify({id, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1], state: 'running', owner: 'loop',
    ref: 'a1', head, assignment: {task: 1, write: ['f1.txt'], snapshot: snapshotOf(repo)}, loop: loopInfo, started: '2026-12-14T03:00:00Z'}));
  writeFileSync(join(handDir, 'result.md'), result(1, {outcome: 'partly done'}));
  for (const f of ['f1.txt', 'extra.txt', 'later.txt']) writeFileSync(join(repo, f), 'the worker\n');
  const hour = new Date(Date.now() + 3_600_000); utimesSync(join(repo, 'later.txt'), hour, hour);
  const waits = waitPaseo(['idle']);
  try {
    writeFileSync(join(waits.dir, 'inspect.json'), JSON.stringify({Status: 'idle', CreatedAt: new Date(Date.now() - 60_000).toISOString(), UpdatedAt: new Date().toISOString()}));
    const context = {repo, kitRoot, launcher: waits.l, env: {}}, real = executionHost({repo, ctx: context, wait: 60});
    const policy = executionPolicy({repo, name: 'demo', ctx: context});
    const host = {...hostOf().host, launch: () => ({ok: true, hand: id, ref: 'a1'}), result: (l, req) => real.result(l, req)};
    const loop = make({policy: {...policy, tasks: () => [{n: 1, write: ['f1.txt'], read: [], profile: 'cheap-executor'}], authorized: () => []}, host});
    assert.equal(progress(loop).action, 'dispatched');
    assert.equal(progress(loop).action, 'blocked');
    const [entry] = draftEvidence(repo, 'demo'), header = k => entry.header.find(h => h.key === k)?.value.trim();
    assert.deepEqual([header('outcome'), header('route')], ['partly done', 'pending'], 'its findings are in the draft when the loop stops');
    assert.deepEqual([...policy.authorized()].sort(), ['extra.txt', 'f1.txt'], 'what the worker left is accepted; a file modified after its last turn is not');
    writeFileSync(join(repo, 'f1.txt'), 'someone else\n');
    assert.deepEqual(dirtyBlocker({paths: ['f1.txt', 'extra.txt'], authorized: policy.authorized()}).external, ['f1.txt'], 'a file changed since is named');
  } finally { rmSync(waits.dir, {recursive: true, force: true}); }
}));

test('the newest record of a path wins, a missing result still records what was left, and a deleted file is accepted as deleted', () => inRepo(repo => {
  assert.deepEqual(authorizedPaths({dirty: ['gone', 'back', 'other'], left: {gone: null, back: null}, current: {back: '100644 a', other: '100644 b'}}), ['gone']);
  mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'demo', 'change.md'), UNIFIED_PLAN([{}]));
  writeFileSync(join(repo, 'gone.txt'), 'before\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan');
  writeFileSync(join(repo, '.git', 'info', 'exclude'), '.govkit/\n', {flag: 'a'});
  const record = (id, o) => {
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({id, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1], ...o}));
  };
  record('tasks-20261214020000', {state: 'failed', started: '2026-12-14T02:00:00Z', left: {'f1.txt': '100644 older', 'gone.txt': '100644 older'}});
  const id = 'tasks-20261214030000';
  record(id, {state: 'running', ref: 'a1', started: '2026-12-14T03:00:00Z', assignment: {task: 1, write: ['f1.txt', 'gone.txt'], snapshot: snapshotOf(repo)}});
  writeFileSync(join(repo, 'f1.txt'), 'the newer worker\n'); rmSync(join(repo, 'gone.txt'));
  const waits = waitPaseo(['idle']);
  try {
    writeFileSync(join(waits.dir, 'inspect.json'), JSON.stringify({Status: 'idle', CreatedAt: new Date(Date.now() - 60_000).toISOString(), UpdatedAt: new Date().toISOString()}));
    assert.equal(handWait({repo, kitRoot, launcher: waits.l, env: {}, pollMs: 5}, {id}).state, 'failed', 'the worker wrote no result');
    const left = leftOf(repo, 'demo'), current = snapshotOf(repo).worktree;
    assert.deepEqual(left, {'f1.txt': current['f1.txt'], 'gone.txt': null});
    assert.deepEqual(authorizedPaths({dirty: ['f1.txt', 'gone.txt'], left, current}), ['f1.txt', 'gone.txt']);
  } finally { rmSync(waits.dir, {recursive: true, force: true}); }
}));

test('a loop running outside the planner session wakes the planner session saved at its start, once', () => {
  const fake = fakePaseo({send: {out: {}}});
  const launcher = fake.l, store = memoryStore();
  engine({plan: 'demo', policy: executionPolicy({repo: '/r', name: 'demo', ctx: {launcher, env: {PASEO_AGENT_ID: 'planner-1'}}}), host: hostOf().host,
    store, clock: () => 1000});
  assert.equal(store.load().plannerSession, 'planner-1');
  const {host} = hostOf({notify: (loop, state, text) => loop.policy.notify(loop, state, text)});
  const running = engine({plan: 'demo', policy: executionPolicy({repo: '/r', name: 'demo', ctx: {launcher, env: {}}}), host, store, clock: () => 2000});
  assert.equal(running.state.plannerSession, 'planner-1', 'the loop process keeps the session the record saved');
  running.state.state = 'blocked'; running.state.blocker = {kind: 'x', why: 'a blocker'};
  assert.equal(notify(running).ok, true);
  assert.equal(notify(running).skipped, true);
  const sent = fake.calls();
  assert.equal(sent.length, 1, 'one wake, and no second one');
  assert.deepEqual(sent[0].slice(0, 5), ['send', 'planner-1', '--behavior', 'queue', '--no-wait'], 'the session woken is the one that started the loop');
  assert.match(sent[0].at(-1), /stopped/);
});

test('V5: executionPolicy runs check.quick from the default branch after passed proofs on non-Markdown tasks', () => {
  const setup = (repo, quick, tasks) => {
    writeFileSync(join(repo, 'govkit.yaml'), `check:\n  command:\n    - node\n    - -e\n    - process.exit(0)\n  quick:\n${quick.map(x => `    - ${x}`).join('\n')}\n`);
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'config');
    git(repo, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
    git(repo, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
    git(repo, 'checkout', '-q', '-b', 'change/demo');
    mkdirSync(join(repo, 'plans', 'demo'), {recursive: true});
    writeFileSync(join(repo, 'plans', 'demo', 'change.md'), UNIFIED_PLAN(tasks));
    // A changed setting on the branch must never be used.
    writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command:\n    - node\n  quick:\n    - node\n    - -e\n    - process.exit(99)\n');
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'branch');
  };
  const runOne = (repo, {proofFn, quickSpawn, quickLimit} = {}) => {
    const host = hostOf({result: (loop, req) => {
      if (proofFn) proofFn(req);
      return {...returned(req.task), hand: `hand-${req.task}-${req.attempt}`};
    }});
    const loop = make({policy: executionPolicy({repo, name: 'demo', quickSpawn, quickLimit}), host: host.host});
    return {loop, out: runLoop(loop)};
  };

  // Passing quick check -> accepted; branch setting (exit 99) is ignored.
  inRepo(repo => {
    setup(repo, ['node', '-e', 'process.exit(0)'], [{write: ['src/a.mjs'], proof: '`node -e ""` passes'}]);
    const {loop, out} = runOne(repo);
    assert.equal(out.state, 'finished', JSON.stringify(loop.state.blocker));
  });

  // Failing quick check with empty output (exit 1) -> failed proof holding check output.
  inRepo(repo => {
    setup(repo, ['node', '-e', 'process.exit(1)'], [{write: ['src/a.mjs'], proof: '`node -e ""` passes'}]);
    const {loop, out} = runOne(repo);
    assert.equal(out.state, 'blocked');
    assert.equal(loop.state.tasks[0].attempts[0].proof.ok, false);
    assert.match(loop.state.tasks[0].attempts[0].proof.output, /exit 1/);
  });

  // Failing quick check with message -> planner sees the output.
  inRepo(repo => {
    setup(repo, ['node', '-e', 'console.error("quick-boom");process.exit(1)'], [{write: ['src/a.mjs'], proof: '`node -e ""` passes'}]);
    const {loop, out} = runOne(repo);
    assert.equal(out.state, 'blocked');
    assert.match(loop.state.tasks[0].attempts[0].proof.output, /quick-boom/);
  });

  // Stopped at limit -> accepted and runLoop prints the line saying so (no 10s real wait).
  inRepo(repo => {
    setup(repo, ['node', 'slow.mjs'], [{write: ['src/a.mjs'], proof: '`node -e ""` passes'}]);
    const {out} = runOne(repo, {quickLimit: 0.1, quickSpawn: () => ({status: null, signal: 'SIGKILL', error: Object.assign(new Error('ETIMEDOUT'), {code: 'ETIMEDOUT'})})});
    assert.equal(out.state, 'finished');
    assert.ok(out.lines.some(l => l.includes('quick check stopped at 10 s; the full check runs at delivery')), out.lines.join('\n'));
  });

  // Command that cannot start -> fails proof.
  inRepo(repo => {
    setup(repo, ['no-such-quick-check-bin-xyz'], [{write: ['src/a.mjs'], proof: '`node -e ""` passes'}]);
    const {loop, out} = runOne(repo);
    assert.equal(out.state, 'blocked');
    assert.equal(loop.state.tasks[0].attempts[0].proof.ok, false);
    assert.match(loop.state.tasks[0].attempts[0].proof.output, /could not start|ENOENT/);
  });

  // Does not run after a failed proof or for Markdown-only; DOES run for structural tasks touching code.
  inRepo(repo => {
    let calls = 0;
    const quickSpawn = () => { calls += 1; return {status: 0, signal: null}; };
    setup(repo, ['node', 'ok.mjs'], [{write: ['src/a.mjs'], proof: '`node -e "process.exit(1)"` fails'}]);
    assert.equal(runOne(repo, {quickSpawn}).out.state, 'blocked');
    assert.equal(calls, 0, 'quick check must not run after a failed proof');
  });
  inRepo(repo => {
    let calls = 0;
    const quickSpawn = () => { calls += 1; return {status: 0, signal: null}; };
    setup(repo, ['node', 'ok.mjs'], [{write: ['docs/note.md'], proof: '`node -e ""` passes'}, {write: ['src/a.mjs'], verify: 'structural', proof: 'none'}]);
    const {out} = runOne(repo, {quickSpawn});
    assert.equal(out.state, 'finished');
    assert.equal(calls, 1, 'quick check skips Markdown-only task and runs for structural code task');
  });
});
