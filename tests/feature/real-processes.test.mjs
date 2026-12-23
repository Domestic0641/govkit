// Feature set: these cases start real processes and wait on the real clock, so they run when covered code changes
// (`node --test "tests/feature/*.test.mjs"`) and at a release, not in the everyday run.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {stopWatcherOf} from '../../govkit/bin/lib/hand-takein.mjs';
import {refOwner, startWorker, workerState, lastWords} from '../../govkit/bin/lib/launch.mjs';

const KIT = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };

// These tests run the command as its own process with a session, so it starts a real watcher; each test stops every watcher its repository started.
function stopWatchers(repo) {
  const d = join(repo, '.govkit', 'hand');
  if (!existsSync(d)) return;
  for (const id of readdirSync(d)) { try { stopWatcherOf(JSON.parse(readFileSync(join(d, id, 'hand.json'), 'utf8'))); } catch { /* no record */ } }
}

function makeRepo(t) {
  const repo = tmp('kit-research-standalone-');
  t.after(() => stopWatchers(repo));
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.name', 'Test');
  git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n');
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', 'first');
  return repo;
}

const FAKE_PASEO = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'answers.json'), 'utf8'));
for (let n = argv.length; n > 0; n--) {
  const a = answers[argv.slice(0, n).join(' ')];
  if (!a) continue;
  if (a.out !== undefined) process.stdout.write(typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
  process.exit(a.code ?? 0);
}
process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n');
process.exit(2);
`;

function writeHostModelRoles() {
  const xdg = tmp('kit-xdg-');
  const dir = join(xdg, 'govkit');
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'model-roles.yaml'), [
    'version: 1',
    'tiers:',
    '  low:',
    '    planner:',
    '      provider: pi',
    '      model: claude-bridge/claude-haiku-5-5',
    '      thinking: low',
    '    reviewer:',
    '      provider: pi',
    '      model: claude-bridge/claude-haiku-5-5',
    '      thinking: low',
    '  medium:',
    '    planner:',
    '      provider: pi',
    '      model: claude-bridge/claude-sonnet-5-5',
    '      thinking: medium',
    '    reviewer:',
    '      provider: pi',
    '      model: claude-bridge/claude-sonnet-5-5',
    '      thinking: medium',
    '  high:',
    '    planner:',
    '      provider: pi',
    '      model: claude-bridge/claude-opus-5-5',
    '      thinking: high',
    '    reviewer:',
    '      provider: pi',
    '      model: claude-bridge/claude-opus-5-5',
    '      thinking: high',
    'workers:',
    '  executor:',
    '    provider: pi',
    '    model: claude-bridge/claude-haiku-5-5',
    '    thinking: medium',
    '  strong-executor:',
    '    provider: pi',
    '    model: claude-bridge/claude-sonnet-5-5',
    '    thinking: high',
    'roles:',
    '  live-check:',
    '    default:',
    '      provider: pi',
    '      model: claude-bridge/claude-haiku-5-5',
    '      thinking: low',
    '',
  ].join('\n'));
  return xdg;
}

function fakePaseo(repo, overrides = {}) {
  const dir = tmp('kit-fake-paseo-');
  const xdg = writeHostModelRoles();
  const cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE_PASEO);
  chmodSync(cli, 0o755);
  const base = {
    'project ls': {out: []},
    'project create': {out: {projectId: 'p1'}},
    'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]},
    'provider models pi': {out: ['claude-bridge/claude-haiku-5-5', 'claude-bridge/claude-sonnet-5-5', 'claude-bridge/claude-opus-5-5', 'openai-codex/gpt-6.1-terra']},
    run: {out: {id: 'worker-1', cwd: repo}},
    'inspect worker-1': {out: {Status: 'idle', Model: 'claude-bridge/claude-haiku-5-5', LastUsage: {InputTokens: 20, OutputTokens: 10, CachedTokens: 0}}},
    'agent close': {out: {}},
    'agent rm': {out: {}},
    'schedule ls': {out: []},
    'schedule create': {out: {id: 'sched-1'}},
    'schedule rm': {out: {}},
    ...overrides,
  };
  writeFileSync(join(dir, 'answers.json'), JSON.stringify(base));
  return {
    cli,
    set: more => writeFileSync(join(dir, 'answers.json'), JSON.stringify({...base, ...more})),
    env: (extra = {}) => ({...process.env, XDG_CONFIG_HOME: xdg, PATH: `${dirname(cli)}:${process.env.PATH}`, GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 's1', GOVKIT_LAUNCHER: 'paseo', ...extra}),
  };
}

const runCli = (repo, args, env) => spawnSync(process.execPath, [KIT, ...args], {cwd: repo, encoding: 'utf8', env});

function handIds(repo) {
  const d = join(repo, '.govkit', 'hand');
  if (!existsSync(d)) return [];
  return readdirSync(d).filter(x => existsSync(join(d, x, 'hand.json')));
}

function readHand(repo, id) {
  return JSON.parse(readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'));
}


test('a start hands the command-line form of pi none of the caller\'s workspace, session or pi settings', async t => {
  const env = {PASEO_HOME: '/tmp/paseo-home', PASEO_AGENT_ID: 'caller', PASEO_WORKSPACE_ID: 'caller-ws', PI_MODEL: 'a/m', PI_REASONING_LEVEL: 'high', GOVKIT_TEST_KEEP: 'kept'};
  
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

test('the default context starts a real watcher process that is owned and alive, and stopping it leaves it gone', t => {
  const repo = makeRepo(t);
  const fp = fakePaseo(repo, {'inspect worker-1': {out: {Status: 'running', Model: 'claude-bridge/claude-haiku-5-5', LastUsage: {InputTokens: 5, OutputTokens: 5, CachedTokens: 0}}}});
  const res = runCli(repo, ['research', 'Is the watcher real?', '--concerns', 'routing'], fp.env());
  assert.equal(res.status, 0, res.stderr);
  const [id] = handIds(repo);
  const h = readHand(repo, id), ref = h.watcher?.ref;
  t.after(() => stopWatcherOf(h));
  assert.equal(typeof ref, 'string', 'the watcher was started');
  assert.equal(refOwner(ref), 'owned', 'the reference names a live process this command started');
  assert.equal(stopWatcherOf(h), true, 'the stop signal is sent');
  for (let i = 0; i < 40 && refOwner(ref) !== 'gone'; i++) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
  assert.equal(refOwner(ref), 'gone', 'the watcher process is gone');
});
