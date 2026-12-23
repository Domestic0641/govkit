// The hand watcher: it waits for one worker, tells the handing session once, and records what it did in watch.json.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {runWatcher} from '../../govkit/bin/lib/watch.mjs';
import {NOLAUNCH} from './fixtures.mjs';
import {fakePaseo} from './fake-paseo.mjs';

const START = Date.parse('2026-12-19T12:00:00Z');
const iso = ms => new Date(START + ms).toISOString();

// An in-memory fake Paseo host: each `wait` answers the next scripted status, `inspect` answers the scripted session, `send` succeeds or fails.
// Every call is recorded, and the fake clock moves on by the slice a wait asked for, so nothing sleeps or spawns a process.
function fakeHost(t, {waits = [], inspect = {Status: 'idle'}, sendFails = false, hand = {}, duringWait = null}) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-watch-'));
  t.after(() => rmSync(dir, {recursive: true, force: true}));
  const repo = join(dir, 'repo'), folder = join(repo, '.govkit', 'hand', 'h1');
  const handFile = join(folder, 'hand.json');
  mkdirSync(folder, {recursive: true});
  writeFileSync(handFile, JSON.stringify({id: 'h1', plan: 'p', ref: 'agent-1', session: 'planner-1', state: 'running', started: new Date(START).toISOString(), ...hand}));
  let waitIndex = 0;
  const fake = fakePaseo({
    wait: () => ({out: {status: waits[waitIndex++] ?? 'timeout', message: ''}}),
    inspect: {out: inspect},
    send: sendFails ? {err: 'session not reachable', code: 1} : {out: {}},
  }, {
    onCall: args => {
      if (args[0] === 'wait' && duringWait) {
        writeFileSync(handFile, JSON.stringify({...JSON.parse(readFileSync(handFile, 'utf8')), ...duringWait}));
      }
    },
  });
  const clock = () => START + fake.calls().filter(c => c[0] === 'wait').reduce((n, c) => n + Number(c[c.indexOf('--timeout') + 1]) * 1000, 0);
  const watch = () => runWatcher({l: fake.l, repo, id: 'h1', clock, env: NOLAUNCH, pause: () => assert.fail('the watcher paused')});
  const sends = () => fake.calls().filter(c => c[0] === 'send');
  const inspects = () => fake.calls().filter(c => c[0] === 'inspect');
  const record = () => JSON.parse(readFileSync(join(folder, 'watch.json'), 'utf8'));
  return {watch, inspects, sends, record, calls: fake.calls};
}

const OUTCOMES = [
  {name: 'finishes', waits: ['idle'], inspect: {Status: 'idle'}, outcome: 'finished', notified: true},
  {name: 'errors', waits: ['error'], inspect: {Status: 'error'}, outcome: 'errored', notified: true},
  {name: 'is stopped', waits: ['unknown-status'], inspect: {Status: 'stopped'}, outcome: 'stopped', notified: true},
  {name: 'is archived', waits: ['error'], inspect: {Status: 'idle', Archived: true}, outcome: 'archived', notified: true},
];

test('watcher reports each worker outcome accurately and records watch.json', t => {
  for (const row of OUTCOMES) {
    const h = fakeHost(t, {waits: row.waits, inspect: row.inspect});
    const r = h.watch();
    assert.equal(r.outcome, row.outcome, row.name);
    assert.equal(r.notified, row.notified, row.name);
    assert.deepEqual(h.sends().map(c => c[1]), ['planner-1'], row.name);
    assert.match(h.sends()[0].at(-1), new RegExp(`h1.*${row.outcome}.*govkit next p\\b`), row.name);
    assert.deepEqual(h.record(), r, row.name);
  }
});

const NOTICES = [
  {name: 'returned but not taken in is told', hand: {state: 'returned', taken: false}, notified: true, sends: 1},
  {name: 'taken in while running is not told', duringWait: {state: 'returned', taken: true}, notified: false, sends: 0},
  {name: 'stopped while running is not told', duringWait: {state: 'failed'}, notified: false, sends: 0},
  {name: 'retried while running is not told', duringWait: {ref: 'agent-2'}, notified: false, sends: 0},
  {name: 'standalone hand names govkit next --timed', hand: {plan: null}, notified: true, sends: 1, match: /govkit next --timed/},
  {name: 'failed notice records its reason', sendFails: true, notified: false, sends: 1, why: /notice failed: .*not reachable/},
];

test('watcher decides whether to notify and what message to send from the reread hand', t => {
  for (const row of NOTICES) {
    const h = fakeHost(t, {waits: ['idle'], hand: row.hand, duringWait: row.duringWait, sendFails: row.sendFails});
    const r = h.watch();
    assert.equal(r.notified, row.notified, row.name);
    assert.equal(h.sends().length, row.sends, row.name);
    if (row.match) assert.match(h.sends()[0].at(-1), row.match, row.name);
    if (row.why) assert.match(r.why, row.why, row.name);
  }
});

test('watcher sends once as a queued message without polling, even across wait slices or repeated runs', t => {
  const sliced = fakeHost(t, {waits: ['timeout', 'timeout', 'timeout', 'idle', 'idle'], inspect: {Status: 'running'}});
  const r = sliced.watch();
  assert.equal(r.outcome, 'finished');
  assert.equal(r.notified, true);
  assert.equal(sliced.calls().filter(c => c[0] === 'wait').length, 4);
  assert.equal(sliced.sends().length, 1);
  assert.ok(sliced.sends()[0].includes('--behavior') && sliced.sends()[0].includes('queue'));
  assert.equal(sliced.inspects().length, 0);
  sliced.watch();
  assert.equal(sliced.sends().length, 1, 'a hand is told exactly once, however often it is watched');
});

const STOP_TIMES = [
  {name: 'reaching the last timed check ends with horizon and no notice', waits: [], hand: {wakeups: {ids: ['w1'], times: [iso(30 * 60_000)]}}, outcome: 'horizon', notified: false, sends: 0, minWaits: 2},
  {name: 'govkit hand again moves the stop time while the worker still runs', waits: ['timeout', 'idle'], hand: {wakeups: {times: [iso(50_000)]}}, duringWait: {wakeups: {times: [iso(3_600_000)]}}, outcome: 'finished', notified: true, sends: 1, minWaits: 2},
];

test('watcher honors the hand stop time and rereads it after each wait slice', t => {
  for (const row of STOP_TIMES) {
    const h = fakeHost(t, {waits: row.waits, hand: row.hand, duringWait: row.duringWait});
    const r = h.watch();
    assert.equal(r.outcome, row.outcome, row.name);
    assert.equal(r.notified, row.notified, row.name);
    assert.equal(h.sends().length, row.sends, row.name);
    assert.ok(h.calls().filter(c => c[0] === 'wait').length >= row.minWaits, row.name);
  }
});
