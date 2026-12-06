// `govkit hand`, `govkit hand wait`, `govkit status`, the workspaces of open and withdrawn, and the independent review at the route; on scratch
// repositories with a fake `paseo` in the OS temp folder. The real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, chmodSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {Refusal, start} from '../../govkit/bin/lib/action.mjs';
import {changedFilesLines} from '../../govkit/bin/lib/inputs.mjs';
import {hand, handWait, status, sizeOf, splitPacket} from '../../govkit/bin/lib/hand.mjs';
import {findingsOf, readLedger, settle} from '../../govkit/bin/lib/finding.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {renderCard} from '../../govkit/bin/lib/render.mjs';
import {newEntry, SEP} from '../../govkit/bin/lib/records.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {git, inRepo as inScratch, ctx as baseCtx, intentDir, researchDraft, fill as fillFile, seed, approveIntent, checked, PLAN, kitRoot, openChange, route, NO_HOST_CONFIG} from './fixtures.mjs';
import {draftsIn, openAndPlan} from './flow.mjs';
import {modelsSet} from '../../govkit/bin/lib/models.mjs';

const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });

// ---- the fake paseo: records its argv in calls.jsonl; answers from answers.json by the longest matching prefix ({out, err, code});
// an answer to `run` with `result` writes that text as result.md beside the packet the prompt names, as a worker would.
const FAKE = `#!/usr/bin/env node
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'answers.json'), 'utf8'));
for (let n = argv.length; n > 0; n--) {
  const a = answers[argv.slice(0, n).join(' ')];
  if (!a) continue;
  if (a.result !== undefined) { const m = /Read the file (\\S+) in full/.exec(argv.at(-1)); fs.writeFileSync(path.join(path.dirname(m[1]), 'result.md'), a.result); }
  if (a.out !== undefined) process.stdout.write(typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
  if (a.err) process.stderr.write(a.err);
  process.exit(a.code ?? 0);
}
process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2);
`;
const MODELS = ['claude-bridge/claude-sonnet-5-5', 'claude-bridge/claude-opus-5-5', 'claude-bridge/claude-fable-5-2'];
const BASE = {'project ls': {out: []}, 'project create': {out: {projectId: 'p1'}}, 'workspace ls': {out: []}, 'workspace create': {out: {id: 'w1'}},
  'provider models pi': {out: MODELS}, run: {out: {id: 'a1'}}, inspect: {out: {Status: 'idle', LastUsage: {CostUsd: 0.25}}}, logs: {out: 'the last words\n'}};
function fake(over = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'kit-fake-paseo-')); made.push(dir);
  const cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE); chmodSync(cli, 0o755);
  const set = o => writeFileSync(join(dir, 'answers.json'), JSON.stringify({...BASE, ...o}));
  set(over);
  const calls = () => existsSync(join(dir, 'calls.jsonl')) ? readFileSync(join(dir, 'calls.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  return {l: {kind: 'paseo', cli}, set, calls};
}

// ---- scratch repositories and the steps to a started action
const inRepo = fn => inScratch(fn, 'govkit-hand-test-');
const ctx = (repo, extra = {}) => ({...baseCtx(repo), pollMs: 5, ...extra});
const refused = (code, fn, re) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && (!re || re.test(e.message)), `expected ${code}`);
// Fills each entry of a ledger text: empty header lines (not authority), and each section.
function fillText(text, extra = {}) {
  const defaults = {approved: 'meaning', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'same context · model unknown', concerns: 'none'};
  return text.replace(/\n+$/, '').split(SEP).map(piece => {
    const out = []; let header = true;
    for (const line of piece.split('\n')) {
      if (header) {
        if (line === '') header = false;
        const m = /^([a-z-]+):(.*)$/.exec(line), open = m && (m[2] === '' || /<[^<>]+>/.test(m[2]) || extra[m[1]] !== undefined);
        out.push(open && m[1] !== 'authority' ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
      } else if (/^## /.test(line)) { out.push(line, 'Filled in.'); }
    }
    return out.join('\n');
  }).join(SEP) + '\n';
}
const fill = (file, extra) => writeFileSync(file, fillText(readFileSync(file, 'utf8'), extra));
// The plan for alpha, with two tasks and marks to find in the packets.
const HPLAN = (review = 'check') => `${PLAN('p1')
  .replace(/^Review: .*/m, `Review: ${review}`)
  .replace('cheapest at unit level · task 1', 'cheapest at unit level · task 1 TESTS-MARK')
  .replace('the find command is described', 'TASK-ONE-MARK')}
### 2. Do more

Realizes: Decisions
Read: \`README.md\`
- 2.1 \`README.md\`: TASK-TWO-MARK
Proof: passes
Where: here
`;
// The project seeded, alpha and beta wanted (by plan p0), and planning started for p1 at the intent stage. Returns its drafts folder.
function begin(repo) {
  seed(repo);
  approveIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  start(ctx(repo), {action: 'planning', name: 'p1'});
  return intentDir(repo, 'p1');
}
const question = (n, mark) => fillText(newEntry(kitRoot, 'research', 'question', {plan: 'p1', action: 'planning', route: 'pending', date: 'd', session: 's1', base: 'b'}), {summary: mark});
// Opened for alpha, the plan written and routed: plan-review is next. Returns the worktree.
function planned(repo, review = undefined, begun = false, text = HPLAN(review)) {
  if (!begun) begin(repo);
  return openAndPlan(repo, {plan: text});
}
const P = {name: 'p1'};
const drafts = wt => draftsIn(wt);
const passReview = wt => {
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(join(drafts(wt), 'plan-ledger.plan-review.md'));
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
};
const delivered = wt => {
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'alpha.txt'), 'DELIVERED-FILE\n');
  fill(join(drafts(wt), 'plan-ledger.evidence.md'), {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1'});
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
};
const packetOf = (repo, id) => readFileSync(join(repo, '.govkit', 'hand', id, 'packet.md'), 'utf8');
const handJson = (repo, id) => JSON.parse(readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'));
// The result a worker would write: the skeleton of the packet, filled.
const skeleton = packet => /## Result to fill\n\n(?:[^\n]+\n\n)+(`{4,})markdown\n([\s\S]*?)\n\1\n/.exec(packet)[2] + '\n';
const writeResult = (repo, id, extra) => writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), fillText(skeleton(packetOf(repo, id)), extra));
const templates = packet => [...packet.matchAll(/^## Template: `([^`]+)` › (.+)$/gm)].map(m => `${m[1]} › ${m[2]}`);

test('render: only keeps the templates listed; without it the worker card shows all four', () => {
  const doc = load(kitRoot);
  assert.equal(templates(renderCard(doc, 'worker', kitRoot, {whole: true})).length, 4);
  assert.deepEqual(templates(renderCard(doc, 'worker', kitRoot, {whole: true, only: [{id: 'plan-ledger', entry: 'evidence'}]})), ['plan-ledger › evidence']);
  assert.deepEqual(templates(renderCard(doc, 'worker', kitRoot, {whole: true, only: []})), [], 'a packet prints its template once, as the skeleton');
});

test('B packet research: the questions picked, only the report template, the skeleton; the worker started in the workspace', () => inRepo(repo => {
  const dir = begin(repo), {l, calls} = fake();
  writeFileSync(join(dir, 'research.question.md'), question(1, 'QUESTION-ONE') .replace(/\n$/, '') + SEP + question(2, 'QUESTION-TWO'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research', questions: '2'});
  assert.match(r.id, /^research-\d{14}$/);
  const p = packetOf(repo, r.id);
  assert.deepEqual(templates(p), []);
  assert.ok(p.includes('QUESTION-TWO') && !p.includes('QUESTION-ONE'));
  assert.ok(!p.includes('## Why') && !p.includes('governance-ledger'), 'nothing of the other drafts');
  assert.ok(p.includes('## Rule `research` · Research') && p.includes('## Rule `findings` · Findings') && !p.includes('govkit rule'), 'a worker gets its rules whole: it cannot run a command to read one');
  assert.match(p, /^# Inputs\n\n- Target: plan p1\n- Unit: research 2\n/);
  assert.ok(p.includes(`- Work in: ${repo}\n- Commit nothing.\n- Write your result to: ${join(repo, '.govkit', 'hand', r.id, 'result.md')}`));
  assert.match(skeleton(p), /^entry: \?\nkind: report\nrecord: research\naction: planning\nroute: pending\n/);
  const run = calls().find(c => c[0] === 'run');
  assert.deepEqual(run.slice(run.indexOf('--title'), run.indexOf('--title') + 2), ['--title', 'research · p1']);
  assert.ok(!run.includes('--workspace') && !run.includes('--new-workspace') && run.includes('govkit-unit=research') && run.includes(`govkit-hand=${r.id}`) && run.includes('govkit-plan=p1'));
  assert.ok(run.includes('claude-bridge/claude-sonnet-5-5'));
  assert.match(run.at(-1), /^Read the file .*packet\.md in full and do exactly what it says\. Commit nothing\./);
  assert.ok(!calls().some(c => c[0] === 'workspace'), 'before open, no workspace is made: the session runs in the planning session\'s own');
  assert.match(r.output, /^workspace: the planning session's own$/m);
  const h = handJson(repo, r.id);
  assert.equal(h.state, 'running'); assert.equal(h.ref, 'a1'); assert.equal(h.workspace, null); assert.deepEqual(h.numbers, [2]); assert.equal(h.action, 'planning');
  assert.match(r.output, /Then: govkit hand wait research-\d{14}\n$/);
}));

test('B packet tasks: the tasks asked, the Meaning they realize, Tests and Documentation; evidence entries per task', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l, calls} = fake(), r = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '2'}), p = packetOf(wt, r.id);
  assert.deepEqual(templates(p), []);
  assert.ok(p.includes('TASK-TWO-MARK') && !p.includes('TASK-ONE-MARK') && p.includes('TESTS-MARK'));
  assert.ok(p.includes('### Meaning: Decisions') && p.includes('### Meaning: Executive summary') && !p.includes('### Meaning: How each scenario is shown') && !p.includes('### Meaning: Not included'), 'task 2 realizes Decisions: no scenario rows');
  assert.ok(p.includes('### Tests') && p.includes('### Documentation'));
  assert.match(skeleton(p), /\ntask: 2\n/);
  const one = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'tasks', tasks: '1'}).id);
  assert.ok(one.includes('### Meaning: How each scenario is shown (the rows for the requirements these tasks realize)\n\n| Item |') && one.includes('| alpha | Notes can be searched | A word finds a note |') && !one.includes('### Meaning: Decisions'));
  assert.equal(calls().find(c => c[0] === 'run').at(calls().find(c => c[0] === 'run').indexOf('--title') + 1), 'execution · tasks 2 · p1');
  assert.ok(calls().some(c => c[0] === 'workspace' && c[1] === 'create' && c.includes(wt) && c.includes('p1')));
  const two = hand(ctx(wt, {launcher: fake({inspect: {out: {Status: 'idle'}}}).l}), {...P, unit: 'tasks', tasks: '1,2'});
  assert.equal(skeleton(packetOf(wt, two.id)).split(SEP).length, 2);
}));

test('B packet plan-review and delivery-review: purpose, items, requirements now, plan; evidence, range and stat for delivery', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  const {l, calls} = fake(), r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), p = packetOf(wt, r.id);
  assert.deepEqual(templates(p), []);
  // The packet's unit, in order: the purpose of each capability the items touch, each item's file, the requirements now, the plan.
  const unit = p.slice(p.indexOf('## The unit'));
  const heads = [...unit.matchAll(/^### (.+)$/gm)].map(m => m[1]).filter(h => !/^((Added|Changed|Removed) requirements|Requirement:|Scenario:|R\d)/.test(h));
  assert.deepEqual(heads.slice(0, 5), ['Review level', 'Purpose: notes', 'Item: alpha', 'Requirements now: notes', 'The plan']);
  assert.match(unit, /at the level check\. Do these steps/);
  assert.ok(unit.includes('Check the tasks against the meaning') && !unit.includes('Review the risks') && !unit.includes('Challenge the'), 'a check packet holds the check steps only');
  assert.match(unit, /### Purpose: notes\n\n`{4}markdown\n# notes\n[\s\S]*keeps notes\./);
  assert.match(unit, /### Item: alpha\n\n`{4}markdown\n# It works\n[\s\S]*#### Requirement: Notes can be searched\n[\s\S]*- status: wanted\n/);
  assert.ok(!unit.includes('Notes have tags'), 'beta is not an item of the plan');
  assert.match(unit, /### Requirements now: notes\n\n`{4}markdown\n# notes\n[\s\S]*### Requirement: Notes survive a restart \(R1\)\n/);
  assert.ok(unit.includes('TASK-ONE-MARK') && !unit.includes('### Evidence'));
  assert.ok(calls().find(c => c[0] === 'run').includes('claude-bridge/claude-fable-5-2'));
  assert.equal(handJson(wt, r.id).role, 'plan-reviewer');
  // the hand is taken, then the review passes, then delivery
  writeResult(wt, r.id); handWait(ctx(wt, {launcher: l}), {id: r.id});
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  delivered(wt);
  const sd = start(ctx(wt), {action: 'delivery-review', ...P, full: true}).output;
  assert.match(sd, /## Changed files\n\n- alpha\.txt · no task\n\n/);
  assert.ok(!/plans\/p1/.test(sd.slice(sd.indexOf('## Changed files'), sd.indexOf('## Requirements now'))));
  const d = hand(ctx(wt, {launcher: l}), {...P, unit: 'delivery-review'}), q = packetOf(wt, d.id);
  assert.deepEqual(templates(q), []);
  assert.ok(q.includes('### Item: alpha') && q.includes('### Requirements now: notes'));
  assert.ok(q.includes('### Evidence entry') && q.includes('EVIDENCE-MARK') && q.includes('### Range') && /[0-9a-f]+\.\.[0-9a-f]+/.test(q) && q.includes('alpha.txt'));
  assert.equal(handJson(wt, d.id).role, 'delivery-reviewer');
  assert.ok(q.includes('# Standards'));
  assert.match(q, /### Changed files\n\n- alpha\.txt · no task\n/);
  // The packet carries the mechanical check, the steps of the card, and a skeleton with the check already written in.
  assert.match(q, /### Mechanical check\n\n`{4}text\nTasks: all\.[\s\S]*unplanned file \(1\)/);
  assert.ok(q.includes('### Steps to do') && q.includes('This is the delivery review. Do these steps'));
  assert.match(skeleton(q), /## Proofs run\n- task 1 · `test -f search\.txt` · exit 1[\s\S]*observation: not run by the command[\s\S]*## Mechanical check\n- Size: 1 file changed/);
  // A task whose text names the file, by its base name or its path, is listed with its number.
  const text = readFileSync(join(wt, 'plans', 'p1', 'plan.md'), 'utf8');
  assert.deepEqual(changedFilesLines(wt, 'p1', text.replace('shows the file', 'shows the file for alpha.txt')), ['- alpha.txt · task 1']);
  assert.deepEqual(changedFilesLines(wt, 'p1', text.replace('shows the file', 'see xalpha.txt')), ['- alpha.txt · no task']);
}));

const noHand = repo => !existsSync(join(repo, '.govkit', 'hand')) || readdirSync(join(repo, '.govkit', 'hand')).length === 0;
test('B refusals: not-started, wrong-unit, wrong-checkout, no-launcher, no-questions, no-such-task, dirty-worktree, no-such-model; nothing written', () => inRepo(repo => {
  const {l, calls} = fake();
  refused('not-started', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}));
  const dir = begin(repo);
  for (const k of ['question', 'report', 'note']) researchDraft(repo, k);
  refused('wrong-unit', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'tasks', tasks: '1'}), /planning cannot hand tasks; it can hand research/);
  refused('no-launcher', () => hand(ctx(repo), {name: 'p1', unit: 'research'}));
  refused('no-questions', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), /not filled in/);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  refused('no-questions', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research', questions: '2'}), /no question 2/);
  writeFileSync(join(dir, 'research.question.md'), 'not a ledger\n\n---\n\nentry: ?\nbad line here\n');
  refused('no-questions', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}));
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  refused('no-such-model', () => hand(ctx(repo, {launcher: fake({'provider models pi': {out: ['other']}}).l}), {name: 'p1', unit: 'research'}));
  hand(ctx(repo, {launcher: fake({'provider models pi': {err: 'cannot say', code: 1}}).l}), {name: 'p1', unit: 'research'});   // null: accepted
  rmSync(join(repo, '.govkit', 'hand'), {recursive: true});
  const wt = planned(repo, undefined, true);
  refused('wrong-checkout', () => hand(ctx(repo, {launcher: l}), {...P, unit: 'plan-review'}));
  start(ctx(wt), {action: 'plan-review', ...P});
  writeFileSync(join(wt, 'README.md'), 'changed\n');
  refused('dirty-worktree', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), /README\.md/);
  git(wt, 'checkout', 'README.md');
  passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  refused('no-such-task', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks'}), /give --tasks/);
  refused('no-such-task', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '3'}), /no task 3/);
  assert.ok(noHand(wt) && noHand(repo));
  assert.ok(!calls().some(c => c[0] === 'run'));
}));

test('model: --model runs one hand-over on that model, a change\'s choice reaches its hand-overs, a refused model names its level and writes nothing', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt); start(ctx(wt), {action: 'execute', ...P});
  const used = f => { const run = f.calls().find(c => c[0] === 'run'); return [run[run.indexOf('--model') + 1], run[run.indexOf('--thinking') + 1]]; };
  const handOnce = (extra, over) => { const f = fake(over); const r = hand(ctx(wt, {launcher: f.l}), {...P, unit: 'tasks', tasks: '1', ...extra}); return {f, r}; };
  const one = handOnce({model: 'claude-bridge/claude-opus-5-5', thinking: 'high'});
  assert.deepEqual(used(one.f), ['claude-bridge/claude-opus-5-5', 'high']);
  assert.equal(handJson(wt, one.r.id).modelLevel, 'hand-over'); assert.equal(handJson(wt, one.r.id).thinkingLevel, 'hand-over');
  const next = handOnce({});
  assert.deepEqual(used(next.f), ['claude-bridge/claude-sonnet-5-5', 'medium'], 'the next hand-over is back on the role\'s choice');
  assert.equal(handJson(wt, next.r.id).modelLevel, 'kit');
  modelsSet(ctx(repo), {plan: 'p1', role: 'worker', model: 'claude-bridge/claude-fable-5-2', owner: 'fable for p1'});
  const changed = handOnce({});
  assert.deepEqual(used(changed.f), ['claude-bridge/claude-fable-5-2', 'medium']);
  assert.equal(handJson(wt, changed.r.id).modelLevel, 'change');
  const count = () => readdirSync(join(wt, '.govkit', 'hand')).length, before = count();
  refused('no-such-model', () => hand(ctx(wt, {launcher: fake({'provider models pi': {out: ['other']}}).l}), {...P, unit: 'tasks', tasks: '1'}), /claude-fable-5-2.*chosen at the change level/);
  refused('no-such-model', () => hand(ctx(wt, {launcher: fake({'provider models pi': {out: ['other']}}).l}), {...P, unit: 'tasks', tasks: '1', model: 'gone'}), /gone.*chosen at the hand-over level/);
  assert.equal(count(), before, 'nothing was written');
  writeFileSync(join(repo, 'govkit.yaml'), 'models:\n  worker: {model: x}\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'bad models');
  refused('bad-model-choice', () => hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'tasks', tasks: '1'}), /govkit\.yaml.*inline/);
  assert.equal(count(), before);
}));

test('B launch-failed leaves no hand folder; worker-out blocks a second hand, a stale one is marked failed', () => inRepo(repo => {
  const dir = begin(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  refused('launch-failed', () => hand(ctx(repo, {launcher: fake({run: {err: 'daemon down', code: 1}}).l}), {name: 'p1', unit: 'research'}), /daemon down/);
  assert.ok(noHand(repo));
  const {l, set} = fake({inspect: {out: {Status: 'running'}}});
  const first = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), new RegExp(first.id));
  set({inspect: {out: {Status: 'idle'}}});
  const second = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  assert.notEqual(second.id, first.id);
  assert.equal(handJson(repo, first.id).state, 'failed');
}));

test('wait: running at the timeout changes nothing; failed with no result and with a wrong entry, with the last words', () => inRepo(repo => {
  const dir = begin(repo);
  for (const k of ['question', 'report', 'note']) researchDraft(repo, k);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const {l, set} = fake({inspect: {out: {Status: 'running'}}});
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), before = readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8');
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id, timeout: 0});
  assert.equal(w.state, 'running'); assert.match(w.output, /still running after \d+ s \(session a1\); wait again: govkit hand wait /);
  assert.equal(readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8'), before);
  set({inspect: {out: {Status: 'idle'}}});
  const f = handWait(ctx(repo, {launcher: l}), {id: r.id});
  assert.equal(f.state, 'failed'); assert.match(f.output, /no result file[\s\S]*the last words/);
  assert.equal(handJson(repo, r.id).state, 'failed');
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'failed');
  // a wrong entry: the fake worker writes an evidence entry for a research hand
  const wrong = fillText(newEntry(kitRoot, 'plan-ledger', 'evidence', {plan: 'p1', action: 'planning', route: 'pending', date: 'd', session: 's', base: 'b'}));
  const {l: l2} = fake({run: {out: {id: 'a2'}, result: wrong}});
  const r2 = hand(ctx(repo, {launcher: l2}), {name: 'p1', unit: 'research'});
  const f2 = handWait(ctx(repo, {launcher: l2}), {id: r2.id});
  assert.equal(f2.state, 'failed'); assert.match(f2.output, /"kind" is "evidence", not "report"/);
  assert.equal(readFileSync(join(dir, 'research.report.md'), 'utf8').includes('Filled in.'), false);
}));

test('wait: a result in a code fence, or with CRLF line ends and a BOM, is taken as the entries; prose before the entry still fails', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake({inspect: {out: {Status: 'idle'}}});
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const text = () => fillText(skeleton(packetOf(repo, id)), {summary: 'RESULT-MARK'});
  let id;
  for (const [wrap, want] of [[t => '```markdown\n' + t + '```\n', 'returned'], [t => '\uFEFF\n' + t.replace(/\n/g, '\r\n'), 'returned'], [t => 'Here is the result:\n\n' + t, 'failed']]) {
    id = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}).id;
    writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), wrap(text()));
    const w = handWait(ctx(repo, {launcher: l}), {id});
    assert.equal(w.state, want);
    if (want === 'failed') assert.match(w.output, /the result holds text before its first entry/);
    else { const r = readFileSync(join(dir, 'research.report.md'), 'utf8'); assert.ok(r.includes('RESULT-MARK') && !r.includes('```') && !r.includes('\r')); rmSync(join(dir, 'research.report.md')); }
  }
  assert.ok(packetOf(repo, id).includes('The result file is plain text that begins with the line "entry:"; do not put it in a code fence.'));
}));

test('wait: returned and taken for research and tasks (appended to a touched draft); a second wait changes nothing', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake();
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'REPORT-MARK', outcome: 'answered'});
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id});
  assert.equal(w.state, 'returned'); assert.match(w.output, /\ncost: 0\.25\n/);
  const report = readFileSync(join(dir, 'research.report.md'), 'utf8');
  assert.ok(report.startsWith('entry: ?\nkind: report') && report.includes('summary: REPORT-MARK') && report.split(SEP).length === 1);
  const h = handJson(repo, r.id); assert.equal(h.taken, true); assert.equal(h.cost, 0.25); assert.equal(h.state, 'returned');
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'returned');
  assert.equal(readFileSync(join(dir, 'research.report.md'), 'utf8'), report);
  // tasks: the evidence draft already holds an entry, so the returned ones are appended
  const wt = planned(repo, undefined, true); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const ev = join(drafts(wt), 'plan-ledger.evidence.md');
  fill(ev, {summary: 'MINE', outcome: 'done', task: '1'});
  const t = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1,2'});
  writeResult(wt, t.id, {outcome: 'done'});
  assert.equal(handWait(ctx(wt, {launcher: l}), {id: t.id}).state, 'returned');
  const text = readFileSync(ev, 'utf8');
  assert.equal(text.split(SEP).length, 3); assert.ok(text.includes('summary: MINE') && text.includes('task: 2'));
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  assert.equal((git(wt, 'show', 'HEAD:plans/p1/ledger.md').match(/kind: evidence/g) ?? []).length, 3);
}));

test('a taken evidence entry names its worker', () => inRepo(repo => {
  const {l} = fake(), wt = planned(repo, undefined, false); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const t = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1,2'});
  assert.match(skeleton(packetOf(wt, t.id)), /^outcome:.*\nworker:\n/m);
  writeResult(wt, t.id, {outcome: 'done', worker: 'made up'});
  assert.equal(handWait(ctx(wt, {launcher: l}), {id: t.id}).state, 'returned');
  const entries = readFileSync(join(drafts(wt), 'plan-ledger.evidence.md'), 'utf8').split(SEP);
  assert.equal(entries.length, 2);
  for (const e of entries) assert.ok(e.includes(`\nworker: ${t.id} · claude-bridge/claude-sonnet-5-5\n`), e.slice(0, 400));
}));

const reviewDraft = wt => join(drafts(wt), 'plan-ledger.plan-review.md');
test('D independent review: needs-independent; the returned review committed as written; review-edited', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(reviewDraft(wt));
  refused('needs-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}), /run: govkit hand p1 --unit plan-review/);
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  writeResult(wt, r.id);
  handWait(ctx(wt, {launcher: l}), {id: r.id});
  const taken = readFileSync(reviewDraft(wt), 'utf8');
  assert.match(taken, /^reviewer: independent · claude-bridge\/claude-fable-5-2$/m);
  writeFileSync(reviewDraft(wt), taken.replace('Filled in.', 'Edited.'));
  refused('review-edited', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
  writeFileSync(reviewDraft(wt), taken);
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /kind: plan-review[\s\S]*reviewer: independent · claude-bridge\/claude-fable-5-2/);
}));

for (const [level, challenge] of [['challenge', true], ['review', false]]) test(`B the plan-review packet at the level ${level} holds ${challenge ? 'every step' : 'the steps up to review'}`, () => inRepo(repo => {
  const wt = planned(repo, level);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'plan-review'}).id);
  assert.ok(p.includes(`at the level ${level}. Do these steps`) && p.includes('Review the risks and assumptions') && p.includes('Challenge the alternatives') === challenge);
  assert.match(p, new RegExp(`^level: ${level}$`, 'm'));
}));

test('D a plan at the level check needs no independent review, and refuses a draft that claims one', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(reviewDraft(wt), {reviewer: 'independent · someone'});
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
  start(ctx(wt), {action: 'plan-review', ...P, fresh: true});
  fill(reviewDraft(wt));
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /reviewer: same context · model unknown/);
}));

test('C workspaces: start makes none; open prints the workspace line on the worktree with a launcher; no line and no call without one', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const {l, calls} = fake();
  const s = start(ctx(repo, {launcher: l}), {action: 'planning', name: 'p1'});
  assert.ok(!s.output.includes('workspace:'));
  assert.equal(calls().length, 0);
  const o = openChange(ctx(repo, {launcher: fake({'workspace create': {err: 'no daemon', code: 1}}).l}), {name: 'p1', items: 'alpha'});
  assert.match(o.output, /^workspace: not made \(no daemon\)$/m);
  assert.ok(existsSync(o.worktree));
}));

test('C withdrawn archives the plan\'s workspaces on the primary and the worktree, and keeps what fails', () => inRepo(repo => {
  begin(repo);
  const o = openChange(ctx(repo), {name: 'p1', items: 'alpha'}), wt = o.worktree;
  const list = [{workspaceId: 'wA', name: 'p1', cwd: repo}, {workspaceId: 'wB', name: 'p1', cwd: wt}, {workspaceId: 'wC', name: 'other', cwd: repo}, {workspaceId: 'wD', name: 'p1', cwd: '/elsewhere'}];
  const {l, calls} = fake({'project ls': {out: [{projectId: 'p1', path: repo}]}, 'workspace ls': {out: list}, 'workspace archive': {out: ''}, 'workspace archive wB': {err: 'busy', code: 1}});
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const out = route(ctx(wt, {launcher: l}), {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'drop this plan'}).output;
  assert.deepEqual(calls().filter(c => c[1] === 'archive').map(c => c[2]), ['wA', 'wB']);
  assert.match(out, /^removed: workspace p1 \(wA, archived\)$/m);
  assert.match(out, /^kept: workspace wB \(busy\)$/m);
}));

test('C open with a launcher names the plan workspace on the worktree; status lists capabilities, wanted items, open plans and workers', () => inRepo(repo => {
  begin(repo);
  const {l, calls} = fake(), o = openChange(ctx(repo, {launcher: l}), {name: 'p1', items: 'alpha'});
  assert.match(o.output, /^workspace: p1 \(w1\)$/m);
  assert.ok(calls().some(c => c[0] === 'workspace' && c[1] === 'create' && c.includes(o.worktree) && c.includes('p1')));
  const wt = o.worktree;
  writeFileSync(join(wt, 'plans/p1/plan.md'), HPLAN());
  fillFile(join(drafts(wt), 'plan-ledger.approval.md'));
  checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'yes'});
  start(ctx(wt), {action: 'plan-review', ...P});
  const {l: l2} = fake({inspect: {out: {Status: 'running'}}}), r = hand(ctx(wt, {launcher: l2}), {...P, unit: 'plan-review'});
  const out = status(ctx(repo, {launcher: l2})).output;
  assert.match(out, /^## Capabilities\n\n- notes: 1 requirement\n\n## Wanted items\n\n- alpha: outcome of alpha — in progress: plan p1 · touches notes · depends on nothing\n- beta: outcome of beta — ready · touches notes · depends on nothing\n\n/);
  assert.match(out, /## Open plans\n\n- p1 \(items alpha\): next plan-review\n {2}- cost so far: /);
  assert.ok(out.includes(`## Workers\n\n- ${r.id}: plan-review for plan p1 · running · session a1 · claude-bridge/claude-fable-5-2`));
  assert.match(status(ctx(repo, {launcher: fake().l})).output, /ended \(idle\); run: govkit hand wait plan-review-/);
}));

test('status with nothing says none under each heading', () => inRepo(repo => {
  assert.equal(status(ctx(repo)).output, '## Capabilities\n\nnone\n\n## Wanted items\n\nnone\n\n## Open plans\n\nnone\n\n## Workers\n\nnone\n');
}));

test('govkit.mjs: hand and status verbs, with GOVKIT_LAUNCHER=none', () => inRepo(repo => {
  const KIT = join(kitRoot, 'bin', 'govkit.mjs'), run = (...a) => spawnSync('node', [KIT, ...a], {cwd: repo, encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none', XDG_CONFIG_HOME: NO_HOST_CONFIG}});
  const s = run('status'); assert.equal(s.status, 0); assert.match(s.stdout, /^## Capabilities\n\nnone\n/);
  assert.match(run('hand', 'p1').stderr, /hand needs --unit/);
  assert.match(run('hand', 'wait', 'research-20260101000000', '--unit', 'x').stderr, /--unit is not an option of hand/);
  assert.match(run('hand', 'wait', 'nope').stderr, /^no-such-hand \(retry-safe\)/);
  assert.match(run('hand', 'p1', '--unit', 'research').stderr, /^not-started \(retry-safe\)/);
  begin(repo);
  writeFileSync(join(intentDir(repo, 'p1'), 'research.question.md'), question(1, 'Q1'));
  assert.match(run('hand', 'p1', '--unit', 'research').stderr, /^no-launcher \(stop\)/);
  assert.match(run('help').stdout, /govkit hand wait <id>/);
}));

// ---- the corrections after the review of the hand-over
const startJson = wt => JSON.parse(readFileSync(join(drafts(wt), '.start.json'), 'utf8'));
const commitFile = (wt, name) => { writeFileSync(join(wt, name), 'x\n'); git(wt, 'add', name); git(wt, 'commit', '-q', '-m', name); };
const takeReview = (wt, l) => { const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}); writeResult(wt, r.id); handWait(ctx(wt, {launcher: l}), {id: r.id}); return r; };

test('fix 1: a review whose branch moved since it was handed is failed and not taken; the record keeps the hand head', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  const before = readFileSync(reviewDraft(wt), 'utf8');
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  writeResult(wt, r.id);
  commitFile(wt, 'moved.txt');
  const w = handWait(ctx(wt, {launcher: l}), {id: r.id});
  assert.equal(w.state, 'failed'); assert.match(w.output, /branch moved since the review was handed; hand it again/);
  assert.equal(handJson(wt, r.id).state, 'failed');
  assert.equal(readFileSync(reviewDraft(wt), 'utf8'), before);
  assert.equal(startJson(wt).independent, undefined);
  const r2 = takeReview(wt, l);
  assert.equal(startJson(wt).independent.head, handJson(wt, r2.id).head);
}));

test('fix 2: a taken review is committed as written even when the plan says no; the caller may review in its own name', () => inRepo(repo => {
  const wt = planned(repo), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  takeReview(wt, l);
  const taken = readFileSync(reviewDraft(wt), 'utf8');
  writeFileSync(reviewDraft(wt), taken.replace('Filled in.', 'Edited.'));
  refused('review-edited', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
  refused('review-edited', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'blocked'}));
  writeFileSync(reviewDraft(wt), taken.replace('Filled in.', 'Edited.').replace(/^reviewer: .*$/m, 'reviewer: same context · model unknown'));
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /reviewer: same context · model unknown/);
}));

test('fix 3: a draft claiming an independent review needs one taken at this HEAD, on every route (blocked included)', () => inRepo(repo => {
  const wt = planned(repo), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  fill(reviewDraft(wt), {reviewer: 'independent · someone'});
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'blocked'}));
  start(ctx(wt), {action: 'plan-review', ...P, fresh: true});
  takeReview(wt, l);
  commitFile(wt, 'later.txt');
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'blocked'}));
  refused('not-independent', () => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}));
}));

test('fix 4: an uncertain start keeps the hand in state unknown, refuses launch-uncertain, blocks a new hand until waited', () => inRepo(repo => {
  const dir = begin(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const {l, set} = fake({run: {out: 'started, maybe'}});
  let id;
  assert.throws(() => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}),
    e => e instanceof Refusal && e.message.startsWith('launch-uncertain (stop)') && Boolean(id = /govkit-hand=(\S+?) before/.exec(e.message)?.[1]));
  const h = handJson(repo, id); assert.equal(h.state, 'unknown'); assert.equal('ref' in h, false);
  set({});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), new RegExp(`govkit hand wait ${id}`));
  assert.match(status(ctx(repo, {launcher: l})).output, new RegExp(`${id}: .*unknown`));
  assert.equal(handWait(ctx(repo, {launcher: l}), {id}).state, 'failed');
  assert.equal(handJson(repo, id).state, 'failed');
  hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
}));

test('fix 5: an unknown worker state counts as out; wait polls through it and changes nothing at the timeout; status shows it', () => inRepo(repo => {
  const dir = begin(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const {l, set} = fake({inspect: {out: {Status: 'running'}}});
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  set({inspect: {err: 'daemon down', code: 1}});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), /unknown \(daemon down\)/);
  const before = readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8');
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id, timeout: 0});
  assert.equal(w.state, 'unknown'); assert.match(w.output, /unknown: daemon down/);
  assert.equal(readFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), 'utf8'), before);
  assert.match(status(ctx(repo, {launcher: l})).output, /unknown: daemon down/);
}));

test('fix 6: an ended worker whose result is waiting blocks a new hand; it is not marked failed', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake();
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'WAITING'});
  refused('worker-out', () => hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}), new RegExp(`result is waiting: run govkit hand wait ${r.id} first`));
  assert.equal(handJson(repo, r.id).state, 'running');
}));

test('fix 7: a result taken twice (a wait cut short) is not appended twice', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake();
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'ONCE'});
  handWait(ctx(repo, {launcher: l}), {id: r.id});
  const report = readFileSync(join(dir, 'research.report.md'), 'utf8'), file = join(repo, '.govkit', 'hand', r.id, 'hand.json');
  writeFileSync(file, JSON.stringify({...handJson(repo, r.id), state: 'running', taken: undefined, taking: true}));
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'returned');
  assert.equal(readFileSync(join(dir, 'research.report.md'), 'utf8'), report);
}));

test('fix 8: a task the plan text has no "### <n>." block for refuses no-such-task', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, HPLAN().replace('### 1. Add search', '### 01. Add search')), {l} = fake();
  passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  refused('no-such-task', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}), /no block "### 1\."/);
}));

test('fix 9: starting the same review again keeps the independent record while the draft is as taken', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l} = fake();
  start(ctx(wt), {action: 'plan-review', ...P});
  takeReview(wt, l);
  const ind = startJson(wt).independent;
  start(ctx(wt), {action: 'plan-review', ...P});
  assert.deepEqual(startJson(wt).independent, ind);
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
}));

test('research handed at the intent stage is taken in the primary checkout; once the plan is opened meanwhile, in its worktree', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake();
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {...P, unit: 'research'});
  assert.equal(handJson(repo, r.id).action, 'planning');
  writeResult(repo, r.id, {summary: 'AT-INTENT', outcome: 'answered'});
  assert.equal(handWait(ctx(repo, {launcher: l}), {id: r.id}).state, 'returned');
  assert.match(readFileSync(join(dir, 'research.report.md'), 'utf8'), /summary: AT-INTENT/);
  // A second question handed at the intent stage; the change is opened before the worker returns.
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q2'));
  const r2 = hand(ctx(repo, {launcher: l}), {...P, unit: 'research'});
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha'}).worktree;
  writeResult(repo, r2.id, {summary: 'AFTER-OPEN', outcome: 'answered'});
  const w = handWait(ctx(repo, {launcher: l}), {id: r2.id});
  assert.equal(w.state, 'returned', w.output);
  assert.ok(w.output.includes(`taken into: ${join(draftsIn(wt), 'research.report.md').slice(repo.length + 1)}`), w.output);
  assert.match(readFileSync(join(draftsIn(wt), 'research.report.md'), 'utf8'), /summary: AFTER-OPEN/);
}));

test('hand starts the action itself when this session started it before; the wait prints findings and what was done; the report header answers the questions handed', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake();
  rmSync(join(dir, '.start.json'));   // the start record is gone; the session still remembers it
  assert.throws(() => hand(ctx(repo, {launcher: l}), {...P, unit: 'research'}), e => e instanceof Refusal && e.message.startsWith('no-questions'), 'past the start check: the action was started again');
  assert.ok(existsSync(join(dir, '.start.json')));
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {...P, unit: 'research', questions: '1'});
  assert.match(packetOf(repo, r.id), /^answers: 1$/m);
  writeResult(repo, r.id, {summary: 'S', outcome: 'answered'});
  const result = join(repo, '.govkit', 'hand', r.id, 'result.md');
  writeFileSync(result, readFileSync(result, 'utf8').replace(/## Answer\n[^\n]*/, '## Answer\nTHE-ANSWER-LINE\n- [open] a finding the reader must see'));
  const w = handWait(ctx(repo, {launcher: l}), {id: r.id});
  assert.ok(w.output.includes('findings:\n- [open] a finding the reader must see') && w.output.includes('THE-ANSWER-LINE') && w.output.includes('cost: 0.25'), w.output);
}));

// ---- a re-review is bounded to what changed; a packet is read once
const findings = (wt, action) => { start(ctx(wt), {action, ...P}); fillFile(join(drafts(wt), `plan-ledger.${action}.md`), {open: true}); route(ctx(wt), {action, ...P, route: 'findings', owner: 'test: the planner reviews it'}); };
// Every open finding in the plan's ledger settled as the planner does, before a route that refuses an open one.
const settleOpen = (wt, touches) => { for (const f of findingsOf(readLedger(wt, 'p1')).filter(x => x.status === 'open')) settle(ctx(wt), {name: 'p1', ref: `${f.entry}.${f.n}`, status: 'corrected', touches, why: 'done in the test'}); };
// planning again after findings: the plan edited, `corrected` taken for a tasks edit (it goes to execute, with no new plan review), `plan written` for a Meaning edit.
function sendBack(wt, edit, meaning = false, unchanged) {
  start(ctx(wt), {action: 'planning', ...P});
  settleOpen(wt, meaning ? 'meaning' : 'tasks');
  const f = join(wt, 'plans', 'p1', 'plan.md'); writeFileSync(f, edit(readFileSync(f, 'utf8')));
  if (unchanged) return route(ctx(wt), {action: 'planning', ...P, route: 'plan written', unchanged});
  if (!meaning) return route(ctx(wt), {action: 'planning', ...P, route: 'corrected'});
  fillFile(join(drafts(wt), 'plan-ledger.approval.md'), {extra: {approved: 'revised meaning'}});
  return checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'the revision, yes'});
}
const handed = (wt, unit, extra = {}) => packetOf(wt, hand(ctx(wt, {launcher: fake().l}), {...P, unit, ...extra}).id);
const fixTask = t => t.replace('TASK-TWO-MARK', 'TASK-TWO-FIXED'), fixMeaning = t => t.replace('- **Choice:** plain grep.', '- **Choice:** plain grep and an index.');
const count = (text, re) => (text.match(re) ?? []).length;
// The plan delivered, its delivery review returned findings, the plan corrected and passed again, and the correction delivered, with the
// delivery review started again. Returns the packet of the first delivery review.
function redelivered(wt, edit, meaning) {
  passReview(wt); delivered(wt);
  start(ctx(wt), {action: 'delivery-review', ...P});
  const first = handed(wt, 'delivery-review');
  findings(wt, 'delivery-review');
  sendBack(wt, edit, meaning); if (meaning) passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'fix.txt'), 'FIX-MARK\n');
  fillFile(join(drafts(wt), 'plan-ledger.evidence.md'), {extra: {summary: 'EVIDENCE-TWO', outcome: 'done', task: '1'}});
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P});
  return first;
}

test('re-review: the first plan review is the full packet, with the research rule whole and the template once', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.ok(p.includes('keeps notes.') && p.includes('TESTS-MARK') && p.includes('TASK-ONE-MARK') && p.includes('# Testing standard'));
  assert.ok(p.includes('## Rule `research` · Research') && p.includes('The repository first, and completely'));
  assert.ok(!p.includes('Not included here') && !p.includes('already holds') && !p.includes('This is a re-review'));
  assert.equal(count(p, /^kind: plan-review$/gm), 1, 'the template is printed once, as the skeleton');
  assert.ok(!p.includes('## Template:'));
  assert.ok(p.length < 36000 && !readdirSync(join(wt, '.govkit', 'hand')).flatMap(d => readdirSync(join(wt, '.govkit', 'hand', d))).some(f => /^packet\.\d/.test(f)), 'one file');
}));

const replaceMeaning = t => t.replace(/^Items:[\s\S]*?\n## Tasks/m, `Items: alpha
Review: check
Why: a fixture plan, reviewed in the test's own context

## Executive summary

- Other.
- Another thing.
- And one more.

## Simpler alternatives considered

- Another route altogether: far too big.

## Decisions

### Search
- **Choice:** an index.
- **Why:** it is faster.
- **Rejected:** plain grep.

### Storage
- **Choice:** one file.
- **Why:** it is simple.
- **Rejected:** a database.

## Risks and assumptions

- Assumes: nobody else writes the file (not checked)
- Risk: two writers clash → the last write wins

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| alpha | Notes can be searched | A word finds a note | a test finds milk | proof |

## Not included

- nothing.
- no colour.
- no sync.

## Research relied on

- none needed, since the notes are small.
- and nothing else.

## Tasks`);

test('re-review: a changed Meaning gives the bounded packet with the Meaning diff and the opening sentence saying so', () => inRepo(repo => {
  const wt = planned(repo);
  findings(wt, 'plan-review');
  sendBack(wt, fixMeaning, true);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.match(p, /^# Inputs\n\nThis is a re-review, and the Meaning changed since the earlier review, which read everything at [0-9a-f]+\. Review the Meaning where it changed and where the tasks depend on it\. /);
  assert.match(p, /### Meaning\n\nThe Meaning changed since the earlier review\. [^\n]*\n\n`{4}diff\n-- \*\*Choice:\*\* plain grep\.\n\+- \*\*Choice:\*\* plain grep and an index\.\n`{4}\n/);
  assert.ok(!p.includes('keeps notes.') && !p.includes('TESTS-MARK') && !p.includes('# Testing standard') && p.includes('Earlier findings') && p.includes('Not included here'));
}));

test('re-review: over half of the Meaning changed is a first review again, and the packet says so', () => inRepo(repo => {
  const wt = planned(repo);
  findings(wt, 'plan-review');
  sendBack(wt, replaceMeaning, true);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.match(p, /^# Inputs\n\nThis is a first review again: more than half of the Meaning changed since the earlier review, which read everything at [0-9a-f]+\. Review everything\./);
  assert.ok(p.includes('keeps notes.') && p.includes('TESTS-MARK') && p.includes('# Testing standard') && p.includes('The repository first, and completely'));
  assert.ok(!p.includes('Earlier findings') && !p.includes('Not included here') && !p.includes('unchanged since entry'));
}));

test('re-review: after --unchanged the packet gives the reason to judge and the diff against the approved Meaning, not "Unchanged since its approval: yes"', () => inRepo(repo => {
  const wt = planned(repo);
  findings(wt, 'plan-review');
  sendBack(wt, fixMeaning, false, 'the index is an implementation detail');
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.match(p, /^# Inputs\n\nThis is a re-review, and the Meaning changed since the earlier review/);
  assert.match(p, /### Meaning\n\n[\s\S]*Changed in wording only, as the planner says: the index is an implementation detail\. Judge that reason\.\n/);
  assert.ok(!p.includes('Unchanged since its approval') && !p.includes('Against the Meaning the owner last approved'), 'the same diff is not printed twice');
}));

test('re-review: only the newest earlier review gives its finding lines; the others are named', () => inRepo(repo => {
  const wt = planned(repo);
  findings(wt, 'plan-review');
  sendBack(wt, fixMeaning, true);
  start(ctx(wt), {action: 'plan-review', ...P});
  fillFile(reviewDraft(wt), {open: true}); route(ctx(wt), {...P, action: 'plan-review', route: 'findings'});
  sendBack(wt, t => t.replace('plain grep and an index', 'plain grep and two indexes'), true);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.equal(count(p, /^Entry \d+ \(findings\):$/gm), 1);
  assert.match(p, /Entry \d+ \(findings\):\n- \[corrected\] a finding · touches: meaning · why: done in the test\n\nThe findings of the earlier entries 2 were settled before entry \d+\./);
}));

test('tasks: the plan review\'s notes, and after a delivery review with findings its lines to fix, are in the packet', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', ...P});
  const f = reviewDraft(wt); fill(f);
  writeFileSync(f, readFileSync(f, 'utf8') + '- [note] NOTE-MARK · evidence: x\n');
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  start(ctx(wt), {action: 'execute', ...P});
  const first = handed(wt, 'tasks', {tasks: '1'});
  assert.match(first, /### Notes from the plan review\n\nEntry \d+: - \[note\] NOTE-MARK/);
  assert.ok(!first.includes('Delivery review entry'));
  writeFileSync(join(wt, 'alpha.txt'), 'DELIVERED-FILE\n');
  fill(join(drafts(wt), 'plan-ledger.evidence.md'), {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1'});
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P});
  findings(wt, 'delivery-review');
  start(ctx(wt), {action: 'planning', ...P});
  settleOpen(wt, 'delivery');
  route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected'});
  start(ctx(wt), {action: 'execute', ...P});
  const again = handed(wt, 'tasks', {tasks: '1'});
  assert.match(again, /### Delivery review entry \d+: the lines to fix\n\n- \[corrected\] a finding · touches: delivery · why: done in the test\n/);
}));

test('re-review: a second delivery review gets the earlier findings, the diff since without the plan, the new evidence and the changed files', () => inRepo(repo => {
  const wt = planned(repo), first = redelivered(wt, fixTask);
  assert.ok(first.includes('### Evidence entry') && first.includes('### Range') && first.includes('### Diff stat') && first.includes('keeps notes.') && !first.includes('This is a re-review'));
  assert.ok(first.includes('## Rule `research` · Research') === false && first.includes('## Not included here'), 'a delivery review does not carry the research rule');
  const p = handed(wt, 'delivery-review');
  assert.match(p, /^# Inputs\n\nThis is a re-review\. An earlier review read everything at /);
  assert.match(p, /### Earlier findings, with their settlements\n\nEntry \d+ \(findings\):\n- \[corrected\] a finding · touches: tasks · why: done in the test\n/);
  assert.match(p, /### Diff since the earlier review[^\n]*\n\n`{4}diff\n[\s\S]*\+FIX-MARK\n/);
  assert.ok(!/^diff --git a\/plans\/p1/m.test(p));
  assert.match(p, /### Evidence entry \d+ \(added since\)\n[\s\S]*EVIDENCE-TWO/);
  assert.ok(!p.includes('EVIDENCE-MARK') && !p.includes('### Range') && !p.includes('### Diff stat') && !p.includes('keeps notes.') && !p.includes('TASK-ONE-MARK'));
  assert.match(p, /### Changed files\n\n- alpha\.txt · no task\n- fix\.txt · no task\n/);
  assert.match(p, /### Meaning\n\nUnchanged since its approval: yes\./);
  assert.ok(p.includes('`govkit standard testing`') && !p.includes('# Testing standard') && p.includes('unchanged since entry'));
}));

test('re-review: a changed Meaning gives the bounded delivery-review packet with the Meaning diff', () => inRepo(repo => {
  const wt = planned(repo);
  redelivered(wt, fixMeaning, true);
  const p = handed(wt, 'delivery-review');
  assert.match(p, /^# Inputs\n\nThis is a re-review, and the Meaning changed since the earlier review/);
  assert.match(p, /### Meaning\n\nThe Meaning changed[^\n]*\n\n`{4}diff\n-- \*\*Choice:\*\* plain grep\.\n\+- \*\*Choice:\*\* plain grep and an index\.\n/);
  assert.ok(!p.includes('keeps notes.') && !p.includes('EVIDENCE-MARK') && p.includes('EVIDENCE-TWO') && p.includes('Earlier findings'));
  assert.match(p, /### Diff since the earlier review[^\n]*\n\n`{4}diff\n[\s\S]*\+FIX-MARK\n/);
}));

test('packet: a short packet is one file; a long one is part files cut at a heading or blank line, the result section in the last', () => inRepo(repo => {
  assert.equal(sizeOf('a\n'.repeat(420)), 'It is 420 lines.');
  assert.equal(sizeOf('a\n', ['/x/packet.1.md', '/x/packet.2.md']), 'It is in 2 parts: read /x/packet.1.md, /x/packet.2.md in order, each whole.');
  const body = Array.from({length: 40}, (_, k) => `## Part ${k}\n\n${'word '.repeat(60)}\n`).join('\n'), tail = '## Result to fill\n\nTAIL\n';
  const parts = splitPacket(body, tail, 3000);
  assert.ok(parts.length > 2 && parts.every(x => x.length <= 3000) && parts.join('') === body + tail && parts.slice(1).every(x => x.startsWith('## ')) && parts.at(-1).endsWith('TAIL\n'));
  assert.deepEqual(splitPacket('short\n', 'tail\n'), ['short\ntail\n']);
  assert.equal(splitPacket('x'.repeat(50) + '\n', 'T', 40).join(''), 'x'.repeat(50) + '\nT');
  const wt = planned(repo, undefined, false, HPLAN().replace('TASK-ONE-MARK', `TASK-ONE-MARK\n${'filler line of some length\n\n'.repeat(1500)}`));
  start(ctx(wt), {action: 'plan-review', ...P});
  const {l, calls} = fake(), r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), p = packetOf(wt, r.id), dir = join(wt, '.govkit', 'hand', r.id);
  const files = readdirSync(dir).filter(f => /^packet\.\d+\.md$/.test(f)).sort().map(f => join(dir, f));
  assert.ok(p.length > 36000 && files.length >= 2);
  assert.equal(files.map(f => readFileSync(f, 'utf8')).join(''), p);
  assert.ok(files.every(f => readFileSync(f, 'utf8').length <= 36000) && readFileSync(files.at(-1), 'utf8').includes('## Result to fill'));
  assert.ok(files.slice(0, -1).every(f => !readFileSync(f, 'utf8').includes('## Result to fill')));
  const prompt = calls().find(c => c[0] === 'run').at(-1);
  assert.ok(prompt.includes(` Commit nothing. ${sizeOf(p, files)} When you are done`) && prompt.includes(`It is in ${files.length} parts: read ${files[0]}, `), prompt);
  writeResult(wt, r.id); handWait(ctx(wt, {launcher: l}), {id: r.id});
  assert.ok(files.every(f => !existsSync(f)) && existsSync(join(dir, 'packet.md')), 'the part files go when the hand is taken');
}));

test('packet: the research rule is carried whole for research and a first plan review, and named elsewhere', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake();
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = packetOf(repo, hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}).id);
  assert.ok(r.includes('## Rule `research` · Research') && !r.includes('Not included here') && !r.includes('already holds'));
  rmSync(join(repo, '.govkit', 'hand'), {recursive: true});
  const wt = planned(repo, undefined, true);
  passReview(wt); start(ctx(wt), {action: 'execute', ...P});
  const t = handed(wt, 'tasks', {tasks: '1'});
  assert.ok(!t.includes('## Rule `research`') && !t.includes('already holds') && /## Not included here\n\n- \*\*Research\*\*[^\n]*`govkit rule research` prints it\./.test(t));
  assert.equal(count(t, /^kind: evidence$/gm), 1);
}));

test('wait: a cost of 0 prints no cost figure, only that the launcher reported none', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake({inspect: {out: {Status: 'idle', LastUsage: {CostUsd: 0}}}});
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'REPORT-MARK', outcome: 'answered'});
  const out = handWait(ctx(repo, {launcher: l}), {id: r.id}).output;
  assert.ok(out.includes('cost: not reported by the launcher\n') && !/cost: 0/.test(out));
}));

test('wait: when the launcher reports no cost, the worker\'s session log gives it, and says so; with no log, not reported', () => inRepo(repo => {
  const dir = begin(repo), {l} = fake({inspect: {out: {Status: 'idle', LastUsage: {CostUsd: 0}}}});
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'REPORT-MARK', outcome: 'answered'});
  const home = mkdtempSync(join(tmpdir(), 'kit-home-')); made.push(home);
  const logs = join(home, '.pi', 'agent', 'sessions', `--${repo.replace(/^\//, '').replace(/\//g, '-')}--`);
  mkdirSync(logs, {recursive: true});
  const line = o => JSON.stringify(o) + '\n';
  writeFileSync(join(logs, 'w.jsonl'), line({type: 'session', id: 'w1'}) + line({message: {role: 'user', content: `Read the file ${repo}/.govkit/hand/${r.id}/packet.md in full`}}) + line({message: {role: 'assistant', model: 'none-priced', usage: {input: 11, output: 7}}}));
  const out = handWait(ctx(repo, {launcher: l, env: {GOVKIT_SESSION: 's1', HOME: home}}), {id: r.id}).output;
  assert.match(out, /cost: [^\n]*\(from the session log: 11 in, 0 cache-write, 0 cache-read, 7 out\)/);
  assert.ok(!out.includes('not reported'));
}));

test('start: an execute whose tasks all name a worker is short, with the exact hand line; --full prints all; a task done here keeps the full start', () => inRepo(repo => {
  const wt = planned(repo, 'check', false, HPLAN().replace(/^Where: here$/gm, 'Where: a worker'));
  passReview(wt);
  const short = start(ctx(wt), {action: 'execute', ...P}).output;
  assert.match(short, /## What will be handed\n\n- tasks 1, 2, each with a worker in its Where line\n- Hand it and wait for it: govkit hand p1 --unit tasks --tasks 1,2 --wait\n/);
  assert.match(short, /## When it returns[\s\S]*Take a route: /);
  assert.ok(!short.includes('## The plan as it stands') && !short.includes('## Requirements now'));
  assert.ok(start(ctx(wt), {action: 'execute', ...P, full: true}).output.includes('## The plan as it stands'));
  // hand without a start stays allowed
  const {l} = fake();
  assert.ok(hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: [1, 2]}).id);
}));

test('start: an execute with a task done here prints as before', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt);
  assert.ok(start(ctx(wt), {action: 'execute', ...P}).output.includes('## The plan as it stands'));
}));

test('a taken worker result files its improvements as offered follow-ups, once, and reports them', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const {l} = fake(), t = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}), rf = join(wt, '.govkit', 'hand', t.id, 'result.md');
  writeResult(wt, t.id, {outcome: 'done'});
  writeFileSync(rf, readFileSync(rf, 'utf8').replace(/(## What could be improved\n)[\s\S]*?(\n## |$)/, '$1- The notes list is slow · why: it reads every file · seen: task 1 · for: notes\n- none of the others\n$2'));
  const out = handWait(ctx(wt, {launcher: l}), {id: t.id}).output;
  assert.match(out, /filed follow-up: \S+ · offered · for notes: The notes list is slow/);
  const found = followUpsOf(repo);
  assert.equal(found.length, 1); assert.equal(found[0].status, 'offered'); assert.equal(found[0].seenIn, 'p1');
  assert.equal(handWait(ctx(wt, {launcher: l}), {id: t.id}).state, 'returned');
  assert.equal(followUpsOf(repo).length, 1, 'taking the result again files nothing more');
}));

test('C sessions: planning and open rename the calling session; a hand-over is independent, titled by role, and runs in the change\'s one workspace after open', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'}, {l, calls} = fake({'agent update': {out: {}}, 'agent detach': {out: {}}});
  const s = start(ctx(repo, {launcher: l, env}), {action: 'planning', name: 'p1'});
  assert.match(s.output, /^session: renamed to planning · p1$/m);
  assert.deepEqual(calls().find(c => c[0] === 'agent' && c[1] === 'update'), ['agent', 'update', 'me', '--name', 'planning · p1']);
  writeFileSync(join(drafts(repo), 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l, env}), {name: 'p1', unit: 'research'});
  assert.deepEqual(calls().find(c => c[0] === 'agent' && c[1] === 'detach'), ['agent', 'detach', 'a1']);
  assert.ok(!calls().some(c => c[0] === 'workspace'), 'no workspace before open');
  assert.match(r.output, /^workspace: the planning session's own$/m);
  const none = start(ctx(repo, {launcher: fake().l}), {action: 'planning', name: 'p1'});
  assert.ok(!none.output.includes('session:'), 'no session id, no rename line');
  const o = openChange(ctx(repo, {launcher: l, env}), {name: 'p1', items: 'alpha'});
  assert.match(o.output, /^workspace: p1 \(w1\)$/m);
  assert.match(o.output, /^The change's workspace is p1; this session cannot be moved into it and stays where it is/m);
  const bad = start(ctx(o.worktree, {launcher: {kind: 'cli', cli: 'pi'}, env}), {action: 'planning', name: 'p1'});
  assert.match(bad.output, /^session: not renamed \(/m);
}));

test('C after open a hand-over starts in the change\'s workspace, found and not made again; a failed detach is said', () => inRepo(repo => {
  const wt = planned(repo); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  const {l, calls} = fake({'workspace ls': {out: [{workspaceId: 'wX', name: 'p1', cwd: wt}]}, 'agent detach': {err: 'nope', code: 1}});
  const r = hand(ctx(wt, {launcher: l, env}), {...P, unit: 'tasks', tasks: '1'});
  const run = calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--workspace') + 1], 'wX');
  assert.ok(!calls().some(c => c[0] === 'workspace' && c[1] === 'create'));
  assert.match(r.output, /^not detached: .*\(nope\)$/m);
}));
