// The end of a change closes its workers (task 7 of session-orchestration): accepting or withdrawing a change closes the session of every hand-over that is
// not a planner's and removes its timed wake-ups, whichever checkout holds the record; a close that fails is reported and stops nothing. A fake `paseo` in the
// OS temp folder; the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, rmSync, mkdtempSync, chmodSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {start} from '../../govkit/bin/lib/action.mjs';
import {endHands} from '../../govkit/bin/lib/hand.mjs';
import {route, checked, openChange, seed, approveIntent, git, intentDir, itemBody, writeItem, KIT, NOLAUNCH, built} from '../govkit/fixtures.mjs';
import {toCompletion, readyCompletion, wtOf, OWNER, seededIntent} from '../govkit/flow.mjs';
import {fake, inRepo, ctx, begin, P, HPLAN, cleanup, fill, question, handJson, writeResult} from '../govkit/hand-shared.mjs';

after(cleanup);

// A hand-over record of plan p1 in a checkout, as `govkit hand` leaves it.
function record(top, id, over = {}) {
  const dir = join(top, '.govkit', 'hand', id); mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'hand.json'), JSON.stringify({id, unit: 'research', action: 'planning', target: 'plan p1', plan: 'p1', state: 'running', started: new Date().toISOString(), ...over}));
  return join(dir, 'hand.json');
}
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const ANSWERS = {inspect: {out: {Status: 'archived'}}, stop: {out: {}}, archive: {out: {}}, 'schedule delete': {out: {}}};
const archived = calls => calls().filter(c => c[0] === 'archive').map(c => c[1]);
const deleted = calls => calls().filter(c => c[0] === 'schedule' && c[1] === 'delete').map(c => c[2]).sort();
// The hand-overs of the tests: two workers (one in the worktree, one in the primary checkout, before the change was opened), a planner's, and another plan's.
function records(repo, wt, plannerRef = 'pl1') {
  return {
    research: record(repo, 'research-20261208010101', {ref: 'wr1', wakeups: {ids: ['hb1', 'hb2'], first: new Date().toISOString()}}),
    tasks: record(wt, 'tasks-20261208020202', {unit: 'tasks', action: 'execute', ref: 'wt1', state: 'returned', wakeups: {ids: ['hb3']}}),
    planning: record(wt, 'planning-20261208030303', {unit: 'planning', ref: plannerRef, wakeups: {ids: ['hb9']}}),
    other: record(wt, 'tasks-20261208040404', {plan: 'other', target: 'plan other', ref: 'ot1', wakeups: {ids: ['hb8']}}),
  };
}

// The project seeded and p0 approved, then the change opened for p1; built once and copied when its arguments are plain data.
function buildOpened(repo, o = {name: 'p1', items: 'alpha'}) {
  begin(repo);
  return openChange(ctx(repo), o).worktree;
}
const opened = (repo, o = {name: 'p1', items: 'alpha'}) => built(repo, buildOpened, o);

// The plan carried to where completion is next with its completion draft filled, as a cached stage snapshot copied per case.
function buildReadyForCompletion(repo) { seededIntent(repo); const wt = toCompletion(repo); readyCompletion(wt, 'p1'); return wt; }
const readyForCompletion = repo => built(repo, buildReadyForCompletion);

test('end: every worker session of the change is closed and its wake-ups removed, from both checkouts; a planner\'s session and another plan\'s are left', () => inRepo(repo => {
  const wt = opened(repo), f = records(repo, wt), {l, calls} = fake(ANSWERS);
  const r = endHands({...ctx(wt), launcher: l}, {name: 'p1'});
  assert.deepEqual(archived(calls), []);
  assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
  assert.deepEqual(r.failed, []);
  assert.equal(read(f.research).closed, true); assert.equal(read(f.research).state, 'failed'); assert.match(read(f.research).why, /the change ended/);
  assert.equal(read(f.tasks).state, 'returned'); assert.equal(read(f.tasks).closed, true);
  assert.equal(read(f.planning).closed, undefined); assert.equal(read(f.other).closed, undefined);
  // Run again, nothing is closed twice.
  const again = fake(ANSWERS); endHands({...ctx(wt), launcher: again.l}, {name: 'p1'});
  assert.equal(archived(again.calls).length, 0); assert.equal(deleted(again.calls).length, 0);
}));

test('end: with no launcher nothing throws, and what could not be done is said', () => inRepo(repo => {
  const wt = opened(repo); records(repo, wt);
  const r = endHands({...ctx(wt), launcher: null}, {name: 'p1'});
  assert.deepEqual(r.ended, []); assert.ok(r.failed.length >= 2 && r.failed.every(x => /no launcher/.test(x)));
}));

test('end: a withdrawal that keeps the branch closes the workers and removes the wake-ups, beside the workspaces; a close that fails is said and stops nothing', () => inRepo(repo => {
  const wt = opened(repo, {name: 'p1', items: 'alpha', plan: HPLAN()});
  const {l, calls} = fake({...ANSWERS, 'archive wr1': {err: 'busy', code: 1}});
  checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'the meaning, yes'});
  const f = records(repo, wt);
  start(ctx(wt), {action: 'planning', ...P});
  const out = route(ctx(wt, {launcher: l}), {action: 'planning', ...P, route: 'withdrawn', owner: 'drop this plan'}).output;
  assert.match(out, /^kept: change\/p1 and its worktree/m);
  assert.deepEqual(archived(calls), []);
  assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
  assert.ok(existsSync(wt));
}));

test('end: a withdrawal that removes the change closes the workers before the worktree goes', () => {
  inRepo(repo => {
    const wt = opened(repo), {l, calls} = fake(ANSWERS); records(repo, wt);
    start(ctx(wt), {action: 'planning', ...P});
    const out = route(ctx(wt, {launcher: l}), {action: 'planning', ...P, route: 'withdrawn', owner: 'drop this plan'}).output;
    assert.deepEqual(archived(calls), []); assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
    assert.match(out, /^stopped the worker research-20261208010101/m);
    assert.ok(existsSync(wt) && readdirSync(wt).length === 0, 'the folder is made again, empty');
    assert.match(out, /^Run later commands from the main folder: /m);
    assert.match(out, /^kept: the folder .*, empty, and the workspace p1/m);
  });
});

test('end: a withdrawal leaves the change\'s workspace on its folder and archives the one on the main checkout, with no rename', () => {
  inRepo(repo => {
    const wt = opened(repo);
    const spaces = [{workspaceId: 'wsMain', name: 'p1', cwd: repo}, {workspaceId: 'wsWt', name: 'p1', cwd: wt}];
    const {l, calls} = fake({...ANSWERS, 'project ls': {out: [{projectId: 'pr', path: repo}]}, 'workspace ls': {out: spaces}, 'workspace archive': {out: ''}});
    start(ctx(wt), {action: 'planning', ...P});
    const out = route(ctx(wt, {launcher: l, env: {PASEO_AGENT_ID: 'me1'}}), {action: 'planning', ...P, route: 'withdrawn', owner: 'drop this plan'}).output;
    assert.deepEqual(calls().filter(c => c[0] === 'workspace' && c[1] === 'archive').map(c => c[2]), ['wsMain']);
    assert.ok(!calls().some(c => c[0] === 'agent' && c[1] === 'update'), 'a withdrawal does not rename the session');
    assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
    assert.match(out, /^Run later commands from the main folder: /m);
  });
});

test('end: an acceptance closes the workers and removes the wake-ups before the worktree goes', () => {
  inRepo(repo => {
    const wt = readyForCompletion(repo), {l, calls} = fake(ANSWERS);
    records(repo, wt);
    const c = ctx(wt, {launcher: l});
    route(c, {action: 'completion', ...P, route: 'accepted', check: true});
    const out = route(c, {action: 'completion', ...P, route: 'accepted', owner: OWNER}).output;
    assert.deepEqual(archived(calls).filter(x => x !== 'w1'), []);
    assert.deepEqual(deleted(calls), ['hb1', 'hb2', 'hb3']);
    assert.match(out, /^removed: .*wake-up hb3 of tasks-20261208020202/m);
    assert.ok(existsSync(wt) && readdirSync(wt).length === 0, 'the folder is made again, empty');
    assert.ok(!existsSync(join(wt, '.git')));
  });
});

test('end: an acceptance leaves every workspace on the change\'s folder, closes no planner, renames the calling session done · <change>, and explains how to take another request', () => {
  inRepo(repo => {
    const wt = readyForCompletion(repo);
    const spaces = [{workspaceId: 'wsMain', name: 'p1', cwd: repo}, {workspaceId: 'wsWt', name: 'p1', cwd: wt}];
    const {l, calls} = fake({...ANSWERS, 'project ls': {out: [{projectId: 'pr', path: repo}]}, 'workspace ls': {out: spaces}, 'workspace archive': {out: ''}, 'agent update': {out: {}}});
    records(repo, wt, 'me1');
    const c = ctx(wt, {launcher: l, env: {PASEO_AGENT_ID: 'me1'}});
    route(c, {action: 'completion', ...P, route: 'accepted', check: true});
    const out = route(c, {action: 'completion', ...P, route: 'accepted', owner: OWNER}).output;
    assert.deepEqual(calls().filter(c => c[0] === 'workspace' && c[1] === 'archive').map(c => c[2]), ['wsMain']);
    assert.ok(!archived(calls).includes('me1'), 'the planner, which is the calling session, is not closed');
    assert.deepEqual(calls().filter(c => c[0] === 'agent' && c[1] === 'update').at(-1), ['agent', 'update', 'me1', '--name', 'done · p1']);
    assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
    const lines = out.trimEnd().split('\n');
    assert.ok(lines.some(line => line.includes(join(repo, 'bin/govkit')) && /\bstart planning\b.*--request/.test(line)));
    assert.ok(lines.at(-1).includes(repo), 'the main checkout is still given');
    assert.match(out, /^session: renamed to done · p1$/m);
  });
});

test('end: an acceptance from a main session that is not the change\'s planner leaves its name alone', () => {
  inRepo(repo => {
    const wt = readyForCompletion(repo), {l, calls} = fake({...ANSWERS, 'agent update': {out: {}}});
    records(repo, wt, 'pl1');
    const c = ctx(wt, {cwd: repo, launcher: l, env: {PASEO_AGENT_ID: 'main1'}});
    route(c, {action: 'completion', ...P, route: 'accepted', check: true});
    const prev = process.cwd(); process.chdir(repo);
    let out; try { out = route(c, {action: 'completion', ...P, route: 'accepted', owner: OWNER}).output; } finally { process.chdir(prev); }
    assert.ok(!calls().some(x => x[0] === 'agent' && x[1] === 'update' && /^done · /.test(x.at(-1))), 'not renamed done · p1');
    assert.doesNotMatch(out, /^session: /m);
    assert.doesNotMatch(out, /\bstart planning\b.*--request/);
  });
});

const worktreePaths = repo => git(repo, 'worktree', 'list', '--porcelain', '-z').split('\0')
  .filter(s => s.startsWith('worktree ')).map(s => s.slice('worktree '.length));

// Use real Git for the completion receipt, retired cwd and CLI routing, but no live host or background processes.
function withIntakeFixture(fn) {
  let root, fakeDir;
  try {
    inRepo(repo => {
      root = repo;
      const host = fake(ANSWERS);
      fakeDir = dirname(host.l.cli);
      const cli = (cwd, agent, ...args) => spawnSync(process.execPath, [KIT, ...args], {
        cwd, encoding: 'utf8', timeout: 10_000,
        env: {...NOLAUNCH, GOVKIT_LAUNCHER: 'paseo', GOVKIT_PASEO_CLI: host.l.cli, PASEO_HOME: fakeDir,
          PASEO_AGENT_ID: agent, GOVKIT_SESSION: agent},
      });
      try { fn(repo, host, cli); }
      finally {
        try {
          for (const wt of worktreePaths(repo).slice(1)) git(repo, 'worktree', 'remove', '--force', wt);
          assert.deepEqual(worktreePaths(repo), [repo], 'all linked worktree registrations removed');
        } finally { rmSync(fakeDir, {recursive: true, force: true}); }
      }
    });
  } finally {
    assert.ok(!root || !existsSync(root), 'scratch repository and its retained folders removed');
    assert.ok(!fakeDir || !existsSync(fakeDir), 'fake launcher and call logs removed');
  }
}

const flag = (args, key) => args[args.indexOf(key) + 1];

function runAs(cli, cwd, agent, ...args) {
  const r = cli(cwd, agent, ...args);
  assert.equal(r.status, 0, `${args.join(' ')}: ${r.error ?? r.stderr}\n${r.stdout}`);
  return r.stdout;
}

function preparePlannerLaunch(repo, host, agent) {
  const wt = wtOf(repo, 'p1');
  host.set({...ANSWERS, run: {out: {id: agent, cwd: wt}}, 'agent detach': {out: {}},
    [`inspect ${agent}`]: {out: {Status: 'idle', cwd: wt, Name: 'planning · p1'}}});
}

function handWanted(repo, host, cli, agent) {
  const intake = (...args) => runAs(cli, repo, 'intake', ...args);
  preparePlannerLaunch(repo, host, agent);
  intake('start', 'planning', 'p1');
  intake('level', 'p1', 'risk', 'middle', 'openness', 'low', 'reach', 'low', '--why', 'fixture risk', '--why', 'fixture openness', '--why', 'fixture reach');
  assert.match(intake('hand', 'p1', '--unit', 'planning', '--items', 'alpha'), /its planner owns it from here/);
  const wt = wtOf(repo, 'p1'), {planner} = read(join(intentDir(wt), '.start.json'));
  assert.equal(planner.ref, agent);
  assert.equal(handJson(wt, planner.hand).state, 'handed-on');
  assert.equal(flag(host.calls().findLast(c => c[0] === 'run'), '--cwd'), wt);
  return wt;
}

test('delivery ownership correction: a launched planner keeps its own change but cannot take unrelated intake from primary', () => withIntakeFixture((repo, host, cli) => {
  begin(repo);
  const planner = 'launched-planner', wt = handWanted(repo, host, cli, planner);
  for (const cwd of [wt, repo]) runAs(cli, cwd, planner, 'start', 'planning', 'p1');
  for (const cwd of [wt, repo]) {
    const r = cli(cwd, planner, 'start', 'planning', 'unrelated', '--request', 'Unrelated work');
    assert.equal(r.status, 1, `unrelated intake from ${cwd}: ${r.error ?? r.stderr}\n${r.stdout}`);
    assert.match(r.stderr, /^active-change /);
    assert.ok(!existsSync(intentDir(repo, 'unrelated')));
  }
}));

test('delivery ownership correction: a recorded withdrawal frees its retained folder but not a reused place', () => withIntakeFixture((repo, host, cli) => {
  const planner = 'withdrawn-planner', wt = opened(repo, {name: 'p1', items: 'alpha', plan: HPLAN()});
  checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'the meaning, yes'});
  preparePlannerLaunch(repo, host, planner);
  runAs(cli, wt, 's1', 'start', 'planning', 'p1');
  assert.match(runAs(cli, wt, 's1', 'hand', 'p1', '--unit', 'planning', '--brief', join(wt, 'README.md')), /the new session owns this change/);
  runAs(cli, wt, planner, 'start', 'planning', 'p1');
  assert.match(runAs(cli, wt, planner, 'route', 'planning', 'p1', 'withdrawn', '--owner', 'drop this plan'), /^kept: change\/p1 and its worktree/m);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /^Govkit-Route: withdrawn$/m);
  const receipt = git(repo, 'rev-parse', 'records').trim();
  assert.match(git(repo, 'show', '-s', '--format=%B', receipt), /^Govkit-Route: withdrawn$/m);
  const retired = cli(wt, planner, 'start', 'planning', 'next-topic', '--request', 'A new topic');

  // The same name and folder can be reused, but the old withdrawal is still on records.
  git(repo, 'worktree', 'remove', '--force', wt);
  git(repo, 'branch', '-D', 'change/p1');
  const replacement = 'replacement-planner';
  assert.equal(handWanted(repo, host, cli, replacement), wt);
  assert.equal(git(repo, 'rev-parse', 'records').trim(), receipt);
  runAs(cli, wt, replacement, 'start', 'planning', 'p1');
  const reused = cli(wt, replacement, 'start', 'planning', 'unrelated', '--request', 'Unrelated work');
  assert.equal(reused.status, 1, reused.error ?? reused.stdout);
  assert.match(reused.stderr, /^active-change /);
  assert.ok(!existsSync(intentDir(repo, 'unrelated')));

  assert.equal(retired.status, 0, retired.error ?? retired.stderr);
  assert.ok(existsSync(join(intentDir(repo, 'next-topic'), '.start.json')), 'new intake drafts belong in primary');
}));

const draftSnapshot = top => readdirSync(join(top, '.govkit', 'drafts'), {recursive: true, withFileTypes: true})
  .map(e => [join(e.parentPath, e.name), e.isFile() ? readFileSync(join(e.parentPath, e.name), 'utf8') : null])
  .sort(([a], [b]) => a.localeCompare(b));

test('completed session intake: accept, research in the primary checkout and hand off to one fresh planner', () => withIntakeFixture((repo, host, cli) => {
  const retired = readyForCompletion(repo), wt = wtOf(repo, 'next-topic'), dir = intentDir(repo, 'next-topic');
  const caller = 'old-planner', planner = 'new-planner', research = 'research-worker';
  const hostAnswers = {...ANSWERS,
    'project ls': {out: [{projectId: 'project', path: repo}]},
    'workspace ls': {out: [{workspaceId: 'wsOld', name: 'p1', cwd: retired}, {workspaceId: 'wsMain', name: 'govkit · primary', cwd: repo}]},
    'workspace create': {out: {id: 'wsNext'}}, 'agent update': {out: {}}, 'agent detach': {out: {}},
    [`inspect ${planner}`]: {out: {Status: 'idle', cwd: wt}},
  };
  const answer = (title, id, cwd) => host.set({...hostAnswers,
    [`inspect ${caller}`]: {out: {Status: 'idle', Name: title}},
    [`inspect ${research}`]: {out: {Status: 'idle'}}, run: {out: {id, cwd}},
  });
  answer('planning · p1', research, repo);
  records(repo, retired, caller);
  const fromOld = (...args) => {
    const r = cli(retired, caller, ...args);
    assert.equal(r.status, 0, `${args.join(' ')}: ${r.error ?? r.stderr}\n${r.stdout}`);
    return r.stdout;
  };
  fromOld('route', 'completion', 'p1', 'accepted', '--check');
  fromOld('route', 'completion', 'p1', 'accepted', '--owner', OWNER);
  const renames = () => host.calls().filter(c => c[0] === 'agent' && c[1] === 'update');
  assert.deepEqual(renames(), [['agent', 'update', caller, '--name', 'done · p1']]);
  assert.deepEqual(readdirSync(retired), []);
  assert.deepEqual(worktreePaths(repo), [repo]);

  answer('done · p1', research, repo);
  fromOld('start', 'planning', 'next-topic', '--request', 'Keep tags on notes');
  assert.deepEqual(renames().at(-1), ['agent', 'update', caller, '--name', 'main · next-topic']);
  assert.ok(existsSync(join(dir, '.start.json')), 'Phase 1 drafts are in the primary checkout');
  fromOld('record', 'new', 'next-topic', 'question');
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Check where tags are kept'));
  const started = fromOld('hand', 'next-topic', '--unit', 'research', '--questions', '1');
  const id = started.match(/^handed: (\S+)$/m)?.[1];
  assert.ok(id, started);
  const launches = () => host.calls().filter(c => c[0] === 'run');
  assert.equal(launches().length, 1);
  assert.equal(flag(launches()[0], '--workspace'), 'wsMain');
  assert.equal(flag(launches()[0], '--cwd'), repo);
  assert.ok(!existsSync(wt) && !host.calls().some(c => c[0] === 'workspace' && c[1] === 'create'));
  const pending = handJson(repo, id);
  assert.equal(pending.session, caller);
  assert.deepEqual(pending.wakeups?.ids, ['hb1']);

  answer('main · next-topic', planner, wt);
  writeResult(repo, id, {outcome: 'answered', summary: 'Tags belong with notes'});
  const received = fromOld('next', 'next-topic');
  assert.match(received, new RegExp(`^${id}: returned$`, 'm'));
  assert.match(received, /^receipt: complete$/m);
  const returned = handJson(repo, id);
  assert.equal(returned.taken, true);
  assert.equal(returned.closed, true);
  assert.equal(returned.wakeups, undefined);
  assert.ok(deleted(host.calls).includes('hb1'));
  assert.match(readFileSync(join(dir, 'research.report.md'), 'utf8'), /Tags belong with notes/);

  fromOld('draft', 'next-topic', 'item', 'beta');
  writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes have tags'}));
  fromOld('level', 'next-topic', 'risk', 'middle', 'openness', 'low', 'reach', 'low', '--why', 'fixture risk', '--why', 'fixture openness', '--why', 'fixture reach');
  fill(join(dir, 'governance-ledger.approval.md'));
  const approve = ['route', 'planning', 'next-topic', 'intent approved and planning', '--start', 'beta'];
  fromOld(...approve, '--check');
  fromOld(...approve, '--owner', 'Yes, plan the tags now');
  assert.equal(launches().length, 2, 'one research worker and one fresh planner');
  assert.equal(flag(launches()[1], '--title'), 'planning · next-topic');
  assert.equal(flag(launches()[1], '--workspace'), 'wsNext');
  assert.equal(flag(launches()[1], '--cwd'), wt);
  assert.deepEqual(worktreePaths(repo), [repo, wt]);
  assert.equal(git(wt, 'rev-parse', 'HEAD'), git(repo, 'rev-parse', 'main'), 'no Phase 2 commits yet');
  assert.ok(!existsSync(dir));
  const phaseTwo = read(join(intentDir(wt, 'next-topic'), '.start.json'));
  assert.deepEqual(phaseTwo.items, ['beta']);
  assert.equal(phaseTwo.planner.ref, planner);
  assert.equal(phaseTwo.planner.handedBy, caller);
  assert.equal(handJson(wt, phaseTwo.planner.hand).state, 'handed-on');

  const blocked = cli(retired, caller, 'draft', 'next-topic', 'plan', '--items', 'beta');
  assert.equal(blocked.status, 1, blocked.stderr);
  assert.match(blocked.stderr, /^planner-holds /, 'the intake conversation cannot write for the fresh planner');
  const snapshot = () => ({refs: git(repo, 'show-ref'), worktrees: worktreePaths(repo), drafts: [draftSnapshot(repo), draftSnapshot(wt)], calls: host.calls()});
  const before = snapshot();
  for (const args of [['start', 'planning', 'unrelated'], ['hand', 'unrelated', '--unit', 'planning', '--items', 'beta'],
    ['route', 'planning', 'unrelated', 'intent approved', '--owner', 'yes'], ['name', 'unrelated']]) {
    const r = cli(wt, planner, ...args);
    assert.equal(r.status, 1, r.stderr);
    assert.match(r.stderr, /^active-change /, args.join(' '));
  }
  assert.deepEqual(snapshot(), before, 'active refusal leaves refs, drafts, launch and timer logs untouched');
  assert.deepEqual(readdirSync(retired), []);
}));

test('completed session intake: the fixture cleans up even when a step throws', () => {
  const injected = new Error('fixture step failed');
  assert.throws(() => withIntakeFixture((repo, host) => {
    const wt = wtOf(repo, 'injected');
    git(repo, 'worktree', 'add', '-q', '-b', 'change/injected', wt);
    assert.deepEqual(worktreePaths(repo), [repo, wt]);
    assert.equal(spawnSync(host.l.cli, ['inspect', 'fixture']).status, 0);
    assert.equal(host.calls().length, 1);
    throw injected;
  }), e => e === injected);
});

test('hand end respects terminal confirmation and preserves unresolved state when a worker cannot be confirmed stopped', () => {
  inRepo(repo => {
    const id = 'tasks-20261217000003';
    const handDir = join(repo, '.govkit', 'hand', id);
    mkdirSync(handDir, {recursive: true});
    writeFileSync(join(handDir, 'hand.json'), JSON.stringify({
      id, plan: 'demo', target: 'demo', action: 'execute', unit: 'tasks', numbers: [1],
      state: 'running', ref: 'sess-unconfirmed',
    }));

    const cliDir = mkdtempSync(join(tmpdir(), 'hand-end-cli-'));
    const openCli = join(cliDir, 'open-cli.mjs');
    const closedCli = join(cliDir, 'closed-cli.mjs');
    writeFileSync(openCli, '#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "running"}));\n');
    writeFileSync(closedCli, '#!/usr/bin/env node\nconsole.log(JSON.stringify({Status: "closed", Archived: true}));\n');
    chmodSync(openCli, 0o755);
    chmodSync(closedCli, 0o755);
    try {
      const unconfirmedLauncher = {kind: 'paseo', cli: openCli, operations: {wakeup: true, close: true}};
      const resUnconfirmed = endHands({repo, launcher: unconfirmedLauncher, env: {}}, {name: 'demo'});
      assert.equal(resUnconfirmed.failed.length, 1);
      assert.match(resUnconfirmed.failed[0], new RegExp(`${id}.*sess-unconfirmed.*unresolved`));
      const hUnconfirmed = JSON.parse(readFileSync(join(handDir, 'hand.json'), 'utf8'));
      assert.equal(hUnconfirmed.state, 'running');
      assert.equal(hUnconfirmed.closed, false);
      assert.equal(hUnconfirmed.unresolved, true);

      const confirmedLauncher = {kind: 'paseo', cli: closedCli, operations: {wakeup: true, close: true}};
      const resConfirmed = endHands({repo, launcher: confirmedLauncher, env: {}}, {name: 'demo'});
      assert.deepEqual(resConfirmed.failed, []);
      const hConfirmed = JSON.parse(readFileSync(join(handDir, 'hand.json'), 'utf8'));
      assert.equal(hConfirmed.state, 'failed');
      assert.equal(hConfirmed.why, 'the change ended');
      assert.equal(hConfirmed.closed, true);
    } finally {
      rmSync(cliDir, {recursive: true, force: true});
    }
  });
});

test('terminal cleanup does not archive shared primary workspace on acceptance or withdrawal', () => {
  inRepo(repo => {
    const wt = readyForCompletion(repo);
    const spaces = [
      {workspaceId: 'wsShared', name: 'govkit · primary', cwd: repo},
      {workspaceId: 'wsPrimary', name: 'primary', cwd: repo},
      {workspaceId: 'wsMainPlan', name: 'p1', cwd: repo},
      {workspaceId: 'wsWt', name: 'p1', cwd: wt},
    ];
    const {l, calls} = fake({...ANSWERS, 'project ls': {out: [{projectId: 'pr', path: repo}]}, 'workspace ls': {out: spaces}, 'workspace archive': {out: ''}, 'agent update': {out: {}}});
    records(repo, wt, 'me1');
    const c = ctx(wt, {launcher: l, env: {PASEO_AGENT_ID: 'me1'}});
    route(c, {action: 'completion', ...P, route: 'accepted', check: true});
    route(c, {action: 'completion', ...P, route: 'accepted', owner: OWNER});
    const archivedIds = calls().filter(x => x[0] === 'workspace' && x[1] === 'archive').map(x => x[2]);
    assert.deepEqual(archivedIds, ['wsMainPlan']);
    assert.ok(!archivedIds.includes('wsShared') && !archivedIds.includes('wsPrimary'), 'shared primary workspaces are never archived');
  });
  inRepo(repo => {
    const wt = opened(repo);
    const spaces = [
      {workspaceId: 'wsShared', name: 'govkit · primary', cwd: repo},
      {workspaceId: 'wsMainPlan', name: 'p1', cwd: repo},
      {workspaceId: 'wsWt', name: 'p1', cwd: wt},
    ];
    const {l, calls} = fake({...ANSWERS, 'project ls': {out: [{projectId: 'pr', path: repo}]}, 'workspace ls': {out: spaces}, 'workspace archive': {out: ''}});
    start(ctx(wt), {action: 'planning', ...P});
    route(ctx(wt, {launcher: l, env: {PASEO_AGENT_ID: 'me1'}}), {action: 'planning', ...P, route: 'withdrawn', owner: 'drop this plan'});
    const archivedIds = calls().filter(x => x[0] === 'workspace' && x[1] === 'archive').map(x => x[2]);
    assert.deepEqual(archivedIds, ['wsMainPlan']);
    assert.ok(!archivedIds.includes('wsShared'), 'shared primary workspace is never archived on withdrawal');
  });
});
