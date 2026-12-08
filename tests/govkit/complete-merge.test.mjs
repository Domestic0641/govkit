// The route `completion … accepted` and what `start completion` shows (docs/completion.md), on scratch repositories in the OS
// temp folder. No launcher: the real `paseo` and `pi` are never called.
// This file: the merge route, its refusals, the default branch moving, the publication policy and a bare origin.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, readdirSync, cpSync} from 'node:fs';
import {join} from 'node:path';
import {recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {start, next, draftPlan as openPlan} from '../../govkit/bin/lib/action.mjs';
import {accepted as acceptedRoute} from '../../govkit/bin/lib/complete.mjs';
import {items as itemsView} from '../../govkit/bin/lib/items.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {kitRoot, firstLook, git, inRepo, ctx, refused, intentDir, read, fill, edit, seed, writeItem, approveIntent, checked, REQS, writePurpose, withBody, route} from './fixtures.mjs';
import {draftsIn, body, add, change, remove, planFor, toCompletion, readyCompletion, accept, finish, OWNER, tipOf, openAndPlan, passPlanReview, execute, passDeliveryReview} from './flow.mjs';
import {level as setLevel} from '../../govkit/bin/lib/level.mjs';
import {add as addFollowUp} from '../../govkit/bin/lib/follow-up.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {PLAN} from './fixtures.mjs';
import {commitOnMain, reviewed, state, throwsWith, hv, BALANCED, bareOrigin, cleanup} from './complete-shared.mjs';

after(cleanup);

test('accepted, no remote: the merge with the requirement added and the completion entry; nothing on records; worktree and branch gone', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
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
  assert.match(out, /\ncost so far: not recorded\nnext: integrated for plan p1\n\nkept: the folder [^\n]+, empty, and the workspace p1[^\n]*\nRun later commands from the main folder: [^\n]+\.\n$/);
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
  commitOnMain(repo, {'govkit.yaml': 'check:\n  none: a documentation project\n'});
  const wt = reviewed(repo); readyCompletion(wt);
  const out = accept(wt).output;
  assert.match(out, /\nproject check: no check: a documentation project\n/);
}));

test('two items touching two capabilities: add, change and remove applied, numbers never reused, a new requirements file', () => inRepo(repo => {
  seed(repo);
  commitOnMain(repo, {'capabilities/notes.md': `${REQS}\n### Requirement: Notes can be listed (R2)\nA list shows every note.\n\n#### Scenario: Two notes exist\n- WHEN two notes exist and \`list\` runs\n- THEN both are printed\n\n(plan \`seed\`)\n`});
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'p0'}); firstLook(c, 'p0');
  draft(c, {name: 'p0', kind: 'purpose', id: 'tags'}); writePurpose(join(intentDir(repo, 'p0'), 'purpose.tags.md'), 'tags');
  draft(c, {name: 'p0', kind: 'item', id: 'alpha'});
  writeItem(join(intentDir(repo, 'p0'), 'item.alpha.md'), body({notes: [change(1, 'Notes survive a restart'), remove(2, 'Notes can be listed')]}));
  draft(c, {name: 'p0', kind: 'item', id: 'beta'});
  writeItem(join(intentDir(repo, 'p0'), 'item.beta.md'), body({notes: [add('Notes have tags')], tags: [add('Tags are listed')]}));
  // gamma clashes with both: it removes R2 too and adds a name beta adds.
  draft(c, {name: 'p0', kind: 'item', id: 'gamma'});
  writeItem(join(intentDir(repo, 'p0'), 'item.gamma.md'), body({notes: [remove(2, 'Notes can be listed'), add('Notes have tags')]}));
  fill(join(intentDir(repo, 'p0'), 'governance-ledger.approval.md'));
  checked(c, {action: 'planning', name: 'p0', route: 'intent approved', owner: 'all three'});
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
    const wt = reviewed(repo); readyCompletion(wt);
    commitOnMain(repo, {'search.txt': 'MAIN SIDE\n'});
    const s = state(repo, wt);
    refused('merge-conflict', () => accept(wt), 'blocked');
    assert.throws(() => accept(wt), /search\.txt.*Nothing was changed\. Merge the default branch into the change and correct it, or take the route blocked\.$/s);
    assert.deepEqual(state(repo, wt), s);
  });
  inRepo(repo => {
    const wt = reviewed(repo); readyCompletion(wt);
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
  const wt = reviewed(repo, {approve: {alpha: {change: true}, beta: {change: true}}, plan: planFor('p1', ['alpha'], [['alpha', 'Notes survive a restart']])});
  readyCompletion(wt);
  const out = accept(wt).output;
  assert.match(out, /## Now ready\n\nnone\n/);
  assert.match(itemsView(ctx(repo)).output, /^- beta: outcome of beta — stale: notes R1 changed since its base [0-9a-f]+ · touches notes · depends on nothing\n$/);
}));

test('an item no longer wanted (dropped on the records branch) is refused; nothing changes', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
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
  const wt = reviewed(repo); readyCompletion(wt);
  const s = state(repo, wt);
  const out = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
  assert.equal(out, 'check passed: completion for plan p1: accepted can be taken.\nwould commit on main: the merge of change/p1\nmerge: clean\nproject check: no check named\nrequirement: notes: added R2 · Notes can be searched\nitems delivered: alpha\nRows a test or check confirms (the Scenarios line says "accepted on the proof: <which>"):\n- alpha · Notes can be searched · A word finds a note: a test finds milk\nAsk the owner, then: govkit route completion p1 "accepted" --owner "<their words>"\n');
  assert.deepEqual(state(repo, wt), s);
  refused('needs-owner', () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted'}), 'owner-action');
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  assert.match(route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output, /\nmerge: already on main\n/);
}));

test('default-moved: the publication policy at the merge base differs from the one read before the merge', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
  const change = tipOf(repo, 'change/p1'), records = tipOf(repo, 'records');
  throwsWith(() => accept(wt, 'p1', {beforeMerge: () => commitOnMain(repo, {'govkit.yaml': 'publication: balanced\n'}, 'policy')}), /^default-moved \(retry-safe\): main moved and its publication policy with it; take the route again/);
  assert.equal(tipOf(repo, 'change/p1'), change); assert.equal(tipOf(repo, 'records'), records);
  assert.ok(existsSync(wt));
}));

test('default-moved: the default branch moved while the merge was built', () => inRepo(repo => {
  const wt = reviewed(repo, {config: `check:\n  command: ["git", "-C", ${JSON.stringify(repo)}, "commit", "-q", "--allow-empty", "-m", "moved"]\n`}); readyCompletion(wt);
  const change = tipOf(repo, 'change/p1'), records = tipOf(repo, 'records');
  refused('default-moved', () => accept(wt), 'retry-safe');
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'main').trim(), 'moved');
  assert.equal(tipOf(repo, 'change/p1'), change); assert.equal(tipOf(repo, 'records'), records);
  assert.ok(existsSync(wt));
}));

test('a call cut after the default branch moved is finished by a second call from the primary checkout: publication and cleanup', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
  const records = tipOf(repo, 'records');
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  assert.equal(git(repo, 'rev-list', '--parents', '-n', '1', 'main').trim().split(' ').length, 3);
  assert.ok(existsSync(wt));
  assert.match(itemsView(ctx(repo), {all: true}).output, /- alpha: outcome of alpha — delivered/, 'delivered as soon as the merge is on main');
  const out = finish(repo).output;
  assert.match(out, /^merged: [0-9a-f]+ into main \(by an earlier call\)\nnot pushed: the policy is manual\nremoved: .*p1, change\/p1\n/);
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.equal(tipOf(repo, 'records'), records);
}));

test('start completion prints the scenarios, evidence, reviews, requirement changes, what a yes sets going, and the cost', () => inRepo(repo => {
  const wt = reviewed(repo), out = readyCompletion(wt);
  assert.match(out, /## Scenarios\n\n- alpha · Notes can be searched · 1 \(A word finds a note\): WHEN a note holds "milk" and `find milk` runs; THEN the note is printed\n {2}- What the owner will see: a test finds milk\n {2}- Confirmed by: proof\n/);
  assert.match(out, /## Evidence\n\nentry: \d+\nkind: evidence\n[\s\S]*summary: EVIDENCE-MARK/);
  assert.match(out, /## Reviews\n\n- plan-review: route passed · reviewer same context · model unknown · PLAN-REVIEW-MARK\n- delivery-review: route passed · reviewer same context · model unknown · DELIVERY-REVIEW-MARK\n/);
  assert.match(out, /## Requirement changes\n\n### notes\n\n- added R2 · Notes can be searched\n\nItems delivered by a yes: alpha\n\n## Follow-ups this change raised\n\nnone\n/);
  assert.match(out, /## What a yes sets going\n\n- merge change\/p1 into main, with the requirement changes above and the completion entry\n- check: no check named\n- publication: policy manual: nothing is pushed \(no remote origin\)\n- cleanup: the worktree .*p1, the branch change\/p1\n/);
  assert.match(out, /## Cost\n\ncost so far: not recorded\n/);
  assert.doesNotMatch(out, /will refuse/);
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
function simpleToCompletion(repo, {noChange = false, actions = null} = {}) {
  seed(repo); approveIntent(repo, {items: {alpha: {noChange}}});
  const wt = openAndPlan(repo, {plan: SIMPLE(noChange)});
  execute(wt, 'p1', undefined, 'no', 'w1 · test', actions); passDeliveryReview(wt);
  return wt;
}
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

for (const [label, summary] of [['the summary starts with it', 'task 1: Add search'], ['the summary does not', 'Add search']]) {
  test(`simple work: the route merges and the report's line for a task holds the task's number once (${label})`, () => inRepo(repo => {
    seed(repo); approveIntent(repo, {items: {alpha: {}}});
    const wt = openAndPlan(repo, {plan: SIMPLE()});
    start(ctx(wt), {action: 'execute', name: 'p1'});
    writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\n');
    const file = join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md');
    fill(file, {extra: {summary, outcome: 'done', task: '1', worker: 'w1 · test'}});
    route(ctx(wt), {action: 'execute', name: 'p1', route: 'delivered'});
    passDeliveryReview(wt);
    const done = reportOf(merge(wt).output).split('What was done:\n')[1].split('\n\n')[0];
    assert.equal((done.match(/\btask 1\b/g) ?? []).length, 1, done);
  }));
}

test('simple work: the report lists the actions the evidence says were taken, or says none was', () => inRepo(repo => {
  const wt = simpleToCompletion(repo, {actions: '- delete the old index file · where: notes/index.db'});
  assert.match(reportOf(merge(wt).output), /Actions that needed a yes, taken:\n- task 1: delete the old index file · where: notes\/index\.db\n/);
}));
test('simple work: with no action taken the report says so', () => inRepo(repo => {
  const wt = simpleToCompletion(repo, {actions: 'none'});
  assert.match(reportOf(merge(wt).output), /Actions that needed a yes, taken:\n- none was taken\n/);
}));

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
  const wt = simpleToCompletion(repo), main = tipOf(repo, 'main');
  assert.throws(() => merge(wt), /check-failed/);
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
