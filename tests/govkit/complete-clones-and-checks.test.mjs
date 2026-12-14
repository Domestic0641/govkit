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
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {start, next, draftPlan as openPlan} from '../../govkit/bin/lib/action.mjs';
import {defaultOrHead} from '../../govkit/bin/lib/inputs.mjs';
import {accepted as acceptedRoute, removeChange, completionEntry} from '../../govkit/bin/lib/complete.mjs';
import {fillDelivery, projectCoverage, passOfEntries} from '../../govkit/bin/lib/deliver.mjs';
import {INPUT_VERSION} from '../../govkit/bin/lib/verification-inputs.mjs';
import {begin as beginRun, finish as finishRun, readRun} from '../../govkit/bin/lib/verification-run.mjs';
import {items as itemsView} from '../../govkit/bin/lib/items.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, read, fill, seed, approveIntent, checked, REQS, route, rateStartingItems} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn, add, change, planFor, toCompletion, readyCompletion, accept, finish, tipOf} from './flow.mjs';
import {tmp, commitOnMain, ITEMS, reviewed, state, throwsWith, BALANCED, bareOrigin, cleanup} from './complete-shared.mjs';

after(cleanup);

test('pure: fillDelivery writes proofs, mechanical check and open-limit findings into plain entry text', () => {
  const raw = ['# Plan ledger: p1', '', '---', '', 'entry: 1', 'kind: delivery-review', '', '## Proofs run', 'old proofs', '', '## Mechanical check', 'old mech', '', '## Findings', '- [open] existing', '', '## Other', 'keep this', ''].join('\n');
  const dc = {proofs: '- task 1 · `true` · exit 0', mech: '- Size: 1 file changed, +1 -0 lines\nflags: none', openLines: ['- [open] the test file `slow.test.mjs` took 20 s in the run, over its 10 s limit']};
  const filled = fillDelivery(raw, dc);
  assert.match(filled, /## Proofs run\n- task 1 · `true` · exit 0\n\n## Mechanical check\n- Size: 1 file changed, \+1 -0 lines\nflags: none\n\n## Findings/);
  assert.match(filled, /## Findings\n- \[open\] existing\n- \[open\] the test file `slow\.test\.mjs` took 20 s/);
  assert.match(filled, /\n## Other\nkeep this\n$/);
  assert.equal(fillDelivery(raw, null), raw);
  assert.equal(fillDelivery(raw, {...dc, openLines: []}), raw.replace('old proofs', dc.proofs).replace('old mech', dc.mech));
});

test('pure: completionEntry sets Integrated for accepted and not accepted from plain entry text', () => {
  const raw = outcome => `entry: 1\nkind: completion\nrecord: plan-ledger\nplan: p1\naction: completion\nroute: accepted\ndate: 2026-12-14\nsession: s1\nauthority: yes\nbase: abcdef1\nsummary: s\noutcome: ${outcome}\n\n## Integrated\nold\n\n## Findings\nnone\n`;
  assert.match(completionEntry(raw('accepted'), 'accepted'), /## Integrated\nWritten by the command when the merge is built\.\n\n## Findings\nnone\n$/);
  assert.match(completionEntry(raw('not accepted'), 'not accepted'), /## Integrated\nnone: not integrated\.\n\n## Findings\nnone\n$/);
  assert.throws(() => completionEntry(raw('accepted'), 'not accepted'), /outcome is "accepted" but this call takes "not accepted"/);
});

test('pure: project pass reuse accepts only the exact typed pass, candidate and verdict', () => {
  const id = 'a'.repeat(64), code = 'c'.repeat(40), onto = 'd'.repeat(40), expected = {version: INPUT_VERSION, id, code, onto};
  const pass = {inputs: {version: INPUT_VERSION, project: id, proofs: {}}, verdicts: {project: 'passed', tasks: {1: 'passed'}}, state: 'passed', code, onto};
  assert.equal(projectCoverage(pass, expected), pass);
  assert.equal(projectCoverage({...pass, state: 'failed', verdicts: {project: 'failed'}}, expected), null);
  assert.equal(projectCoverage({...pass, state: 'passed', verdicts: {project: 'none declared'}}, expected), null);
  assert.equal(projectCoverage({...pass, inputs: {version: INPUT_VERSION, project: 'b'.repeat(64)}}, expected), null);
  assert.equal(projectCoverage({...pass, inputs: {version: INPUT_VERSION + 1, project: id}}, expected), null);
  assert.equal(projectCoverage({...pass, code: 'e'.repeat(40)}, expected), null);
  assert.equal(projectCoverage({...pass, onto: 'e'.repeat(40)}, expected), null);
  const noCheck = {...pass, state: 'none declared', verdicts: {project: 'none declared'}};
  assert.equal(projectCoverage(noCheck, expected), null);
  assert.equal(projectCoverage(noCheck, expected, {allowNone: true}), noCheck);
  const hdr = o => Object.entries(o).map(([key, value]) => ({key, value}));
  const body = ['## Proofs run', '', '## Mechanical check', '- Project check: `true` passed', `- Inputs: version ${INPUT_VERSION} · project ${id}`, '- Verdicts: project passed; task 1 passed', `- Checked on: code ${code} · default branch ${onto} · project check passed`, 'flags: none'].join('\n');
  const entry = {number: 2, header: hdr({kind: 'delivery-review', base: 'b'.repeat(40)}), body};
  assert.equal(passOfEntries([entry]).code, code);
  assert.equal(passOfEntries([{...entry, body: body.replace('- Verdicts: project passed; task 1 passed', '- Verdicts: project failed; task 1 passed')}]), null);
  assert.equal(passOfEntries([{...entry, body: body.replace(/^- Inputs:.*$/m, '')}]), null);
});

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

test('project check: completion reuses the passing project check recorded by an in-context delivery re-check', () => inRepo(repo => {
  const n = counted();
  seed(repo);
  commitOnMain(repo, {'govkit.yaml': n.config}, 'config');
  approveIntent(repo, {name: 'p0', items: ITEMS});
  const wt = openAndPlan(repo);
  passPlanReview(wt);
  execute(wt);
  // A first fresh delivery review, so the next review of a correction is an in-context re-check.
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  const file = join(draftsIn(wt), 'plan-ledger.delivery-review.md'), ledger = join(wt, 'plans/p1/ledger.md');
  fill(file, {extra: {summary: 'first delivery review'}});
  writeFileSync(ledger, appendEntry(read(ledger), read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a fresh review');
  assert.equal(n.runs(), 1);
  // A correction after it makes the next delivery review an in-context re-check.
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\nmore\n'); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a correction');
  const out = start(ctx(wt), {action: 'delivery-review', name: 'p1', fresh: true}).output;
  assert.match(out, /Who reviews: you, the planning session, in a short re-check/);
  const draft = read(file);
  assert.deepEqual([...draft.matchAll(/^## (.*)$/gm)].map(m => m[1]), ['Proofs run', 'Mechanical check', 'What was corrected', 'Checked against', 'Findings']);
  fill(file);
  const part = h => new RegExp(`(^## ${h}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm');
  writeFileSync(file, ['Proofs run', 'Mechanical check'].reduce((t, h) => t.replace(part(h), (_, head) => `${head}${part(h).exec(draft)[2]}`), read(file)));
  assert.match(route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}).output, /^commit: /);
  const reviewed = n.runs();
  assert.equal(reviewed, 2, 'the re-check ran the project check on the corrected code');
  readyCompletion(wt);
  assert.match(checkOut(wt), /\nproject check: passed at the delivery review on this code; not run again\n/);
  assert.equal(n.runs(), reviewed, 'no project check ran for the completion check');
  assert.match(accept(wt).output, /\nproject check: passed at the delivery review on this code; not run again\n/);
  assert.equal(n.runs(), reviewed, 'no project check ran at the merge');
}));

// ---- merge coverage (plan delivery-check-coordination, task 6): the recorded pass covers the candidate and inputs it was
// made for, and nothing else.
test('coordination: merge coverage — the matching candidate reuses the delivery review\'s pass, so the check runs once', () => inRepo(repo => {
  const n = counted(), wt = reviewed(repo, {config: n.config});
  assert.equal(n.runs(), 1, 'the delivery review ran it');
  readyCompletion(wt);
  assert.match(checkOut(wt), /\nproject check: passed at the delivery review on this code; not run again\n/);
  assert.equal(n.runs(), 1, 'the merge runs no second check for the same candidate');
}));
test('coordination: merge coverage — a pass recorded for other inputs is not coverage, so the merge runs the full check', () => inRepo(repo => {
  const n = counted(), wt = reviewed(repo, {config: n.config});
  const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger);
  const m = /^- Inputs: version (\d+) · project ([0-9a-f]{64})/m.exec(text);
  assert.ok(m, 'the delivery review recorded its input identity');
  // The same candidate and base, with the check's own input identity changed: a result of other inputs cannot stand for this merge.
  const other = m[2] === 'f'.repeat(64) ? 'e'.repeat(64) : 'f'.repeat(64);
  writeFileSync(ledger, text.replace(m[0], `- Inputs: version ${m[1]} · project ${other}`));
  git(wt, 'add', '-A'); git(wt, 'commit', '-qa', '--amend', '--no-edit');
  readyCompletion(wt);
  const out = checkOut(wt);
  assert.match(out, /\nproject check: passed\n/, `the check ran for the merge: ${out}`);
  assert.equal(n.runs(), 2, 'the merge ran the project check itself');
}));

// ---- deferred cleanup (plan delivery-check-coordination, task 7): a run that may still be going keeps its storage, a later
// named retry removes the generation the ended change retained once its stop is proved, and never a live or replacement one.
const retained = (repo, wt, name = 'p1') => join(git(wt, 'rev-parse', '--path-format=absolute', '--git-common-dir').trim(), 'govkit', 'verification', name);
test('coordination: deferred cleanup — the retained ended generation is removed by the later named retry once its stop is proved', () => inRepo(repo => {
  const wt = reviewed(repo), t = {name: 'p1', label: 'plan p1', n: 1}, runDir = retained(repo, wt);
  // A run that may still be going: a controlled child the host calls live and cannot prove stopped.
  const live = {clock: () => 0, launch: () => 'child-1', state: () => 'live', stopTree: () => false};
  const began = beginRun(wt, {name: 'p1', inputs: 'coordination-inputs', host: live});
  assert.equal(began.state, 'running');
  const first = removeChange(ctx(wt), t, {force: true});
  assert.ok(first.kept.some(k => /verification run of p1/.test(k)), `the live run is kept with its reason: ${JSON.stringify(first.kept)}`);
  assert.ok(existsSync(runDir), 'its storage is kept');
  assert.equal(readRun(repo, 'p1').id, began.id, 'its record is kept as it was');
  // The retry before the stop is proved removes nothing, and says why.
  next(ctx(repo), {name: 'p1'});
  assert.ok(existsSync(runDir), 'a retry of a run that may still be live still removes nothing');
  assert.equal(readRun(repo, 'p1').id, began.id);
  // Its stop is proved; the later named retry is the one that removes the generation the ended change retained.
  assert.ok(finishRun(repo, {name: 'p1', id: began.id, state: 'failed'}).ok, 'its stop is proved');
  next(ctx(repo), {name: 'p1'});
  assert.equal(readRun(repo, 'p1'), null, 'the later named retry removed the retained record');
  assert.equal(existsSync(runDir), false, 'the later named retry removed the retained storage');
}));
test('coordination: deferred cleanup — a live or replacement generation is kept by the later named retry', () => inRepo(repo => {
  const wt = reviewed(repo), t = {name: 'p1', label: 'plan p1', n: 1}, runDir = retained(repo, wt);
  const live = {clock: () => 0, launch: () => 'child-1', state: () => 'live', stopTree: () => false};
  const began = beginRun(wt, {name: 'p1', inputs: 'coordination-inputs', host: live});
  removeChange(ctx(wt), t, {force: true});
  assert.ok(existsSync(runDir), 'the live generation is kept');
  // A replacement generation of the same plan is claimed and ends; the retained generation cannot take its storage.
  assert.ok(finishRun(repo, {name: 'p1', id: began.id, state: 'failed'}).ok, 'its stop is proved');
  const replacement = beginRun(repo, {name: 'p1', inputs: 'replacement', host: {clock: () => 0, launch: () => 'child-2', state: () => 'live', stopTree: () => false}});
  assert.notEqual(replacement.id, began.id);
  assert.ok(finishRun(repo, {name: 'p1', id: replacement.id, state: 'passed'}).ok, 'the replacement ends');
  next(ctx(repo), {name: 'p1'});
  assert.ok(existsSync(runDir), 'the replacement generation keeps its storage');
  assert.equal(readRun(repo, 'p1').id, replacement.id, 'the replacement generation is not deleted');
}));
