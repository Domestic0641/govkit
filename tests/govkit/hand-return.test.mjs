// A hand-over returns at once (task 2 of session-orchestration): the worker is started with the notice to the session that made it, a timed
// wake-up is set, the expected time comes from recorded results, and the minutes a worker ran are recorded with how its result came back. A fake `paseo`
// and a stub of the local service in the OS temp folder; the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync, spawn} from 'node:child_process';
import {hand, handWait, handStop, handAgain, handCheck, status, expectedMinutes, STARTING_MINUTES, draftsLockPath} from '../../govkit/bin/lib/hand.mjs';
import {usageTrailers, start, stageOf} from '../../govkit/bin/lib/action.mjs';
import {cronAt} from '../../govkit/bin/lib/launch.mjs';
import {git, KIT, toMeaning} from './fixtures.mjs';
import {SEP, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {fake, fakeResearch, inRepo, ctx, begin, question, drafts, handJson, writeResult, cleanup, service, refused} from './hand-shared.mjs';

after(cleanup);

const asked = repo => writeFileSync(join(drafts(repo), 'research.question.md'), question(1, 'Q1'));
// A commit on a branch that records `minutes` for a kind, as a route does.
const recorded = (repo, kind, minutes, i = 0) => git(repo, 'commit', '--allow-empty', '-q', '-m', `planning: x ${i}\n\nGovkit-Worker-Result: kind=${kind};minutes=${minutes};came=later`);
const zoneOf = args => args[args.indexOf('--timezone') + 1];
const heartbeats = calls => calls().filter(c => c[0] === 'heartbeat' && c[1] === 'create');

test('a hand-over returns at once: the worker has the notice, one timer named for the check starts at twice the expected time and repeats every ten minutes of its hour, and the output says so', async () => {
  const svc = await service();
  inRepo(repo => {
    begin(repo); asked(repo);
    const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env}, {l, calls} = fakeResearch(repo);
    const before = Date.now(), r = hand(ctx(repo, {launcher: l, env}), {name: 'p1', unit: 'research'}), after = Date.now();
    // The worker was started through the service, as a child of the session that handed it, and nothing waited.
    assert.equal(svc.requests().length, 1);
    assert.match(svc.requests()[0].url, /callerAgentId=me$/);
    assert.ok(!calls().some(c => c[0] === 'run' || (c[0] === 'agent' && c[1] === 'detach')));
    // 10 minutes expected for research (the starting figure), so the first check is 20 minutes after the hand-over; then every ten minutes for an hour.
    const hb = heartbeats(calls), zone = zoneOf(hb[0]);
    assert.equal(hb.length, 1, 'one timer');
    const firstMinute = t => cronAt(new Date(Math.ceil((t + 20 * 60_000) / 60_000) * 60_000), zone).split(' ')[0];
    assert.ok([before, after].some(t => hb[0][hb[0].indexOf('--cron') + 1].split(' ')[0].split(',')[0] === firstMinute(t)), `the first check is at twice the expected time: ${hb[0].join(' ')}`);
    assert.ok(!hb[0].includes('--max-runs'), 'no limit on its runs'); assert.match(hb[0][hb[0].indexOf('--expires-in') + 1], /^\d+m$/); assert.match(hb[0][2], /govkit next p1 --timed/);
    assert.equal(hb[0][hb[0].indexOf('--name') + 1], 'check · research 1 · p1');
    const h = handJson(repo, r.id);
    assert.equal(h.session, 'me'); assert.equal(h.notice, true);
    assert.deepEqual(h.expected, {minutes: STARTING_MINUTES.research, source: 'starting figure', n: 0});
    assert.deepEqual(h.wakeups.ids, ['hb1']); assert.equal(h.wakeups.timeZone, zone); assert.ok(Date.parse(h.wakeups.first) >= before + 19 * 60_000); assert.ok(Date.parse(h.wakeups.expires) >= Date.parse(h.wakeups.times.at(-1)) + 9 * 60_000);
    // What the session is told.
    assert.match(r.output, /^worker: research 1 · p1$/m);
    assert.match(r.output, /^expected: 10 minutes \(the starting figure for research; none recorded, five are needed to measure it\)$/m);
    assert.match(r.output, /^notice: set; session me is told within seconds/m);
    assert.match(r.output, new RegExp(`^first check: \\d\\d:\\d\\d ${zone} \\(twice the expected time\\), then every 10 minutes; the one timer: check · research 1 · p1 \\(hb1\\)`, 'm'));
    assert.match(r.output, /end this turn now\. Do not run govkit hand wait: the host tells this session when the worker ends/);
    assert.match(r.output, /see govkit rule workers/);
    assert.ok(!/Then: govkit hand wait/.test(r.output) && !/run: govkit hand wait/.test(r.output), 'no wait command: the session does not wait');
  });
});

test('the expected time is the starting figure below five recorded results, their middle from five, or the minutes given; and it says which', async () => {
  const svc = await service();
  inRepo(repo => {
    begin(repo); asked(repo);
    const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env}, run = (extra = {}) => { const {l} = fakeResearch(repo); return hand(ctx(repo, {launcher: l, env}), {name: 'p1', unit: 'research', ...extra}); };
    assert.deepEqual(expectedMinutes(repo, 'research'), {minutes: 10, source: 'starting figure', n: 0});
    for (const [i, m] of [4, 6, 8, 12].entries()) recorded(repo, 'research', m, i);
    recorded(repo, 'tasks', 90, 9);   // another kind does not count
    assert.deepEqual(expectedMinutes(repo, 'research'), {minutes: 10, source: 'starting figure', n: 4});
    assert.match(run().output, /^expected: 10 minutes \(the starting figure for research; only 4 recorded, five are needed to measure it\)$/m);
    recorded(repo, 'research', 30, 5);
    assert.deepEqual(expectedMinutes(repo, 'research'), {minutes: 8, source: 'measured', n: 5}, 'the middle of 4, 6, 8, 12, 30');
    const measured = run();
    assert.match(measured.output, /^expected: 8 minutes \(the middle of 5 recorded research results\)$/m);
    assert.equal(handJson(repo, measured.id).expected.source, 'measured');
    const given = run({minutes: 45});
    assert.match(given.output, /^expected: 45 minutes \(as given with the hand-over\)$/m);
    assert.deepEqual(handJson(repo, given.id).expected, {minutes: 45, source: 'given', n: 0});
    recorded(repo, 'research', 2, 6);
    assert.equal(expectedMinutes(repo, 'research').minutes, 7, 'the middle of an even count is the mean of the two in the middle: 2, 4, 6, 8, 12, 30');
    refused('bad-minutes', () => run({minutes: 0}), /--minutes/);
  });
});

test('a hand-over that cannot be told or woken, or made outside any session, prints the wait command and says why', async () => {
  const svc = await service({status: 403, text: 'no'}), scenario = fn => inRepo(repo => { begin(repo); asked(repo); return fn(repo); });
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env};
  // Outside any session: no session to tell or wake, and no call to the service.
  scenario(repo => {
    const a = fakeResearch(repo), out = hand(ctx(repo, {launcher: a.l, env: {GOVKIT_SESSION: 's1', ...svc.env}}), {name: 'p1', unit: 'research'});
    assert.match(out.output, /^waiting: this call is not inside a session, so there is no session to tell or wake$/m);
    assert.match(out.output, new RegExp(`^Then: govkit hand wait ${out.id}$`, 'm'));
    assert.equal(svc.requests().length, 0); assert.equal(heartbeats(a.calls).length, 0);
  });
  // Plain pi: the worker is started and waited for as today, and the output says why.
  scenario(repo => {
    const cli = hand(ctx(repo, {launcher: {kind: 'cli', cli: '/bin/true'}, env}), {name: 'p1', unit: 'research'});
    assert.match(cli.output, /^waiting: this host cannot wake a session at a set time, so the wait is done in this command$/m);
    assert.match(cli.output, /^Then: govkit hand wait /m);
  });
  // A session on Paseo, the notice refused and no wake-up possible: it is not left with nothing.
  scenario(repo => {
    const b = fakeResearch(repo, {'heartbeat create': {err: 'daemon down', code: 1}}), both = hand(ctx(repo, {launcher: b.l, env}), {name: 'p1', unit: 'research'});
    assert.match(both.output, /^waiting: no notice or wake-up could be set \(the service refused the call \(HTTP 403: no\); daemon down\)$/m);
    assert.match(both.output, /^Then: govkit hand wait /m);
    assert.equal(handJson(repo, both.id).notice, false);
  });
  // With --wait the session waits as before, whatever the host offers.
  scenario(repo => {
    const c = fakeResearch(repo), w = hand(ctx(repo, {launcher: c.l, env}), {name: 'p1', unit: 'research', wait: true});
    assert.ok(!/waiting:/.test(w.output) && /^Then: govkit hand wait /m.test(w.output)); assert.equal(heartbeats(c.calls).length, 0);
  });
});

test('a notice that is refused still leaves the session free when the timer works: the check is set and the output says the notice is not', async () => {
  const svc = await service({status: 403, text: 'no'});
  inRepo(repo => {
    begin(repo); asked(repo);
    const {l, calls} = fakeResearch(repo), r = hand(ctx(repo, {launcher: l, env: {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env}}), {name: 'p1', unit: 'research'});
    assert.match(r.output, /^notice: not set \(the service refused the call \(HTTP 403: no\)\)$/m);
    assert.match(r.output, /^first check: /m); assert.match(r.output, /end this turn now/);
    assert.equal(heartbeats(calls).length, 1);
    assert.ok(calls().some(c => c[0] === 'agent' && c[1] === 'detach'), 'a worker without the notice is detached as before');
  });
});

test('the minutes a worker ran and how its result came back are recorded for the expected time, from the host\'s times and not from the time of filing', () => inRepo(repo => {
  begin(repo); asked(repo);
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'}, c = {Id: 'a1', Status: 'idle', CreatedAt: '2026-12-08T10:00:00.000Z', UpdatedAt: '2026-12-08T10:12:30.000Z', LastUsage: {CostUsd: 0.25}};
  const {l} = fakeResearch(repo, {inspect: {out: c}}), x = ctx(repo, {launcher: l, env}), r = hand(x, {name: 'p1', unit: 'research', wait: true});
  writeResult(repo, r.id, {outcome: 'answered'});
  assert.equal(handWait(x, {id: r.id}).state, 'returned');
  const h = handJson(repo, r.id);
  assert.equal(h.minutes, 12.5, 'start to the end of the last turn, as the host has it'); assert.equal(h.came, 'later');
  assert.deepEqual(usageTrailers(x, {hands: [r.id]}).filter(t => t.startsWith('Govkit-Worker-Result')), ['Govkit-Worker-Result: kind=research;minutes=12.5;came=later']);
  // A worker that failed, or a host that gives no times, records nothing.
  const f = hand(x, {name: 'p1', unit: 'research', wait: true});
  assert.equal(handWait(x, {id: f.id}).state, 'failed');
  assert.deepEqual(usageTrailers(x, {hands: [f.id]}).filter(t => t.startsWith('Govkit-Worker-Result')), []);
}));

test('hand takes --minutes as an option and refuses one that is not a number above zero', () => {
  const run = a => spawnSync(process.execPath, [KIT, 'hand', 'p1', '--unit', 'research', ...a], {encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none'}});
  assert.match(run(['--minutes', 'soon']).stderr, /--minutes takes a number of minutes above zero/);
  assert.match(run(['--minutes', '0']).stderr, /--minutes takes a number of minutes above zero/);
  assert.ok(!/--minutes is not an option/.test(run(['--minutes', '5']).stderr));
});

// ---- stopping a worker and moving the next check (task 3)
const IDLE = {Status: 'idle', CreatedAt: '2026-12-08T10:00:00.000Z', UpdatedAt: '2026-12-08T10:12:30.000Z', LastUsage: {CostUsd: 0.25}};
const RUNNING = {Status: 'running', LastUsage: {CostUsd: 0.1}};
const HOST = {stop: {out: {}}, archive: {out: {}}};
const ME = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
const rec = (repo, id, patch) => writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify({...handJson(repo, id), ...patch}, null, 2) + '\n');
// A research hand-over made from the session `me` on the stub service; its worker is what `over.inspect` says.
const handedOut = (repo, svc, over = {}) => {
  begin(repo); asked(repo);
  const env = {...ME, ...svc.env}, {l, calls, set} = fakeResearch(repo, {...HOST, inspect: {out: {...RUNNING, cwd: repo}}, ...over});
  const x = ctx(repo, {launcher: l, env}), r = hand(x, {name: 'p1', unit: 'research'});
  return {x, l, calls, set, id: r.id, env};
};
const named = (calls, ...w) => calls().filter(c => w.every((v, i) => c[i] === v));
const minutesAgo = n => new Date(Date.now() - n * 60_000).toISOString();

test('stopping a worker interrupts it, records the hand-over as failed with the reason and its last words, removes its wake-ups and leaves its session open', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id} = handedOut(repo, svc);
    const r = handStop(x, {id, why: 'it is stuck on a question'});
    assert.equal(r.state, 'failed');
    assert.equal(named(calls, 'stop', 'n1').length, 1, 'the session was interrupted');
    assert.equal(named(calls, 'archive').length, 0, 'and not closed');
    assert.equal(named(calls, 'schedule', 'delete').length, 1, 'the one timer is removed');
    const h = handJson(repo, id);
    assert.equal(h.state, 'failed'); assert.equal(h.why, 'stopped: it is stuck on a question'); assert.equal(h.wakeups, undefined); assert.ok(h.ended);
    assert.match(r.output, /stopped and recorded as failed: it is stuck on a question/); assert.match(r.output, /its session n1 is left open/); assert.match(r.output, /the last words/);
    // A second stop, or a check, at the same moment finds one outcome and does nothing more.
    refused('not-out', () => handStop(x, {id, why: 'again'}), /is not out: it is failed/);
    assert.equal(named(calls, 'stop').length, 1); assert.equal(handCheck(x, {name: 'p1'}).output, '');
  });
});

test('stopping a worker that cannot be stopped changes nothing, and another session may not stop it', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, id, set} = handedOut(repo, svc);
    refused('not-owner', () => handStop({...x, env: {...x.env, PASEO_AGENT_ID: 'other'}}, {id}), /belongs to session me/);
    set({...HOST, stop: {err: 'busy', code: 1}, inspect: {out: RUNNING}});
    refused('stop-failed', () => handStop(x, {id}), /not stopped: busy/);
    assert.equal(handJson(repo, id).state, 'running'); assert.equal(handJson(repo, id).wakeups.ids.length, 1);
  });
});

test('moving the next check moves the one timer in place, to the new time and every ten minutes after it, and no second timer is made', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id} = handedOut(repo, svc);
    rec(repo, id, {wakeups: {...handJson(repo, id).wakeups, expires: new Date(Date.now() + 3 * 3_600_000).toISOString()}});
    const before = Date.now(), r = handAgain(x, {id, minutes: 25}), after = Date.now();
    assert.equal(named(calls, 'schedule', 'delete').length, 0, 'nothing is removed'); assert.equal(heartbeats(calls).length, 1, 'and no second timer is made');
    const up = named(calls, 'heartbeat', 'update'); assert.equal(up.length, 1); assert.equal(up[0][2], 'hb1', 'the same timer');
    const zone = zoneOf(up[0]), at = t => cronAt(new Date(Math.ceil(t / 60_000) * 60_000), zone).split(' ')[0];
    assert.ok([before, after].some(t => up[0][up[0].indexOf('--cron') + 1].split(' ')[0].split(',')[0] === at(t + 25 * 60_000)), 'the first is 25 minutes from now');
    const h = handJson(repo, id);
    assert.deepEqual(h.wakeups.ids, ['hb1']); assert.ok(Date.parse(h.wakeups.first) >= before + 24 * 60_000); assert.ok(h.wakeups.times.length >= 1);
    assert.match(r.output, /next check at \d\d:\d\d .* \(in 25 minutes\), then every 10 minutes; the one timer: check · research 1 · p1 \(hb1\)/);
    // A timer past its expiry is removed and one new timer is set, under the same name.
    rec(repo, id, {wakeups: {...h.wakeups, expires: minutesAgo(1)}});
    handAgain(x, {id, minutes: 25});
    assert.equal(named(calls, 'schedule', 'delete').length, 1); assert.equal(heartbeats(calls).length, 2); assert.equal(heartbeats(calls)[1][heartbeats(calls)[1].indexOf('--name') + 1], 'check · research 1 · p1');
    refused('bad-minutes', () => handAgain(x, {id, minutes: 0}), /--minutes/);
    handStop(x, {id});
    refused('not-out', () => handAgain(x, {id, minutes: 5}), /not out/);
  });
});

test('a check that finds the worker running moves the timer to every ten minutes from the timer\'s own firing, even with times ahead, and it is the same timer', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id} = handedOut(repo, svc);
    rec(repo, id, {started: minutesAgo(12), firstCheck: minutesAgo(1), wakeups: {...handJson(repo, id).wakeups, times: [new Date(Date.now() + 5 * 60_000).toISOString()], expires: new Date(Date.now() + 3 * 3_600_000).toISOString()}});
    const r = handCheck(x, {name: 'p1', timed: true});
    assert.match(r.output, /; next check at \d\d:\d\d /);
    assert.equal(named(calls, 'heartbeat', 'update').length, 1); assert.equal(named(calls, 'heartbeat', 'update')[0][2], 'hb1');
    assert.equal(heartbeats(calls).length, 1); assert.equal(named(calls, 'schedule', 'delete').length, 0); assert.deepEqual(handJson(repo, id).wakeups.ids, ['hb1']);
  });
});

test('stopping and moving the next check are forms of hand on the command line', () => {
  const run = a => spawnSync(process.execPath, [KIT, 'hand', ...a], {encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none'}});
  assert.match(run(['again', 'research-20261208000000']).stderr, /hand again needs --minutes/);
  assert.match(run(['stop', 'research-20261208000000', '--why', 'hung']).stderr, /no-such-hand|not-a-checkout/);
  assert.match(run(['stop', 'research-20261208000000', '--unit', 'tasks']).stderr, /--unit is not an option of hand/);
  assert.match(run(['stop']).stderr, /usage: govkit hand/);
});

// ---- the check (task 4)
test('the check files a result once: its session is closed, its wake-ups removed, what it found printed in full, and how it came back recorded', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id, set} = handedOut(repo, svc);
    set({...HOST, inspect: {out: IDLE}});
    writeResult(repo, id, {outcome: 'answered'});
    const r = handCheck(x, {name: 'p1', verb: 'next'});
    assert.match(r.output, new RegExp(`^${id}: returned$`, 'm')); assert.match(r.output, /^findings: none$/m); assert.match(r.output, /Read the draft; then go on with planning\./);
    assert.equal(named(calls, 'archive', 'n1').length, 1, 'its session is closed'); assert.match(r.output, /session n1 closed/);
    assert.equal(named(calls, 'schedule', 'delete').length, 1);
    const h = handJson(repo, id);
    assert.equal(h.state, 'returned'); assert.equal(h.came, 'notice', 'the notice was set and the first check was not yet due'); assert.equal(h.minutes, 12.5); assert.equal(h.wakeups, undefined); assert.equal(h.closed, true);
    // A second check, or the wait, files nothing again.
    const before = readFileSync(join(drafts(repo), 'research.report.md'), 'utf8');
    assert.equal(handCheck(x, {name: 'p1'}).output, '');
    assert.equal(handWait(x, {id}).state, 'returned'); assert.equal(readFileSync(join(drafts(repo), 'research.report.md'), 'utf8'), before);
    assert.equal(named(calls, 'archive').length, 1);
  });
});

test('a result filed by the wait leaves its worker\'s session closed and no wake-up, as the check does', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id, set} = handedOut(repo, svc);
    set({...HOST, inspect: {out: IDLE}}); writeResult(repo, id, {outcome: 'answered'});
    const r = handWait(x, {id});
    assert.equal(r.state, 'returned'); assert.match(r.output, /session n1 closed/);
    assert.equal(named(calls, 'archive', 'n1').length, 1); assert.equal(named(calls, 'schedule', 'delete').length, 1);
    const h = handJson(repo, id); assert.equal(h.closed, true); assert.equal(h.wakeups, undefined);
  });
});

test('the check records a result as come back at a timed check, or by a later command, from what happened', async () => {
  const svc = await service();
  for (const [name, timed, patch, want] of [['timed', true, {}, 'check'], ['notice', false, {}, 'notice'], ['later', false, {wakeups: {ids: ['hb1'], first: minutesAgo(5), times: [minutesAgo(5)], timeZone: 'UTC'}}, 'later'], ['no notice set', false, {notice: false}, 'later']])
    inRepo(repo => {
      const {x, id, set} = handedOut(repo, svc);
      rec(repo, id, patch); set({...HOST, inspect: {out: IDLE}}); writeResult(repo, id, {outcome: 'answered'});
      handCheck(x, {name: 'p1', timed});
      assert.equal(handJson(repo, id).came, want, name);
    });
});

test('a result filed after a moved check is recorded as come by a later command, because the first check as first set had come due', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, id, set} = handedOut(repo, svc), ahead = minutesAgo(-30);
    rec(repo, id, {firstCheck: minutesAgo(5), wakeups: {ids: ['hb1'], first: ahead, times: [ahead], timeZone: 'UTC'}});
    set({...HOST, inspect: {out: IDLE}}); writeResult(repo, id, {outcome: 'answered'});
    handCheck(x, {name: 'p1'});
    assert.equal(handJson(repo, id).state, 'returned'); assert.equal(handJson(repo, id).came, 'later');
  });
});

test('the hand-over\'s own worker, running a kit command with the handing session closed, is shown the state and takes nothing over, files nothing and sets nothing', async () => {
  const svc = await service();
  for (const [name, worker, writes] of [['running', RUNNING, false], ['ended with a result', IDLE, true]])
    inRepo(repo => {
      const {x, calls, id, set} = handedOut(repo, svc);
      set({...HOST, 'inspect n1': {out: worker}, 'inspect me': {out: {Status: 'closed'}}});
      if (writes) writeResult(repo, id, {outcome: 'answered'});
      const made = heartbeats(calls).length, before = readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8');
      const r = handCheck({...x, env: {...x.env, PASEO_AGENT_ID: 'n1'}}, {name: 'p1'});
      assert.match(r.output, /this session is the worker of this hand-over/, name); assert.match(r.output, /shown only/, name);
      assert.doesNotMatch(r.output, /takes it over/, name);
      assert.equal(heartbeats(calls).length, made, name); assert.equal(named(calls, 'archive').length, 0, name); assert.equal(named(calls, 'schedule', 'delete').length, 0, name);
      assert.equal(readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'), before, `${name}: hand.json is untouched`);
    });
});

test('the check records a worker that stopped without a result as failed with its last words, and leaves its session open', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id, set} = handedOut(repo, svc);
    set({...HOST, inspect: {out: IDLE}});
    const r = handCheck(x, {name: 'p1'});
    assert.match(r.output, new RegExp(`^${id}: failed: the worker wrote no result file$`, 'm')); assert.match(r.output, /the last words/);
    assert.equal(handJson(repo, id).state, 'failed'); assert.equal(handJson(repo, id).wakeups, undefined);
    assert.equal(named(calls, 'schedule', 'delete').length, 1); assert.equal(named(calls, 'archive').length, 0);
    assert.match(status(x).output, new RegExp(`${id}: research for plan p1 · failed: the worker wrote no result file`));
  });
});

test('the check shows a running worker in one line with its minutes against the expected time and writes nothing; it sets a wake-up only when none lies ahead', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id} = handedOut(repo, svc);
    rec(repo, id, {started: minutesAgo(12)});
    const before = readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'), made = heartbeats(calls).length;
    const r = handCheck(x, {name: 'p1'});
    assert.match(r.output, new RegExp(`^${id}: research running 12 minutes of 10 expected; last lines: the last words`));
    assert.ok(r.output.includes(`govkit hand again ${id} --minutes <n>`));
    assert.ok(r.output.includes(`govkit hand stop ${id} --why "<reason>"`));
    assert.match(r.output, /see govkit rule workers/);
    assert.equal(readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'), before, 'nothing written'); assert.equal(heartbeats(calls).length, made, 'a wake-up lies ahead, so none is set');
    // Every wake-up has passed: one is set, ten minutes on.
    const t0 = Date.now();
    rec(repo, id, {wakeups: {ids: ['a', 'b'], first: minutesAgo(30), times: [minutesAgo(30), minutesAgo(20)], timeZone: 'UTC'}, firstCheck: minutesAgo(30)});
    const r2 = handCheck(x, {name: 'p1'}), added = heartbeats(calls).slice(made);
    assert.equal(added.length, 1); assert.equal(named(calls, 'schedule', 'delete').length, 2, 'an old record of two is removed and one timer set');
    const h = handJson(repo, id), first = Date.parse(h.wakeups.first);
    assert.ok(first >= t0 + 9 * 60_000 && first <= Date.now() + 11 * 60_000, 'ten minutes on'); assert.equal(h.wakeups.ids.length, 1); assert.equal(h.firstCheck.length > 0, true);
    assert.match(r2.output, /; next check at \d\d:\d\d /);
    // And again at once: that one lies ahead.
    handCheck(x, {name: 'p1'}); assert.equal(heartbeats(calls).length, made + 1);
  });
});

test('the check an hour past the first check offers only to stop the worker or tell the owner, and six commands in five minutes do not bring that on', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, id} = handedOut(repo, svc);
    for (let i = 0; i < 6; i++) assert.ok(!/Two choices/.test(handCheck(x, {name: 'p1'}).output));
    rec(repo, id, {started: minutesAgo(90), firstCheck: minutesAgo(61), wakeups: undefined});
    const r = handCheck(x, {name: 'p1'});
    assert.match(r.output, /Two choices: stop it: govkit hand stop research-\d+ --why "<reason>"; or tell the owner/);
    assert.ok(!/again|wait/.test(r.output.replace(/hand stop/g, '')), r.output);
  });
});

test('the check from outside a session, or from another session while the owner is open, shows the state and files nothing; with the owner closed the running session takes over', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id, set} = handedOut(repo, svc);
    set({...HOST, inspect: {out: IDLE}}); writeResult(repo, id, {outcome: 'answered'});
    const outside = handCheck({...x, env: {GOVKIT_SESSION: 's1', ...svc.env}}, {name: 'p1'});
    assert.match(outside.output, /ended \(idle\); its result is not filed yet/); assert.match(outside.output, /not run inside a session/);
    const other = handCheck({...x, env: {...x.env, PASEO_AGENT_ID: 'other'}}, {name: 'p1'});
    assert.match(other.output, /the session me that made it is open/);
    assert.equal(handJson(repo, id).state, 'running'); assert.equal(named(calls, 'archive').length, 0);
    // The owner is closed: the answer for it says so, the other session files it and is the owner from then on.
    set({...HOST, 'inspect n1': {out: IDLE}, 'inspect me': {out: {Status: 'closed'}}});
    const took = handCheck({...x, env: {...x.env, PASEO_AGENT_ID: 'other'}}, {name: 'p1'});
    assert.match(took.output, /the session that made it \(me\) is closed or gone; this session \(other\) takes it over/); assert.match(took.output, new RegExp(`^${id}: returned$`, 'm'));
    const h = handJson(repo, id);
    assert.equal(h.state, 'returned'); assert.equal(h.session, 'other'); assert.equal(h.tookOver.from, 'me');
    assert.equal(h.came, 'later', 'the notice went to the session that took the hand-over over, not to this one');
  });
});

test('the check of a running worker whose owner is closed sets the wake-ups for the session that runs it, and records it as the owner', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id, set} = handedOut(repo, svc);
    set({...HOST, 'inspect n1': {out: RUNNING}, 'inspect me': {out: {Status: 'closed'}}});
    const made = heartbeats(calls).length, r = handCheck({...x, env: {...x.env, PASEO_AGENT_ID: 'other'}}, {name: 'p1'});
    assert.match(r.output, /this session \(other\) takes it over/); assert.match(r.output, /next check at/);
    assert.equal(heartbeats(calls).length, made + 1); assert.equal(named(calls, 'schedule', 'delete').length, 1, 'the closed session timer is removed'); assert.equal(handJson(repo, id).session, 'other');
  });
});

test('the check on a host that cannot name sessions files as the wait does, and prints nothing when no worker is out', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, id, set} = handedOut(repo, svc);
    set({...HOST, inspect: {out: IDLE}}); writeResult(repo, id, {outcome: 'answered'});
    // The worker is read as a process that has ended; the host names no session, so no owner is asked for.
    rec(repo, id, {ref: 'pid:99999999', session: null, notice: undefined});
    const r = handCheck({...x, launcher: {kind: 'cli', cli: '/bin/true'}, env: {GOVKIT_SESSION: 's1'}}, {name: 'p1'});
    assert.match(r.output, new RegExp(`^${id}: returned$`, 'm')); assert.equal(handJson(repo, id).state, 'returned');
    assert.equal(handCheck(x, {name: 'p1'}).output, '');
    assert.equal(handCheck(x, {name: 'other-plan'}).output, '');
  });
});

test('the check is run by the kit command: before the verb, after the first line of a card, and not by the stop, the move or the wait', async () => {
  const svc = await service();
  inRepo(repo => {
    const {id} = handedOut(repo, svc);
    const run = (...a) => spawnSync(process.execPath, [KIT, ...a], {cwd: repo, encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none', ...ME}});
    const next = run('next', 'p1');
    assert.match(next.stdout, new RegExp(`^${id}: out \\(research\\); this call has no launcher`));
    const card = run('start', 'planning', 'p1').stdout.split('\n');
    assert.ok(!/no launcher/.test(card[0]) && new RegExp(`^${id}: out`).test(card[1]), card.slice(0, 3).join('\n'));
    assert.match(run('status').stdout, new RegExp(`^${id}: out \\(research\\)`));
    assert.ok(!new RegExp(`${id}: out`).test(run('hand', 'wait', id).stderr + run('hand', 'again', id, '--minutes', '5').stdout));
    assert.match(run('next', 'p1', '--timed').stdout, /no launcher/);
  });
});

test('handing the same work again closes the sessions of its earlier failed hand-overs, and planning is not handed on while a worker is out', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id} = handedOut(repo, svc);
    const brief = join(repo, '.govkit', 'brief.md'); writeFileSync(brief, 'a brief\n');
    refused('worker-out', () => hand(x, {name: 'p1', unit: 'planning', brief}), /planning is not handed on while it is/);
    handStop(x, {id, why: 'test'});
    const archives = named(calls, 'archive').length;
    const again = hand(x, {name: 'p1', unit: 'research'});
    assert.equal(named(calls, 'archive').length, archives + 1); assert.match(again.output, new RegExp(`closed the session of the failed hand-over ${id} \\(n1\\)`));
    assert.equal(handJson(repo, id).closed, true);
    // Another kind of work does not close it.
    handStop(x, {id: again.id});
    assert.equal(named(calls, 'archive').length, archives + 1);
  });
});

test('the status says of each hand-over whether its worker is out and for how long, was filed or failed', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, id, set} = handedOut(repo, svc);
    rec(repo, id, {started: minutesAgo(7)});
    assert.match(status(x).output, new RegExp(`- ${id}: research for plan p1 · out for 7 minutes · session n1`));
    set({...HOST, inspect: {out: IDLE}}); writeResult(repo, id, {outcome: 'answered'});
    assert.match(status(x).output, /ended \(idle\), not filed; run: govkit next p1/);
    handCheck(x, {name: 'p1'});
    assert.match(status(x).output, new RegExp(`- ${id}: research for plan p1 · filed · session n1`));
  });
});

test('a removal of the old timer that fails leaves the old id in the record and sets no second timer', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, set, id} = handedOut(repo, svc);
    const made = heartbeats(calls).length;
    set({...HOST, inspect: {out: RUNNING}, 'schedule delete': {err: 'locked', code: 1}});
    rec(repo, id, {wakeups: {ids: ['a', 'b'], first: minutesAgo(30), times: [minutesAgo(30)], timeZone: 'UTC'}, firstCheck: minutesAgo(30)});
    refused('wakeup-failed', () => handAgain(x, {id, minutes: 25}), /could not be moved/);
    assert.equal(heartbeats(calls).length, made, 'no second timer');
    const h = handJson(repo, id);
    assert.deepEqual(h.wakeups.ids, ['a', 'b'], 'the old ids stay in the record'); assert.match(h.wakeupWhy, /could not be removed/);
  });
});

// ---- research workers side by side (parallel-research-workers)
const askedThree = repo => writeFileSync(join(drafts(repo), 'research.question.md'), [1, 2, 3].map(n => question(n, `Q${n}`).replace(/\n$/, '')).join(SEP) + '\n');
const reportOf = repo => readFileSync(join(drafts(repo), 'research.report.md'), 'utf8');

test('results taken in together: two research results of one change are both whole in the draft; a held drafts lock makes a take-in wait and then append', () => {
  inRepo(repo => {
    begin(repo); askedThree(repo);
    const {l, set} = fakeResearch(repo, {...HOST, inspect: {out: RUNNING}}), x = () => ctx(repo, {launcher: l});
    const ids = ['1', '2', '3'].map(q => hand(x(), {name: 'p1', unit: 'research', questions: q}).id);
    set({...HOST, inspect: {out: IDLE}});
    ids.slice(0, 2).forEach((id, i) => writeResult(repo, id, {summary: `RESULT-${i + 1}`, outcome: 'answered'}));
    // Taken in by two commands one after the other from the same state, as two take-ins at once reach it: neither entry is lost.
    assert.equal(handWait(x(), {id: ids[0]}).state, 'returned'); assert.equal(handWait(x(), {id: ids[1]}).state, 'returned');
    const two = parseLedger(reportOf(repo)).entries;
    assert.equal(two.length, 2); assert.ok(/summary: RESULT-1/.test(two[0].raw) && /summary: RESULT-2/.test(two[1].raw), 'both entries whole, in the order taken');
    // The drafts lock held by a live process: the take-in waits for it, then appends to what is there.
    writeResult(repo, ids[2], {summary: 'RESULT-3', outcome: 'answered'});
    const lock = draftsLockPath(drafts(repo)), child = spawn(process.execPath, ['-e', `setTimeout(() => require('fs').rmSync(${JSON.stringify(lock)}, {force: true}), 600)`], {stdio: 'ignore'});
    writeFileSync(lock, `${child.pid} ${new Date().toISOString()}\n`);
    try {
      const t0 = Date.now(), r = handWait(x(), {id: ids[2]});
      assert.ok(Date.now() - t0 >= 400, 'it waited for the lock'); assert.equal(r.state, 'returned');
      assert.equal(existsSync(lock), false, 'and released it');
    } finally { child.kill(); }
    const three = parseLedger(reportOf(repo)).entries;
    assert.equal(three.length, 3); assert.ok(/summary: RESULT-1/.test(three[0].raw) && /summary: RESULT-2/.test(three[1].raw) && /summary: RESULT-3/.test(three[2].raw), 'appended, not overwritten');
    assert.equal(JSON.parse(readFileSync(join(repo, '.govkit', 'hand', ids[0], 'hand.json'), 'utf8')).taking, undefined);
  });
});

test('timers told apart: each research worker\'s timer and session carry its questions, and a timed check moves only the timer of a worker whose own first check has come', async () => {
  const svc = await service();
  inRepo(repo => {
    begin(repo); askedThree(repo);
    const env = {...ME, ...svc.env}, {l, calls} = fakeResearch(repo, {...HOST, inspect: {out: {...RUNNING, cwd: repo}}}), x = ctx(repo, {launcher: l, env});
    const a = hand(x, {name: 'p1', unit: 'research', questions: '1,2'}).id, b = hand(x, {name: 'p1', unit: 'research', questions: '3'}).id;
    assert.deepEqual(heartbeats(calls).map(c => c[c.indexOf('--name') + 1]), ['check · research 1,2 · p1', 'check · research 3 · p1']);
    assert.ok(svc.requests().some(r => /research 1,2 · p1/.test(r.body)) && svc.requests().some(r => /research 3 · p1/.test(r.body)), 'the sessions are titled by their questions');
    // The first worker's first check has come, the second's has not.
    rec(repo, a, {started: minutesAgo(12), firstCheck: minutesAgo(1), wakeups: {...handJson(repo, a).wakeups, times: [new Date(Date.now() + 5 * 60_000).toISOString()], expires: new Date(Date.now() + 3 * 3_600_000).toISOString()}});
    const before = readFileSync(join(repo, '.govkit', 'hand', b, 'hand.json'), 'utf8'), movedFrom = handJson(repo, a).wakeups.times;
    handCheck(x, {name: 'p1', timed: true});
    const up = named(calls, 'heartbeat', 'update');
    assert.equal(up.length, 1, 'one timer moved: the due worker\'s'); assert.notDeepEqual(handJson(repo, a).wakeups.times, movedFrom, 'the due worker\'s own record moved');
    assert.equal(readFileSync(join(repo, '.govkit', 'hand', b, 'hand.json'), 'utf8'), before, 'the other worker\'s record is as it was');
  });
});

test('research returned at meaning is filed in the started change workspace, and a mismatched action is refused', () => inRepo(repo => {
  const wt = toMeaning(repo), t = {kind: 'plan', name: 'p1', label: 'plan p1'};
  start(ctx(wt), {action: 'planning', name: 'p1'});
  assert.equal(stageOf(wt, t), 'meaning');
  asked(wt);
  const {l} = fake(), x = ctx(wt, {launcher: l}), id = hand(x, {name: 'p1', unit: 'research', wait: true}).id;
  writeResult(wt, id, {summary: 'meaning-stage report', outcome: 'answered'});
  const startFile = join(drafts(wt), '.start.json'), original = readFileSync(startFile, 'utf8');
  writeFileSync(startFile, JSON.stringify({...JSON.parse(original), action: 'execute'}));
  refused('not-started', () => handWait(x, {id}), /planning is no longer started/);
  assert.equal(handJson(wt, id).state, 'running');
  writeFileSync(startFile, original);
  assert.equal(handWait(x, {id}).state, 'returned');
  assert.match(reportOf(wt), /summary: meaning-stage report/);
  assert.equal(JSON.parse(readFileSync(startFile, 'utf8')).action, 'planning');
  assert.equal(stageOf(wt, t), 'meaning');
}));
