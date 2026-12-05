// `govkit record new | show | submit`: one mechanism for every record, and the route's gate on it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {writeFileSync, readFileSync} from 'node:fs';
import {start, route as realRoute, Refusal} from '../../govkit/bin/lib/action.mjs';
import {recordNew, recordShow, recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {inRepo, ctx, intentDir, read, seed, itemBody, writeItem, approveIntent, refused, fill} from './fixtures.mjs';
import {openAndPlan, draftsIn} from './flow.mjs';
import {add, followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';

const startOf = dir => JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8'));

test('record new makes the draft with its instructions and names the submit command; item and purpose go through the same code', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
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

test('record submit: a receipt per section, instructions stripped, answered by section on standard input, then complete', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  recordNew(ctx(repo), {name: 'p1', kind: 'question'});
  const file = join(intentDir(repo), 'research.question.md');
  let r = recordSubmit(ctx(repo), {name: 'p1', kind: 'question'});
  assert.match(r.output, /^received: question for p1\n/);
  assert.match(r.output, /\nQuestion: missing\n  instruction: The question, and the decision[^]*\n  answer: govkit record submit p1 question --section "Question" -/);
  assert.match(r.output, /\nsummary: missing\n[^\n]*\n  answer: govkit record submit p1 question --field summary -/);
  assert.doesNotMatch(r.output, /\nstatus: /, 'a field the command fills is never asked');
  assert.match(r.output, /incomplete: 4 sections, 2 fields\n$/);
  assert.equal(r.complete, false);
  for (const h of ['Question', 'Where to look', 'Budget and stop', 'Handed to']) r = recordSubmit(ctx(repo), {name: 'p1', kind: 'question', section: h, file: '-', input: `answer for ${h}\n`});
  assert.match(r.output, /Handed to: ok/);
  const text = read(file);
  assert.ok(text.includes('answer for Question'));
  assert.ok(!/^> /m.test(text.split('## Question')[1].split('## Where')[0]), 'the instruction of an answered section is gone');
  const rec = startOf(intentDir(repo)).receipts['research.question.md'];
  assert.equal(rec.kind, 'question');
  assert.match(rec.at, /^\d{4}-/);
  assert.match(rec.sha1, /^[0-9a-f]{40}$/);
  assert.match(recordShow(ctx(repo), {name: 'p1', kind: 'question'}).output, /Question/);
}));

test('a section left as the template wrote it is named; the words of an answer are never judged', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({}));
  assert.match(recordSubmit(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}).output, /complete\n$/);
  // a Why of three sentences is at most a note, never a refusal
  writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({}).replace(/## Why\n[^\n]*/, '## Why\nOne. Two. Three.'));
  const out = recordSubmit(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  assert.equal(out.complete, true);
}));

test('the route validates a record never submitted, and refuses only for what is missing; --check says the same', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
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
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo), d = draftsIn(wt), c = ctx(wt);
  start(c, {action: 'plan-review', name: 'p1'});
  const f = join(d, 'plan-ledger.plan-review.md');
  fill(f);
  assert.match(recordSubmit(c, {name: 'p1', kind: 'plan-review'}).output, /complete\n$/);
  // changed after the receipt, still whole: the route takes it
  writeFileSync(f, read(f).replace('## Findings\n', '## Findings\nnone, with an edit\n'));
  // changed so that a section is empty: refused with the list, and the retry after the repair needs no submit
  const whole = read(f);
  writeFileSync(f, whole.replace(/(## Is the plan's level right\?\n)[^\n]*\n/, '$1'));
  assert.throws(() => realRoute(c, {action: 'plan-review', name: 'p1', route: 'passed'}), e => /^record-incomplete \(retry-safe\)[^]*Is the plan's level right\?: missing/.test(e.message));
  writeFileSync(f, whole);
  assert.match(realRoute(c, {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
}));

test('record submit with no kind submits every draft of the action, one receipt each; instructions print once for each kind in a session', () => inRepo(repo => {
  seed(repo);
  const c = {...ctx(repo), env: {GOVKIT_SESSION: 's1'}};
  start(c, {action: 'planning', name: 'p1'});
  const first = recordNew(c, {name: 'p1', kind: 'question'}).output, again = recordNew(c, {name: 'p1', kind: 'question'}).output;
  assert.match(first, /## Question\ninstruction: /);
  assert.doesNotMatch(again, /instruction: /);
  assert.match(again, /## Question\n\(not answered\)/);
  assert.match(again, /instructions as before: govkit record show p1 question --instructions/);
  assert.match(recordShow(c, {name: 'p1', kind: 'question', instructions: true}).output, /## Question\ninstruction: /);
  assert.doesNotMatch(recordShow(c, {name: 'p1', kind: 'question'}).output, /instruction: /);
  recordNew(c, {name: 'p1', kind: 'item', id: 'alpha'});
  const all = recordSubmit(c, {name: 'p1'});
  assert.ok((all.output.match(/^received: /gm) ?? []).length >= 2);
  assert.match(all.output, /received: question for p1/);
  assert.match(all.output, /received: item alpha for p1/);
  assert.match(all.output, /\d of \d records incomplete/);
}));

test('a review is one record with a section per question of its level; a short re-check is its own kind', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt);
  const out = start(c, {action: 'plan-review', name: 'p1'}).output;   // the start makes the plan-review draft and prints it with its instructions
  assert.match(out, /## Do the tasks carry the whole meaning and nothing more\?\ninstruction: Level check\./);
  assert.doesNotMatch(out, /Is the research enough/);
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
  assert.match(r.output, /title: still the template's text\n[^\n]*answer: govkit record submit - follow-up --field title -[^]*\nWhy it matters: missing/);
  writeFileSync(path, read(path).replace('# <the follow-up in one line>', '# Search ignores tags'));
  for (const [h, a] of [['Why it matters', 'Tags are in notes'], ['What was seen', 'commit abc, search.mjs'], ['Possible approach', 'none'], ['Not checked', 'nothing']]) r = recordSubmit(c, {name: '-', kind: 'follow-up', section: h, file: '-', input: `${a}\n`});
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
  assert.match(s, /Answer them, then submit them all: govkit record submit p1 /);
  for (const k of ['question', 'report', 'note']) recordNew(c, {name: 'p1', kind: k});   // the planner's choice: the start made none
  const made = recordNew(c, {name: 'p1'}).output;
  assert.match(made, /^records of planning for plan p1: intent-approval, question, report, note\n/);
  for (const k of ['question', 'report', 'note', 'intent-approval']) assert.ok(made.includes(`record: ${k} for p1`), k);
  assert.match(made, /submit them all: govkit record submit p1 /);
  const shown = recordShow(c, {name: 'p1'}).output;
  assert.match(shown, /- question: incomplete: summary, concerns, Question/);
  const all = recordSubmit(c, {name: 'p1'});
  assert.equal(all.complete, false);
  assert.match(all.output, /received: question for p1[^]*received: note for p1[^]*records incomplete\n$/);
}));

test('a part submitted gets a receipt of that part and a one-line count of the rest; --omit removes a section; the command writes authority', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const shown = recordNew(ctx(repo), {name: 'p1', kind: 'intent-approval'}).output;
  assert.match(shown, /filled by the command \(leave them\): authority, /);
  assert.doesNotMatch(shown, /fields to fill:[^]*- authority/);
  assert.match(read(join(intentDir(repo), 'governance-ledger.approval.md')), /^authority: \(written by the command\)$/m);
  const one = recordSubmit(ctx(repo), {name: 'p1', kind: 'intent-approval', field: 'summary', file: '-', input: 'a summary\n'}).output;
  assert.match(one, /^received: intent-approval for p1\nsummary: ok\nleft: \d+ sections?, 1 field; all with their instructions: govkit record show p1 intent-approval --instructions\n$/);
  assert.doesNotMatch(one, /instruction: /, 'the list with instructions comes on record show');
  const omitted = recordSubmit(ctx(repo), {name: 'p1', kind: 'intent-approval', section: 'Follow-ups read', omit: true}).output;
  assert.match(omitted, /\nomitted: Follow-ups read\n/);
  assert.doesNotMatch(read(join(intentDir(repo), 'governance-ledger.approval.md')), /## Follow-ups read/);
  refused('bad-omit', () => recordSubmit(ctx(repo), {name: 'p1', kind: 'intent-approval', omit: true}), 'retry-safe');
}));

test('a plan review is made with its Read line and reviewer filled', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt);
  start(c, {action: 'plan-review', name: 'p1'});
  const text = read(join(draftsIn(wt), 'plan-ledger.plan-review.md'));
  assert.match(text, /^reviewer: same context · <your model>$/m);
  assert.match(text, /## Read\n(?:> [^\n]*\n)*Commit [0-9a-f]+: plans\/p1\/plan\.md; items alpha; purposes notes;/);
}));

test('a section of the wrong form says "wrong" and names the line; a bad or missing kind lists the kinds that have a draft', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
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
