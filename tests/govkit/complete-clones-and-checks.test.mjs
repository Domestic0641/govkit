// The route `completion … accepted` and what `start completion` shows (docs/completion.md), on scratch repositories in the OS
// temp folder. No launcher: the real `paseo` and `pi` are never called.
// This file: clones and remotes, items changed after a review, the policy read at the merge base, record new, and the project check.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {recordSubmit, recordNew} from '../../govkit/bin/lib/record-cmd.mjs';
import {start, next, draftPlan as openPlan} from '../../govkit/bin/lib/action.mjs';
import {defaultOrHead} from '../../govkit/bin/lib/inputs.mjs';
import {accepted as acceptedRoute} from '../../govkit/bin/lib/complete.mjs';
import {items as itemsView} from '../../govkit/bin/lib/items.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, read, fill, seed, approveIntent, checked, REQS, route, rateStartingItems} from './fixtures.mjs';
import {openAndPlan, passPlanReview, draftsIn, add, change, planFor, toCompletion, readyCompletion, accept, finish, tipOf} from './flow.mjs';
import {tmp, commitOnMain, ITEMS, reviewed, state, throwsWith, BALANCED, bareOrigin, cleanup} from './complete-shared.mjs';

after(cleanup);

test('default-behind: origin has commits the local default lacks; after a fast-forward pull the route succeeds', () => inRepo(repo => {
  let bare;
  const wt = reviewed(repo, {config: BALANCED, origin: r => { bare = bareOrigin(r); }}); readyCompletion(wt);
  const other = tmp('kit-complete-other-');
  execFileSync('git', ['clone', '-q', '-b', 'main', bare, other]);
  git(other, 'config', 'user.name', 'O'); git(other, 'config', 'user.email', 'o@example.com');
  writeFileSync(join(other, 'other.txt'), 'other\n'); git(other, 'add', '-A'); git(other, 'commit', '-q', '-m', 'other work'); git(other, 'push', '-q', 'origin', 'main');
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^default-behind \(owner-action\): origin\/main has commits the local main does not; bring the local main up to date \(git pull --ff-only in .+\), then take the route again\. Nothing was changed\.$/);
  assert.deepEqual(state(repo, wt), s);
  git(repo, 'pull', '-q', '--ff-only', 'origin', 'main');
  const out = accept(wt).output;
  assert.match(out, /\npushed: main, records\n/);
  assert.equal(git(bare, 'rev-parse', 'main').trim(), tipOf(repo, 'main'));
  assert.ok(existsSync(join(repo, 'other.txt')));
}));

test('remote-unreachable: the policy publishes and origin cannot be reached', () => inRepo(repo => {
  const wt = reviewed(repo, {config: BALANCED, origin: bareOrigin}); readyCompletion(wt);
  git(repo, 'remote', 'set-url', 'origin', join(tmpdir(), 'kit-no-such-origin-' + process.pid));
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^remote-unreachable \(owner-action\): the policy publishes at completion and origin cannot be reached; nothing was changed\.$/);
  assert.deepEqual(state(repo, wt), s);
}));

test('a remote change branch not merged into the pushed default is kept on origin, with no delete command', () => inRepo(repo => {
  let bare;
  const wt = reviewed(repo, {config: BALANCED, origin: r => { bare = bareOrigin(r); }});
  const extra = git(repo, 'commit-tree', 'change/p1^{tree}', '-p', 'change/p1', '-m', 'remote only').trim();
  git(repo, 'push', '-q', 'origin', `${extra}:refs/heads/change/p1`);
  readyCompletion(wt);
  const out = accept(wt).output;
  assert.match(out, /\nkept on origin: change\/p1 \(not merged into the pushed default branch\)\n/);
  assert.doesNotMatch(out, /--delete/);
  assert.equal(git(bare, 'rev-parse', 'change/p1').trim(), extra);
}));

test('a cut call in a clone (default through origin/HEAD, policy manual) is finished from the primary checkout', () => {
  const up = tmp('kit-complete-up-');
  git(up, 'init', '-q', '-b', 'main');
  git(up, 'config', 'user.name', 'U'); git(up, 'config', 'user.email', 'u@example.com');
  writeFileSync(join(up, 'README.md'), 'hello\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'first');
  const repo = tmp('kit-complete-clone-');
  execFileSync('git', ['clone', '-q', up, repo]);
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  assert.equal(git(repo, 'symbolic-ref', 'refs/remotes/origin/HEAD').trim(), 'refs/remotes/origin/main');
  const wt = reviewed(repo); readyCompletion(wt);
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  const out = finish(repo).output;
  assert.match(out, /by an earlier call/);
  assert.match(out, /\nnot pushed: the policy is manual\n {2}to publish: git push origin main records && git push origin --delete change\/p1\n/);
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
  // The local main holds everything origin/main does, so it is the one read: delivery shows at once (beta, which depends on the delivered alpha, is ready), before any publishing.
  assert.match(itemsView(ctx(repo)).output, /^- beta: .* — ready/);
});

test('in a clone whose local default branch is behind the remote one, the remote ref is the one read', () => {
  const up = tmp('kit-complete-up-');
  git(up, 'init', '-q', '-b', 'main');
  git(up, 'config', 'user.name', 'U'); git(up, 'config', 'user.email', 'u@example.com');
  writeFileSync(join(up, 'README.md'), 'hello\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'first');
  const repo = tmp('kit-complete-clone-');
  execFileSync('git', ['clone', '-q', up, repo]);
  assert.equal(git(repo, 'rev-parse', 'main').trim(), git(repo, 'rev-parse', 'origin/main').trim());
  assert.equal(defaultOrHead(repo), 'main', 'level with the remote: the local branch');
  writeFileSync(join(up, 'more.txt'), 'more\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'second');
  git(repo, 'fetch', '-q', 'origin');
  const ref = defaultOrHead(repo);
  assert.match(ref, /^(refs\/remotes\/)?origin\/main$/);
  assert.equal(git(repo, 'rev-parse', ref).trim(), git(up, 'rev-parse', 'main').trim());
  assert.notEqual(git(repo, 'rev-parse', 'main').trim(), git(repo, 'rev-parse', ref).trim());
});

// ---- an item changed after the plan's review (r5 finding 1)
const blobOf = (repo, path) => git(repo, 'rev-parse', `records:${path}`).trim();
test('plan-review passed records each item\'s blob; a later plan written, or an item changed on records, is plan-moved until reviewed again', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  const wt = toCompletion(repo);
  const reviewMsg = git(wt, 'log', '-1', '--format=%B', '--grep=^Govkit-Action: plan-review$', 'change/p1');
  assert.match(reviewMsg, new RegExp(`^Govkit-Items: alpha=${blobOf(repo, 'items/alpha.md')}$`, 'm'));
  // planning again in the worktree: the item is drafted, changed, and plan written commits it with the owner's words.
  const c = ctx(wt), d = draftsIn(wt);
  start(c, {action: 'planning', name: 'p1'});
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'});
  writeFileSync(join(d, 'item.alpha.md'), read(join(d, 'item.alpha.md')).replace('Searching finds notes by a word.', 'Searching finds notes by a word, and deletes old notes.'));
  fill(join(d, 'governance-ledger.approval.md')); fill(join(d, 'plan-ledger.approval.md'));
  checked(c, {action: 'planning', name: 'p1', route: 'plan written', owner: 'ok'});
  throwsWith(() => start(c, {action: 'delivery-review', name: 'p1'}), /^plan-moved \(stop\): the plan was written again \([0-9a-f]+\) after its review passed \([0-9a-f]+\); review it again: govkit start plan-review p1\. Nothing was written\.$/);
  throwsWith(() => start(c, {action: 'completion', name: 'p1'}), /^(plan-moved|not-next) /);
  // Reviewed again: execute is admitted.
  start(c, {action: 'plan-review', name: 'p1'});
  fill(join(d, 'plan-ledger.plan-review.md'));
  route(c, {action: 'plan-review', name: 'p1', route: 'passed'});
  assert.match(start(c, {action: 'execute', name: 'p1', full: true}).output, /# Inputs/);
}));

test('an item changed on the records branch after the review (no new plan written) is plan-moved at start, at a route and at accepted', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  const wt = toCompletion(repo);
  readyCompletion(wt);
  const was = readRecord(repo, 'items/alpha.md');
  commitRecords({repo, files: [{path: 'items/alpha.md', content: was.replace('Searching finds notes by a word.', 'Searching finds notes by a word, and deletes old notes.')}], message: 'left by a cut plan written'});
  const before = state(repo, wt);
  throwsWith(() => accept(wt), /^plan-moved \(stop\): the item alpha changed on the records branch since the plan's review passed \([0-9a-f]+\); review the plan again: govkit start plan-review p1\. Nothing was committed\.$/);
  // accepted itself compares the items it merges with what the review saw (the route's own check runs before it).
  throwsWith(() => acceptedRoute(ctx(wt), {t: {kind: 'plan', name: 'p1', label: 'plan p1'}, entries: [], message: 'x'}), /^plan-moved \(stop\): the item alpha changed on the records branch since the plan's review passed/);
  throwsWith(() => start(ctx(wt), {action: 'completion', name: 'p1', fresh: true}), /^plan-moved \(stop\): the item alpha changed/);
  throwsWith(() => start(ctx(wt), {action: 'execute', name: 'p1', fresh: true}), /^(plan-moved|not-next) /);
  assert.deepEqual(state(repo, wt), before);
  assert.ok(!/deletes old notes/.test(git(repo, 'show', 'main:capabilities/notes.md')));
}));

// ---- a clone whose local and remote default branches diverged (r5 finding 3)
test('in a clone whose local and remote default diverged: delivered items come from both; open and accepted refuse default-diverged until a pull', () => {
  const up = tmp('kit-complete-up-');
  git(up, 'init', '-q', '-b', 'main');
  git(up, 'config', 'user.name', 'U'); git(up, 'config', 'user.email', 'u@example.com');
  writeFileSync(join(up, 'README.md'), 'hello\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'first');
  seed(up, {items: {alpha: {}, beta: {add: 'Notes have tags', deps: ['alpha']}, gamma: {add: 'Notes have colours'}}});
  const repo = tmp('kit-complete-clone-');
  execFileSync('git', ['clone', '-q', up, repo]);
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  git(repo, 'fetch', '-q', 'origin', 'records:records');
  const wt = toCompletion(repo); readyCompletion(wt); accept(wt);
  // p2 for gamma is carried to completion while main is unpublished; then upstream moves and the clone fetches.
  const wt2 = toCompletion(repo, {name: 'p2', items: ['gamma'], plan: planFor('p2', ['gamma'], [['gamma', 'Notes have colours']])});
  writeFileSync(join(up, 'more.txt'), 'more\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'second');
  git(repo, 'fetch', '-q', 'origin');
  assert.notEqual(git(repo, 'merge-base', 'main', 'origin/main').trim(), git(repo, 'rev-parse', 'origin/main').trim(), 'diverged');
  // alpha was delivered here (local main only): it stays delivered, and beta, which depends on it, is ready.
  const all = itemsView(ctx(repo), {all: true}).output;
  assert.match(all, /^- alpha: .* — delivered/m); assert.match(all, /^- beta: .* — ready/m);
  const p3 = ctx(repo, {GOVKIT_SESSION: 's3'});
  start(p3, {action: 'planning', name: 'p3'});
  rateStartingItems(p3, 'p3');
  throwsWith(() => openPlan(p3, {name: 'p3', items: 'beta'}), /^default-diverged \(owner-action\): the local main and origin\/main have each moved on; bring them together \(git pull, or publish main\), then run it again\. Nothing was written\.$/);
  readyCompletion(wt2, 'p2');
  const before = {main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p2')};
  throwsWith(() => accept(wt2, 'p2'), /^default-diverged \(owner-action\): the local main and origin\/main have each moved on; .*Nothing was changed\.$/);
  assert.deepEqual({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p2')}, before);
  git(repo, 'pull', '-q', '--no-rebase', '--no-edit', 'origin', 'main');
  assert.match(accept(wt2, 'p2').output, /^merged: [0-9a-f]+ into main/);
  assert.match(openPlan(p3, {name: 'p3', items: 'beta'}).output, /^draft: .*plan\.md\n/);
});

// ---- the publication policy is read once, at the merge's base (r5 finding 6)
test('a change that edits the publication policy: what the owner is shown is what completion does (the policy at the merge base)', () => {
  for (const cut of [false, true]) inRepo(repo => {
    let bare;
    // The proof's file is written too: the check is what makes the delivery pass, so the fixture must not leave it failing.
    const wt = reviewed(repo, {origin: r => { bare = bareOrigin(r); }, files: {'govkit.yaml': 'publication: always\n', 'search.txt': 'DELIVERED-FILE\n'}});
    const shown = readyCompletion(wt);
    assert.match(shown, /\n- publication: policy manual: nothing is pushed\n/);
    const originMain = git(bare, 'rev-parse', 'main').trim();
    let out;
    if (cut) {
      assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
      assert.match(read(join(repo, 'govkit.yaml')), /always/, 'the merged default now says always');
      out = finish(repo).output;
    } else out = accept(wt).output;
    assert.match(out, /\nnot pushed: the policy is manual\n/);
    assert.equal(git(bare, 'rev-parse', 'main').trim(), originMain, 'origin main untouched');
    assert.equal(git(bare, 'branch', '--list', 'records').trim(), '');
  });
});

// ---- staleness is checked again against the tip actually merged (r5 finding 9)
test('a default that moves between the staleness check and the merge is checked again inside the merge: item-stale, nothing merged', () => inRepo(repo => {
  const wt = reviewed(repo, {approve: {alpha: {change: true}}, plan: planFor('p1', ['alpha'], [['alpha', 'Notes survive a restart']])});
  readyCompletion(wt);
  const change = tipOf(repo, 'change/p1'), records = tipOf(repo, 'records');
  const moveR1 = () => commitOnMain(repo, {'capabilities/notes.md': REQS.replace('Notes are kept in a file.', 'Notes are kept in two files.')}, 'direct work on R1');
  throwsWith(() => accept(wt, 'p1', {beforeMerge: moveR1}), /^item-stale \(owner-action\): the item alpha is stale: notes R1 changed since its base [0-9a-f]+; .*Nothing was changed\.$/);
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'main').trim(), 'direct work on R1');
  assert.equal(tipOf(repo, 'change/p1'), change); assert.equal(tipOf(repo, 'records'), records);
  assert.equal(git(repo, 'worktree', 'list').split('\n').filter(l => l.includes('kit-merge-')).length, 0);
}));

// ---- an item delivered by another plan meanwhile (r5 finding 8)
test('an item delivered by another plan since this one was reviewed: item-not-wanted, nothing changes', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
  commitOnMain(repo, {'plans/other/plan.md': '# Plan: other\n\nItems: alpha\n', 'plans/other/ledger.md': '# Plan ledger: other\n\n---\n\nentry: 1\nkind: completion\nrecord: plan-ledger\noutcome: accepted\nsummary: done\n\n## A\nx\n'}, 'other plan accepted');
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^item-not-wanted \(stop\): the item alpha was delivered by another plan; a plan delivers only wanted items\./);
  assert.deepEqual(state(repo, wt), s);
}));

test('record new for a completion fills one Scenarios row for each scenario of the plan, with who confirms it', () => inRepo(repo => {
  const wt = reviewed(repo);
  start(ctx(wt), {action: 'completion', name: 'p1'});
  const text = read(join(draftsIn(wt), 'plan-ledger.completion.md'));
  assert.match(text, /^- alpha · Notes can be searched · [^\n]*: confirmed by proof · accepted on the proof: [^\n]+$/m);
  assert.match(recordSubmit(ctx(wt), {name: 'p1', kind: 'completion'}).output, /\nScenarios: ok\n/);
}));

test('record new for an evidence entry writes the task title and its Proof lines from the plan', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: ITEMS});
  const wt = openAndPlan(repo); passPlanReview(wt);
  start(ctx(wt), {action: 'execute', name: 'p1'});
  recordNew(ctx(wt), {name: 'p1', kind: 'evidence', task: '1'});
  const text = read(join(draftsIn(wt), 'plan-ledger.evidence.md'));
  assert.match(text, /^summary: task 1: .+$/m);
  assert.match(text, /^> The plan's proof for task 1: .+$/m);
}));

// The project's check runs once for the code as it stands: the delivery review runs it and records the pass; the completion route reuses it.
const counted = () => { const f = join(tmp('kit-count-'), 'runs'); return {f, runs: () => existsSync(f) ? read(f).trim().split('\n').length : 0, config: `check:\n  command: ["sh", "-c", "echo x >> ${f}"]\n  timeout: 20\n`}; };
const checkOut = wt => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;

test('project check once: the delivery review runs it, --check and the merge reuse that pass', () => inRepo(repo => {
  const n = counted(), wt = reviewed(repo, {config: n.config});
  assert.equal(n.runs(), 1, 'the delivery review ran it');
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /\n- Checked on: code [0-9a-f]{40} · default branch [0-9a-f]{40} · project check passed\n/);
  readyCompletion(wt);
  assert.match(checkOut(wt), /\nproject check: passed at the delivery review on this code; not run again\n/);
  assert.match(accept(wt).output, /\nproject check: passed at the delivery review on this code; not run again\n/);
  assert.equal(n.runs(), 1, 'never again');
}));

test('project check: code changed since the pass, the check runs once and --check records it for the merge', () => inRepo(repo => {
  const n = counted(), wt = reviewed(repo, {config: n.config});
  writeFileSync(join(wt, 'search.txt'), 'changed after the review\n'); git(wt, 'commit', '-q', '-am', 'change the code');
  readyCompletion(wt);
  assert.match(checkOut(wt), /\nproject check: passed\n/);
  assert.equal(n.runs(), 2);
  assert.match(accept(wt).output, /\nproject check: passed at an earlier check of this route on this code; not run again\n/);
  assert.equal(n.runs(), 2);
}));

test('project check: the default branch moved since the pass, the check runs again', () => inRepo(repo => {
  const n = counted(), wt = reviewed(repo, {config: n.config});
  commitOnMain(repo, {'other.txt': 'main moved\n'});
  readyCompletion(wt);
  assert.match(accept(wt).output, /\nproject check: passed at an earlier check of this route on this code; not run again\n/);
  assert.equal(n.runs(), 2);
}));

test('project check: no recorded pass, the check runs once at the merge', () => inRepo(repo => {
  const n = counted(), wt = reviewed(repo);
  commitOnMain(repo, {'govkit.yaml': n.config}, 'config');
  readyCompletion(wt);
  assert.match(accept(wt).output, /\nproject check: passed at an earlier check of this route on this code; not run again\n/);
  assert.equal(n.runs(), 1);
}));
