// Standalone `govkit research "<question>"` and unnamed `govkit next`: the cases call the library in process with a fake Paseo and the stand-in watcher;
// one smoke case runs the command itself.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {researchIndex, readResearch} from '../../govkit/bin/lib/store.mjs';
import {researchFile} from '../../govkit/bin/lib/paths.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {stopWatcherOf} from '../../govkit/bin/lib/hand-takein.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {next} from '../../govkit/bin/lib/milestones.mjs';
import {dispatchResearch, listResearch, showResearch} from '../../govkit/bin/lib/research.mjs';
import {handCheck, status} from '../../govkit/bin/lib/hand-workers.mjs';
import {inRepo, ctx as handCtx, fakeResearch, cleanup as handCleanup, handJson as readHand} from './hand-shared.mjs';

const KIT = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { handCleanup(); for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };

// The session of these cases: the fake Paseo, a session in the environment, and a watcher that starts nothing.
// The research entries on the records branch, one per file, by number.
const filed = repo => readResearch(repo, researchIndex(repo).map(x => x.n)).map(x => parseLedger(x.text).entries[0]);
const SESSION = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 's1', GOVKIT_LAUNCHER: 'paseo'};
const setup = (repo, over) => { const f = fakeResearch(repo, over); return {...f, x: handCtx(repo, {launcher: f.l, env: SESSION})}; };
// What the command prints for `govkit next` and for `govkit status`: the check of the workers, then the verb's own output.
const nextOut = (x, {timed = false} = {}) => handCheck(x, {name: undefined, standaloneOnly: true, verb: 'next', timed}).output + next(x, {name: undefined}).output;
const statusOut = x => handCheck(x, {name: undefined, verb: 'status', timed: false}).output + status(x).output;
const refusedWith = (fn, re) => assert.throws(fn, e => e instanceof Refusal && e.exit === 1 && re.test(e.message));

// The command itself, for the smoke case. A smoke run with a session starts a real watcher, which the case stops.
function stopWatchers(repo) {
  const d = join(repo, '.govkit', 'hand');
  if (!existsSync(d)) return;
  for (const id of readdirSync(d)) { try { stopWatcherOf(JSON.parse(readFileSync(join(d, id, 'hand.json'), 'utf8'))); } catch { /* no record */ } }
}
const FAKE_PASEO = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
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
function cliEnv(repo) {
  const dir = tmp('kit-fake-paseo-'), cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE_PASEO); chmodSync(cli, 0o755);
  writeFileSync(join(dir, 'answers.json'), JSON.stringify({
    'project ls': {out: []}, 'project create': {out: {projectId: 'p1'}},
    'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]},
    'provider models pi': {out: ['claude-bridge/claude-haiku-5-5', 'claude-bridge/claude-sonnet-5-5', 'claude-bridge/claude-opus-5-5']},
    run: {out: {id: 'worker-1', cwd: repo}},
    'inspect worker-1': {out: {Status: 'idle', Model: 'claude-bridge/claude-haiku-5-5', LastUsage: {InputTokens: 20, OutputTokens: 10, CachedTokens: 0}}},
    'schedule ls': {out: []}, 'schedule create': {out: {id: 'sched-1'}}, 'schedule rm': {out: {}},
  }));
  return {...process.env, XDG_CONFIG_HOME: join(import.meta.dirname, '../govkit/host-config'), PATH: `${dirname(cli)}:${process.env.PATH}`, ...SESSION};
}
const runCli = (repo, args, env) => spawnSync(process.execPath, [KIT, ...args], {cwd: repo, encoding: 'utf8', env});
function cliRepo(t) {
  const repo = tmp('kit-research-standalone-');
  t.after(() => stopWatchers(repo));
  git(repo, 'init', '-q', '-b', 'main'); git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
  return repo;
}

function handIds(repo) {
  const d = join(repo, '.govkit', 'hand');
  if (!existsSync(d)) return [];
  return readdirSync(d).filter(x => existsSync(join(d, x, 'hand.json')));
}
function writeHand(repo, id, h) { writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify(h, null, 2) + '\n'); }

function validReport(repo, id, {summary = 'Routing is owned by action.mjs.', outcome = 'answered', answers = '?'} = {}) {
  const packet = readFileSync(join(repo, '.govkit', 'hand', id, 'packet.md'), 'utf8');
  const m = /## Result to fill\n\n[^\n]*\n\n(`{4,})markdown\n([\s\S]*?)\n\1\n/.exec(packet);
  assert.ok(m, 'packet should include Result to fill skeleton');
  const filled = m[2]
    .replace(/^summary:.*$/m, `summary: ${summary}`)
    .replace(/^outcome:.*$/m, `outcome: ${outcome}`)
    .replace(/^answers:.*$/m, `answers: ${answers}`)
    .replace(/^worker:.*$/m, 'worker: standalone-executor')
    .replace(/^## Answer$/m, '## Answer\nRouting lives in govkit/bin/lib/action.mjs.')
    .replace(/^## Repository surfaces$/m, '## Repository surfaces\ngovkit/bin/lib/action.mjs')
    .replace(/^## External sources$/m, '## External sources\nnone')
    .replace(/^## What this changes$/m, '## What this changes\nnothing')
    .replace(/^## Supersedes$/m, '## Supersedes\nnone')
    .replace(/^## Evidence$/m, '## Evidence\nRead govkit/bin/lib/action.mjs.')
    .replace(/^## Not checked$/m, '## Not checked\nNothing else.')
    .replace(/^## What could be improved$/m, '## What could be improved\nnone')
    .replace(/^## Findings$/m, '## Findings\nnone');
  writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), filled + '\n');
}

test('(a) standalone govkit research creates no drafts and prints worker name and time; (b) govkit next validates and commits question+report to records:research/<n>-<slug>.md with matching answers:, closes worker, and list/show find them', () => inRepo(repo => {
  const {x} = setup(repo);
  const r = dispatchResearch(x, {question: 'Which module owns routing?', where: 'govkit/bin/lib/', concerns: 'routing'}), {id} = r;
  assert.equal(existsSync(join(repo, '.govkit', 'drafts')), false, 'no drafts folder');
  assert.deepEqual(handIds(repo), [id]);
  assert.match(r.output, new RegExp(id));
  assert.match(r.output, /worker: research · standalone/);
  assert.match(r.output, /^expected: [\d.]+ minutes \(.+\)$/m);
  const h = readHand(repo, id);
  assert.deepEqual([h.plan, h.standalone, h.expected?.minutes > 0], [null, true, true]);
  validReport(repo, id);

  const out = nextOut(x);
  assert.match(out, /#1/);
  assert.match(out, /#2/);

  const entries = filed(repo);
  assert.equal(entries.length, 2);
  assert.deepEqual(researchIndex(repo).map(x => x.path), ['research/1-which-module-owns-routing.md', `research/2-${researchFile(2, header(entries[1].raw).summary).slice(11, -3)}.md`]);
  assert.equal(entries[0].number, 1);
  assert.equal(entries[1].number, 2);
  assert.match(entries[0].raw, /^kind: question$/m);
  assert.match(entries[1].raw, /^kind: report$/m);
  assert.match(entries[1].raw, /^answers: 1$/m);

  assert.equal(readHand(repo, id).state, 'returned');

  const list = listResearch(repo, {for: 'routing'});
  assert.match(list.output, /#1  question/);
  assert.match(list.output, /#2  report/);

  const show = showResearch(repo, ['1', '2']);
  assert.match(show.output, /entry: 1/);
  assert.match(show.output, /entry: 2/);
}));

test('(d) validateEntry rejection fails without committing to records:research/', () => inRepo(repo => {
  const {x} = setup(repo);
  const {id} = dispatchResearch(x, {question: 'Invalid report test?', concerns: 'store'});

  // Missing required section and invalid outcome
  writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), 'entry: ?\nkind: report\nrecord: research\naction: standalone\nroute: pending\ndate: 2026-12-18\nsession: s1\nauthority: none needed\nbase: abc1234\nsummary: Bad report\nanswers: ?\noutcome: invalid-outcome\nworker: w\n\n## Answer\n<placeholder>\n');

  nextOut(x);
  assert.deepEqual(researchIndex(repo), []);
  const h = readHand(repo, id);
  assert.equal(h.state, 'failed');
  assert.notEqual(h.passed, true);
}));

test('(e) govkit status and govkit next --timed handle standalone hands without null interpolation, partial commits, or disturbing a plan hand', () => inRepo(repo => {
  const {x} = setup(repo, {inspect: {out: {Status: 'running', cwd: repo, LastUsage: {CostUsd: 0.01}}}});
  const {id} = dispatchResearch(x, {question: 'Still running question?', concerns: 'routing'});

  // Seed an active plan hand alongside the standalone hand to ensure unnamed next does not disturb it.
  const planHandId = 'tasks-20261218000001';
  mkdirSync(join(repo, '.govkit', 'hand', planHandId), {recursive: true});
  writeHand(repo, planHandId, {
    id: planHandId,
    unit: 'tasks',
    plan: 'other-plan',
    target: 'plan other-plan',
    state: 'running',
    ref: 'plan-worker-1',
    started: new Date().toISOString(),
    expected: {minutes: 20, label: '20 min'},
  });

  assert.doesNotMatch(statusOut(x), /\bnull\b/);
  assert.doesNotMatch(nextOut(x, {timed: true}), /\bnull\b/);
  assert.deepEqual(researchIndex(repo), []);
  assert.equal(readHand(repo, planHandId).state, 'running');
  assert.equal(readHand(repo, id).state, 'running');
}));

test('smoke: the command dispatches a standalone question and a later `govkit next` commits it', t => {
  const repo = cliRepo(t), env = cliEnv(repo);
  const disp = runCli(repo, ['research', 'Which module owns routing?', '--concerns', 'routing'], env);
  assert.equal(disp.status, 0, disp.stderr);
  const [id] = handIds(repo);
  assert.match(disp.stdout, new RegExp(id));
  assert.match(disp.stdout, /worker: research · standalone/);
  validReport(repo, id);
  const nxt = runCli(repo, ['next'], env);
  assert.equal(nxt.status, 0, nxt.stderr);
  assert.match(nxt.stdout, /#1/);
  assert.equal(filed(repo).length, 2);
  assert.equal(readHand(repo, id).state, 'returned');
});

test('standalone research runs on executor by default and on strong-executor with --why', () => inRepo(repo => {
  const {x} = setup(repo);
  const def = dispatchResearch(x, {question: 'Default executor question?'});
  const defHand = readHand(repo, def.id);
  assert.equal(defHand.profile, 'executor');
  assert.equal(defHand.model, 'claude-bridge/claude-haiku-5-5');

  writeHand(repo, def.id, {...defHand, state: 'returned'});
  const strong = dispatchResearch(x, {question: 'Hard synthesis question?', profile: 'strong-executor', why: 'cross-module trace'});
  const strongHand = readHand(repo, strong.id);
  assert.equal(strongHand.profile, 'strong-executor');
  assert.equal(strongHand.model, 'claude-bridge/claude-sonnet-5-5');
  assert.match(strongHand.profileWhy, /cross-module trace/);
  const qText = readFileSync(join(repo, '.govkit', 'hand', strong.id, 'question.md'), 'utf8');
  assert.match(qText, /^## Handed to\n[\s\S]*^Profile: strong-executor: cross-module trace$/m);
}));

const header = raw => Object.fromEntries(parseLedger(raw).entries[0].header.map(({key, value}) => [key, value]));

test('govkit status hides workers filed more than 7 days ago unless --all, and says how many it hid', () => inRepo(repo => {
  const {x} = setup(repo);
  const old = new Date(Date.now() - 30 * 86400000).toISOString(), now = new Date().toISOString();
  for (const [id, started] of [['tasks-20261101000001', old], ['tasks-20261221000002', now]]) {
    mkdirSync(join(repo, '.govkit', 'hand', id), {recursive: true});
    writeHand(repo, id, {id, unit: 'tasks', plan: 'p1', target: 'plan p1', state: 'returned', taken: true, ref: `ref-${id}`, started, ended: started, model: 'm'});
  }
  const short = status(x).output, all = status(x, {all: true}).output;
  assert.match(short, /tasks-20261221000002/);
  assert.doesNotMatch(short, /tasks-20261101000001/);
  assert.match(short, /1 older worker hidden.*govkit status --all/);
  assert.match(all, /tasks-20261101000001/);
  assert.doesNotMatch(all, /hidden/);
}));

test('the hand record is on disk before the watcher starts, so the watcher never reads a missing or half-written record', () => inRepo(repo => {
  const f = fakeResearch(repo), seen = [];
  const startWatcher = ({repo: at, id}) => { const file = join(at, '.govkit', 'hand', id, 'hand.json'); seen.push(existsSync(file) && JSON.parse(readFileSync(file, 'utf8')).id === id); return `fake-watcher-${id}`; };
  const x = handCtx(repo, {launcher: f.l, env: SESSION, startWatcher});
  const {id} = dispatchResearch(x, {question: 'Is the record written first?', concerns: 'routing'});
  assert.deepEqual(seen, [true]);
  assert.equal(readHand(repo, id).watcher.ref, `fake-watcher-${id}`, 'the watcher reference is added after it starts');
}));
