// Launcher tests that need a real git repository or spawned child process.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {plannerTitle, renameLine} from '../../govkit/bin/lib/milestones.mjs';
import {inRepo, seed, approveIntent, PLAN, TEST_HOST_CONFIG, CLOSED_ROUTES} from './fixtures.mjs';
import {openAndPlan, passPlanReview} from './flow.mjs';
import {begin, question} from './hand-shared.mjs';
import {hand, handStandaloneResearch} from '../../govkit/bin/lib/hand.mjs';
import {changeFile, planLedger} from '../../govkit/bin/lib/paths.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {fakePaseo} from '../govkit/fake-paseo.mjs';

const kitRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const HOST_FIXTURE = readFileSync(join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml'), 'utf8');
const writeHostFixture = (xdg, content = HOST_FIXTURE) => {
  mkdirSync(join(xdg, 'govkit'), {recursive: true});
  const file = join(xdg, 'govkit', 'model-roles.yaml');
  writeFileSync(file, content);
  return file;
};

test('research hand uses executor by default, and only the owner\'s exception passes the strong-executor ceiling', t => inRepo(repo => {
  const dir = begin(repo), xdg = mkdtempSync(join(tmpdir(), 'launch-xdg-'));
  t.after(() => rmSync(xdg, {recursive: true, force: true}));
  const fake = fakePaseo({
    'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]},
    run: {out: {id: 'a1', cwd: repo}},
  });
  writeHostFixture(xdg);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Question'));
  const ctx = {repo, kitRoot, env: {XDG_CONFIG_HOME: xdg}, launcher: fake.l, tryRoutes: CLOSED_ROUTES};
  const options = {name: 'p1', unit: 'research'};
  writeHostFixture(xdg, HOST_FIXTURE + '  worker:\n    default:\n      model: other/distinct\n      thinking: high\n');
  assert.throws(() => hand(ctx, options), /worker ceiling/);
  assert.ok(!fake.calls().some(c => c[0] === 'run'));
  const excepted = hand(ctx, {...options, owner: 'approve this hand'}), of = id => join(repo, '.govkit', 'hand', id, 'hand.json');
  const first = JSON.parse(readFileSync(of(excepted.id), 'utf8'));
  assert.equal(first.model, 'other/distinct');
  assert.equal(fake.calls().filter(c => c[0] === 'run').length, 1);
  // a running worker, one whose state cannot be read, and a waiting result each refuse a second hand-over
  writeHostFixture(xdg);
  fake.update({'inspect a1': {out: {Id: 'a1', Status: 'running', Archived: false}}});
  assert.throws(() => hand(ctx, options), /is still out/);
  fake.update({'inspect a1': {err: 'service unavailable', code: 1}});
  assert.throws(() => hand(ctx, options), /may still be out/);
  fake.update({'inspect a1': {out: {Id: 'a1', Status: 'idle', Archived: false}}});
  writeFileSync(join(repo, '.govkit', 'hand', excepted.id, 'result.md'), 'waiting\n');
  assert.throws(() => hand(ctx, options), /result is waiting/);
  rmSync(join(repo, '.govkit', 'hand', excepted.id, 'result.md'));
  writeFileSync(of(excepted.id), JSON.stringify({...first, state: 'returned'}));
  // a refused start leaves no hand folder
  const beforeHands = readdirSync(join(repo, '.govkit', 'hand')).sort();
  fake.update({run: {err: 'refused', code: 1}});
  assert.throws(() => hand(ctx, options), /could not be started/);
  assert.deepEqual(readdirSync(join(repo, '.govkit', 'hand')).sort(), beforeHands);
  fake.update({run: {out: {id: 'a1', cwd: repo}}});
  const result = hand(ctx, options);
  const record = JSON.parse(readFileSync(join(repo, '.govkit', 'hand', result.id, 'hand.json'), 'utf8'));
  assert.deepEqual([record.profile, record.model, record.thinking], ['executor', 'claude-bridge/claude-haiku-5-5', 'medium']);
  const run = fake.calls().findLast(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--provider') + 1], 'pi');
  assert.equal(run[run.indexOf('--model') + 1], 'claude-bridge/claude-haiku-5-5');
  assert.equal(run[run.indexOf('--thinking') + 1], 'medium');
}));

test('a standalone research hand starts on the provider the host sets', t => inRepo(repo => {
  const xdg = mkdtempSync(join(tmpdir(), 'launch-xdg-'));
  t.after(() => rmSync(xdg, {recursive: true, force: true}));
  const fake = fakePaseo({'workspace ls': {out: [{id: 'primary', name: 'govkit · primary', cwd: repo}]}, run: {out: {id: 'a1', cwd: repo}}});
  writeHostFixture(xdg, HOST_FIXTURE + 'workers:\n  executor:\n    provider: claude\n');
  handStandaloneResearch({repo, kitRoot, env: {XDG_CONFIG_HOME: xdg}, launcher: fake.l, tryRoutes: CLOSED_ROUTES}, {questionRaw: 'Question'});
  const run = fake.calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--provider') + 1], 'claude');
}));

test('a planning route names its session planning in the change\'s folder, and main anywhere else', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  const wt = openAndPlan(repo), env = {PASEO_AGENT_ID: 'ag1'};
  assert.equal(plannerTitle({repo, cwd: wt, env}, {name: 'p1'}), 'planning · p1');
  assert.equal(plannerTitle({repo, cwd: repo, env}, {name: 'p1'}), 'main · p1');
  const f = fakePaseo({inspect: {out: {Name: 'old'}}, 'agent update': {out: {}}});
  assert.equal(renameLine({repo, cwd: repo, env, launcher: f.l}, {name: 'p1'}), 'session: renamed to main · p1');
  assert.deepEqual(f.calls()[1], ['agent', 'update', 'ag1', '--name', 'main · p1']);
}));

test('hand refuses launches exceeding strong-executor and accepts structured approval from the ledger', t => inRepo(dir => {
  seed(dir);
  approveIntent(dir, 'one', 'First item');
  const wt = openAndPlan(dir, {plan: PLAN()});
  const planPathInit = join(wt, changeFile('p1'));
  const updatedInit = readFileSync(planPathInit, 'utf8')
    .replace(/Where:\s*here/gi, 'Where: hand')
    .replace(/## Actions that need a yes/i, '## Execution exceptions\n- task 1: (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning\n\n## Actions that need a yes');
  writeFileSync(planPathInit, updatedInit);
  execFileSync('git', ['-C', wt, 'add', '-f', changeFile('p1')]);
  execFileSync('git', ['-C', wt, 'commit', '-m', 'hand tasks']);
  passPlanReview(wt, 'p1');

  const p = mkdtempSync(join(tmpdir(), 'govkit-ceiling-'));
  t.after(() => rmSync(p, {recursive: true, force: true}));
  const fake = fakePaseo({
    'project ls': {out: [{id: 'ws1', name: 'p1', path: dir}]},
    'workspace ls': {out: [{id: 'w1', name: 'p1', cwd: wt}]},
    'agent list': {out: []},
    run: {out: {id: 'a1'}},
    'inspect a1': {out: {id: 'a1', status: 'running', workspacePath: wt}},
  });
  writeHostFixture(p, HOST_FIXTURE + '  worker:\n    default:\n      model: claude-bridge/claude-opus-5-5\n      thinking: high\n');
  const ctx = {repo: wt, kitRoot, env: {XDG_CONFIG_HOME: p}, launcher: fake.l, tryRoutes: CLOSED_ROUTES};
  const autoStart = (_c, t) => [{action: 'execute', target: t.label}];

  assert.throws(() => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', autoStart}), /exceeds the worker ceiling/);

  const once = hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', owner: 'approved for task 1', autoStart});
  const recorded = execFileSync('git', ['-C', wt, 'show', `HEAD:${planLedger('p1')}`], {encoding: 'utf8'});
  assert.match(recorded, /route: single-hand exception/);
  assert.match(recorded, /authority: approved for task 1/);
  assert.ok(recorded.includes(`- hand: ${once.id}`));
  rmSync(join(wt, '.govkit', 'hand'), {recursive: true, force: true});
  assert.throws(() => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', autoStart}), /exceeds the worker ceiling/, 'the owner\'s word covers one hand-over');

  const ledgerPath = join(wt, planLedger('p1'));
  const existing = readFileSync(ledgerPath, 'utf8');
  const hashes = hashSections(readFileSync(planPathInit, 'utf8'));
  writeFileSync(ledgerPath, `${existing}\n\n---\n\nentry: 99\nkind: approval\nrecord: plan-ledger\nplan: p1\napproved: meaning\ndate: 2026-12-17\nauthority: yes, approved\n\n## Approved\nartifact: ${changeFile('p1')}\nintent: ${hashes.intent}\nplan.meaning: ${hashes.plan.meaning}\nplan.exceptions: ${hashes.plan.exceptions}\nplan.tasks: ${hashes.plan.tasks}\n\n## Shown to the owner\n- Exception: task 1 on medium.planner (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning\n`);
  execFileSync('git', ['-C', wt, 'add', '-f', planLedger('p1')]);
  execFileSync('git', ['-C', wt, 'commit', '-m', 'approve task 1 opus']);

  assert.ok(hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', autoStart}).id);
}));
