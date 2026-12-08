// The end of a change closes its workers (task 7 of session-orchestration): accepting or withdrawing a change closes the session of every hand-over that is
// not a planner's and removes its timed wake-ups, whichever checkout holds the record; a close that fails is reported and stops nothing. A fake `paseo` in the
// OS temp folder; the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, writeFileSync, readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {endHands} from '../../govkit/bin/lib/hand.mjs';
import {route, checked, openChange, seed, approveIntent} from './fixtures.mjs';
import {toCompletion, readyCompletion, OWNER} from './flow.mjs';
import {fake, inRepo, ctx, begin, P, HPLAN, cleanup} from './hand-shared.mjs';

after(cleanup);

// A hand-over record of plan p1 in a checkout, as `govkit hand` leaves it.
function record(top, id, over = {}) {
  const dir = join(top, '.govkit', 'hand', id); mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'hand.json'), JSON.stringify({id, unit: 'research', action: 'planning', target: 'plan p1', plan: 'p1', state: 'running', started: new Date().toISOString(), ...over}));
  return join(dir, 'hand.json');
}
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const ANSWERS = {inspect: {out: {Status: 'running'}}, archive: {out: {}}, 'schedule delete': {out: {}}};
const archived = calls => calls().filter(c => c[0] === 'archive').map(c => c[1]);
const deleted = calls => calls().filter(c => c[0] === 'schedule' && c[1] === 'delete').map(c => c[2]).sort();
// The hand-overs of the tests: two workers (one in the worktree, one in the primary checkout, before the change was opened), a planner's, and another plan's.
function records(repo, wt) {
  return {
    research: record(repo, 'research-20261208010101', {ref: 'wr1', wakeups: {ids: ['hb1', 'hb2'], first: new Date().toISOString()}}),
    tasks: record(wt, 'tasks-20261208020202', {unit: 'tasks', action: 'execute', ref: 'wt1', state: 'returned', wakeups: {ids: ['hb3']}}),
    planning: record(wt, 'planning-20261208030303', {unit: 'planning', ref: 'pl1', wakeups: {ids: ['hb9']}}),
    other: record(wt, 'tasks-20261208040404', {plan: 'other', target: 'plan other', ref: 'ot1', wakeups: {ids: ['hb8']}}),
  };
}

test('end: every worker session of the change is closed and its wake-ups removed, from both checkouts; a planner\'s session and another plan\'s are left', () => inRepo(repo => {
  begin(repo);
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree, f = records(repo, wt), {l, calls} = fake(ANSWERS);
  const r = endHands({...ctx(wt), launcher: l}, {name: 'p1'});
  assert.deepEqual(archived(calls).sort(), ['wr1', 'wt1']);
  assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
  assert.deepEqual(r.failed, []);
  assert.ok(r.ended.some(x => /session wr1 of research-20261208010101/.test(x)) && r.ended.some(x => /session wt1 of tasks-20261208020202/.test(x)));
  assert.equal(read(f.research).closed, true); assert.equal(read(f.research).state, 'failed'); assert.match(read(f.research).why, /the change ended/);
  assert.equal(read(f.tasks).state, 'returned'); assert.equal(read(f.tasks).closed, true);
  assert.equal(read(f.planning).closed, undefined); assert.equal(read(f.other).closed, undefined);
  // Run again, nothing is closed twice.
  const again = fake(ANSWERS); endHands({...ctx(wt), launcher: again.l}, {name: 'p1'});
  assert.equal(archived(again.calls).length, 0); assert.equal(deleted(again.calls).length, 0);
}));

test('end: with no launcher nothing throws, and what could not be done is said', () => inRepo(repo => {
  begin(repo);
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree; records(repo, wt);
  const r = endHands({...ctx(wt), launcher: null}, {name: 'p1'});
  assert.deepEqual(r.ended, []); assert.ok(r.failed.length >= 2 && r.failed.every(x => /no launcher/.test(x)));
}));

test('end: a withdrawal that keeps the branch closes the workers and removes the wake-ups, beside the workspaces; a close that fails is said and stops nothing', () => inRepo(repo => {
  begin(repo);
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: HPLAN()}).worktree;
  const {l, calls} = fake({...ANSWERS, 'archive wr1': {err: 'busy', code: 1}});
  checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'the meaning, yes'});
  const f = records(repo, wt);
  start(ctx(wt), {action: 'planning', ...P});
  const out = route(ctx(wt, {launcher: l}), {action: 'planning', ...P, route: 'withdrawn', owner: 'drop this plan'}).output;
  assert.match(out, /^kept: change\/p1 and its worktree/m);
  assert.deepEqual(archived(calls).sort(), ['wr1', 'wt1']);
  assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
  assert.match(out, /^removed: session wt1 of tasks-20261208020202 \(tasks\)$/m);
  assert.match(out, /^kept: session wr1 of research-20261208010101 was not closed: busy$/m);
  assert.equal(read(f.research).closed, undefined, 'a session that did not close is not recorded as closed');
  assert.ok(existsSync(wt));
}));

test('end: a withdrawal that removes the change closes the workers before the worktree goes', () => {
  inRepo(repo => {
    begin(repo);
    const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree, {l, calls} = fake(ANSWERS); records(repo, wt);
    start(ctx(wt), {action: 'planning', ...P});
    const out = route(ctx(wt, {launcher: l}), {action: 'planning', ...P, route: 'withdrawn', owner: 'drop this plan'}).output;
    assert.deepEqual(archived(calls).sort(), ['wr1', 'wt1']); assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
    assert.match(out, /^removed: .*session wr1 of research-20261208010101/m);
    assert.ok(!existsSync(wt));
  });
});

test('end: an acceptance closes the workers and removes the wake-ups before the worktree goes', () => {
  inRepo(repo => {
    seed(repo); approveIntent(repo);
    const wt = toCompletion(repo), {l, calls} = fake(ANSWERS);
    records(repo, wt);
    const c = ctx(wt, {launcher: l});
    readyCompletion(wt, 'p1', c);
    route(c, {action: 'completion', ...P, route: 'accepted', check: true});
    const out = route(c, {action: 'completion', ...P, route: 'accepted', owner: OWNER}).output;
    assert.deepEqual(archived(calls).filter(x => x !== 'w1').sort(), ['wr1', 'wt1']);
    assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
    assert.match(out, /^removed: .*session wt1 of tasks-20261208020202/m);
    assert.ok(!existsSync(wt));
  });
});
