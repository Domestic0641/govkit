// Research entries: whole-token capability matching, listing with a capability filter, and showing by entry number.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, writeFileSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {matchCapabilities, listResearch, showResearch} from '../../govkit/bin/lib/research.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';

const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const KIT = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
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
  const bad = cli('research', 'search', 'notes');
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /^research takes list or show, not search/);
  assert.match(bad.stderr, /usage: govkit research list/);
}));
