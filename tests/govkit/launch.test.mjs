// The launcher (bin/lib/launch.mjs) against an in-memory fake `paseo` (tests/govkit/fake-paseo.mjs). No process is started.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, symlinkSync, writeFileSync, chmodSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {nameCommand, renameLine} from '../../govkit/bin/lib/milestones.mjs';
import {TEST_HOST_CONFIG} from './fixtures.mjs';
import {resolveRole, launcherFor, ensureWorkspace, archiveWorkspaces, hasModel, startWorker, renameSession, workerState, lastWords, ownSession, sessionOpen, closeSession, stopSession, setWakeup, removeWakeup, wakeTimes, cronAt, cronOfHour, sameFolder, usageOf} from '../../govkit/bin/lib/launch.mjs';
import {pushOffText, pushOffEnv} from '../../govkit/bin/lib/launch-core.mjs';
import {sessionNow} from '../../govkit/bin/lib/session.mjs';
import {reopenSession} from '../../govkit/bin/lib/turns.mjs';
import {fakePaseo} from './fake-paseo.mjs';

const kitRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');

test('Phase 1 research placement binds the start to the primary workspace', () => {
  const primary = '/r', cwd = '/r/.govkit/worktrees/retired';
  const fake = fakePaseo({
    'workspace ls': {out: [{name: 'retired', cwd, id: 'old'}, {name: 'govkit · primary', cwd: primary, id: 'primary'}]},
    run: {out: {agentId: 'plain', cwd: primary}}, 'agent detach': {out: {}},
  });
  const opts = {cwd: primary, primaryResearch: true, title: 'research 1 · next', provider: 'pi', model: 'a/m', thinking: 'low', prompt: 'p', env: {}};
  assert.equal(Object.hasOwn(startWorker(fake.l, opts), 'notice'), false);
  const run = fake.calls().find(c => c[0] === 'run');
  assert.deepEqual(run.slice(run.indexOf('--workspace'), run.indexOf('--workspace') + 4), ['--workspace', 'primary', '--cwd', primary]);
});

test('Phase 1 research placement refuses inheritance, archives wrong placement and does not retry unverifiable starts', () => {
  const opts = {cwd: '/r', primaryResearch: true, title: 'research 1 · next', provider: 'pi', model: 'a/m', thinking: 'low', prompt: 'p', env: {}};
  const runCase = (answers, check) => {
    const fake = fakePaseo(answers);
    assert.throws(() => startWorker(fake.l, opts), check);
    return fake.calls();
  };
  const other = {'workspace ls': {out: [{name: 'govkit · primary', cwd: '/elsewhere', id: 'other'}]}};
  assert.ok(!runCase(other, /no verified primary workspace/).some(c => c[0] === 'run'));
  const primary = {'workspace ls': {out: [{name: 'govkit · primary', cwd: '/r', id: 'primary'}]}};
  const wrong = runCase({...primary, run: {out: {agentId: 'wrong', cwd: '/retired'}}, archive: {out: {}}}, /stopped and archived/);
  assert.ok(wrong.some(c => c[0] === 'archive' && c[1] === 'wrong'));
  const unknown = runCase({...primary, run: {out: {agentId: 'unknown'}}, inspect: {out: {}}}, e => e.uncertain === true);
  assert.equal(unknown.filter(c => c[0] === 'run').length, 1);
  assert.ok(!unknown.some(c => c[0] === 'archive'));
});

test('name names the calling session main · <keyword>; a host that cannot name sessions says so and names nothing', () => {
  const fake = fakePaseo({inspect: {out: {Name: 'old'}}, 'agent update': {out: {}}});
  const say = (launcher, env) => nameCommand({launcher, env}, {keyword: 'review'}).output;
  assert.equal(say({kind: 'cli'}, {PASEO_AGENT_ID: 'ag1'}), 'this host cannot name sessions; would name it main · review\n');
  assert.equal(say(fake.l, {}), 'not run inside a session; would name it main · review\n');
  assert.deepEqual(fake.calls(), [], 'nothing is named');
  assert.equal(say(fake.l, {PASEO_AGENT_ID: 'ag1'}), 'session: renamed to main · review\n');
});

test('Phase 1 research placement leaves role titles alone except for the validated retired caller’s new topic', () => {
  const intake = {allowed: true, mode: 'retired', retiredChange: 'old'};
  const run = (title, f) => {
    const fake = fakePaseo({inspect: {out: {Name: title}}, 'agent update': {out: {}}});
    f({launcher: fake.l, env: {PASEO_AGENT_ID: 'caller'}, intake});
    return fake.calls().filter(c => c[0] === 'agent').map(c => c.at(-1));
  };
  assert.deepEqual(run('done · old', ctx => renameLine(ctx, {name: 'next'}, {phaseOne: true})), ['main · next']);
  assert.deepEqual(run('done · old', ctx => nameCommand(ctx, {keyword: 'topic'})), ['main · topic']);
  assert.deepEqual(run('done · old', ctx => renameLine(ctx, {name: 'old'}, {phaseOne: true})), []);
  assert.deepEqual(run('done · old', ctx => renameLine(ctx, {name: 'next'})), []);
  for (const title of ['done · another', 'planning · old', 'research 2 · old', 'execution · tasks 2 · old']) {
    assert.deepEqual(run(title, ctx => renameLine(ctx, {name: 'next'}, {phaseOne: true})), []);
  }
});

test('launcherFor picks the form from the environment', t => {
  const dir = mkdtempSync(join(tmpdir(), 'launcher-for-'));
  t.after(() => rmSync(dir, {recursive: true, force: true}));
  const cli = join(dir, 'paseo');
  writeFileSync(cli, ''); chmodSync(cli, 0o755);
  assert.deepEqual(launcherFor({GOVKIT_PASEO_CLI: '/x/paseo', PATH: ''}), {kind: 'paseo', cli: '/x/paseo'});
  assert.deepEqual(launcherFor({PATH: dir}), {kind: 'paseo', cli});
  assert.deepEqual(launcherFor({PATH: '/nonexistent'}), {kind: 'cli', cli: 'pi'});
  assert.deepEqual(launcherFor({PATH: '/nonexistent', GOVKIT_PI_CLI: '/y/pi'}), {kind: 'cli', cli: '/y/pi'});
  assert.deepEqual(launcherFor({GOVKIT_PASEO_CLI: '/x/paseo', GOVKIT_LAUNCHER: 'cli', PATH: dir}), {kind: 'cli', cli: 'pi'});
});

const PROJECTS = [{projectId: 'p1', name: 'repo', kind: 'git', path: '/r'}];
const SPACES = [
  {workspaceId: 'w1', project: 'p1', name: 'change a', isolation: 'local', cwd: '/r/wt'},
  {workspaceId: 'w2', project: 'p1', name: 'change b', isolation: 'local', cwd: '/r/wt'},
];

test('ensureWorkspace finds an existing workspace by folder and title', () => {
  const {l, calls} = fakePaseo({'project ls': {out: PROJECTS}, 'workspace ls': {out: SPACES}});
  assert.deepEqual(ensureWorkspace(l, {repo: '/r', path: '/r/wt', title: 'change a'}), {id: 'w1', made: false});
  assert.deepEqual(ensureWorkspace(l, {repo: '/r', path: '/r/wt', title: 'change b'}), {id: 'w2', made: false});
  assert.ok(!calls().some(c => c[1] === 'create'));
});

test('ensureWorkspace creates the project and the workspace when missing', () => {
  const {l, calls} = fakePaseo({'project ls': {out: []}, 'project create': {out: {projectId: 'p9'}}, 'workspace ls': {out: SPACES}, 'workspace create': {out: {id: 'w9'}}});
  assert.deepEqual(ensureWorkspace(l, {repo: '/new', path: '/r/wt', title: 'change c'}), {id: 'w9', made: true});
  const c = calls();
  assert.deepEqual(c.find(a => a[0] === 'project' && a[1] === 'create'), ['project', 'create', '/new', '--json']);
  assert.deepEqual(c.find(a => a[0] === 'workspace' && a[1] === 'create'), ['workspace', 'create', '--isolation', 'local', '--path', '/r/wt', '--project', 'p9', '--title', 'change c', '--json']);
});

test('archiveWorkspaces archives each workspace of the title on the given folders, and keeps a failure with its reason', () => {
  const spaces = [{workspaceId: 'w1', name: 'p', cwd: '/r'}, {workspaceId: 'w2', name: 'p', cwd: '/r/wt'}, {workspaceId: 'w3', name: 'q', cwd: '/r'}, {workspaceId: 'w4', name: 'p', cwd: '/x'}];
  const {l, calls} = fakePaseo({'project ls': {out: PROJECTS}, 'workspace ls': {out: spaces}, 'workspace archive': {out: ''}, 'workspace archive w2': {err: 'busy', code: 1}});
  assert.deepEqual(archiveWorkspaces(l, {repo: '/r', paths: ['/r', '/r/wt'], title: 'p'}), {archived: ['w1'], kept: [{id: 'w2', why: 'busy'}]});
  assert.deepEqual(calls().filter(c => c[1] === 'archive').map(c => c[2]), ['w1', 'w2']);
  assert.deepEqual(archiveWorkspaces({kind: 'cli', cli: 'pi'}, {repo: '/r', paths: ['/r'], title: 'p'}), {archived: [], kept: []});
});

test('archiveWorkspaces leaves out every workspace on the change\'s folder, so the planner there can still answer', () => {
  const spaces = [{workspaceId: 'w1', name: 'p', cwd: '/r'}, {workspaceId: 'w2', name: 'p', cwd: '/r/wt'}, {workspaceId: 'w5', name: 'p', cwd: '/r/wt'}];
  const {l, calls} = fakePaseo({'project ls': {out: PROJECTS}, 'workspace ls': {out: spaces}, 'workspace archive': {out: ''}});
  assert.deepEqual(archiveWorkspaces(l, {repo: '/r', paths: ['/r', '/r/wt'], title: 'p', leave: ['/r/wt']}), {archived: ['w1'], kept: []});
  assert.deepEqual(calls().filter(c => c[1] === 'archive').map(c => c[2]), ['w1']);
});

test('ensureWorkspace gives {id: null} when a command fails, and without Paseo', () => {
  const {l} = fakePaseo({'project ls': {err: 'daemon down\nmore', code: 1}});
  assert.deepEqual(ensureWorkspace(l, {repo: '/r', path: '/r/wt', title: 'x'}), {id: null, why: 'daemon down'});
  const missing = fakePaseo({'project ls': {error: new Error('ENOENT')}});
  assert.equal(ensureWorkspace(missing.l, {repo: '/r', path: '/r', title: 'x'}).id, null);
  assert.deepEqual(ensureWorkspace({kind: 'cli', cli: 'pi'}, {repo: '/r', path: '/r', title: 'x'}), {id: null, why: 'no workspace without Paseo'});
});

test('hasModel answers true, false, or null when the host cannot say', () => {
  const {l} = fakePaseo({'provider models pi': {out: [{id: 'a/m1'}, {model: 'a/m2'}, 'a/m3']}, 'provider models bad': {err: 'boom', code: 1}});
  assert.equal(hasModel(l, {provider: 'pi', model: 'a/m1'}), true);
  assert.equal(hasModel(l, {provider: 'pi', model: 'a/m2'}), true);
  assert.equal(hasModel(l, {provider: 'pi', model: 'a/m3'}), true);
  assert.equal(hasModel(l, {provider: 'pi', model: 'a/zz'}), false);
  assert.equal(hasModel(l, {provider: 'bad', model: 'a/m1'}), null);
  assert.equal(hasModel({kind: 'cli', cli: 'pi'}, {provider: 'pi', model: 'a/m1'}), null);
});

test('startWorker passes each option to paseo run', () => {
  const {l, calls} = fakePaseo({run: {out: {agentId: 'ag1'}}});
  const opts = {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {change: 'c1', action: 'execute'}, prompt: 'do it'};
  assert.deepEqual(startWorker(l, opts), {ref: 'ag1', kind: 'paseo'});
  assert.deepEqual(calls()[0], ['run', '--no-wait', '--json', '--workspace', 'w1', '--cwd', '/r/wt', '--title', 'T', '--provider', 'pi', '--model', 'a/m', '--thinking', 'low', '--label', 'change=c1', '--label', 'action=execute', 'do it']);
  startWorker(l, {...opts, workspace: null});
  assert.ok(!calls()[1].includes('--workspace'));
  assert.ok(!calls()[1].includes('--new-workspace'));
});

test('startWorker from inside a session detaches the new one; a failed detach is returned, not thrown', () => {
  const o = {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p'};
  const a = fakePaseo({run: {out: {agentId: 'ag1'}}, 'agent detach': {out: {}}});
  assert.deepEqual(startWorker(a.l, {...o, child: true}), {ref: 'ag1', kind: 'paseo'});
  assert.deepEqual(a.calls()[1], ['agent', 'detach', 'ag1']);
  startWorker(a.l, o);
  assert.equal(a.calls().length, 3, 'no detach when not started from a session');
  const b = fakePaseo({run: {out: {agentId: 'ag2'}}, 'agent detach': {err: 'not a subagent', code: 1}});
  assert.deepEqual(startWorker(b.l, {...o, child: true}), {ref: 'ag2', kind: 'paseo', detachFailed: 'not a subagent'});
});

test('renameSession names a session once, and says why when it cannot', () => {
  const a = fakePaseo({inspect: {out: {Name: 'old'}}, 'agent update': {out: {}}});
  assert.deepEqual(renameSession(a.l, 'ag1', 'planning · c'), {ok: true});
  assert.deepEqual(a.calls()[1], ['agent', 'update', 'ag1', '--name', 'planning · c']);
  assert.deepEqual(renameSession(fakePaseo({inspect: {out: {Name: 'planning · c'}}}).l, 'ag1', 'planning · c'), {ok: true, same: true});
  assert.deepEqual(renameSession(fakePaseo({inspect: {out: {}}, 'agent update': {err: 'no', code: 1}}).l, 'ag1', 'x'), {ok: false, why: 'no'});
  assert.equal(renameSession(null, 'ag1', 'x').ok, false);
});

test('renameSession leaves a worker, planner or finished change alone when a main session would take its name', () => {
  for (const cur of ['research · c', 'planning · c', 'done · c']) {
    const f = fakePaseo({inspect: {out: {Name: cur}}, 'agent update': {out: {}}});
    const r = renameSession(f.l, 'ag1', 'main · c');
    assert.equal(r.ok && r.same, true, cur);
    assert.ok(!f.calls().some(c => c[0] === 'agent'), `${cur} is not renamed`);
  }
  const g = fakePaseo({inspect: {out: {Name: 'main · old'}}, 'agent update': {out: {}}});
  assert.deepEqual(renameSession(g.l, 'ag1', 'main · c'), {ok: true});
  assert.deepEqual(g.calls()[1], ['agent', 'update', 'ag1', '--name', 'main · c']);
});

test('startWorker reads a reported folder as a folder: another form of the same one is accepted, another folder is stopped', t => {
  const base = mkdtempSync(join(tmpdir(), 'launch-where-'));
  t.after(() => rmSync(base, {recursive: true, force: true}));
  const real = join(base, 'real'), link = join(base, 'link');
  mkdirSync(real); symlinkSync(real, link);
  const o = {workspace: 'w1', cwd: real, title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p'};
  for (const [reported, why] of [[`${real}/`, 'the same folder with a trailing slash'], [link, 'the same folder through a symlink']]) {
    const f = fakePaseo({run: {out: {agentId: 'ag1', cwd: reported}}, archive: {out: {}}});
    assert.equal(startWorker(f.l, o).ref, 'ag1', why);
    assert.ok(!f.calls().some(c => c[0] === 'archive'), `${why}: it is not stopped`);
  }
  const other = fakePaseo({run: {out: {agentId: 'ag2', cwd: base}}, archive: {out: {}}});
  assert.throws(() => startWorker(other.l, o), /started the session in .*not in/);
  assert.deepEqual(other.calls()[1].slice(0, 3), ['archive', 'ag2', '--force'], 'a folder that is not the one asked for is stopped');
});

test('a start does not hand the caller\'s own workspace, session or pi settings to the session it starts', () => {
  const env = {PASEO_HOME: '/tmp/paseo-home', PASEO_AGENT_ID: 'caller', PASEO_WORKSPACE_ID: 'caller-ws', PI_MODEL: 'a/m', PI_REASONING_LEVEL: 'high', GOVKIT_TEST_KEEP: 'kept'};
  const paseo = fakePaseo({run: {out: {agentId: 'ag1'}}});
  startWorker(paseo.l, {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p', env});
  assert.equal(paseo.calls()[0][0], 'run');
  assert.deepEqual(paseo.probe()[0], {GOVKIT_TEST_KEEP: 'kept'}, 'the plain start keeps nothing of the caller\'s workspace, session or pi settings');
});

test('startWorker reports Paseo\'s own error: its JSON message after the warnings, else its first plain line', () => {
  const o = {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'};
  const json = fakePaseo({run: {err: 'Warning: old flag\nUsing workspace w1\n{"error":{"message":"model m is not offered"}}\n', code: 1}});
  assert.throws(() => startWorker(json.l, o), /^Error: model m is not offered$/);
  const plain = fakePaseo({run: {err: 'Warning: old flag\nUsing workspace w1\nno such provider\ndetail\n', code: 3}});
  assert.throws(() => startWorker(plain.l, o), /^Error: no such provider$/);
  const only = fakePaseo({run: {err: 'Warning: old flag\n', code: 1}});
  assert.throws(() => startWorker(only.l, o), /^Error: Warning: old flag$/);
});

test('startWorker gives the Error: line of a several-line JSON message once, without doubling the host\'s prefix', () => {
  const o = {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'};
  const msg = 'Failed to create agent: refused\nWarning: old flag\nWarning: other\nError: Model "x" not found in provider pi';
  const f = fakePaseo({run: {err: JSON.stringify({error: {message: msg}}), code: 1}});
  assert.throws(() => startWorker(f.l, o), /^Error: Model "x" not found in provider pi$/);
  const g = fakePaseo({run: {err: JSON.stringify({error: {message: 'Warning: w\nplain reason\nmore'}}), code: 1}});
  assert.throws(() => startWorker(g.l, o), /^Error: plain reason$/);
  const one = fakePaseo({run: {err: JSON.stringify({error: {message: 'Error: Model "x" not found in provider pi'}}), code: 1}});
  assert.throws(() => startWorker(one.l, o), /^Error: Model "x" not found in provider pi$/);
});

test('sameFolder never takes a relative or missing path for the folder', () => {
  assert.equal(sameFolder('r/wt', '/r/wt'), false, 'a relative path is never the folder asked for');
  assert.equal(sameFolder(null, '/r/wt'), false);
});

test('startWorker marks a start that may have happened as uncertain: timeout or exit 0 without a readable id', () => {
  const o = {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'};
  for (const run of [{out: 'not json'}, {out: {nothing: 1}}, {error: Object.assign(new Error('ETIMEDOUT'), {code: 'ETIMEDOUT'})}])
    assert.throws(() => startWorker(fakePaseo({run}).l, o), e => e.uncertain === true);
  assert.throws(() => startWorker(fakePaseo({run: {err: 'refused', code: 1}}).l, o), e => e.uncertain !== true && /refused/.test(e.message));
});

test('workerState is unknown when inspect fails for another reason or gives no Status', () => {
  const {l} = fakePaseo({'inspect b1': {err: 'daemon down', code: 1}, 'inspect b2': {out: {Id: 'b2'}}});
  assert.deepEqual(workerState(l, 'b1'), {state: 'unknown', cost: null, detail: 'daemon down'});
  assert.equal(workerState(l, 'b2').state, 'unknown');
});

test('workerState reads paseo inspect', () => {
  const insp = (Status, extra = {}) => ({out: {Id: 'x', Status, Archived: false, LastUsage: {InputTokens: 1, OutputTokens: 2, CachedTokens: 0, CostUsd: 0.25}, ...extra}});
  const {l} = fakePaseo({
    'inspect a1': insp('running'), 'inspect a2': insp('idle'), 'inspect a3': insp('error'),
    'inspect a4': insp('idle', {Archived: true}), 'inspect a5': insp('thinking'), 'inspect a6': insp('closed'),
    'inspect zz': {err: 'agent not found: zz', code: 1},
  });
  assert.deepEqual(workerState(l, 'a1'), {state: 'running', cost: 0.25, detail: 'running'});
  assert.equal(workerState(l, 'a2').state, 'idle');
  assert.equal(workerState(l, 'a3').state, 'failed');
  assert.equal(workerState(l, 'a4').state, 'gone');
  assert.equal(workerState(l, 'a5').state, 'running');
  assert.equal(workerState(l, 'a6').state, 'gone');
  assert.equal(workerState(l, 'zz').state, 'gone');
});

test('lastWords reads paseo logs, and gives "" on failure', () => {
  const {l, calls} = fakePaseo({'logs a1': {out: 'last words\n'}, 'logs zz': {err: 'nope', code: 1}});
  assert.equal(lastWords(l, 'a1', {lines: 5}), 'last words\n');
  assert.deepEqual(calls()[0], ['logs', 'a1', '--filter', 'text', '--tail', '5']);
  assert.equal(lastWords(l, 'zz'), '');
});

test('profile: resolveRole maps workflows to roles from the host file, passes the ratings and a task\'s profile on, and says what picked the profile', () => {
  const env = {XDG_CONFIG_HOME: TEST_HOST_CONFIG};
  const src = join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml');
  assert.deepEqual(resolveRole(kitRoot, 'worker', {env}), {role: 'worker', provider: 'pi', providerLevel: 'host', providerSource: src, model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium', modelLevel: 'host', modelSource: src, thinkingLevel: 'host', thinkingSource: src, profile: 'strong-executor', profileWhy: 'a task runs on strong-executor by default'});
  assert.deepEqual(resolveRole(kitRoot, 'stage-1-plan-review', {env}), {role: 'plan-reviewer', provider: 'pi', providerLevel: 'host', providerSource: src, model: 'claude-bridge/claude-opus-5-5', thinking: 'medium', modelLevel: 'host', modelSource: src, thinkingLevel: 'host', thinkingSource: src, profile: 'low.reviewer', profileWhy: "no ratings yet: the kit's default slot for this role"});
  assert.deepEqual(resolveRole(kitRoot, 'stage-1-change-review', {env}), {role: 'delivery-reviewer', provider: 'pi', providerLevel: 'host', providerSource: src, model: 'claude-bridge/claude-opus-5-5', thinking: 'medium', modelLevel: 'host', modelSource: src, thinkingLevel: 'host', thinkingSource: src, profile: 'low.reviewer', profileWhy: "no ratings yet: the kit's default slot for this role"});
  assert.throws(() => resolveRole(kitRoot, 'worker'), /no host model settings/);
  assert.throws(() => resolveRole(kitRoot, 'no-such-flow', {env}), /no-such-flow/);
  const r = resolveRole(kitRoot, 'stage-1-plan-review', {env, ratings: {risk: 'low', openness: 'high', reach: 'high'}});
  assert.deepEqual([r.profile, r.model, r.thinking], ['high.reviewer', 'claude-bridge/claude-fable-5-2', 'medium']);
  const w = resolveRole(kitRoot, 'worker', {env, taskProfile: {name: 'strong-executor', reason: 'judgment'}});
  assert.deepEqual([w.profile, w.model, w.profileWhy], ['strong-executor', 'claude-bridge/claude-sonnet-5-5', "the plan's line on the task: judgment"]);
});

test('profile: the session\'s provider, model and effort come from Paseo\'s record, else pi\'s environment, else not at all', () => {
  const env = {PASEO_AGENT_ID: 'a1', PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-haiku-5-5', PI_REASONING_LEVEL: 'low'};
  const pi = fakePaseo({inspect: {out: {Model: 'claude-bridge/claude-opus-5-5', Thinking: 'high', Status: 'running'}}});
  assert.deepEqual(sessionNow(pi.l, env), {provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'high'}, 'Paseo\'s record wins and defaults absent Provider to pi');
  const agy = fakePaseo({inspect: {out: {Provider: 'antigravity', Model: 'gemini-4-neon', Thinking: 'medium', Status: 'running'}}});
  assert.deepEqual(sessionNow(agy.l, env), {provider: 'antigravity', model: 'gemini-4-neon', thinking: 'medium'}, 'Paseo\'s Provider is returned');
  assert.deepEqual(sessionNow(null, {PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-haiku-5-5', PI_REASONING_LEVEL: 'low'}), {provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'low'}, 'pi\'s model has no provider: it is added');
  assert.equal(sessionNow(null, {}), null);
});

test('the model comes from Paseo\'s agent record when it has one, else from inspect', t => {
  const dir = mkdtempSync(join(tmpdir(), 'sess-')), agents = join(dir, 'agents', 'some-folder');
  t.after(() => rmSync(dir, {recursive: true, force: true}));
  mkdirSync(agents, {recursive: true});
  const record = j => writeFileSync(join(agents, 'a1.json'), JSON.stringify(j));
  const {l} = fakePaseo({inspect: {out: {Model: 'claude-sonnet-5', LastUsage: {InputTokens: 1, OutputTokens: 2}}}});
  const env = {PASEO_HOME: dir, PASEO_AGENT_ID: 'a1'};
  const both = () => [sessionNow(l, env).model, usageOf(l, 'a1', {env}).model];
  assert.deepEqual(both(), ['claude-sonnet-5', 'claude-sonnet-5'], 'no record');
  record({config: {model: 'claude-sonnet-5-6'}, runtimeInfo: {model: 'claude-sonnet-5'}});
  assert.deepEqual(both(), ['claude-sonnet-5-6', 'claude-sonnet-5-6'], 'the configured model');
  record({config: {model: 'claude-sonnet-5-6'}, runtimeInfo: {extra: {runtimeModel: 'claude-fable-5-2'}}});
  assert.deepEqual(both(), ['claude-fable-5-2', 'claude-fable-5-2'], 'the running model comes first');
});

const CLI = {kind: 'cli', cli: 'pi'};

test('ownSession is the one place that reads the host environment: Paseo inside a session only', () => {
  const {l} = fakePaseo({});
  assert.deepEqual(ownSession(l, {PASEO_AGENT_ID: 'me'}), {id: 'me'});
  assert.equal(ownSession(l, {}), null);
  assert.equal(ownSession(l, {PASEO_AGENT_ID: '  '}), null);
  assert.equal(ownSession(CLI, {PASEO_AGENT_ID: 'me'}), null, 'plain pi has no session to name');
  assert.equal(ownSession(null, {PASEO_AGENT_ID: 'me'}), null);
});

test('sessionOpen says open, closed or gone, and unknown when the host cannot say', () => {
  const {l} = fakePaseo({'inspect a': {out: {Status: 'idle'}}, 'inspect b': {out: {Status: 'closed', Archived: true}}, 'inspect c': {err: 'agent not found', code: 1}, 'inspect d': {err: 'daemon down', code: 1}});
  assert.equal(sessionOpen(l, 'a').state, 'open');
  assert.equal(sessionOpen(l, 'b').state, 'closed');
  assert.equal(sessionOpen(l, 'c').state, 'gone');
  assert.equal(sessionOpen(l, 'd').state, 'unknown');
  assert.equal(sessionOpen(CLI, 'a').state, 'unknown');
  assert.equal(sessionOpen(l, 'pid:12').state, 'unknown');
});

test('closeSession archives one open session; one already closed or gone counts as closed; a failure is said; plain pi cannot', () => {
  const {l, calls} = fakePaseo({'inspect a': {out: {Status: 'idle'}}, 'inspect b': {out: {Status: 'closed', Archived: true}}, 'inspect c': {err: 'agent not found', code: 1}, 'inspect d': {out: {Status: 'idle'}}, 'archive a': {out: {}}, 'archive d': {err: 'busy', code: 1}});
  assert.deepEqual(closeSession(l, 'a'), {ok: true, did: true});
  assert.deepEqual(calls().find(c => c[0] === 'archive'), ['archive', 'a', '--force', '--json']);
  assert.equal(closeSession(l, 'b').did, false); assert.equal(closeSession(l, 'c').ok, true);
  assert.equal(calls().filter(c => c[0] === 'archive').length, 1, 'a closed or gone session is not archived again');
  assert.deepEqual(closeSession(l, 'd'), {ok: false, why: 'busy'});
  assert.deepEqual(closeSession(CLI, 'a'), {ok: false, cannot: true, why: 'this host cannot close a session'});
});

test('stopSession interrupts and leaves the session open (no archive); plain pi cannot', () => {
  const {l, calls} = fakePaseo({'stop a': {out: {}}, 'stop b': {err: 'no daemon', code: 1}});
  assert.deepEqual(stopSession(l, 'a'), {ok: true});
  assert.deepEqual(calls(), [['stop', 'a', '--json']]);
  assert.deepEqual(stopSession(l, 'b'), {ok: false, why: 'no daemon'});
  assert.equal(stopSession(CLI, 'a').cannot, true);
});

test('wakeTimes: the first time and then every interval until the end of the window, up to a whole minute, across midnight', () => {
  const now = new Date('2026-12-08T23:20:30Z');
  assert.deepEqual(wakeTimes({first: new Date('2026-12-08T23:50:10Z'), every: 10, within: 60, now}).map(d => d.toISOString()),
    ['2026-12-08T23:51:00.000Z', '2026-12-09T00:01:00.000Z', '2026-12-09T00:11:00.000Z', '2026-12-09T00:21:00.000Z', '2026-12-09T00:31:00.000Z', '2026-12-09T00:41:00.000Z', '2026-12-09T00:51:00.000Z']);
  assert.equal(wakeTimes({first: new Date('2026-12-08T23:00:00Z'), now})[0].toISOString(), '2026-12-08T23:21:00.000Z', 'a first time already past moves to the next whole minute');
  assert.equal(cronOfHour([new Date('2026-12-09T00:01:00Z')], 'UTC'), '1 0 9 12 *');
  assert.equal(cronOfHour([new Date('2026-12-09T00:01:00Z')], 'America/New_York'), '1 19 8 12 *', 'the line is in the named zone');
});

test('setWakeup makes ONE heartbeat under the name given: the first time and the later ten-minute times of its hour, no run limit, an expiry ten minutes after the last; removeWakeup deletes by id and counts a gone one as removed', () => {
  const {l, calls, envs} = fakePaseo({'heartbeat create': {out: {id: 'hb1'}}, 'schedule delete': {out: {}}, 'schedule delete hbx': {err: 'Schedule not found', code: 1}, 'schedule delete hby': {err: 'locked', code: 1}});
  const now = new Date('2026-12-08T23:20:00Z');
  const r = setWakeup(l, {session: 'planner', first: new Date('2026-12-08T23:23:00Z'), every: 10, within: 60, prompt: 'run govkit next p --timed', name: 'check · tasks · p', timeZone: 'UTC', now});
  assert.equal(r.ok, true); assert.deepEqual(r.ids, ['hb1']); assert.deepEqual(r.times.map(d => d.toISOString()), ['2026-12-08T23:23:00.000Z', '2026-12-08T23:33:00.000Z', '2026-12-08T23:43:00.000Z', '2026-12-08T23:53:00.000Z'], 'only the times of the first one\'s hour');
  assert.equal(r.expires.toISOString(), '2026-12-09T00:03:00.000Z', 'ten minutes after the last check');
  assert.equal(calls().length, 1, 'one heartbeat');
  assert.deepEqual(calls()[0], ['heartbeat', 'create', 'run govkit next p --timed', '--cron', '23,33,43,53 23 8 12 *', '--timezone', 'UTC', '--name', 'check · tasks · p', '--expires-in', '43m', '--json']);
  assert.ok(!calls()[0].includes('--max-runs'), 'no limit on its runs');
  assert.deepEqual(envs(), ['planner'], 'made as the session it wakes');
  assert.deepEqual(removeWakeup(l, ['hb1', 'hbx']), {ok: true, removed: ['hb1', 'hbx'], failed: []});
  assert.deepEqual(removeWakeup(l, ['hby']), {ok: false, removed: [], failed: [{id: 'hby', why: 'locked'}]});
  assert.equal(setWakeup(CLI, {session: 's', first: now, prompt: 'p', name: 'n'}).cannot, true);
  assert.equal(removeWakeup(CLI, ['x']).cannot, true);
});

test('setWakeup that fails makes nothing', () => {
  const dir = fakePaseo({'heartbeat create': {err: 'daemon down', code: 1}, 'schedule delete': {out: {}}});
  const r = setWakeup(dir.l, {session: 's', first: new Date(Date.now() + 3_600_000), prompt: 'p', name: 'n'});
  assert.deepEqual(r, {ok: false, why: 'daemon down'});
});

test('a first check at minute 57, at minute 30 and across midnight gives a line with the first check and at least two later ten-minute times, none earlier', () => {
  for (const [at, zone] of [['2026-12-08T10:57:00Z', 'UTC'], ['2026-12-08T10:30:00Z', 'UTC'], ['2026-12-08T23:57:00Z', 'UTC'], ['2026-12-08T23:45:00Z', 'Europe/Berlin']]) {
    const {l, calls} = fakePaseo({'heartbeat create': {out: {id: 'hb1'}}});
    const first = new Date(at), now = new Date(first.getTime() - 60_000);
    const r = setWakeup(l, {session: 's', first, prompt: 'p', name: 'n', timeZone: zone, now});
    assert.equal(r.ok, true, at);
    assert.equal(r.times[0].getTime(), first.getTime(), `${at}: the first check`);
    assert.ok(r.times.length >= 3, `${at}: the first check and two later times`);
    r.times.forEach((t, i) => { assert.ok(t >= first, `${at}: none earlier`); assert.equal(t.getTime(), first.getTime() + i * 600_000, `${at}: ten minutes apart`); });
    assert.equal(r.expires.getTime(), r.times.at(-1).getTime() + 600_000);
    const c = calls()[0], cron = c[c.indexOf('--cron') + 1], tz = c[c.indexOf('--timezone') + 1];
    const [mins, hour, day, month] = cron.split(' ');
    assert.deepEqual(mins.split(',').map(Number), r.times.map(t => Number(cronAt(t, tz).split(' ')[0])), `${at}: the minutes`);
    r.times.forEach(t => assert.deepEqual(cronAt(t, tz).split(' ').slice(1, 4), [hour, day, month], `${at}: one clock hour of ${tz}`));
  }
});

test('reopenSession succeeds only once the session has left the archive; a dead or unknown one fails with a reason', () => {
  const archived = {Status: 'idle', Archived: true, UpdatedAt: '2026-12-22T01:00:00.000Z'};
  const run = (inspect, after) => {
    const f = fakePaseo({inspect, send: {out: {}}, archive: {out: {}}});
    let now = 0, waits = 0;
    const pause = ms => { now += ms; waits++; if (after) f.set({inspect: {out: after}, send: {out: {}}}); };
    return {r: reopenSession(f.l, 'ag1', 'go on', {env: {}, clock: () => now, pause}), f, waits};
  };
  for (const [after, reads] of [[{Status: 'running'}, 1], [{Status: 'idle', UpdatedAt: '2026-12-22T02:00:00.000Z'}, 11]]) {
    const {r, f, waits} = run({out: archived}, after);
    assert.deepEqual([r, waits], [{ok: true}, reads], 'still archived right after the send; running counts at once, idle only when it lasts: the turn may not have begun');
    assert.deepEqual(f.calls().find(c => c[0] === 'send'), ['send', 'ag1', '--behavior', 'queue', '--no-wait', 'go on']);
  }
  const dead = run({out: archived});
  assert.deepEqual([dead.r.ok, dead.waits], [false, 30]);
  assert.match(dead.r.why, /did not reopen within 30 s/);
  const unchanged = run({out: {Status: 'idle', UpdatedAt: archived.UpdatedAt}});
  assert.equal(unchanged.r.ok, false, 'open and idle with no later change ran nothing');
  assert.ok(unchanged.f.calls().some(c => c[0] === 'archive'), 'it is closed before a fresh worker starts');
  const unknown = run({err: 'agent not found\n', code: 1});
  assert.match(unknown.r.why, /not found/);
  assert.ok(!unknown.f.calls().some(c => c[0] === 'send'));
});

test('the push settings list every address, block first, and let only the temporary folder through', () => {
  const text = pushOffText({
    remotes: [{url: ['git@host.invalid:o/kit.git']}, {pushurl: ['/srv/kit.git']}, {url: ['https://user:not-a-real-token@host.invalid/o/kit']}, {pushurl: ['ssh://u:not-a-real-token@host.invalid/k']}],
    temp: ['/tmp', '/private/tmp/'],
  });
  const lines = text.split('\n');
  assert.equal(lines[0], '[url "govkit-push-is-off://"]');
  assert.deepEqual(lines.slice(1, 6), ['\tpushInsteadOf = ""', '\tpushInsteadOf = "git@host.invalid:o/kit.git"', '\tpushInsteadOf = "https://"', '\tinsteadOf = "/srv/kit.git"', '\tinsteadOf = "ssh://"']);
  assert.doesNotMatch(text, /not-a-real-token|user/);
  for (const address of ['/tmp/', 'file:///tmp/', '/private/tmp/', 'file:///private/tmp/']) assert.ok(text.includes(`[url "${address}"]\n\tpushInsteadOf = "${address}"\n`), address);
  assert.ok(!lines.includes('\tpushInsteadOf = "/tmp"'), 'a folder whose name only begins the same is not let through');
});

test('the push settings escape a Windows path and give its file address three slashes', () => {
  const text = pushOffText({remotes: [{url: ['C:\\srv\\kit']}], temp: ['C:\\Temp', 'C:/Temp/']});
  assert.ok(text.includes('pushInsteadOf = "C:\\\\srv\\\\kit"'));
  assert.ok(text.includes('[url "C:\\\\Temp\\\\"]'));
  assert.ok(text.includes('[url "file:///C:/Temp/"]'));
});

test('the push values are counted on from the caller\'s own entries for the command line, never for Paseo', () => {
  assert.deepEqual(pushOffEnv('/h/f', {}), {GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'include.path', GIT_CONFIG_VALUE_0: '/h/f'});
  assert.deepEqual(pushOffEnv('/h/f', {GIT_CONFIG_COUNT: '2'}), {GIT_CONFIG_COUNT: '3', GIT_CONFIG_KEY_2: 'include.path', GIT_CONFIG_VALUE_2: '/h/f'});
  const {l, calls} = fakePaseo({run: {out: {agentId: 'ag1'}}});
  startWorker(l, {workspace: null, cwd: '/r', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', prompt: 'p', job: 'work', pushOff: '/h/f', env: {GIT_CONFIG_COUNT: '2'}});
  assert.ok(calls()[0].includes('GIT_CONFIG_COUNT=1') && calls()[0].includes('GIT_CONFIG_KEY_0=include.path'));
});
