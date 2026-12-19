// `govkit record new | show | submit`: one mechanism for every record, and the route's gate on it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {existsSync, mkdirSync, writeFileSync, readFileSync, cpSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {newEntry, validateEntry, dueSections, dueOf} from '../../govkit/bin/lib/records.mjs';
import {parseLedger, serializeLedger, sectionsOf, answerOf, withoutInstructions, entryDef, dueText, newEntry as newEntryCore, validateEntry as validateEntryCore, appendEntry, listEntries, appendOnly, answersProblems, remapAnswers, remapCitations} from '../../govkit/bin/lib/records-core.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {KINDS, DELIVERY_SHORT_SECTIONS, fileOf, kindOfFile, submitLine, bad, followName, STILL, plural, countOf, merge as mergeRows, unquoted, idArg, answerCommand, rowLinesFor, recheckTextFrom, headsOfText, sameReviewer, isPlanShort, isDeliveryShort, isShort, validateLedgerEntryWith, reviewerLineFrom, gateNeedsValidation, receiptOfResult, gateRefusal} from '../../govkit/bin/lib/record-core.mjs';
import {follows, parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {start, route as realRoute, Refusal} from '../../govkit/bin/lib/action.mjs';
import {recordNew, recordShow, recordSubmit, prefill} from '../../govkit/bin/lib/record-cmd.mjs';
import {firstLook, inRepo, ctx, intentDir, read, seed, itemBody, writeItem, approveIntent, refused, fill, toMeaning, openChange, PLAN, CHANGE_PLAN, built, git} from './fixtures.mjs';
import {openAndPlan, draftsIn, seededIntent, planSimple} from './flow.mjs';
import {started} from './action-shared.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {add, followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';

const startOf = dir => JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8'));
// A seeded project with planning started, and the same after its first look, copied from cached stage snapshots.
function buildPlanning(repo) { seed(repo); start(ctx(repo), {action: 'planning', name: 'p1'}); return intentDir(repo); }
const planning = repo => built(repo, buildPlanning);
function buildMeaning(repo) { return toMeaning(repo); }
const meaning = repo => built(repo, buildMeaning);
function buildHighStart(repo) { seed(repo); start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1', ['risk', 'high', 'openness', 'low', 'reach', 'low']); return intentDir(repo); }
const highStarted = repo => built(repo, buildHighStart);
function openPlanBranch(repo, {name = 'p1', text = PLAN(name), rel = `plans/${name}/plan.md`} = {}) {
  const wt = join(repo, '.govkit', 'worktrees', name);
  git(repo, 'worktree', 'add', '-q', '-b', `change/${name}`, wt);
  mkdirSync(join(wt, 'plans', name), {recursive: true});
  writeFileSync(join(wt, rel), text);
  git(wt, 'add', rel);
  git(wt, 'commit', '-q', '-m', `open ${name}\n\nGovkit-Action: planning\nGovkit-Route: plan written\nGovkit-Target: plan ${name}`);
  return wt;
}

test('record new makes the draft with its instructions and names the submit command; item and purpose go through the same code', () => inRepo(repo => {
  planning(repo);
  const item = recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}).output;
  assert.match(item, /govkit record submit p1 item --id alpha/);
  assert.match(item, /\n## Why\n> What is wrong today/);
  const purpose = recordNew(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'}).output;
  assert.match(purpose, /govkit record submit p1 purpose --id tags/);
  const q = recordNew(ctx(repo), {name: 'p1', kind: 'question'}).output;
  assert.match(q, /govkit record submit p1 question/);
  assert.match(q, /## Question\ninstruction: /, 'the section is shown with its instruction');
  refused('bad-kind', () => recordNew(ctx(repo), {name: 'p1', kind: 'nonsense'}), 'retry-safe');
}));

test('record new prints the path, the fields and the section names with instructions once for each kind, and not the draft\'s text', () => inRepo(repo => {
  planning(repo);
  const first = recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}).output;
  assert.match(first, /\ndraft: \S+item\.alpha\.md\n/);
  assert.match(first, /\n## Why\n> What is wrong today/);
  assert.doesNotMatch(first, /- WHEN <a situation>|<One plain sentence/, 'the template text is not printed');
  const second = recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'}).output;
  assert.match(second, /\n## Why\n/);
  assert.doesNotMatch(second, /What is wrong today/, 'the instructions were given once');
  assert.match(recordNew(ctx(repo), {name: 'p1', kind: 'question'}).output, /## Question\ninstruction: /, 'the question prints its section instruction');
}));

test('record submit with no kind: a draft nothing was answered in is one line; an answered one has its receipt', () => inRepo(repo => {
  planning(repo);
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'});
  writeItem(join(intentDir(repo), 'item.beta.md'), itemBody({add: 'Notes are tidy'}));
  const r = recordSubmit(ctx(repo), {name: 'p1'});
  assert.match(r.output, /^item\.alpha\.md: not yet answered\n/m);
  assert.doesNotMatch(r.output, /Why: missing/, 'no section by section for the untouched draft');
  assert.match(r.output, /received: item beta for p1\n/);
  assert.equal(r.complete, false);
}));

test('record submit: an item that depends on an item drafted in the same folder is found, with or without backticks round the id', () => inRepo(repo => {
  planning(repo);
  const dir = intentDir(repo);
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'});
  writeItem(join(dir, 'item.alpha.md'), itemBody({}));
  writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes are tidy', deps: ['alpha']}).replace('- `alpha`: it', '- alpha: it'));
  assert.match(recordSubmit(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'}).output, /complete\n$/);
  writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes are tidy', deps: ['gamma']}));
  assert.match(recordSubmit(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'}).output, /Depends on: wrong: depends on "gamma", which is neither wanted nor delivered/);
}));

// Answers written into a draft: `sections` replace the body of a "## <heading>" section; `fields` replace a header line's value.
const answer = (file, sections = {}, fields = {}) => {
  let t = read(file);
  for (const [h, a] of Object.entries(sections)) t = t.replace(new RegExp(`(^## ${h}\\n)[\\s\\S]*?(?=\\n## |(?![\\s\\S]))`, 'm'), (_, head) => `${head}${a}\n`);
  for (const [k, v] of Object.entries(fields)) t = t.replace(new RegExp(`^${k}:.*$`, 'm'), `${k}: ${v}`);
  writeFileSync(file, t);
};

test('record submit: a receipt per section, instructions stripped, answered by section on standard input, then complete', () => inRepo(repo => {
  planning(repo);
  recordNew(ctx(repo), {name: 'p1', kind: 'question'});
  const file = join(intentDir(repo), 'research.question.md');
  let r = recordSubmit(ctx(repo), {name: 'p1', kind: 'question'});
  assert.match(r.output, /^received: question for p1\n/);
  assert.match(r.output, /\nQuestion: missing\n  instruction: [^\n]+[^]*\n  answer: edit the draft, then govkit record submit p1 question\n/);
  assert.match(r.output, /\nsummary: missing\n[^\n]*\n  answer: edit the draft, then govkit record submit p1 question\n/);
  assert.doesNotMatch(r.output, /\nstatus: /, 'a field the command fills is never asked');
  assert.match(r.output, /incomplete: 4 sections, 2 fields\n$/);
  assert.equal(r.complete, false);
  answer(file, Object.fromEntries(['Question', 'Where to look', 'Budget and stop', 'Handed to'].map(h => [h, `answer for ${h}`])), {summary: 'a summary'});
  r = recordSubmit(ctx(repo), {name: 'p1', kind: 'question'});
  assert.match(r.output, /Handed to: ok/);
  const text = read(file);
  assert.ok(text.includes('answer for Question'));
  const rec = startOf(intentDir(repo)).receipts['research.question.md'];
  assert.equal(rec.kind, 'question');
  assert.match(rec.at, /^\d{4}-/);
  assert.match(rec.sha1, /^[0-9a-f]{40}$/);
  assert.match(recordShow(ctx(repo), {name: 'p1', kind: 'question'}).output, /Question/);
}));

test('a section left as the template wrote it is named; the words of an answer are never judged', () => inRepo(repo => {
  planning(repo);
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({}));
  assert.match(recordSubmit(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}).output, /complete\n$/);
  // a Why of three sentences is at most a note, never a refusal
  writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({}).replace(/## Why\n[^\n]*/, '## Why\nOne. Two. Three.'));
  const out = recordSubmit(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  assert.equal(out.complete, true);
}));

test('the route validates a record never submitted, and refuses only for what is missing; --check says the same', () => inRepo(repo => {
  started(repo);
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  recordNew(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'});
  writeFileSync(join(dir, 'item.alpha.md'), read(join(dir, 'item.alpha.md')).replace('# <title', '# changed <title'));
  recordNew(ctx(repo), {name: 'p1', kind: 'intent-approval'});
  // made but never submitted and not answered: the route and its --check refuse alike, with the receipt's list
  for (const o of [{...args, owner: 'yes'}, {...args, check: true}])
    assert.throws(() => realRoute(ctx(repo), o), e => e instanceof Refusal && /^record-incomplete \(retry-safe\)/.test(e.message) && /incomplete: \d+ sections?/.test(e.message) && /govkit record submit p1 /.test(e.message) && !/submit it again/.test(e.message));
}));

test('a record never submitted, or changed since its receipt, is validated by the route there and then', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openPlanBranch(repo), d = draftsIn(wt), c = ctx(wt);
  start(c, {action: 'plan-review', name: 'p1'});
  const f = join(d, 'plan-ledger.plan-review.md');
  fill(f);
  assert.match(recordSubmit(c, {name: 'p1', kind: 'plan-review'}).output, /complete\n$/);
  // changed after the receipt, still whole: the route takes it
  writeFileSync(f, read(f).replace('## Findings\n', '## Findings\nnone, with an edit\n'));
  // changed so that a section is empty: refused with the list, and the retry after the repair needs no submit
  const whole = read(f);
  writeFileSync(f, whole.replace(/(## Judgment\n)[^\n]*\n/, '$1'));
  assert.throws(() => realRoute(c, {action: 'plan-review', name: 'p1', route: 'passed'}), e => /^record-incomplete \(retry-safe\)[^]*Judgment: missing/.test(e.message));
  writeFileSync(f, whole);
  assert.match(realRoute(c, {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
}));

test('record submit with no kind submits every draft of the action, one receipt each; instructions print once for each kind in a session', () => inRepo(repo => {
  const c = {...ctx(repo), env: {GOVKIT_SESSION: 's1'}};
  planning(repo);
  const first = recordNew(c, {name: 'p1', kind: 'question'}).output, again = recordNew(c, {name: 'p1', kind: 'question'}).output;
  assert.match(first, /## Question\ninstruction: /);
  assert.doesNotMatch(again, /instruction: /);
  assert.match(again, /## Question\n\(not answered\)/);
  assert.match(again, /instructions as before: govkit record show p1 question --instructions/);
  assert.match(recordShow(c, {name: 'p1', kind: 'question', instructions: true}).output, /## Question\ninstruction: /);
  assert.doesNotMatch(recordShow(c, {name: 'p1', kind: 'question'}).output, /instruction: /);
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'});
  const all = recordSubmit(c, {name: 'p1'});
  assert.ok((all.output.match(/: not yet answered$/gm) ?? []).length >= 2, 'a draft nothing was answered in is one line');
  assert.match(all.output, /^research\.question\.md: not yet answered$/m);
  assert.match(all.output, /^item\.alpha\.md: not yet answered$/m);
  assert.match(all.output, /\d of \d records incomplete/);
}));

test('a review is one record with a section per question of its level; a short re-check is its own kind', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openPlanBranch(repo), c = ctx(wt);
  const out = start(c, {action: 'plan-review', name: 'p1'}).output;   // the start makes the plan-review draft and prints it with its instructions
  assert.match(out, /## Judgment\ninstruction: /);
  assert.match(out, /## Findings\ninstruction: /);
  assert.doesNotMatch(out, /## Answers/);
  assert.match(out, /filled by the command \(leave them\): authority, meaning-unchanged/);
  const re = recordNew(c, {name: 'p1', kind: 'recheck'}).output;
  assert.match(re, /## What was corrected/);
  assert.match(re, /govkit record submit p1 (recheck|plan-review)/);
}));

test('a follow-up goes through the same mechanism: record new makes the draft, record submit checks it and records it as offered in its own commit', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo);
  const made = recordNew(c, {name: '-', kind: 'follow-up', for: 'notes'}).output;
  assert.match(made, /## Why it matters\n> How this bears on the target's purpose/);
  assert.match(made, /submit: govkit record submit - follow-up|record submit/);
  const path = /^draft: (.+)$/m.exec(made)[1];
  let r = recordSubmit(c, {name: '-', kind: 'follow-up'});
  assert.equal(r.complete, false);
  assert.match(r.output, /title: still the template's text\n[^\n]*answer: edit the draft, then govkit record submit - follow-up[^]*\nWhy it matters: missing/);
  writeFileSync(path, read(path).replace('# <the follow-up in one line>', '# Search ignores tags'));
  answer(path, {'Why it matters': 'Tags are in notes', 'What was seen': 'commit abc, search.mjs', 'Possible approach': 'none', 'Not checked': 'nothing'});
  r = recordSubmit(c, {name: '-', kind: 'follow-up'});
  assert.equal(r.complete, true);
  assert.match(r.output, /complete\nfollow-up: search-ignores-tags-\d+ · offered · for notes\ncommit: /);
  assert.equal(followUpsOf(repo).length, 1);
  assert.equal(followUpsOf(repo)[0].seenIn, 'direct work');
  const text = readRecord(repo, `follow-ups/${followUpsOf(repo)[0].id}.md`);
  assert.ok(!/^> /m.test(text), 'the instructions are not recorded');
  assert.match(add(c, {for: 'notes', summary: 'one line', why: 'w', seen: 's'}).output, /short form/);
}));

test('record new with no kind makes every record of the action; record show lists them; record submit takes them all', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo);
  const s = start(c, {action: 'planning', name: 'p1'}).output;
  assert.match(s, /Answer them, then submit them all: govkit record submit p1\b/);
  for (const k of ['question', 'report', 'note']) recordNew(c, {name: 'p1', kind: k});   // the planner's choice: the start made none
  const made = recordNew(c, {name: 'p1'}).output;
  assert.match(made, /^records of planning for plan p1: intent-approval, question, report, note\n/);
  for (const k of ['question', 'report', 'note', 'intent-approval']) assert.ok(made.includes(`record: ${k} for p1`), k);
  assert.match(made, /submit them all: govkit record submit p1\b/);
  const shown = recordShow(c, {name: 'p1'}).output;
  assert.match(shown, /- question: incomplete: summary, concerns, Question/);
  const all = recordSubmit(c, {name: 'p1'});
  assert.equal(all.complete, false);
  assert.match(all.output, /question\.md: not yet answered[^]*note\.md: not yet answered[^]*records incomplete\n$/);
  assert.match(all.output, /governance-ledger\.approval\.md: filled at the route, from the owner's words\n/);
  assert.match(all.output, /\n3 of 3 records incomplete\n$/, 'the approval entry is not counted');
}));

test('the command writes authority; a section not used is answered "not applicable"', () => inRepo(repo => {
  planning(repo);
  const shown = recordNew(ctx(repo), {name: 'p1', kind: 'intent-approval'}).output;
  assert.match(shown, /filled by the command \(leave them\): authority, /);
  assert.doesNotMatch(shown, /fields to fill:[^]*- authority/);
  assert.doesNotMatch(shown, /one section/);
  const file = join(intentDir(repo), 'governance-ledger.approval.md');
  assert.match(read(file), /^authority: \(written by the command\)$/m);
  answer(file, {}, {summary: 'a summary'});
  const out = recordSubmit(ctx(repo), {name: 'p1', kind: 'intent-approval'}).output;
  assert.match(out, /^received: intent-approval for p1\n/);
  assert.match(out, /\nsummary: ok\n/);
  assert.match(out, /\nApproved: ok\n/);
  assert.match(out, /\nShown to the owner: ok\n/);
  assert.doesNotMatch(out, /\nFollow-ups read:/);
  recordNew(ctx(repo), {name: 'p1', kind: 'question'});
  const qFile = join(intentDir(repo), 'research.question.md');
  answer(qFile, {Question: 'q', 'Where to look': 'not applicable: none', 'Budget and stop': 'b', 'Handed to': 'here'}, {summary: 's', concerns: 'notes'});
  assert.match(recordSubmit(ctx(repo), {name: 'p1', kind: 'question'}).output, /\nWhere to look: ok\n/);
}));

test('a plan review is made with its Read line and reviewer filled', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openPlanBranch(repo), c = ctx(wt);
  start(c, {action: 'plan-review', name: 'p1'});
  const text = read(join(draftsIn(wt), 'plan-ledger.plan-review.md'));
  assert.match(text, /^reviewer: same context · model unknown$/m);
  assert.match(text, /## Checked\n(?:> [^\n]*\n)*Commit [0-9a-f]+: plans\/p1\/plan\.md; items alpha; purposes notes;/);
}));

test('a section of the wrong form says "wrong" and names the line; a bad or missing kind lists the kinds that have a draft', () => inRepo(repo => {
  planning(repo);
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  const file = join(intentDir(repo), 'item.alpha.md');
  writeItem(file, itemBody().replace('#### Requirement: Notes can be searched', '#### Requirement: Notes can be searched (R2)'));
  const out = recordSubmit(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}).output;
  assert.match(out, /\nCapability: notes: wrong: add "Notes can be searched": the line "#### Requirement: Notes can be searched \(R2\)" has a number; an added requirement takes no number/);
  assert.doesNotMatch(out, /Capability: notes: missing/);
  const msg = fn => { try { fn(); } catch (e) { return e.message; } };
  assert.match(msg(() => recordShow(ctx(repo), {name: 'p1', kind: 'approval'})), /no-draft[^]*the kinds with a draft now: [^\n]*intent-approval[^\n]*item --id alpha/);
  assert.match(msg(() => recordShow(ctx(repo), {name: 'p1', kind: 'governance-ledger'})), /bad-kind[^]*the kinds with a draft now: [^\n]*intent-approval/);
}));

test('the reviewer line is written by the command: the model of the session, or "model unknown"; a typed line is overwritten', async () => {
  const {sessionModel} = await import('../../govkit/bin/lib/measure.mjs'), {reviewerLine} = await import('../../govkit/bin/lib/record-cmd.mjs');
  assert.equal(reviewerLine({env: {GOVKIT_MODEL: 'claude-test-1'}}), 'same context · claude-test-1');
  assert.equal(reviewerLine({env: {}}), 'same context · model unknown');
  assert.equal(sessionModel({env: {ANTHROPIC_MODEL: 'm2'}}), 'm2');
});

const KIT = join(import.meta.dirname, '..', '..', 'govkit');
test('a template section with a When condition is drafted and asked only when it holds; a section with none is always due', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kit-'));
  try {
    for (const d of ['cards', 'rules', 'records', 'preamble', 'config']) cpSync(join(KIT, d), join(dir, d), {recursive: true});
    const p = join(dir, 'records', 'plan-ledger.md'), t = readFileSync(p, 'utf8');
    assert.ok(t.includes('## Differs from the task\n> '));
    writeFileSync(p, t.replace('## Differs from the task\n> ', '## Differs from the task\n> When: open\n> '));
    const simple = follows({risk: 'low', openness: 'low', reach: 'low'}).holds, open = follows({risk: 'low', openness: 'high', reach: 'low'}).holds, head = {action: 'execute', route: 'pending', date: '2026-12-07', session: 's', base: 'b', plan: 'p1'};
    const draftOf = holds => newEntry(dir, 'plan-ledger', 'evidence', head, {holds});
    assert.ok(!draftOf(simple).includes('## Differs from the task') && draftOf(simple).includes('## Proof observed'));
    assert.ok(draftOf(open).includes('## Differs from the task') && draftOf(undefined).includes('## Differs from the task'), 'with no ratings every section is drafted');
    assert.ok(!draftOf(open).includes('When: open'), 'the condition line is not an instruction the agent is given');
    // A draft answered in every section it holds is complete for its ratings; the section that is not due is neither asked nor accepted.
    // Every section of a draft answered, so that only the headings decide whether it is complete.
    const fill = text => text.split('\n').flatMap(l => /^## /.test(l) ? [l, 'answered'] : [l]).join('\n');
    const lines = text => parseLedger(fill(text.replace(/^> .*\n/gm, ''))).entries[0];
    const complete = (holds, drafted) => validateEntry(dir, lines(draftOf(drafted)), holds).filter(m => /section|heading/.test(m));
    assert.deepEqual(complete(simple, simple), []);
    assert.deepEqual(complete(open, open), []);
    assert.ok(complete(open, simple).some(m => m.includes('"## Differs from the task"')), 'a simple draft is incomplete for work that asks the section');
    assert.ok(complete(simple, open).some(m => m.includes('"## Differs from the task"')), 'a section that is not due is not accepted');
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

test('the plan check and record submit ask a plan with ratings for exactly the Meaning sections the template makes due', () => inRepo(repo => {
  const simple = follows({risk: 'low', openness: 'low', reach: 'low'}).holds, beyond = follows({risk: 'high', openness: 'low', reach: 'low'}).holds;
  assert.deepEqual(dueSections(KIT, 'plan', 'meaning', simple), ['Actions that need a yes', 'Parts affected']);
  assert.deepEqual(dueSections(KIT, 'plan', 'meaning', beyond), ['Executive summary', 'Decisions', 'Simpler alternatives considered', 'Risks and assumptions', 'How each scenario is shown', 'Actions that need a yes', 'Not included', 'Parts affected', 'Research relied on']);
  assert.equal(dueOf(KIT, parsePlan('# Plan: p1\n\nItems: alpha\nReview: check\nWhy: x\n')), null, 'a plan with a Review line is asked as it always was');
  const c = ctx(repo), draft = text => text.includes('\n## Decisions\n');
  started(repo);
  const dir = intentDir(repo);
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody({noChange: true}));
  recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
  const text = read(join(dir, 'change.md')), planPart = text.slice(text.indexOf('\n# Plan\n'));
  assert.ok(planPart.includes('\n## Parts affected\n') && planPart.includes('\n## Actions that need a yes\n') && !draft(planPart) && !planPart.includes('\n## Executive summary\n') && !planPart.includes('\n## Not included\n'), 'the draft holds Parts affected and Actions that need a yes, and none of the sections that are not due');
  assert.ok(!text.includes('When: beyond'), 'the condition line is not left in the draft');
  const r = recordSubmit(c, {name: 'p1', kind: 'plan'});
  assert.match(r.output, /Parts affected: /);
  assert.doesNotMatch(r.output, /Executive summary|Decisions|Not included|Research relied on|How each scenario/, 'no section that is not due is asked');
}));

test('the approval draft drops governance essay and duplicate manual field checks', () => inRepo(repo => {
  const c = ctx(repo), file = join(intentDir(repo), 'governance-ledger.approval.md'), heads = () => [...read(file).matchAll(/^## (.+)$/gm)].map(m => m[1]);
  planning(repo);
  assert.deepEqual(heads(), ['Approved', 'Shown to the owner'], 'the approval draft keeps only command-filled Approved and Shown to the owner');
  firstLook(c);
  const again = start(c, {action: 'planning', name: 'p1', full: true}).output;
  assert.deepEqual(heads(), ['Approved', 'Shown to the owner'], 'no essay or duplicate manual sections are added after Phase 1 ratings');
  assert.ok(!read(file).includes('When:'), 'the condition line is not left in the draft');
  assert.ok(/^\d+\. \w+ `approve-intent`/m.test(again) && !/^\d+\. \w+ `approve-plan`/m.test(again) && !/^(Intent|Open) stage:/m.test(again), 'the Intent View holds Gate 0 approve-intent and no post-Gate-0 plan ask');
  assert.match(again, /check the drafts\. [^\n]* govkit route planning p1 "intent approved" --check\n/, 'the check before its one ask is the check of the ask about what is wanted');
  assert.doesNotMatch(again, /route planning p1 "plan written" --check/);
  const asked = recordSubmit(c, {name: 'p1', kind: 'intent-approval'}).output;
  assert.match(asked, /\nsummary: missing\n/);
  for (const h of ['What it serves', 'Follow-ups read', 'How it was worked out', 'Research relied on', 'Capabilities and overlaps', 'Why these items']) {
    assert.ok(!asked.includes(`${h}: `), `${h} is not asked`);
  }
  answer(file, {}, {summary: 'a summary'});
  assert.equal(recordSubmit(c, {name: 'p1', kind: 'intent-approval'}).complete, true);
}));

test('an answered approval draft is preserved when planning is restarted', () => inRepo(repo => {
  const c = ctx(repo), file = join(intentDir(repo), 'governance-ledger.approval.md');
  started(repo);
  fill(file);
  const r = recordSubmit(c, {name: 'p1', kind: 'intent-approval'});
  assert.equal(r.complete, true, r.output);
  assert.match(r.output, /\nsummary: ok\n/);
  assert.match(r.output, /\nApproved: ok\n/);
  start(c, {action: 'planning', name: 'p1'});
  assert.match(read(file), /^## Shown to the owner$/m, 'a draft that holds answers is kept as it is');
  assert.equal(recordSubmit(c, {name: 'p1', kind: 'intent-approval'}).complete, true);
}));

test('plan submission checks the revised item scenarios in meaning and open stages', () => {
  for (const stage of ['meaning', 'open']) inRepo(repo => {
    const wt = stage === 'meaning' ? meaning(repo) : (seededIntent(repo), openPlanBranch(repo, {rel: 'plans/p1/change.md', text: CHANGE_PLAN('p1', ['alpha'])})), c = ctx(wt), dir = draftsIn(wt);
    start(c, {action: 'planning', name: 'p1'});
    recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'});
    const item = join(dir, 'item.alpha.md');
    writeItem(item, itemBody().replace('A word finds a note', 'A revised scenario'));
    if (stage === 'meaning') recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
    const plan = stage === 'meaning' ? join(dir, 'change.md') : join(wt, 'plans', 'p1', 'change.md');
    writeFileSync(plan, PLAN());
    let result = recordSubmit(c, {name: 'p1', kind: 'plan'});
    assert.equal(result.complete, false, `${stage}: committed scenario must not suffice`);
    assert.match(result.output, /A revised scenario/);
    writeFileSync(plan, PLAN().replace('A word finds a note', 'A revised scenario'));
    result = recordSubmit(c, {name: 'p1', kind: 'plan'});
    assert.equal(result.complete, true, `${stage}: ${result.output}`);
  });
});

test('authored scenario coverage: delta rows pass, full legacy rows stay valid, lost changed or removed rows and a missing baseline fail', () => inRepo(repo => {
  seed(repo);
  writeFileSync(join(repo, 'capabilities', 'notes.md'), `# notes

## Requirements

### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

#### Scenario: Unchanged case
- WHEN a note is added
- THEN it is kept

#### Scenario: Changed case
- WHEN a note is changed
- THEN it is new

#### Scenario: Removed case
- WHEN a note is removed
- THEN it is gone
`);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'scenarios before the change');
  const wt = toMeaning(repo, {seeded: true}), c = ctx(wt), dir = draftsIn(wt);
  start(c, {action: 'planning', name: 'p1'});
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'});
  const item = join(dir, 'item.alpha.md');
  const body = itemBody().replace(/## Capability: notes[\s\S]*?(?=## Follow-ups)/, `## Capability: notes

### Changed requirements

#### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

##### Scenario: Unchanged case
- WHEN a note is added
- THEN it is kept

##### Scenario: Changed case
- WHEN a note is changed
- THEN it is changed

### Added requirements

#### Requirement: Notes can be searched
Searching finds notes by a word.

##### Scenario: Added case
- WHEN a search runs
- THEN it finds a note

`);
  writeItem(item, body);
  recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
  const plan = join(dir, 'change.md'), oldRow = '| alpha | Notes can be searched | A word finds a note | a test finds milk | proof |';
  const row = (req, scen) => `| alpha | ${req} | ${scen} | the owner sees it | proof |`;
  const withRows = rows => writeFileSync(plan, PLAN().replace(oldRow, rows.join('\n')).replace('Realizes: Notes can be searched', 'Realizes: Notes can be searched; Notes survive a restart'));
  const submit = () => recordSubmit(c, {name: 'p1', kind: 'plan'});

  // Delta-only rows: added, changed and removed; the unchanged case may be omitted.
  withRows([row('Notes can be searched', 'Added case'), row('Notes survive a restart', 'Changed case'), row('Notes survive a restart', 'Removed case')]);
  let r = submit();
  assert.equal(r.complete, true, r.output);

  // Explicit legacy rows for the full text (including the unchanged case) remain valid.
  withRows([row('Notes can be searched', 'Added case'), row('Notes survive a restart', 'Changed case'), row('Notes survive a restart', 'Removed case'), row('Notes survive a restart', 'Unchanged case')]);
  r = submit();
  assert.equal(r.complete, true, r.output);

  // An omitted changed row fails, and so does an omitted removed row.
  withRows([row('Notes can be searched', 'Added case'), row('Notes survive a restart', 'Removed case'), row('Notes survive a restart', 'Unchanged case')]);
  r = submit();
  assert.equal(r.complete, false);
  assert.match(r.output, /Changed case/);
  withRows([row('Notes can be searched', 'Added case'), row('Notes survive a restart', 'Changed case'), row('Notes survive a restart', 'Unchanged case')]);
  r = submit();
  assert.equal(r.complete, false);
  assert.match(r.output, /Removed case/);

  // A change or remove whose pre-change baseline is absent fails rather than being treated as all-added.
  withRows([row('Notes can be searched', 'Added case'), row('Notes survive a restart', 'Changed case'), row('Notes survive a restart', 'Removed case')]);
  writeFileSync(item, read(item).replace(/^- base: .*$/m, '- base: none'));
  r = submit();
  assert.equal(r.complete, false);
  assert.match(r.output, /baseline|base/i);
}));

test('a plan record on an open change branch without a plan file drafts the Meaning instead of reporting it approved', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openPlanBranch(repo, {rel: 'README.md', text: 'open\n'}), c = ctx(wt);
  start(c, {action: 'planning', name: 'p1'});
  // the branch reads as open and no plan file is there: the call drafts the plan's Meaning, and never says it is approved
  const r = recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
  assert.doesNotMatch(r.output, /The Meaning is approved/);
  assert.equal(r.path, join(draftsIn(wt), 'change.md'));
  assert.equal(existsSync(join(draftsIn(wt), 'change.md')), true, 'the Meaning is drafted in the worktree');
  assert.match(r.output, /The plan's Meaning is written here/);
}));

test('a plan record on an open change branch with its plan file says the Meaning is approved and gives the plan file path', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openPlanBranch(repo, {rel: 'plans/p1/change.md', text: CHANGE_PLAN('p1', ['alpha'])}), c = ctx(wt), plan = join(wt, 'plans', 'p1', 'change.md');
  const r = recordNew(c, {name: 'p1', kind: 'plan'});
  assert.equal(r.path, plan);
  assert.match(r.output, /The Meaning is approved; write the tasks in this file/);
  assert.ok(r.output.includes(`plan file: ${plan}`), r.output);
}));

test('a plan with ratings that put it beyond the simple path is drafted and asked with every section', () => inRepo(repo => {
  const c = ctx(repo);
  highStarted(repo);
  const dir = intentDir(repo);
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
  const text = read(join(dir, 'change.md'));
  for (const h of ['Executive summary', 'Parts affected', 'Decisions', 'Not included', 'Research relied on']) assert.ok(text.includes(`\n## ${h}\n`), h);
  const r = recordSubmit(c, {name: 'p1', kind: 'plan'});
  for (const h of ['Executive summary', 'Parts affected', 'Decisions', 'Not included']) assert.match(r.output, new RegExp(`${h}: `), h);
}));

test('an item draft overwritten without its foot is restored by submit, and the follow-up too', () => inRepo(repo => {
  const c = ctx(repo);
  planning(repo);
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'});
  const file = join(intentDir(repo), 'item.alpha.md');
  writeFileSync(file, itemBody({}));   // no "## Record" foot
  const r = recordSubmit(c, {name: 'p1', kind: 'item', id: 'alpha'});
  assert.match(r.output, /^received: item alpha for p1\nrestored the Record foot\n/);
  assert.match(read(file), /\n## Record\n[^]*- kind: item\n/);
  assert.doesNotMatch(recordSubmit(c, {name: 'p1', kind: 'item', id: 'alpha'}).output, /restored/, 'only once');
  const f = /^draft: (.+)$/m.exec(recordNew(c, {name: '-', kind: 'follow-up', for: 'notes'}).output)[1];
  writeFileSync(f, '# Search ignores tags\n\n## Why it matters\nx\n');
  assert.match(recordSubmit(c, {name: '-', kind: 'follow-up'}).output, /^received: follow-up for -\nrestored the Record foot\n/);
}));

const RATED_PLAN = () => PLAN().replace(/^Review: .*\nWhy: .*/m, 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file')
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered')
  .replaceAll('Where: here', 'Where: a worker');
const SIMPLE_PLAN = () => RATED_PLAN().replace(/## Executive summary\n\n- A sample\.\n\n/, '');

test('raised simple plan: record submit relaxes the missing beyond-simple sections as checkPlanWritten does', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openPlanBranch(repo, {text: SIMPLE_PLAN()});
  const c = ctx(wt);
  level(c, {name: 'p1', words: ['reach', 'high'], why: 'a new fact'});
  start(c, {action: 'planning', name: 'p1'});
  const r = recordSubmit(c, {name: 'p1', kind: 'plan'});
  assert.equal(r.complete, true, r.output);
  assert.doesNotMatch(r.output, /Executive summary: |Decisions: |Not included: /, 'the raised plan keeps the short plan relaxation');
}));

test('record submit names Risk, Openness, Reach and Path gap rows with their template instructions', () => inRepo(repo => {
  const c = ctx(repo);
  started(repo);
  const dir = intentDir(repo);
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
  const broken = RATED_PLAN()
    .replace(/^Risk: .*$/m, '')
    .replace(/^Openness: low: one clear way$/m, 'Openness: low')
    .replace(/^Reach: low: one file$/m, 'Reach: tiny: reason\nPath: quick');
  writeFileSync(join(dir, 'change.md'), broken);
  const r = recordSubmit(c, {name: 'p1', kind: 'plan'});
  assert.equal(r.complete, false);
  for (const L of ['Risk', 'Openness', 'Reach']) assert.match(r.output, new RegExp(`\n${L}: wrong: `), `${L} has its own row: ${r.output}`);
  for (const L of ['Risk', 'Openness', 'Reach']) assert.match(r.output, new RegExp(`\\n${L}: wrong: [^\\n]*\\n  instruction: [Rr]ule \`ratings\``), `${L} carries its template instruction`);
  assert.match(r.output, /\nPath: wrong: [^\n]*is not "simple"/);
}));

test('shared template instructions are emitted once across describe, newEntry, and plan drafts, and intent-review is removed', async () => {
  const {KINDS} = await import('../../govkit/bin/lib/record-cmd.mjs');
  const {newEntry} = await import('../../govkit/bin/lib/records.mjs');
  assert.equal(KINDS.includes('intent-review'), false, 'dead intent-review kind is removed');
  const kitRoot = join(import.meta.dirname, '..', '..', 'govkit');
  const evidence = newEntry(kitRoot, 'plan-ledger', 'evidence', {plan: 'p1'});
  assert.match(evidence, /^> Any section may be answered "not applicable: <why>"\./m);
  assert.match(evidence, /^> Findings: one line each/m);
  assert.match(evidence, /^> What could be improved:/m);
  const purpose = newEntry(kitRoot, 'capability', 'purpose', {id: 'notes'});
  assert.match(purpose, /^# <capability name>\n\n## Purpose\n[\s\S]*\n> Any section may be answered "not applicable: <why>"\.\n\n## Record\n/m, 'foot record keeps title-blank-heading layout and emits shared line before Record foot');
  inRepo(repo => {
    const c = ctx(repo);
    highStarted(repo);
    const q = recordNew(c, {name: 'p1', kind: 'question'});
    assert.match(q.output, /shared:\n- Any section may be answered "not applicable: <why>"\./);
    recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody());
    recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
    const planText = read(join(intentDir(repo), 'change.md'));
    assert.match(planText, /^# Intent\n[\s\S]*\n# Plan\n/m);
    assert.match(planText, /^> Any section may be answered "not applicable: <why>"\./m);
  });
});

// ---- pure record validation, formatting, ledger and gate decisions over plain data.
const RECORD_KEYS = ['entry', 'kind', 'record', 'action', 'route', 'date', 'session', 'authority', 'base', 'summary', 'plan'];
const EVIDENCE_TEMPLATE = `entry: ?
kind: evidence
record: plan-ledger
action: <a>
route: <r>
date: <d>
session: <s>
authority: <au>
base: <b>
summary: <su>
plan: <p>

## Done
> instruction

## Proof observed
> instruction

## Findings
> instruction
`;
const evidenceEntry = (over = {}) => {
  const e = {
    number: 1,
    header: [['entry', '1'], ['kind', 'evidence'], ['record', 'plan-ledger'], ['action', 'execute'], ['route', 'pending'], ['date', '2026-01-01'],
      ['session', 's'], ['authority', 'yes'], ['base', 'abc'], ['summary', 's'], ['plan', 'p1']].map(([key, value]) => ({key, value})),
    body: '## Done\n> instruction\nall done\n\n## Proof observed\n> instruction\npassed\n\n## Findings\n> instruction\nnone\n',
  };
  for (const [key, value] of Object.entries(over)) {
    if (key === 'body') { e.body = value; continue; }
    const h = e.header.find(x => x.key === key);
    if (h) h.value = value; else e.header.push({key, value});
  }
  return e;
};

test('pure record kinds: fileOf, kindOfFile and submitLine map each kind and draft file', () => {
  assert.equal(KINDS.includes('intent-review'), false);
  assert.deepEqual(['approval', 'recheck', 'question', 'intent-approval', 'delivery-review'].map(k => fileOf(k)),
    ['plan-ledger.approval.md', 'plan-ledger.plan-review.md', 'research.question.md', 'governance-ledger.approval.md', 'plan-ledger.delivery-review.md']);
  assert.equal(fileOf('item', 'alpha'), 'item.alpha.md');
  assert.equal(fileOf('purpose', 'tags'), 'purpose.tags.md');
  assert.equal(fileOf('plan'), 'change.md');
  assert.deepEqual(kindOfFile('item.alpha.md'), {kind: 'item', id: 'alpha'});
  assert.deepEqual(kindOfFile('purpose.tags.md'), {kind: 'purpose', id: 'tags'});
  assert.deepEqual(kindOfFile('change.md'), {kind: 'plan'});
  assert.deepEqual(kindOfFile('plan.md'), {kind: 'plan'});
  assert.deepEqual(kindOfFile('plan-ledger.plan-review.md'), {kind: 'plan-review'});
  assert.equal(kindOfFile('nope.md'), null);
  assert.equal(submitLine('p1', 'item.alpha.md'), 'govkit record submit p1 item --id alpha');
  assert.equal(submitLine('p1', 'plan-ledger.evidence.md'), 'govkit record submit p1 evidence');
  assert.equal(submitLine('p1', 'governance-ledger.approval.md'), 'govkit record submit p1 intent-approval');
  assert.equal(submitLine('p1', 'change.md'), 'govkit record submit p1 plan');
  assert.equal(submitLine('p1', 'plan.md'), 'govkit record submit p1 plan');
  assert.equal(submitLine('p1', 'nope.md'), null);
  assert.match(bad('bad-kind', 'x').message, /^bad-kind \(retry-safe\): x/);
  assert.throws(() => followName('Bad'), e => /^bad-name \(retry-safe\)/.test(e.message));
  assert.doesNotThrow(() => followName('-'));
  assert.doesNotThrow(() => followName('p1'));
});

test('pure record formatting: row counts, merged problems, row lines, receipts and gate refusal are text over plain rows', () => {
  assert.deepEqual([plural(1, 'section'), plural(2, 'section')], ['1 section', '2 sections']);
  const countRows = [{name: 'a', status: 'ok'}, {name: 'b', status: 'missing', field: 'summary'}, {name: 'c', status: 'missing'}, {name: 'd', status: 'wrong: x', field: 'kind'}];
  assert.equal(countOf(countRows), '1 section, 2 fields');
  const rows = [{name: 'A', status: 'ok'}, {name: 'B', status: STILL}, {name: 'C', status: 'wrong: one'}, {name: 'D', status: 'missing'}];
  const merged = mergeRows(rows, [{name: 'A', what: 'bad'}, {name: 'B', what: 'still holds a placeholder'}, {name: 'C', what: 'two'}, {name: 'E', what: 'new', field: true}]);
  assert.deepEqual(merged.map(r => [r.name, r.status]), [['A', 'wrong: bad'], ['B', STILL], ['C', 'wrong: one; two'], ['D', 'missing'], ['E', 'wrong: new']]);
  assert.deepEqual(rowLinesFor({name: 'p1', kind: 'plan', rows: [{name: 'Summary', status: 'missing', field: true}, {name: 'Done', status: 'ok'}], all: true, cmd: 'p1'}, r => `instruction for ${r.name}`),
    ['Summary: missing', '  instruction: instruction for Summary', '  answer: edit the draft, then govkit record submit p1', 'Done: ok']);
  assert.deepEqual(rowLinesFor({name: 'p1', kind: 'plan', rows: [{name: 'Done', status: 'ok'}], all: false}, () => ''), []);
  assert.equal(answerCommand('p1'), 'edit the draft, then govkit record submit p1');
  assert.deepEqual([unquoted('<x>'), unquoted('y (written by the command)'), idArg('alpha'), idArg()], ['x', 'y', ' --id alpha', '']);
  assert.equal(gateNeedsValidation(null, 'x', t => t), true);
  assert.equal(gateNeedsValidation({sha1: 'a'}, 'x', t => t), true);
  assert.equal(gateNeedsValidation({sha1: 'x'}, 'x', t => t), false);
  assert.deepEqual(receiptOfResult({label: 'got', complete: false, rows: [{name: 'ok', status: 'ok'}, {name: 'missing', status: 'missing'}]}, 3),
    {label: 'got', id: 3, complete: false, left: [{name: 'missing', status: 'missing'}]});
  assert.match(gateRefusal(['p1'], 'Nothing was written.').message, /^record-incomplete \(retry-safe\): a record is incomplete\.\np1\nGive each what it asks, then take the route again\. Nothing was written\.$/);
  assert.match(gateRefusal(['p1', 'p2'], 'Nothing was written.').message, /^record-incomplete \(retry-safe\): 2 records are incomplete\./);
});

test('pure recheck formatting: short review sections, same-context reviewer and a delivery re-check keep the mechanical sections', () => {
  const head = 'entry: ?\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: pending\ndate: 2026-01-01\nsession: s\nauthority: yes\nbase: abc\nsummary: s\nreviewer: independent · m\nlevel: check\n';
  const text = `${head}\n## What was corrected\n> instr\nold\n\n## Checked against\nx\n\n## Findings\nnone\n`;
  const short = recheckTextFrom(text, {shortBody: '## What was corrected\nnew\n\n## Checked against\nc\n\n## Findings\nnone', reviewer: reviewerLineFrom('m')});
  assert.match(short, /^reviewer: same context · m$/m);
  assert.ok(short.includes('## Findings\nnone'));
  assert.deepEqual(headsOfText(short), ['## What was corrected', '## Checked against', '## Findings']);
  assert.equal(sameReviewer(short), true);
  assert.equal(isPlanShort(short), true);
  assert.equal(isDeliveryShort(short), false);
  assert.equal(isShort(short), true);
  assert.equal(isPlanShort(text), false);
  const deliveryHead = head.replace('kind: plan-review', 'kind: delivery-review');
  const delivery = recheckTextFrom(`${deliveryHead}\n## Proofs run\n> instr\nall proofs\n\n## Mechanical check\n> instr\nverdicts\n\n## What was corrected\nold\n\n## Checked against\nx\n\n## Findings\nnone\n`,
    {delivery: true, shortBody: '## What was corrected\nnew\n\n## Checked against\nc\n\n## Findings\nnone', reviewer: 'same context · m'});
  assert.match(delivery, /## Proofs run\n> instr\nall proofs/);
  assert.match(delivery, /## Mechanical check\n> instr\nverdicts/);
  assert.equal(isDeliveryShort(delivery), true);
  assert.equal(isShort(delivery), true);
  assert.deepEqual(headsOfText(delivery), DELIVERY_SHORT_SECTIONS);
  assert.deepEqual([reviewerLineFrom('m'), reviewerLineFrom(undefined)], ['same context · m', 'same context · model unknown']);
});

test('pure ledger parsing and validation: parse/serialize, sections, append-only, and validateEntry over a plain definition', () => {
  const oldText = '# Ledger\n\n---\n\nentry: 1\nkind: evidence\nrecord: plan-ledger\naction: execute\nroute: pending\ndate: 2026-01-01\nsession: s\nauthority: yes\nbase: abc\nsummary: s\nstatus: open\n\n## Findings\n- [open] a finding\n';
  const parsed = parseLedger(oldText);
  assert.equal(parsed.title, '# Ledger');
  assert.equal(parsed.entries.length, 1);
  assert.equal(serializeLedger(parsed), oldText);
  assert.throws(() => parseLedger('entry: 1\nnot a header\n\nbody'), /is not a "key: value" header line/);
  assert.deepEqual(sectionsOf('lead\n## A\n> instr\nvalue\n## B\n> only'), [{heading: '## A', lines: ['> instr', 'value']}, {heading: '## B', lines: ['> only']}]);
  const secs = sectionsOf('## A\n> instr\nvalue\n## B\n> only');
  assert.equal(answerOf(secs[0].lines), 'value');
  assert.equal(withoutInstructions('## A\n> instr\nvalue\n## B\n> only'), '## A\nvalue\n## B\n> only');
  const added = appendEntry(oldText, 'entry: ?\nkind: evidence\nrecord: plan-ledger\naction: execute\nroute: pending\ndate: 2026-01-02\nsession: s\nauthority: yes\nbase: abc\nsummary: s2\nstatus: done\n\n## Findings\nnone\n');
  assert.match(added, /entry: 2\n/);
  assert.deepEqual(listEntries(added).map(e => [e.number, e.kind, e.status, e.summary]), [[1, 'evidence', 'open', 's'], [2, 'evidence', 'done', 's2']]);
  const newText = oldText.replace('- status: open', '- status: done').replace('- [open] a finding', '- [corrected] a finding');
  assert.deepEqual(appendOnly(oldText, newText), []);
  assert.ok(appendOnly(oldText, oldText.replace('summary: s', 'summary: changed')).some(m => /header was changed/.test(m)));
  assert.ok(appendOnly(oldText, oldText.replace('- [open] a finding', 'none')).some(m => /body was changed/.test(m)));
  const info = {entries: [{name: 'evidence'}]};
  const def = entryDef('plan-ledger', 'evidence', info, EVIDENCE_TEMPLATE);
  assert.ok(def.sections.includes('## Done') && def.sections.includes('## Findings'));
  const opts = {keys: RECORD_KEYS, def, defError: null, questions: new Map()};
  assert.deepEqual(validateEntryCore(evidenceEntry(), undefined, opts), []);
  assert.ok(validateEntryCore(evidenceEntry({summary: ''}), undefined, opts).some(m => /required key "summary" is missing or empty/.test(m)));
  assert.ok(validateEntryCore(evidenceEntry({extra: 'x'}), undefined, opts).some(m => /key "extra" is neither a header key/.test(m)));
  assert.ok(validateEntryCore(evidenceEntry({summary: '<placeholder>'}), undefined, opts).some(m => /still holds a placeholder/.test(m)));
  assert.ok(validateEntryCore(evidenceEntry({body: '## Done\nx\n\n## Findings\nnone\n'}), undefined, opts).some(m => /"## Proof observed" is missing/.test(m)));
  assert.ok(validateEntryCore(evidenceEntry({body: '## Done\n> instruction\n\n## Proof observed\nx\n\n## Findings\nnone\n'}), undefined, opts).some(m => /section "## Done" is empty/.test(m)));
  const drafted = newEntryCore({keys: RECORD_KEYS, def, templateText: EVIDENCE_TEMPLATE, questions: new Map()}, {plan: 'p1'});
  assert.match(drafted, /^summary:\n/m);
  assert.match(drafted, /## Done\n> instruction\n\n## Proof observed\n> instruction\n\n## Findings\n> instruction/);
  assert.ok(drafted.includes('> instruction'), 'the draft keeps the template instruction lines for the agent');
  const whenTemplate = EVIDENCE_TEMPLATE.replace('## Findings\n> instruction', '## Findings\n> When: beyond\n> instruction');
  const whenDef = entryDef('plan-ledger', 'evidence', info, whenTemplate);
  const holds = {simple: true, beyond: false, open: false, 'requirement-text': false, 'kit-text': false, 'in-place': false, 'ask-first': false, 'review-first': false, 'findings': false};
  assert.ok(dueText(EVIDENCE_TEMPLATE, def, holds).includes('## Findings'), 'a section with none is always due');
  assert.ok(!dueText(whenTemplate, whenDef, holds).includes('## Findings'), 'a section whose When does not hold is left out');
  const whenEntry = evidenceEntry({body: '## Done\nx\n\n## Proof observed\nx\n'});
  assert.deepEqual(validateEntryCore(whenEntry, holds, {keys: RECORD_KEYS, def: whenDef, defError: null, questions: new Map()}), []);
  assert.ok(validateEntryCore(evidenceEntry(), holds, {keys: RECORD_KEYS, def: whenDef, defError: null, questions: new Map()}).some(m => /"## Findings" is not one of the template's headings/.test(m)));
});

test('pure delivery short recheck validation keeps Proofs run and Mechanical check and refuses them empty', () => {
  const body = '## Proofs run\n\nthe proof passed\n\n## Mechanical check\n\nverdict ok\n\n## What was corrected\n\nx\n\n## Checked against\n\ny\n\n## Findings\n\nnone\n';
  const entry = {number: 1, header: [{key: 'kind', value: 'delivery-review'}, {key: 'reviewer', value: 'same context · m'}], body};
  const seen = [];
  const validate = (e, holds) => { seen.push([e.body, holds]); return ['from validate']; };
  assert.deepEqual(validateLedgerEntryWith(validate, entry, {tag: 'holds'}), ['from validate']);
  assert.equal(seen.length, 1);
  assert.ok(!seen[0][0].includes('## Proofs run') && seen[0][0].includes('## What was corrected'));
  assert.deepEqual(seen[0][1], {tag: 'holds'});
  const empty = {...entry, body: '## Proofs run\n\n## Mechanical check\n\nverdict ok\n\n## What was corrected\nx\n\n## Checked against\ny\n\n## Findings\nnone\n'};
  assert.ok(validateLedgerEntryWith(validate, empty, undefined).some(m => m.includes('section "## Proofs run" is empty')));
  const full = {...entry, header: [{key: 'kind', value: 'delivery-review'}, {key: 'reviewer', value: 'independent · m'}], body: '## Findings\nnone\n'};
  assert.deepEqual(validateLedgerEntryWith((e) => ['plain'], full, undefined), ['plain']);
});

test('progressive change.md drafting populates # Intent and derives actions and capability metadata without a second manual record', () => inRepo(repo => {
  const c = ctx(repo);
  started(repo);
  const dir = intentDir(repo);
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(dir, 'item.alpha.md'), itemBody());
  const drafted = recordNew(c, {name: 'p1', kind: 'plan', items: 'alpha'});
  const changePath = join(dir, 'change.md');
  assert.equal(drafted.path, changePath);
  const text = read(changePath);
  assert.match(text, /^# Intent\nItems: alpha\n/m);
  assert.match(text, /## Purpose\n[\s\S]*- notes: /);
  assert.match(text, /## Ratings & models\n[\s\S]*Models: /);
  assert.match(text, /## Capability deltas\n[\s\S]*- notes: add Notes can be searched/);
  assert.match(text, /^# Plan\n/m);
  assert.match(text, /^## Tasks\n/m);
  const withAction = text
    .replace('- none: none known at intent', '- push: push release tag, because owner asked')
    .replace('- <what the owner reviews and approves>', '- Add note search to notes.')
    .replace('### <decision>\n- **Choice:** <what was chosen>\n- **Why:** <why>\n- **Rejected:** <alternative and why not>', '### Search method\n- **Choice:** Plain substring match\n- **Why:** Simplest\n- **Rejected:** Regex, unnecessary')
    .replace('- <simpler way and why not chosen>', '- None simpler.')
    .replace('- Assumes: <taken as true> (checked: <how> | not checked)\n- Risk: <what could go wrong> → <what limits damage>', '- Assumes: Notes fit in memory (checked: yes)\n- Risk: Case mismatch → normalize case')
    .replace('| <what the owner will see> |  |', '| Searching finds the note | proof |')
    .replace(/\n- none: <why>/, '\n- none: no actions in plan')
    .replace('- <what this change will not do>', '- Regex search')
    .replace('- `<path>`: <what changes> · used by: <what uses it>', '- `README.md`: update notes · used by: readers')
    .replace('- Evidence read: <evidence read, or "none bears on this work", with reason>', '- Evidence read: none bears on this work, because small')
    .replace('| <part> | <place> | <what changes> |', '| Notes | README.md | Document search |')
    .replace('- <`#n` and what it settled; or "none needed", with reason>', '- none needed: direct change');
  writeFileSync(changePath, withAction);
  const r = recordSubmit(c, {name: 'p1', kind: 'plan'});
  assert.equal(r.complete, true, r.output);
  const meta = startOf(dir).receipts?.['change.md']?.meta;
  assert.deepEqual(meta?.capabilities, ['notes']);
  assert.deepEqual(meta?.actions, ['push: push release tag, because owner asked']);
  assert.equal(existsSync(join(dir, 'governance-ledger.approval.md')), true);
}));

test('completion prefill defaults Follow-ups raised to none only for simple plans', () => {
  for (const [label, text, expectNone] of [
    ['simple', CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: low: safe\nOpenness: low: clear\nReach: low: one file\nPath: simple: owner asked\n'), true],
    ['beyond-simple', CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: high: broad\nOpenness: low: clear\nReach: low: one file\n'), false],
  ]) inRepo(repo => {
    seededIntent(repo);
    const wt = openPlanBranch(repo, {rel: 'plans/p1/change.md', text}), c = ctx(wt);
    const blank = newEntry(KIT, 'plan-ledger', 'completion', {plan: 'p1', action: 'completion', route: 'pending', date: '2026-12-14', session: 's1', base: 'abc'});
    const draft = prefill(c, {name: 'p1', label: 'plan p1'}, 'completion', blank);
    const section = /## Follow-ups raised\n([\s\S]*?)(?=\n## |$)/.exec(draft)?.[1] ?? '';
    if (expectNone) assert.match(section, /\bnone\b/, `${label}: simple completion defaults Follow-ups raised to none`);
    else assert.doesNotMatch(section, /\bnone\b/, `${label}: non-simple completion does not default Follow-ups raised to none`);
  });
});


test('completion prefill leaves rejection reasons for the not accepted route to answer', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openPlanBranch(repo, {text: RATED_PLAN()}), c = ctx(wt);
  const blank = newEntry(KIT, 'plan-ledger', 'completion', {plan: 'p1', action: 'completion', route: 'pending', date: '2026-12-14', session: 's1', base: 'abc'});
  const draft = prefill(c, {name: 'p1', label: 'plan p1'}, 'completion', blank);
  const section = sectionsOf(draft).find(s => s.heading === '## Not accepted');
  assert.equal(answerOf(section.lines), '', 'the rejection is not answered before the owner gives reasons');
  const answered = draft.replace('## Not accepted\n', '## Not accepted\n- The owner rejected the result.\n');
  assert.equal(answerOf(sectionsOf(prefill(c, {name: 'p1', label: 'plan p1'}, 'completion', answered)).find(s => s.heading === '## Not accepted').lines), '- The owner rejected the result.');
}));

test('completion prefill matches gates-core on protected low-rated vs clean small in-context work', () => inRepo(repo => {
  seededIntent(repo);
  const protectedLow = CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: low: safe\nOpenness: low: clear\nReach: low: one file\n')
    + '\n## Tasks\n\n### 1. Edit card\nRealizes: alpha\nWrite: `govkit/cards/planning.md`\nRead: `govkit/cards/planning.md`\nVerify: command\nActions: none\n- 1.1 `govkit/cards/planning.md`: tweak.\nProof: `node --test tests/govkit/render.test.mjs` passes.\nWhere: a worker\n';
  const wt = openPlanBranch(repo, {rel: 'plans/p1/change.md', text: protectedLow}), c = ctx(wt);
  const blank = newEntry(KIT, 'plan-ledger', 'completion', {plan: 'p1', action: 'completion', route: 'pending', date: '2026-12-14', session: 's1', base: 'abc'});
  const draft = prefill(c, {name: 'p1', label: 'plan p1'}, 'completion', blank);
  const section = /## Follow-ups raised\n([\s\S]*?)(?=\n## |$)/.exec(draft)?.[1] ?? '';
  assert.doesNotMatch(section, /\bnone\b/, 'protected low-rated plan is not treated as simple auto-merge');
}));

// ---- research `answers:` and projected citations
const LEDGER = [['question', ''], ['report', '1'], ['note', ''], ['question', '']].map(([kind, answers], i) => `entry: ${i + 1}\nkind: ${kind}\n${answers ? `answers: ${answers}\n` : ''}summary: s${i + 1}\n`).join('\n---\n\n');

test('answers: draft positions, persistent ids and every wrong value are told apart', () => {
  const ok = v => answersProblems(v, {ledgerText: LEDGER, batchQuestions: 2});
  assert.deepEqual(ok('1, 2'), [], 'positions inside the batch');
  assert.deepEqual(ok('#4'), [], 'an open recorded question');
  assert.match(ok('3')[0], /position 3 is not one of the 2 question/);
  assert.match(ok('#9')[0], /#9 is not an entry/);
  assert.match(ok('#3')[0], /#3 is a note, not a question/);
  assert.match(ok('#1')[0], /#1 is a question that a report answers already/);
  assert.match(ok('1, 1')[0], /names 1 twice/);
  assert.match(ok('x')[0], /"x", which is not a number/);
});

test('answers: positions and projected citations are remapped to the allocated numbers', () => {
  const report = 'entry: 5\nkind: report\nanswers: 1, #4, 2\nsummary: r\n';
  assert.match(remapAnswers(report, [7, 8]), /^answers: 7, 4, 8$/m);
  const plan = '## Research relied on\n- #5 and #6 show it\n\n## Tasks\n- #5 stays\n';
  assert.equal(remapCitations(plan, new Map([[5, 6], [6, 7]])), '## Research relied on\n- #6 and #7 show it\n\n## Tasks\n- #5 stays\n');
  assert.equal(remapCitations(plan, new Map()), plan);
});

test('record submit: a report whose answers: is wrong, a note, or already answered is not complete', () => inRepo(repo => {
  planning(repo);
  commitRecords({repo, files: [{path: 'research.md', content: LEDGER}], message: 'seed'});
  recordNew(ctx(repo), {name: 'p1', kind: 'report'});
  const file = join(intentDir(repo), 'research.report.md');
  const fill = a => { answer(file, Object.fromEntries(['Answer', 'Repository surfaces', 'External sources', 'What this changes', 'Not checked', 'Supersedes'].map(h => [h, `x ${h}`])), {summary: 'a summary', concerns: 'notes', outcome: 'answered', answers: a}); return recordSubmit(ctx(repo), {name: 'p1', kind: 'report'}); };
  for (const [a, why] of [['#3', /is a note, not a question/], ['#1', /answers already/], ['#9', /not an entry/]]) {
    const r = fill(a);
    assert.equal(r.complete, false, a);
    assert.match(r.output, why);
  }
  assert.equal(fill('#4').complete, true);
}));
