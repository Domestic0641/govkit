// bin/migrate-records.mjs: items, purposes, follow-ups (and requirements files) from the old layout to the new, in one commit.
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {git as gitRaw, commitFiles, readAt, listAt} from '../../govkit/bin/lib/git-store.mjs';
import {footEntry} from '../../govkit/bin/lib/foot.mjs';
import {parseItem, checkItem, parseRequirements} from '../../govkit/bin/lib/plan.mjs';
import {migrate, scenarioName, convertItem, convertPurpose, convertFollowUp, convertRequirements, SEE_WHY} from '../../govkit/bin/migrate-records.mjs';
import {inRepo, git} from './fixtures.mjs';

const HEAD = (kind, record, extra = '') => `entry: 1\nkind: ${kind}\nrecord: ${record}\naction: planning\nroute: intent approved\ndate: 2026-01-01\nsession: s0\nauthority: yes\nbase: none\nsummary: Notes are searched\n${extra}`;
const OLD_ITEM = `${HEAD('item', 'items', 'status: wanted\nnote:\n')}
## Outcome
Notes can be searched.
It works by word.

## Leaves out
Sync.

## Depends on
none

## Capability: notes

### add · Notes can be searched
Searching finds notes by a word.

- When a note holds "milk" and \`find milk\` runs, then the note is printed.
- When a note holds "milk" and nothing else matches, then it is the only one printed.

### change R1 · Notes survive a restart
Notes are kept in a file.

- When a note is added and the terminal is closed, then \`list\` shows it.

### remove R3 · Old thing
Because it is no longer wanted.

## Follow-ups taken up
none
`;
const OLD_PURPOSE = `# Capability: notes

## Purpose

- **What it is:** keeps notes
  for the owner.
- **Why it exists:** the owner forgets.
`;
const OLD_FOLLOW = `${HEAD('follow-up', 'follow-ups', 'for: notes\nseen-in: p1\nstatus: open\nnote:\n')}
## Why it matters
It does.

## What was seen
Something.
`;
const OLD_REQS = `# notes

## Storage

### R1 · Notes survive a restart
Notes are kept in a file.

- When a note is added and the terminal is closed, then \`list\` shows it.

(plan \`seed\`)

### R2 · Old thing (removed)
(plan \`tidy\`)
`;
const files = [{path: 'items/alpha.md', content: OLD_ITEM}, {path: 'capabilities/notes/purpose.md', content: OLD_PURPOSE}, {path: 'follow-ups/f1.md', content: OLD_FOLLOW}];
const seedOld = repo => { git(repo, 'checkout', '-q', '-b', 'tmp'); commitFiles({repo, branch: 'records', files, message: 'old layout'}); git(repo, 'checkout', '-q', 'main'); };
const count = repo => git(repo, 'rev-list', '--count', 'records').trim();

test('scenarioName: the first words of the WHEN, at most six, unique', () => {
  const used = new Set();
  assert.equal(scenarioName('a note holds "milk" and `find milk` runs', used), 'A note holds milk and find');
  assert.equal(scenarioName('a note holds "milk" and `find milk` runs', used), 'A note holds milk and find 2');
  assert.equal(scenarioName('', used), 'Scenario');
  assert.ok(scenarioName('one two three four five six seven eight').split(' ').length <= 6);
});
test('convertItem: Why keeps the old Outcome, the foot keeps the header, every block and scenario is there', () => {
  const {text} = convertItem(OLD_ITEM), e = footEntry(text), it = parseItem(e.body);
  assert.ok(text.startsWith('# Notes are searched\n\n## Why\nNotes can be searched.\nIt works by word.\n\n## What changes\n' + SEE_WHY + '\n\n## Why this is the least\n' + SEE_WHY + '\n\n## Not included\nSync.\n'));
  assert.deepEqual(e.header.map(h => h.key), ['entry', 'kind', 'record', 'action', 'route', 'date', 'session', 'authority', 'base', 'summary', 'status', 'note']);
  assert.deepEqual(it.capabilities[0].ops.map(o => [o.op, o.n, o.name, o.scenarios?.length]), [['add', undefined, 'Notes can be searched', 2], ['change', 1, 'Notes survive a restart', 1], ['remove', 3, 'Old thing', undefined]]);
  const sc = it.capabilities[0].ops[0].scenarios;
  assert.equal(sc[0].name, 'A note holds milk and find');
  assert.notEqual(sc[0].name, sc[1].name);
  assert.deepEqual(sc[0].then, ['the note is printed']);
  // a converted record is an older one: it has no Contributes to or You will see, and is not re-checked until drafted again
  assert.deepEqual(checkItem(it, {id: 'alpha', capabilities: ['notes'], requirementsOf: () => [{n: 1, name: 'Notes survive a restart'}, {n: 3, name: 'Old thing'}]}).filter(m => !/Contributes to|You will see/.test(m)), []);
  assert.throws(() => convertItem(text), /not in the old layout/, 'a converted item is not converted again');
});
test('convertPurpose, convertFollowUp and convertRequirements', () => {
  const p = convertPurpose(OLD_PURPOSE, {name: 'notes', date: '2026-02-02'}).text, pe = footEntry(p);
  assert.ok(p.startsWith('# notes\n\n## Purpose\n'));
  assert.equal(pe.header.find(h => h.key === 'summary').value, 'keeps notes for the owner.');
  assert.equal(pe.header.find(h => h.key === 'date').value, '2026-02-02');
  const f = convertFollowUp(OLD_FOLLOW).text;
  assert.ok(f.startsWith('# Notes are searched\n\n## Why it matters\nIt does.\n'));
  assert.equal(footEntry(f).header.find(h => h.key === 'status').value, 'open');
  const r = convertRequirements(OLD_REQS).text, q = parseRequirements(r).requirements;
  assert.ok(r.startsWith('# notes\n\n## Requirements\n\n### Requirement: Notes survive a restart (R1)\n'));
  assert.deepEqual(q.map(x => [x.n, x.name, x.removed, x.plan]), [[1, 'Notes survive a restart', false, 'seed'], [2, 'Old thing', true, 'tidy']]);
  assert.equal(q[0].scenarios[0].name, 'A note is added and the');
});
test('migrate: one commit for every item, purpose and follow-up; a second run commits nothing', () => inRepo(repo => {
  seedOld(repo);
  const before = count(repo), log = [];
  const r = migrate({repo, log: l => log.push(l)});
  assert.deepEqual(r.changed.sort(), ['capabilities/notes/purpose.md', 'follow-ups/f1.md', 'items/alpha.md']);
  assert.equal(r.committed, true);
  assert.equal(Number(count(repo)), Number(before) + 1, 'one commit');
  const tip = git(repo, 'rev-parse', 'records').trim();
  for (const p of r.changed) assert.ok(footEntry(readAt(repo, tip, p)), p);
  assert.equal(git(repo, 'status', '--porcelain').trim(), '', 'the checkout is untouched');
  const again = migrate({repo, log: l => log.push(l)});
  assert.deepEqual(again.changed, []);
  assert.equal(again.committed, false);
  assert.equal(git(repo, 'rev-parse', 'records').trim(), tip, 'a second run does not move the branch');
}));
test('migrate --dry-run: writes the converted files to a folder and commits nothing', () => inRepo(repo => {
  seedOld(repo);
  const tip = git(repo, 'rev-parse', 'records').trim(), out = join(repo, '..', `migrated-${Date.now()}`), log = [];
  const r = migrate({repo, dryRun: true, out, log: l => log.push(l)});
  assert.equal(git(repo, 'rev-parse', 'records').trim(), tip);
  assert.ok(existsSync(join(out, 'items/alpha.md')) && existsSync(join(out, 'capabilities/notes/purpose.md')) && existsSync(join(out, 'follow-ups/f1.md')));
  assert.ok(footEntry(readFileSync(join(out, 'items/alpha.md'), 'utf8')));
  assert.ok(log.some(l => /3 files to rewrite \(1 item, 1 purpose, 1 follow-up\)/.test(l)), log.join('|'));
  assert.deepEqual(r.failed, []);
  gitRaw(repo, ['worktree', 'prune'], {soft: true});
}));
test('migrate: a file it cannot convert is reported and nothing is committed', () => inRepo(repo => {
  seedOld(repo);
  commitFiles({repo, branch: 'records', files: [{path: 'items/broken.md', content: 'entry: 1\nkind: item\n\n## Outcome\nno summary\n'}], message: 'broken'});
  const tip = git(repo, 'rev-parse', 'records').trim(), log = [];
  const r = migrate({repo, log: l => log.push(l)});
  assert.equal(r.committed, false);
  assert.equal(r.failed.length, 1);
  assert.match(r.failed[0], /^items\/broken\.md: /);
  assert.equal(git(repo, 'rev-parse', 'records').trim(), tip);
}));
test('migrate --requirements: rewrites capabilities/<name>.md in the checkout, unstaged', () => inRepo(repo => {
  seedOld(repo);
  git(repo, 'checkout', '-q', 'main');
  execRequirements(repo);
  const r = migrate({repo, requirements: true, log: () => {}});
  assert.ok(r.committed);
  const text = readFileSync(join(repo, 'capabilities/notes.md'), 'utf8');
  assert.ok(text.startsWith('# notes\n\n## Requirements\n'));
  assert.match(git(repo, 'status', '--porcelain'), /^ M capabilities\/notes\.md$/m, 'changed, not staged');
}));
function execRequirements(repo) {
  gitRaw(repo, ['checkout', '-q', 'main'], {soft: true});
  const {mkdirSync, writeFileSync} = process.getBuiltinModule('node:fs');
  mkdirSync(join(repo, 'capabilities'), {recursive: true});
  writeFileSync(join(repo, 'capabilities/notes.md'), OLD_REQS);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'requirements');
}
const ctxOf = names => ({names, seen: new Set(), errors: [], named: 0, fallback: []});
test('names: a given name is used, the rest fall back to the first words; bad names and strays are errors', () => {
  const c = ctxOf({'Notes can be searched': ['A word that matches']});
  const it = parseItem(footEntry(convertItem(OLD_ITEM, c).text).body);
  assert.deepEqual(it.capabilities[0].ops[0].scenarios.map(s => s.name), ['A word that matches', 'A note holds milk and nothing']);
  assert.deepEqual([c.named, c.fallback.length, c.errors.length], [1, 2, 1], 'one name for two scenarios is reported');
  const r = ctxOf({'Notes survive a restart': ['A restart']});
  assert.equal(parseRequirements(convertRequirements(OLD_REQS, r).text).requirements[0].scenarios[0].name, 'A restart');
  assert.deepEqual(r.errors, []);
  assert.equal(ctxOf({}).errors.length, 0);
  const bad = ctxOf({'Notes survive a restart': ['A: restart'], 'Nothing': []});
  convertRequirements(OLD_REQS, bad);
  assert.equal(bad.errors.length, 1);
  assert.ok(!bad.seen.has('Nothing'));
  const dup = ctxOf({'Notes can be searched': ['Same', 'same']});
  convertItem(OLD_ITEM, dup);
  assert.match(dup.errors[0], /used twice/);
});
test('migrate --names: a map entry that matches nothing is an error and nothing is committed', () => inRepo(repo => {
  seedOld(repo);
  const tip = git(repo, 'rev-parse', 'records').trim();
  assert.throws(() => migrate({repo, names: {'items/alpha.md': {'No such requirement': ['x']}, 'items/none.md': {}}, log: () => {}}), /items\/alpha\.md: No such requirement: no requirement[\s\S]*items\/none\.md: no such record/);
  assert.equal(git(repo, 'rev-parse', 'records').trim(), tip);
  const log = [];
  migrate({repo, names: {'items/alpha.md': {'Notes can be searched': ['One', 'Two']}}, log: l => log.push(l)});
  assert.ok(log.some(l => /2 scenarios named from the map, 1 by their first words/.test(l)), log.join('|'));
  assert.match(readAt(repo, git(repo, 'rev-parse', 'records').trim(), 'items/alpha.md'), /Scenario: Two/);
}));
