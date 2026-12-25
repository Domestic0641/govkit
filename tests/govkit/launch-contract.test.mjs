// One contract for every adapter of the launcher (launch.mjs): each operation is either done or declared missing with a reason, and none throws; and the
// permission mode of a Paseo start is pinned. An in-memory fake `paseo` is used; no process starts.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {startWorker, operationsOf, OPERATIONS, ownSession, workerState, lastWords, usageOf, renameSession, ensureWorkspace, closeSession, stopSession, setWakeup, removeWakeup} from '../../govkit/bin/lib/launch.mjs';
import {notifySession, waitWorker} from '../../govkit/bin/lib/turns.mjs';
import {fakePaseo as makeFake} from './fake-paseo.mjs';

const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = () => { const d = mkdtempSync(join(tmpdir(), 'kit-contract-')); made.push(d); return d; };

const ANSWERS = {run: {out: {id: 'plain1'}}, 'agent detach': {out: {}}, archive: {out: {}}, stop: {out: {}}, inspect: {out: {Status: 'idle', Model: 'm', LastUsage: {InputTokens: 1, OutputTokens: 2, CachedTokens: 3}}}, logs: {out: 'words\n'},
  'agent update': {out: {}}, 'project ls': {out: [{projectId: 'p1', path: '/r'}]}, 'workspace ls': {out: [{workspaceId: 'w1', name: 't', cwd: '/r'}]}, 'heartbeat create': {out: {id: 'hb1'}}, 'schedule delete': {out: {}}, send: {out: {}},
  wait: {out: {agentId: 'a', status: 'idle', message: 'Agent is idle.'}}};
const fakePaseo = (over = {}) => makeFake({...ANSWERS, ...over});

const OPTS = {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {'govkit-hand': 'h1'}, prompt: 'do it', logFile: null};

// ---- the contract: every operation of every adapter is done, or declared missing with a reason, and none throws
test('every Paseo operation is declared and succeeds, and every cli non-spawning operation obeys the contract without throwing', () => {
  const quiet = tmp(), log = join(quiet, 'w.log');
  const paseo = fakePaseo().l, cli = {kind: 'cli', cli: '/bin/true'};
  const calls = (l, env) => ({
    start: () => ({done: !!startWorker(l, {...OPTS, cwd: l.kind === 'cli' ? quiet : OPTS.cwd, logFile: log}).ref}),
    state: () => ({done: !!workerState(l, l.kind === 'cli' ? 'pid:1' : 'a').state}),
    lastWords: () => ({done: typeof lastWords(l, 'a', {logFile: log}) === 'string'}),
    usage: () => ({done: usageOf(l, 'a') !== null}),
    name: () => { const r = renameSession(l, 'a', 'planning · p'); return {done: r.ok === true, why: r.why}; },
    workspace: () => { const r = ensureWorkspace(l, {repo: '/r', path: '/r', title: 't'}); return {done: r.id !== null, why: r.why}; },
    close: () => { const r = closeSession(l, 'a'); return {done: r.ok === true, why: r.why}; },
    stop: () => { const r = stopSession(l, 'a'); return {done: r.ok === true, why: r.why}; },
    wakeup: () => { const r = setWakeup(l, {session: 's', first: new Date(Date.now() + 3_600_000), within: 0, prompt: 'p', name: 'n'}); const g = r.ok ? removeWakeup(l, r.ids) : r; return {done: r.ok === true && g.ok === true, why: r.why ?? g.why}; },
    notify: () => { const r = notifySession(l, 's', 'm', env); return {done: r.ok === true, why: r.why}; },
    ownSession: () => ({done: ownSession(l, {PASEO_AGENT_ID: 'me'}) !== null}),
    wait: () => { const r = waitWorker(l, 'a', {timeout: 5, env}); return {done: r.ok === true, why: r.why}; },
  });
  assert.deepEqual(OPERATIONS.filter(op => operationsOf(paseo)[op] !== true), [], 'Paseo declares every operation');
  assert.deepEqual(OPERATIONS.filter(op => operationsOf(cli)[op] === true), ['start', 'state', 'lastWords'], 'the command line declares these only');
  assert.ok(OPERATIONS.every(op => operationsOf(null)[op].cannot), 'no launcher has none');
  for (const [name, l] of Object.entries({paseo, cli})) {
    const ops = operationsOf(l), run = calls(l, {});
    assert.deepEqual(Object.keys(run), OPERATIONS, 'the contract covers every operation');
    for (const op of OPERATIONS) {
      if (name === 'cli' && op === 'start') continue; // spawning cli start is verified in tests/feature/real-processes.test.mjs
      let out;
      assert.doesNotThrow(() => { out = run[op](); }, `${name}.${op} must not throw`);
      if (ops[op] === true) assert.equal(out.done, true, `${name}.${op} is declared and must be done`);
      else {
        assert.equal(out.done, false, `${name}.${op} is declared missing and must not claim to be done`);
        assert.match(ops[op].cannot, /^this host cannot /, `${name}.${op} says why`);
        if (out.why !== undefined) assert.ok(String(out.why).length > 0, `${name}.${op} answers with a reason`);
      }
    }
  }
});

// ---- the permission mode of a start
const MODE_CASES = [
  {provider: 'claude', mode: 'auto'},
  {provider: 'antigravity', mode: 'full-access'},
  {provider: 'pi', mode: null},
  {provider: 'codex', mode: null},
  {provider: 'claude-bridge', mode: null},
];

test('every Paseo start is by `paseo run`, sets the mode of its provider, never bypassPermissions, and never calls the service', () => {
  for (const {provider, mode} of MODE_CASES) {
    const {l, calls} = fakePaseo();
    const result = startWorker(l, {...OPTS, provider});
    assert.equal(result.ref, 'plain1');
    assert.equal(Object.hasOwn(result, 'notice'), false, `${provider}: no notice field`);
    assert.equal(calls().length, 1, `${provider}: one paseo command, no service call`);
    const args = calls().find(c => c[0] === 'run');
    const i = args.indexOf('--mode');
    if (mode) assert.deepEqual(args.slice(i, i + 2), ['--mode', mode], provider);
    else assert.equal(i, -1, provider);
    assert.ok(!args.includes('bypassPermissions'), `${provider}: no bypassPermissions mode`);
  }
});

test('a review and a task each start in the mode of their harness, with the push block in the session\'s environment', () => {
  for (const {provider, mode} of MODE_CASES) {
    for (const job of ['review', 'work']) {
      const {l, calls} = fakePaseo();
      startWorker(l, {...OPTS, provider, job, pushOff: '/h/push-off.gitconfig'});
      const args = calls()[0], i = args.indexOf('--mode');
      if (mode) assert.deepEqual(args.slice(i, i + 2), ['--mode', mode], `${provider} ${job}`);
      else assert.equal(i, -1, `${provider} ${job}`);
      assert.deepEqual(args.flatMap((a, n) => (a === '--env' ? [args[n + 1]] : [])),
        ['GIT_CONFIG_COUNT=1', 'GIT_CONFIG_KEY_0=include.path', 'GIT_CONFIG_VALUE_0=/h/push-off.gitconfig'], `${provider} ${job}`);
    }
    const {l, calls} = fakePaseo();
    startWorker(l, {...OPTS, provider});
    assert.ok(!calls()[0].includes('--env'), `${provider}: a start that names no job passes no values`);
  }
});

// ---- waiting and the queued notice
test('waiting for a worker reads the JSON status, since idle and timeout both exit 0', () => {
  // One wait call is held to a slice under the 60 second process limit: a 540 second budget is not one call, and an idle answer returns at once.
  const a = fakePaseo({wait: {out: {agentId: 'a', status: 'idle', message: 'Agent is idle.'}}});
  assert.deepEqual(waitWorker(a.l, 'a', {timeout: 540}), {ok: true, state: 'idle', detail: 'Agent is idle.'});
  assert.deepEqual(a.calls(), [['wait', 'a', '--timeout', '55', '--json']]);
  const timed = fakePaseo({wait: {out: {agentId: 'a', status: 'timeout', message: 'Agent wait timed out.'}}});
  assert.deepEqual(waitWorker(timed.l, 'a', {timeout: 5}), {ok: true, state: 'timeout', detail: 'Agent wait timed out.'});
  // A longer budget than one slice is spent in bounded calls: 55 s twice, then the 10 s left.
  const sliced = fakePaseo({wait: {out: {agentId: 'a', status: 'timeout', message: 'Agent wait timed out.'}}});
  assert.deepEqual(waitWorker(sliced.l, 'a', {timeout: 120}), {ok: true, state: 'timeout', detail: 'Agent wait timed out.'});
  assert.deepEqual(sliced.calls(), [['wait', 'a', '--timeout', '55', '--json'], ['wait', 'a', '--timeout', '55', '--json'], ['wait', 'a', '--timeout', '10', '--json']]);
  for (const [answer, state] of [['permission', 'permission'], ['error', 'error'], ['wedged', 'unknown']]) {
    assert.equal(waitWorker(fakePaseo({wait: {out: {agentId: 'a', status: answer}}}).l, 'a').state, state);
  }
  assert.deepEqual(waitWorker(fakePaseo({wait: {out: {}}}).l, 'a'), {ok: false, why: 'paseo wait gave no status'});
  // However large the slice asked for, one call stays under the 60 s process limit.
  const big = fakePaseo({wait: {out: {agentId: 'a', status: 'idle'}}});
  waitWorker(big.l, 'a', {timeout: 540, slice: 120_000});
  assert.ok(Number(big.calls()[0][3]) < 60);
  // Time spent, not only answers, counts against the budget.
  let now = 0;
  const spending = fakePaseo({wait: {out: {agentId: 'a', status: 'timeout'}}});
  assert.equal(waitWorker(spending.l, 'a', {timeout: 30, slice: 10_000, clock: () => (now += 60_000)}).state, 'timeout');
  assert.equal(spending.calls().length, 1, 'no second call once the budget is gone');
  assert.equal(waitWorker(fakePaseo({wait: {code: 1, err: 'Error: agent not found'}}).l, 'a').ok, false);
  assert.deepEqual(waitWorker({kind: 'cli', cli: '/bin/true'}, 'pid:1'), {ok: false, cannot: true, why: 'this host cannot wait for a session to go idle'});
});

test('a worker title is cut to Paseo\'s 200-character limit without splitting a character', () => {
  const {l, calls} = fakePaseo();
  startWorker(l, {...OPTS, title: `research · standalone · ${'x'.repeat(174)}😀${'y'.repeat(100)}`});
  const args = calls().find(c => c[0] === 'run'), title = args[args.indexOf('--title') + 1];
  assert.ok(title.length <= 200, `title is ${title.length} long`);
  assert.doesNotMatch(title, /[\uD800-\uDBFF]$/);
  assert.ok(title.startsWith('research · standalone · xxx'));
});
