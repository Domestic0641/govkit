// The launcher (bin/lib/launch.mjs) against a fake `paseo` and a fake `pi`. The real commands are never called.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, writeFileSync, readFileSync, chmodSync, existsSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {resolveRole, sessionNow, launcherFor, ensureWorkspace, archiveWorkspaces, hasModel, startWorker, renameSession, workerState, lastWords} from '../../govkit/bin/lib/launch.mjs';

const kitRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');

// A fake paseo: appends its argv to calls.jsonl beside it and answers from answers.json, keyed by the longest matching
// prefix of its arguments ("project ls", "inspect a1", …): {out, err, code}.
const FAKE_PASEO = `#!/usr/bin/env node
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'answers.json'), 'utf8'));
for (let n = argv.length; n > 0; n--) {
  const a = answers[argv.slice(0, n).join(' ')];
  if (!a) continue;
  if (a.out !== undefined) process.stdout.write(typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
  if (a.err) process.stderr.write(a.err);
  process.exit(a.code ?? 0);
}
process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2);
`;
function fakePaseo(answers) {
  const dir = mkdtempSync(join(tmpdir(), 'fake-paseo-'));
  const cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE_PASEO); chmodSync(cli, 0o755);
  writeFileSync(join(dir, 'answers.json'), JSON.stringify(answers));
  const calls = () => existsSync(join(dir, 'calls.jsonl')) ? readFileSync(join(dir, 'calls.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  return {l: {kind: 'paseo', cli}, dir, calls};
}

test('resolveRole maps workflows to roles and their kit defaults, saying the defaults came from the kit', () => {
  assert.deepEqual(resolveRole(kitRoot, 'worker'), {role: 'worker', provider: 'pi', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium', modelLevel: 'kit', thinkingLevel: 'kit', profile: 'executor', profileWhy: 'a task or research runs on the executor'});
  assert.deepEqual(resolveRole(kitRoot, 'stage-1-plan-review'), {role: 'plan-reviewer', provider: 'pi', model: 'claude-bridge/claude-fable-5-2', thinking: 'medium', modelLevel: 'kit', thinkingLevel: 'kit', profile: 'strong-architect', profileWhy: "no ratings yet: the kit's fixed profile for this role"});
  assert.deepEqual(resolveRole(kitRoot, 'stage-1-change-review'), {role: 'delivery-reviewer', provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'medium', modelLevel: 'kit', thinkingLevel: 'kit', profile: 'strong-planner', profileWhy: "no ratings yet: the kit's fixed profile for this role"});   // the planner's model, at medium effort
  assert.throws(() => resolveRole(kitRoot, 'no-such-flow'), /no-such-flow/);
});

test('launcherFor picks the form from the environment', () => {
  const {l} = fakePaseo({});
  assert.deepEqual(launcherFor({GOVKIT_PASEO_CLI: '/x/paseo', PATH: ''}), {kind: 'paseo', cli: '/x/paseo'});
  assert.deepEqual(launcherFor({PATH: dirname(l.cli)}), {kind: 'paseo', cli: l.cli});
  assert.deepEqual(launcherFor({PATH: '/nonexistent'}), {kind: 'cli', cli: 'pi'});
  assert.deepEqual(launcherFor({PATH: '/nonexistent', GOVKIT_PI_CLI: '/y/pi'}), {kind: 'cli', cli: '/y/pi'});
  assert.deepEqual(launcherFor({GOVKIT_PASEO_CLI: '/x/paseo', GOVKIT_LAUNCHER: 'cli', PATH: dirname(l.cli)}), {kind: 'cli', cli: 'pi'});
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

test('ensureWorkspace gives {id: null} when a command fails, and without Paseo', () => {
  const {l} = fakePaseo({'project ls': {err: 'daemon down\nmore', code: 1}});
  assert.deepEqual(ensureWorkspace(l, {repo: '/r', path: '/r/wt', title: 'x'}), {id: null, why: 'daemon down'});
  assert.deepEqual(ensureWorkspace({kind: 'paseo', cli: '/nonexistent/paseo'}, {repo: '/r', path: '/r', title: 'x'}).id, null);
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
  const {l, calls} = fakePaseo({'run': {out: {agentId: 'ag1'}}});
  const opts = {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {change: 'c1', action: 'execute'}, prompt: 'do it'};
  assert.deepEqual(startWorker(l, opts), {ref: 'ag1', kind: 'paseo'});
  assert.deepEqual(calls()[0], ['run', '--background', '--json', '--workspace', 'w1', '--cwd', '/r/wt', '--title', 'T', '--provider', 'pi', '--model', 'a/m', '--thinking', 'low', '--label', 'change=c1', '--label', 'action=execute', 'do it']);
  startWorker(l, {...opts, workspace: null});
  assert.ok(!calls()[1].includes('--workspace'));
  // With no workspace Paseo runs in the caller's own, and never makes a new one.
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

test('startWorker stops a session Paseo started in another folder', () => {
  const {l, calls} = fakePaseo({'run': {out: {agentId: 'ag9', cwd: '/somewhere/else'}}, 'archive': {out: {}}});
  assert.throws(() => startWorker(l, {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p'}), /started the session in \/somewhere\/else, not in \/r\/wt/);
  assert.deepEqual(calls()[1].slice(0, 3), ['archive', 'ag9', '--force']);
  const ok = fakePaseo({'run': {out: {agentId: 'ag1', cwd: '/r/wt'}}});
  assert.equal(startWorker(ok.l, {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p'}).ref, 'ag1');
});

test('startWorker throws the first line of a failure', () => {
  const {l} = fakePaseo({'run': {err: 'no such provider\ndetail', code: 3}});
  assert.throws(() => startWorker(l, {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'}), /^Error: no such provider$/);
});

test('startWorker marks a start that may have happened as uncertain: exit 0 without a readable id', () => {
  const o = {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'};
  for (const run of [{out: 'not json'}, {out: {nothing: 1}}])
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

test('the command-line form starts pi detached and reads its log', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'fake-pi-'));
  const cli = join(dir, 'pi');
  // Records its argv, writes some output, then stays alive briefly so "running" can be seen.
  writeFileSync(cli, `#!/usr/bin/env node
require('fs').writeFileSync(require('path').join(__dirname, 'argv.json'), JSON.stringify(process.argv.slice(2)));
console.log('line one'); console.log('line two');
setTimeout(() => process.exit(0), 400);
`);
  chmodSync(cli, 0o755);
  const l = {kind: 'cli', cli}, logFile = join(dir, 'out.log');
  const {ref, kind} = startWorker(l, {workspace: null, cwd: dir, title: 'T', provider: 'pi', model: 'a/m', thinking: 'high', labels: {}, prompt: 'go', logFile});
  assert.equal(kind, 'cli');
  assert.match(ref, /^pid:\d+$/);
  assert.equal(workerState(l, ref).state, 'running');
  const until = Date.now() + 10_000;
  while (workerState(l, ref).state === 'running' && Date.now() < until) await new Promise(r => setTimeout(r, 50));
  assert.equal(workerState(l, ref).state, 'idle');
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'argv.json'), 'utf8')), ['-p', '--no-session', '--model', 'a/m:high', 'go']);
  assert.equal(lastWords(l, ref, {logFile}), 'line one\nline two');
  assert.equal(lastWords(l, ref, {logFile, lines: 1}), 'line two');
  assert.equal(lastWords(l, ref, {logFile: join(dir, 'missing.log')}), '');
  assert.throws(() => startWorker({kind: 'cli', cli: join(dir, 'nope')}, {cwd: dir, model: 'm', thinking: 'low', prompt: 'p', logFile}));
});

test('profile: resolveRole passes the ratings and a task\'s profile on, and says what picked the profile', () => {
  const r = resolveRole(kitRoot, 'stage-1-plan-review', {ratings: {risk: 'low', openness: 'high', reach: 'high'}});
  assert.deepEqual([r.profile, r.model, r.thinking], ['strong-architect', 'claude-bridge/claude-fable-5-2', 'medium']);
  const w = resolveRole(kitRoot, 'worker', {taskProfile: {name: 'cheap-executor', reason: 'mechanical'}});
  assert.deepEqual([w.profile, w.model, w.profileWhy], ['cheap-executor', 'claude-bridge/claude-haiku-5-5', "the plan's line on the task: mechanical"]);
});

test('profile: the session\'s model and effort come from Paseo\'s record, else pi\'s environment, else not at all', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sess-')), cli = join(dir, 'paseo');
  writeFileSync(cli, '#!/bin/sh\necho \'{"Model":"claude-bridge/claude-opus-5-5","Thinking":"high","Status":"running"}\'\n', {mode: 0o755});
  try {
    const env = {PASEO_AGENT_ID: 'a1', GOVKIT_PASEO_CLI: cli, PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-haiku-5-5', PI_REASONING_LEVEL: 'low'};
    assert.deepEqual(sessionNow({kind: 'paseo', cli}, env), {model: 'claude-bridge/claude-opus-5-5', thinking: 'high'}, 'Paseo\'s record wins');
    assert.deepEqual(sessionNow(null, {PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-haiku-5-5', PI_REASONING_LEVEL: 'low'}), {model: 'claude-bridge/claude-haiku-5-5', thinking: 'low'}, 'pi\'s model has no provider: it is added');
    assert.equal(sessionNow(null, {}), null);
  } finally { rmSync(dir, {recursive: true, force: true}); }
});
