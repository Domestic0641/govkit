// The launcher (bin/lib/launch.mjs) against a fake `paseo` and a fake `pi`. The real commands are never called.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, symlinkSync, writeFileSync, readFileSync, chmodSync, existsSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {nameCommand, plannerTitle, renameLine} from '../../govkit/bin/lib/action.mjs';
import {inRepo, seed, approveIntent, CHANGE_PLAN} from './fixtures.mjs';
import {openAndPlan, passPlanReview} from './flow.mjs';
import {begin, question} from './hand-shared.mjs';
import {resolveRole, launcherFor, ensureWorkspace, archiveWorkspaces, hasModel, startWorker, renameSession, workerState, lastWords, operationsOf, OPERATIONS, ownSession, sessionOpen, closeSession, stopSession, setWakeup, moveWakeup, removeWakeup, wakeTimes, cronAt, waitWorker, startTerminal, sameFolder} from '../../govkit/bin/lib/launch.mjs';
import {sessionNow} from '../../govkit/bin/lib/session.mjs';
import {exceedsWorkerCeiling} from '../../govkit/bin/lib/models-core.mjs';
import {hand, startPlanner} from '../../govkit/bin/lib/hand.mjs';
import {handStandaloneResearch} from '../../govkit/bin/lib/hand-standalone.mjs';
import {changeFile, planLedger} from '../../govkit/bin/lib/paths.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {execFileSync} from 'node:child_process';

const kitRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');

// A fake paseo: appends its argv to calls.jsonl beside it and answers from answers.json, keyed by the longest matching
// prefix of its arguments ("project ls", "inspect a1", …): {out, err, code}.
const FAKE_PASEO = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
fs.appendFileSync(path.join(dir, 'envs.jsonl'), JSON.stringify(process.env.PASEO_AGENT_ID ?? null) + '\\n');
fs.appendFileSync(path.join(dir, 'probe.jsonl'), JSON.stringify(Object.fromEntries(Object.entries(process.env).filter(([k]) => k === 'GOVKIT_TEST_KEEP' || k === 'PASEO_AGENT_ID' || k === 'PASEO_WORKSPACE_ID' || k.startsWith('PI_')))) + '\\n');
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
// A fake paseo whose `wait` answers come in order, one per call, the last one repeating: enough to show a wait that is repeated across slices.
const SEQUENCED_PASEO = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2), calls = path.join(dir, 'calls.jsonl');
const before = fs.existsSync(calls) ? fs.readFileSync(calls, 'utf8').trim().split('\\n').filter(Boolean).map(l => JSON.parse(l)) : [];
fs.appendFileSync(calls, JSON.stringify(argv) + '\\n');
if (argv[0] !== 'wait') { process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2); }
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'waits.json'), 'utf8'));
const status = answers[Math.min(before.filter(a => a[0] === 'wait').length, answers.length - 1)];
process.stdout.write(JSON.stringify({agentId: argv[1], status, message: status === 'timeout' ? 'Agent wait timed out.' : 'Agent is idle.'}));
`;
function sequencedPaseo(statuses) {
  const dir = mkdtempSync(join(tmpdir(), 'fake-paseo-'));
  const cli = join(dir, 'paseo');
  writeFileSync(cli, SEQUENCED_PASEO); chmodSync(cli, 0o755);
  writeFileSync(join(dir, 'waits.json'), JSON.stringify(statuses));
  const calls = () => existsSync(join(dir, 'calls.jsonl')) ? readFileSync(join(dir, 'calls.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  return {l: {kind: 'paseo', cli}, dir, calls};
}

function fakePaseo(answers) {
  const dir = mkdtempSync(join(tmpdir(), 'fake-paseo-'));
  const cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE_PASEO); chmodSync(cli, 0o755);
  writeFileSync(join(dir, 'answers.json'), JSON.stringify(answers));
  const calls = () => existsSync(join(dir, 'calls.jsonl')) ? readFileSync(join(dir, 'calls.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  const envs = () => existsSync(join(dir, 'envs.jsonl')) ? readFileSync(join(dir, 'envs.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  const probe = () => existsSync(join(dir, 'probe.jsonl')) ? readFileSync(join(dir, 'probe.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  return {l: {kind: 'paseo', cli}, dir, calls, envs, probe};
}

test('Phase 1 research placement binds both start paths to the primary workspace', t => {
  const primary = '/r', cwd = '/r/.govkit/worktrees/retired';
  const fake = fakePaseo({
    'workspace ls': {out: [{name: 'retired', cwd, id: 'old'}, {name: 'govkit · primary', cwd: primary, id: 'primary'}]},
    run: {out: {agentId: 'plain', cwd: primary}}, 'agent detach': {out: {}},
    'inspect notified': {out: {WorkspaceId: 'primary'}},
  });
  t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
  const env = {PASEO_HOME: fake.dir};
  writeFileSync(join(fake.dir, 'config.json'), JSON.stringify({daemon: {listen: 'localhost:4321'}}));
  const serviceCalls = [];
  let response = {result: {structuredContent: {agentId: 'notified'}}};
  fake.l.callService = (_node, args) => {
    serviceCalls.push({url: args[2], body: JSON.parse(args[3])});
    return {stdout: JSON.stringify({status: 200, text: JSON.stringify(response)})};
  };
  const opts = {cwd: primary, primaryResearch: true, title: 'research 1 · next', provider: 'pi', model: 'a/m', thinking: 'low', prompt: 'p', env, notify: 'retired'};
  assert.equal(startWorker(fake.l, opts).notice, true);
  assert.match(serviceCalls[0].url, /callerAgentId=retired$/);
  assert.equal(serviceCalls[0].body.params.arguments.workspaceId, 'primary');
  assert.ok(!fake.calls().some(c => c[0] === 'run'));
  response = {error: {message: 'refused'}};
  assert.equal(startWorker(fake.l, opts).notice, false);
  const run = fake.calls().find(c => c[0] === 'run');
  assert.deepEqual(run.slice(run.indexOf('--workspace'), run.indexOf('--workspace') + 4), ['--workspace', 'primary', '--cwd', primary]);
});

test('Phase 1 research placement refuses inheritance, archives wrong placement and does not retry unverifiable starts', t => {
  const opts = {cwd: '/r', primaryResearch: true, title: 'research 1 · next', provider: 'pi', model: 'a/m', thinking: 'low', prompt: 'p', env: {}};
  const runCase = (answers, check) => {
    const fake = fakePaseo(answers);
    t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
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

test('Phase 1 research placement leaves role titles alone except for the validated retired caller’s new topic', t => {
  const intake = {allowed: true, mode: 'retired', retiredChange: 'old'};
  const run = (title, f) => {
    const fake = fakePaseo({inspect: {out: {Name: title}}, 'agent update': {out: {}}});
    t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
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

test('resolveRole maps workflows to roles and their kit defaults, saying the defaults came from the kit', () => {
  assert.deepEqual(resolveRole(kitRoot, 'worker'), {role: 'worker', provider: 'pi', providerLevel: 'kit', model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium', modelLevel: 'kit', thinkingLevel: 'kit', profile: 'executor', profileWhy: 'a task runs on the executor'});
  assert.deepEqual(resolveRole(kitRoot, 'stage-1-plan-review'), {role: 'plan-reviewer', provider: 'pi', providerLevel: 'kit', model: 'claude-bridge/claude-opus-5-5', thinking: 'medium', modelLevel: 'kit', thinkingLevel: 'kit', profile: 'low.reviewer', profileWhy: "no ratings yet: the kit's default slot for this role"});
  assert.deepEqual(resolveRole(kitRoot, 'stage-1-change-review'), {role: 'delivery-reviewer', provider: 'pi', providerLevel: 'kit', model: 'claude-bridge/claude-opus-5-5', thinking: 'low', modelLevel: 'kit', thinkingLevel: 'kit', profile: 'low.planner', profileWhy: "no ratings yet: the kit's default slot for this role"});   // the planner's slot, at low effort
  assert.throws(() => resolveRole(kitRoot, 'no-such-flow'), /no-such-flow/);
});

test('research hand uses its configured profile and enforces its own ceiling', t => inRepo(repo => {
  const dir = begin(repo), fake = fakePaseo({
    'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]},
    run: {out: {id: 'a1', cwd: repo}},
  });
  t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
  const config = join(fake.dir, 'govkit'); mkdirSync(config);
  writeFileSync(join(config, 'model-roles.yaml'), 'workers:\n  researcher:\n    model: research/distinct\n    thinking: high\n');
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Question'));
  const env = {XDG_CONFIG_HOME: fake.dir};
  const ctx = {repo, kitRoot, env, launcher: fake.l};
  const options = {name: 'p1', unit: 'research'};
  assert.throws(() => hand(ctx, {...options, model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium'}), /worker ceiling \(researcher\)/);
  assert.throws(() => hand(ctx, {...options, thinking: 'xhigh'}), /worker ceiling \(researcher\)/);
  assert.ok(!fake.calls().some(c => c[0] === 'run'));
  const result = hand(ctx, options);
  const record = JSON.parse(readFileSync(join(repo, '.govkit', 'hand', result.id, 'hand.json'), 'utf8'));
  assert.deepEqual([record.profile, record.model, record.thinking], ['researcher', 'research/distinct', 'high']);
  const run = fake.calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--model') + 1], 'research/distinct');
  assert.equal(run[run.indexOf('--thinking') + 1], 'high');
}));

test('research ceiling permits a single-hand owner exception', t => inRepo(repo => {
  const dir = begin(repo), fake = fakePaseo({
    'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]},
    run: {out: {id: 'a1', cwd: repo}},
  });
  t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
  const config = join(fake.dir, 'govkit'); mkdirSync(config);
  writeFileSync(join(config, 'model-roles.yaml'), 'workers:\n  researcher:\n    model: research/distinct\n    thinking: high\n');
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Question'));
  const ctx = {repo, kitRoot, env: {XDG_CONFIG_HOME: fake.dir}, launcher: fake.l};
  const options = {name: 'p1', unit: 'research', model: 'other/distinct', thinking: 'high'};
  assert.throws(() => hand(ctx, options), /worker ceiling \(researcher\)/);
  const result = hand(ctx, {...options, owner: 'approve this hand'});
  const record = JSON.parse(readFileSync(join(repo, '.govkit', 'hand', result.id, 'hand.json'), 'utf8'));
  assert.equal(record.model, 'other/distinct');
  assert.equal(fake.calls().filter(c => c[0] === 'run').length, 1);
}));

test('Claude change research hand opts its worker into bypass mode', t => inRepo(repo => {
  const dir = begin(repo), fake = fakePaseo({'workspace ls': {out: [{id: 'primary', name: 'govkit · primary', cwd: repo}]}, run: {out: {id: 'a1', cwd: repo}}});
  t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
  mkdirSync(join(fake.dir, 'govkit'));
  writeFileSync(join(fake.dir, 'govkit', 'model-roles.yaml'), 'workers:\n  researcher:\n    provider: claude\n');
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Question'));
  hand({repo, kitRoot, env: {XDG_CONFIG_HOME: fake.dir}, launcher: fake.l}, {name: 'p1', unit: 'research'});
  const run = fake.calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--provider') + 1], 'claude');
  assert.deepEqual(run.slice(run.indexOf('--mode'), run.indexOf('--mode') + 2), ['--mode', 'bypassPermissions']);
}));

test('Claude standalone research hand opts its worker into bypass mode', t => inRepo(repo => {
  const fake = fakePaseo({'workspace ls': {out: [{id: 'primary', name: 'govkit · primary', cwd: repo}]}, run: {out: {id: 'a1', cwd: repo}}});
  t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
  mkdirSync(join(fake.dir, 'govkit'));
  writeFileSync(join(fake.dir, 'govkit', 'model-roles.yaml'), 'workers:\n  researcher:\n    provider: claude\n');
  handStandaloneResearch({repo, kitRoot, env: {XDG_CONFIG_HOME: fake.dir}, launcher: fake.l}, {questionRaw: 'Question'});
  const run = fake.calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--provider') + 1], 'claude');
  assert.deepEqual(run.slice(run.indexOf('--mode'), run.indexOf('--mode') + 2), ['--mode', 'bypassPermissions']);
}));

test('Claude planner starts and planning handovers omit bypass mode', t => inRepo(repo => {
  begin(repo);
  const fake = fakePaseo({run: {out: {id: 'a1', cwd: repo}}});
  t.after(() => rmSync(fake.dir, {recursive: true, force: true}));
  const ctx = {repo, kitRoot, env: {}, launcher: fake.l};
  const result = startPlanner(ctx, {t: {name: 'p1', label: 'plan p1'}, wt: repo, provider: 'claude'});
  assert.equal(result.ok, true, result.why);
  const brief = join(fake.dir, 'brief'); writeFileSync(brief, 'Continue planning');
  hand(ctx, {name: 'p1', unit: 'planning', brief, provider: 'claude'});
  const runs = fake.calls().filter(c => c[0] === 'run');
  assert.equal(runs.length, 2);
  for (const run of runs) {
    assert.equal(run[run.indexOf('--provider') + 1], 'claude');
    assert.ok(!run.includes('--mode'));
  }
}));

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

test('archiveWorkspaces leaves out every workspace on the change\'s folder, so the planner there can still answer', () => {
  const spaces = [{workspaceId: 'w1', name: 'p', cwd: '/r'}, {workspaceId: 'w2', name: 'p', cwd: '/r/wt'}, {workspaceId: 'w5', name: 'p', cwd: '/r/wt'}];
  const {l, calls} = fakePaseo({'project ls': {out: PROJECTS}, 'workspace ls': {out: spaces}, 'workspace archive': {out: ''}});
  assert.deepEqual(archiveWorkspaces(l, {repo: '/r', paths: ['/r', '/r/wt'], title: 'p', leave: ['/r/wt']}), {archived: ['w1'], kept: []});
  assert.deepEqual(calls().filter(c => c[1] === 'archive').map(c => c[2]), ['w1']);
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
  assert.deepEqual(calls()[0], ['run', '--no-wait', '--json', '--workspace', 'w1', '--cwd', '/r/wt', '--title', 'T', '--provider', 'pi', '--model', 'a/m', '--thinking', 'low', '--label', 'change=c1', '--label', 'action=execute', 'do it']);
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

test('a planning route names its session planning in the change\'s folder, and main anywhere else', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  const wt = openAndPlan(repo), env = {PASEO_AGENT_ID: 'ag1'};
  assert.equal(plannerTitle({repo, cwd: wt, env}, {name: 'p1'}), 'planning · p1');
  assert.equal(plannerTitle({repo, cwd: repo, env}, {name: 'p1'}), 'main · p1');
  const f = fakePaseo({inspect: {out: {Name: 'old'}}, 'agent update': {out: {}}});
  assert.equal(renameLine({repo, cwd: repo, env, launcher: f.l}, {name: 'p1'}), 'session: renamed to main · p1');
  assert.deepEqual(f.calls()[1], ['agent', 'update', 'ag1', '--name', 'main · p1']);
}));

test('startWorker stops a session Paseo started in another folder', () => {
  const {l, calls} = fakePaseo({'run': {out: {agentId: 'ag9', cwd: '/somewhere/else'}}, 'archive': {out: {}}});
  assert.throws(() => startWorker(l, {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p'}), /started the session in \/somewhere\/else, not in \/r\/wt/);
  assert.deepEqual(calls()[1].slice(0, 3), ['archive', 'ag9', '--force']);
  const ok = fakePaseo({'run': {out: {agentId: 'ag1', cwd: '/r/wt'}}});
  assert.equal(startWorker(ok.l, {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p'}).ref, 'ag1');
});

test('startWorker reads a reported folder as a folder: another form of the same one is accepted, another folder is stopped', t => {
  const base = mkdtempSync(join(tmpdir(), 'launch-where-'));
  t.after(() => rmSync(base, {recursive: true, force: true}));
  const real = join(base, 'real'), link = join(base, 'link');
  mkdirSync(real); symlinkSync(real, link);
  const o = {workspace: 'w1', cwd: real, title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p'};
  for (const [reported, why] of [[`${real}/`, 'the same folder with a trailing slash'], [link, 'the same folder through a symlink']]) {
    const f = fakePaseo({'run': {out: {agentId: 'ag1', cwd: reported}}, archive: {out: {}}});
    t.after(() => rmSync(f.dir, {recursive: true, force: true}));
    assert.equal(startWorker(f.l, o).ref, 'ag1', why);
    assert.ok(!f.calls().some(c => c[0] === 'archive'), `${why}: it is not stopped`);
  }
  const other = fakePaseo({'run': {out: {agentId: 'ag2', cwd: base}}, archive: {out: {}}});
  t.after(() => rmSync(other.dir, {recursive: true, force: true}));
  assert.throws(() => startWorker(other.l, o), /started the session in .*not in/);
  assert.ok(other.calls().some(c => c[0] === 'archive' && c[1] === 'ag2'), 'a folder that is not the one asked for is stopped');
});

test('a start does not hand the caller\'s own workspace, session or pi settings to the session it starts', async t => {
  const env = {PASEO_HOME: '/tmp/paseo-home', PASEO_AGENT_ID: 'caller', PASEO_WORKSPACE_ID: 'caller-ws', PI_MODEL: 'a/m', PI_REASONING_LEVEL: 'high', GOVKIT_TEST_KEEP: 'kept'};
  const kept = {GOVKIT_TEST_KEEP: 'kept'};
  const paseo = fakePaseo({run: {out: {agentId: 'ag1'}}, 'terminal create': {out: {id: 'tm1'}}, 'terminal send-keys': {out: {}}});
  t.after(() => rmSync(paseo.dir, {recursive: true, force: true}));
  startWorker(paseo.l, {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {}, prompt: 'p', env});
  assert.equal(paseo.calls()[0][0], 'run');
  assert.deepEqual(paseo.probe()[0], kept, 'the plain start keeps nothing of the caller\'s workspace, session or pi settings');
  assert.deepEqual(startTerminal(paseo.l, {workspace: 'w1', cwd: '/r/wt', name: 'loop', command: 'true', env}), {ok: true, id: 'tm1', cwd: '/r/wt'});
  assert.deepEqual(paseo.probe().slice(1), [kept, kept, kept], 'the terminal: its create and both key sends');

  // The command-line form hands pi the same environment.
  const dir = mkdtempSync(join(tmpdir(), 'fake-pi-env-'));
  t.after(() => rmSync(dir, {recursive: true, force: true}));
  const cli = join(dir, 'pi');
  writeFileSync(cli, `#!${process.execPath}
require('fs').writeFileSync(require('path').join(__dirname, 'env.json'), JSON.stringify(process.env));
`);
  chmodSync(cli, 0o755);
  startWorker({kind: 'cli', cli}, {cwd: dir, model: 'a/m', thinking: 'low', prompt: 'p', logFile: join(dir, 'w.log'), env: {...env, PATH: process.env.PATH}});
  const until = Date.now() + 10_000;
  while (!existsSync(join(dir, 'env.json')) && Date.now() < until) await new Promise(r => setTimeout(r, 50));
  const got = JSON.parse(readFileSync(join(dir, 'env.json'), 'utf8'));
  assert.deepEqual(Object.keys(got).filter(k => k === 'PASEO_AGENT_ID' || k === 'PASEO_WORKSPACE_ID' || k.startsWith('PI_')), [], 'plain pi inherits none of them');
  assert.equal(got.GOVKIT_TEST_KEEP, 'kept');
});

test('startWorker throws the first line of a failure', () => {
  const {l} = fakePaseo({'run': {err: 'no such provider\ndetail', code: 3}});
  assert.throws(() => startWorker(l, {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'}), /^Error: no such provider$/);
});

test('startWorker reports Paseo\'s own error: its JSON message after the warnings, else its first plain line', () => {
  const o = {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'};
  const json = fakePaseo({'run': {err: 'Warning: old flag\nUsing workspace w1\n{"error":{"message":"model m is not offered"}}\n', code: 1}});
  assert.throws(() => startWorker(json.l, o), /^Error: model m is not offered$/);
  const plain = fakePaseo({'run': {err: 'Warning: old flag\nUsing workspace w1\nno such provider\n', code: 1}});
  assert.throws(() => startWorker(plain.l, o), /^Error: no such provider$/);
  const only = fakePaseo({'run': {err: 'Warning: old flag\n', code: 1}});
  assert.throws(() => startWorker(only.l, o), /^Error: Warning: old flag$/);
});

test('startWorker gives the Error: line of a several-line JSON message once, without doubling the host\'s prefix', () => {
  const o = {workspace: null, cwd: '/', title: 'T', provider: 'x', model: 'm', thinking: 'low', labels: {}, prompt: 'p'};
  const msg = 'Failed to create agent: refused\nWarning: old flag\nWarning: other\nError: Model "x" not found in provider pi';
  const f = fakePaseo({'run': {err: JSON.stringify({error: {message: msg}}), code: 1}});
  assert.throws(() => startWorker(f.l, o), /^Error: Model "x" not found in provider pi$/);
  const g = fakePaseo({'run': {err: JSON.stringify({error: {message: 'Warning: w\nplain reason\nmore'}}), code: 1}});
  assert.throws(() => startWorker(g.l, o), /^Error: plain reason$/);
  const one = fakePaseo({'run': {err: JSON.stringify({error: {message: 'Error: Model "x" not found in provider pi'}}), code: 1}});
  assert.throws(() => startWorker(one.l, o), /^Error: Model "x" not found in provider pi$/);
});

test('sameFolder compares host-native folder paths: separators, drive letter and case on Windows, real paths on POSIX', () => {
  assert.equal(sameFolder('C:\\Users\\x\\wt', 'c:/users/X/WT'), true, 'a Windows path by its drive letter and separators, case-insensitively');
  assert.equal(sameFolder('C:\\Users\\x\\wt\\', 'C:\\Users\\x\\wt'), true, 'a trailing separator does not change the folder');
  assert.equal(sameFolder('D:\\Users\\x\\wt', 'C:\\Users\\x\\wt'), false, 'another drive is another folder');
  assert.equal(sameFolder('C:\\Users\\x\\wt\\other', 'C:\\Users\\x\\wt'), false, 'a folder inside it is not it');
  assert.equal(sameFolder('/r/wt/', '/r/wt'), true, 'a POSIX path by its real path, whatever form it takes');
  assert.equal(sameFolder('/r/wt', '/r/other'), false, 'another POSIX folder is not it');
  assert.equal(sameFolder('C:\\r\\wt', '/r/wt'), false, 'a Windows path is not a POSIX one');
  assert.equal(sameFolder('/r/wt', 'C:\\r\\wt'), false, 'and the other way round');
  assert.equal(sameFolder('r/wt', '/r/wt'), false, 'a relative path is never the folder asked for');
  assert.equal(sameFolder(null, '/r/wt'), false);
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
  writeFileSync(cli, `#!${process.execPath}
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
  assert.deepEqual([r.profile, r.model, r.thinking], ['high.reviewer', 'claude-bridge/claude-fable-5-2', 'medium']);
  const w = resolveRole(kitRoot, 'worker', {taskProfile: {name: 'strong-executor', reason: 'judgment'}});
  assert.deepEqual([w.profile, w.model, w.profileWhy], ['strong-executor', 'claude-bridge/claude-sonnet-5-5', "the plan's line on the task: judgment"]);
});

test('profile: the session\'s provider, model and effort come from Paseo\'s record, else pi\'s environment, else not at all', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sess-')), cli = join(dir, 'paseo');
  writeFileSync(cli, '#!/bin/sh\necho \'{"Model":"claude-bridge/claude-opus-5-5","Thinking":"high","Status":"running"}\'\n', {mode: 0o755});
  try {
    const env = {PASEO_AGENT_ID: 'a1', GOVKIT_PASEO_CLI: cli, PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-haiku-5-5', PI_REASONING_LEVEL: 'low'};
    assert.deepEqual(sessionNow({kind: 'paseo', cli}, env), {provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'high'}, 'Paseo\'s record wins and defaults absent Provider to pi');
    writeFileSync(cli, '#!/bin/sh\necho \'{"Provider":"antigravity","Model":"gemini-4-neon","Thinking":"medium","Status":"running"}\'\n', {mode: 0o755});
    assert.deepEqual(sessionNow({kind: 'paseo', cli}, env), {provider: 'antigravity', model: 'gemini-4-neon', thinking: 'medium'}, 'Paseo\'s Provider is returned');
    assert.deepEqual(sessionNow(null, {PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-haiku-5-5', PI_REASONING_LEVEL: 'low'}), {provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'low'}, 'pi\'s model has no provider: it is added');
    assert.equal(sessionNow(null, {}), null);
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

// ---- the host's operations (task 1): what each adapter has, the session a command runs in, close, stop and the timed wake-up
const CLI = {kind: 'cli', cli: 'pi'};
test('operationsOf: Paseo has every operation; the command line has start, state and last words and says why for the rest', () => {
  const {l} = fakePaseo({});
  assert.deepEqual(Object.keys(operationsOf(l)), OPERATIONS);
  assert.ok(OPERATIONS.every(op => operationsOf(l)[op] === true));
  const cli = operationsOf(CLI);
  for (const op of OPERATIONS) {
    if (['start', 'state', 'lastWords'].includes(op)) assert.equal(cli[op], true, op);
    else assert.match(cli[op].cannot, /^this host cannot /, op);
  }
  assert.ok(OPERATIONS.every(op => operationsOf(null)[op].cannot), 'no launcher has none');
});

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
  assert.equal(cronAt(new Date('2026-12-09T00:01:00Z'), 'UTC'), '1 0 9 12 *');
  assert.equal(cronAt(new Date('2026-12-09T00:01:00Z'), 'America/New_York'), '1 19 8 12 *', 'the line is in the named zone');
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

test('moveWakeup moves the one timer in place with heartbeat update, as the session; where it cannot, it removes it and sets one new timer', () => {
  const now = new Date('2026-12-08T23:20:00Z'), expires = new Date('2026-12-09T00:03:00Z');
  const args = {session: 'planner', id: 'hb1', expires, prompt: 'p', name: 'check · tasks · p', timeZone: 'UTC', now};
  // In place: the same id, no create, no delete; the new times stay inside the expiry.
  let f = fakePaseo({'heartbeat update': {out: {}}});
  let r = moveWakeup(f.l, {...args, at: new Date('2026-12-08T23:30:00Z')});
  assert.equal(r.ok, true); assert.equal(r.moved, true); assert.deepEqual(r.ids, ['hb1']); assert.equal(r.expires.toISOString(), expires.toISOString());
  assert.deepEqual(r.times.map(d => d.toISOString()), ['2026-12-08T23:30:00.000Z', '2026-12-08T23:40:00.000Z', '2026-12-08T23:50:00.000Z']);
  assert.deepEqual(f.calls(), [['heartbeat', 'update', 'hb1', '--cron', '30,40,50 23 8 12 *', '--timezone', 'UTC', '--json']]); assert.deepEqual(f.envs(), ['planner']);
  // It has ended (the update fails): removed, and one new timer is set.
  f = fakePaseo({'heartbeat update': {err: 'Heartbeat not found', code: 1}, 'schedule delete': {out: {}}, 'heartbeat create': {out: {id: 'hb2'}}});
  r = moveWakeup(f.l, {...args, at: new Date('2026-12-08T23:30:00Z')});
  assert.equal(r.ok, true); assert.deepEqual(r.ids, ['hb2']); assert.ok(!r.moved);
  assert.deepEqual(f.calls().map(c => c.slice(0, 2).join(' ')), ['heartbeat update', 'schedule delete', 'heartbeat create']);
  assert.equal(f.calls()[2][f.calls()[2].indexOf('--name') + 1], 'check · tasks · p');
  // The new time lies past its expiry: no update is tried.
  f = fakePaseo({'schedule delete': {out: {}}, 'heartbeat create': {out: {id: 'hb3'}}});
  r = moveWakeup(f.l, {...args, at: new Date('2026-12-09T00:10:00Z')});
  assert.deepEqual(r.ids, ['hb3']); assert.deepEqual(f.calls().map(c => c.slice(0, 2).join(' ')), ['schedule delete', 'heartbeat create']);
  // An old timer that cannot be removed is kept and no second one is made.
  f = fakePaseo({'schedule delete': {err: 'locked', code: 1}, 'heartbeat create': {out: {id: 'hb4'}}});
  r = moveWakeup(f.l, {...args, at: new Date('2026-12-09T00:10:00Z')});
  assert.equal(r.ok, false); assert.equal(r.kept, true); assert.ok(!f.calls().some(c => c[1] === 'create'));
  assert.equal(moveWakeup(CLI, {...args, at: now}).cannot, true);
});

test('a move late in an hour or across midnight keeps at least two later ten-minute times where the expiry allows, none before the moved time', () => {
  for (const [nowAt, at, expiresAt, cron, zone] of [
    ['2026-12-08T14:57:00Z', '2026-12-08T14:59:00Z', '2026-12-08T15:37:00Z', '29,39,49,59 20 8 12 *', 'Asia/Kolkata'],
    ['2026-12-08T23:55:00Z', '2026-12-08T23:59:00Z', '2026-12-09T00:37:00Z', '29,39,49,59 5 9 12 *', 'Asia/Kolkata']]) {
    const f = fakePaseo({'heartbeat update': {out: {}}});
    const r = moveWakeup(f.l, {session: 'planner', id: 'hb1', expires: new Date(expiresAt), at: new Date(at), prompt: 'p', name: 'n', timeZone: 'UTC', now: new Date(nowAt)});
    assert.equal(r.ok, true); assert.equal(r.moved, true);
    assert.ok(r.times.length >= 3, 'the moved time and at least two later');
    assert.equal(r.times[0].getTime(), new Date(at).getTime()); assert.ok(r.times.every(t => t >= new Date(at) && t <= new Date(expiresAt)));
    assert.deepEqual(f.calls(), [['heartbeat', 'update', 'hb1', '--cron', cron, '--timezone', zone, '--json']]);
  }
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
    // The line, read back in the zone it names, holds exactly those moments.
    const c = calls()[0], cron = c[c.indexOf('--cron') + 1], tz = c[c.indexOf('--timezone') + 1];
    const [mins, hour, day, month] = cron.split(' ');
    assert.deepEqual(mins.split(',').map(Number), r.times.map(t => Number(cronAt(t, tz).split(' ')[0])), `${at}: the minutes`);
    r.times.forEach(t => assert.deepEqual(cronAt(t, tz).split(' ').slice(1, 4), [hour, day, month], `${at}: one clock hour of ${tz}`));
  }
});

test('waiting repeats bounded wait calls across the full budget and reports timeout only when it is spent', () => {
  const a = sequencedPaseo(['timeout', 'timeout', 'idle']);
  try {
    assert.deepEqual(waitWorker(a.l, 'a', {timeout: 30, slice: 10_000, clock: () => 0}), {ok: true, state: 'idle', detail: 'Agent is idle.'});
    assert.deepEqual(a.calls(), Array(3).fill(['wait', 'a', '--timeout', '10', '--json']), 'three bounded slices, then the worker is there');
    // A worker still out when the whole budget is spent: timeout, and no call past it.
    const t = sequencedPaseo(['timeout']);
    try {
      assert.deepEqual(waitWorker(t.l, 'a', {timeout: 30, slice: 15_000, clock: () => 0}), {ok: true, state: 'timeout', detail: 'Agent wait timed out.'});
      assert.deepEqual(t.calls().map(c => c[3]), ['15', '15'], 'two slices spend the 30 s budget');
    } finally { rmSync(t.dir, {recursive: true, force: true}); }
    // Each slice stays strictly under the 60 s process limit, however large the slice asked for.
    const big = sequencedPaseo(['idle']);
    try {
      waitWorker(big.l, 'a', {timeout: 540, slice: 120_000, clock: () => 0});
      assert.ok(Number(big.calls()[0][3]) < 60, 'the slice is capped under the process limit');
    } finally { rmSync(big.dir, {recursive: true, force: true}); }
    // Time spent, not only answers, counts against the budget: a clock past it ends the wait after that answer.
    let now = 0;
    const spending = sequencedPaseo(['timeout']);
    try {
      assert.equal(waitWorker(spending.l, 'a', {timeout: 30, slice: 10_000, clock: () => (now += 60_000)}).state, 'timeout');
      assert.equal(spending.calls().length, 1, 'no second call once the budget is gone');
    } finally { rmSync(spending.dir, {recursive: true, force: true}); }
  } finally { rmSync(a.dir, {recursive: true, force: true}); }
});

test('exceedsWorkerCeiling default-denies unrecognized models, stronger models, and strictly higher effort', () => {
  const slots = {
    executor: {provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium'},
    'strong-executor': {provider: 'pi', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'},
  };
  assert.equal(exceedsWorkerCeiling({provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'low'}, slots), false);
  assert.equal(exceedsWorkerCeiling({provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium'}, slots), false);
  assert.equal(exceedsWorkerCeiling({provider: 'pi', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'}, slots), false);
  assert.equal(exceedsWorkerCeiling({provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'high'}, slots), true);
  assert.equal(exceedsWorkerCeiling({provider: 'pi', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'high'}, slots), true);
  assert.equal(exceedsWorkerCeiling({provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'low'}, slots), true);
  assert.equal(exceedsWorkerCeiling({provider: 'other', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'}, slots), true);
  assert.equal(exceedsWorkerCeiling({provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'unknown'}, slots), true);
  assert.equal(exceedsWorkerCeiling(null, slots), true);
});

test('hand refuses launches exceeding strong-executor unless verified against structured approval ledger or --owner, and rejects prose-only, replay, post-approval edits, or cross-task transfer', () => inRepo(dir => {
  seed(dir);
  approveIntent(dir, 'one', 'First item');
    const wt = openAndPlan(dir, {format: 'change.md', plan: CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\nA sample intent.')});
    const planPathInit = join(wt, changeFile('p1'));
    const updatedInit = readFileSync(planPathInit, 'utf8')
      .replace(/Where:\s*here/gi, 'Where: hand')
      .replace(/## Actions that need a yes/i, '## Execution exceptions\n- task 1: (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning\n\n## Actions that need a yes')
      .replace(/^(#{2,3}\s+(?:Task\s+)?1\b)/m, '### 2. Second\n- Where: hand\n- Proof: `node -e "process.exit(0)"`\n- Expected: exits 0\n- Write: b.txt\n\n$1');
    writeFileSync(planPathInit, updatedInit);
    execFileSync('git', ['-C', wt, 'add', '-f', changeFile('p1')]);
    execFileSync('git', ['-C', wt, 'commit', '-m', 'hand tasks']);
    passPlanReview(wt, 'p1');

    const p = mkdtempSync(join(tmpdir(), 'govkit-ceiling-'));
    try {
      const bin = join(p, 'bin'); mkdirSync(bin);
      writeFileSync(join(bin, 'paseo'), FAKE_PASEO);
      chmodSync(join(bin, 'paseo'), 0o755);
      writeFileSync(join(bin, 'answers.json'), JSON.stringify({
        'project ls': {out: [{id: 'ws1', name: 'p1', path: wt}]},
        'agent list': {out: []},
        'run': {out: {id: 'a1'}},
        'inspect a1': {out: {id: 'a1', status: 'running', workspacePath: wt}},
      }));
      mkdirSync(join(p, 'govkit'));
      writeFileSync(join(p, 'govkit', 'model-roles.yaml'), 'workers:\n  researcher:\n    model: research/distinct\n    thinking: high\n');
      const env = {PATH: `${bin}:${process.env.PATH}`, XDG_CONFIG_HOME: p};
      const ctx = {repo: wt, kitRoot, env, launcher: launcherFor(env)};
      const autoStart = (_c, t) => [{action: 'execute', target: t.label}];

      assert.throws(() => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', model: 'research/distinct', thinking: 'high', autoStart}), /worker ceiling \(strong-executor\)/);

      // Unapproved model exceeding strong-executor is refused before launch.
      assert.throws(
        () => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', autoStart}),
        /exceeds the worker ceiling/
      );

      // Single-hand --owner flag allows this one hand-over and commits a plan-ledger entry.
      const resOwner = hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', owner: 'approved for task 1', autoStart});
      assert.ok(resOwner.id);
      const ledgerAfterOwner = execFileSync('git', ['-C', wt, 'show', `HEAD:${planLedger('p1')}`], {encoding: 'utf8'});
      assert.match(ledgerAfterOwner, /route: single-hand exception/);
      assert.match(ledgerAfterOwner, /authority: approved for task 1/);
      assert.ok(ledgerAfterOwner.includes(`- hand: ${resOwner.id}`));
      assert.match(ledgerAfterOwner, /- model: claude-bridge\/claude-opus-5-5/);
      assert.match(ledgerAfterOwner, /- effort: high/);
      rmSync(join(wt, '.govkit', 'hand'), {recursive: true, force: true});

      // Without --owner, single-hand entry cannot be replayed.
      assert.throws(
        () => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', autoStart}),
        /exceeds the worker ceiling/
      );

      // Prose-only approval entry is refused.
      const ledgerPath = join(wt, planLedger('p1'));
      const existing = readFileSync(ledgerPath, 'utf8');
      writeFileSync(ledgerPath, `${existing}\n\n---\n\nentry: 98\nkind: approval\nrecord: plan-ledger\nplan: p1\napproved: meaning\ndate: 2026-12-17\nauthority: test\n\nApproved task 1 with claude-bridge/claude-opus-5-5 high.\n`);
      execFileSync('git', ['-C', wt, 'add', '-f', planLedger('p1')]);
      execFileSync('git', ['-C', wt, 'commit', '-m', 'prose-only approval']);
      assert.throws(
        () => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', autoStart}),
        /exceeds the worker ceiling/
      );

      // Structured build-authorizing approval ledger entry with plan.exceptions hash covers task 1 with claude-opus-5-5 high.
      const hashes = hashSections(readFileSync(planPathInit, 'utf8'));
      writeFileSync(ledgerPath, `${existing}\n\n---\n\nentry: 99\nkind: approval\nrecord: plan-ledger\nplan: p1\napproved: meaning\ndate: 2026-12-17\nauthority: yes, approved\n\n## Approved\nartifact: ${changeFile('p1')}\nintent: ${hashes.intent}\nplan.meaning: ${hashes.plan.meaning}\nplan.exceptions: ${hashes.plan.exceptions}\nplan.tasks: ${hashes.plan.tasks}\n\n## Shown to the owner\n- Exception: task 1 on medium.planner (pi, claude-bridge/claude-opus-5-5, high) — needs extra reasoning\n`);
      execFileSync('git', ['-C', wt, 'add', '-f', planLedger('p1')]);
      execFileSync('git', ['-C', wt, 'commit', '-m', 'approve task 1 opus']);

      // Approved task 1 with exact model+effort succeeds.
      const resApproved = hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', autoStart});
      assert.ok(resApproved.id);
      rmSync(join(wt, '.govkit', 'hand'), {recursive: true, force: true});

      // Does not transfer to task 2.
      assert.throws(
        () => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '2', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', autoStart}),
        /exceeds the worker ceiling/
      );

      // Post-approval unapproved task edit is refused.
      const planPath = join(wt, changeFile('p1'));
      writeFileSync(planPath, readFileSync(planPath, 'utf8').replace(/^(#{2,3}\s+(?:Task\s+)?1\b[^\n]*)/m, '$1 edited'));
      execFileSync('git', ['-C', wt, 'add', '-f', changeFile('p1')]);
      execFileSync('git', ['-C', wt, 'commit', '-m', 'unapproved edit to task 1']);
      passPlanReview(wt, 'p1');
      assert.throws(
        () => hand(ctx, {name: 'p1', unit: 'tasks', tasks: '1', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', autoStart}),
        /exceeds the worker ceiling/
      );
    } finally { rmSync(p, {recursive: true, force: true}); }
}));
