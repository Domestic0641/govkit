// Standalone `govkit research "<question>"` and unnamed `govkit next` CLI integration tests.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';

const KIT = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };

function makeRepo() {
  const repo = tmp('kit-research-standalone-');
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

function fakePaseo(repo, overrides = {}) {
  const dir = tmp('kit-fake-paseo-');
  const cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE_PASEO);
  chmodSync(cli, 0o755);
  const base = {
    'project ls': {out: []},
    'project create': {out: {projectId: 'p1'}},
    'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]},
    'provider models pi': {out: ['claude-bridge/claude-haiku-5-5', 'claude-bridge/claude-sonnet-5-5', 'claude-bridge/claude-opus-5-5', 'openai-codex/gpt-6.1-terra']},
    run: {out: {id: 'worker-1', cwd: repo}},
    'inspect worker-1': {out: {Status: 'idle', Model: 'claude-bridge/claude-sonnet-5-5', LastUsage: {InputTokens: 20, OutputTokens: 10, CachedTokens: 0}}},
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
    env: (extra = {}) => ({...process.env, PATH: `${dirname(cli)}:${process.env.PATH}`, GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 's1', GOVKIT_LAUNCHER: 'paseo', ...extra}),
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

function writeHand(repo, id, h) {
  writeFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), JSON.stringify(h, null, 2) + '\n');
}

function validReport(repo, id, {summary = 'Routing is owned by action.mjs.', outcome = 'answered', answers = '?'} = {}) {
  const packet = readFileSync(join(repo, '.govkit', 'hand', id, 'packet.md'), 'utf8');
  const m = /## Result to fill\n\n[^\n]*\n\n(`{4,})markdown\n([\s\S]*?)\n\1\n/.exec(packet);
  assert.ok(m, 'packet should include Result to fill skeleton');
  const filled = m[2]
    .replace(/^summary:.*$/m, `summary: ${summary}`)
    .replace(/^outcome:.*$/m, `outcome: ${outcome}`)
    .replace(/^answers:.*$/m, `answers: ${answers}`)
    .replace(/^worker:.*$/m, 'worker: standalone-researcher')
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

test('(a) standalone govkit research "<question>" creates no .govkit/drafts/ and prints worker name + expected time', () => {
  const repo = makeRepo();
  const fp = fakePaseo(repo);
  const res = runCli(repo, ['research', 'Which module owns routing?', '--where', 'govkit/bin/lib/', '--concerns', 'routing'], fp.env());
  assert.equal(res.status, 0, res.stderr);
  assert.equal(existsSync(join(repo, '.govkit', 'drafts')), false);
  const ids = handIds(repo);
  assert.equal(ids.length, 1);
  assert.match(res.stdout, new RegExp(ids[0]));
  assert.match(res.stdout, /worker: research · standalone/);
  const h = readHand(repo, ids[0]);
  assert.equal(h.plan, null);
  assert.equal(h.standalone, true);
  assert.ok(h.expected?.minutes > 0);
});

test('(b) govkit next validates and commits question+report to records:research.md with matching answers:, closes worker, and list/show find them', () => {
  const repo = makeRepo();
  const fp = fakePaseo(repo);
  const disp = runCli(repo, ['research', 'Which module owns routing?', '--concerns', 'routing'], fp.env());
  assert.equal(disp.status, 0, disp.stderr);
  const [id] = handIds(repo);
  validReport(repo, id);

  const next = runCli(repo, ['next'], fp.env());
  assert.equal(next.status, 0, next.stderr);
  assert.match(next.stdout, /#1/);
  assert.match(next.stdout, /#2/);

  const ledger = parseLedger(readRecord(repo, RESEARCH_FILE) ?? '');
  assert.equal(ledger.entries.length, 2);
  assert.equal(ledger.entries[0].number, 1);
  assert.equal(ledger.entries[1].number, 2);
  assert.match(ledger.entries[0].raw, /^kind: question$/m);
  assert.match(ledger.entries[1].raw, /^kind: report$/m);
  assert.match(ledger.entries[1].raw, /^answers: 1$/m);

  const h = readHand(repo, id);
  assert.equal(h.state, 'returned');

  const list = runCli(repo, ['research', 'list', '--for', 'routing'], fp.env());
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /#1  question/);
  assert.match(list.stdout, /#2  report/);

  const show = runCli(repo, ['research', 'show', '1', '2'], fp.env());
  assert.equal(show.status, 0, show.stderr);
  assert.match(show.stdout, /entry: 1/);
  assert.match(show.stdout, /entry: 2/);
});

test('(c) concurrent append to records:research.md before govkit next still maps answers: to the committed question number', () => {
  const repo = makeRepo();
  const fp = fakePaseo(repo);
  const disp = runCli(repo, ['research', 'What owns store commits?', '--concerns', 'store'], fp.env());
  assert.equal(disp.status, 0, disp.stderr);
  const [id] = handIds(repo);
  validReport(repo, id, {summary: 'store.mjs owns commits.'});

  const existing = '# Research\n\n---\n\nentry: 1\nkind: note\nrecord: research\naction: standalone\nroute: standalone\ndate: 2026-12-18\nsession: s0\nauthority: none needed\nbase: abc1234\nsummary: Earlier note\nconcerns: store\n\n## Note\nExisting entry.\n';
  commitRecords({repo, files: [{path: RESEARCH_FILE, content: existing}], message: 'concurrent research append'});

  const next = runCli(repo, ['next'], fp.env());
  assert.equal(next.status, 0, next.stderr);

  const ledger = parseLedger(readRecord(repo, RESEARCH_FILE) ?? '');
  assert.equal(ledger.entries.length, 3);
  assert.equal(ledger.entries[1].number, 2);
  assert.equal(ledger.entries[2].number, 3);
  assert.match(ledger.entries[2].raw, /^answers: 2$/m);
});

test('(d) validateEntry rejection fails without committing to records:research.md', () => {
  const repo = makeRepo();
  const fp = fakePaseo(repo);
  const disp = runCli(repo, ['research', 'Invalid report test?', '--concerns', 'store'], fp.env());
  assert.equal(disp.status, 0, disp.stderr);
  const [id] = handIds(repo);

  // Missing required section and invalid outcome
  writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), 'entry: ?\nkind: report\nrecord: research\naction: standalone\nroute: pending\ndate: 2026-12-18\nsession: s1\nauthority: none needed\nbase: abc1234\nsummary: Bad report\nanswers: ?\noutcome: invalid-outcome\nworker: w\n\n## Answer\n<placeholder>\n');

  const next = runCli(repo, ['next'], fp.env());
  assert.equal(next.status, 0, next.stderr);
  assert.equal(readRecord(repo, RESEARCH_FILE), null);
  const h = readHand(repo, id);
  assert.equal(h.state, 'failed');
  assert.notEqual(h.passed, true);
});

test('(e) govkit status and govkit next --timed handle standalone hands without null interpolation, partial commits, or disturbing a plan hand', () => {
  const repo = makeRepo();
  const fp = fakePaseo(repo, {
    'inspect worker-1': {out: {Status: 'running', Model: 'claude-bridge/claude-sonnet-5-5', LastUsage: {InputTokens: 5, OutputTokens: 5, CachedTokens: 0}}},
  });
  const disp = runCli(repo, ['research', 'Still running question?', '--concerns', 'routing'], fp.env());
  assert.equal(disp.status, 0, disp.stderr);
  const [id] = handIds(repo);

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

  const st = runCli(repo, ['status'], fp.env());
  assert.equal(st.status, 0, st.stderr);
  assert.doesNotMatch(st.stdout, /\bnull\b/);

  const timed = runCli(repo, ['next', '--timed'], fp.env());
  assert.equal(timed.status, 0, timed.stderr);
  assert.doesNotMatch(timed.stdout, /\bnull\b/);
  assert.equal(readRecord(repo, RESEARCH_FILE), null);
  assert.equal(readHand(repo, planHandId).state, 'running');
  assert.equal(readHand(repo, id).state, 'running');
});

test('(f) 2-positional plan-scoped govkit research <name> "<question>" still routes to the plan checkout and refuses if not started', () => {
  const repo = makeRepo();
  const fp = fakePaseo(repo);
  const res = runCli(repo, ['research', 'my-plan', 'What is this plan about?', '--where', 'govkit/'], fp.env());
  assert.equal(res.status, 1);
  assert.match(res.stderr, /^not-started \(retry-safe\):/);
  const help = runCli(repo, ['help', 'research'], fp.env());
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /govkit research <name> "<question>"/);
});
