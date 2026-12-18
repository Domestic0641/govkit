// A hand-over returns at once (task 2 of session-orchestration): the worker is started with the notice to the session that made it, a timed
// wake-up is set, the expected time comes from recorded results, and the minutes a worker ran are recorded with how its result came back. A fake `paseo`
// and a stub of the local service in the OS temp folder; the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync, existsSync, rmSync, renameSync, mkdirSync, mkdtempSync, chmodSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync, spawn} from 'node:child_process';
import {handWait, handStop, handAgain, handReconcile, status, wakeTimesOf, firstCheckOf, timerName, kindOfWork, draftsLockPath, refuseWhilePlanner} from '../../govkit/bin/lib/hand.mjs';
import {expectedFrom, expectedWords, STARTING_MINUTES, closeDecision, normalResult, resultProblem, pinnedProblemOf, parseExtraFiles} from '../../govkit/bin/lib/hand-core.mjs';
import {parsePlan, assignmentOf} from '../../govkit/bin/lib/plan.mjs';
import {usageTrailers, start, stageOf, sha1, hand, handCheck} from '../../govkit/bin/lib/action.mjs';
import {cronAt} from '../../govkit/bin/lib/launch.mjs';
import {git, KIT, toMeaning, built} from '../govkit/fixtures.mjs';
import {SEP, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {fake, fakeResearch, inRepo, ctx, begin, question, drafts, handJson, writeResult, cleanup, service, refused, packetOf, skeleton, planned, reviewed, passReview, P, fillText, HPLAN} from '../govkit/hand-shared.mjs';

after(cleanup);

const asked = repo => writeFileSync(join(drafts(repo), 'research.question.md'), question(1, 'Q1'));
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
const ARCHIVED = {Status: 'archived'};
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
    const {x, calls, id, set} = handedOut(repo, svc);
    set({...HOST, inspect: {out: ARCHIVED}});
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

test('hand stop records unresolved with hand ID and ref when the worker may still be running, and records failed only after terminal confirmation', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, id, set} = handedOut(repo, svc);
    set({...HOST, inspect: {out: RUNNING}});
    const unresolved = handStop(x, {id, why: 'still running'});
    assert.equal(unresolved.state, 'unresolved');
    assert.match(unresolved.output, new RegExp(`${id}: unresolved.*n1`));
    assert.equal(handJson(repo, id).state, 'running');

    set({...HOST, inspect: {out: ARCHIVED}});
    const stopped = handStop(x, {id, why: 'confirmed'});
    assert.equal(stopped.state, 'failed');
    assert.equal(handJson(repo, id).state, 'failed');
  });
});

test('moving the next check moves the one timer in place, to the new time and every ten minutes after it, and no second timer is made', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id, set} = handedOut(repo, svc);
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
    set({...HOST, inspect: {out: ARCHIVED}});
    handStop(x, {id});
    refused('not-out', () => handAgain(x, {id, minutes: 5}), /not out/);
  });
});

test('a check that finds the worker running moves the timer to every ten minutes from the timer\'s own firing, even with times ahead, and it is the same timer', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, calls, id, set} = handedOut(repo, svc);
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
    const {x, calls, id, set} = handedOut(repo, svc);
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
    const {x, calls, id, set} = handedOut(repo, svc);
    const brief = join(repo, '.govkit', 'brief.md'); writeFileSync(brief, 'a brief\n');
    refused('worker-out', () => hand(x, {name: 'p1', unit: 'planning', brief}), /planning is not handed on while it is/);
    handStop(ctx(repo, {launcher: fakeResearch(repo, {...HOST, inspect: {out: ARCHIVED}}).l, env: x.env}), {id, why: 'test'});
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

// Task 4: the loop's own hands are the loop's. A routine check never takes one in, moves its work or sets a timer for it, and the status
// shows the loop under `## Loop` rather than its hands as this change's workers.
const LOOP_TASK_PLAN = HPLAN().replace(/### 1\. Add search[\s\S]*?\nWhere: a worker\n/, `### 1. Add search

Realizes: Notes can be searched

Write: \`search.txt\`

Read: \`README.md\`

Mechanical: eligible

- 1.1 \`new: search.txt\`: the search file is made
Proof: \`test -f search.txt\` shows the file is there
Where: a worker
Profile: executor: a mechanical edit a command proves
`);

test('a routine check and the status leave a loop-owned hand to the loop in every state, and ask the host nothing', () => {
  for (const state of ['launching', 'running', 'unknown']) inRepo(repo => {
    const wt = reviewed(repo, LOOP_TASK_PLAN);
    start(ctx(wt), {action: 'execute', ...P});
    const {l, calls} = fake(), x = ctx(wt, {launcher: l});
    const r = hand(x, {...P, unit: 'tasks', loop: {run: 'r1', task: 1, attempt: 1, profile: 'executor'}});
    rec(wt, r.id, {state});
    const before = calls().length;
    assert.equal(handCheck(x, {name: 'p1'}).output, '', `${state}: the check leaves it alone`);
    assert.ok(!status(x).output.includes(`- ${r.id}:`), `${state}: the status does not list it as a worker`);
    assert.equal(calls().length, before, `${state}: the host is not asked for its state, a timer or a session`);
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

// ---- task 6: an uncertain planner hand is settled by what the owner saw in Paseo
// A planner hand made at the intent stage, then left as a start that may have happened: the record an uncertain launch writes.
const uncertainPlanner = repo => {
  begin(repo);
  const brief = join(repo, '.govkit', 'brief.md');
  writeFileSync(brief, 'a brief\n');
  const {l} = fakeResearch(repo), env = {...ME}, x = ctx(repo, {launcher: l, env});
  const {id} = hand(x, {name: 'p1', unit: 'planning', brief});
  rec(repo, id, {state: 'unknown', ref: undefined, why: 'the start may have happened: paseo run gave no JSON: no json'});
  return {x, id};
};

test('an uncertain planner hand is settled by attaching the session that did start, and the hand is handed on again', () => inRepo(repo => {
  const {x, id} = uncertainPlanner(repo);
  // The two refusals that see it name the command that settles it.
  assert.match(handWait(x, {id}).output, new RegExp(`govkit hand reconcile ${id} --ref <session>`));
  refused('planner-uncertain', () => refuseWhilePlanner(x, 'p1'), new RegExp(`govkit hand reconcile ${id}`));
  // Settled one way: a session that is there is attached, and the record says what the uncertain start was.
  const r = handReconcile(x, {id, ref: 'n7'});
  assert.equal(r.state, 'handed-on'); assert.equal(r.ref, 'n7');
  const h = handJson(repo, id);
  assert.equal(h.state, 'handed-on'); assert.equal(h.ref, 'n7'); assert.equal(h.why, undefined);
  assert.match(h.uncertainWhy, /the start may have happened/); assert.equal(h.reconciledBy, 'me'); assert.ok(h.reconciledAt);
  assert.match(r.output, /session n7 is the planner/);
  // A hand that is no longer uncertain has nothing to settle, and it is not a planner hand that is reconciled here either.
  refused('not-uncertain', () => handReconcile(x, {id, ref: 'n7'}), /nothing to reconcile/);
}));

test('an uncertain planner hand is settled by recording that no session started, and the change is free again', () => inRepo(repo => {
  const {x, id} = uncertainPlanner(repo);
  const r = handReconcile(x, {id, notStarted: true, why: 'no session labelled govkit-hand=' + id + ' in Paseo'});
  assert.equal(r.state, 'failed');
  const h = handJson(repo, id);
  assert.equal(h.state, 'failed'); assert.match(h.why, /^confirmed not started: no session labelled/);
  assert.equal(h.reconciledBy, 'me'); assert.ok(h.ended);
  assert.match(r.output, /no session started/);
  // Nothing holds the change now: no uncertain planner refuses the next command, and planning may be handed on again.
  refuseWhilePlanner(x, 'p1');
  const again = hand(x, {name: 'p1', unit: 'planning', brief: join(repo, '.govkit', 'brief.md')});
  assert.notEqual(again.id, id); assert.equal(handJson(repo, again.id).state, 'handed-on');
}));

test('hand reconcile takes one of its two forms, a reason with --not-started, and only a planner hand', () => inRepo(repo => {
  const {x, id} = uncertainPlanner(repo);
  refused('bad-reconcile', () => handReconcile(x, {id}), /--ref <session>.*--not-started/);
  refused('bad-reconcile', () => handReconcile(x, {id, ref: 'n7', notStarted: true, why: 'it did not start'}), /one way/);
  refused('no-why', () => handReconcile(x, {id, notStarted: true}), /--why/);
  assert.equal(handJson(repo, id).state, 'unknown', 'a refused reconcile writes nothing');
  refused('no-such-hand', () => handReconcile(x, {id: 'planning-20260101000000', ref: 'n1'}), /no hand/);
}));

test('hand reconcile refuses a hand that is not a planner hand, which the wait settles instead', async () => {
  const svc = await service();
  inRepo(repo => {
    const {x, id} = handedOut(repo, svc);
    refused('not-a-planner-hand', () => handReconcile(x, {id, ref: 'n1'}), /not a planner hand/);
    assert.equal(handJson(repo, id).state, 'running', 'the hand is left as it was');
  });
});

test('hand reconcile is a form of hand on the command line, and its two forms are checked first', () => inRepo(repo => {
  // The command reads the folder it is run in, so the hand-id assertion is made in a disposable checkout of its own: no source checkout is
  // needed around the kit, and the run leaves nothing behind.
  const run = a => spawnSync(process.execPath, [KIT, 'hand', ...a], {cwd: repo, encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none'}});
  assert.match(run(['reconcile', 'planning-20260101000000']).stderr, /hand reconcile needs --ref <session>, or --not-started/);
  assert.match(run(['reconcile', 'planning-20260101000000', '--not-started']).stderr, /--not-started needs --why/);
  assert.match(run(['reconcile', 'planning-20260101000000', '--ref', 'n1', '--not-started', '--why', 'x']).stderr, /hand reconcile needs --ref <session>, or --not-started/);
  assert.match(run(['reconcile', 'planning-x', '--ref', 'n1']).stderr, /is not a hand id/);
}));

// ---- atomic task return: the pinned terms and the edit boundary decide whether a pass counts (plan atomic-task-slicing)
const RTASK = `### 1. Add search

Realizes: Notes can be searched

Write: \`search.txt\`

Read: \`README.md\`

Mechanical: eligible

- 1.1 \`new: search.txt\`: the search file is made
Proof: \`test -f search.txt\` shows the file is there
Where: a worker
Profile: executor: a mechanical edit a command proves
`;
const RPLAN = () => `# Plan: p1

Items: alpha
Review: check
Why: a fixture plan, reviewed in the test's own context

## Executive summary

- A sample.

## Simpler alternatives considered

- Reading the file by hand: slower, and no better.

## Decisions

### Search
- **Choice:** plain grep.
- **Why:** it is enough.
- **Rejected:** an index, as too big.

## Risks and assumptions

- Assumes: the notes file stays small (checked: read the sample)
- Risk: a long file is slow to search → the search stops at the first match

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| alpha | Notes can be searched | A word finds a note | a test finds milk | proof |

## Not included

- sync.

## Research relied on

- none needed, because nothing is unknown.

## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${RTASK}`;
const evidenceText = wt => { const f = join(drafts(wt), 'plan-ledger.evidence.md'); return existsSync(f) ? readFileSync(f, 'utf8') : ''; };
// A successful pass leaves an entry marked done, with its verdict passed; a refused return leaves neither.
const passedFiled = wt => /^outcome: *done$/m.test(evidenceText(wt)) && /^- Verdict: *passed$/m.test(evidenceText(wt));
const pinOf = (text, key) => { const m = new RegExp(`^- ${key}: (.*)$`, 'm').exec(text); return m ? m[1] : null; };
// The result a worker returns: the packet's own skeleton, with its pinned Command and Expected, unless the test changes or omits them.
const proofBody = (sk, o) => {
  const command = o.command !== undefined ? o.command : (pinOf(sk, 'Command') ?? '`test -f search.txt`');
  const expected = o.expected !== undefined ? o.expected : (pinOf(sk, 'Expected') ?? 'shows the file is there');
  return [command === null ? null : `- Command: ${command}`, expected === null ? null : `- Expected: ${expected}`,
    '- Observation: exit 0', `- Verdict: ${o.verdict ?? 'passed'}`].filter(Boolean).join('\n');
};
const resultText = (repo, id, o = {}) => {
  const sk = skeleton(packetOf(repo, id));
  return fillText(sk, {summary: 'atomic task 1', outcome: o.outcome ?? 'done', task: o.task ?? '1', worker: 'test'})
    .replace(/## Proof observed\n[\s\S]*?(?=\n## )/, `## Proof observed\n${proofBody(sk, o)}\n`);
};
// Built once per test process and copied into each case, rather than reviewed and started again for every row: the bounded fixture the
// delivery review asked for. The state each case starts from is the same one, with its paths and refs rewritten to the case's folder.
function buildAtWork(repo) { const wt = planned(repo, undefined, false, RPLAN()); passReview(wt); start(ctx(wt), {action: 'execute', ...P}); return wt; }
const atWork = repo => built(repo, buildAtWork);
const dispatch = (wt, over = {}) => hand(ctx(wt, {launcher: fake(over).l}), {...P, unit: 'tasks', tasks: '1'});
// One return, written as the packet asks, then waited for.
function returned(repo, {o = {}, before = null, pre = null} = {}) {
  const wt = atWork(repo);
  pre?.(wt);
  const f = fake(), r = dispatch(wt);
  before?.(wt, r);
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), resultText(wt, r.id, o));
  const out = handWait(ctx(wt, {launcher: f.l}), {id: r.id});
  return {wt, id: r.id, h: handJson(wt, r.id), out};
}
const refusedReturn = (run, re) => {
  assert.notEqual(run.h.state, 'returned', 'a return that breaks the pinned terms is not taken as a pass');
  assert.equal(passedFiled(run.wt), false, 'no successful evidence is filed');
  assert.match(run.out.output + JSON.stringify(run.h), re);
};

test('atomic task return: an in-scope pass is filed as evidence for its task, with the pins the packet gave', () => inRepo(repo => {
  const run = returned(repo);
  assert.equal(run.h.state, 'returned');
  assert.match(run.out.output, new RegExp(`${run.id}: returned`));
  const sk = skeleton(packetOf(run.wt, run.id));
  assert.match(sk, /^- Command: .*test -f search\.txt/m, 'the packet pins the Command to run');
  assert.match(sk, /^- Expected: .*shows the file is there/m, 'the packet pins what the command should show');
  const filed = evidenceText(run.wt);
  assert.match(filed, /\ntask: 1\n/);
  assert.match(filed, /\noutcome: done\n/);
  assert.match(filed, new RegExp(`\\nworker: ${run.id} `), 'the filed entry names the hand that did the task');
  assert.match(filed, /^- Command: .*test -f search\.txt$/m);
  assert.match(filed, /^- Expected: .*shows the file is there$/m);
  assert.match(filed, /^- Verdict: passed$/m);
  assert.equal(passedFiled(run.wt), true);
}));

for (const [name, change, re] of [
  ['a read-only edit', (wt) => writeFileSync(join(wt, 'README.md'), readFileSync(join(wt, 'README.md'), 'utf8') + '\nread only edit\n'), /outside|Write|read.?only|boundary/i],
  ['an untracked file', (wt) => writeFileSync(join(wt, 'loose.txt'), 'loose\n'), /outside|Write|boundary/i],
  ['a deletion', (wt) => rmSync(join(wt, 'README.md')), /outside|Write|delete|boundary/i],
  ['a rename into the write list', (wt) => renameSync(join(wt, 'README.md'), join(wt, 'search.txt')), /outside|Write|rename|boundary/i],
  ['a rename out of the write list', (wt) => { writeFileSync(join(wt, 'search.txt'), 'made\n'); renameSync(join(wt, 'search.txt'), join(wt, 'search-elsewhere.txt')); }, /outside|Write|rename|boundary/i],
  ['a staged edit the worktree hides', (wt) => { const f = join(wt, 'README.md'); writeFileSync(f, readFileSync(f, 'utf8') + '\nstaged\n'); git(wt, 'add', 'README.md'); writeFileSync(f, readFileSync(f, 'utf8').replace('\nstaged\n', '\n')); }, /outside|Write|index|staged|boundary/i],
]) test(`atomic task return: ${name} is an open finding, not a pass`, () => inRepo(repo => refusedReturn(returned(repo, {before: change}), re)));
test('atomic task return: an out-of-scope path already dirty at dispatch, edited again, is an open finding', () => inRepo(repo => refusedReturn(returned(repo, {pre: wt => writeFileSync(join(wt, 'loose.txt'), 'first\n'), before: wt => writeFileSync(join(wt, 'loose.txt'), 'again\n')}), /outside|Write|boundary/i)));

test('atomic task return: a plan changed since the hand is refused', () => inRepo(repo => refusedReturn(returned(repo, {before: wt => {
  const plan = join(wt, 'plans/p1/plan.md');
  writeFileSync(plan, readFileSync(plan, 'utf8').replace('a mechanical edit a command proves', 'a mechanical edit, reworded'));
}}), /plan|HEAD|changed|moved/i)));
test('atomic task return: a commit on the branch since the hand is refused', () => inRepo(repo => refusedReturn(returned(repo, {before: wt => git(wt, 'commit', '--allow-empty', '-q', '-m', 'the branch moved')}), /HEAD|commit|moved|changed/i)));
test('atomic task return: unusable metadata is refused', () => inRepo(repo => refusedReturn(returned(repo, {o: {task: '9'}}), /task|metadata|unusable/i)));

test('atomic task return: an eligible retry pins the same terms and counts only the task\'s own earlier edits', () => inRepo(repo => {
  const wt = atWork(repo), f = fake(), first = dispatch(wt);
  // The first attempt edits its own file, then returns a changed Command: refused, and nothing is filed.
  writeFileSync(join(wt, 'search.txt'), 'first attempt\n');
  writeFileSync(join(wt, '.govkit', 'hand', first.id, 'result.md'), resultText(wt, first.id, {command: '`test -e search.txt`'}));
  handWait(ctx(wt, {launcher: f.l}), {id: first.id});
  assert.notEqual(handJson(wt, first.id).state, 'returned');
  assert.equal(passedFiled(wt), false, 'the first attempt files no successful evidence');
  // Handed again: the same task, so the same pinned terms; the earlier in-scope edit is attributable and carries over.
  const second = dispatch(wt), pins = id => ['Command', 'Expected'].map(k => `${k}: ${pinOf(skeleton(packetOf(wt, id)), k)}`).join('\n');
  assert.equal(pins(second.id), pins(first.id), 'the retry pins the same terms as the first hand');
  assert.equal(readFileSync(join(wt, 'search.txt'), 'utf8'), 'first attempt\n', 'the task\'s own earlier edit is still in the worktree');
  writeFileSync(join(wt, '.govkit', 'hand', second.id, 'result.md'), resultText(wt, second.id));
  handWait(ctx(wt, {launcher: f.l}), {id: second.id});
  assert.equal(handJson(wt, second.id).state, 'returned', 'the retry counts the task\'s own edits under the same terms');
  assert.match(evidenceText(wt), new RegExp(`\\nworker: ${second.id} `), 'the evidence is attributable to the retry hand');
}));

test('atomic task return: a repeated bad return does not add the same finding twice', () => inRepo(repo => {
  const wt = atWork(repo), f = fake(), r = dispatch(wt), bad = resultText(wt, r.id, {command: '`test -e search.txt`'});
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), bad);
  handWait(ctx(wt, {launcher: f.l}), {id: r.id});
  const count = () => (evidenceText(wt).match(/^- \[open\]/gm) ?? []).length;
  const first = count();
  assert.ok(first > 0, 'the refusal files its finding once');
  handWait(ctx(wt, {launcher: f.l}), {id: r.id});
  assert.equal(count(), first, 'the second refusal files no second copy of the finding');
}));

// ---- atomic retry boundary and tracked ignored path: a refused attempt's leftover work, and a tracked file the ignore rules match,
// are both seen, so neither can be carried into an accepted pass (plan atomic-task-slicing, task 4.2).
test('atomic retry boundary: an edit left outside the list by a refused attempt stops the re-hand before it launches', () => inRepo(repo => {
  const wt = atWork(repo), f = fake(), first = hand(ctx(wt, {launcher: f.l}), {...P, unit: 'tasks', tasks: '1'});
  // The attempt edits a file outside its Write list, and its return is refused on that edit; the edit is left where it is.
  writeFileSync(join(wt, 'README.md'), readFileSync(join(wt, 'README.md'), 'utf8') + '\nleft outside the write list\n');
  writeFileSync(join(wt, '.govkit', 'hand', first.id, 'result.md'), resultText(wt, first.id));
  handWait(ctx(wt, {launcher: f.l}), {id: first.id});
  assert.notEqual(handJson(wt, first.id).state, 'returned', 'the first attempt is refused, not taken as a pass');
  assert.equal(passedFiled(wt), false, 'the refused attempt files no evidence');
  const runs = () => f.calls().filter(c => c[0] === 'run').length, before = runs();
  let said = '';
  try { hand(ctx(wt, {launcher: f.l}), {...P, unit: 'tasks', tasks: '1'}); } catch (e) { said = e.message; }
  assert.match(said, /outside|boundary|retry|previous|left/i, 'the re-hand is refused over the edits the refused attempt left outside the list');
  assert.equal(runs(), before, 'nothing is launched for the refused re-hand');
  assert.ok(readFileSync(join(wt, 'README.md'), 'utf8').includes('left outside the write list'), 'the refused work is left as it was, not reset');
}));

// A file tracked before the ignore rules matched it: the worktree comparison must still see it, so an edit or a deletion to it alone
// cannot pass as work inside the task's Write list.
for (const [name, change] of [
  ['an edit only in the worktree', wt => writeFileSync(join(wt, 'loose.txt'), 'edited only in the worktree\n')],
  ['a deletion only in the worktree', wt => rmSync(join(wt, 'loose.txt'))],
]) test(`atomic tracked ignored path: ${name} is an open finding, though the ignore rules hide it`, () => inRepo(repo => {
  const wt = atWork(repo), rules = join(wt, '.gitignore');
  writeFileSync(rules, (existsSync(rules) ? readFileSync(rules, 'utf8') : '') + '\nloose.txt\n');
  writeFileSync(join(wt, 'loose.txt'), 'tracked before it was excluded\n');
  git(wt, 'add', '.gitignore'); git(wt, 'add', '-f', 'loose.txt');
  git(wt, 'commit', '-q', '-m', 'a tracked file the ignore rules now match');
  const f = fake(), r = hand(ctx(wt, {launcher: f.l}), {...P, unit: 'tasks', tasks: '1'});
  change(wt);
  writeFileSync(join(wt, '.govkit', 'hand', r.id, 'result.md'), resultText(wt, r.id));
  refusedReturn({wt, id: r.id, h: handJson(wt, r.id), out: handWait(ctx(wt, {launcher: f.l}), {id: r.id})}, /outside|Write|boundary|delete|tracked/i);
}));

// ---- atomic partial retry (plan atomic-task-slicing, task 4.3): a taken partial result does not open a clean chain for an
// edit nothing attributes to the task.
test('atomic partial retry: a taken partial result does not open a clean chain for an unattributed edit', () => inRepo(repo => {
  const wt = atWork(repo), f = fake(), first = dispatch(wt);
  assert.ok(wt.startsWith(repo), 'the reviewed and started fixture is a copy at this case\'s own path');
  assert.ok(git(wt, 'rev-parse', '--absolute-git-dir').trim().startsWith(repo), 'and its worktree points at this case\'s repository');
  // The attempt's own work is inside its Write list, and its result is taken as a partial one, not a pass.
  writeFileSync(join(wt, 'search.txt'), 'part of the search\n');
  writeFileSync(join(wt, '.govkit', 'hand', first.id, 'result.md'), resultText(wt, first.id, {outcome: 'partly done'}));
  handWait(ctx(wt, {launcher: f.l}), {id: first.id});
  assert.equal(handJson(wt, first.id).state, 'returned', 'the partial result was taken');
  assert.equal(passedFiled(wt), false, 'and no pass was recorded for the task');
  // An edit nothing attributes to the task appears before it is handed again.
  writeFileSync(join(wt, 'README.md'), readFileSync(join(wt, 'README.md'), 'utf8') + '\nunattributed edit\n');
  const runs = () => f.calls().filter(c => c[0] === 'run').length, before = runs();
  let said = '';
  try { hand(ctx(wt, {launcher: f.l}), {...P, unit: 'tasks', tasks: '1'}); } catch (e) { said = e.message; }
  assert.match(said, /outside|boundary|retry|previous|left|attribut/i, 'the re-hand is refused over the edit nothing attributes to the task');
  assert.equal(runs(), before, 'nothing is launched for the refused re-hand');
}));


// ---- pure result parsing and pinned snapshot decisions over plain inputs, with no repository or launcher.
test('pure result parsing: normalResult unwraps a result and resultProblem checks the shape and task list', () => {
  const report = `entry: 1\nkind: report\nrecord: research\naction: planning\nroute: pending\ndate: 2026-12-15\nsession: s\nbase: b\nsummary: done\n\n## Answer\nit is done\n`;
  const h = {unit: 'research', plan: 'p1', action: 'planning'};
  assert.equal(resultProblem(h, normalResult(report)), null);
  assert.equal(resultProblem(h, null), 'the worker wrote no result file');
  assert.equal(resultProblem(h, normalResult(report.replace('kind: report', 'kind: note'))), 'entry 1: its "kind" is "note", not "report"');
  assert.equal(resultProblem(h, normalResult(report.replace('summary: done', 'summary:'))), 'entry 1: its summary is empty');
  assert.equal(resultProblem(h, 'not a ledger'), 'the result holds text before its first entry');
  assert.equal(resultProblem(h, 'text before\n' + report), 'the result holds text before its first entry');
  const evidence = `entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: pending\ndate: 2026-12-15\nsession: s\nbase: c1\nsummary: s\ntask: 1\noutcome: done\nworker: w\n\n## Done\nx\n`;
  const tasks = {unit: 'tasks', plan: 'p1', action: 'execute'};
  assert.equal(resultProblem({...tasks, numbers: [1]}, evidence), null);
  assert.equal(resultProblem({...tasks, numbers: [2]}, evidence), 'the result is for the tasks 1; the tasks asked were 2');
});

test('pure pinned snapshot: an absent or malformed baseline is refused, a matching return passes, and an outside edit is refused', () => {
  const planText = RPLAN(), plan = parsePlan(planText), task = plan.tasks[0];
  const block = /^### 1\.[\s\S]*$/m.exec(planText)[0].trimEnd();
  const base = {index: {}, worktree: {}};
  const assignment = {...assignmentOf(task, {actions: task.actions}), commit: 'c1', taskSha1: sha1(block)};
  const makeText = ({command = assignment.proof.command, expected = assignment.proof.expected} = {}) => `entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: pending\ndate: 2026-12-15\nsession: s\nbase: c1\nsummary: s\ntask: 1\noutcome: done\nworker: w\n\n## Proof observed\n${[command === null ? null : `- Command: ${command}`, expected === null ? null : `- Expected: ${expected}`, '- Observation: exit 0', '- Verdict: passed'].filter(Boolean).join('\n')}\n\n## Done\nx\n`;
  const text = makeText();
  const problem = (snapshot, returnedText = text) => pinnedProblemOf(
    {h: {unit: 'tasks', plan: 'p1', action: 'execute', head: 'abc', numbers: [1], assignment: {...assignment, snapshot}}, text: returnedText},
    {head: () => 'abc', planText: () => planText, snapshot: () => base, sha1});
  assert.equal(problem(base), null, 'the matching baseline and returned proof pass');
  for (const broken of [undefined, {...base, index: 'not a map'}, {...base, worktree: 42}])
    assert.match(problem(broken).why, /baseline|snapshot|state before|absent|malformed/);
  assert.match(problem({...base, worktree: {loose: 'x'}}).why, /outside.*Write list/);
  for (const [name, o, re] of [
    ['a changed Command', {command: '`test -e search.txt`'}, /Command|criteri|terms|pinned/i],
    ['a changed Expected result', {expected: 'prints nothing'}, /Expected|criteri|terms|pinned/i],
    ['an omitted Command', {command: null}, /Command|criteri|terms|missing|pinned/i],
    ['an omitted Expected result', {expected: null}, /Expected|criteri|terms|missing|pinned/i],
  ]) assert.match(problem(base, makeText(o)).why, re, `a return with ${name} is refused`);
});

// ---- the one pure close decision: every close state and exact existing status line over plain data, with no repository or launcher.
test('the close decision covers every loop worker close state and keeps its exact status lines', () => {
  const id = 'tasks-20261208020202', ref = 'n1';
  const at = (over = {}) => closeDecision({style: 'worker', id, ref, hasLauncher: true, ...over});
  // A record already closed writes nothing and asks nobody.
  let d = at({closed: true});
  assert.deepEqual([d.state, d.call, d.ok, d.closed, d.did, d.pid, d.line], ['already-closed', false, true, true, false, false, null]);
  // A record with no session reference does nothing either.
  d = at({ref: null, closed: false});
  assert.deepEqual([d.state, d.call, d.ok, d.closed, d.line], ['no-ref', false, false, false, null]);
  // A process reference is left alone and named as a process, never closed as a session.
  d = at({ref: 'pid:12345'});
  assert.deepEqual([d.state, d.call, d.ok, d.closed, d.pid], ['pid', false, false, false, true]);
  assert.equal(d.line, `the worker of ${id} is the process pid:12345, not a session: nothing is closed`);
  // No launcher: the session is not closed and the line says why.
  d = at({hasLauncher: false});
  assert.deepEqual([d.state, d.call, d.ok, d.closed, d.line], ['no-launcher', false, false, false, `session ${ref} was not closed: this call has no launcher`]);
  // The adapter asks only when the pure decision says to call.
  d = at();
  assert.deepEqual([d.state, d.call, d.line], ['call', true, null]);
  // The host closed the session (ok, did true).
  d = at({result: {ok: true, did: true}});
  assert.deepEqual([d.state, d.ok, d.closed, d.did, d.line], ['ok', true, true, true, `session ${ref} closed; its log can still be opened`]);
  // The host found the session already closed or gone (ok, did false): it still says already closed, not closed now.
  d = at({result: {ok: true, did: false}});
  assert.deepEqual([d.state, d.ok, d.closed, d.did, d.line], ['already-closed', true, true, false, `session ${ref} was already closed`]);
  // A host that cannot close (cannot) is reported rather than skipped.
  d = at({result: {ok: false, cannot: true, why: 'this host cannot close a session'}});
  assert.deepEqual([d.state, d.ok, d.closed, d.did, d.line], ['cannot', false, false, false, `session ${ref} was not closed: this host cannot close a session`]);
  // A refused close without a reason uses the existing fallback wording.
  d = at({result: {ok: false, why: undefined}});
  assert.deepEqual([d.state, d.ok, d.closed, d.line], ['failed', false, false, `session ${ref} was not closed: the host did not say why`]);
  d = at({result: {ok: false, why: 'the daemon refused the archive'}});
  assert.equal(d.line, `session ${ref} was not closed: the daemon refused the archive`);
});

test('the close decision keeps the exact filed, rehand and end status lines and their pid/already-closed/cannot branches', () => {
  const id = 'tasks-20261208020202', ref = 'n1', unit = 'tasks';
  // Ordinary filed result: ok always says closed; cannot is silent; a refusal is said; pid is still handed to the host as before.
  let d = closeDecision({style: 'filed', ref, hasLauncher: true});
  assert.deepEqual([d.state, d.call], ['call', true]);
  d = closeDecision({style: 'filed', ref, hasLauncher: true, result: {ok: true, did: false}});
  assert.deepEqual([d.ok, d.closed, d.line], [true, true, `session ${ref} closed; its log can still be opened`]);
  d = closeDecision({style: 'filed', ref, hasLauncher: true, result: {ok: false, cannot: true, why: 'this host cannot close a session'}});
  assert.deepEqual([d.state, d.ok, d.closed, d.line], ['cannot', false, false, null]);
  d = closeDecision({style: 'filed', ref, hasLauncher: true, result: {ok: false, why: 'busy'}});
  assert.equal(d.line, `session ${ref} was not closed: busy`);
  d = closeDecision({style: 'filed', ref, hasLauncher: false});
  assert.deepEqual([d.state, d.call, d.closed, d.line], ['cannot', false, false, null]);
  d = closeDecision({style: 'filed', ref: 'pid:12345', hasLauncher: true});
  assert.deepEqual([d.state, d.call], ['call', true]);
  // Rehand: a failed hand-over's session is closed with its own wording; cannot is silent here too.
  d = closeDecision({style: 'rehand', id, ref, closed: false, hasLauncher: true, result: {ok: true, did: true}});
  assert.deepEqual([d.ok, d.closed, d.line], [true, true, `closed the session of the failed hand-over ${id} (${ref})`]);
  d = closeDecision({style: 'rehand', id, ref, closed: true, hasLauncher: true});
  assert.deepEqual([d.state, d.call, d.closed, d.line], ['already-closed', false, true, null]);
  d = closeDecision({style: 'rehand', id, ref: null, hasLauncher: true});
  assert.deepEqual([d.state, d.call, d.line], ['no-ref', false, null]);
  d = closeDecision({style: 'rehand', id, ref, hasLauncher: true, result: {ok: false, cannot: true, why: 'this host cannot close a session'}});
  assert.deepEqual([d.state, d.ok, d.line], ['cannot', false, null]);
  d = closeDecision({style: 'rehand', id, ref, hasLauncher: true, result: {ok: false, why: 'busy'}});
  assert.equal(d.line, `the session of the failed hand-over ${id} (${ref}) was not closed: busy`);
  d = closeDecision({style: 'rehand', id, ref, hasLauncher: false});
  assert.deepEqual([d.state, d.call, d.line], ['cannot', false, null]);
  // End of change: only a close that did something is an ended line; a close that did nothing still marks the record closed.
  d = closeDecision({style: 'end', id, unit, ref, hasLauncher: true, result: {ok: true, did: true}});
  assert.deepEqual([d.ok, d.closed, d.did, d.line], [true, true, true, `session ${ref} of ${id} (${unit})`]);
  d = closeDecision({style: 'end', id, unit, ref, hasLauncher: true, result: {ok: true, did: false}});
  assert.deepEqual([d.ok, d.closed, d.did, d.line], [true, true, false, null]);
  d = closeDecision({style: 'end', id, unit, ref, closed: true, hasLauncher: true});
  assert.deepEqual([d.state, d.call, d.closed, d.line], ['already-closed', false, true, null]);
  d = closeDecision({style: 'end', id, unit, ref: null, hasLauncher: true});
  assert.deepEqual([d.state, d.call, d.line], ['no-ref', false, null]);
  d = closeDecision({style: 'end', id, unit, ref, hasLauncher: false});
  assert.equal(d.line, `session ${ref} of ${id} was not closed: this call has no launcher`);
  d = closeDecision({style: 'end', id, unit, ref, hasLauncher: true, result: {ok: false, cannot: true, why: 'this host cannot close a session'}});
  assert.equal(d.line, `session ${ref} of ${id} was not closed: this host cannot close a session`);
  d = closeDecision({style: 'end', id, unit, ref, hasLauncher: true, result: {ok: false, why: 'busy'}});
  assert.equal(d.line, `session ${ref} of ${id} was not closed: busy`);
  d = closeDecision({style: 'end', id, unit, ref: 'pid:12345', hasLauncher: true});
  assert.deepEqual([d.state, d.call], ['call', true]);
});


// ---- pure expected-time and timer math over plain data, with no repository, host or clock.
test('pure expected time: starting figure below five results, middle from five, even middle, minimum and rounding, given, and its words', () => {
  assert.deepEqual(expectedFrom({unit: 'research', times: []}), {minutes: 10, source: 'starting figure', n: 0});
  assert.deepEqual(expectedFrom({unit: 'research', times: [4, 6, 8, 12]}), {minutes: 10, source: 'starting figure', n: 4});
  assert.deepEqual(expectedFrom({unit: 'research', times: [30, 12, 8, 6, 4]}), {minutes: 8, source: 'measured', n: 5});
  assert.deepEqual(expectedFrom({unit: 'research', times: [2, 4, 6, 8, 12, 30]}), {minutes: 7, source: 'measured', n: 6});
  assert.deepEqual(expectedFrom({unit: 'research', times: [1.2, 1.2, 1.2, 1.2, 1.2]}), {minutes: 1.2, source: 'measured', n: 5});
  assert.deepEqual(expectedFrom({unit: 'research', times: [0, 0, 0, 0, 0]}), {minutes: 1, source: 'measured', n: 5});
  assert.deepEqual(expectedFrom({unit: 'research', given: 45, times: [1, 2, 3, 4, 5]}), {minutes: 45, source: 'given', n: 0});
  assert.deepEqual(expectedFrom({unit: 'unknown', times: []}), {minutes: 20, source: 'starting figure', n: 0});
  assert.equal(expectedWords('research', {minutes: 10, source: 'starting figure', n: 0}), 'the starting figure for research; none recorded, five are needed to measure it');
  assert.equal(expectedWords('research', {minutes: 10, source: 'starting figure', n: 4}), 'the starting figure for research; only 4 recorded, five are needed to measure it');
  assert.equal(expectedWords('research', {minutes: 8, source: 'measured', n: 5}), 'the middle of 5 recorded research results');
  assert.equal(expectedWords('research', {minutes: 45, source: 'given', n: 0}), 'as given with the hand-over');
});

test('pure timer math: wake-up times from times, legacy first plus ten-minute steps, first check sources, and timer names', () => {
  assert.deepEqual(wakeTimesOf({}), []);
  assert.deepEqual(wakeTimesOf({wakeups: {ids: []}}), []);
  const times = ['2026-12-14T10:20:00.000Z', '2026-12-14T10:30:00.000Z'];
  assert.deepEqual(wakeTimesOf({wakeups: {ids: ['h1', 'h2'], times}}), times.map(Date.parse));
  assert.deepEqual(wakeTimesOf({wakeups: {ids: ['h1', 'h2'], first: '2026-12-14T10:20:00.000Z'}}),
    [Date.parse('2026-12-14T10:20:00.000Z'), Date.parse('2026-12-14T10:30:00.000Z')]);
  assert.deepEqual(wakeTimesOf({wakeups: {ids: ['h1'], first: 'bad'}}), []);
  const h = {started: '2026-12-14T10:00:00.000Z', expected: {minutes: 15}};
  assert.equal(firstCheckOf(h), '2026-12-14T10:30:00.000Z');
  assert.equal(firstCheckOf({...h, expected: undefined}), '2026-12-14T10:40:00.000Z');
  assert.equal(firstCheckOf({...h, wakeups: {ids: ['h1'], first: '2026-12-14T10:31:00.000Z'}}), '2026-12-14T10:31:00.000Z');
  assert.equal(firstCheckOf({...h, firstCheck: '2026-12-14T10:00:30.000Z', wakeups: {ids: ['h1'], first: '2026-12-14T10:31:00.000Z'}}), '2026-12-14T10:00:30.000Z');
  assert.equal(kindOfWork({unit: 'research', numbers: [1, 3]}), 'research 1,3');
  assert.equal(kindOfWork({unit: 'tasks', numbers: [2]}), 'tasks');
  assert.equal(timerName({unit: 'research', numbers: [2], plan: 'p1'}), 'check · research 2 · p1');
  assert.equal(timerName({unit: 'delivery-review', plan: 'p1'}), 'check · delivery-review · p1');
});

test('hand stop records stopped only after terminal confirmation and reports unresolved when worker may still be running', () => {
  inRepo(repo => {
    const id = 'research-20261217000002';
    const handDir = join(repo, '.govkit', 'hand', id);
    mkdirSync(handDir, {recursive: true});
    writeFileSync(join(handDir, 'hand.json'), JSON.stringify({
      id, plan: 'demo', target: 'demo', action: 'research', unit: 'research',
      state: 'running', ref: 'sess-still-open', session: 'me',
    }));

    const cliDir = mkdtempSync(join(tmpdir(), 'hand-stop-cli-'));
    const openCli = join(cliDir, 'open-cli.mjs');
    const closedCli = join(cliDir, 'closed-cli.mjs');
    writeFileSync(openCli, '#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "running"}));\n');
    writeFileSync(closedCli, '#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "closed", Archived: true}));\n');
    chmodSync(openCli, 0o755);
    chmodSync(closedCli, 0o755);
    try {
      const stillOpen = {kind: 'paseo', cli: openCli, operations: {wakeup: true, close: true}};
      const unresolved = handStop({repo, launcher: stillOpen, env: {PASEO_AGENT_ID: 'me'}}, {id, why: 'no longer needed'});
      assert.equal(unresolved.state, 'unresolved');
      assert.equal(unresolved.unresolved, true);
      assert.match(unresolved.output, new RegExp(`${id}: unresolved.*sess-still-open`));
      const hUnresolved = JSON.parse(readFileSync(join(handDir, 'hand.json'), 'utf8'));
      assert.equal(hUnresolved.state, 'running');
      assert.equal(hUnresolved.unresolved, true);
      assert.equal(hUnresolved.stopRequested, true);

      const confirmed = {kind: 'paseo', cli: closedCli, operations: {wakeup: true, close: true}};
      const stopped = handStop({repo, launcher: confirmed, env: {PASEO_AGENT_ID: 'me'}}, {id, why: 'no longer needed'});
      assert.equal(stopped.state, 'failed');
      assert.match(stopped.output, new RegExp(`${id}: stopped and recorded as failed: no longer needed`));
      const hStopped = JSON.parse(readFileSync(join(handDir, 'hand.json'), 'utf8'));
      assert.equal(hStopped.state, 'failed');
      assert.equal(hStopped.stopped, true);
    } finally {
      rmSync(cliDir, {recursive: true, force: true});
    }
  });
});

test('non-loop hands refuse outside-Write edits while loop hands parse ## Extra files and return structured loopOutside', () => {
  const planText = `# Plan: demo\n\n## Tasks\n\n### 1. Edit app\n\nRealizes: something\nWrite: \`src/app.mjs\`\nRead: \`README.md\`\nVerify: command\nProfile: executor: small edit\nActions: none\n- 1.1 \`src/app.mjs\`: update\nProof: \`node --test tests/app.test.mjs\` shows pass\nWhere: a worker\n`;
  const block = '### 1. Edit app\n\nRealizes: something\nWrite: `src/app.mjs`\nRead: `README.md`\nVerify: command\nProfile: executor: small edit\nActions: none\n- 1.1 `src/app.mjs`: update\nProof: `node --test tests/app.test.mjs` shows pass\nWhere: a worker';
  const task = parsePlan(planText).tasks[0];
  const assignment = {
    ...assignmentOf(task, {actions: task.actions}),
    taskSha1: sha1(block),
    snapshot: {index: {'src/app.mjs': '100644 aaa'}, worktree: {'src/app.mjs': '100644 aaa'}},
  };
  const nowSnap = {
    index: {'src/app.mjs': '100644 aaa'},
    worktree: {'src/app.mjs': '100644 bbb', 'tests/extra.test.mjs': '100644 ccc'},
  };
  const resultText = `entry: 1\nkind: evidence\nrecord: plan-ledger\nplan: demo\naction: execute\nroute: pending\ndate: 2026-12-18\nsession: s\nauthority: -\nbase: head123\nsummary: done\ntask: 1\noutcome: done\nworker: -\n\n## Proof observed\n- Command: node --test tests/app.test.mjs\n- Expected: shows pass\n\n## Extra files\n- tests/extra.test.mjs: added focused regression test\n`;
  assert.deepEqual(parseExtraFiles(resultText), [{path: 'tests/extra.test.mjs', reason: 'added focused regression test'}]);

  const deps = {head: () => 'head123', planText: () => planText, snapshot: () => nowSnap, sha1};
  // Non-loop hand fails closed with no loopOutside metadata
  const nonLoop = pinnedProblemOf({h: {head: 'head123', assignment}, text: resultText}, deps);
  assert.ok(nonLoop?.why);
  assert.equal(nonLoop.loopOutside, undefined);

  // Loop hand surfaces structured loopOutside with declared reason and status
  const loopRes = pinnedProblemOf({h: {owner: 'loop', head: 'head123', assignment}, text: resultText}, deps);
  assert.ok(loopRes?.loopOutside);
  assert.deepEqual(loopRes.loopOutside.outside, ['tests/extra.test.mjs']);
  assert.equal(loopRes.loopOutside.statuses['tests/extra.test.mjs'], 'unstaged');
  assert.deepEqual(loopRes.loopOutside.declared, [{path: 'tests/extra.test.mjs', reason: 'added focused regression test'}]);
  assert.equal(loopRes.loopOutside.head, 'head123');
  assert.ok(loopRes.loopOutside.diffHash);
});

test('hand stop clears a dead-loop idle hand fence on confirmed close and retains it otherwise', () => inRepo(repo => {
  const handId = 'tasks-20261213120000';
  const handDir = join(repo, '.govkit', 'hand', handId);
  const loopFile = join(repo, '.govkit', 'hand', 'loop-p1.json');
  const writeHand = over => {
    mkdirSync(handDir, {recursive: true});
    writeFileSync(join(handDir, 'hand.json'), JSON.stringify({
      id: handId, owner: 'loop', loopRun: 'loop-1', target: 'p1', unit: 'tasks 1',
      state: 'running', ref: 'sess-1', started: '2026-12-13T12:00:00.000Z', ...over,
    }, null, 2) + '\n');
  };
  const writeLoop = over => {
    mkdirSync(join(repo, '.govkit', 'hand'), {recursive: true});
    writeFileSync(loopFile, JSON.stringify({
      version: 1, plan: 'p1', run: 'loop-1', state: 'blocked',
      host: {kind: 'detached', pid: 99999999}, ...over,
    }, null, 2) + '\n');
  };

  // 1. Dead loop + idle worker + confirmed close => fence cleared, state failed, closed true.
  writeLoop();
  writeHand();
  const okLauncher = fake(repo, {stop: {out: {}}, inspect: {out: IDLE}, archive: {out: {}}, logs: {out: 'last'}});
  const rOk = handStop(ctx(repo, {launcher: okLauncher.l, env: ME}), {id: handId, why: 'dead loop cleanup'});
  assert.equal(rOk.state, 'failed', 'dead loop idle worker with confirmed close is marked failed');
  const cleared = handJson(repo, handId);
  assert.equal(cleared.closed, true, 'session closed');
  assert.equal(cleared.unresolved, false, 'unresolved fence cleared');

  // 2. Dead loop + idle worker + refused close => unresolved fence retained.
  writeLoop();
  writeHand();
  const refuseClose = fake(repo, {stop: {out: {}}, inspect: {out: IDLE}, archive: {code: 1, err: 'refused'}});
  const rRefused = handStop(ctx(repo, {launcher: refuseClose.l, env: ME}), {id: handId, why: 'close refused'});
  assert.equal(rRefused.state, 'unresolved', 'refused close retains unresolved');
  assert.equal(handJson(repo, handId).unresolved, true, 'fence remains unresolved');

  // 3. Dead loop + running (active) worker => unresolved fence retained.
  writeLoop();
  writeHand();
  const running = fake(repo, {stop: {out: {}}, inspect: {out: RUNNING}, archive: {out: {}}});
  const rRunning = handStop(ctx(repo, {launcher: running.l, env: ME}), {id: handId, why: 'still running'});
  assert.equal(rRunning.state, 'unresolved', 'active worker retains unresolved');
  assert.equal(handJson(repo, handId).unresolved, true, 'fence remains unresolved');

  // 4. Ordinary (non-loop) idle hand => unresolved fence retained.
  writeLoop();
  writeHand({owner: 'session', session: 'me'});
  const ordinary = fake(repo, {stop: {out: {}}, inspect: {out: IDLE}, archive: {out: {}}});
  const rOrd = handStop(ctx(repo, {launcher: ordinary.l, env: ME}), {id: handId, why: 'ordinary stop'});
  assert.equal(rOrd.state, 'unresolved', 'ordinary non-loop hand retains unresolved on idle');
  assert.equal(handJson(repo, handId).unresolved, true, 'fence remains unresolved');
}));
