// Batch 3 piece B: a withdrawal of a change with no commits, a drafted item read from the drafts folder, the research note, a restart's changed inputs.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {validateEntry, parseLedger, newEntry} from '../../govkit/bin/lib/records.mjs';
import {git, inRepo, ctx, seed, approveIntent, kitRoot as KIT, openChange, route, toMeaning} from './fixtures.mjs';
import {draftsIn} from './flow.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';

const begin = repo => { seed(repo); approveIntent(repo, {name: 'p0'}); start(ctx(repo), {action: 'planning', name: 'p1'}); return openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree; };

test('withdrawn on a change with no commits removes the branch, worktree and drafts, and the words go on the records branch', () => inRepo(repo => {
  const wt = begin(repo), args = {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'No, drop it'};
  assert.match(route(ctx(wt), {...args, check: true}).output, /would remove: the branch change\/p1/);
  const out = route(ctx(wt), args).output;
  assert.match(out, /removed: change\/p1/);
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
  assert.equal(git(repo, 'branch', '--list', 'change/*').trim(), '');
  const entry = parseLedger(git(repo, 'show', 'records:ledger.md')).entries.at(-1);
  assert.match(JSON.stringify(entry), /"withdrawn"/);
  assert.ok(git(repo, 'show', 'records:ledger.md').includes('authority: No, drop it'));
}));

test('withdrawn on a change that holds commits keeps the branch and says how to remove it', () => inRepo(repo => {
  const wt = begin(repo);
  writeFileSync(join(wt, 'x.txt'), 'x\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'work');
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'No'}).output;
  assert.match(out, /kept: change\/p1 and its worktree[^\n]*git branch -D change\/p1/);
  assert.ok(existsSync(wt) && git(repo, 'branch', '--list', 'change/*').includes('change/p1'));
}));

test('a research note is a valid entry kind with its three sections', () => {
  const note = newEntry(KIT, 'research', 'note', {action: 'planning', route: 'next', date: '2026-12-05', session: 's1', base: 'abc1234', summary: 'one line', concerns: 'alpha'})
    .replace(/<[^>]*>/gs, 'x').replace(/^(summary|concerns): x$/gm, '$1: ok');
  assert.ok(/## Question[\s\S]*## What was read[\s\S]*## Answer/.test(note));
  assert.deepEqual(validateEntry(KIT, parseLedger(note).entries[0]).filter(m => /sections|heading/.test(m)), []);
});

test('a restart after commits prints the inputs that changed, a line for the rest; --full prints all', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree;
  start(ctx(wt), {action: 'planning', name: 'p1'});
  writeFileSync(join(wt, 'y.txt'), 'y\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'work');
  const again = start(ctx(wt), {action: 'planning', name: 'p1'}).output;
  assert.match(again, /- Capabilities: unchanged since you were given it/);
  assert.ok(!/^## Capabilities$/m.test(again));
  const full = start(ctx(wt), {action: 'planning', name: 'p1', full: true}).output;
  assert.match(full, /^## Capabilities$/m);
  assert.match(full, /- notes: keeps notes\./);
}));

test('after open, the planning inputs show the drafted item from the drafts folder once it differs from the one first drafted', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'}); start(ctx(repo), {action: 'planning', name: 'p1'});
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree, file = join(draftsIn(wt), 'item.alpha.md');
  assert.ok(existsSync(file));
  writeFileSync(file, readFileSync(file, 'utf8').replace(/\n$/, '\n') + '\nDRAFT-EDIT-MARK\n');
  const out = start(ctx(wt), {action: 'planning', name: 'p1', full: true}).output;
  assert.match(out, /drafted, not yet approved/);
  assert.ok(out.includes('DRAFT-EDIT-MARK'));
}));

test('withdrawn at the meaning stage removes the place (branch, folder, drafts) and records the owner\'s words on the records branch', () => inRepo(repo => {
  const wt = toMeaning(repo), args = {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'No, not now'};
  start(ctx(wt), {action: 'planning', name: 'p1'});
  assert.match(route(ctx(wt), {...args, check: true}).output, /would remove: the branch change\/p1/);
  assert.match(route(ctx(wt), args).output, /removed: change\/p1/);
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
  assert.equal(git(repo, 'branch', '--list', 'change/*').trim(), '');
  assert.ok(git(repo, 'show', 'records:ledger.md').includes('authority: No, not now'));
}));
