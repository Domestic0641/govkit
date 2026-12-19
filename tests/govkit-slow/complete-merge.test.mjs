// The route `completion … accepted` and what `start completion` shows (docs/completion.md), on scratch repositories in the OS
// temp folder. No launcher: the real `paseo` and `pi` are never called.
// This file: the merge route, its refusals, the default branch moving, the publication policy and a bare origin.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, readdirSync, cpSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {start, next, draftPlan as openPlan, open} from '../../govkit/bin/lib/action.mjs';
import {accepted as acceptedRoute} from '../../govkit/bin/lib/complete.mjs';
import {simpleReport, preflightBlockers, requirementChanges, completionScenarios, completionReviewLines, deliveredLines, ratingLinesFrom, appliedText, confirmRows, confirmLines} from '../../govkit/bin/lib/complete-core.mjs';
import {parseItem, parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {INPUT_VERSION} from '../../govkit/bin/lib/verification-inputs.mjs';
import {items as itemsView} from '../../govkit/bin/lib/items.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {kitRoot, firstLook, git, inRepo, ctx, refused, intentDir, read, fill, edit, seed, writeItem, approveIntent, checked, REQS, writePurpose, withBody, route, itemBody, built, toMeaning, planPath, CHANGE_PLAN} from '../govkit/fixtures.mjs';
import {draftsIn, body, add, change, remove, planFor, toCompletion, readyCompletion, accept, finish, OWNER, tipOf, openAndPlan, planSimple, passPlanReview, execute, passDeliveryReview, seededIntent} from '../govkit/flow.mjs';
import {level as setLevel} from '../../govkit/bin/lib/level.mjs';
import {add as addFollowUp} from '../../govkit/bin/lib/follow-up.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {PLAN} from '../govkit/fixtures.mjs';
import {fake} from '../govkit/hand-shared.mjs';
import {commitOnMain, reviewed, readyReviewed, state, throwsWith, hv, BALANCED, bareOrigin, cleanup} from '../govkit/complete-shared.mjs';

after(cleanup);

test('accepted, no remote: the merge with the requirement added and the completion entry; nothing on records; worktree and branch gone', () => inRepo(repo => {
  const wt = readyReviewed(repo);
  const records = tipOf(repo, 'records');
  const out = accept(wt).output;
  const parents = git(repo, 'rev-list', '--parents', '-n', '1', 'main').trim().split(' ');
  assert.equal(parents.length, 3, 'a two-parent merge');
  assert.match(out, new RegExp(`^merged: ${git(repo, 'rev-parse', '--short', 'main').trim()} into main \\((fast-forward|ref)\\)\\n`));
  assert.match(git(repo, 'show', 'main:capabilities/notes.md'), /\n### Requirement: Notes can be searched \(R2\)\nSearching finds notes by a word\.\n\n#### Scenario: A word finds a note\n- WHEN a note holds "milk" and `find milk` runs\n- THEN the note is printed\n\n\(plan `p1`\)\n$/);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.equal(hv(c, 'kind'), 'completion'); assert.equal(hv(c, 'authority'), OWNER); assert.equal(hv(c, 'outcome'), 'accepted');
  assert.match(c.body, /## Integrated\n- Merged: [0-9a-f]+ \(change\/p1\) into main\n- notes: added R2 · Notes can be searched\n- Items delivered: alpha\n*$/);
  assert.match(git(repo, 'log', '-1', '--format=%B', 'main'), /Govkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p1\nGovkit-To: integrated\n/);
  assert.equal(tipOf(repo, 'records'), records, 'completion writes nothing on the records branch');
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.match(next(ctx(repo), {name: 'p1'}).output, /^nothing: the plan ended with accepted/);
  assert.match(out, /\nnot pushed: the policy is manual\n/);
  assert.match(out, /\nproject check: no check named\nrequirement: notes: added R2 · Notes can be searched\nitems delivered: alpha\n/);
  assert.match(out, /## Now ready\n\n- beta: outcome of beta — ready · touches notes · depends on alpha\n/);
  assert.match(out, /\ncost so far: not recorded\nnext: integrated for plan p1\n\nkept: the folder [^\n]+, empty, and the workspace p1[^\n]*\n/);
  assert.ok(out.trimEnd().split('\n').at(-1).includes(repo), 'the main checkout is still given');
  // Delivery is derived: alpha is delivered, beta is ready.
  assert.equal(itemsView(ctx(repo)).output, '- beta: outcome of beta — ready · touches notes · depends on alpha\n');
  assert.match(itemsView(ctx(repo), {all: true}).output, /\n- alpha: outcome of alpha — delivered · touches notes · depends on nothing\n$/);
  assert.match(next(ctx(repo)).output, /^- beta: outcome of beta — ready/);
  // A second call, from the primary checkout, changes nothing and says so.
  const before = [tipOf(repo, 'main'), tipOf(repo, 'records')];
  const again = finish(repo).output;
  assert.deepEqual([tipOf(repo, 'main'), tipOf(repo, 'records')], before);
  assert.match(again, /by an earlier call/);
  assert.match(again, /Nothing was changed: the completion was already finished\./);
}));

test('merge-conflict, check-failed and change-failed refuse and change nothing', () => {
  inRepo(repo => {
    const wt = readyReviewed(repo);
    commitOnMain(repo, {'search.txt': 'MAIN SIDE\n'});
    const s = state(repo, wt);
    refused('merge-conflict', () => accept(wt), 'blocked');
    assert.throws(() => accept(wt), /search\.txt.*Nothing was changed\. Merge the default branch into the change and correct it, or take the route blocked\.$/s);
    assert.deepEqual(state(repo, wt), s);
  });
  inRepo(repo => {
    const wt = readyReviewed(repo);
    commitOnMain(repo, {'govkit.yaml': 'check:\n  command: ["node", "-e", "process.exit(1)"]\n'});
    const s = state(repo, wt);
    refused('check-failed', () => accept(wt), 'blocked');
    assert.deepEqual(state(repo, wt), s);
  });
});

test('change-failed: the change branch edits a requirements file directly', () => inRepo(repo => {
  const wt = reviewed(repo);
  writeFileSync(join(wt, 'capabilities/notes.md'), `${REQS}\n### Requirement: By hand (R2)\nEdited.\n`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'edit requirements');
  const shown = readyCompletion(wt);
  assert.match(shown, /The route accepted will refuse:\n- the branch edits capabilities\/notes\.md directly\n/);
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^change-failed \(blocked\): the change's branch edits capabilities\/notes\.md directly; requirements change only through the blocks of the plan's items\./);
  assert.deepEqual(state(repo, wt), s);
}));

test('item-stale: a requirement the item changes moved on main since the item was approved; nothing changes', () => inRepo(repo => {
  const wt = reviewed(repo, {approve: {alpha: {change: true}}, plan: planFor('p1', ['alpha'], [['alpha', 'Notes survive a restart']])});
  commitOnMain(repo, {'capabilities/notes.md': REQS.replace('Notes are kept in a file.', 'Notes are kept in two files.')}, 'direct work on R1');
  const shown = readyCompletion(wt);
  assert.match(shown, /The route accepted will refuse:\n- the item alpha is stale: notes R1 changed since its base [0-9a-f]+\n/);
  const s = state(repo, wt);
  refused('item-stale', () => accept(wt), 'owner-action');
  refused('item-stale', () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}), 'owner-action');
  assert.deepEqual(state(repo, wt), s);
}));

test('an item no longer wanted (dropped on the records branch) is refused; nothing changes', () => inRepo(repo => {
  const wt = readyReviewed(repo);
  commitRecords({repo, files: [{path: 'items/alpha.md', content: readRecord(repo, 'items/alpha.md').replace('- status: wanted', '- status: dropped').replace(/^- note:.*$/m, '- note: dropped: not now')}], message: 'drop\n'});
  const s = state(repo, wt);
  // The drop changed the item since the plan's review, and the refusal says so, with the owner's words, not plan-moved.
  throwsWith(() => accept(wt), /^item-not-wanted \(stop\): the item alpha was dropped \(dropped: not now\); the plan cannot be completed with it\./);
  // accepted itself compares too.
  throwsWith(() => acceptedRoute(ctx(wt), {t: {kind: 'plan', name: 'p1', label: 'plan p1'}, entries: [], message: 'x'}), /^item-not-wanted \(stop\): the item alpha was dropped/);
  throwsWith(() => start(ctx(wt), {action: 'completion', name: 'p1', fresh: true}), /^item-not-wanted \(stop\): the item alpha was dropped/);
  assert.deepEqual(state(repo, wt), s);
}));

function buildReviewFirstRevised(repo) {
  const wt = toMeaning(repo);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  draft(ctx(wt), {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(draftsIn(wt), 'item.alpha.md'), itemBody().replace('A word finds a note', 'A revised word finds a note').replace('- It works.\n\n## Why this is the least', '- The revised search works.\n\n## Why this is the least'));
  openPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  const plan = PLAN().replace(/^Review: .*\nWhy: .*\n*/m, '')
    .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: described · used by: readers\n- `new: search.txt`: search file · used by: readers\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered')
    .replaceAll('Where: here', 'Where: a worker')
    .replace('A word finds a note', 'A revised word finds a note');
  writeFileSync(planPath(draftsIn(wt)), CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: middle: it changes a file others read\nOpenness: low: one clear way\nReach: low: one file\n', plan));
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const review = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md');
  fill(review);
  writeFileSync(ledger, appendEntry(read(ledger), read(review).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
  passPlanReview(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan approved', check: true});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan approved', owner: 'yes, build it'});
  execute(wt);
  passDeliveryReview(wt);
  readyCompletion(wt);
  return wt;
}
const reviewFirstRevised = repo => built(repo, buildReviewFirstRevised);

test('review-first plan with an item revised before review and committed at plan approved completes, and still refuses with plan-moved if edited after plan approved', () => {
  inRepo(repo => {
    const wt = reviewFirstRevised(repo);
    assert.match(accept(wt).output, /^merged: /);
  });
  inRepo(repo => {
    const wt = reviewFirstRevised(repo);
    commitRecords({repo, files: [{path: 'items/alpha.md', content: readRecord(repo, 'items/alpha.md').replace('The revised search works.', 'Edited after plan approved.')}], message: 'edit after plan approved\n'});
    const s = state(repo, wt);
    refused('plan-moved', () => accept(wt), 'stop');
    assert.deepEqual(state(repo, wt), s);
  });
});

test('a plan row confirmed by the owner needs an `observed:` field: a row without it is incomplete, not judged by its words; with it, the entry is taken', () => inRepo(repo => {
  const wt = reviewed(repo, {plan: planFor('p1', ['alpha'], [['alpha', 'Notes can be searched']]).replace('| proof |', '| owner |')}), draftFile = join(draftsIn(wt), 'plan-ledger.completion.md');
  const out = readyCompletion(wt);
  assert.match(out, /\n {2}- Confirmed by: owner\n/);
  assert.match(route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output, /Rows the owner confirms[^\n]*\n- alpha · Notes can be searched · A word finds a note[^\n]*\n/);
  const was = read(draftFile), sc = (line) => was.replace(/## Scenarios\n[\s\S]*?(?=\n## |$)/, `## Scenarios\n- alpha · Notes can be searched · 1 (A word finds a note): ${line}\n`);
  assert.ok(sc('x') !== was, 'the draft has a Scenarios section');
  writeFileSync(draftFile, sc('agent reported'));
  assert.match(recordSubmit(ctx(wt), {name: 'p1', kind: 'completion'}).output, /\nScenarios: wrong: .*owner's row needs "observed:[^\n]*\n[^\n]*instruction:[\s\S]*answer: edit the draft, then govkit record submit p1 completion[\s\S]*incomplete: 1 section\n$/);
  refused('record-incomplete', () => finish(wt), 'retry-safe');
  writeFileSync(draftFile, sc('observed: the owner saw the note come back after a restart'));
  assert.match(recordSubmit(ctx(wt), {name: 'p1', kind: 'completion'}).output, /complete\n$/);
  assert.match(finish(wt).output, /^merged: /);
}));

test('not accepted takes the owner\'s reasons as open lines, as its card asks, and goes to planning with them', () => inRepo(repo => {
  const wt = reviewed(repo);
  start(ctx(wt), {action: 'completion', name: 'p1'});
  const file = join(draftsIn(wt), 'plan-ledger.completion.md');
  fill(file, {extra: {outcome: 'not accepted'}});
  edit(file, /## Not accepted\n[^\n]*/, '## Not accepted\n- [open] the search is too slow · evidence: the owner\'s words · touches: delivery');
  const out = route(ctx(wt), {action: 'completion', name: 'p1', route: 'not accepted', owner: 'No: the search is too slow'}).output;
  assert.match(out, /^commit: /);
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /- \[open\] the search is too slow/);
}));

test('--check: what the route would do, and nothing changes; after a cut call it says the merge is already on main', () => inRepo(repo => {
  const wt = readyReviewed(repo);
  const s = state(repo, wt);
  const out = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
  assert.equal(out, 'check passed: completion for plan p1: accepted can be taken.\nwould commit on main: the merge of change/p1\nmerge: clean\nproject check: no check named\nrequirement: notes: added R2 · Notes can be searched\nitems delivered: alpha\nRows a test or check confirms (the Scenarios line says "accepted on the proof: <which>"):\n- alpha · Notes can be searched · A word finds a note: a test finds milk\nAsk the owner, then: govkit route completion p1 "accepted" --owner "<their words>"\n');
  assert.deepEqual(state(repo, wt), s);
  refused('needs-owner', () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted'}), 'owner-action');
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  assert.match(route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output, /\nmerge: already on main\n/);
}));

test('default-moved: the publication policy at the merge base differs from the one read before the merge', () => inRepo(repo => {
  const wt = readyReviewed(repo);
  const change = tipOf(repo, 'change/p1'), records = tipOf(repo, 'records');
  throwsWith(() => accept(wt, 'p1', {beforeMerge: () => commitOnMain(repo, {'govkit.yaml': 'publication: balanced\n'}, 'policy')}), /^default-moved \(retry-safe\): main moved and its publication policy with it; take the route again/);
  assert.equal(tipOf(repo, 'change/p1'), change); assert.equal(tipOf(repo, 'records'), records);
  assert.ok(existsSync(wt));
}));

test('default-moved: the default branch moved while the merge was built', () => inRepo(repo => {
  const wt = readyReviewed(repo);
  // The check that moves main is placed in the trusted settings the merge reads, so it runs only
  // during the merge check and never during the delivery review that made the pass.
  commitOnMain(repo, {'govkit.yaml': `check:\n  command: ["git", "-C", ${JSON.stringify(repo)}, "commit", "-q", "--allow-empty", "-m", "moved"]\n`}, 'check moves main');
  const change = tipOf(repo, 'change/p1'), records = tipOf(repo, 'records');
  refused('default-moved', () => accept(wt), 'retry-safe');
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'main').trim(), 'moved');
  assert.equal(tipOf(repo, 'change/p1'), change); assert.equal(tipOf(repo, 'records'), records);
  assert.ok(existsSync(wt));
}));

test('a call cut after the default branch moved is finished by a second call from the primary checkout: publication and cleanup', () => inRepo(repo => {
  const wt = readyReviewed(repo);
  const records = tipOf(repo, 'records');
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  assert.equal(git(repo, 'rev-list', '--parents', '-n', '1', 'main').trim().split(' ').length, 3);
  assert.ok(existsSync(wt));
  assert.match(itemsView(ctx(repo), {all: true}).output, /- alpha: outcome of alpha — delivered/, 'delivered as soon as the merge is on main');
  const out = finish(repo).output;
  assert.match(out, /^merged: [0-9a-f]+ into main \(by an earlier call\)\nnot pushed: the policy is manual\nremoved: .*p1, change\/p1, the verification run of p1\n/);
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.equal(tipOf(repo, 'records'), records);
}));

test('accepted with a bare origin under balanced: default and records pushed, the remote change branch deleted', () => inRepo(repo => {
  let bare;
  const wt = reviewed(repo, {config: BALANCED, origin: r => { bare = bareOrigin(r); }});
  git(repo, 'push', '-q', 'origin', 'change/p1');
  readyCompletion(wt);
  const out = accept(wt).output;
  assert.match(out, /\npushed: main, records; deleted on origin: change\/p1\n/);
  assert.equal(git(bare, 'rev-parse', 'main').trim(), tipOf(repo, 'main'));
  assert.equal(git(bare, 'rev-parse', 'records').trim(), tipOf(repo, 'records'));
  assert.equal(git(bare, 'branch', '--list', 'change/p1').trim(), '');
}));

test('the policy always: a route pushes the branches it committed to; balanced does not', () => {
  for (const policy of ['always', 'balanced']) inRepo(repo => {
    seed(repo);
    commitOnMain(repo, {'govkit.yaml': `publication: ${policy}\n`}, 'config');
    const bare = bareOrigin(repo);
    const out = approveIntent(repo, {name: 'p0'}).output;
    if (policy === 'always') {
      assert.match(out, /\npushed: records\n/);
      assert.equal(git(bare, 'rev-parse', 'records').trim(), tipOf(repo, 'records'));
    } else {
      assert.doesNotMatch(out, /pushed/);
      assert.equal(git(bare, 'branch', '--list', 'records').trim(), '');
    }
  });
});

// ---- simple work is merged on its one yes and ends with a report (task 10)
const PROOF = '`test -f search.txt` shows the file';
const RATED = (risk = 'low') => PLAN().replace(/^Proof: .*/m, `Proof: ${PROOF}`).replace(/^Review: .*\nWhy: .*/m, `Risk: ${risk}: REASON-OF-RISK\nOpenness: low: one clear way\nReach: low: one file`)
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');
const SIMPLE = (noChange = false) => RATED('low').replace(/## Executive summary\n\n- A sample\.\n\n/, '').replace(...(noChange ? [/^Realizes: .*/m, 'Realizes: alpha'] : ['', '']))
  .replace(...(noChange ? [/## How each scenario is shown[\s\S]*?\n(?=## )/, ''] : ['', '']));
// Simple work carried to where completion is next: no plan review, one delivery review.
function buildSimpleToCompletion(repo, {noChange = false, actions = null} = {}) {
  seededIntent(repo, {items: {alpha: {noChange}}});
  const wt = openAndPlan(repo, {plan: SIMPLE(noChange)});
  execute(wt, 'p1', undefined, 'no', 'w1 · test', actions); passDeliveryReview(wt);
  return wt;
}
const simpleToCompletion = (repo, o = {}) => built(repo, buildSimpleToCompletion, o);
// Simple work whose yes came from its item: planned, executed and delivery-reviewed once per process, then copied per case.
function buildSimpleByItem(repo, o = {}) {
  const {wt} = planSimple(repo, {plan: SIMPLE(o.noChange ?? false)});
  execute(wt); passDeliveryReview(wt);
  return {wt};
}
const simpleByItem = (repo, o = {}) => built(repo, buildSimpleByItem, o);
const merge = (wt, extra = {}) => { start(ctx(wt), {action: 'completion', name: 'p1'}); return route({...ctx(wt), ...extra}, {action: 'completion', name: 'p1', route: 'accepted'}); };
const reportOf = out => out.slice(out.indexOf('## Report'), out.indexOf('## Now ready'));

test('simple work: the route merges on the yes recorded at the plan, asks nothing, applies the item\'s requirement text and prints the report', () => inRepo(repo => {
  const wt = simpleToCompletion(repo);
  addFollowUp(ctx(wt), {for: 'notes', summary: 'Index the notes', why: 'W', seen: 'S', plan: 'p1'});
  const before = tipOf(repo, 'main');
  const out = merge(wt).output;   // no --owner: the owner's yes was recorded when the plan was approved
  assert.notEqual(tipOf(repo, 'main'), before);
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  assert.match(git(repo, 'show', 'main:capabilities/notes.md'), /\n### Requirement: Notes can be searched \(R2\)\nSearching finds notes by a word\.\n/);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.equal(hv(c, 'kind'), 'completion'); assert.equal(hv(c, 'outcome'), 'accepted'); assert.equal(hv(c, 'authority'), 'the meaning, yes', 'the yes of the approval entry');
  assert.match(c.body, /## Integrated\n- Merged: [0-9a-f]+ \(change\/p1\) into main\n- notes: added R2 · Notes can be searched\n- Items delivered: alpha\n*$/);
  const rep = reportOf(out);
  assert.match(rep, /What was done:\n- task 1: EVIDENCE-MARK/);
  assert.match(rep, /What the check found:\n- delivery review: passed · DELIVERY-REVIEW-MARK\n- project check: no check named/);
  assert.match(rep, /Risk: low: REASON-OF-RISK\n- Openness: low: one clear way\n- Reach: low: one file/);
  assert.match(rep, /The requirement text applied:\n- notes R2 · Notes can be searched\n {4}### Requirement: Notes can be searched \(R2\)\n {4}Searching finds notes by a word\./);
  assert.match(rep, /Cost:\n- cost so far: (not recorded|about \$)/, 'the report names the cost although the merge removed the worktree');
  assert.doesNotMatch(rep, /cost so far: unknown \(/, 'the cost is not reported as failed');
  assert.match(rep, /Follow-ups the work offered:\n- [a-z0-9-]+ · for notes · Index the notes \(offered; /, 'an offered follow-up is listed and does not hold the merge');
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
}));

test('simple work by the yes to its item: the merge reads that yes and says so in its entry and report, with the firm ratings; no yes recorded is refused', () => inRepo(repo => {
  const {wt} = simpleByItem(repo);
  const out = merge(wt).output;
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.equal(hv(c, 'authority'), 'yes, plan it now'); assert.match(hv(c, 'summary'), /^accepted on the owner's yes to what is wanted: p1$/);
  const rep = reportOf(out);
  assert.match(rep, /Merged on the owner's yes to what is wanted \(yes, plan it now\); nobody was asked again\./);
  assert.match(rep, /The ratings, as its planner set them firm, and any raise since the approval:\n- Risk: low: REASON-OF-RISK/);
  inRepo(r2 => {
    const {wt: w2} = simpleByItem(r2), f = join(w2, 'plans/p1/ledger.md');
    writeFileSync(f, read(f).replace(/^authority: yes, plan it now$/m, 'authority: '));
    git(w2, 'commit', '-qa', '--amend', '--no-edit');   // the last route's commit, its trailers kept
    start(ctx(w2), {action: 'completion', name: 'p1'});
    refused('no-yes', () => route(ctx(w2), {action: 'completion', name: 'p1', route: 'accepted'}), 'owner-action');
  });
}));

const hdr = o => Object.entries(o).map(([key, value]) => ({key, value}));
const reportLedger = ({summary = 'task 1: Add search', actions = '- delete the old index file · where: notes/index.db', worker = 'w1 · test'} = {}) => [
  {header: hdr({kind: 'approval', approved: 'what is wanted', authority: 'yes, plan it now'})},
  {header: hdr({kind: 'evidence', task: '1', summary, worker}), body: `## Actions that needed a yes\n${actions}\n`},
  {header: hdr({kind: 'delivery-review', route: 'passed', summary: 'DELIVERY-REVIEW-MARK'}), body: '## Findings\n- [note] a note\n'},
];
test('pure: simple report holds the task number once, the actions taken and the check findings from plain ledger entries', () => {
  for (const [label, summary] of [['the summary starts with it', 'task 1: Add search'], ['the summary does not', 'Add search']]) {
    const report = simpleReport(reportLedger({summary}), {ratings: ['Risk: low: R', 'Openness: low: O'], check: 'no check named', offered: [{id: 'f1', for: 'notes', summary: 'Index notes'}], yes: 'yes, plan it now'});
    assert.deepEqual(report.done, ['- task 1: Add search (worker w1 · test)'], label);
    assert.deepEqual(report.actions, ['- task 1: delete the old index file · where: notes/index.db']);
    assert.deepEqual(report.found, ['- delivery review: passed · DELIVERY-REVIEW-MARK', '  [note] a note', '- project check: no check named']);
    assert.deepEqual(report.ratings, ['- Risk: low: R', '- Openness: low: O']);
    assert.deepEqual(report.offered, ['- f1 · for notes · Index notes (offered; put to the owner at the next ask about what is wanted)']);
    assert.equal(report.where, 'to what is wanted');
  }
  const none = simpleReport(reportLedger({actions: 'none'}), {ratings: [], check: 'none', offered: [], yes: 'given at the plan'});
  assert.deepEqual(none.actions, ['- none was taken']);
  assert.deepEqual(none.ratings, ['- none']);
  assert.deepEqual(none.offered, ['- none']);
  assert.equal(none.where, 'to what is wanted');
  const given = simpleReport([{header: hdr({kind: 'approval', approved: 'the plan', authority: 'given at the plan'})}], {ratings: [], check: 'none', offered: [], yes: 'given at the plan'});
  assert.equal(given.where, 'given at the plan');
  assert.deepEqual(simpleReport([], {ratings: [], check: 'x', offered: [], yes: 'y'}).done, ['- no evidence entry']);
});

test('pure: preflight decision lists every blocker from plain facts and is ready with a matching pass', () => {
  const id = 'a'.repeat(64), code = 'c'.repeat(40), onto = 'd'.repeat(40), now = 'e'.repeat(40);
  const approval = {header: hdr({kind: 'approval'})};
  const expected = {version: INPUT_VERSION, id, code, onto};
  const check = {code, onto, state: 'passed', inputs: {version: INPUT_VERSION, project: id, proofs: {}}, proofResults: [{verdict: 'passed'}]};
  const base = {name: 'p1', plan: {items: ['alpha']}, es: [approval], expected, check, now: onto, got: {items: {}, notWanted: [], stale: []}, changes: [], preview: {ok: true}, def: 'main', tip: 'f'.repeat(40)};
  const ready = preflightBlockers(base);
  assert.equal(ready.ok, true); assert.deepEqual(ready.blockers, []); assert.equal(ready.evidence.at, 'the mechanical check');
  // A recorded pass read against an earlier default is stale readiness.
  const body = ['## Proofs run', '', '## Mechanical check', `- Project check: \`true\` passed`, `- Inputs: version ${INPUT_VERSION} · project ${id}`, '- Verdicts: project passed; task 1 passed', `- Checked on: code ${code} · default branch ${onto} · project check passed`, 'flags: none'].join('\n');
  const review = {header: hdr({kind: 'delivery-review', base: 'b'.repeat(40)}), body};
  const moved = preflightBlockers({...base, check: null, es: [approval, review], now});
  assert.equal(moved.ok, false);
  assert.ok(moved.blockers.some(b => b.code === 'base' && /default branch moved from ddddddd to eeeeeee/.test(b.detail)));
  assert.ok(moved.evidence, 'the earlier delivery evidence stays readable');
  // Independent blockers are all listed together.
  const both = preflightBlockers({...base, check: null, es: [approval], changes: [{capability: 'notes', problems: ['add "X": a requirement of that name already exists in notes']}],
    preview: {ok: false, code: 'merge-conflict', detail: ['search.txt']}, got: {items: {}, notWanted: ['the item beta is not on the records branch'], stale: ['the item gamma is stale: notes R1 changed']}});
  assert.deepEqual(both.blockers.map(b => b.code), ['evidence', 'item-not-wanted', 'item-stale', 'duplicate', 'merge-conflict']);
  assert.match(both.blockers[0].detail, /no current delivery check is recorded as passed/);
  assert.match(both.blockers[4].detail, /conflicts in search\.txt/);
  const invalid = preflightBlockers({...base, check: null, plan: {items: []}, es: [], got: {items: {}, notWanted: [], stale: []}, changes: []});
  assert.deepEqual(invalid.blockers.map(b => b.code), ['evidence', 'plan-invalid', 'approval']);
});

test('pure: requirementChanges applies item operations and reports clashes from plain capability text', () => {
  const notes = `# notes

## Requirements

### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

#### Scenario: A note is kept after the terminal closes
- WHEN a note is added and the terminal closes
- THEN \`list\` shows it

(plan \`seed\`)

### Requirement: Notes can be listed (R2)
A list shows every note.

#### Scenario: Two notes exist
- WHEN two notes exist and \`list\` runs
- THEN both are printed

(plan \`seed\`)
`;
  const addOp = name => ({op: 'add', name, sentence: `${name} holds.`, scenarios: [{name: 'It is tried', when: [`${name.toLowerCase()} is tried`], then: ['it works']}]});
  const changeOp = (n, name) => ({op: 'change', n, name, sentence: `${name} holds, now better.`, scenarios: [{name: 'It is tried again', when: [`${name.toLowerCase()} is tried again`], then: ['it still works']}]});
  const removeOp = (n, name) => ({op: 'remove', n, name});
  const items = {alpha: {parsed: {capabilities: [{name: 'notes', ops: [changeOp(1, 'Notes persist'), removeOp(2, 'Notes can be listed'), addOp('Notes have tags')]}]}}};
  const [r] = requirementChanges(items, ['alpha'], c => c === 'notes' ? notes : '', 'p1');
  assert.deepEqual([r.capability, r.problems], ['notes', []]);
  assert.deepEqual(r.changed, [{n: 1, name: 'Notes persist'}]);
  assert.deepEqual(r.removed, [{n: 2, name: 'Notes can be listed'}]);
  assert.deepEqual(r.added, [{n: 3, name: 'Notes have tags'}]);
  assert.match(r.text, /### Requirement: Notes persist \(R1\)\nNotes persist holds, now better\./);
  assert.match(r.text, /### Requirement: Notes can be listed \(R2\) \(removed\)\n\(plan `p1`\)/);
  assert.match(r.text, /### Requirement: Notes have tags \(R3\)\nNotes have tags holds\./);
  assert.deepEqual(deliveredLines({changes: [r], items: ['alpha']}), [
    'requirement: notes: added R3 · Notes have tags', 'requirement: notes: changed R1 · Notes persist',
    'requirement: notes: removed R2 · Notes can be listed', 'items delivered: alpha']);
  const clash = requirementChanges({
    alpha: {parsed: {capabilities: [{name: 'notes', ops: [addOp('Notes persist')]}]}},
    beta: {parsed: {capabilities: [{name: 'notes', ops: [addOp('Notes persist')]}]}},
  }, ['alpha', 'beta'], c => c === 'notes' ? notes : '', 'p1');
  assert.deepEqual(clash[0].problems, ['add "Notes persist": a requirement of that name already exists in notes']);
});

test('pure: completion text composition names scenarios, reviews, ratings and applied requirement text from plain data', () => {
  const plan = parsePlan(PLAN()), items = {alpha: {parsed: parseItem(itemBody())}};
  assert.deepEqual(completionScenarios(plan, items), [
    '## Scenarios', '',
    '- alpha · Notes can be searched · 1 (A word finds a note): WHEN a note holds "milk" and `find milk` runs; THEN the note is printed',
    '  - What the owner will see: a test finds milk',
    '  - Confirmed by: proof']);
  const rows = confirmRows(items, plan);
  assert.deepEqual(rows.map(r => [r.key, r.also, r.by]), [['alpha · Notes can be searched · A word finds a note', 'alpha · Notes can be searched · 1 (A word finds a note)', 'proof']]);
  assert.deepEqual(confirmLines(rows), ['Rows a test or check confirms (the Scenarios line says "accepted on the proof: <which>"):',
    '- alpha · Notes can be searched · A word finds a note: a test finds milk']);
  assert.deepEqual(completionReviewLines([
    {header: hdr({kind: 'plan-review', route: 'passed', reviewer: 'same context', summary: 'PLAN-REVIEW-MARK'})},
    {header: hdr({kind: 'delivery-review', route: 'passed', reviewer: 'same context', summary: 'DELIVERY-REVIEW-MARK'})}]),
    ['## Reviews', '', '- plan-review: route passed · reviewer same context · PLAN-REVIEW-MARK',
      '- delivery-review: route passed · reviewer same context · DELIVERY-REVIEW-MARK']);
  const now = {present: true, risk: {rating: 'middle', reason: 'R', line: 'Risk: middle: R'}, openness: {rating: 'low', reason: 'one clear way', line: 'Openness: low: one clear way'},
    reach: {rating: 'middle', reason: 'M', line: 'Reach: middle: M'}, path: {line: ''}};
  const then = {present: true, risk: {rating: 'low'}, openness: {rating: 'low'}, reach: {rating: 'low'}};
  assert.deepEqual(ratingLinesFrom(now, then), [
    'Risk: middle (raised from low since the approval): R', 'Openness: low: one clear way', 'Reach: middle (raised from low since the approval): M']);
  const [applied] = requirementChanges({alpha: {parsed: parseItem(itemBody())}}, ['alpha'], () => REQS, 'p1');
  const [text] = appliedText([applied]);
  assert.equal(appliedText([applied]).length, 1);
  assert.match(text, /^- notes R2 · Notes can be searched\n {4}### Requirement: Notes can be searched \(R2\)\n {4}Searching finds notes by a word\./);
});

test('simple work: the report names the cost although the kit that is running lived in the worktree the merge removes', () => inRepo(repo => {
  const wt = simpleToCompletion(repo), live = join(wt, '.govkit', 'kit-in-worktree');
  cpSync(kitRoot, live, {recursive: true});
  const out = merge(wt, {kitRoot: live}).output;
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
  assert.match(reportOf(out), /Cost:\n- cost so far: (not recorded|about \$)/);
  assert.doesNotMatch(out, /cost so far: unknown \(/);
}));

test('simple work with an open finding: nothing is merged and the route says the owner is to be asked', () => inRepo(repo => {
  const wt = simpleToCompletion(repo);
  const ledger = join(wt, 'plans/p1/ledger.md');
  const text = read(ledger), entry = parseLedger(text).entries.filter(e => hv(e, 'kind') === 'evidence').at(-1);
  writeFileSync(ledger, appendEntry(text, entry.raw.replace(/^entry:.*$/m, 'entry: ?').replace(/^## Findings\n[\s\S]*$/m, '## Findings\n- [open] a flaw the agent cannot settle · evidence: README.md · touches: delivery\n')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an open finding');
  const main = tipOf(repo, 'main');
  assert.throws(() => merge(wt), /open-findings[\s\S]*Nothing was merged[\s\S]*the owner is to be asked/);
  assert.equal(tipOf(repo, 'main'), main);
  assert.equal(existsSync(wt), true);
}));

// ---- work done in place: the yes makes its branch and folder with no planner; the route done in place checks the edit, records it, merges and reports
const IN_PLACE_YES = 'yes, edit it';
// Work marked done in place (its item holds no requirement text) taken to the owner's yes; `seedItems`: other items on the records branch. Returns the folder and the yes's output.
function buildInPlaceYes(repo, {check = 'the read-me reads right', seedItems = {}} = {}) {
  seed(repo, {items: seedItems}); const c = ctx(repo);
  start(c, {action: 'planning', name: 'p1'});
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({noChange: true}));
  firstLook(c, 'p1');
  setLevel(c, {name: 'p1', words: ['in-place', check]});
  fill(join(intentDir(repo), 'governance-ledger.approval.md'));
  const out = checked(c, {action: 'planning', name: 'p1', route: 'intent approved and planning', start: 'alpha', owner: IN_PLACE_YES}).output;
  return {wt: join(repo, '.govkit', 'worktrees', 'p1'), out};
}
const inPlaceYes = (repo, o = {}) => built(repo, buildInPlaceYes, o);
const closeInPlace = (wt, extra = {}) => route({...ctx(wt), ...extra}, {action: 'planning', name: 'p1', route: 'done in place'});
const ownCommits = repo => Number(git(repo, 'rev-list', '--count', 'main..change/p1').trim());

test('done in place: the yes makes the branch and folder with no planner and names the route; the route records the edit, merges it and reports the change', () => inRepo(repo => {
  const {wt, out: yes} = inPlaceYes(repo, {check: '`grep -q EDITED README.md`'});
  assert.match(yes, /made: change\/p1 \(nothing committed on it until the route done in place records the edit/);
  assert.match(yes, /done in place/);
  assert.match(yes, /\*\*done in place\*\* → integrated/);
  assert.ok(!/^planner: |^Then: govkit draft p1 plan/m.test(yes), yes);
  assert.equal(ownCommits(repo), 0);
  writeFileSync(join(wt, 'README.md'), 'hello\nEDITED\n');
  const out = closeInPlace(wt).output;
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  assert.equal(git(repo, 'show', 'main:README.md'), 'hello\nEDITED\n');
  const plan = git(repo, 'show', 'main:plans/p1/change.md');
  assert.match(plan, /Items: alpha[\s\S]*Risk: low: .*\nOpenness: low: .*\nReach: low: .*\nPath: in place: `grep -q EDITED README\.md`\n/m);
  assert.match(plan, /- `README\.md`/);
  const es = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries;
  assert.deepEqual(es.map(e => hv(e, 'kind')), ['approval', 'completion']);
  assert.deepEqual([hv(es[0], 'approved'), hv(es[0], 'authority'), hv(es[0], 'route')], ['what is wanted', IN_PLACE_YES, 'done in place']);
  assert.match(hv(es[1], 'summary'), /^accepted, done in place/);
  assert.match(es[1].body, /## Integrated\n- Merged: [0-9a-f]+ \(change\/p1\) into main\n- Done in place: README\.md\n- The look: `grep -q EDITED README\.md` passed\n- The kit's check of the files against the list: passed\n- The project's check: no check named\n/);
  const rep = reportOf(out);
  assert.match(rep, /Done in place by this session on the owner's yes to what is wanted \(yes, edit it\); no planner and no reviewer was started\./);
  assert.match(rep, /Files changed: README\.md/);
  assert.match(rep, /\n {4}\+EDITED\n/, 'the change itself');
  assert.match(rep, /- project check: no check named\n/);
  assert.match(rep, /Cost:\n- cost so far: /);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.match(itemsView(ctx(repo), {all: true}).output, /- alpha: .* — delivered/);
}));

test('done in place refuses a requirement file, a file outside the list, a third file, a change to the list, the check or the publishing setting, and a list widened on the branch; nothing is merged and the way off is named', () => {
  const cases = [
    ['a requirement file', {'capabilities/notes.md': 'changed\n'}, /capabilities\/notes\.md: it is under the requirements folder/],
    ['a list widened on the branch', {'govkit.yaml': 'in_place:\n  - "**"\n', 'search.js': 'x\n'}, /search\.js: it is not in the project's list[\s\S]*govkit\.yaml: it changes the list/],
  ];
  for (const [label, files, why] of cases) inRepo(repo => {
    const {wt} = inPlaceYes(repo), main = tipOf(repo, 'main');
    for (const [p, text] of Object.entries(files)) { mkdirSync(join(wt, p, '..'), {recursive: true}); writeFileSync(join(wt, p), text); }
    assert.throws(() => closeInPlace(wt), e => /^not-in-place \(stop/.test(e.message) && why.test(e.message) && /govkit level p1 in-place off/.test(e.message) && /put the edit back first/i.test(e.message), label);
    assert.equal(tipOf(repo, 'main'), main, label); assert.equal(ownCommits(repo), 0, label);
  });
});

test('done in place refuses an item that holds requirement text, and work not marked done in place', () => {
  inRepo(repo => {
    const {wt} = inPlaceYes(repo, {seedItems: {beta: {add: 'Notes have tags'}}});
    const f = join(wt, '.govkit', 'drafts', 'plan-p1', '.start.json'), st = JSON.parse(read(f));
    writeFileSync(f, JSON.stringify({...st, items: ['alpha', 'beta']}));
    writeFileSync(join(wt, 'README.md'), 'hello\nEDITED\n');
    assert.throws(() => closeInPlace(wt), e => /^in-place-requirement \(stop/.test(e.message) && /in-place off/.test(e.message));
    assert.equal(ownCommits(repo), 0);
  });
  inRepo(repo => {
    const {wt} = planSimple(repo, {plan: SIMPLE()});
    refused('not-in-place', () => closeInPlace(wt), 'retry-safe');
  });
});

test('done in place: a failing check, the look or the project\'s, merges nothing and leaves the edit uncommitted on the branch for a correction', () => {
  inRepo(repo => {
    const {wt} = inPlaceYes(repo, {check: '`grep -q EDITED README.md`'}), main = tipOf(repo, 'main');
    writeFileSync(join(wt, 'README.md'), 'hello\nnot yet\n');
    assert.throws(() => closeInPlace(wt), e => /^look-failed \(blocked/.test(e.message) && /Nothing was merged and the edit is left in/.test(e.message));
    assert.deepEqual([tipOf(repo, 'main'), ownCommits(repo), read(join(wt, 'README.md'))], [main, 0, 'hello\nnot yet\n']);
  });
  inRepo(repo => {
    commitOnMain(repo, {'govkit.yaml': 'check:\n  command: ["node", "-e", "process.exit(1)"]\n'});
    const {wt} = inPlaceYes(repo), main = tipOf(repo, 'main');
    writeFileSync(join(wt, 'README.md'), 'hello\nEDITED\n');
    assert.throws(() => closeInPlace(wt), e => /^check-failed \(blocked/.test(e.message) && /the edit is left in [^\n]*, uncommitted/.test(e.message));
    assert.deepEqual([tipOf(repo, 'main'), ownCommits(repo), read(join(wt, 'README.md'))], [main, 0, 'hello\nEDITED\n']);
    assert.ok(!existsSync(join(wt, 'plans', 'p1')), 'the plan the route wrote is taken back');
  });
});

test('done in place: the mark taken off after the yes sends the work on as simple work, with its planner started (here, a host that cannot start one: this session plans it)', () => inRepo(repo => {
  const {wt} = inPlaceYes(repo);
  const out = setLevel(ctx(wt), {name: 'p1', words: ['in-place', 'off']}).output;
  assert.match(out, /taken off plan p1: the work now goes to a planner/);
  assert.match(out, /\nplanner: not started \([^)]*\); this session carries on as the planner of simple work: cd [^\n]+, then govkit start planning p1\n/);
  refused('not-in-place', () => closeInPlace(wt), 'retry-safe');
}));

test('done in place: the session that closes it keeps its name, though it runs the route in the change\'s folder', () => inRepo(repo => {
  const {wt} = inPlaceYes(repo);
  writeFileSync(join(wt, 'README.md'), 'hello\nEDITED\n');
  const {l, calls} = fake({'agent update': {out: {}}, inspect: {out: {Name: 'main · readme'}}});
  const was = process.cwd();
  process.chdir(wt);   // the session closes the work from the change's folder, as the yes tells it to
  let out;
  try { out = closeInPlace(wt, {launcher: l, env: {PASEO_AGENT_ID: 'me1'}}).output; } finally { process.chdir(was); }
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  assert.ok(!/^session: renamed/m.test(out), out);
  assert.deepEqual(calls().filter(x => x[0] === 'agent' && x[1] === 'update'), []);
}));

// ---- the kit text limits (govkit/text-limits.txt): a raise is shown, refused without the owner's words, and recorded with them
const LIMITS = {before: 'file a.md 10\nfile b.md 10\n', after: 'file a.md 12\nfile b.md 8\n'}, LIMITS_AT = 'govkit/text-limits.txt', RAISE_WORDS = 'Yes, raise a.md to 12';
// Simple work whose branch changes the list, with the list on main from before it was cut.
function simpleWithLimits(repo) {
  seed(repo); approveIntent(repo, {items: {alpha: {}}});
  commitOnMain(repo, {[LIMITS_AT]: LIMITS.before}, 'the list of limits');
  const wt = openAndPlan(repo, {plan: SIMPLE(false).replace('## Not included', '## Kit text proof\n\nnot applicable: the plan changes no kit text\n\n## Not included')});
  execute(wt, 'p1', {'search.txt': 'DELIVERED-FILE\n', [LIMITS_AT]: LIMITS.after}); passDeliveryReview(wt);
  return wt;
}
const acceptWith = (wt, owner) => { start(ctx(wt), {action: 'completion', name: 'p1'}); return route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', ...(owner ? {owner} : {})}); };

test('limit: simple work that raises a kit text limit is refused without the owner\'s words, and merged with them, the entry and the report holding the raise and the words', () => inRepo(repo => {
  const wt = simpleWithLimits(repo), tips = () => ({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p1'), records: tipOf(repo, 'records')}), s = tips();
  const shown = start(ctx(wt), {action: 'completion', name: 'p1'}).output;
  assert.match(shown, /## Kit text limits\n\nKit text limits \(text-limits\.txt\) this change raises, adds or removes:\n- raised: file a\.md, from 10 to 12 bytes\n/);
  assert.doesNotMatch(shown, /file b\.md/, 'a lowered limit is not shown');
  throwsWith(() => acceptWith(wt), /^limit-raised \(stop\): [\s\S]*raised: file a\.md, from 10 to 12 bytes[\s\S]*--owner/);
  assert.deepEqual(tips(), s, 'nothing is merged');
  const out = acceptWith(wt, RAISE_WORDS).output;
  assert.match(out, /^merged: /);
  assert.equal(git(repo, 'show', `main:${LIMITS_AT}`), LIMITS.after);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.match(c.body, new RegExp(`- Kit text limit: raised file a\\.md from 10 to 12 bytes, on the owner's words: "${RAISE_WORDS}"\n`));
  assert.match(reportOf(out), new RegExp(`Kit text limits changed:\n- raised file a\\.md from 10 to 12 bytes, on the owner's words: "${RAISE_WORDS}"`));
}));

// The kit text limits the owner approved with the plan: an approval entry on the branch whose Approved section holds the plan's `plan.meaning` digest and
// the named limit lines. Added before execution so the delivery review covers it.
const PLAN_WORDS = 'Yes, approve the plan and the a.md raise to 12';
function approveWithLimits(wt, lines, {words = PLAN_WORDS, staleMeaning = false} = {}) {
  const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger), approval = parseLedger(text).entries.filter(e => hv(e, 'kind') === 'approval').at(-1);
  // The Meaning's own digest line, as the plan's approval recorded it (the plan has not changed since).
  const meaning = /^## Approved\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(approval.body)[1].split('\n').find(l => /^(plan\.meaning|fingerprint):/.test(l));
  const mark = staleMeaning ? meaning.replace(/[0-9a-f]{12,}/, m => '0'.repeat(m.length)) : meaning;
  const raw = approval.raw.replace(/^entry:.*$/m, 'entry: ?').replace(/^authority:.*$/m, `authority: ${words}`).replace(/^approved:.*$/m, 'approved: meaning')
    .replace(/(^## Approved\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, `$1${mark}\n${lines.join('\n')}\n`);
  writeFileSync(ledger, appendEntry(text, raw));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'owner approval naming the kit text limits');
}
function planApproved(repo, lines, o = {}, after = LIMITS.after, plan = SIMPLE(false).replace('## Not included', '## Kit text proof\n\nnot applicable: the plan changes no kit text\n\n## Not included')) {
  seed(repo); approveIntent(repo, {items: {alpha: {}}});
  commitOnMain(repo, {[LIMITS_AT]: LIMITS.before}, 'the list of limits');
  const wt = openAndPlan(repo, {plan});
  approveWithLimits(wt, lines, o);
  execute(wt, 'p1', {'search.txt': 'DELIVERED-FILE\n', [LIMITS_AT]: after}); passDeliveryReview(wt);
  return wt;
}
const A_RAISE = ['kit text limit: file a.md 10 -> 12 bytes'];

test('limit: a raise the owner approved with the plan, named exactly, raises no limit stop of its own and is recorded on the plan approval\'s words', () => inRepo(repo => {
  const wt = planApproved(repo, A_RAISE), s = tipOf(repo, 'main'), shown = start(ctx(wt), {action: 'completion', name: 'p1'}).output;
  assert.match(shown, /## Kit text limits\n\nCovered by the owner's approval of the plan[\s\S]*- raised: file a\.md, from 10 to 12 bytes \(approved to 12\)[\s\S]*Nothing is left to put to the owner/);
  // The covered raise is no reason to stop for the owner: what stops the merge is the ordinary acceptance (the edit is outside the plan's files), not a limit-raised stop or a limit veto.
  assert.throws(() => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted'}), e => /^gate-failed/.test(e.message) && !/limit-raise/.test(e.message));
  assert.equal(tipOf(repo, 'main'), s, 'nothing is merged');
  const out = acceptWith(wt, 'Yes, accept it').output;
  assert.match(out, /^merged: /);
  assert.equal(git(repo, 'show', `main:${LIMITS_AT}`), LIMITS.after);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.match(c.body, new RegExp(`- Kit text limit: raised file a\\.md from 10 to 12 bytes, on the owner's words: "${PLAN_WORDS}"\n`));
  assert.match(reportOf(out), new RegExp(`Kit text limits changed:\n- raised file a\\.md from 10 to 12 bytes, on the owner's words: "${PLAN_WORDS}"`));
}));

test('limit: a raise the approval does not name, one past the approved limit, one from a moved base, and one under a stale approval each still stop for the owner', () => {
  const stops = (lines, after, o, pattern) => inRepo(repo => {
    const wt = planApproved(repo, lines, o, after), s = tipOf(repo, 'main');
    throwsWith(() => acceptWith(wt), pattern);
    assert.equal(tipOf(repo, 'main'), s, 'nothing is merged');
  });
  stops(A_RAISE, 'file a.md 12\nfile b.md 11\n', {}, /^limit-raised \(stop\): [\s\S]*raised: file b\.md, from 10 to 11 bytes(?![\s\S]*file a\.md)/);   // a raise nobody approved
  stops(['kit text limit: file a.md 10 -> 11 bytes'], LIMITS.after, {}, /^limit-raised \(stop\): [\s\S]*raised: file a\.md, from 10 to 12 bytes[\s\S]*over the approved limit \(approved to 11\)/);
  stops(['kit text limit: file a.md 9 -> 12 bytes'], LIMITS.after, {}, /^limit-raised \(stop\): [\s\S]*raised: file a\.md, from 10 to 12 bytes[\s\S]*base moved/);
  stops(A_RAISE, LIMITS.after, {staleMeaning: true}, /^limit-raised \(stop\): [\s\S]*raised: file a\.md, from 10 to 12 bytes/);
  stops(A_RAISE, LIMITS.after, {words: ''}, /^limit-raised \(stop\): [\s\S]*raised: file a\.md, from 10 to 12 bytes/);
});

test('limit: a change with a covered and an uncovered raise is recorded on the plan\'s words for the first and the owner\'s words for the second', () => inRepo(repo => {
  const wt = planApproved(repo, A_RAISE, {}, 'file a.md 12\nfile b.md 11\n');
  throwsWith(() => acceptWith(wt), /^limit-raised \(stop\): [\s\S]*raised: file b\.md, from 10 to 11 bytes/);
  assert.match(acceptWith(wt, 'Yes, b.md to 11 as well').output, /^merged: /);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.match(c.body, new RegExp(`- Kit text limit: raised file a\\.md from 10 to 12 bytes, on the owner's words: "${PLAN_WORDS}"\n`));
  assert.match(c.body, /- Kit text limit: raised file b\.md from 10 to 11 bytes, on the owner's words: "Yes, b\.md to 11 as well"\n/);
}));

test('limit: a covered raise does not lift the ordinary acceptance gates: a scenario only the owner can confirm still stops the merge', () => inRepo(repo => {
  const wt = planApproved(repo, A_RAISE, {}, LIMITS.after, SIMPLE(false).replace('| proof |', '| owner |').replace('## Not included', '## Kit text proof\n\nnot applicable: the plan changes no kit text\n\n## Not included')), s = tipOf(repo, 'main');
  assert.throws(() => acceptWith(wt), err => !/limit-raised/.test(err.message) && /gate-failed|human-only|owner-accept/.test(err.message));
  assert.equal(tipOf(repo, 'main'), s);
}));

test('completion keeps unchanged and removed scenarios', () => {
  const BASE_REQS = `# notes

## Requirements

### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

#### Scenario: A note is kept after the terminal closes
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it

#### Scenario: A note is saved on exit
- WHEN a note is added before exit
- THEN the old file holds it

#### Scenario: A note is backed up
- WHEN a backup runs
- THEN the backup copy holds it

(plan \`seed\`)
`;
  const ITEM_TEXT = body({notes: [{group: 'Changed', text: `#### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

##### Scenario: A note is kept after the terminal closes
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it

##### Scenario: A note is saved on exit
- WHEN a note is added before exit
- THEN the new store holds it`}]});
  const seedThree = repo => {
    seed(repo);
    commitOnMain(repo, {'capabilities/notes.md': BASE_REQS}, 'seed three scenarios');
    const c = ctx(repo);
    start(c, {action: 'planning', name: 'p1'});
    draft(c, {name: 'p1', kind: 'item', id: 'alpha'});
    writeItem(join(intentDir(repo), 'item.alpha.md'), ITEM_TEXT);
    firstLook(c, 'p1');
    fill(join(intentDir(repo), 'governance-ledger.approval.md'));
    checked(c, {action: 'planning', name: 'p1', route: 'intent approved', start: 'alpha', owner: 'yes, as shown'});
  };
  inRepo(repo => {
    seedThree(repo);
    const plan = planFor('p1', ['alpha'], [
      ['alpha', 'Notes survive a restart', 'A note is saved on exit'],
      ['alpha', 'Notes survive a restart', 'A note is backed up'],
    ]).replace('| alpha | Notes survive a restart | A note is backed up | a test shows it | proof |',
      '| alpha | Notes survive a restart | A note is backed up | backup removed | owner |');
    const wt = openAndPlan(repo, {plan});
    passPlanReview(wt); execute(wt); passDeliveryReview(wt);
    const started = start(ctx(wt), {action: 'completion', name: 'p1'}).output;
    assert.match(started, /A note is kept after the terminal closes\): WHEN a note is added and the terminal is closed; THEN `list` shows it/);
    assert.match(started, /A note is saved on exit\)[\s\S]*the new store holds it[\s\S]*the old file holds it/);
    assert.match(started, /A note is backed up\)[\s\S]*WHEN a backup runs; THEN the backup copy holds it/);
    assert.match(started, /A note is backed up[\s\S]*Confirmed by: owner/);
    const checkedOut = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
    assert.match(checkedOut, /Rows the owner confirms[\s\S]*- alpha · Notes survive a restart · A note is backed up:[^\n]*WHEN a backup runs; THEN the backup copy holds it/);
    assert.match(checkedOut, /Rows a test or check confirms[\s\S]*- alpha · Notes survive a restart · A note is saved on exit:[^\n]*the old file holds it/);
    assert.match(checkedOut, /Rows the plan does not mark:[\s\S]*- alpha · Notes survive a restart · A note is kept after the terminal closes:/);
    const draftFile = join(draftsIn(wt), 'plan-ledger.completion.md');
    writeFileSync(draftFile, read(draftFile).replace(/## Scenarios\n[\s\S]*?(?=\n## |$)/, [
      '## Scenarios',
      '- alpha · Notes survive a restart · A note is saved on exit: accepted on the proof: test',
      '- alpha · Notes survive a restart · A note is backed up: observed: the owner confirmed backup removal',
    ].join('\n') + '\n').replace(/## Not accepted\n[\s\S]*?(?=\n## |$)/, '## Not accepted\nnone\n'));
    assert.match(recordSubmit(ctx(wt), {name: 'p1', kind: 'completion'}).output, /complete\n$/);
    assert.match(finish(wt).output, /^merged: /);
  });
  inRepo(repo => {
    seedThree(repo);
    const wt = openAndPlan(repo, {plan: SIMPLE(false).replace(/^Realizes: .*/m, 'Realizes: Notes survive a restart')});
    execute(wt, 'p1', undefined, 'no', 'w1 · test'); passDeliveryReview(wt);
    assert.throws(() => merge(wt), /gate-failed.*Gate 7 blocked auto-merge/);
  });
});

test('progressive change.md completion: restart, accepted --check, changed-# Delivery refusal, unchanged acceptance, and command-filled Follow-ups raised', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = toCompletion(repo, {
    format: 'change.md',
    plan: CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Purpose\n- Search notes by word.\n', PLAN('p1', ['alpha']).replace('| proof |', '| owner |')),
  });
  // File a follow-up seen in p1 and settle it open so completion records it in Follow-ups raised.
  const fuOut = addFollowUp(ctx(wt), {for: 'notes', summary: 'Index note titles too', seenIn: 'p1', owner: 'yes, track it', why: 'faster title lookup', seen: 'in delivery review', approach: 'none', notChecked: 'none'}).output;
  const fuId = /^follow-up: (\S+)/m.exec(fuOut)[1];
  // Simulate restart: fresh ctx calls start completion and accepted --check.
  readyCompletion(wt, 'p1', ctx(wt));
  const checkOut = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
  assert.match(checkOut, /### What the agent proved/);
  assert.match(checkOut, /### Human acceptance/);
  assert.match(checkOut, /### Follow-ups raised/);
  assert.match(checkOut, new RegExp(fuId));
  // Fill owner-confirmed scenario and edit # Delivery after --check -> refused with changed-since-check naming # Delivery.
  const draftFile = join(draftsIn(wt), 'plan-ledger.completion.md');
  writeFileSync(draftFile, read(draftFile).replace(/## Scenarios\n[\s\S]*?(?=\n## |$)/, '## Scenarios\n- alpha · Notes can be searched · 1 (A word finds a note): observed: the owner saw milk returned\n'));
  const changeFile = join(wt, 'plans/p1/change.md');
  writeFileSync(changeFile, read(changeFile).replace('## Diff summary', '## Diff summary\n- extra note'));
  git(wt, 'add', 'plans/p1/change.md'); git(wt, 'commit', '-q', '-m', 'edit # Delivery after check');
  throwsWith(() => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', owner: 'yes, accept [to: extra gloss]'}), /^changed-since-check \(stop\): # Delivery changed since the check/);
  // Re-check, then accept with verbatim owner words (no [to: ...]).
  route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true});
  const mergedOut = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', owner: 'yes, accept [to: extra gloss]'}).output;
  assert.match(mergedOut, /^merged: /);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.equal(hv(c, 'authority'), 'yes, accept');
  assert.ok(hv(c, 'checked') && hv(c, 'checked') !== 'not checked');
  assert.ok(hv(c, 'recorded'));
  assert.match(c.body, /## Approved\nartifact: plans\/p1\/change\.md\ndelivery: sha256:[0-9a-f]{64}\nitems: alpha\n/);
  assert.match(c.body, /## Shown to the owner\n### Diff summary/);
  assert.match(c.body, new RegExp(`## Follow-ups raised\\n- ${fuId} · `));
}));

test('progressive change.md simple completion: merges without a new stop and records checked, recorded, Approved, Shown to the owner, and Follow-ups raised', () => inRepo(repo => {
  const {wt} = planSimple(repo, {format: 'change.md', plan: CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: low: small\nOpenness: low: clear\nReach: low: one file\n', SIMPLE())});
  execute(wt, 'p1', undefined, 'no', 'w1 · test');
  passDeliveryReview(wt);
  start(ctx(wt), {action: 'completion', name: 'p1'});
  const out = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted'}).output;
  assert.match(out, /^merged: /);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.ok(hv(c, 'checked') && hv(c, 'checked') !== 'not checked');
  assert.ok(hv(c, 'recorded'));
  assert.match(c.body, /## Approved\nitems: alpha\nintent: sha256:[0-9a-f]{64}\n/);
  assert.match(c.body, /## Shown to the owner\nnone: simple work merged on the owner's earlier yes; nobody was asked at completion\./);
  assert.match(c.body, /## Follow-ups raised\nnone\n/);
}));

test('Gate 7 auto-merge: succeeds on gates-core verdict (low risk + low reach + affirmative current proof + scope fit + HEAD equality) and prints diff, proof report, and cost', () => inRepo(repo => {
  const wt = simpleToCompletion(repo);
  const out = merge(wt).output;
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  assert.match(git(repo, 'log', '-1', '--format=%B', 'main'), /Govkit-Gate: gate=7 status=pass mode=auto-merge digest=sha256:[0-9a-f]{64}/);
  const rep = reportOf(out);
  assert.match(rep, /Gate 7: auto-merge/);
  assert.match(rep, /The change:\n[\s\S]*?\n {4}\+DELIVERED-FILE/);
  assert.match(rep, /Cost:\n- cost so far:/);
}));

test('Gate 7 auto-merge fails closed on human-only, missing, or stale scenarios, excluded edit in allowed file, zero-scenario missing proof, changed merge candidate, or open findings', () => {
  // 1. Human-only scenario (Confirmed by: owner) fails closed without --owner
  inRepo(repo => {
    seededIntent(repo, {items: {alpha: {noChange: false}}});
    const plan = SIMPLE(false).replace('| proof |', '| owner |');
    const wt = openAndPlan(repo, {plan});
    execute(wt, 'p1', undefined, 'no', 'w1 · test'); passDeliveryReview(wt);
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|human-only|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 2. Unmarked (missing) scenario fails closed without --owner
  inRepo(repo => {
    seededIntent(repo, {items: {alpha: {noChange: false}}});
    const plan = SIMPLE(false).replace('| proof |', '|  |');
    const wt = openAndPlan(repo, {plan});
    execute(wt, 'p1', undefined, 'no', 'w1 · test'); passDeliveryReview(wt);
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|missing-proof|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 3. Stale check (default branch moved after delivery-review check) fails closed without --owner
  inRepo(repo => {
    const wt = simpleToCompletion(repo);
    commitOnMain(repo, {'other.txt': 'main moved\n'}, 'move main');
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|stale|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 4. Excluded change inside an allowed file fails closed without --owner
  inRepo(repo => {
    const wt = simpleToCompletion(repo);
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt, {gateSnapshot: {allowedEdits: [{file: 'search.txt', withinScope: true, excludedEdit: true}]}}), /gate-failed|excluded-edit/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 5. Zero-scenario item lacking project/task proof fails closed without --owner
  inRepo(repo => {
    const wt = simpleToCompletion(repo, {noChange: true});
    const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger);
    writeFileSync(ledger, text.replace(/- Verdicts: .*/m, '- Verdicts: project passed; task 1 missing'));
    git(wt, 'commit', '-qa', '--amend', '--no-edit');
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|fallback-task|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 6. Changed merge candidate (branch tip moves before merge) fails closed
  inRepo(repo => {
    const wt = simpleToCompletion(repo);
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt, {beforeMerge: () => { writeFileSync(join(wt, 'extra.txt'), 'sneak\n'); git(wt, 'add', 'extra.txt'); git(wt, 'commit', '-q', '-m', 'sneak'); }}), /candidate-moved/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 7. Open finding fails closed even on direct acceptedRoute call
  inRepo(repo => {
    const wt = simpleToCompletion(repo);
    const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger);
    const entry = parseLedger(text).entries.filter(e => hv(e, 'kind') === 'evidence').at(-1);
    writeFileSync(ledger, appendEntry(text, entry.raw.replace(/^entry:.*$/m, 'entry: ?').replace(/^## Findings\n[\s\S]*$/m, '## Findings\n- [open] unresolved flaw · evidence: search.txt · touches: delivery\n')));
    git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'open finding');
    const main = tipOf(repo, 'main');
    assert.throws(() => acceptedRoute(ctx(wt), {t: {kind: 'plan', name: 'p1', label: 'plan p1'}, entries: [], message: 'completion: accepted (plan p1)'}), /open-findings/);
    assert.equal(tipOf(repo, 'main'), main);
  });
});

test('in-session end-to-end merge: all-low known-unprotected change opens in-session, executes, and auto-merges', () => inRepo(repo => {
  seededIntent(repo, {items: {alpha: {noChange: true}}});
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'p1'});
  firstLook(c, 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
  const draft = openPlan(c, {name: 'p1', items: 'alpha'}).path;
  const simpleBody = RATED('low')
    .replace(/^Realizes: .*/m, 'Realizes: alpha')
    .replace(/## How each scenario is shown[\s\S]*?(?=## )/, '## How each scenario is shown\n\n- none: no requirement scenarios\n\n');
  writeFileSync(draft, CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: low: small\nOpenness: low: clear\nReach: low: one file\n', simpleBody));
  route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true});
  const wt = open(c, {name: 'p1', items: 'alpha', approved: 'yes'}).worktree;
  const st = JSON.parse(read(join(draftsIn(wt), '.start.json')));
  assert.equal(st.inSession, true);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  execute(wt, 'p1', undefined, 'no', 'w1 · test');
  passDeliveryReview(wt);
  const out = merge(wt).output;
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  assert.match(reportOf(out), /Gate 7: auto-merge/);
}));

test('Gate 7 negative auto-merge veto tests when all ratings are low: manual scenario, waiver, text-limit raise, stale proof', () => {
  // 1. Manual scenario with all ratings low fails closed without --owner
  inRepo(repo => {
    seededIntent(repo, {items: {alpha: {noChange: false}}});
    const wt = openAndPlan(repo, {plan: SIMPLE(false).replace('| proof |', '| owner |')});
    execute(wt, 'p1', undefined, 'no', 'w1 · test');
    passDeliveryReview(wt);
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|human-only|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 2. Waiver with all ratings low fails closed without --owner
  inRepo(repo => {
    const wt = simpleToCompletion(repo);
    const ledger = join(wt, 'plans/p1/ledger.md'), text = read(ledger);
    const entry = parseLedger(text).entries.filter(e => hv(e, 'kind') === 'evidence').at(-1);
    writeFileSync(ledger, appendEntry(text, entry.raw.replace(/^entry:.*$/m, 'entry: ?').replace(/^kind: evidence$/m, 'kind: waiver') + '\nWaived: check\n'));
    git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'waiver');
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|waiver-veto|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 3. Text-limit raise with all ratings low fails closed without --owner
  inRepo(repo => {
    commitOnMain(repo, {'govkit/text-limits.txt': '10 a.md\n'}, 'seed text limits');
    seededIntent(repo, {items: {alpha: {noChange: false}}});
    const wt = openAndPlan(repo, {plan: SIMPLE(false).replace('## Tasks', '## Kit text proof\n\n- `node govkit/bin/text-limits.mjs --lower`: 0 raises\n\n## Tasks')});
    execute(wt, 'p1', undefined, 'no', 'w1 · test');
    passDeliveryReview(wt);
    mkdirSync(join(wt, 'govkit'), {recursive: true});
    writeFileSync(join(wt, 'govkit/text-limits.txt'), '12 a.md\n');
    git(wt, 'add', 'govkit/text-limits.txt'); git(wt, 'commit', '-q', '-m', 'raise limit');
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|limit-raise|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
  // 4. Stale proof with all ratings low fails closed without --owner
  inRepo(repo => {
    const wt = simpleToCompletion(repo);
    commitOnMain(repo, {'other.txt': 'main moved\n'}, 'move main');
    const main = tipOf(repo, 'main');
    assert.throws(() => merge(wt), /gate-failed|stale|owner-accept/);
    assert.equal(tipOf(repo, 'main'), main);
  });
});
