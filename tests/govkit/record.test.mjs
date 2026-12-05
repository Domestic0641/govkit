// `govkit record new | show | submit`: one mechanism for every record, and the route's gate on it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {writeFileSync, readFileSync} from 'node:fs';
import {start, route as realRoute, Refusal} from '../../govkit/bin/lib/action.mjs';
import {recordNew, recordShow, recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {inRepo, ctx, intentDir, read, seed, itemBody, writeItem, approveIntent, refused, fill} from './fixtures.mjs';
import {openAndPlan, draftsIn} from './flow.mjs';

const startOf = dir => JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8'));

test('record new makes the draft with its instructions and names the submit command; item and purpose go through the same code', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const item = recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}).output;
  assert.match(item, /govkit record submit p1 item --id alpha/);
  assert.match(item, /each "<…>" says what to write/);
  const purpose = recordNew(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'}).output;
  assert.match(purpose, /govkit record submit p1 purpose --id tags/);
  const q = recordNew(ctx(repo), {name: 'p1', kind: 'question'}).output;
  assert.match(q, /govkit record submit p1 question/);
  assert.match(q, /## Question\ninstruction: /, 'the section is shown with its instruction');
  refused('not-a-draft', () => recordNew(ctx(repo), {name: 'p1', kind: 'follow-up'}), 'retry-safe');
  refused('bad-kind', () => recordNew(ctx(repo), {name: 'p1', kind: 'nonsense'}), 'retry-safe');
}));

test('record submit: a receipt per section, instructions stripped, answered by section on standard input, then complete', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  recordNew(ctx(repo), {name: 'p1', kind: 'question'});
  const file = join(intentDir(repo), 'research.question.md');
  let r = recordSubmit(ctx(repo), {name: 'p1', kind: 'question'});
  assert.match(r.output, /^received: question for p1\n/);
  assert.match(r.output, /Question: missing/);
  assert.match(r.output, /incomplete: \d+ sections?\n/);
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

test('the route refuses a record not submitted, changed since its receipt, or incomplete; --check says the same', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  recordNew(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  recordNew(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'});
  writeFileSync(join(dir, 'item.alpha.md'), read(join(dir, 'item.alpha.md')).replace('# <title', '# changed <title'));
  recordNew(ctx(repo), {name: 'p1', kind: 'intent-approval'});
  // made but never submitted: the route and its --check refuse alike, naming the submit command
  for (const o of [{...args, owner: 'yes'}, {...args, check: true}])
    assert.throws(() => realRoute(ctx(repo), o), e => e instanceof Refusal && /^record-incomplete \(retry-safe\)/.test(e.message) && /not submitted; run govkit record submit p1 /.test(e.message));
}));

test('a recorded draft changed after its receipt is refused until it is submitted again', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo), d = draftsIn(wt), c = ctx(wt);
  start(c, {action: 'plan-review', name: 'p1'});
  const f = join(d, 'plan-ledger.plan-review.md');
  fill(f);
  assert.match(recordSubmit(c, {name: 'p1', kind: 'plan-review'}).output, /complete\n$/);
  writeFileSync(f, read(f).replace('## Findings\n', '## Findings\nnone, with an edit\n'));
  assert.throws(() => realRoute(c, {action: 'plan-review', name: 'p1', route: 'passed'}), e => /^record-incomplete \(retry-safe\).*changed since its receipt/.test(e.message));
  recordSubmit(c, {name: 'p1', kind: 'plan-review'});
  assert.match(realRoute(c, {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
}));

test('a review is one record with a section per question of its level; a short re-check is its own kind', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt);
  start(c, {action: 'plan-review', name: 'p1'});
  const out = recordNew(c, {name: 'p1', kind: 'plan-review', level: 'check'}).output;
  assert.match(out, /## Answers\ninstruction: .*one line for each step of your level/);
  assert.match(out, /filled by the command \(leave them\): meaning-unchanged/);
  const re = recordNew(c, {name: 'p1', kind: 'recheck'}).output;
  assert.match(re, /## What was corrected/);
  assert.match(re, /govkit record submit p1 (recheck|plan-review)/);
}));
