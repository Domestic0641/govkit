// `govkit route ... --check` and the hint and research number that `start` prints. Scratch repositories; no launcher.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {start, open, draftPlan, planWrittenBasics, planWrittenVerdict, routeCheckGate, changedDraftKeys, draftHolds, followsOf, routeDue, snapshotCheckKind} from '../../govkit/bin/lib/action.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';
import {hashSections, hashLegacyPlanMeaning} from '../../govkit/bin/lib/section-hash.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';
import {parsePlan, planShown, planHow, NO_ACTIONS, NO_ACTIONS_KNOWN, ACTIONS_ONLY, WAY_SAID} from '../../govkit/bin/lib/plan.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {firstLook, draftChecked, git, inRepo, ctx, kitRoot, intentDir, read, fill, seed, itemBody, writeItem, approveIntent, checked, refused, researchDraft, PLAN, CHANGE_PLAN as RAW_CHANGE_PLAN, CHANGE_DELIVERY, writePurpose, openChange, route, toMeaning} from './fixtures.mjs';
const CHANGE_PLAN = (name = 'p1', items = ['alpha']) => RAW_CHANGE_PLAN(name, items, `Items: ${items.join(', ')}\n\nA sample intent.`).replaceAll('Where: here', 'Where: here: search fixture');
import {toCompletion, readyCompletion, accept, draftsIn, wtOf, openAndPlan} from './flow.mjs';
import {add as addFollowUp, set as setFollowUp} from '../../govkit/bin/lib/follow-up.mjs';
import {modelsSet} from '../../govkit/bin/lib/models.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {fake, cleanup} from './hand-shared.mjs';
import {after} from 'node:test';
after(cleanup);

// ---- a snapshot: refs, status, worktrees, every drafts folder's files
// A check stores its fingerprints in the start record, so a snapshot leaves that key out (and the lock folder).
function walk(dir, out = {}) {
  if (!existsSync(dir)) return out;
  for (const f of readdirSync(dir).sort()) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (f === 'owner-text.md') continue;   // the text a check writes to show the owner
    else if (f === '.start.json') { const j = JSON.parse(readFileSync(p, 'utf8')); delete j.check; delete j.receipts; out[p] = JSON.stringify(j); }
    else out[p] = readFileSync(p, 'utf8');
  }
  return out;
}
const pathless = out => out.replace(/the text to show: .*\n/, 'the text to show: PATH\n');
const startOf = dir => JSON.parse(read(join(dir, '.start.json')));
const snap = (repo, ...dirs) => ({refs: git(repo, 'for-each-ref'), status: git(repo, 'status', '--porcelain'), wts: git(repo, 'worktree', 'list'), files: dirs.map(d => walk(join(d, '.govkit', 'drafts')))});
const both = (c, args) => { let a, b; try { route(c, {...args, owner: 'yes'}); } catch (e) { a = e.message; } try { route(c, {...args, check: true}); } catch (e) { b = e.message; } return [a, b]; };
// The answer the command writes when no follow-up is open or offered for the capabilities: a fixture's "Filled in." there would read as a proposal.
const noneOpen = file => writeFileSync(file, read(file).replace('## Follow-ups read\nFilled in.', '## Follow-ups read\nnone open'));

const CHOICE_BEYOND = "### Your choice\n\n1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.\n2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.\n3. Revise: nothing is recorded; tell me what to change.\n4. Withdraw: the change is dropped and nothing is recorded.\n\nSay yes to approve and begin.";
// The text the command composes for one item `It works` (itemBody) of capability `cap`, up to its "Not included".
// `whole`: the name of the requirement it adds, when the item is shown as the ask of simple work: its scope, outcome and requirement text.
const ITEM_BLOCK = (cap, id, mark, whole = '') => `### Item 1 of 1: It works\n\n- Capability: ${cap} (${mark})\n- Depends on: nothing\n\n**Why**\n\nNotes are lost. The owner wants them kept.\n\n**What changes**\n\n- It works.\n\n**You will see**\n\n- It works.\n\n**Not included**\n\nSync.${whole ? `\n\n**Added requirement, in ${cap}**\n\n#### Requirement: ${whole}\nSearching finds notes by a word.\n\n##### Scenario: A word finds a note\n- WHEN a note holds "milk" and \`find milk\` runs\n- THEN the note is printed` : ''}`;
const LOOK = '### Ratings for what starts now\n\n- Risk: low: risk assessed for this fixture\n- Openness: low: openness assessed for this fixture\n- Reach: low: reach assessed for this fixture\n\n';
// The end of the ask of simple work: the known actions, what a yes does, and the way it goes.
const SIMPLE_END = (yes, next = '') => `### Actions that need your yes\n\n${NO_ACTIONS_KNOWN}\n\n### If you say yes\n\n${yes.map(l => `- ${l}\n`).join('')}- ${ACTIONS_ONLY}\n\n${next ? `Recommended next step: ${next}\n\n` : ''}How it goes: ${WAY_SAID.simple}`;
const NEW_TAGS = LOOK + '### New capability: tags\n\nkeeps notes.\n\n' + ITEM_BLOCK('tags', 'alpha', 'new', 'Notes have tags') + '\n\n' + SIMPLE_END(['The wanted item is recorded: item 1, It works (alpha).', 'New capability recorded: tags.']);

test('intent approved --check: refuses as the route would, passes without --owner, changes nothing; the real route then commits', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'}); writePurpose(join(dir, 'purpose.tags.md'), 'tags');
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody({cap: 'nowhere'}));
  fill(join(dir, 'governance-ledger.approval.md'));
  noneOpen(join(dir, 'governance-ledger.approval.md'));
  const [a, b] = both(ctx(repo), args);
  assert.ok(a && a === b && a.startsWith('record-incomplete (retry-safe)'), `${a} / ${b}`);
  writeItem(join(dir, 'item.alpha.md'), itemBody({cap: 'tags', add: 'Notes have tags'}));
  const before = snap(repo, repo);
  const out = route(ctx(repo), {...args, check: true}).output;
  assert.equal(pathless(out), 'check passed: planning for plan p1: intent approved can be taken.\nwould commit on records: ledger.md, capabilities/tags/purpose.md, items/alpha.md\nthe text to show: PATH\n\nPut this to the owner:\n\n' + NEW_TAGS + '\n\nAsk the owner, then: govkit route planning p1 "intent approved" --owner "<their words>"\n');
  assert.equal(read(join(dir, 'owner-text.md')), 'Put this to the owner:\n\n' + NEW_TAGS + '\n');
  assert.ok(!out.includes('Executive summary') && !out.includes('.md)') && out.trimEnd().split('\n').filter(l => l === '### If you say yes').length === 1);
  assert.deepEqual(snap(repo, repo), before);
  assert.deepEqual(Object.keys(startOf(dir).check.drafts).sort(), ['approval metadata', 'governance-ledger.approval.md', 'item.alpha.md', 'ordering recommendation', 'purpose.tags.md', 'ratings', 'what starts now and its ratings']);
  assert.match(route(ctx(repo), {...args, owner: 'yes'}).output, /^commit: [0-9a-f]+ on records: /);
  assert.match(readRecord(repo, 'items/alpha.md'), /^- authority: yes$/m);
  assert.ok(parseLedger(readRecord(repo, 'ledger.md')).entries.at(-1).body.includes(`## Shown to the owner\n${NEW_TAGS}\n`), 'the route records the text the check printed');
}));

test('slim item preserves the decision: a new item needs no retired headings, scope and outcomes survive, and only the scenario delta is asked and recorded', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1');
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(dir, 'item.alpha.md'), `# It works

## Why
Notes are lost. The owner wants them kept.

## What changes
- Notes survive a restart in a database.

## You will see
- A saved note is still listed after a restart.

## Not included
Sync.

## Depends on
none

## Capability: notes

### Changed requirements

#### Requirement: Notes survive a restart (R1)
Notes are kept in a database.

##### Scenario: A note is kept after the terminal closes
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it

##### Scenario: Search finds a saved note
- WHEN a note is stored and \`find milk\` runs
- THEN the note is printed

## Follow-ups taken up
none
`);
  fill(join(dir, 'governance-ledger.approval.md'));
  noneOpen(join(dir, 'governance-ledger.approval.md'));
  const out = route(c, {...args, check: true}).output;
  const marker = 'Put this to the owner:\n\n', end = out.indexOf('\n\nAsk the owner, then: ');
  assert.ok(out.includes(marker) && end > out.indexOf(marker), out);
  const ask = out.slice(out.indexOf(marker) + marker.length, end);
  assert.ok(ask.includes('Notes survive a restart in a database.') && ask.includes('A saved note is still listed after a restart.') && ask.includes('Sync.'), 'scope, outcome and exclusions are kept in the simple ask');
  assert.ok(ask.includes('Search finds a saved note') && ask.includes('the note is printed'), 'the added scenario is shown');
  assert.ok(!ask.includes('A note is kept after the terminal closes') && !ask.includes('a note is added and the terminal is closed'), 'the unchanged scenario is omitted from the simple ask');
  for (const retired of ['Contributes to', 'Why this is the least']) assert.ok(!ask.includes(retired), `${retired} is retired from the ask`);
  assert.ok(ask.includes('### Actions that need your yes') && ask.includes('### If you say yes'), 'approval actions stay in the simple ask');
  assert.equal(read(join(dir, 'owner-text.md')), `${marker}${ask}\n`);
  route(c, {...args, owner: 'yes'});
  const entry = parseLedger(readRecord(repo, 'ledger.md')).entries.at(-1);
  assert.ok(entry.body.includes(`## Shown to the owner\n${ask}\n`), 'the recorded approval holds the same text the check printed');
}));

test('plan written and a review route pass --check without changes, then succeed', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const wt = planAt(repo), d = draftsIn(wt), plan = join(wt, 'plans/p1/change.md');
  writeFileSync(plan, CHANGE_PLAN());
  fill(join(d, 'plan-ledger.approval.md')); fill(join(d, 'governance-ledger.approval.md'));
  const args = {action: 'planning', name: 'p1', route: 'plan written'};
  const good = read(join(d, 'plan-ledger.approval.md'));
  writeFileSync(join(d, 'plan-ledger.approval.md'), good.replace(/^plan: .*$/m, 'plan: other'));
  const [a, b] = both(ctx(wt), args);
  assert.ok(a && a === b && a.startsWith('entry-elsewhere'), `${a} / ${b}`);
  writeFileSync(join(d, 'plan-ledger.approval.md'), good);
  let before = snap(repo, repo, wt);
  assert.match(route(ctx(wt), {...args, check: true}).output, /^check passed/);
  assert.deepEqual(snap(repo, repo, wt), before);
  route(ctx(wt), {...args, owner: 'yes'});
  start(ctx(wt), {action: 'plan-review', name: 'p1'}); fill(join(d, 'plan-ledger.plan-review.md'));
  before = snap(repo, repo, wt);
  assert.match(route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed', check: true}).output, /^check passed/);
  assert.deepEqual(snap(repo, repo, wt), before);
  route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
}));

test('start: the hint for the owner route at each stage, and the number of the next research entry', () => inRepo(repo => {
  seed(repo);
  let out = start(ctx(repo), {action: 'planning', name: 'p1'}).output; firstLook(ctx(repo), 'p1');
  assert.match(out, /\nBefore you ask the owner, check the drafts\. The check exits 0 and prints the text to put to the owner: govkit route planning p1 "intent approved" --check\n$/);
  assert.match(out, /## Research entries\n\nnone\nOther research entries: 0 — list them: govkit research list; show one: govkit research show <n>\nThe next research entry will be number 1\. Entries drafted in this action are numbered in the order they are committed: questions first, then reports and notes\.\n/);
  const dir = intentDir(repo), qf = researchDraft(repo);
  fill(qf, {extra: {status: 'answered'}});
  const one = read(qf); writeFileSync(qf, one.replace(/\n+$/, '') + SEP + one);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  checked(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'});
  assert.equal(parseLedger(git(repo, 'show', 'records:research.md')).entries.length, 2);
  out = start(ctx(repo), {action: 'planning', name: 'p2'}).output; firstLook(ctx(repo), 'p2');
  assert.match(out, /\nThe next research entry will be number 3\. Entries drafted/);
  const wt = openChange(ctx(repo), {name: 'p2', items: 'alpha'}).worktree;
  out = start(ctx(wt), {action: 'planning', name: 'p2'}).output;
  assert.match(out, /\nBefore you ask the owner, check the drafts\. The check exits 0 and prints the text to put to the owner: govkit route planning p2 "plan written" --check\n$/);
}));

// A plan whose Meaning is written and whose tasks are not.
const MEANING_ONLY = () => CHANGE_PLAN().replace(/## Tasks[\s\S]*/, '## Tasks\n\n### Tests\n\n- none: fixture\n\n### Documentation\n\n- none: fixture\n');
const planAt = (repo, name = 'p1', item = 'alpha', session = 's1') => { const c = ctx(repo, {GOVKIT_SESSION: session}); start(c, {action: 'planning', name}); firstLook(c, name); return openChange(c, {name, items: item}).worktree; };

test('an owner route records unchanged drafts; tasks and withdraw are not compared', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  const wt = planAt(repo), d = draftsIn(wt), args = {action: 'planning', name: 'p1', route: 'plan written'}, plan = join(wt, 'plans/p1/change.md');
  // the real order: the Meaning and the approval entry are written, and checked with no task; the check refuses an approval entry not written
  writeFileSync(plan, MEANING_ONLY());
  fill(join(d, 'governance-ledger.approval.md'));   // the plan's approval entry needs no writing: the command fills it from the plan
  const early = route(ctx(wt), {...args, check: true}).output;   // exit 0: it prints the text to put to the owner
  assert.ok(/^check passed for the Meaning: meaning checked; tasks not yet written: .*The command wrote the approval entry from the plan.*after their answer write the tasks, then take the route with --owner\./s.test(early) && early.includes('`develop-plan`'));
  // the early check prints the summary the owner is asked about, as the full check does
  assert.ok(early.includes('\n\nPut this to the owner:\n\n') && early.includes('### How it will be built') && early.indexOf('Put this to the owner') < early.indexOf('`develop-plan`'));
  refused('plan-invalid', () => route(ctx(wt), {...args, owner: 'yes'}), 'retry-safe');   // without --check the tasks are still required
  assert.deepEqual(Object.keys(startOf(d).check.drafts).sort(), ['approval metadata', 'item:alpha', 'plan-ledger.approval.md']);
  assert.deepEqual(Object.keys(startOf(d).check.sections).sort(), ['intent', 'plan.exceptions', 'plan.meaning', 'ratings']);
  // the real route needs the tasks, which come after the check
  writeFileSync(plan, CHANGE_PLAN());
  assert.match(route(ctx(wt), {...args, owner: 'the meaning, yes'}).output, /^commit: /);
  // a Meaning edited after the check is refused, naming the Meaning; withdrawing is never refused
  const wt2 = planAt(repo, 'p2', 'beta', 's2'), d2 = draftsIn(wt2, 'p2'), plan2 = join(wt2, 'plans/p2/change.md');
  writeFileSync(plan2, CHANGE_PLAN('p2', ['beta']).replaceAll('Notes can be searched', 'Notes have tags'));
  fill(join(d2, 'plan-ledger.approval.md')); fill(join(d2, 'governance-ledger.approval.md'));
  const args2 = {...args, name: 'p2'};
  route(ctx(wt2, {GOVKIT_SESSION: 's2'}), {...args2, check: true});
  writeFileSync(plan2, read(plan2).replace('plain grep', 'a regular expression'));
  assert.throws(() => route(ctx(wt2, {GOVKIT_SESSION: 's2'}), {...args2, owner: 'yes'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('# Plan'));
  assert.match(route(ctx(wt2, {GOVKIT_SESSION: 's2'}), {...args2, route: 'withdrawn', owner: 'drop it'}).output, /^commit: /);
}));

// A real records commit and worktree are needed to verify the sequence survives the handoff.
for (const routeName of ['intent approved', 'intent approved and planning']) {
  for (const selection of ['alpha', 'alpha,beta']) {
    test(`${routeName} records the whole dependent sequence with --start ${selection}`, () => inRepo(repo => {
      seed(repo);
      const c = ctx(repo), dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: routeName, start: selection};
      start(c, {action: 'planning', name: 'p1'});
      for (const [id, opts] of Object.entries({alpha: {}, beta: {add: 'Notes have tags'}, gamma: {add: 'Notes have colours', deps: ['alpha']}})) {
        draft(c, {name: 'p1', kind: 'item', id}); writeItem(join(dir, `item.${id}.md`), itemBody(opts));
      }
      firstLook(c, 'p1'); fill(join(dir, 'governance-ledger.approval.md'));
      const out = route(c, {...args, check: true}).output;
      for (const id of ['alpha', 'beta', 'gamma']) assert.ok(out.includes(id), id);
      route(c, {...args, owner: 'yes'});
      for (const id of ['alpha', 'beta', 'gamma']) assert.ok(readRecord(repo, `items/${id}.md`), id);
      assert.match(readRecord(repo, 'items/gamma.md'), /`alpha`: it builds on it/);
      const wt = join(repo, '.govkit', 'worktrees', 'p1');
      if (routeName === 'intent approved') assert.ok(!existsSync(wt), 'approval alone does not start Phase 2');
      else assert.deepEqual(startOf(join(wt, '.govkit', 'drafts', 'plan-p1')).items, selection.split(','));
    }));
  }
}

test('the summary may hold a ### line; the route writes recorded beside checked, approved and the sections it knows; a revised meaning prints its re-check line', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = planAt(repo), d = draftsIn(wt), plan = join(wt, 'plans/p1/change.md'), approval = join(d, 'plan-ledger.approval.md'), args = {action: 'planning', name: 'p1', route: 'plan written'};
  writeFileSync(plan, CHANGE_PLAN());
  fill(approval); fill(join(d, 'governance-ledger.approval.md'));
  // the agent writes nothing of it; the command's sections hold the template's guidance and `approved` is wrong
  const shown = planShown(parsePlan(CHANGE_PLAN()));
  const guided = read(approval).replace(/approved: .*/, 'approved: revised meaning').replace('## Approved\nFilled in.', '## Approved\n> (written by the command)\n> The Meaning part of the plan at this commit, for the items it names. The\n> text is not repeated here. The command fills it.').replace('## What changed\nFilled in.', '## What changed\n').replace('## Follow-ups read\nFilled in.', '## Follow-ups read\n');
  writeFileSync(approval, guided);
  const out = route(ctx(wt), {...args, check: true}).output;
  assert.ok(out.includes(`\nPut this to the owner:\n\n`) && out.includes(shown), out);
  assert.match(route(ctx(wt), {...args, owner: 'the meaning, yes'}).output, /^commit: /);
  const e = parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries[0], h = k => e.header.find(x => x.key === k)?.value;
  assert.equal(h('approved'), 'meaning');
  assert.equal(h('re-check'), undefined, 'a first approval has no re-check line');
  assert.match(h('recorded'), /^\d{4}-\d\d-\d\dT[\d:.]+Z$/);
  assert.match(h('checked'), /^\d{4}-\d\d-\d\dT[\d:.]+Z$/);
  assert.match(e.body, /## Approved\nartifact: plans\/p1\/change\.md\nintent: sha256:[0-9a-f]{64}\nratings: sha256:[0-9a-f]{64}\nplan\.meaning: sha256:[0-9a-f]{64}\nplan\.exceptions: sha256:[0-9a-f]{64}\n/);
  assert.ok(e.body.includes(`## Shown to the owner\n${shown}\n`), 'the command wrote what the owner was shown, from the plan');
  assert.match(e.body, /## What changed\nfirst approval\n/);
  // a revised meaning: the ask and the record show only what changed, with its re-check line under it
  start(ctx(wt), {action: 'plan-review', name: 'p1'}); fill(join(d, 'plan-ledger.plan-review.md')); route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
  start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
  writeFileSync(plan, read(plan).replace('- A sample.', '- Another sample.'));
  fill(approval, {extra: {'re-check': 'in context: one word of a decision'}});
  const revisedOut = route(ctx(wt), {...args, check: true}).output;
  assert.match(revisedOut, /\nPut this to the owner:\n\n#### Executive summary\n\n- Another sample\.\n(?:Removed: A sample\.\n)?\nUnchanged protected sections: [^\n]*\n\nAfter your yes: the planner checks this revision itself, against the findings that caused it; no new fresh review\. Why: one word of a decision Say "fresh review" to have one\.\n/);
  assert.ok(!revisedOut.includes('### How it will be built') && !revisedOut.includes('### Actions that need your yes'), 'the unchanged plan is not reprinted');
}));

// ---- the ratings in the ask
const FIRM = 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file';
const PARTS = '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n';
const ratedPlan = ({simple = false} = {}) => {
  let p = PLAN().replace(/^Review: .*\nWhy: .*/m, FIRM).replace('## Simpler alternatives considered', PARTS + '## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');
  if (simple) p = p.replace(/## Executive summary\n\n- A sample\.\n\n/, '');
  return p;
};
// ---- profiles: the stop while the session is weaker than the work calls for, and the offer while it is stronger
const onModel = (repo, model) => ctx(repo, {GOVKIT_SESSION: 's1', PI_PROVIDER: 'claude-bridge', PI_MODEL: model, PI_REASONING_LEVEL: 'medium'});
const prepared = (repo, model, look) => {
  seed(repo);
  const c = onModel(repo, model), dir = intentDir(repo);
  start(c, {action: 'planning', name: 'p1'});
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  return {c, dir, args: {action: 'planning', name: 'p1', route: 'intent approved'}, look: () => firstLook(c, 'p1', look)};
};
test('profile: while the session is weaker than the planner\'s profile the ratings call for, the check before any ask refuses with the three choices, until a choice of planner is recorded', () => inRepo(repo => {
  const {c, args, look} = prepared(repo, 'claude-sonnet-5-5', ['risk', 'low', 'openness', 'high', 'reach', 'high']);
  refused('no-phase-one-ratings', () => route(c, {...args, check: true}), 'retry-safe');   // before ratings nothing is refused for the profile
  look();
  for (const a of [{check: true}, {owner: 'yes'}]) {
    const e = (() => { try { route(c, {...args, ...a}); } catch (x) { return x; } })();
    assert.ok(e?.message.startsWith('planner-weaker (retry-safe)'), String(e?.message));
    assert.match(e.message, /weaker than the tier slot high\.planner the work calls for: Session: claude-bridge\/claude-sonnet-5-5 · medium.*high\.planner/);
    assert.match(e.message, /\(1\) change this session's model to claude-bridge\/claude-fable-5-2 · low.*\(2\) hand the planning to a new session on high\.planner \(govkit hand p1 --unit planning --brief <file>\).*\(3\) carry on as it is.*govkit models set p1 planner .*--owner/);
  }
  modelsSet(c, {plan: 'p1', role: 'planner', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium', owner: 'carry on as it is'});
  assert.match(route(c, {...args, check: true}).output, /^check passed/, 'a recorded choice of planner covers the profile that was called for');
  firstLook(c, 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
  assert.match(route(c, {...args, check: true}).output, /^check passed/, 'and every weaker one');
}));

// ---- pure --check plan, draft and ledger decisions over plain data.
const T6 = {name: 'p1', label: 'plan p1'};

test('pure: planWrittenBasics checks the plan text, title, item list and printable tasks from plain data', () => {
  assert.throws(() => planWrittenBasics({t: T6, text: '', plan: null, expected: ['alpha']}), e => /^no-plan-file \(retry-safe\): plans\/p1\/plan\.md is not in the worktree; write the plan there\./.test(e.message));
  const base = {name: 'p1', items: ['alpha'], tasks: [{n: null, title: 'Write the tasks'}, {n: 1, title: 'Add search'}]};
  assert.throws(() => planWrittenBasics({t: T6, text: 'x', plan: {...base, name: 'other'}, expected: ['alpha']}), e => /^plan-invalid \(retry-safe\): the plan's title names "other", not p1\./.test(e.message));
  assert.throws(() => planWrittenBasics({t: T6, text: 'x', plan: {...base, items: ['beta']}, expected: ['alpha']}), e => /^plan-invalid \(retry-safe\): the plan's items are beta; the change was opened for alpha\. A plan keeps the items it was opened for\./.test(e.message));
  assert.doesNotThrow(() => planWrittenBasics({t: T6, text: 'x', plan: {...base, items: ['alpha', 'beta']}, expected: ['beta', 'alpha']}));
  const partly = planWrittenBasics({t: T6, text: 'x', plan: base, placeholders: ['Write the tasks'], partly: true, expected: ['alpha']});
  assert.deepEqual(partly.plan.tasks.map(x => x.n), [1]);
  assert.deepEqual(planWrittenBasics({t: T6, text: 'x', plan: base, placeholders: ['Write the tasks'], partly: false, expected: ['alpha']}).plan.tasks.map(x => x.n), [null, 1]);
});

test('pure: planWrittenVerdict lists mechanical problems, accepts a partly Meaning with only tasks missing, and refuses taken and stale items', () => {
  assert.throws(() => planWrittenVerdict({t: T6, bad: ['A: one', 'B: two'], mechanical: ['C: three']}), e => e.message === 'plan-invalid (retry-safe): A: one\n  B: two\n  C: three. Nothing was committed.');
  assert.deepEqual(planWrittenVerdict({t: T6, bad: ['Tests: missing'], partly: true, notes: ['note one']}), {pending: ['Tests: missing'], notes: ['note one']});
  assert.throws(() => planWrittenVerdict({t: T6, bad: ['Tests: missing', 'Other: wrong'], partly: true}), e => /^plan-invalid \(retry-safe\): Tests: missing; Other: wrong\./.test(e.message));
  assert.throws(() => planWrittenVerdict({t: T6, bad: ['Tests: missing'], partly: false}), e => /^plan-invalid \(retry-safe\): Tests: missing\./.test(e.message));
  const many = Array.from({length: 10}, (_, i) => `Problem ${i + 1}: x`);
  assert.throws(() => planWrittenVerdict({t: T6, bad: many}), e => /Problem 8: x \(\+2 more\)/.test(e.message));
  assert.throws(() => planWrittenVerdict({t: T6, taken: [{id: 'alpha', plan: 'p2'}, {id: 'beta', plan: 'p3'}]}), e => /^item-taken \(stop\): the item alpha is already planned by the open plan p2; the item beta is already planned by the open plan p3; one item has one plan\./.test(e.message));
  assert.throws(() => planWrittenVerdict({t: T6, stale: [{id: 'alpha', why: ['it moved'], stage: 'intent'}]}), e => /^item-stale \(owner-action\): the item alpha is stale: it moved; draft it again \(govkit draft p1 item alpha\), submit it \(govkit record submit p1 item --id alpha\), and have the owner approve it against the requirements as they are now\./.test(e.message));
  assert.throws(() => planWrittenVerdict({t: T6, stale: [{id: 'alpha', why: ['it moved'], stage: 'open'}]}), e => /it is approved with the plan rather than through a separate intent-approval route/.test(e.message));
});

test('pure: routeCheckGate compares plain fingerprints with the stored check and skips owner-free and unchecked routes', () => {
  const drafts = {'plan.md': 'a', 'plan-ledger.approval.md': 'b'};
  assert.doesNotThrow(() => routeCheckGate({action: 'planning', name: 'plan written', t: T6, stopped: true, byItem: false, drafts, was: {group: 'plan written', drafts: {...drafts}}}));
  assert.throws(() => routeCheckGate({action: 'planning', name: 'plan written', t: T6, stopped: true, byItem: false, drafts, was: null}), e => /^no-check \(stop\): no check was run for plan written; run govkit route planning p1 "plan written" --check, show the owner what it checked, and ask again\./.test(e.message));
  assert.throws(() => routeCheckGate({action: 'planning', name: 'plan written', t: T6, stopped: true, byItem: false, drafts, was: {group: 'intent approved', drafts}}), e => /^no-check \(stop\)/.test(e.message));
  assert.throws(() => routeCheckGate({action: 'planning', name: 'plan written', t: T6, stopped: true, byItem: false, drafts: {'plan.md': 'changed', 'plan-ledger.approval.md': 'b'}, was: {group: 'plan written', drafts}}), e => /^changed-since-check \(stop\): plan\.md changed since the check \(an owner is asked only about what was checked\); check again: govkit route planning p1 "plan written" --check, and show the owner the changed text\./.test(e.message));
  assert.doesNotThrow(() => routeCheckGate({action: 'planning', name: 'plan written', t: T6, stopped: true, byItem: true, drafts: {}, was: null}));
  assert.doesNotThrow(() => routeCheckGate({action: 'planning', name: 'corrected', t: T6, stopped: true, byItem: false, drafts: {}, was: null}));
  assert.doesNotThrow(() => routeCheckGate({action: 'planning', name: 'plan written', t: T6, stopped: false, byItem: false, drafts: {}, was: null}));
  assert.deepEqual(changedDraftKeys({drafts: {a: '1', b: '2'}, was: {drafts: {a: '1', b: '3', c: '4'}}}), ['b', 'c']);
  assert.deepEqual(changedDraftKeys({drafts: {a: '1'}, was: null}), ['a']);
});

test('pure: draftHolds returns the current conditions, a kept draft\'s conditions, or upgrades a kept simple draft that left the simple path', () => {
  const now = {simple: false, holds: ['beyond']}, simpleNow = {simple: true, holds: ['simple']};
  assert.equal(draftHolds({open: true, started: null, file: 'x.md', making: false, now}), now);
  assert.equal(draftHolds({open: false, started: null, file: 'x.md', making: false, now}), null);
  assert.equal(draftHolds({open: false, started: {drafts: {'x.md': {sha1: 's'}}}, file: 'x.md', making: false, now}), null);
  const keptSimple = {drafts: {'x.md': {sha1: 's', holds: {simple: true, holds: ['simple']}}}};
  assert.equal(draftHolds({open: false, started: keptSimple, file: 'x.md', making: false, now}), now);
  assert.equal(draftHolds({open: false, started: keptSimple, file: 'x.md', making: false, now: simpleNow}), keptSimple.drafts['x.md'].holds);
  const keptOther = {simple: true, holds: ['kept']};
  assert.equal(draftHolds({open: false, started: {drafts: {'x.md': {sha1: 's', holds: keptOther}}}, file: 'x.md', making: false, now: simpleNow}), keptOther);
  assert.equal(draftHolds({open: false, started: keptSimple, file: 'x.md', making: true, now: simpleNow}), simpleNow);
  assert.equal(draftHolds({open: false, started: {drafts: {'x.md': {sha1: 's'}}}, file: 'x.md', making: false, now}), null);
});

test('pure: section-aware check gate invalidates targeted # Intent edits, allows unchecked # Plan/## Tasks/# Delivery edits, and names changed inputs', () => {
  const baseText = CHANGE_DELIVERY();
  const baseSections = hashSections(baseText);
  const fullInputs = {
    'approval metadata': 'meta-1',
    'item.alpha.md': 'item-alpha-1',
    'purpose.tags.md': 'purpose-tags-1',
    'ordering recommendation': 'order-1',
    'ratings': 'ratings-1',
    'the commit reviewed': 'abc123',
    'item:alpha': 'rec-alpha-1',
  };
  const was = {group: 'intent approved', sections: {intent: baseSections.intent}, drafts: {...fullInputs}};
  // Unchecked sections edited (# Plan, ## Tasks, # Delivery) -> no invalidation
  const editedUnchecked = hashSections(
    baseText
      .replace('plain grep', 'a different plan')
      .replace('Add search', 'Add better search')
      .replace('Delivered.', 'Delivered differently.')
  );
  assert.doesNotThrow(() => routeCheckGate({action: 'planning', name: 'intent approved', t: T6, stopped: true, sections: editedUnchecked, drafts: fullInputs, was}));

  // Targeted # Intent edit -> refused, naming # Intent
  const editedIntent = hashSections(baseText.replace('A sample intent.', 'A changed intent.'));
  assert.throws(
    () => routeCheckGate({action: 'planning', name: 'intent approved', t: T6, stopped: true, sections: editedIntent, drafts: fullInputs, was}),
    e => /^changed-since-check \(stop\):/.test(e.message) && e.message.includes('# Intent')
  );

  // Refusal with no prior check
  assert.throws(
    () => routeCheckGate({action: 'planning', name: 'intent approved', t: T6, stopped: true, sections: baseSections, drafts: fullInputs, was: null}),
    e => /^no-check \(stop\):/.test(e.message)
  );

  // Refusal on each changed checked input, naming the exact input
  for (const key of Object.keys(fullInputs)) {
    const drifted = {...fullInputs, [key]: fullInputs[key] + '-changed'};
    assert.throws(
      () => routeCheckGate({action: 'planning', name: 'intent approved', t: T6, stopped: true, sections: baseSections, drafts: drifted, was}),
      e => /^changed-since-check \(stop\):/.test(e.message) && e.message.includes(key),
      `expected refusal naming ${key}`
    );
  }
});

test('owner-approvals R6: alternate next step preserves the checked ask while recording the actual choice', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo);
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1');
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  const checkOut = route(c, {action: 'planning', name: 'p1', route: 'intent approved and planning', check: true}).output;
  const marker = 'Put this to the owner:\n\n', end = checkOut.indexOf('\n\nAsk the owner, then: ');
  const checkedAsk = checkOut.slice(checkOut.indexOf(marker) + marker.length, end);
  // Owner chooses to approve and hold ("intent approved") instead of the recommended "intent approved and planning"
  const res = route(c, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'approve and hold'});
  assert.match(res.output, /^commit: [0-9a-f]+ on records: /);
  const entry = parseLedger(readRecord(repo, 'ledger.md')).entries.at(-1);
  const h = k => entry.header.find(x => x.key === k)?.value;
  assert.equal(h('route'), 'intent approved');
  assert.equal(h('authority'), 'approve and hold');
  assert.ok(entry.body.includes(`## Shown to the owner\n${checkedAsk}\n`), 'checked ask is preserved');
}));

test('compatibility routes: gate-backed routing, trusted policy change invalidation, and rating/model tampering refusal', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const gatesDir = join(repo, 'govkit', 'config'), gatesPath = join(gatesDir, 'gates.yaml');
  mkdirSync(gatesDir, {recursive: true});
  const orig = readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8');
  writeFileSync(gatesPath, orig);
  git(repo, 'add', 'govkit/config/gates.yaml');
  git(repo, 'commit', '-m', 'seed trusted gates policy');

  const wt = planAt(repo), d = draftsIn(wt), plan = join(wt, 'plans/p1/change.md');
  const ratedText = CHANGE_PLAN()
    .replace(/^Review:.*\nWhy:.*\n?/m, '')
    .replace('# Plan', '## Ratings & models\n\nRisk: middle: test\nOpenness: low: test\nReach: low: test\n\n# Plan')
    .replace('## Simpler alternatives considered', PARTS + '## Simpler alternatives considered')
    .replaceAll('Where: here: search fixture', 'Where: a worker');
  writeFileSync(plan, ratedText);
  fill(join(d, 'plan-ledger.approval.md'));
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});

  // Gate-backed followsOf & routeDue respect trusted gatesConfig
  const loaded = loadGatesConfig(repo, {kitRoot});
  const fol = followsOf(ratedText, false, false, loaded.config);
  assert.ok(fol.gates && fol.gates.byGate[3].mode === 'required');
  assert.match(fol.gates.trace, /G3 [^:]+: (?:pass|fail)/);
  assert.equal(routeDue({id: 'plan-review', steps: []}, {name: 'passed', decided: []}, fol, loaded.config), true);

  // Valid trusted policy change on main invalidates prior --check
  writeFileSync(gatesPath, orig.replace(/in_context_max_lines:\s*\d+/, 'in_context_max_lines: 60'));
  git(repo, 'add', 'govkit/config/gates.yaml');
  git(repo, 'commit', '-m', 'update trusted gates policy');
  refused('changed-since-check', () => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'}), 'stop');

  // Re-check and approve under new policy
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'});

  // Manual rating lowering without govkit level is refused on route
  start(ctx(wt), {action: 'plan-review', name: 'p1'});
  writeFileSync(plan, read(plan).replace(/^Risk:.*$/m, 'Risk: low: tampered'));
  refused('rating-lowered', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}), 'stop');
}));

test('planning rejects the retired read limit rather than treating it as a line budget', () => {
  assert.throws(() => parseConfig('planning:\n  read_limit: 3\n'), /planning\.read_limit is not a setting/);
});

test('metadata-only edits preserve --check and yesFor; protected/unknown sections and digest-only legacy checks fail closed', () => {
  const base = '# Intent\n\nItems: alpha\n\n# Plan\n\n## Executive summary\nKeep notes.\n\n## Parts affected\n- a.mjs\n\n## Kit text proof\n- none\n\n## Research relied on\n- r1\n\n## Tasks\n\n### Task 1. Do it\n';
  const metaEdited = base
    .replace('- a.mjs', '- a.mjs\n- b.mjs')
    .replace('- none', '- updated proof')
    .replace('- r1', '- r1\n- r2');
  const protectedEdited = base.replace('Keep notes.', 'Lose notes.');
  const unknownEdited = base.replace('## Tasks', '## Extra notes\nSomething new.\n\n## Tasks');
  const was = {group: 'plan written', sections: hashSections(base), drafts: {}};
  const t = {name: 'p1', label: 'plan p1'};
  // Metadata-only edits preserve --check
  assert.doesNotThrow(() => routeCheckGate({action: 'planning', name: 'plan written', t, stopped: true, sections: hashSections(metaEdited), was}));
  // Protected and unknown-section edits fail --check
  assert.throws(() => routeCheckGate({action: 'planning', name: 'plan written', t, stopped: true, sections: hashSections(protectedEdited), was}), /changed-since-check/);
  assert.throws(() => routeCheckGate({action: 'planning', name: 'plan written', t, stopped: true, sections: hashSections(unknownEdited), was}), /changed-since-check/);
  // Digest-only legacy --check record fails closed and requires a fresh --check
  const legacyCheck = {group: 'plan written', sections: {...hashSections(base), plan: {...hashSections(base).plan, meaning: hashLegacyPlanMeaning(base)}}, drafts: {}};
  assert.equal(snapshotCheckKind({digest: legacyCheck.sections.plan.meaning}), 'digest-only');
  assert.equal(snapshotCheckKind({snapshot: base, digest: legacyCheck.sections.plan.meaning}), 'snapshot');
  assert.equal(snapshotCheckKind({}), 'none');
  assert.throws(() => routeCheckGate({action: 'planning', name: 'plan written', t, stopped: true, sections: hashSections(base), was: legacyCheck}), /changed-since-check/);
});
