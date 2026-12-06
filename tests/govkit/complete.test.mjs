// The route `completion … accepted` and what `start completion` shows (docs/completion.md), on scratch repositories in the OS
// temp folder. No launcher: the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, writeFileSync, existsSync, realpathSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {recordSubmit, recordNew} from '../../govkit/bin/lib/record-cmd.mjs';
import {start, next, draftPlan as openPlan} from '../../govkit/bin/lib/action.mjs';
import {defaultOrHead} from '../../govkit/bin/lib/inputs.mjs';
import {accepted as acceptedRoute} from '../../govkit/bin/lib/complete.mjs';
import {items as itemsView} from '../../govkit/bin/lib/items.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, refused, intentDir, read, fill, edit, seed, itemBody, itemRecord, writeItem, approveIntent, checked, REQS, PURPOSE, writePurpose, withBody, route} from './fixtures.mjs';
import {openAndPlan, passPlanReview, draftsIn, body, add, change, remove, planFor, toCompletion, readyCompletion, accept, finish, OWNER, tipOf} from './flow.mjs';

const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
const commitOnMain = (repo, files, msg = 'main work') => {
  for (const [p, t] of Object.entries(files)) { mkdirSync(join(repo, p, '..'), {recursive: true}); writeFileSync(join(repo, p), t); }
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', msg);
};
const ITEMS = {alpha: {}, beta: {deps: ['alpha'], add: 'Notes have tags'}};
// The project seeded (notes R1 on main), the items approved by plan p0, then p1 for alpha carried to where completion is next.
function reviewed(repo, o = {}) {
  seed(repo);
  if (o.config) commitOnMain(repo, {'govkit.yaml': o.config}, 'config');
  o.origin?.(repo);
  approveIntent(repo, {name: 'p0', items: o.approve ?? ITEMS});
  return toCompletion(repo, o);
}
const state = (repo, wt) => ({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p1'), records: tipOf(repo, 'records'),
  draft: read(join(draftsIn(wt), 'plan-ledger.completion.md')), scratch: git(repo, 'worktree', 'list').split('\n').filter(l => l.includes('kit-merge-')).length});
const throwsWith = (fn, re) => assert.throws(fn, e => re.test(e.message), String(re));
const hv = (e, k) => e.header.find(h => h.key === k)?.value;
const BALANCED = 'publication: balanced\n';
const bareOrigin = repo => {
  const bare = tmp('kit-complete-origin-');
  git(bare, 'init', '-q', '--bare');
  git(repo, 'remote', 'add', 'origin', bare);
  git(repo, 'push', '-q', 'origin', 'main');
  return bare;
};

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
  assert.equal(existsSync(wt), false);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.match(next(ctx(repo), {name: 'p1'}).output, /^nothing: the plan ended with accepted/);
  assert.match(out, /\nnot pushed: the policy is manual\n/);
  assert.match(out, /\nproject check: none\nrequirement: notes: added R2 · Notes can be searched\nitems delivered: alpha\n/);
  assert.match(out, /## Now ready\n\n- beta: outcome of beta — ready · touches notes · depends on alpha\n/);
  assert.match(out, /\ncost so far: not recorded\nnext: integrated for plan p1\n$/);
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
  assert.equal(out, 'check passed: completion for plan p1: accepted can be taken.\nwould commit on main: the merge of change/p1\nmerge: clean\nproject check: none\nrequirement: notes: added R2 · Notes can be searched\nitems delivered: alpha\nRows a test or check confirms (the Scenarios line says "accepted on the proof: <which>"):\n- alpha · Notes can be searched · A word finds a note: a test finds milk\nAsk the owner, then: govkit route completion p1 "accepted" --owner "<their words>"\n');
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
  assert.equal(existsSync(wt), false);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.equal(tipOf(repo, 'records'), records);
}));

test('start completion prints the scenarios, evidence, reviews, requirement changes, what a yes sets going, and the cost', () => inRepo(repo => {
  const wt = reviewed(repo), out = readyCompletion(wt);
  assert.match(out, /## Scenarios\n\n- alpha · Notes can be searched · 1 \(A word finds a note\): WHEN a note holds "milk" and `find milk` runs; THEN the note is printed\n {2}- What the owner will see: a test finds milk\n {2}- Confirmed by: proof\n/);
  assert.match(out, /## Evidence\n\nentry: \d+\nkind: evidence\n[\s\S]*summary: EVIDENCE-MARK/);
  assert.match(out, /## Reviews\n\n- plan-review: route passed · reviewer same context · model unknown · PLAN-REVIEW-MARK\n- delivery-review: route passed · reviewer same context · model unknown · DELIVERY-REVIEW-MARK\n/);
  assert.match(out, /## Requirement changes\n\n### notes\n\n- added R2 · Notes can be searched\n\nItems delivered by a yes: alpha\n\n## Follow-ups this change raised\n\nnone\n/);
  assert.match(out, /## What a yes sets going\n\n- merge change\/p1 into main, with the requirement changes above and the completion entry\n- check: no check declared\n- publication: policy manual: nothing is pushed \(no remote origin\)\n- cleanup: the worktree .*p1, the branch change\/p1\n/);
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
  assert.equal(existsSync(wt), false);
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
  start(ctx(repo), {action: 'planning', name: 'p3'});
  throwsWith(() => openPlan(ctx(repo), {name: 'p3', items: 'beta'}), /^default-diverged \(owner-action\): the local main and origin\/main have each moved on; bring them together \(git pull, or publish main\), then run it again\. Nothing was written\.$/);
  readyCompletion(wt2, 'p2');
  const before = {main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p2')};
  throwsWith(() => accept(wt2, 'p2'), /^default-diverged \(owner-action\): the local main and origin\/main have each moved on; .*Nothing was changed\.$/);
  assert.deepEqual({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p2')}, before);
  git(repo, 'pull', '-q', '--no-rebase', '--no-edit', 'origin', 'main');
  assert.match(accept(wt2, 'p2').output, /^merged: [0-9a-f]+ into main/);
  assert.match(openPlan(ctx(repo), {name: 'p3', items: 'beta'}).output, /^draft: .*plan\.md\n/);
});

// ---- the publication policy is read once, at the merge's base (r5 finding 6)
test('a change that edits the publication policy: what the owner is shown is what completion does (the policy at the merge base)', () => {
  for (const cut of [false, true]) inRepo(repo => {
    let bare;
    const wt = reviewed(repo, {origin: r => { bare = bareOrigin(r); }, files: {'govkit.yaml': 'publication: always\n'}});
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
