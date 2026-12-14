// `govkit route ... --check` and the hint and research number that `start` prints. Scratch repositories; no launcher.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {start, open, draftPlan, planWrittenBasics, planWrittenVerdict, routeCheckGate, changedDraftKeys, draftHolds} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';
import {parsePlan, planShown, planHow, NO_ACTIONS, NO_ACTIONS_KNOWN, ACTIONS_ONLY, WAY_SAID} from '../../govkit/bin/lib/plan.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {firstLook, draftChecked, git, inRepo, ctx, intentDir, read, fill, seed, itemBody, writeItem, approveIntent, checked, refused, researchDraft, PLAN, writePurpose, openChange, route, toMeaning} from './fixtures.mjs';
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
// `whole`: the name of the requirement it adds, when the item is shown whole (the ask of simple work): why it is the least, and the requirement's exact text after "Not included".
const ITEM_BLOCK = (cap, id, mark, whole = '') => `### Item 1 of 1: It works\n\n- Capability: ${cap} (${mark})\n- Depends on: nothing\n\n**Contributes to**\n\n- ${cap}: it works.\n- Objective: owner experience.\n\n**Why**\n\nNotes are lost. The owner wants them kept.\n\n**What changes**\n\n- It works.${whole ? '\n\n**Why this is the least that does it**\n\nA smaller change would leave the wanted outcome undone.' : ''}\n\n**You will see**\n\n- It works.\n\n**Not included**\n\nSync.${whole ? `\n\n**Added requirement, in ${cap}**\n\n#### Requirement: ${whole}\nSearching finds notes by a word.\n\n##### Scenario: A word finds a note\n- WHEN a note holds "milk" and \`find milk\` runs\n- THEN the note is printed` : ''}`;
const LOOK = '### Ratings for what starts now\n\n- Risk: low: risk assessed for this fixture\n- Openness: low: openness assessed for this fixture\n- Reach: low: reach assessed for this fixture\n\n';
// The end of the ask of simple work: the known actions, what a yes does, and the way it goes.
const SIMPLE_END = (yes, next = 'Filled in.') => `### Actions that need your yes\n\n${NO_ACTIONS_KNOWN}\n\n### If you say yes\n\n${yes.map(l => `- ${l}\n`).join('')}- ${ACTIONS_ONLY}\n\n${next ? `Recommended next step: ${next}\n\n` : ''}How it goes: ${WAY_SAID.simple}`;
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
  assert.ok(!out.includes('Executive summary') && !out.includes('.md)') && out.trimEnd().split('\n').filter(l => l === '### If you say yes').length === 1 && out.includes('Recommended next step: Filled in.'));
  assert.deepEqual(snap(repo, repo), before);
  assert.deepEqual(Object.keys(startOf(dir).check.drafts).sort(), ['governance-ledger.approval.md', 'item.alpha.md', 'purpose.tags.md', 'what starts now and its ratings']);
  assert.match(route(ctx(repo), {...args, owner: 'yes'}).output, /^commit: [0-9a-f]+ on records: /);
  assert.match(readRecord(repo, 'items/alpha.md'), /^- authority: yes$/m);
  assert.ok(parseLedger(readRecord(repo, 'ledger.md')).entries.at(-1).body.includes(`## Shown to the owner\n${NEW_TAGS}\n`), 'the route records the text the check printed');
}));

test('the Phase 1 ask settles offered follow-ups and keep, merge or drop proposals in the same text', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), approval = join(dir, 'governance-ledger.approval.md'), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  const offered = addFollowUp(ctx(repo), {for: 'notes', summary: 'Check the alpha path', why: 'W', seen: 'S', seenIn: 'p1'}).id;
  const kept = addFollowUp(ctx(repo), {for: 'notes', summary: 'Keep the note format', why: 'W', seen: 'S', seenIn: 'p1'}).id;
  const duplicate = addFollowUp(ctx(repo), {for: 'notes', summary: 'Keep the note format as it is', why: 'W', seen: 'S', seenIn: 'p1'}).id;
  for (const id of [kept, duplicate]) setFollowUp(ctx(repo), {id, status: 'open', owner: 'yes, settle it'});
  fill(approval);
  writeFileSync(approval, read(approval).replace('## Follow-ups read\nFilled in.', `## Follow-ups read\n- keep ${kept}: it still matters\n- merge ${duplicate} into ${kept}\n- drop a temporary note`));
  const out = route(ctx(repo), {...args, check: true}).output, ask = out.slice(out.indexOf('Put this to the owner:'));
  assert.match(ask, /### Follow-ups\n\nThese follow-ups are settled in this same ask: say keep, merge or drop/, 'the block reaches the owner on the simple path');
  assert.match(ask, new RegExp(`Offered, waiting for your word:\n\n1\\. ${offered} · for notes · Check the alpha path`));
  assert.match(ask, new RegExp(`What I propose for the others:\n\n- keep ${kept}: it still matters\n- merge ${duplicate} into ${kept}\n- drop a temporary note`));
  assert.ok(ask.indexOf('### Follow-ups') < ask.indexOf('### Actions that need your yes'), 'it sits in the one ask, before the actions');
  assert.equal(ask.split('### If you say yes').length, 2, 'still one ask, one yes');
}));

test('the Phase 1 ask holds the proposals alone when none is offered, and no block when there is nothing to settle', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), approval = join(dir, 'governance-ledger.approval.md'), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  const open = addFollowUp(ctx(repo), {for: 'notes', summary: 'Check the alpha path', why: 'W', seen: 'S'}).id;
  setFollowUp(ctx(repo), {id: open, status: 'open', owner: 'yes, note it'});
  fill(approval);
  noneOpen(approval);
  // nothing offered and nothing proposed: the ask holds no follow-ups block
  assert.doesNotMatch(route(ctx(repo), {...args, check: true}).output, /### Follow-ups/);
  // the planner's proposal to drop an obsolete open one reaches the owner in the same ask
  writeFileSync(approval, read(approval).replace('## Follow-ups read\nnone open', `## Follow-ups read\n- ${open}: obsolete, propose dropping it`));
  const ask = route(ctx(repo), {...args, check: true}).output;
  assert.match(ask, new RegExp(`### Follow-ups\n\nThese follow-ups are settled[^]*What I propose for the others:\n\n- ${open}: obsolete, propose dropping it\n`));
  assert.doesNotMatch(ask, /Offered, waiting for your word/, 'nothing is offered');
}));

test('plan written and a review route pass --check without changes, then succeed', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const wt = planAt(repo), d = draftsIn(wt), plan = join(wt, 'plans/p1/plan.md');
  writeFileSync(plan, PLAN());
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
const MEANING_ONLY = () => PLAN().replace(/## Tasks[\s\S]*/, '## Tasks\n');
const planAt = (repo, name = 'p1', item = 'alpha', session = 's1') => { const c = ctx(repo, {GOVKIT_SESSION: session}); start(c, {action: 'planning', name}); firstLook(c, name); return openChange(c, {name, items: item}).worktree; };

test('an owner route refuses a draft changed since the check, and names it', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'}); writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes have tags'}));
  fill(join(dir, 'governance-ledger.approval.md'));
  route(ctx(repo), {...args, check: true});
  writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes have colours'}));
  assert.throws(() => route(ctx(repo), {...args, owner: 'yes'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('item.beta.md') && !e.message.includes('item.alpha.md') && /--check/.test(e.message));
  assert.equal(readRecord(repo, 'items/beta.md'), null);
  // the approval entry is written before the check: editing it after is a change of what was shown
  route(ctx(repo), {...args, check: true});
  const approval = join(dir, 'governance-ledger.approval.md'), shown = read(approval);
  writeFileSync(approval, shown.replace('Filled in.', 'Filled in, with the owner\'s choice.'));
  assert.throws(() => route(ctx(repo), {...args, owner: 'yes'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('governance-ledger.approval.md'));
  // the header lines the route writes are not compared
  writeFileSync(approval, shown.replace(/^date:.*$/m, 'date: 2000-01-01'));
  assert.match(route(ctx(repo), {...args, owner: 'yes'}).output, /^commit: /);
}));

test('an approval changed after the check is refused and the check prints its summary; the route writes only `checked:` beside the owner\'s words', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'}, approval = join(dir, 'governance-ledger.approval.md');
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  // an approval entry not written is refused under --check, as the real route would
  refused('record-missing', () => route(ctx(repo), {...args, check: true}), 'retry-safe');
  fill(approval);
  noneOpen(approval);
  const shown = 'Alpha adds search; nothing else.\n\n- search by title\n- search by tag';
  writeFileSync(approval, read(approval).replace(/## Shown to the owner\nFilled in\./, `## Shown to the owner\n${shown}`));
  const out = route(ctx(repo), {...args, check: true}).output;
  // the summary written by hand is replaced: the check prints the text composed from the item
  assert.ok(out.includes(`\nPut this to the owner:\n\n${LOOK}${ITEM_BLOCK('notes', 'alpha', 'existing', 'Notes can be searched')}\n\n${SIMPLE_END(['The wanted item is recorded: item 1, It works (alpha).'])}\n\nAsk the owner, then: govkit route planning p1 "intent approved" --owner "<their words>"\n`) && !out.includes('Alpha adds search'), out);
  const at = startOf(dir).check.at;
  assert.match(at, /^\d{4}-\d\d-\d\dT[\d:.]+Z$/);
  // an edit of the summary after the check is refused; the route's own header lines are not compared
  writeFileSync(approval, read(approval).replace('Alpha adds search', 'Alpha adds more'));
  assert.throws(() => route(ctx(repo), {...args, owner: 'yes'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('governance-ledger.approval.md'));
  writeFileSync(approval, read(approval).replace('Alpha adds more', 'Alpha adds search'));
  route(ctx(repo), {...args, check: true});
  const at2 = startOf(dir).check.at;
  assert.match(route(ctx(repo), {...args, owner: 'yes, as shown'}).output, /^commit: /);
  const entry = parseLedger(readRecord(repo, 'ledger.md')).entries.at(-1), h = k => entry.header.find(x => x.key === k)?.value;
  assert.equal(h('checked'), at2);
  assert.equal(h('authority'), 'yes, as shown');
  assert.ok(entry.body.includes(`## Shown to the owner\n${LOOK}${ITEM_BLOCK('notes', 'alpha', 'existing', 'Notes can be searched')}\n\n### Actions that need your yes`) && !entry.body.includes('Alpha adds search; nothing else.'), 'the record holds the composed text, not the hand-written one');
}));

test('an owner route refuses without a check', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  refused('no-check', () => route(ctx(repo), args), 'stop');
  assert.equal(readRecord(repo, 'items/alpha.md'), null);
  // with the check taken, the same call goes through
  route(ctx(repo), {...args, check: true});
  assert.match(route(ctx(repo), args).output, /^commit: /);
}));

test('the early plan check does not refuse on the template\'s untouched Tasks part', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  const wt = planAt(repo), d = draftsIn(wt), plan = join(wt, 'plans/p1/plan.md'), opened = readFileSync(plan, 'utf8');
  writeFileSync(plan, MEANING_ONLY().replace(/## Tasks\n$/, opened.slice(opened.indexOf('## Tasks'))));
  fill(join(d, 'governance-ledger.approval.md'));
  const o = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output;   // it succeeds: the owner's ask comes from it
  assert.ok(/meaning checked; tasks not yet written/.test(o) && o.includes('the plan has no task') && !/Task \d|task <n>|<task>/.test(o.split('Put this to the owner')[0]));
}));

test('an owner route records unchanged drafts; tasks and withdraw are not compared', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  const wt = planAt(repo), d = draftsIn(wt), args = {action: 'planning', name: 'p1', route: 'plan written'}, plan = join(wt, 'plans/p1/plan.md');
  // the real order: the Meaning and the approval entry are written, and checked with no task; the check refuses an approval entry not written
  writeFileSync(plan, MEANING_ONLY());
  fill(join(d, 'governance-ledger.approval.md'));   // the plan's approval entry needs no writing: the command fills it from the plan
  const early = route(ctx(wt), {...args, check: true}).output;   // exit 0: it prints the text to put to the owner
  assert.ok(/^check passed for the Meaning: meaning checked; tasks not yet written: .*The command wrote the approval entry from the plan.*after their answer write the tasks, then take the route with --owner\./s.test(early) && early.includes('`write-tasks`'));
  // the early check prints the summary the owner is asked about, as the full check does
  assert.ok(early.includes('\n\nPut this to the owner:\n\n') && early.includes('### How it will be built') && early.indexOf('Put this to the owner') < early.indexOf('`write-tasks`'));
  refused('plan-invalid', () => route(ctx(wt), {...args, owner: 'yes'}), 'retry-safe');   // without --check the tasks are still required
  assert.deepEqual(Object.keys(startOf(d).check.drafts), ['plan-ledger.approval.md', 'plans/p1/plan.md (Meaning)']);
  // the real route needs the tasks, which come after the check
  writeFileSync(plan, PLAN());
  assert.match(route(ctx(wt), {...args, owner: 'the meaning, yes'}).output, /^commit: /);
  // a Meaning edited after the check is refused, naming the Meaning; withdrawing is never refused
  const wt2 = planAt(repo, 'p2', 'beta', 's2'), d2 = draftsIn(wt2, 'p2'), plan2 = join(wt2, 'plans/p2/plan.md');
  writeFileSync(plan2, PLAN('p2', ['beta']).replaceAll('Notes can be searched', 'Notes have tags'));
  fill(join(d2, 'plan-ledger.approval.md')); fill(join(d2, 'governance-ledger.approval.md'));
  const args2 = {...args, name: 'p2'};
  route(ctx(wt2, {GOVKIT_SESSION: 's2'}), {...args2, check: true});
  writeFileSync(plan2, read(plan2).replace('plain grep', 'a regular expression'));
  assert.throws(() => route(ctx(wt2, {GOVKIT_SESSION: 's2'}), {...args2, owner: 'yes'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('plans/p2/plan.md (Meaning)'));
  assert.match(route(ctx(wt2, {GOVKIT_SESSION: 's2'}), {...args2, route: 'withdrawn', owner: 'drop it'}).output, /^commit: /);
}));

test('accepted --check lists offered follow-ups; the route still refuses them', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = toCompletion(repo), args = {action: 'completion', name: 'p1', route: 'accepted'};
  readyCompletion(wt);
  const id = addFollowUp(ctx(wt), {for: 'notes', summary: 'Look at alpha', why: 'W', seen: 'S', seenIn: 'p1'}).id;
  const out = route(ctx(wt), {...args, check: true}).output;
  assert.match(out, new RegExp(`\\noffered follow-ups, to be set open or dropped with the owner's words before the route: ${id}\\n`));
  refused('follow-ups-offered', () => route(ctx(wt), {...args, owner: 'Yes'}), 'owner-action');
}));

test('accepted compares nothing written after the answer, and needs a check', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = toCompletion(repo), args = {action: 'completion', name: 'p1', route: 'accepted'};
  start(ctx(wt), {action: 'completion', name: 'p1'});
  // the check is taken with the completion entry unfilled
  const out = route(ctx(wt), {...args, check: true}).output;
  assert.match(out, /\nstill to write after the owner answers: plan-ledger\.completion\.md\n/);
  fill(join(draftsIn(wt), 'plan-ledger.completion.md'), {extra: {outcome: 'accepted', summary: 'COMPLETION-MARK'}});
  assert.match(route(ctx(wt), {...args, owner: 'Yes, accepted'}).output, /merge/);
}));

test('accepted compares: no check was run, so it is refused', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = toCompletion(repo);
  readyCompletion(wt);
  refused('no-check', () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', owner: 'Yes'}), 'stop');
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

test('approve and plan now records the intent and goes on to the meaning', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved and planning'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  // the check of `intent approved` serves this route too
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', check: true});
  const out = route(ctx(repo), {...args, owner: 'yes, plan it now'}).output;
  assert.match(out, /^commit: [0-9a-f]+ on records: items\/alpha\.md, ledger\.md\n/);
  assert.match(out, /\nnext: planning for plan p1\n/);
  for (const label of ['develop-meaning', 'compare-with-item', 'write-simple-tasks']) assert.ok(out.includes(`\`${label}\``), label);
  for (const label of ['approve-intent', 'write-intent', 'settle-findings']) assert.ok(!out.includes(`\`${label}\``), label);
  assert.ok(!out.includes('Run: govkit start planning'));
  assert.match(out, /\nThen: govkit draft p1 plan --items alpha\n$/);
  // the drafts committed are gone; the start record moved to the change's place (simple work gets one too), carried on, with nothing stored from the check, no hand
  const wt0 = join(repo, '.govkit', 'worktrees', 'p1'), md = join(wt0, '.govkit', 'drafts', 'plan-p1');
  assert.ok(!existsSync(join(md, 'item.alpha.md')) && !existsSync(join(md, 'governance-ledger.approval.md')));
  const st = startOf(md);
  assert.equal(st.carriedOn, 'intent approved and planning'); assert.equal(st.check, undefined); assert.deepEqual(st.hands, []);
  // the plan is drafted and checked in the change's folder; the yes opens the change; plan written there needs no second check
  draftPlan(ctx(wt0), {name: 'p1', items: 'alpha'});
  writeFileSync(join(md, 'plan.md'), PLAN());
  route(ctx(wt0), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  const wt = open(ctx(wt0), {name: 'p1', items: 'alpha', approved: 'the meaning, yes'}).worktree;
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'the meaning, yes'});
  assert.equal(parseLedger(readRecord(repo, 'ledger.md')).entries.filter(e => e.header.some(h => h.key === 'kind' && h.value.trim() === 'approval')).length, 1);
  assert.match(readRecord(repo, 'items/alpha.md'), /^- route: intent approved and planning$/m);
  assert.match(git(wt, 'log', '--format=%B', '-1'), /Govkit-Route: plan written/);
  assert.match(git(repo, 'log', '--format=%B', '-1', 'records'), /Govkit-Route: intent approved and planning\nGovkit-Target: plan p1\nGovkit-To: planning/);
}));

test('approve and plan now, beyond simple: the caller does not carry on; the change\'s planner is started and named', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'low', 'reach', 'low']);
  const dir = intentDir(repo), {l} = fake({'agent detach': {out: {}}});
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', check: true});
  const out = route({...ctx(repo), launcher: l}, {action: 'planning', name: 'p1', route: 'intent approved and planning', owner: 'yes, plan it now'}).output;
  assert.match(out, /^planner: planning · p1 \(session a1\), started for p1$/m);
  assert.match(out, /^This session writes nothing more for p1/m);
  for (const label of ['develop-meaning', 'write-meaning']) assert.ok(!out.includes(`\`${label}\``), label);
  assert.doesNotMatch(out, /Then: govkit draft p1 plan/);
}));

test('the summary may hold a ### line; the route writes recorded beside checked, approved and the sections it knows; a revised meaning prints its re-check line', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = planAt(repo), d = draftsIn(wt), plan = join(wt, 'plans/p1/plan.md'), approval = join(d, 'plan-ledger.approval.md'), args = {action: 'planning', name: 'p1', route: 'plan written'};
  writeFileSync(plan, PLAN());
  fill(approval); fill(join(d, 'governance-ledger.approval.md'));
  // the agent writes nothing of it; the command's sections hold the template's guidance and `approved` is wrong
  const shown = planShown(parsePlan(PLAN()));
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
  assert.match(e.body, /## Approved\nThe Meaning part of plans\/p1\/plan\.md as checked \(fingerprint [0-9a-f]{12}\)\.\n/);
  assert.ok(e.body.includes(`## Shown to the owner\n${shown}\n`), 'the command wrote what the owner was shown, from the plan');
  assert.match(e.body, /## What changed\nfirst approval\n/);
  assert.match(e.body, /## Follow-ups read\nnone open\n/);
  // a revised meaning: the ask and the record show only what changed, with its re-check line under it
  start(ctx(wt), {action: 'plan-review', name: 'p1'}); fill(join(d, 'plan-ledger.plan-review.md')); route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
  start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
  writeFileSync(plan, read(plan).replace('- A sample.', '- Another sample.'));
  fill(approval, {extra: {'re-check': 'in context: one word of a decision'}});
  const revisedOut = route(ctx(wt), {...args, check: true}).output;
  assert.match(revisedOut, /\nPut this to the owner:\n\n#### Executive summary\n\n- Another sample\.\n\nUnchanged protected sections: [^\n]*\n\nAfter your yes: the planner checks this revision itself, against the findings that caused it; no new fresh review\. Why: one word of a decision Say "fresh review" to have one\.\n/);
  assert.ok(!revisedOut.includes('### How it will be built') && !revisedOut.includes('### Actions that need your yes'), 'the unchanged plan is not reprinted');
}));

test('Phase 1 requires ratings with a separate reason for each factor before the ask', () => inRepo(repo => {
  seed(repo);
  const out = start(ctx(repo), {action: 'planning', name: 'p1'}).output, dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  assert.doesNotMatch(out, /## First look/);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  refused('no-phase-one-ratings', () => route(ctx(repo), {...args, check: true}), 'retry-safe');
  refused('no-phase-one-ratings', () => route(ctx(repo), {...args, owner: 'yes'}), 'retry-safe');
  refused('no-reason', () => level(ctx(repo), {name: 'p1', words: ['risk', 'middle', 'openness', 'middle', 'reach', 'low'], why: ['one reason']}), 'retry-safe');
  firstLook(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'middle', 'reach', 'low']);
  const ask = route(ctx(repo), {...args, check: true}).output;
  for (const line of ['Risk: middle: risk assessed for this fixture', 'Openness: middle: openness assessed for this fixture', 'Reach: low: reach assessed for this fixture']) assert.ok(ask.includes(line), line);
}));

// ---- the ratings in the ask
const FIRM = 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file';
const PARTS = '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n';
const ratedPlan = ({simple = false} = {}) => {
  let p = PLAN().replace(/^Review: .*\nWhy: .*/m, FIRM).replace('## Simpler alternatives considered', PARTS + '## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');
  if (simple) p = p.replace(/## Executive summary\n\n- A sample\.\n\n/, '');
  return p;
};
test('the check before the ask stores the ratings: one changed in the draft after the check is refused, naming them', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = draftChecked(ctx(repo), {plan: ratedPlan()}), p = join(dir, 'plan.md');
  assert.ok(Object.keys(startOf(dir).check.drafts).includes('plans/p1/plan.md (ratings)'), Object.keys(startOf(dir).check.drafts).join(', '));
  writeFileSync(p, read(p).replace('Reach: low: one file', 'Reach: middle: one file and its tests'));
  assert.throws(() => open(ctx(repo), {name: 'p1', items: 'alpha', approved: 'yes, as shown'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('plans/p1/plan.md (ratings)') && !e.message.includes('(Meaning)'));
  writeFileSync(p, read(p).replace('Reach: middle: one file and its tests', 'Reach: low: one file'));
  assert.ok(open(ctx(repo), {name: 'p1', items: 'alpha', approved: 'yes, as shown'}).worktree, 'unchanged ratings: the change opens');
}));
test('a plan of simple work put to the owner is asked as the ask on a plan of other work, with the actions it names and no tasks; a plan beyond simple shows its ratings and "After your yes"', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = draftChecked(ctx(repo), {plan: ratedPlan({simple: true})}), args = {action: 'planning', name: 'p1', route: 'plan written', check: true};
  const out = route(ctx(repo), args).output, ask = out.slice(out.indexOf('Put this to the owner:'), out.indexOf('Ask the owner, then'));
  // its one ask about what is wanted was given before; a plan put to the owner is asked as any other plan is
  for (const kept of ['### How it will be built', '### Actions that need your yes', '### If you say yes', '### Your choice']) assert.ok(ask.includes(kept), `${kept} is in the ask on the plan`);
  for (const gone of ['### Tasks', 'Add search', '### Item 1 of 1', 'How it goes: ']) assert.ok(!ask.includes(gone), `${gone} is not in the ask on the plan`);
  assert.ok(ask.split('### If you say yes').length === 2, ask);
  // an action the plan names is known, and is shown
  const p = join(dir, 'plan.md');
  writeFileSync(p, read(p).replace('- none, because nothing here needs one.', '- Push the branch `change/p1` · where: origin · why: the owner reads it there'));
  assert.ok(route(ctx(repo), args).output.includes(`### Actions that need your yes\n\n1. Push the branch change/p1 · where: origin · why: the owner reads it there\n\n### If you say yes`));
  // beyond simple the plan is asked as before
  writeFileSync(p, ratedPlan().replace('Openness: low', 'Openness: middle'));
  const beyond = route(ctx(repo), args).output;
  assert.ok(beyond.includes('### How it will be built\n\n- A sample.') && beyond.includes('### The ratings\n\n- Risk: low: nothing is published\n- Openness: middle: one clear way\n- Reach: low: one file\n\nAfter your yes: ') && beyond.includes(CHOICE_BEYOND) && !beyond.includes('How it goes:'), beyond);
}));
test('the approval of a simple plan, which has no Executive summary, takes its summary from its item\'s title', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, {plan: ratedPlan({simple: true})});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /^summary: It works$/m);
}));

test('the check before the simple ask refuses a rating still marked as a first guess, also with a path line, and a task whose Where line is here; the ask shows no part affected and no task', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  draftPlan(ctx(repo), {name: 'p1', items: 'alpha'});
  const dir = intentDir(repo), p = join(dir, 'plan.md'), args = {action: 'planning', name: 'p1', route: 'plan written', check: true}, plain = ratedPlan({simple: true});
  const check = text => { writeFileSync(p, text); return () => route(ctx(repo), args); };
  const asks = fn => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith('plan-invalid'), 'refused');
  const said = fn => { try { fn(); } catch (e) { return e.message; } return ''; };
  const guess = plain.replace('Risk: low:', 'Risk: low (first guess):');
  asks(check(guess)); assert.match(said(check(guess)), /Risk: still marked as a first guess; make it firm before the ask/);
  const pathed = guess.replace('Reach: low: one file', 'Reach: low: one file\nPath: simple: take the simple path');
  assert.match(said(check(pathed)), /Risk: still marked as a first guess/, 'a path line does not make a guess firm');
  const here = plain.replace('Where: a worker', 'Where: here');
  assert.match(said(check(here)), /task 1: Where is "here"; simple work is built by a worker the owner can see/);
  const out = check(plain)().output;
  assert.ok(out.includes('Put this to the owner:\n\n### How it will be built') && !out.includes('Parts affected') && !out.includes('used by: readers') && !out.includes('### Item 1 of 1') && !out.includes('### Tasks') && !out.includes('Add search'), out);
}));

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
    assert.match(e.message, /weaker than the work calls for: Session: claude-bridge\/claude-sonnet-5-5 · medium.*strong-architect/);
    assert.match(e.message, /\(1\) change this session's model to claude-bridge\/claude-fable-5-2 · medium.*\(2\) hand the planning to a new session on it \(govkit hand p1 --unit planning --brief <file>\).*\(3\) carry on as it is.*govkit models set p1 planner .*--owner/);
  }
  modelsSet(c, {plan: 'p1', role: 'planner', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium', owner: 'carry on as it is'});
  assert.match(route(c, {...args, check: true}).output, /^check passed/, 'a recorded choice of planner covers the profile that was called for');
  firstLook(c, 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
  assert.match(route(c, {...args, check: true}).output, /^check passed/, 'and every weaker one');
}));
test('profile: a recorded choice of planner covers no stronger profile than the one called for when it was made', () => inRepo(repo => {
  const {c, args, look} = prepared(repo, 'claude-sonnet-5-5', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
  look();
  refused('planner-weaker', () => route(c, {...args, check: true}), 'retry-safe');
  modelsSet(c, {plan: 'p1', role: 'planner', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium', owner: 'carry on'});
  assert.match(route(c, {...args, check: true}).output, /^check passed/);
  firstLook(c, 'p1', ['risk', 'low', 'openness', 'middle', 'reach', 'high']);   // the work now calls for the strong planner
  refused('planner-weaker', () => route(c, {...args, check: true}), 'retry-safe');
}));
test('profile: at the yes to work beyond simple, a weaker session is not refused for the planner when the host can start one (the planner is started on its profile); the intent route that starts none, and a host that cannot, are still refused', () => inRepo(repo => {
  const {c, args, look} = prepared(repo, 'claude-sonnet-5-5', ['risk', 'middle', 'openness', 'high', 'reach', 'high']);
  look();
  const withLauncher = {...c, launcher: fake().l}, planAt = {...args, route: 'intent approved and planning', check: true};
  refused('planner-weaker', () => route(c, planAt), 'retry-safe');   // no launcher: the host cannot start a planner, so this session is checked as before
  assert.doesNotThrow(() => route(withLauncher, {...args, check: true}), 'the route \'intent approved\' stops at the approval and the planner is started later on its profile, so this session is not refused for it');
  assert.doesNotThrow(() => route(withLauncher, planAt), 'the planner is started on its profile, so this session is not refused for it');
}));
test('profile: while the session is stronger than called for the text to the owner ends with one block offering the cheaper planner; nothing is refused, and a recorded answer drops it', () => inRepo(repo => {
  const {c, args, look} = prepared(repo, 'claude-fable-5-2', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
  look();
  const text = route(c, {...args, check: true}).output;
  assert.equal(text.split('Cheaper planner (offer this with the rest):').length, 2, 'one block');
  assert.match(text, /stronger than the work calls for \(the normal-planner: claude-bridge\/claude-opus-5-5 · low\).*Change this session's model.*govkit hand p1 --unit planning --brief <file>.*Say yes to changing the model\./s);
  modelsSet(c, {plan: 'p1', role: 'planner', model: 'claude-bridge/claude-fable-5-2', thinking: 'medium', owner: 'carry on'});
  assert.ok(!route(c, {...args, check: true}).output.includes('Cheaper planner'), 'the block is no longer added');
}));

test('the item ask names the planner\'s profile, model and the ratings that picked it where a planner can start: for work beyond simple and for simple work; not for work done in place or without one', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved', check: true}, withLauncher = {...ctx(repo), launcher: fake().l};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  const ask = (c, look) => { firstLook(ctx(repo), 'p1', look); const o = route(c, args).output; return o.slice(o.indexOf('Put this to the owner:'), o.indexOf('Ask the owner, then')); };
  const beyond = ['risk', 'middle', 'openness', 'low', 'reach', 'low'];
  const line = ask(withLauncher, beyond);
  assert.match(line, /\nPlanner: when you say yes, it starts on the normal-planner \(\S+ · \S+ · \w+\), picked by the ratings: openness low, reach low[^\n]*\n\n### If you say yes/);
  assert.ok(!ask(ctx(repo), beyond).includes('Planner:'), 'no planner can start: no line');
  const low = ['risk', 'low', 'openness', 'low', 'reach', 'low'], simple = ask(withLauncher, low);
  assert.match(simple, /\nPlanner: when you say yes, it starts on the [\w-]+ \(\S+ · \S+ · \w+\), picked by [^\n]*\n\n### Actions that need your yes\n/, 'simple work goes to a planner, so the ask names it');
  assert.ok(simple.endsWith(`How it goes: ${WAY_SAID.simple}\n\n`) && !ask(ctx(repo), low).includes('Planner:'), 'no planner can start: no line for simple work either');
  // work done in place has no planner: its item changes no requirement, and the session marks it
  writeItem(join(dir, 'item.alpha.md'), itemBody({noChange: true}));
  firstLook(ctx(repo), 'p1', low); level(ctx(repo), {name: 'p1', words: ['in-place', 'the README reads right']});
  const place = route(withLauncher, args).output;
  assert.ok(!place.includes('Planner:') && place.includes(`How it goes: ${WAY_SAID['in-place']}\n`) && place.includes('**Why this is the least that does it**'), place);
}));

test('revised ask delta and enforced re-check: over half with in-context is refused, fresh is shown and recorded', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = planAt(repo), d = draftsIn(wt), plan = join(wt, 'plans/p1/plan.md'), approval = join(d, 'plan-ledger.approval.md'), args = {action: 'planning', name: 'p1', route: 'plan written'};
  writeFileSync(plan, PLAN()); fill(approval); fill(join(d, 'governance-ledger.approval.md'));
  route(ctx(wt), {...args, check: true});
  route(ctx(wt), {...args, owner: 'the meaning, yes'});
  start(ctx(wt), {action: 'plan-review', name: 'p1'}); fill(join(d, 'plan-ledger.plan-review.md')); route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
  start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
  const big = PLAN().replace(/^Review: .*\nWhy: .*/m, 'Review: check\nWhy: a fixture plan, reviewed in the test\'s own context').replace(/## Executive summary[\s\S]*$/, `## Executive summary\n\n- Other.\n- Another thing.\n- And one more.\n\n## Simpler alternatives considered\n\n- Another route altogether: far too big.\n\n## Decisions\n\n### Search\n- **Choice:** an index.\n- **Why:** it is faster.\n- **Rejected:** plain grep.\n\n### Storage\n- **Choice:** one file.\n- **Why:** it is simple.\n- **Rejected:** a database.\n\n## Risks and assumptions\n\n- Assumes: nobody else writes the file (not checked)\n- Risk: two writers clash → the last write wins\n\n## How each scenario is shown\n\n| Item | Requirement | Scenario | What the owner will see | Confirmed by |\n|---|---|---|---|---|\n| alpha | Notes can be searched | A word finds a note | a test finds milk | proof |\n\n## Not included\n\n- nothing.\n- no colour.\n- no sync.\n\n## Research relied on\n\n- none needed, since the notes are small.\n- and nothing else.\n\n## Tasks\n\n### Tests\n\n- none, because this is a fixture.\n\n### Documentation\n\n- none, because no user-facing text changes.\n\n### 1. Add search\n\nRealizes: Notes can be searched\nWrite: \`README.md\` \`new: search.txt\`\nRead: \`capabilities/notes.md\`\nMechanical: ineligible: the find command needs judgment about its wording\n- 1.1 \`README.md\`: the find command is described\nProof: \`test -f search.txt\` shows the file\nWhere: here\n`);
  writeFileSync(plan, big);
  fill(approval, {extra: {'re-check': 'in context: only small edits'}});
  assert.throws(() => route(ctx(wt), {...args, check: true}), e => /^draft-invalid \(retry-safe\)/.test(e.message) && /re-check/.test(e.message) && /fresh reviewer/.test(e.message) && /over half/.test(e.message));
  fill(approval, {extra: {'re-check': 'fresh reviewer: over half the meaning is replaced'}});
  const ask = route(ctx(wt), {...args, check: true}).output;
  assert.match(ask, /After your yes: a new fresh reviewer reviews the revised plan \(recommended\)\. Why: over half the meaning is replaced Say "no fresh review" to have the planner check it instead\./);
  assert.match(route(ctx(wt), {...args, owner: 'the revision, yes'}).output, /^commit: /);
  const entry = parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.at(-1), shown = entry.body.slice(entry.body.indexOf('## Shown to the owner'));
  assert.match(shown, /#### Executive summary\n\n- Other\./) && assert.ok(!shown.includes('### How it will be built') && !shown.includes('### Actions that need a yes'));
  assert.match(entry.header.find(h => h.key === 're-check').value, /^fresh reviewer: over half the meaning is replaced$/);
}));

test('partly check when openness is raised on a review-first plan to ask-first: the owner is asked before review and meaning-only --check passes', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'middle', 'openness', 'low', 'reach', 'low']});
  start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  const dir = draftsIn(wt), file = join(dir, 'plan.md');
  writeFileSync(file, ratedPlan().replace(/ \(first guess\)/g, '').replace('Reach: low: one file', 'Reach: high: one file and its dependents'));
  assert.match(route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}).output, /no ask: the plan has no design choice/);
  const said = level(ctx(wt), {name: 'p1', words: ['openness', 'middle'], why: 'a design choice'}).output;
  assert.match(said, /now ask-first: it must be put to the owner before its review/);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const sp = join(wt, '.govkit', 'drafts', 'plan-p1', '.start.json'), workPlan = join(wt, 'plans/p1/plan.md');
  writeFileSync(sp, JSON.stringify({...JSON.parse(read(sp)), reviewFirst: true}));
  writeFileSync(workPlan, read(workPlan).replace(/## Tasks[\s\S]*/, '## Tasks\n'));
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output;
  assert.match(out, /^check passed for the Meaning: meaning checked; tasks not yet written:/m);
  assert.match(out, /Put this to the owner:/);
  assert.match(out, /with --owner/);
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
