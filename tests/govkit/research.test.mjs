// Research entries: whole-token capability matching, listing with a capability filter, and showing by entry number.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, mkdtempSync, rmSync, writeFileSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {matchCapabilities, listResearch, showResearch, dispatchResearch} from '../../govkit/bin/lib/research.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {recordNew} from '../../govkit/bin/lib/record-cmd.mjs';
import {readStart, updateStart} from '../../govkit/bin/lib/target.mjs';
import {inRepo as inHandRepo, ctx as handCtx, begin, drafts, handJson, fakeResearch, cleanup as handCleanup} from './hand-shared.mjs';

const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const KIT = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));
const made = [];
after(() => { handCleanup(); for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
const refused = (fn, code = 'no-such-research') => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (retry-safe):`) && e.exit === 1, `expected ${code}`);

function inRepo(fn) {
  const repo = tmp('kit-research-test-');
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
  return fn(repo);
}

const entry = (n, kind, date, summary, concerns) => `entry: ${n}\nkind: ${kind}\nrecord: research\naction: planning\nroute: pending\ndate: ${date}\nsession: s1\nauthority: none needed\nbase: abc1234\nsummary: ${summary}\nconcerns: ${concerns}\n\n## Answer\nAnswer for entry ${n}.\n`;
const LEDGER = `# Research\n\n---\n\n${entry(1, 'report', '2026-01-02', 'Notes survive', 'notes, review')}\n\n---\n\n${entry(2, 'note', '2026-01-03', 'Other extension', 'notes-extra')}\n\n---\n\n${entry(3, 'report', '2026-01-04', 'Plan research', 'kit-text; starts-show-only-what-is-needed')}\n`;

test('matchCapabilities matches whole tokens, punctuation boundaries and plan/item names', () => {
  assert.equal(matchCapabilities('notes', ['notes']), true, 'exact token');
  assert.equal(matchCapabilities('kit-text, notes; review.', ['notes']), true, 'punctuation boundary');
  assert.equal(matchCapabilities('notes-extra', ['notes']), false, 'partial hyphenated word does not match');
  assert.equal(matchCapabilities('mynotes', ['notes']), false, 'partial word does not match');
  assert.equal(matchCapabilities('starts-show-only-what-is-needed', ['notes'], ['starts-show-only-what-is-needed']), true, 'plan name');
  assert.equal(matchCapabilities('own the alpha item', ['notes'], ['alpha']), true, 'item name');
  assert.equal(matchCapabilities('general research about workflows', ['notes']), false, 'prose without the capability name does not match');
});

test('listResearch lists all entries and filters by capability token', () => inRepo(repo => {
  commitRecords({repo, files: [{path: RESEARCH_FILE, content: LEDGER}], message: 'research'});
  const all = listResearch(repo);
  assert.equal(all.output, '#1  report  2026-01-02  Notes survive\n#2  note  2026-01-03  Other extension\n#3  report  2026-01-04  Plan research\n');
  assert.deepEqual(all.entries.map(e => e.number), [1, 2, 3]);
  const notes = listResearch(repo, {for: 'notes'});
  assert.equal(notes.output, '#1  report  2026-01-02  Notes survive\n');
  assert.deepEqual(notes.entries.map(e => e.number), [1]);
  assert.equal(listResearch(repo, {for: 'missing'}).output, 'none\n');
}));

test('showResearch returns full entry text for one or more numbers and refuses missing or invalid ones', () => inRepo(repo => {
  commitRecords({repo, files: [{path: RESEARCH_FILE, content: LEDGER}], message: 'research'});
  const one = showResearch(repo, ['1']);
  assert.match(one.output, /^entry: 1\n/);
  assert.match(one.output, /## Answer\nAnswer for entry 1\.\n/);
  assert.ok(one.output.endsWith('\n'));
  const many = showResearch(repo, ['1', '3']);
  assert.match(many.output, /entry: 1[\s\S]*\n---\n\nentry: 3[\s\S]*Answer for entry 3\.\n/);
  refused(() => showResearch(repo, ['1', '9']));
  refused(() => showResearch(repo, ['abc']));
  refused(() => showResearch(repo, []));
}));

test('showResearch refuses when there is no research file at all', () => inRepo(repo => {
  refused(() => showResearch(repo, ['1']));
}));

test('CLI research list and show dispatch to the research commands', () => inRepo(repo => {
  commitRecords({repo, files: [{path: RESEARCH_FILE, content: LEDGER}], message: 'research'});
  const cli = (...args) => spawnSync(process.execPath, [KIT, ...args], {cwd: repo, encoding: 'utf8'});
  const all = cli('research', 'list');
  assert.equal(all.status, 0, all.stderr);
  assert.equal(all.stdout, '#1  report  2026-01-02  Notes survive\n#2  note  2026-01-03  Other extension\n#3  report  2026-01-04  Plan research\n');
  const notes = cli('research', 'list', '--for', 'notes');
  assert.equal(notes.status, 0, notes.stderr);
  assert.equal(notes.stdout, '#1  report  2026-01-02  Notes survive\n');
  const one = cli('research', 'show', '1');
  assert.equal(one.status, 0, one.stderr);
  assert.match(one.stdout, /^entry: 1\n/);
  assert.match(one.stdout, /## Answer\nAnswer for entry 1\.\n/);
  const many = cli('research', 'show', '1', '3');
  assert.equal(many.status, 0, many.stderr);
  assert.match(many.stdout, /entry: 1[\s\S]*\n---\n\nentry: 3[\s\S]*Answer for entry 3\.\n/);
  const bad = cli('research', 'list', 'extra');
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /usage: govkit research/);
}));

test('dispatchResearch initializes, fills, submits and hands at position 1 on empty or untouched draft while preserving existing receipts', () => inHandRepo(repo => {
  begin(repo);
  const dir = drafts(repo);
  updateStart(dir, cur => ({...cur, receipts: {...(cur.receipts ?? {}), 'governance-ledger.approval.md': {kind: 'approval', complete: true, sha1: 'keep-me'}}}));
  const {l} = fakeResearch(repo);
  const x = handCtx(repo, {launcher: l, env: {}});
  const r = dispatchResearch(x, {name: 'p1', question: 'Which modules own routing?', where: 'govkit/bin/lib/', concerns: 'routing', budget: 'read routing files and stop'});
  assert.equal(r.pos, 1);
  assert.ok(r.id);
  const ledger = parseLedger(readFileSync(join(dir, 'research.question.md'), 'utf8'));
  assert.equal(ledger.entries.length, 1);
  assert.match(ledger.entries[0].raw, /^summary: Which modules own routing\?$/m);
  assert.match(ledger.entries[0].raw, /^concerns: routing$/m);
  assert.match(ledger.entries[0].raw, /## Where to look\ngovkit\/bin\/lib\//);
  const st = readStart(dir);
  assert.equal(st.receipts['governance-ledger.approval.md']?.sha1, 'keep-me');
  assert.equal(st.receipts['research.question.md']?.complete, true);
  assert.deepEqual(handJson(repo, r.id).numbers, [1]);
}));

test('dispatchResearch appends to non-empty draft, hands exact position and preserves existing entries and receipts', () => inHandRepo(repo => {
  begin(repo);
  const dir = drafts(repo);
  const {l} = fakeResearch(repo);
  const x = handCtx(repo, {launcher: l, env: {}});
  recordNew(x, {name: 'p1', kind: 'question'});
  const r1 = dispatchResearch(x, {name: 'p1', question: 'First question?', where: 'a.mjs'});
  assert.equal(r1.pos, 1);
  // Mark first hand as returned so second hand can launch
  writeFileSync(join(repo, '.govkit', 'hand', r1.id, 'hand.json'), JSON.stringify({...handJson(repo, r1.id), state: 'returned'}));
  updateStart(dir, cur => ({...cur, receipts: {...(cur.receipts ?? {}), 'item.alpha.md': {kind: 'item', complete: true, sha1: 'item-sha'}}}));
  const r2 = dispatchResearch(x, {name: 'p1', question: 'Second question?', where: 'b.mjs'});
  assert.equal(r2.pos, 2);
  const ledger = parseLedger(readFileSync(join(dir, 'research.question.md'), 'utf8'));
  assert.equal(ledger.entries.length, 2);
  assert.match(ledger.entries[0].raw, /First question\?/);
  assert.match(ledger.entries[1].raw, /Second question\?/);
  assert.deepEqual(handJson(repo, r2.id).numbers, [2]);
  assert.equal(readStart(dir).receipts['item.alpha.md']?.sha1, 'item-sha');
}));

test('dispatchResearch includes retry command on launch failure or uncertainty without duplicating the entry', () => inHandRepo(repo => {
  begin(repo);
  const {l} = fakeResearch(repo, {run: {code: 1, err: 'launcher boom'}});
  const x = handCtx(repo, {launcher: l, env: {}});
  assert.throws(
    () => dispatchResearch(x, {name: 'p1', question: 'Will launch fail?', where: 'govkit/'}),
    e => e instanceof Refusal && e.message.includes('question 1 recorded in research.question.md; retry with: govkit hand p1 --unit research --questions 1')
  );
  const ledger = parseLedger(readFileSync(join(drafts(repo), 'research.question.md'), 'utf8'));
  assert.equal(ledger.entries.length, 1);

  const l2 = fakeResearch(repo, {run: {code: 1, err: 'ETIMEDOUT'}}).l;
  const x2 = handCtx(repo, {launcher: l2, env: {}});
  assert.throws(
    () => dispatchResearch(x2, {name: 'p1', question: 'Will launch be uncertain?', where: 'govkit/'}),
    e => e instanceof Refusal && e.message.includes('question 2 recorded in research.question.md; retry with: govkit hand p1 --unit research --questions 2')
  );
  const ledger2 = parseLedger(readFileSync(join(drafts(repo), 'research.question.md'), 'utf8'));
  assert.equal(ledger2.entries.length, 2);
}));

test('CLI research <name> "<question>" enforces options, ownership/refusals, and preserves list/show', () => inHandRepo(repo => {
  const cli = (args, env = process.env) => spawnSync(process.execPath, [KIT, ...args], {cwd: repo, encoding: 'utf8', env});
  const badTimeout = cli(['research', 'p1', 'What?', '--timeout', '10']);
  assert.equal(badTimeout.status, 2);
  assert.match(badTimeout.stderr, /--timeout goes with --wait/);
  const notStarted = cli(['research', 'p1', 'What?', '--where', 'govkit/']);
  assert.equal(notStarted.status, 1);
  assert.match(notStarted.stderr, /^not-started \(retry-safe\):/);
  begin(repo);
  const {l} = fakeResearch(repo);
  mkdirSync(join(repo, '.govkit', 'hand', 'planning-20261204120000'), {recursive: true});
  writeFileSync(join(repo, '.govkit', 'hand', 'planning-20261204120000', 'hand.json'), JSON.stringify({id: 'planning-20261204120000', unit: 'planning', target: 'plan p1', plan: 'p1', state: 'handed-on', handedBy: 'other-session', ref: 'planner-1', title: 'planning · p1', folder: repo}));
  const held = cli(['research', 'p1', 'What?'], {...process.env, PATH: `${dirname(l.cli)}:${process.env.PATH}`, PASEO_AGENT_ID: 'other-session'});
  assert.equal(held.status, 1, held.stderr);
  assert.match(held.stderr, /^planner-holds \(stop\):/);
  const help = cli(['help', 'research']);
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /govkit research <name> "<question>"/);
}));
