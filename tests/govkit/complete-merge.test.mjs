// The route `completion … accepted` and what `start completion` shows (docs/completion.md), on scratch repositories in the OS
// temp folder. No launcher: the real `paseo` and `pi` are never called.
// This file: the merge route, its refusals, the default branch moving, the publication policy and a bare origin.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, readdirSync, cpSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {start, next, draftPlan as openPlan} from '../../govkit/bin/lib/action.mjs';
import {accepted as acceptedRoute} from '../../govkit/bin/lib/complete.mjs';
import {simpleReport, preflightBlockers, requirementChanges, completionScenarios, completionReviewLines, deliveredLines, ratingLinesFrom, appliedText, confirmRows, confirmLines} from '../../govkit/bin/lib/complete-core.mjs';
import {parseItem, parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {INPUT_VERSION} from '../../govkit/bin/lib/verification-inputs.mjs';
import {items as itemsView} from '../../govkit/bin/lib/items.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {kitRoot, firstLook, git, inRepo, ctx, refused, intentDir, read, fill, edit, seed, writeItem, approveIntent, checked, REQS, writePurpose, withBody, route, itemBody, built} from './fixtures.mjs';
import {draftsIn, body, add, change, remove, planFor, toCompletion, readyCompletion, accept, finish, OWNER, tipOf, openAndPlan, planSimple, passPlanReview, execute, passDeliveryReview, seededIntent} from './flow.mjs';
import {level as setLevel} from '../../govkit/bin/lib/level.mjs';
import {add as addFollowUp} from '../../govkit/bin/lib/follow-up.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {PLAN} from './fixtures.mjs';
import {fake} from './hand-shared.mjs';
import {commitOnMain, reviewed, readyReviewed, state, throwsWith, hv, BALANCED, bareOrigin, cleanup} from './complete-shared.mjs';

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

test('accepted with check.none set says why there is no check', () => inRepo(repo => {
  const wt = readyReviewed(repo, {config: 'check:\n  none: a documentation project\n'});
  const out = accept(wt).output;
  assert.match(out, /\nproject check: no check: a documentation project\n/);
}));

test('two items touching two capabilities: add, change and remove applied, numbers never reused, a new requirements file', () => inRepo(repo => {
  seed(repo);
  commitOnMain(repo, {'capabilities/notes.md': `${REQS}\n### Requirement: Notes can be listed (R2)\nA list shows every note.\n\n#### Scenario: Two notes exist\n- WHEN two notes exist and \`list\` runs\n- THEN both are printed\n\n(plan \`seed\`)\n`});
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'p0'});
  draft(c, {name: 'p0', kind: 'purpose', id: 'tags'}); writePurpose(join(intentDir(repo, 'p0'), 'purpose.tags.md'), 'tags');
  draft(c, {name: 'p0', kind: 'item', id: 'alpha'});
  writeItem(join(intentDir(repo, 'p0'), 'item.alpha.md'), body({notes: [change(1, 'Notes survive a restart'), remove(2, 'Notes can be listed')]}));
  draft(c, {name: 'p0', kind: 'item', id: 'beta'});
  writeItem(join(intentDir(repo, 'p0'), 'item.beta.md'), body({notes: [add('Notes have tags')], tags: [add('Tags are listed')]}));
  // gamma clashes with both: it removes R2 too and adds a name beta adds.
  draft(c, {name: 'p0', kind: 'item', id: 'gamma'});
  writeItem(join(intentDir(repo, 'p0'), 'item.gamma.md'), body({notes: [remove(2, 'Notes can be listed'), add('Notes have tags')]}));
  firstLook(c, 'p0');
  fill(join(intentDir(repo, 'p0'), 'governance-ledger.approval.md'));
  checked(c, {action: 'planning', name: 'p0', route: 'intent approved', start: 'alpha', owner: 'all three'});
  // The clash is found when the items are put in one plan, not at completion (r5 finding 5).
  start(c, {action: 'planning', name: 'p1'});
  throwsWith(() => openPlan(c, {name: 'p1', items: 'alpha,beta,gamma'}), /^items-invalid \(retry-safe\): the items alpha, beta, gamma cannot all be applied: notes: R2 is changed or removed twice; add "Notes have tags": a requirement of that name already exists in notes; .*Nothing was written\.$/);
  const plan = planFor('p1', ['alpha', 'beta'], [['alpha', 'Notes survive a restart'], ['beta', 'Notes have tags'], ['beta', 'Tags are listed']]);
  const wt = toCompletion(repo, {items: ['alpha', 'beta'], plan});
  const shown = readyCompletion(wt);
  assert.match(shown, /\n- `plan-ledger` › completion — `record-answer` · draft: [^\n]*plan-ledger\.completion\.md[^\n]*\n- `capability` › requirements — `apply-delivered` · when: on accepted\n\n/);
  assert.ok(shown.includes('`govkit rule findings`') && shown.includes('## Scenarios') && !shown.includes('## Template'));
  assert.match(shown, /## Requirement changes\n\n### notes\n\n- added R3 · Notes have tags\n- changed R1 · Notes survive a restart\n- removed R2 · Notes can be listed\n\n### tags\n\n- added R1 · Tags are listed\n\nItems delivered by a yes: alpha, beta\n/);
  assert.match(shown, /## Scenarios\n\n- alpha · Notes survive a restart · 1 \(It is tried again\): WHEN notes survive a restart is tried again; THEN it still works\n {2}- What the owner will see: a test shows it\n {2}- Confirmed by: proof\n- beta · Notes have tags · 1 \(It is tried\): /);
  const out = accept(wt).output;
  assert.match(out, /\nrequirement: notes: added R3 · Notes have tags\nrequirement: notes: changed R1 · Notes survive a restart\nrequirement: notes: removed R2 · Notes can be listed\nrequirement: tags: added R1 · Tags are listed\nitems delivered: alpha, beta\n/);
  const notes = git(repo, 'show', 'main:capabilities/notes.md');
  assert.match(notes, /### Requirement: Notes survive a restart \(R1\)\nNotes survive a restart holds, now better\.\n\n#### Scenario: It is tried again\n- WHEN notes survive a restart is tried again\n- THEN it still works\n\n\(plan `p1`\)\n/);
  assert.match(notes, /### Requirement: Notes can be listed \(R2\) \(removed\)\n\(plan `p1`\)\n/);
  assert.match(notes, /### Requirement: Notes have tags \(R3\)\n/);
  assert.doesNotMatch(notes, /Requirement: Notes have tags \(R2\)/);
  assert.match(git(repo, 'show', 'main:capabilities/tags.md'), /^# tags\n\n## Requirements\n\n### Requirement: Tags are listed \(R1\)\nTags are listed holds\.\n/);
  const e = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.match(e.body, /## Integrated\n- Merged: [0-9a-f]+ \(change\/p1\) into main\n- notes: added R3 · Notes have tags\n- notes: changed R1 · Notes survive a restart\n- notes: removed R2 · Notes can be listed\n- tags: added R1 · Tags are listed\n- Items delivered: alpha, beta\n*$/);
  assert.match(itemsView(ctx(repo), {all: true}).output, /^- gamma: outcome of gamma — stale: notes R2 changed since its base [0-9a-f]+; notes already has a requirement "Notes have tags" \(R3\) · touches notes · depends on nothing\n- alpha: outcome of alpha — delivered · touches notes · depends on nothing\n- beta: outcome of beta — delivered · touches notes, tags · depends on nothing\n$/);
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
  // Main gained a requirement of the name alpha adds: the item is stale (r5 finding 5), shown and refused before any merge.
  inRepo(repo => {
    const wt = reviewed(repo);
    commitOnMain(repo, {'capabilities/notes.md': `${REQS}\n### Requirement: Notes can be searched (R2)\nBy hand.\n\n#### Scenario: A word is given\n- WHEN a word is given\n- THEN notes are found\n\n(plan \`other\`)\n`});
    const shown = readyCompletion(wt);
    assert.match(shown, /## Requirement changes\n\n### notes\n\n- cannot be applied: add "Notes can be searched": a requirement of that name already exists in notes\n/);
    assert.match(shown, /The route accepted will refuse:\n- the item alpha is stale: notes already has a requirement "Notes can be searched" \(R2\)\n- the changes to notes cannot be applied\n/);
    const s = state(repo, wt);
    refused('item-stale', () => accept(wt), 'owner-action');
    assert.deepEqual(state(repo, wt), s);
  });
  // The requirement changes cannot be applied though no item is stale: alpha renames R1 to a name main has since added.
  inRepo(repo => {
    const base = seed(repo);
    commitRecords({repo, message: 'alpha', files: [{path: 'items/alpha.md', content: withBody('alpha', base, body({notes: [change(1, 'Notes persist')]}))}]});
    const wt = toCompletion(repo, {plan: planFor('p1', ['alpha'], [['alpha', 'Notes persist']])});
    commitOnMain(repo, {'capabilities/notes.md': `${REQS}\n### Requirement: Notes persist (R2)\nBy hand.\n\n#### Scenario: A\n- WHEN a\n- THEN b\n\n(plan \`other\`)\n`});
    const shown = readyCompletion(wt);
    assert.match(shown, /- cannot be applied: change R1 "Notes persist": a requirement of that name already exists in notes\n/);
    assert.doesNotMatch(shown, /is stale/);
    const s = state(repo, wt);
    refused('change-failed', () => accept(wt), 'blocked');
    assert.throws(() => accept(wt), /the requirement changes cannot be applied: notes: change R1 "Notes persist": a requirement of that name already exists in notes/);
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

test('Now ready leaves out an item the merge made stale; items shows it stale', () => inRepo(repo => {
  const wt = readyReviewed(repo, {approve: {alpha: {change: true}, beta: {change: true}}, plan: planFor('p1', ['alpha'], [['alpha', 'Notes survive a restart']])});
  const out = accept(wt).output;
  assert.match(out, /## Now ready\n\nnone\n/);
  assert.match(itemsView(ctx(repo)).output, /^- beta: outcome of beta — stale: notes R1 changed since its base [0-9a-f]+ · touches notes · depends on nothing\n$/);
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

test('start completion prints the evidence, what a yes sets going, and the cost', () => inRepo(repo => {
  const wt = reviewed(repo), out = readyCompletion(wt);
  assert.match(out, /## Evidence\n\nentry: \d+\nkind: evidence\n[\s\S]*summary: EVIDENCE-MARK/);
  assert.match(out, /## What a yes sets going\n\n- merge change\/p1 into main, with the requirement changes above and the completion entry\n- check: no check named\n- publication: policy manual: nothing is pushed \(no remote origin\)\n- cleanup: the worktree .*p1, the branch change\/p1\n/);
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
  const [r] = requirementChanges(items, ['alpha'], c => c === 'notes' ? notes : '', {plan: 'p1'});
  assert.deepEqual([r.capability, r.problems], ['notes', []]);
  assert.deepEqual(r.changed, [{n: 1, name: 'Notes persist'}]);
  assert.deepEqual(r.removed, [{n: 2, name: 'Notes can be listed'}]);
  assert.deepEqual(r.added, [{n: 3, name: 'Notes have tags'}]);
  assert.match(r.text, /### Requirement: Notes persist \(R1\)\nNotes persist holds, now better\./);
  assert.match(r.text, /### Requirement: Notes can be listed \(R2\) \(removed\)\n\(plan `p1`\)/);
  assert.match(r.text, /### Requirement: Notes have tags \(R3\)\nNotes have tags holds\./);
  assert.deepEqual(deliveredLines({changes: [r], items: ['alpha']}), [
    'requirement: notes: changed R1 · Notes persist', 'requirement: notes: removed R2 · Notes can be listed',
    'requirement: notes: added R3 · Notes have tags', 'items delivered: alpha']);
  const clash = requirementChanges({
    alpha: {parsed: {capabilities: [{name: 'notes', ops: [addOp('Notes persist')]}]}},
    beta: {parsed: {capabilities: [{name: 'notes', ops: [addOp('Notes persist')]}]}},
  }, ['alpha', 'beta'], c => c === 'notes' ? notes : '', {plan: 'p1'});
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
  const [applied] = requirementChanges({alpha: {parsed: parseItem(itemBody())}}, ['alpha'], () => REQS, {plan: 'p1'});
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

test('simple work with an item that changes no requirement is merged too; the report says no requirement text was applied', () => inRepo(repo => {
  const wt = simpleToCompletion(repo, {noChange: true});
  const out = merge(wt).output;
  assert.match(reportOf(out), /The requirement text applied:\n- none: the item changes no requirement/);
  assert.doesNotMatch(git(repo, 'show', 'main:capabilities/notes.md'), /R2/);
}));

test('simple work: a raise that keeps it simple is named in the report with its reason', () => inRepo(repo => {
  const wt = simpleToCompletion(repo);
  setLevel(ctx(wt), {name: 'p1', words: ['reach', 'middle'], why: 'RAISE-REASON'});
  assert.match(reportOf(merge(wt).output), /- Reach: middle \(raised from low since the approval\)[^\n]*RAISE-REASON/);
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

test('simple work whose project check fails is not merged', () => inRepo(repo => {
  commitOnMain(repo, {'govkit.yaml': 'check:\n  command: ["node", "-e", "process.exit(1)"]\n'});
  // The failing check is a predictable refusal, and it is now visible before the delivery passes rather than only at the merge.
  seed(repo); approveIntent(repo, {items: {alpha: {noChange: false}}});
  const wt = openAndPlan(repo, {plan: SIMPLE(false)}), main = tipOf(repo, 'main');
  execute(wt, 'p1', undefined, 'no', 'w1 · test');
  assert.throws(() => passDeliveryReview(wt), /check-failed|not-ready|project check/);
  assert.equal(tipOf(repo, 'main'), main);
}));

test('work beyond the simple path still asks: the owner\'s words are needed, and the check names the ratings and any raise since the approval', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: RATED('middle')});
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const file = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md'); fill(file);
  writeFileSync(ledger, appendEntry(read(ledger), read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: passed')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
  passPlanReview(wt); execute(wt);
  setLevel(ctx(wt), {name: 'p1', words: ['reach', 'middle'], why: 'RAISE-REASON'});
  passDeliveryReview(wt);
  const shown = start(ctx(wt), {action: 'completion', name: 'p1'}).output;
  assert.match(shown, /## Ratings and any raise since the approval\n\n- Risk: middle: REASON-OF-RISK\n- Openness: low: one clear way\n- Reach: middle \(raised from low since the approval\)[^\n]*RAISE-REASON/);
  fill(join(draftsIn(wt), 'plan-ledger.completion.md'), {extra: {outcome: 'accepted', summary: 'COMPLETION-MARK'}});
  const main = tipOf(repo, 'main');
  assert.throws(() => merge(wt), /needs-owner|decided by the owner/);
  assert.equal(tipOf(repo, 'main'), main);
  const out = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
  assert.match(out, /ratings and any raise since the approval:\n- Risk: middle: REASON-OF-RISK\n- Openness: low[^\n]*\n- Reach: middle \(raised from low since the approval\)/);
  assert.doesNotMatch(out, /merged on the owner's yes given at the plan/);
  assert.match(finish(wt).output, /^merged: /);
  assert.doesNotMatch(finish(repo).output, /## Report/);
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
  assert.match(yes, /govkit route planning <name> "done in place"/);
  assert.ok(!/^planner: |^Then: govkit draft p1 plan/m.test(yes), yes);
  assert.equal(ownCommits(repo), 0);
  writeFileSync(join(wt, 'README.md'), 'hello\nEDITED\n');
  const out = closeInPlace(wt).output;
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  assert.equal(git(repo, 'show', 'main:README.md'), 'hello\nEDITED\n');
  const plan = git(repo, 'show', 'main:plans/p1/plan.md');
  assert.match(plan, /^Items: alpha\nRisk: low: .*\nOpenness: low: .*\nReach: low: .*\nPath: in place: `grep -q EDITED README\.md`\n/m);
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
    ['a file outside the list', {'search.js': 'x\n'}, /search\.js: it is not in the project's list of files safe to edit in place \(README\.md, govkit\.yaml, docs\/\*\*\/\*\.md, docs\/\*\*\/\*\.txt; the kit's default\)/],
    ['a third file', {'README.md': 'a\n', 'docs/a.md': 'a\n', 'docs/b.md': 'b\n'}, /the edit touches 3 files, and work done in place touches at most 2/],
    ['the list', {'govkit.yaml': 'in_place:\n  - "**"\n'}, /govkit\.yaml: it changes the list of files safe to edit in place/],
    ['the check', {'govkit.yaml': 'check:\n  none: no tests here\n'}, /govkit\.yaml: it changes the project's check/],
    ['the publishing setting', {'govkit.yaml': 'publication: always\n'}, /govkit\.yaml: it changes the publishing setting/],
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

test('limit: work beyond simple shows the raise at the start of completion and records it with the acceptance words; a lowered limit alone is not one', () => {
  inRepo(repo => {
    const wt = reviewed(repo, {origin: r => commitOnMain(r, {[LIMITS_AT]: LIMITS.before}), files: {'search.txt': 'DELIVERED-FILE\n', [LIMITS_AT]: LIMITS.after}});
    const shown = readyCompletion(wt);
    assert.match(shown, /## Kit text limits\n\nKit text limits \(text-limits\.txt\) this change raises, adds or removes:\n- raised: file a\.md, from 10 to 12 bytes\n\nPut these to the owner with the acceptance/);
    accept(wt);
    const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
    assert.equal(hv(c, 'authority'), OWNER);
    assert.match(c.body, new RegExp(`- Kit text limit: raised file a\\.md from 10 to 12 bytes, on the owner's words: "${OWNER}"\n`));
  });
  inRepo(repo => {
    const wt = reviewed(repo, {origin: r => commitOnMain(r, {[LIMITS_AT]: LIMITS.before}), files: {'search.txt': 'DELIVERED-FILE\n', [LIMITS_AT]: 'file a.md 10\nfile b.md 8\n'}});
    assert.doesNotMatch(readyCompletion(wt), /Kit text limits/);
    accept(wt);
    assert.doesNotMatch(parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1).body, /Kit text limit/);
  });
});
