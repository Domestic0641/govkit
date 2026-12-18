// The loader builds one framework document from the kit's files, and the schema checks run on it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {assemble, inspectFramework, load, check, parse, serialize, stepLines} from '../../govkit/bin/lib/framework.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {effectiveReadBudget} from '../../govkit/bin/lib/gates-core.mjs';
import {readGatesConfigFromText} from '../../govkit/bin/lib/gates-config.mjs';
import {renderStatic} from '../../govkit/bin/lib/render.mjs';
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
  assert.equal(planning.steps.length, 15);
  // Expanded View steps follow Intent View: findings settlement (when findings), plan development, gate advance, and conditional Gate 4 approval.
  assert.deepEqual(planning.steps.slice(-4).map(s => [s.label, s.when]), [['settle-findings', 'findings'], ['develop-plan', ''], ['advance-plan', ''], ['approve-plan', '']]);
  assert.deepEqual(planning.steps.find(s => s.label === 'develop-plan').produces, [{id: 'plan', entry: 'meaning'}, {id: 'plan', entry: 'tasks'}]);
  assert.equal(planning.routes.find(r => r.name === 'done in place').kind, 'end');
  assert.equal(planning.routes.find(r => r.name === 'withdrawn').kind, 'end');
  assert.equal(planning.routes.find(r => r.name === 'intent approved').kind, 'end');
  assert.ok(doc.rules.find(r => r.id === 'findings').fields.Statement.includes('Two rounds, then the owner'));
  assert.equal(doc.rules.find(r => r.id === 'always').fields.Applies, 'always');
  assert.deepEqual(doc.information.find(r => r.id === 'plan-ledger').entries.map(e => e.name), ['approval', 'plan-review', 'evidence', 'delivery-review', 'owner-answer', 'completion']);
  assert.deepEqual(check(doc), []);
});

test('review and completion cards align with mechanical gates without retired simple-path steps', () => {
  const doc = load(kit);
  const completion = doc.actions.find(a => a.id === 'completion');
  assert.deepEqual(completion.steps.map(s => [s.label, s.when]), [
    ['read-evidence', ''], ['accept', ''], ['record-answer', ''], ['apply-delivered', ''],
  ]);
  assert.ok(!completion.routes.find(r => r.name === 'accepted').decided.some(d => d.label === 'merge-on-yes'));
  const delivery = doc.actions.find(a => a.id === 'delivery-review');
  assert.equal(delivery.steps.find(s => s.label === 'stays-within-plan').when, '');
  assert.equal(delivery.steps.find(s => s.label === 'criteria-shown').when, '');
  const planReview = doc.actions.find(a => a.id === 'plan-review');
  assert.equal(planReview.steps.find(s => s.label === 'level-right').type, 'review');
  assert.ok(planReview.records[0].steps.includes('level-right'));
  const staticBlock = renderStatic(doc);
  assert.ok(!staticBlock.includes('**Done in place:**'));
  assert.ok(!staticBlock.includes('**Beyond simple with a choice:**'));
  assert.ok(!staticBlock.includes('**Beyond simple without a choice:**'));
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

test('framework assemble and CLI inspect render # Gates with policy source and support slices', () => {
  const full = assemble(kit);
  assert.match(full, /^# Gates$/m);
  assert.match(full, /\*\*Policy source:\*\*\ngoverning-kit/);
  assert.match(full, /## gate-0 · Gate 0:/);
  assert.match(full, /## gate-7 · Gate 7:/);
  assert.match(full, /Required sections:/);
  assert.match(full, /Required records:/);
  assert.deepEqual(check(load(kit)), []);
  for (const [slice, heading] of [['gates', '# Gates'], ['cards', '# Actions'], ['rules', '# Rules'], ['records', '# Information'], ['profiles', '# Profiles']]) {
    assert.match(inspectFramework(kit, {slice}), new RegExp(`^${heading}$`, 'm'));
  }
  const cliOut = execFileSync(process.execPath, [join(kit, 'bin/govkit.mjs'), 'framework', 'gates'], {encoding: 'utf8'});
  assert.match(cliOut, /^# Gates$/m);
  assert.match(cliOut, /Gate 7:/);
});


test('gate overview uses the configured planning read budget', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gate-project-'));
  try {
    execFileSync('git', ['init', '-q', '-b', 'main', dir]);
    writeFileSync(join(dir, 'govkit.yaml'), 'planning:\n  read_budget_lines: 73\n');
    execFileSync('git', ['-C', dir, 'add', 'govkit.yaml']);
    execFileSync('git', ['-C', dir, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-qm', 'config']);
    const output = execFileSync(process.execPath, [join(kit, 'bin/govkit.mjs'), 'framework', 'gates'], {cwd: dir, encoding: 'utf8'});
    assert.match(output, /Gate 0[^\n]*→[^\n]*Gate 1/);
    assert.match(output, /criteria/i);
    assert.match(output, /consequences/i);
    assert.match(output, /73 lines/);
    assert.doesNotMatch(output, /inline: <=\? files/);
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

test('planning read budget overrides use the effective policy budget and reject legacy read_limit', () => {
  const config = readGatesConfigFromText(readFileSync(join(kit, 'config/gates.yaml'), 'utf8')).config;
  const budget = text => effectiveReadBudget(config, parseConfig(text)).maxLines;
  assert.equal(budget('planning:\n  read_budget_lines: 73\n'), 73);
  assert.throws(() => budget('planning:\n  read_limit: 19\n'), /read_limit/);
  assert.throws(() => budget('planning:\n  read_limit: 19\n  read_budget_lines: 73\n'), /read_limit/);
  assert.equal(budget('planning:\n  read_budget_lines: 0\n'), 0);
  assert.throws(() => parseConfig('planning:\n  read_budget_lines: -1\n'));
  assert.equal(effectiveReadBudget(config, {planning: {read_budget_lines: 31}}).maxLines, 31);
  assert.equal(effectiveReadBudget(config, {research: {inlineReadBudget: {maxLines: 29}}}).maxLines, 29);
});

test('Gate 5 and Gate 6 summaries reflect live evaluator thresholds and diff-isolation criteria', () => {
  const gatesOut = inspectFramework(kit, {slice: 'gates'});
  assert.match(gatesOut, /<3 pending tasks/);
  assert.match(gatesOut, /verify = command/);
  assert.match(gatesOut, /risk != high/);
  assert.match(gatesOut, /Where: here: <boundary>/);
  assert.doesNotMatch(gatesOut, /at most 1 tasks/);
  assert.doesNotMatch(gatesOut, /in-context <=1 task/);
  assert.match(gatesOut, /in-context <=50 lines \/ <=2 files \/ <=3 hunks/);
  assert.match(gatesOut, /worker <=150 lines \/ <=5 files \/ <=12 hunks/);
  assert.match(gatesOut, /non-low warm anchor isolated: yes/);
});
