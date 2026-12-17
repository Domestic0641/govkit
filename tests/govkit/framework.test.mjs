// The loader builds one framework document from the kit's files, and the schema checks run on it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load, check, parse, serialize, stepLines} from '../../govkit/bin/lib/framework.mjs';
import {templateConditionProblems} from '../../govkit/bin/lib/records.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
// A copy of the kit's text with one edit, checked, then removed.
const withEdit = (file, from, to) => { const dir = mkdtempSync(join(tmpdir(), 'kit-'));
  try { for (const d of ['cards', 'rules', 'records', 'preamble', 'config']) cpSync(join(kit, d), join(dir, d), {recursive: true});
    const p = join(dir, file), t = readFileSync(p, 'utf8'); assert.ok(t.includes(from), `${file} holds the text to edit`); writeFileSync(p, t.replace(from, to));
    return check(load(dir)); } finally { rmSync(dir, {recursive: true, force: true}); } };

test('the kit loads whole and passes the schema checks', () => {
  const doc = load(kit);
  assert.deepEqual(doc.actions.map(a => a.id).sort(), ['completion', 'delivery-review', 'execute', 'plan-review', 'planning', 'worker']);
  const planning = doc.actions.find(a => a.id === 'planning');
  assert.equal(planning.steps.length, 21);
  // The last steps are each way's own: simple work's tasks, the ask on the Meaning and its tasks (a design choice), the tasks written for review and the ask on the reviewed plan (none).
  assert.deepEqual(planning.steps.slice(-6).map(s => [s.label, s.when]), [['write-simple-tasks', 'simple'], ['write-meaning', 'ask-first'], ['approve-meaning', 'ask-first'], ['write-tasks', 'ask-first'], ['write-tasks-for-review', 'review-first'], ['approve-reviewed-plan', 'review-first']]);
  for (const l of ['write-simple-tasks', 'write-tasks', 'write-tasks-for-review']) assert.deepEqual(planning.steps.find(s => s.label === l).produces, [{id: 'plan', entry: 'tasks'}], l);
  assert.equal(planning.routes.find(r => r.name === 'done in place').kind, 'end');
  assert.equal(planning.routes.find(r => r.name === 'withdrawn').kind, 'end');
  assert.equal(planning.routes.find(r => r.name === 'intent approved').kind, 'end');
  assert.ok(doc.rules.find(r => r.id === 'findings').fields.Statement.includes('Two rounds, then the owner'));
  assert.equal(doc.rules.find(r => r.id === 'always').fields.Applies, 'always');
  assert.deepEqual(doc.information.find(r => r.id === 'plan-ledger').entries.map(e => e.name), ['approval', 'plan-review', 'evidence', 'delivery-review', 'owner-answer', 'completion']);
  assert.deepEqual(check(doc), []);
});

test('a card that cites a rule the kit does not have is reported', () => {
  const out = withEdit('cards/execute.md', 'rules `findings`, `follow-ups`', 'rules `findings`, `no-such-rule`');
  assert.ok(out.some(m => m.includes('no-such-rule')), out.join('\n'));
});

test('a step that produces an entry no record has is reported', () => {
  const out = withEdit('cards/completion.md', 'Produces: `capability` › requirements', 'Produces: `capability` › shipped');
  assert.ok(out.some(m => m.includes('shipped')), out.join('\n'));
});

test('a review step without a review entry is reported', () => {
  const out = withEdit('cards/delivery-review.md', "   - Against: `plan` › tasks\n   - Produces: `plan-ledger` › delivery-review", "   - Against: `plan` › tasks\n   - Produces: `plan-ledger` › evidence");
  assert.ok(out.some(m => m.includes('review entry')), out.join('\n'));
});

test('a rule file without a summary is reported', () => {
  const out = withEdit('rules/research.md', 'Summary: ', 'Note: ');
  assert.ok(out.some(m => m.includes('Summary is empty')), out.join('\n'));
});

test('a step or a template section with a When condition outside the list is reported; one from the list is not', () => {
  const stepOut = withEdit('cards/execute.md', '   - Blocked if: a task cannot be done as written', '   - When: sometimes\n   - Blocked if: a task cannot be done as written');
  assert.ok(stepOut.some(m => m.includes('execute') && m.includes('read-tasks') && m.includes('When: sometimes')), stepOut.join('\n'));
  assert.deepEqual(withEdit('cards/execute.md', '   - Blocked if: a task cannot be done as written', '   - When: beyond\n   - Blocked if: a task cannot be done as written'), []);
  const dir = mkdtempSync(join(tmpdir(), 'kit-'));
  try {
    for (const d of ['cards', 'rules', 'records', 'preamble', 'config']) cpSync(join(kit, d), join(dir, d), {recursive: true});
    assert.deepEqual(templateConditionProblems(dir), []);
    const p = join(dir, 'records', 'change.md');
    writeFileSync(p, readFileSync(p, 'utf8').replace('> When: beyond\n> Short plain-sentence bullets', '> When: whenever\n> Short plain-sentence bullets'));
    const out = templateConditionProblems(dir);
    assert.equal(out.length, 1);
    assert.match(out[0], /plan › meaning: the section "## Executive summary" has When: whenever/);
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

test('a step line the reader does not keep is reported with the card and the step; the kit as it stands has none', () => {
  const blocked = '   - Blocked if: a task cannot be done as written', ref = '   - Ref: rules `findings`, `follow-ups`\n   - Produces: `plan-ledger` › evidence\n\n**Records';
  const named = withEdit('cards/execute.md', blocked, blocked + '\n   - Reminder: keep this');
  assert.ok(named.some(m => m.includes('execute') && m.includes('read-tasks') && m.includes('Reminder: keep this')), named.join('\n'));
  const plain = withEdit('cards/execute.md', blocked, blocked + '\n   - a line with no field form');
  assert.ok(plain.some(m => m.includes('execute') && m.includes('read-tasks') && m.includes('a line with no field form')), plain.join('\n'));
  const under = withEdit('cards/execute.md', ref, ref.replace('\n   - Produces', '\n     carried on under a list field\n   - Produces'));
  assert.ok(under.some(m => m.includes('execute') && m.includes('assess-returns') && m.includes('carried on under a list field')), under.join('\n'));
  assert.deepEqual(check(load(kit)), []);
});


test('phase tags round-trip as schema metadata but do not print on a card', () => {
  const src = serialize(load(kit)), prefix = '   - Blocked if: a task cannot be done as written';
  const tagged = phase => parse(src.replace(prefix, `   - Phase: ${phase}\n   - When: findings\n${prefix}`));
  for (const phase of ['1', '2', '1 or 2']) {
    const doc = tagged(phase), step = doc.actions.find(a => a.id === 'execute').steps.find(s => s.label === 'read-tasks');
    assert.equal(step.phase, phase);
    assert.equal(step.when, 'findings');
    assert.deepEqual(check(doc), []);
    assert.match(serialize(doc), new RegExp(`Phase: ${phase}\n`));
    assert.doesNotMatch(stepLines(step, 0, {noWhen: true}).join('\n'), /- (Phase|When):/);
  }
  assert.ok(check(tagged('3')).some(e => /execute: step `read-tasks` has Phase: 3/.test(e)));
  assert.ok(check(tagged('')).some(e => /execute: step `read-tasks` has Phase:/.test(e)));
});
