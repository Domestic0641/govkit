// A change has one named workspace from its first hand: what the hand asks of Paseo, and what it leaves when Paseo says no.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, mkdirSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {hand, refuseWhilePlanner} from '../../govkit/bin/lib/hand.mjs';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {openChange} from './fixtures.mjs';
import {fake, cleanup, inRepo, ctx, begin, reviewed, passReview, handJson, HPLAN} from './hand-shared.mjs';

after(cleanup);

const folderOf = repo => join(repo, '.govkit', 'worktrees', 'p1');
const handsOf = repo => (existsSync(join(repo, '.govkit', 'hand')) ? readdirSync(join(repo, '.govkit', 'hand')).sort() : []);
const briefOf = repo => { const f = join(repo, '.git', 'brief.md'); writeFileSync(f, 'Carry on planning p1.'); return f; };
const planning = (repo, l, at = repo) => hand({...ctx(at, {env: {PASEO_AGENT_ID: 'me'}}), launcher: l}, {name: 'p1', unit: 'planning', brief: briefOf(repo)});
const flag = (call, name) => call[call.indexOf(name) + 1];
const callsOf = (calls, a, b) => calls().filter(c => c[0] === a && (b === undefined || c[1] === b));

test('planning handed on before approval sits in the change\'s workspace, and later hands find it', () => inRepo(repo => {
  begin(repo);
  const folder = folderOf(repo), {l, set, calls} = fake({'agent detach': {out: {}}});
  const first = planning(repo, l);
  assert.deepEqual(readdirSync(folder), []);
  const made = callsOf(calls, 'workspace', 'create');
  assert.equal(made.length, 1);
  assert.deepEqual([flag(made[0], '--path'), flag(made[0], '--title')], [folder, 'p1']);
  const run = callsOf(calls, 'run')[0];
  assert.deepEqual([flag(run, '--workspace'), flag(run, '--cwd')], ['w1', folder]);
  assert.ok(run.at(-1).startsWith(`This folder is empty until the Intent is approved. Until then run the kit as \`${repo}/bin/govkit\``), run.at(-1));
  assert.ok(run.at(-1).endsWith('Carry on planning p1.'));
  const record = handJson(repo, first.id);
  assert.deepEqual([record.workspace, record.folder], ['w1', folder]);

  const second = () => refuseWhilePlanner({...ctx(repo, {env: {PASEO_AGENT_ID: 'me'}}), launcher: l}, 'p1');
  assert.throws(second, e => e.message.includes(`folder ${folder}.`));
  const {folder: _, ...without} = record;
  writeFileSync(join(repo, '.govkit', 'hand', first.id, 'hand.json'), JSON.stringify(without));
  assert.throws(second, e => e.message.includes(`folder ${repo}.`));

  const wt = openChange(ctx(repo), {name: 'p1', plan: HPLAN()}).worktree;
  assert.equal(wt, folder);
  passReview(wt);
  set({'agent detach': {out: {}}, 'workspace ls': {out: [{id: 'w1', name: 'p1', cwd: folder}]}});
  start(ctx(wt), {action: 'execute', name: 'p1'});
  const task = hand({...ctx(wt), launcher: l}, {name: 'p1', unit: 'tasks', tasks: '1'});
  assert.equal(handJson(wt, task.id).workspace, 'w1');
  assert.equal(flag(callsOf(calls, 'run').at(-1), '--workspace'), 'w1');
  writeFileSync(join(wt, '.govkit', 'hand', task.id, 'hand.json'), JSON.stringify({...handJson(wt, task.id), state: 'returned'}));
  planning(repo, l, wt);
  assert.equal(callsOf(calls, 'run').at(-1).at(-1), 'Carry on planning p1.');
  assert.equal(callsOf(calls, 'workspace', 'create').length, 1);
}));

const REFUSED = {'workspace create': {err: 'no room for a workspace', code: 1}};
const stops = fn => assert.throws(fn, e => /^launch-failed /.test(e.message) && e.message.includes('no room for a workspace'));

test('a planning hand without a workspace stops with Paseo\'s reason and leaves only what was there', () => inRepo(repo => {
  begin(repo);
  const folder = folderOf(repo), {l, set, calls} = fake(REFUSED), before = handsOf(repo);
  stops(() => planning(repo, l));
  assert.equal(existsSync(folder), false, 'the folder this hand made goes');
  mkdirSync(folder, {recursive: true});
  stops(() => planning(repo, l));
  assert.equal(existsSync(folder), true, 'a folder that was there stays');
  assert.equal(callsOf(calls, 'run').length, 0);
  assert.deepEqual(handsOf(repo), before);

  rmSync(folder, {recursive: true});
  set({run: {out: 'no id here'}});
  assert.throws(() => planning(repo, l), /^Refusal: launch-uncertain /);
  assert.equal(existsSync(folder), true, 'a session may have started in it');
  assert.deepEqual(handsOf(repo), before);
}));

test('a folder that is not empty is refused before anything is written', () => inRepo(repo => {
  begin(repo);
  const folder = folderOf(repo), {l, calls} = fake(), before = handsOf(repo);
  mkdirSync(folder, {recursive: true});
  writeFileSync(join(folder, 'left.txt'), 'left\n');
  assert.throws(() => planning(repo, l), /^Refusal: plan-exists /);
  assert.equal(callsOf(calls, 'run').length, 0);
  assert.deepEqual(handsOf(repo), before);
  assert.deepEqual(readdirSync(folder), ['left.txt']);
}));

test('a task hand without a workspace stops with Paseo\'s reason and leaves no hand folder', () => inRepo(repo => {
  const wt = reviewed(repo), {l, calls} = fake(REFUSED);
  start(ctx(wt), {action: 'execute', name: 'p1'});
  const before = handsOf(wt);
  stops(() => hand({...ctx(wt), launcher: l}, {name: 'p1', unit: 'tasks', tasks: '1'}));
  assert.equal(callsOf(calls, 'run').length, 0);
  assert.deepEqual(handsOf(wt), before);
  assert.equal(existsSync(wt), true);
}));
