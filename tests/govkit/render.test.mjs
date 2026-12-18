// The renderer turns an action into its card and the always-on text into the static text.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {load, STEP_PARTS} from '../../govkit/bin/lib/framework.mjs';
import {follows, parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {nextUnit} from '../../govkit/bin/lib/action-core.mjs';
import {measure, readList} from '../../govkit/bin/lib/text-size.mjs';
import {routeDue} from '../../govkit/bin/lib/action-core.mjs';
import {renderCard, renderStatic, templateOf, splitOf, standardNames, projectPlanning} from '../../govkit/bin/lib/render.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const doc = load(kit);

test('every action renders and starts with the inputs slot', () => {
  assert.equal(doc.actions.length, 6);
  for (const a of doc.actions) for (const o of [{}, {whole: true}]) assert.ok(renderCard(doc, a.id, kit, o).startsWith('<!-- slot: inputs -->\n\n'), a.id);
});

// "Profile" means one of the six profiles (a model and an effort); the line on a card names the role the action runs as.
test('a card\'s line names its role ("role: planner"), in both forms, and never calls it a profile', () => {
  for (const o of [{}, {whole: true}]) {
    assert.ok(renderCard(doc, 'planning', kit, o).includes('\nRuns in: same · role: planner\n'), 'planning');
    assert.ok(renderCard(doc, 'worker', kit, o).includes('\nRuns in: either · role: worker\n'), 'worker');
    for (const a of doc.actions) assert.ok(!/^Runs in: .*profile:/m.test(renderCard(doc, a.id, kit, o)), a.id);
  }
});

test('the planning card holds its steps, the record lines, the rule lines, default routes, and no template, no rule text, not the always rule', () => {
  const card = renderCard(doc, 'planning', kit), planning = doc.actions.find(a => a.id === 'planning');
  assert.equal(planning.steps.length, 15);
  for (const s of planning.steps) assert.ok(card.includes('`' + s.label + '`'), s.label);
  assert.ok(card.includes('- `items` › item — `shape-items`') && card.includes('Each draft is printed with its fields and sections under Drafts below'));
  assert.ok(!card.includes('## Template') && !card.includes('### Tests') && !card.includes('Two rounds, then the owner'));
  assert.ok(card.includes('- `findings` · A finding is one ledger line, settled once by whoever may settle it. · `govkit rule findings`'));
  assert.ok(card.includes('- **blocked** → planning') && card.includes('See: `blocked-route`'));
  assert.ok(card.includes('- **findings** → planning') && card.includes('See: `findings-route`'));
  assert.ok(!card.includes('Only the owner decides'));
  assert.ok(card.endsWith('\n') && !card.endsWith('\n\n') && !/\n\n\n/.test(card));
});

test('the records lines say where each draft is; a notice stands in for the card', () => {
  const card = renderCard(doc, 'execute', kit, {where: {'plan-ledger › evidence': '/w/plan-ledger.evidence.md'}});
  assert.ok(card.includes('- `plan-ledger` › evidence — `hand-tasks`, `assess-returns` · draft: /w/plan-ledger.evidence.md\n'));
  assert.equal(renderCard(doc, 'execute', kit, {notice: 'held'}), '<!-- slot: inputs -->\n\nheld\n');
});

// The helpers of the tests below: the labels of the steps a card prints, those of them that stop for the owner, and the names of its routes.
const stepLabels = card => [...card.matchAll(/^\d+\. \w+ `([^`]+)`/gm)].map(m => m[1]);
const stopLabels = card => card.slice(card.indexOf('# Procedure'), card.indexOf('# Records')).split(/\n(?=\d+\. )/).filter(b => /^ +- Stop: /m.test(b)).map(b => /^\d+\. \w+ `([^`]+)`/.exec(b)[1]);
const routeNames = card => [...card.matchAll(/^- \*\*([^*]+)\*\*/gm)].map(m => m[1]);
// Additive-reveal planning views: Intent View before Gate 0, Expanded View after Gate 0 (same-session delta and fresh-session combined).
test('Intent View renders only Intent and shared research steps before Gate 0', () => {
  const card = renderCard(doc, 'planning', kit, {view: 'intent'});
  assert.deepEqual(stepLabels(card), ['read-context', 'understand', 'plan-research', 'conduct-research', 'scope', 'shape-items', 'shape-requirements', 'order', 'write-intent', 'rate-starting', 'approve-intent']);
  assert.deepEqual(stopLabels(card), ['approve-intent']);
  assert.deepEqual(routeNames(card), ['intent approved', 'intent approved and planning', 'withdrawn', 'blocked', 'findings']);
  assert.match(card, /Intent View/);
  assert.match(card, /govkit advance <name>/);
  assert.doesNotMatch(card, /^ +- (Phase|When):/m);
});

test('Expanded View same-session delta prints only newly unlocked Plan steps with Intent locked by default', () => {
  const delta = renderCard(doc, 'planning', kit, {view: 'expanded', delta: true});
  assert.deepEqual(stepLabels(delta), ['develop-plan', 'advance-plan', 'approve-plan']);
  assert.deepEqual(stopLabels(delta), ['approve-plan']);
  assert.match(delta, /Expanded View.*delta/i);
  assert.match(delta, /# Intent is locked by default/);
  assert.ok(routeNames(delta).includes('plan written') && routeNames(delta).includes('plan approved') && !routeNames(delta).includes('intent approved'));
  const withFindings = renderCard(doc, 'planning', kit, {planning: {view: 'expanded', delta: true, hasOpenFindings: true}});
  assert.deepEqual(stepLabels(withFindings), ['settle-findings', 'develop-plan', 'advance-plan', 'approve-plan']);
  assert.ok(routeNames(withFindings).includes('corrected') && routeNames(withFindings).includes('delivery corrected'));
});

test('Expanded View fresh-session combined view includes Intent reference and unlocked Plan steps', () => {
  const combined = renderCard(doc, 'planning', kit, {view: 'expanded'});
  assert.deepEqual(stepLabels(combined), ['read-context', 'understand', 'plan-research', 'conduct-research', 'scope', 'shape-items', 'shape-requirements', 'order', 'write-intent', 'rate-starting', 'approve-intent', 'develop-plan', 'advance-plan', 'approve-plan']);
  assert.match(combined, /Expanded View/);
  assert.match(combined, /# Intent is locked by default/);
  assert.ok(routeNames(combined).includes('plan written') && !routeNames(combined).includes('intent approved'));
});

test('render CLI supports --view intent|expanded and --delta', () => {
  const cli = (...args) => spawnSync(process.execPath, [join(kit, 'bin', 'render.mjs'), ...args], {encoding: 'utf8'});
  const intent = cli('planning', '--view', 'intent');
  assert.equal(intent.status, 0, intent.stderr);
  assert.deepEqual(stepLabels(intent.stdout), ['read-context', 'understand', 'plan-research', 'conduct-research', 'scope', 'shape-items', 'shape-requirements', 'order', 'write-intent', 'rate-starting', 'approve-intent']);
  const delta = cli('planning', '--view', 'expanded', '--delta');
  assert.equal(delta.status, 0, delta.stderr);
  assert.deepEqual(stepLabels(delta.stdout), ['develop-plan', 'advance-plan', 'approve-plan']);
  const combined = cli('planning', '--view', 'expanded');
  assert.equal(combined.status, 0, combined.stderr);
  assert.ok(stepLabels(combined.stdout).includes('approve-intent') && stepLabels(combined.stdout).includes('develop-plan'));
  assert.equal(cli('planning', '--view', 'intent', '--delta').status, 2);
});

test('every rule that a card, its notes or its templates name is among the rules the card lists, so the agent can find its command', () => {
  const ids = doc.rules.filter(r => r.fields.Applies.trim() !== 'always').map(r => r.id);
  for (const a of doc.actions.filter(x => x.id !== 'worker')) for (const stage of a.id === 'planning' ? ['intent', 'open'] : [undefined]) {
    const card = renderCard(doc, a.id, kit, {stage}), listed = ids.filter(id => card.includes(`\`govkit rule ${id}\``));
    const templates = (stage && splitOf(a) ? a.records.filter(r => card.includes(`- \`${r.id}\` › ${r.entry} `)) : a.records).map(r => templateOf(kit, r.id, r.entry)).join('\n');
    const text = card.slice(0, card.indexOf('# Rules') < 0 ? undefined : card.indexOf('# Rules')) + templates;
    for (const id of ids) if (new RegExp(`\\b${id} rule\\b|\\brule \`${id}\``).test(text)) assert.ok(listed.includes(id), `${a.id} ${stage ?? ''} names the ${id} rule but does not list it`);
  }
});

test('the worker card names its entries and has no default routes; whole, it shows the evidence template', () => {
  const card = renderCard(doc, 'worker', kit);
  assert.ok(card.includes('- `plan-ledger` › evidence') && !card.includes('## Proof observed'));
  assert.ok(!card.includes('See: `blocked-route`') && !card.includes('See: `findings-route`'));
  const whole = renderCard(doc, 'worker', kit, {whole: true});
  assert.ok(whole.includes('## Proof observed') && !whole.includes('See: `blocked-route`') && !whole.includes('See: `findings-route`'));
});

test('whole: every template and every rule in full, a left-out rule by its summary and its command only', () => {
  const rule = doc.rules.find(r => r.id === 'research'), card = renderCard(doc, 'planning', kit, {whole: true}), held = renderCard(doc, 'planning', kit, {whole: true, given: ['research']});
  assert.ok(card.includes('## Template: `items` › item') && card.includes('### Tests') && card.includes('Two rounds, then the owner'));
  // The rule's body line, taken from its file so that no prose heading is pinned here.
  const bodyLine = readFileSync(join(kit, 'rules', 'research.md'), 'utf8').split('\n').filter(l => l.trim() && !/^(#|Applies:|Summary:)/.test(l)).at(-1);
  assert.ok(card.includes(bodyLine));
  assert.ok(!held.includes(bodyLine));
  assert.ok(held.includes(`## Not included here\n\n- **${rule.title}** (\`research\`): ${rule.fields.Summary} \`govkit rule research\` prints it.`));
  assert.ok(!held.includes('already holds'));
  assert.throws(() => renderCard(doc, 'planning', kit, {whole: true, given: ['nope']}), /nope/);
});

test('standards are one line each in the card and whole in the whole form; an unknown one throws', () => {
  const names = ['code-design', 'documentation', 'test-operations', 'testing'];
  const card = renderCard(doc, 'plan-review', kit, {standards: names});
  const whole = renderCard(doc, 'plan-review', kit, {whole: true, standards: names});
  for (const name of names) {
    const text = readFileSync(join(kit, 'standards', `${name}.md`), 'utf8').trim();
    assert.ok(card.includes(`- \`${name}\` · `));
    assert.ok(card.includes(`\`govkit standard ${name}\``));
    assert.ok(!card.includes(text));
    assert.ok(whole.includes(text));
  }
  assert.throws(() => renderCard(doc, 'planning', kit, {standards: ['nope']}), /nope/);
  assert.throws(() => renderCard(doc, 'nope', kit), /nope/);
  assert.deepEqual(standardNames(kit), ['code-design', 'documentation', 'live-check', 'refactoring', 'test-operations', 'testing']);
});

test('the static text holds the always rule and the blocked-route topic', () => {
  const text = renderStatic(doc);
  for (const part of [...doc.topics, ...doc.rules.filter(r => r.fields.Applies.trim() === 'always')]) {
    assert.ok(text.includes(part.fields.Statement.trim()), part.title);
  }
  const agents = readFileSync(join(kit, '..', 'AGENTS.md'), 'utf8');
  const begin = '<!-- BEGIN GOVKIT STATIC RULES (from `node govkit/bin/render.mjs --static`; do not edit here) -->\n';
  const end = '<!-- END GOVKIT STATIC RULES -->';
  assert.ok(agents.includes(begin) && agents.includes(end));
  assert.equal(agents.slice(agents.indexOf(begin) + begin.length, agents.indexOf(end)), text);
});

test('templateOf throws for an entry that does not exist', () => {
  assert.throws(() => templateOf(kit, 'plan', 'nope'), /template for plan › nope not found in records\/plan\.md/);
  assert.ok(templateOf(kit, 'plan-ledger', 'evidence').includes('## Proof observed'));
});

test('a printed step has no When line when the view or conditions are known, and has it when none are', () => {
  const lines = card => card.split('\n').filter(l => /^   - When:/.test(l));
  assert.deepEqual(lines(renderCard(doc, 'planning', kit, {view: 'expanded', planning: {view: 'expanded', hasOpenFindings: true}})), [], 'no When line under an additive-reveal view');
  assert.ok(lines(renderCard(doc, 'planning', kit)).length > 0, 'with no view or conditions known the When line prints');
});

test('every field line the card source gives a step of the planning card is one the parser knows', () => {
  const src = readFileSync(join(kit, 'cards', 'planning.md'), 'utf8'), proc = src.slice(src.indexOf('**Procedure:**'), src.indexOf('**Records:**')), known = STEP_PARTS.map(p => p[1]);
  const labels = [...proc.matchAll(/^ {3}- ([A-Za-z ]+?):/gm)].map(m => m[1]);
  assert.ok(labels.length > 0);
  for (const l of labels) assert.ok(known.includes(l), `unknown step field "${l}"`);
  const step = doc.actions.find(a => a.id === 'planning').steps.find(s => s.label === 'approve-intent');
  assert.ok(step.ask.includes('\n') && step.ask.split('\n').length >= 2, 'the follow-up text is part of the Ask field');
});

// The execute card with a condition on its hand-tasks step, and its two routes decided by the step assess-returns (here the one with a condition).
test('a card step with a When condition is printed only when it holds, one line says which were left out, and a route decided only by steps not due is not printed', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kit-'));
  try {
    for (const d of ['cards', 'rules', 'records', 'preamble', 'config', 'standards']) cpSync(join(kit, d), join(dir, d), {recursive: true});
    const p = join(dir, 'cards', 'execute.md');
    writeFileSync(p, readFileSync(p, 'utf8').replace('   - Invokes: worker', '   - When: beyond\n   - Invokes: worker').replace('3. judge `assess-returns`', '3. judge `assess-returns`').replace('   - Ref: rules `findings`, `follow-ups`\n   - Produces: `plan-ledger` › evidence\n\n**Records', '   - When: open\n   - Ref: rules `findings`, `follow-ups`\n   - Produces: `plan-ledger` › evidence\n\n**Records'));
    const d = load(dir), labels = card => [...card.matchAll(/^\d+\. \w+ `([^`]+)`/gm)].map(m => m[1]), routes = card => [...card.matchAll(/^- \*\*([^*]+)\*\*/gm)].map(m => m[1]);
    const simple = follows({risk: 'low', openness: 'low', reach: 'low'}), open = follows({risk: 'low', openness: 'high', reach: 'middle'}), beyond = follows({risk: 'high', openness: 'low', reach: 'low'});
    const card = renderCard(d, 'execute', dir, {follows: simple});
    assert.deepEqual(labels(card), ['read-tasks']);
    assert.ok(card.includes("Not due for this work, left out: step 2 (When: beyond), step 3 (When: open); the plan's ratings put it on the simple path."), card);
    assert.deepEqual(routes(card), ['blocked', 'findings'], 'the routes decided only by a step that is not due are not printed');
    const execute = d.actions.find(x => x.id === 'execute'), named = n => execute.routes.find(r => r.name === n);
    assert.equal(routeDue(execute, named('delivered'), simple), false, 'a route decided only by a step that is not due is not offered');
    assert.equal(routeDue(execute, named('delivered'), open), true);
    assert.equal(routeDue(execute, named('findings'), simple), true, 'findings and blocked are always offered');
    assert.equal(routeDue(execute, named('delivered'), null), true, 'a plan with no ratings offers every route');
    assert.deepEqual(labels(renderCard(d, 'execute', dir, {follows: beyond})), ['read-tasks', 'hand-tasks']);
    assert.deepEqual(labels(renderCard(d, 'execute', dir, {follows: open})), ['read-tasks', 'hand-tasks', 'assess-returns']);
    assert.deepEqual(routes(renderCard(d, 'execute', dir, {follows: open})), ['delivered', 'findings', 'blocked']);
    for (const o of [{}, {follows: follows({level: 'review'})}]) { const plain = renderCard(d, 'execute', dir, o); assert.deepEqual(labels(plain), ['read-tasks', 'hand-tasks', 'assess-returns']); assert.ok(!plain.includes('Not due')); }
    assert.ok(!renderCard(load(kit), 'execute', kit, {follows: simple}).includes('Not due'), 'a card with no condition is printed as today');
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

// Compared by form: a step opener by its label, a field line by its field name, any other line by its text with the indent removed.
test('the full card prints every Procedure line except phase metadata', () => {
  for (const a of doc.actions) {
    const src = readFileSync(join(kit, 'cards', a.id + '.md'), 'utf8'), from = src.indexOf('**Procedure:**'), rest = src.slice(from + 14), end = rest.search(/^\*\*[A-Za-z ]+:\*\*\s*$/m);
    const printed = renderCard(doc, a.id, kit, {whole: true}), printedLines = printed.split('\n').map(l => l.trim());
    assert.ok(from >= 0, a.id);
    for (const line of (end < 0 ? rest : rest.slice(0, end)).split('\n').filter(l => l.trim())) {
      const opener = line.match(/^\d+\. \w+ `([^`]+)`/), field = line.match(/^ {3}- ([A-Za-z ]+?):/);
      if (opener) assert.ok(printed.includes('`' + opener[1] + '`'), `${a.id}: step ${opener[1]} is not printed`);
      else if (field?.[1] === 'Phase') assert.ok(!printedLines.some(l => l.startsWith('- Phase:')), a.id);
      else if (field) assert.ok(printedLines.some(l => l.startsWith('- ' + field[1] + ':')), `${a.id}: field ${field[1]} is not printed`);
      else assert.ok(printed.includes(line.trim()), `${a.id}: line not printed: ${line.trim()}`);
    }
  }
});


// Exercise the additive-reveal projector directly on the loaded planning card.
const project = state => projectPlanning(doc, state);
const labelsOf = a => a.steps.map(s => s.label);
const decidersOf = (a, name) => a.routes.find(r => r.name === name)?.decided.map(d => d.label);

test('Intent View projection keeps intent and shared research steps and excludes plan records', () => {
  const a = project({view: 'intent'});
  assert.deepEqual(labelsOf(a), ['read-context', 'understand', 'plan-research', 'conduct-research', 'scope', 'shape-items', 'shape-requirements', 'order', 'write-intent', 'rate-starting', 'approve-intent']);
  assert.deepEqual(a.routes.map(r => r.name), ['intent approved', 'intent approved and planning', 'withdrawn']);
  assert.deepEqual(decidersOf(a, 'withdrawn'), ['approve-intent']);
  assert.ok(!a.records.some(r => r.id === 'plan'));
  assert.deepEqual(a.records.find(r => r.id === 'items').steps, ['shape-items', 'shape-requirements', 'write-intent']);
});

test('Expanded View projection supports delta, combined, findings settlement, and item-revision records', () => {
  const delta = project({view: 'expanded', delta: true});
  assert.deepEqual(labelsOf(delta), ['develop-plan', 'advance-plan', 'approve-plan']);
  assert.deepEqual(decidersOf(delta, 'withdrawn'), ['approve-plan']);
  assert.deepEqual(decidersOf(delta, 'plan written'), ['advance-plan', 'approve-plan']);
  assert.deepEqual(delta.records.filter(r => r.id === 'plan').map(r => [r.entry, r.steps]), [['meaning', ['develop-plan']], ['tasks', ['develop-plan']]]);
  assert.deepEqual(delta.records.filter(r => ['items', 'governance-ledger'].includes(r.id)).map(r => [r.id, r.entry, r.steps]), [['items', 'item', []], ['governance-ledger', 'approval', []]]);

  const open = project({view: 'expanded', delta: true, hasOpenFindings: true, correctionDue: true});
  const settled = project({view: 'expanded', delta: true, hasOpenFindings: false, correctionDue: true});
  assert.ok(labelsOf(open).includes('settle-findings'));
  assert.deepEqual(decidersOf(open, 'corrected'), ['settle-findings']);
  assert.ok(!labelsOf(settled).includes('settle-findings'));
  for (const name of ['corrected', 'delivery corrected']) {
    assert.deepEqual(decidersOf(settled, name), []);
    assert.equal(decidersOf(project({view: 'expanded', delta: true, correctionDue: false}), name), undefined);
  }
});

// ---- atomic execution guidance: the card and the command's own grouping say the same thing (plan atomic-task-slicing)
test('atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone', () => {
  const card = renderCard(doc, 'execute', kit, {standards: ['testing']});
  assert.ok(stepLabels(card).includes('hand-tasks') && card.includes('- Invokes: `worker`') && card.includes('`Where: here`'),
    'the execution card renders the hand-tasks step with worker invocation and Where: here');
  assert.ok(!card.includes('Use the fewest workers.'), 'the old grouping advice is gone');
  // The instruction matches what the command really groups: one eligible mechanical task on its own.
  const plan = parsePlan(`# Plan: p1\n\nItems: alpha\n\n## Tasks\n\n### 1. Small job\n\nRealizes: Notes can be searched\nWrite: \`README.md\`\nRead: \`README.md\`\nMechanical: eligible\n- 1.1 \`README.md\`: it changes\nProof: \`test -f README.md\` prints ok\nWhere: a worker\nProfile: executor: one mechanical edit\n\n### 2. Another small job\n\nRealizes: Notes can be searched\nWrite: \`README.md\`\nRead: \`README.md\`\nMechanical: eligible\n- 2.1 \`README.md\`: it changes\nProof: \`test -f README.md\` prints ok\nWhere: a worker\nProfile: executor: one mechanical edit\n`);
  assert.deepEqual({kind: nextUnit(plan.tasks).kind, n: nextUnit(plan.tasks).task.n}, {kind: 'worker', n: 1}, 'the selection the card points to names one task');
  // The sizes are the real bytes, against the list the project keeps.
  const sizes = measure(kit), limits = readList(kit);
  assert.equal(sizes.get('card execute whole'), limits.get('card execute whole'), 'the rendered execute card is exactly its listed size');
  assert.equal(sizes.get('file cards/execute.md'), limits.get('file cards/execute.md'), 'the execute card source is exactly its listed size');
});


test('task worker card retains only task return and worker rules; other units stay whole', () => {
  const full = renderCard(doc, 'worker', kit, {whole: true, only: [], given: ['research']});
  const task = renderCard(doc, 'worker', kit, {whole: true, only: [], given: ['research'], unit: 'tasks'});
  assert.match(task, /drafts `plan-ledger`: › evidence/);
  assert.doesNotMatch(task, /drafts `research`|› plan-review|› delivery-review|Rule `research`|\*\*Research\*\*/);
  assert.match(task, /Rule `findings`/);
  for (const unit of ['research', 'plan-review', 'delivery-review']) assert.equal(renderCard(doc, 'worker', kit, {whole: true, only: [], given: ['research'], unit}), full);
});
