// `govkit hand`, `govkit hand wait`, `govkit status`, the workspaces of open and withdrawn, and the independent review at the route; on scratch
// repositories with a fake `paseo` in the OS temp folder. The real `paseo` and `pi` are never called.
// This file: a re-review bounded to what changed, packet parts, costs, follow-ups, sessions.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {Refusal, start, leadingWorkerTasks, reviewedPlan} from '../../govkit/bin/lib/action.mjs';
import {needsFresh, deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {parseLedger, appendEntry} from '../../govkit/bin/lib/records.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {hold, level} from '../../govkit/bin/lib/level.mjs';
import {hand, handWait, status, sizeOf, splitPacket, packetDiffSection, settledFindings, meaningReReview, costLine} from '../../govkit/bin/lib/hand.mjs';
import {findingsOf, readLedger, settle} from '../../govkit/bin/lib/finding.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {git, fill as fillFile, seed, approveIntent, checked, openChange, route, rateStartingItems, writeItem, itemBody, toMeaning, PLAN, kitRoot} from './fixtures.mjs';
import {draftPlan} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {openAndPlan, passPlanReview, planSimple, draftsIn} from './flow.mjs';
import {made, fake, fakeResearch, inRepo, ctx, fill, HPLAN, begin, question, planned, P, drafts, passReview, delivered, packetOf, handJson, skeleton, writeResult, cleanup, reviewDraft, service} from './hand-shared.mjs';

after(cleanup);

// ---- a re-review is bounded to what changed; a packet is read once
const findings = (wt, action) => { start(ctx(wt), {action, ...P}); fillFile(join(drafts(wt), `plan-ledger.${action}.md`), {open: true}); route(ctx(wt), {action, ...P, route: 'findings', owner: 'test: the planner reviews it'}); };
// Every open finding in the plan's ledger settled as the planner does, before a route that refuses an open one.
const settleOpen = (wt, touches) => { for (const f of findingsOf(readLedger(wt, 'p1')).filter(x => x.status === 'open')) settle(ctx(wt), {name: 'p1', ref: `${f.entry}.${f.n}`, status: 'corrected', touches, why: 'done in the test'}); };
// planning again after findings: the plan edited, `corrected` taken for a tasks edit (it goes to execute, with no new plan review), `plan written` for a Meaning edit.
function sendBack(wt, edit, meaning = false, unchanged, recheck) {
  start(ctx(wt), {action: 'planning', ...P});
  settleOpen(wt, meaning ? 'meaning' : 'tasks');
  const f = join(wt, 'plans', 'p1', 'plan.md'); writeFileSync(f, edit(readFileSync(f, 'utf8')));
  if (unchanged) return route(ctx(wt), {action: 'planning', ...P, route: 'plan written', unchanged});
  if (!meaning) return route(ctx(wt), {action: 'planning', ...P, route: 'corrected'});
  fillFile(join(drafts(wt), 'plan-ledger.approval.md'), {extra: {approved: 'revised meaning', ...(recheck ? {'re-check': recheck} : {})}});
  return checked(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'the revision, yes'});
}
// The packet of a hand-over. The worker is not run, so its hand-over is recorded as ended (failed) at once: a route is refused while a worker handed for its action is out.
const handed = (wt, unit, extra = {}) => {
  const id = hand(ctx(wt, {launcher: fake().l}), {...P, unit, ...extra}).id, file = join(wt, '.govkit', 'hand', id, 'hand.json');
  writeFileSync(file, JSON.stringify({...JSON.parse(readFileSync(file, 'utf8')), state: 'failed', why: 'not run in this test'}));
  return packetOf(wt, id);
};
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
  assert.ok(p.includes('keeps notes.') && p.includes('TESTS-MARK') && p.includes('TASK-ONE-MARK') && p.includes('# Code design standard') && p.includes('# Testing standard') && !p.includes('# Test operations standard'));
  assert.ok(p.includes('## Rule `research` · Research'));
  assert.ok(!p.includes('Not included here') && !p.includes('This is a re-review'));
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
  assert.ok(!p.includes('keeps notes.') && !p.includes('TESTS-MARK') && !p.includes('# Code design standard') && !p.includes('# Testing standard') && p.includes('Earlier findings') && p.includes('Not included here'));
  assert.match(p, /### Standards \(not included\)\n\n- `govkit standard code-design`/);
}));

test('re-review: a fresh reviewer is due when over half of the Meaning changed; the packet says first review again', () => inRepo(repo => {
  const wt = planned(repo);
  findings(wt, 'plan-review');
  sendBack(wt, replaceMeaning, true, undefined, 'fresh reviewer: over half the meaning is replaced');
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.match(p, /^# Inputs\n\nThis is a first review again: more than half of the Meaning changed since the earlier review, which read everything at [0-9a-f]+\. Review everything\./);
  assert.ok(p.includes('keeps notes.') && p.includes('TESTS-MARK') && p.includes('# Code design standard') && p.includes('# Testing standard') && !p.includes('# Test operations standard'));
  const research = load(kitRoot).rules.find(r => r.id === 'research').fields.Statement;
  assert.ok(p.includes(research), 'the full packet carries the current research rule body');
  assert.ok(!p.includes('Earlier findings') && !p.includes('Not included here') && !p.includes('unchanged since entry'));
  fillFile(join(drafts(wt), 'plan-ledger.plan-review.md'));
  assert.throws(() => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}), e => /^needs-independent \(stop\)/.test(e.message) && /over half of the Meaning was replaced/.test(e.message));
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

test('delivery disposition: tasks: the plan review\'s notes, and after a delivery review with findings its lines to fix, are in the packet', () => inRepo(repo => {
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
  const repair = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open').map(f => `${f.entry}.${f.n}=1`);
  assert.ok(repair.length, 'the delivery finding is open');
  settleOpen(wt, 'delivery');
  route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: repair});
  start(ctx(wt), {action: 'execute', ...P});
  const again = handed(wt, 'tasks', {tasks: '1'});
  assert.match(again, /### Delivery review entry \d+: the lines to fix\n\n- \[corrected\] a finding · touches: delivery · why: done in the test\n/);
}));

test('re-review: a second delivery review gets the earlier findings, the diff since without the plan, the new evidence and the changed files', () => inRepo(repo => {
  const wt = planned(repo), first = redelivered(wt, fixTask);
  assert.ok(first.includes('### Evidence entry') && first.includes('### Range') && first.includes('### Diff stat') && first.includes('keeps notes.') && first.includes('# Code design standard') && first.includes('# Testing standard') && !first.includes('# Test operations standard') && !first.includes('This is a re-review'));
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
  assert.ok(p.includes('`govkit standard testing`') && !p.includes('# Code design standard') && !p.includes('# Testing standard') && p.includes('unchanged since entry'));
  assert.match(p, /### Standards \(not included\)\n\n- `govkit standard code-design`/);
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
  assert.ok(prompt.includes(` Commit nothing in the change worktree. ${sizeOf(p, files)} When you are done`) && prompt.includes(`It is in ${files.length} parts: read ${files[0]}, `), prompt);
  writeResult(wt, r.id); handWait(ctx(wt, {launcher: l}), {id: r.id});
  assert.ok(files.every(f => !existsSync(f)) && existsSync(join(dir, 'packet.md')), 'the part files go when the hand is taken');
}));

test('packet: the research rule is carried whole for research and a first plan review, and named elsewhere', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo);
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = packetOf(repo, hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'}).id);
  assert.ok(r.includes('## Rule `research` · Research') && !r.includes('Not included here'));
  rmSync(join(repo, '.govkit', 'hand'), {recursive: true});
  const wt = planned(repo, undefined, true);
  passReview(wt); start(ctx(wt), {action: 'execute', ...P});
  const t = handed(wt, 'tasks', {tasks: '1'});
  assert.ok(!t.includes('## Rule `research`') && !t.includes('already holds') && /## Not included here\n\n- \*\*Research\*\*[^\n]*`govkit rule research` prints it\./.test(t));
  assert.equal(count(t, /^kind: evidence$/gm), 1);
}));

test('wait: a cost of 0 prints no cost figure, only that the launcher reported none', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo, {inspect: {out: {Status: 'idle', LastUsage: {CostUsd: 0}}}});
  writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l}), {name: 'p1', unit: 'research'});
  writeResult(repo, r.id, {summary: 'REPORT-MARK', outcome: 'answered'});
  const out = handWait(ctx(repo, {launcher: l}), {id: r.id}).output;
  assert.ok(out.includes('cost: not reported by the launcher\n') && !/cost: 0/.test(out));
}));

test('wait: when the launcher reports no cost, the worker\'s session log gives it, and says so; with no log, not reported', () => inRepo(repo => {
  const dir = begin(repo), {l} = fakeResearch(repo, {inspect: {out: {Status: 'idle', LastUsage: {CostUsd: 0}}}});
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
  assert.match(short, /## What will be handed\n\n- tasks 1, 2, each with a worker in its Where line\n- Hand it: govkit hand p1 --unit tasks --tasks 1,2\n/);
  assert.match(short, /## When it returns[\s\S]*Take a route: /);
  assert.ok(!short.includes('## The plan as it stands') && !short.includes('## Requirements now'));
  assert.ok(start(ctx(wt), {action: 'execute', ...P, full: true}).output.includes('## The plan as it stands'));
  // hand without a start stays allowed
  const {l} = fake();
  assert.ok(hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: [1, 2]}).id);
}));

test('start: an execute with a task done here prints as before', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, HPLAN().replace('Where: a worker', 'Where: here')); passReview(wt);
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

test('C sessions: planning and open rename the calling session; a hand-over is independent, titled by role, and runs in the change\'s one workspace after open', async () => { const svc = await service(); inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env}, {l, calls} = fakeResearch(repo, {'agent update': {out: {}}, 'agent detach': {out: {}}});
  const s = start(ctx(repo, {launcher: l, env}), {action: 'planning', name: 'p1'});
  assert.match(s.output, /^session: renamed to main · p1$/m);
  assert.deepEqual(calls().find(c => c[0] === 'agent' && c[1] === 'update'), ['agent', 'update', 'me', '--name', 'main · p1']);
  writeFileSync(join(drafts(repo), 'research.question.md'), question(1, 'Q1'));
  const r = hand(ctx(repo, {launcher: l, env}), {name: 'p1', unit: 'research'});
  // Started from inside a session without --wait, the worker is started with the notice to that session and is not detached: a detached one gives no notice.
  assert.equal(svc.requests().length, 1);
  assert.match(svc.requests()[0].url, /callerAgentId=me$/);
  assert.equal(JSON.parse(svc.requests()[0].body).params.arguments.notifyOnFinish, true);
  assert.ok(!calls().some(c => c[0] === 'agent' && c[1] === 'detach'), 'not detached');
  assert.ok(!calls().some(c => c[0] === 'run'), 'not started a second time by the plain start');
  assert.match(r.output, /^session: n1$/m);
  assert.equal(handJson(repo, r.id).notice, true);
  assert.equal(JSON.parse(svc.requests()[0].body).params.arguments.workspaceId, 'primary');
  assert.ok(!calls().some(c => c[0] === 'workspace' && c[1] === 'create'), 'no change workspace before open');
  assert.match(r.output, /^workspace: primary checkout \(primary\)$/m);
  const none = start(ctx(repo, {launcher: fake().l}), {action: 'planning', name: 'p1'});
  assert.ok(!none.output.includes('session:'), 'no session id, no rename line');
  rateStartingItems(ctx(repo), 'p1');
  const o = openChange(ctx(repo, {launcher: l, env}), {name: 'p1', items: 'alpha'});
  assert.match(o.output, /^workspace: p1 \(w1\)$/m);
  assert.match(o.output, /^The change's workspace is p1; this session cannot be moved into it and stays where it is/m);
  // A host that cannot name the session a command runs in (plain pi) has no session to rename, whatever its environment holds.
  const bad = start(ctx(o.worktree, {launcher: {kind: 'cli', cli: 'pi'}, env}), {action: 'planning', name: 'p1'});
  assert.ok(!/^session: /m.test(bad.output));
}); });

test('C sessions at the yes: the caller is not renamed planning and is told the planner; the planner it started opens the change in its own folder and is not told it stays where it is', () => inRepo(repo => {
  seed(repo);
  const {l, calls} = fake({'agent update': {out: {}}, 'agent detach': {out: {}}}), me = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const d = join(repo, '.govkit', 'drafts', 'plan-p1');
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(d, 'item.alpha.md'), itemBody()); fillFile(join(d, 'governance-ledger.approval.md'));
  rateStartingItems(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'low', 'reach', 'low']);
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', check: true});
  const out = route(ctx(repo, {launcher: l, env: me}), {action: 'planning', name: 'p1', route: 'intent approved and planning', owner: 'yes'}).output;
  assert.ok(!calls().some(c => c[0] === 'agent' && c[1] === 'update' && c[2] === 'me'), 'the caller is not renamed');
  assert.match(out, /^planner: planning · p1 \(session a1\)/m);
  const wt = join(repo, '.govkit', 'worktrees', 'p1');
  const o = openChange(ctx(wt, {launcher: l, env: {GOVKIT_SESSION: 's2', PASEO_AGENT_ID: 'a1'}}), {name: 'p1', items: 'alpha'});
  assert.equal(o.worktree, wt);
  assert.doesNotMatch(o.output, /stays where it is/, 'the planner already sits in the change\'s workspace');
}));

test('C after open a hand-over starts in the change\'s workspace, found and not made again; with the notice refused, the worker is detached as before and a failed detach is said', async () => { const svc = await service({status: 403, text: 'no'}); inRepo(repo => {
  const wt = planned(repo); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  const env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me', ...svc.env};
  const {l, calls} = fake({'workspace ls': {out: [{workspaceId: 'wX', name: 'p1', cwd: wt}]}, 'agent detach': {err: 'nope', code: 1}});
  const r = hand(ctx(wt, {launcher: l, env}), {...P, unit: 'tasks', tasks: '1'});
  const run = calls().find(c => c[0] === 'run');
  assert.equal(run[run.indexOf('--workspace') + 1], 'wX');
  assert.ok(!calls().some(c => c[0] === 'workspace' && c[1] === 'create'));
  assert.match(r.output, /^not detached: .*\(nope\)$/m);
  assert.equal(handJson(wt, r.id).notice, false, 'the refusal is recorded');
  assert.match(handJson(wt, r.id).noticeWhy, /refused the call \(HTTP 403/);
}); });

// ---- the routes start the reviewer that is due, and refuse a step whose worker is out (task 5 of session-orchestration)
const ME = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
const runs = calls => calls().filter(c => c[0] === 'run');
// The plan opened and written up to its `plan written` route, which is taken by the caller. Returns the worktree.
function readyToWrite(repo, review) {
  begin(repo); start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo), 'p1');
  return openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: HPLAN(review)}).worktree;
}
const planWritten = (wt, extra) => checked(ctx(wt, extra), {action: 'planning', ...P, route: 'plan written', owner: 'the meaning, yes'});
const handDirs = wt => { try { return readdirSync(join(wt, '.govkit', 'hand')); } catch { return []; } };

test('route starts the plan review when a fresh reviewer is due, and says what to do when it is back', () => inRepo(repo => {
  const wt = readyToWrite(repo, 'review'), {l, calls} = fake();
  const out = planWritten(wt, {launcher: l, env: ME}).output;
  assert.equal(runs(calls).length, 1, 'one reviewer started');
  const [id] = handDirs(wt), h = handJson(wt, id);
  assert.equal(h.unit, 'plan-review'); assert.equal(h.session, 'me'); assert.equal(h.state, 'running');
  assert.match(out, /^the plan review, by a fresh reviewer was handed:$/m);
  assert.ok(out.includes(`handed: ${id}`));
  assert.match(out, /When the review is back .*run govkit next p1.*routes: passed/);
  assert.ok(!/Its card is as printed earlier|started plan-review for .* again/.test(out), 'the session is not said to have been shown the review card');
  assert.match(out, /was not shown the review's card/);
  assert.ok(!out.includes('Run: govkit start plan-review'), 'the next command is replaced by what the route started');
}));

test('route starts the reviewer for held work', () => inRepo(repo => {
  const wt = readyToWrite(repo, 'review'), {l, calls} = fake();
  hold(ctx(wt), {name: 'p1', owner: 'yes, but hold it'});
  planWritten(wt, {launcher: l, env: ME});
  assert.equal(runs(calls).length, 1, 'one reviewer started');
  const dirs = handDirs(wt); assert.equal(dirs.length, 1, 'no task is handed');
  assert.equal(handJson(wt, dirs[0]).unit, 'plan-review');
}));

test('route starts nothing for a plan review the planner makes in its own context, and prints the next command', () => inRepo(repo => {
  const wt = readyToWrite(repo, 'check'), {l, calls} = fake();
  const out = planWritten(wt, {launcher: l, env: ME}).output;
  assert.equal(runs(calls).length, 0); assert.deepEqual(handDirs(wt), []);
  assert.match(out, /govkit start plan-review p1/);
}));

test('route starts nothing, and names the command, with no launcher, outside a session, or when the start fails; the route stands', () => {
  inRepo(repo => {
    const wt = readyToWrite(repo, 'review');
    const out = planWritten(wt, {env: ME}).output;
    assert.match(out, /^commit: /m);
    assert.match(out, /is due, and it is not started from here \(this call has no launcher\); run: govkit hand p1 --unit plan-review/);
    assert.deepEqual(handDirs(wt), []);
  });
  inRepo(repo => {
    const wt = readyToWrite(repo, 'review'), {l, calls} = fake();
    const out = planWritten(wt, {launcher: l, env: {GOVKIT_SESSION: 's1'}}).output;
    assert.match(out, /not inside a session/); assert.match(out, /run: govkit hand p1 --unit plan-review/);
    assert.equal(runs(calls).length, 0);
  });
  inRepo(repo => {
    const wt = readyToWrite(repo, 'review'), {l, calls} = fake({run: {err: 'no room', code: 1}});
    const out = planWritten(wt, {launcher: l, env: ME}).output;
    assert.match(out, /^commit: /m);
    assert.match(out, /was not started: .*could not be started.*; the route stands; run: govkit hand p1 --unit plan-review/);
    assert.ok(runs(calls).length >= 1); assert.deepEqual(handDirs(wt), [], 'no hand-over is left behind');
    assert.match(git(wt, 'log', '-1', '--format=%s').trim(), /^planning: plan written/);
  });
});

test('route starts no second reviewer when it is taken again after it was cut short, and a route that is no longer next is refused', () => inRepo(repo => {
  const wt = readyToWrite(repo, 'review'), {l, calls} = fake(), c = {launcher: l, env: ME};
  assert.throws(() => planWritten(wt, {...c, beforeBranchCommit() { throw new Error('cut short'); }}), e => /^commit-failed/.test(e.message));
  assert.equal(runs(calls).length, 0, 'nothing is started before the commit on the branch');
  const out = planWritten(wt, c).output;
  assert.match(out, /was handed:/); assert.equal(runs(calls).length, 1);
  assert.throws(() => planWritten(wt, c), e => /not-started|not-next|no-such|earlier/.test(e.message));
  assert.equal(runs(calls).length, 1, 'still one reviewer');
}));

// The plan written and passed on the fixture plan (its proof is real), the work done in the worktree and the execute action started with its evidence filled in;
// `worker` is the evidence's worker ("this session" makes a fresh delivery review due).
function deliverable(repo, worker, plan) {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo, plan ? {plan} : undefined); passPlanReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\n');
  const file = join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md');
  fillFile(file, {extra: {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker}});
  writeFileSync(file, readFileSync(file, 'utf8').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  return wt;
}
test('route starts the delivery review, after its mechanical check, when a fresh session is due, and otherwise prints the next command', () => {
  inRepo(repo => {
    const wt = deliverable(repo, 'this session'), {l, calls} = fake();
    const out = route(ctx(wt, {launcher: l, env: ME}), {action: 'execute', ...P, route: 'delivered'}).output;
    assert.equal(runs(calls).length, 1);
    const [id] = handDirs(wt), h = handJson(wt, id);
    assert.equal(h.unit, 'delivery-review'); assert.equal(h.session, 'me');
    assert.match(out, /^the delivery review, by a fresh reviewer was handed:$/m);
    assert.match(out, /When the review is back .*routes: passed/); assert.match(out, /was not shown the review's card/);
    assert.ok(!out.includes('Run: govkit start delivery-review'));
  });
  inRepo(repo => {
    const wt = deliverable(repo, 'w1 · test'), {l, calls} = fake();
    const out = route(ctx(wt, {launcher: l, env: ME}), {action: 'execute', ...P, route: 'delivered'}).output;
    assert.equal(runs(calls).length, 0, out); assert.deepEqual(handDirs(wt), []);
    assert.match(out, /govkit start delivery-review p1/);
  });
  inRepo(repo => {
    const wt = deliverable(repo, 'this session');
    const out = route(ctx(wt), {action: 'execute', ...P, route: 'delivered'}).output;
    assert.match(out, /^commit: /m); assert.match(out, /a fresh reviewer, if one is due, is not started from here \(this call has no launcher\)/);
    assert.deepEqual(handDirs(wt), []);
  });
});

test('route never hands tasks: after the plan review passes, no worker starts and the next command is printed', () => inRepo(repo => {
  const wt = planned(repo, 'review'), {l, calls} = fake();
  start(ctx(wt, {launcher: l, env: ME}), {action: 'plan-review', ...P});
  fill(join(drafts(wt), 'plan-ledger.plan-review.md'), {reviewer: 'same context · model unknown'});
  let out; try { out = route(ctx(wt, {launcher: l, env: ME}), {action: 'plan-review', ...P, route: 'passed', owner: 'test: the planner reviews it'}).output; } catch (e) { out = e.message; }
  assert.equal(runs(calls).length, 0); assert.deepEqual(handDirs(wt), []);
  assert.ok(!/execute .*handed|tasks-/.test(out));
}));

test('route refused while a worker handed for its action is out; blocked, findings and withdrawn stop that worker first', () => inRepo(repo => {
  const wt = deliverable(repo, 'w1 · test', PLAN('p1').replace('Where: here', 'Where: a worker')), {l, calls} = fake({stop: {out: {}}}), c = ctx(wt, {launcher: l, env: ME});
  const t = hand(c, {...P, unit: 'tasks', tasks: '1'});
  assert.equal(handJson(wt, t.id).state, 'running');
  const before = git(wt, 'rev-parse', 'HEAD').trim();
  assert.throws(() => route(c, {action: 'execute', ...P, route: 'delivered'}), e => /^worker-out \(stop\): delivered is refused: the worker tasks-\S+ \(tasks\) handed for execute is still out/.test(e.message));
  // A second worker out for the same action: the refusal names both.
  const copy = join(wt, '.govkit', 'hand', 'tasks-20261209000000');
  mkdirSync(copy); writeFileSync(join(copy, 'hand.json'), JSON.stringify({...handJson(wt, t.id), id: 'tasks-20261209000000'}));
  assert.throws(() => route(c, {action: 'execute', ...P, route: 'delivered'}), e => e.message.includes(t.id) && e.message.includes('tasks-20261209000000') && /2 workers handed for execute are still out/.test(e.message));
  rmSync(copy, {recursive: true});
  assert.equal(git(wt, 'rev-parse', 'HEAD').trim(), before, 'nothing was committed');
  assert.ok(existsSync(join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md')), 'the draft is still there');
  fillFile(join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md'), {open: true});
  const out = route(c, {action: 'execute', ...P, route: 'findings', owner: 'test: the planner gives the step up'}).output;
  assert.match(out, /^stopped the worker tasks-\S+ \(tasks\) handed for execute: /m);
  assert.ok(calls().some(x => x[0] === 'stop'), 'the worker was interrupted');
  const h = handJson(wt, t.id);
  assert.equal(h.state, 'failed'); assert.match(h.why, /^stopped: /); assert.ok(h.ref);
  assert.ok(!calls().some(x => x[0] === 'agent' && x[1] === 'archive'), 'its session is left open');
}));

test('re-review: a plan reviewed before the owner is asked: the packet says it is not yet approved, and reads nothing in it as approved', () => inRepo(repo => {
  const wt = toMeaning(repo);
  start(ctx(wt), {action: 'planning', ...P}); draftPlan(ctx(wt), {...P, items: 'alpha'});
  writeFileSync(join(draftsIn(wt), 'plan.md'), PLAN().replace(/^Review: .*\nWhy: .*/m, 'Risk: middle: it changes a file others read\nOpenness: low: one clear way\nReach: low: one file')
    .replaceAll('Where: here', 'Where: a worker').replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered'));
  route(ctx(wt), {action: 'planning', ...P, route: 'plan written'});
  start(ctx(wt), {action: 'plan-review', ...P, fresh: true});
  const p = handed(wt, 'plan-review');
  assert.match(p, /Not yet approved: this plan is reviewed before the owner is asked/);
  assert.doesNotMatch(p, /Unchanged since its approval: yes/);
}));

// ---- atomic task lifecycle: the next task or group the command names (plan atomic-task-slicing)
const GTASK = (n, o = {}) => `### ${n}. Small job ${n}

Realizes: Notes can be searched
Write: \`new: notes.md\`
Read: \`README.md\`
Mechanical: ${o.mechanical ?? 'ineligible: it needs judgment about the wording'}
- ${n}.1 new: \`notes.md\`: it changes
Proof: \`test -f README.md\` prints ok
Where: ${o.where ?? 'a worker'}
Profile: ${o.profile ?? 'executor: it needs care'}

`;
const GTPLAN = (...tasks) => `# Plan: p1

Items: alpha

## Tasks

${tasks.join('')}`;
const groupTasks = (...tasks) => parsePlan(GTPLAN(...tasks)).tasks;

test('atomic task lifecycle: an eligible task is named alone, before the next eligible task', () => {
  const g = leadingWorkerTasks(groupTasks(
    GTASK(1, {mechanical: 'eligible', profile: 'cheap-executor: one mechanical edit'}),
    GTASK(2, {mechanical: 'eligible', profile: 'cheap-executor: one mechanical edit'}),
    GTASK(3)));
  assert.deepEqual(g.tasks.map(t => t.n), [1], 'the eligible task goes alone');
  assert.equal(g.remaining, true, 'the task after it still remains');
});

test('atomic task lifecycle: an ordinary contiguous same-profile group is still batched', () => {
  const g = leadingWorkerTasks(groupTasks(GTASK(1), GTASK(2), GTASK(3, {profile: 'strong-architect: final wording'})));
  assert.deepEqual(g.tasks.map(t => t.n), [1, 2]);
  assert.equal(g.remaining, true);
  assert.deepEqual(leadingWorkerTasks(groupTasks(GTASK(1), GTASK(2))).tasks.map(t => t.n), [1, 2]);
});

test('atomic task lifecycle: a task the planner does here is left out of the group it prints', () => {
  const g = leadingWorkerTasks(groupTasks(GTASK(1, {where: 'here: one small correction'}), GTASK(2), GTASK(3)));
  assert.deepEqual(g.tasks.map(t => t.n), [2, 3], 'the planner-only task is not handed to a worker');
  assert.deepEqual(leadingWorkerTasks(groupTasks(GTASK(1, {where: 'here: one small correction'}))).tasks, []);
});

// ---- atomic mixed execute: the command that prints the next hand names the eligible worker task beside planner-only work, and never
// hands a task across work the planner has yet to do (plan atomic-task-slicing, task 2.5).
const MX = (n, o = {}) => `### ${n}. Small job ${n}

Realizes: Notes can be searched

Write: \`new: notes.md\`

Read: \`README.md\`

Mechanical: ${o.mechanical ?? 'ineligible: it needs judgment about the wording'}

- ${n}.1 new: \`notes.md\`: it changes
Proof: \`test -f README.md\` prints ok
Where: ${o.where ?? 'a worker'}
Profile: ${o.profile ?? 'executor: it needs care'}
`;
const MIXED = first => HPLAN().replace(/## Tasks[\s\S]*$/, `## Tasks

### Tests

- none, because this is a fixture.

### Documentation

- none, because no user-facing text changes.

${first === 'worker' ? MX(1, {mechanical: 'eligible', profile: 'cheap-executor: one mechanical edit'}) : MX(1, {where: 'here: one small correction'})}
${first === 'worker' ? MX(2, {where: 'here: one small correction'}) : MX(2, {mechanical: 'eligible', profile: 'cheap-executor: one mechanical edit'})}
`);

test('correction compatibility: atomic mixed execute: the next eligible worker task is recommended beside a later planner-only task', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, MIXED('worker')); passReview(wt);
  const out = start(ctx(wt), {action: 'execute', ...P}).output;
  assert.match(out, /govkit hand p1 --unit tasks --tasks 1\n/, 'the eligible worker task is the next hand, named on its own');
  assert.doesNotMatch(out, /--tasks 1,2/, 'the planner-only task that follows is not grouped with it');
  assert.ok(out.includes('## The plan as it stands'), 'mixed work keeps the full card');
}));

test('atomic mixed execute: a worker task after planner work is not handed across it', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, MIXED('here')); passReview(wt);
  const out = start(ctx(wt), {action: 'execute', ...P}).output;
  assert.doesNotMatch(out, /govkit hand p1 --unit tasks/, 'no worker task is handed before the planner work before it is done');
  assert.ok(out.includes('## The plan as it stands'), 'mixed work keeps the full card');
}));

// ---- correction evidence guard: each repair hand gets its own linked lines and its approved assignment, and no planner-only task.
const failHand = (wt, id) => {
  const f = join(wt, '.govkit', 'hand', id, 'hand.json');
  writeFileSync(f, JSON.stringify({...JSON.parse(readFileSync(f, 'utf8')), state: 'failed', why: 'not run in this test'}));
};
// Two repair tasks: task 1 is handed to a worker, task 2 is the planner's own work.
const REPAIR_MIXED = HPLAN()
  .replace(/Where: a worker(\n?)$/, 'Where: here$1')
  .replace('Mechanical: ineligible: the find command needs judgment about its wording', 'Mechanical: eligible\nProfile: cheap-executor: a mechanical edit a command proves');
test('correction evidence guard: an ordinary and a loop repair hand carry only their task\'s own lines, keep the assignment, and refuse the planner-only task', () => inRepo(repo => {
  const wt = planned(repo, undefined, false, REPAIR_MIXED); passReview(wt);
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'search.txt'), 'SEARCH\n'); writeFileSync(join(wt, 'README.md'), 'README\n');
  const evidence = join(drafts(wt), 'plan-ledger.evidence.md');
  fillFile(evidence, {extra: {summary: 'ONE-EVIDENCE', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(evidence, readFileSync(evidence, 'utf8').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const one = parseLedger(readFileSync(evidence, 'utf8')).entries[0].raw;
  writeFileSync(evidence, appendEntry(readFileSync(evidence, 'utf8'), one.replace(/^task: .*$/m, 'task: 2').replace(/^summary: .*$/m, 'summary: TWO-EVIDENCE')));
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P});
  const review = join(drafts(wt), 'plan-ledger.delivery-review.md'); fillFile(review);
  writeFileSync(review, readFileSync(review, 'utf8').replace('## Findings\nFilled in.',
    '## Findings\n- [open] REPAIR-ONE-MARK the search fix · evidence: the check · touches: delivery\n- [open] REPAIR-TWO-MARK the notes fix · evidence: the check · touches: delivery'));
  route(ctx(wt), {action: 'delivery-review', ...P, route: 'findings', owner: 'test: the planner reviews it'});
  start(ctx(wt), {action: 'planning', ...P});
  const ids = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open').map(f => `${f.entry}.${f.n}`);
  assert.deepEqual(ids.length, 2);
  for (const ref of ids) settle(ctx(wt), {name: 'p1', ref, status: 'corrected', touches: 'delivery', why: 'the mapped repair was not made'});
  route(ctx(wt), {action: 'planning', ...P, route: 'delivery corrected', disposition: [`${ids[0]}=1`, `${ids[1]}=2`]});
  start(ctx(wt), {action: 'execute', ...P});
  const x = ctx(wt, {launcher: fake().l});
  // The ordinary hand of task 1: its own line only, under the assignment the plan pins for it.
  const ordinary = hand(x, {...P, unit: 'tasks', tasks: '1'}).id, op = packetOf(wt, ordinary);
  assert.match(op, /REPAIR-ONE-MARK/); assert.doesNotMatch(op, /REPAIR-TWO-MARK/, 'the other repair line is not in this packet');
  assert.match(op, /The pinned terms of task 1[\s\S]*Write: [^\n]*README\.md/, 'the approved assignment is given unchanged');
  failHand(wt, ordinary);
  // The loop's own hand of task 1: the same one line, not the other task's.
  const looped = hand(x, {...P, unit: 'tasks', loop: {run: 'loop-repair', task: 1, attempt: 1, profile: 'cheap-executor'}}).id, lp = packetOf(wt, looped);
  assert.match(lp, /REPAIR-ONE-MARK/); assert.doesNotMatch(lp, /REPAIR-TWO-MARK/, 'the loop packet carries only its own repair line');
  failHand(wt, looped);
  // Task 2 is the planner's own work: neither hand may take it.
  assert.throws(() => hand(x, {...P, unit: 'tasks', loop: {run: 'loop-repair', task: 2, attempt: 1, profile: 'cheap-executor'}}), e => e instanceof Refusal && /^(planner-only|not-eligible|hand-not-allowed) \(/.test(e.message), 'the loop hand cannot take a planner-only task');
  assert.throws(() => hand(x, {...P, unit: 'tasks', tasks: '2'}), e => e instanceof Refusal && /^(planner-only|not-eligible|hand-not-allowed) \(/.test(e.message), 'the ordinary hand cannot take a planner-only task');
}));

// ---- hold and release (plan delivery-check-coordination, task 5): the completed check and the passing review stand while
// nothing they judged has changed, and a substantive change still takes them away.
test('coordination: hold continuity — a hold and its release keep the completed check and the passing review, and a substantive change still invalidates them', () => inRepo(repo => {
  // One task, whose proof the delivered file satisfies: the check has a passed proof and no flag.
  const plan = HPLAN().replace('`test -f search.txt` shows the file', '`test -f alpha.txt` shows the file').replace(/### 2\. Do more[\s\S]*$/, '');
  const wt = planned(repo, undefined, false, plan);
  passReview(wt); delivered(wt);
  const c = ctx(wt);
  start(c, {action: 'delivery-review', ...P});
  fill(join(drafts(wt), 'plan-ledger.delivery-review.md'));
  route(c, {action: 'delivery-review', ...P, route: 'passed', owner: 'test: the planner reviews it'});
  const held = deliverCheckCommand(c, {name: 'p1'}).dc;
  assert.ok(['passed', 'none declared'].includes(held.state), `the delivery check of this code completed: ${held.state}`);
  const base = reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit, esOf = () => parseLedger(readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8')).entries;
  const before = needsFresh(wt, {name: 'p1', es: esOf(), dc: held, base});
  assert.ok(!before.missing, `the completed check is current before the hold: ${JSON.stringify(before)}`);
  // The owner holds the work and lets it go again: two commits, the same tree, so nothing reviewed has changed.
  hold(c, {name: 'p1', owner: 'stop for a day'});
  hold(c, {name: 'p1', go: true, owner: 'go ahead now'});
  const after = needsFresh(wt, {name: 'p1', es: esOf(), dc: held, base});
  assert.ok(!after.missing, `the completed check is not lost by a hold and release: ${JSON.stringify(after)}`);
  assert.deepEqual(after, before, 'a hold and its release alone change nothing the review is judged by');
  // A substantive change to reviewed inputs still invalidates the check.
  writeFileSync(join(wt, 'alpha.txt'), 'CHANGED-AFTER-THE-REVIEW\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a substantive change');
  assert.equal(needsFresh(wt, {name: 'p1', es: esOf(), dc: held, base}).missing, true, 'a changed input needs a check of its own');
}));

test('re-review decision surfaces: at most half of a revised meaning in context stays bounded and allows a same-context pass', () => inRepo(repo => {
  const wt = planned(repo);
  findings(wt, 'plan-review');
  sendBack(wt, fixMeaning, true);
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.match(p, /^# Inputs\n\nThis is a re-review,/);
  assert.ok(!p.includes('Review everything.') && !p.includes('# Code design standard') && !p.includes('# Testing standard') && p.includes('Earlier findings'));
  assert.match(p, /### Standards \(not included\)\n\n- `govkit standard code-design`/);
  fillFile(join(drafts(wt), 'plan-ledger.plan-review.md'));
  assert.match(route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}).output, /^commit: /);
}));

test('re-review decision surfaces: a revision beyond the findings is fresh in the ask, the packet and the verdict', () => inRepo(repo => {
  const wt = planned(repo);
  findings(wt, 'plan-review');
  sendBack(wt, fixMeaning, true, undefined, 'fresh reviewer: the revision goes beyond the findings');
  start(ctx(wt), {action: 'plan-review', ...P});
  const p = handed(wt, 'plan-review');
  assert.match(p, /^# Inputs\n\nA fresh reviewer reviews this plan whole, because the revision goes beyond the earlier findings: the revision goes beyond the findings\. Review everything\./);
  assert.ok(p.includes('keeps notes.') && p.includes('TASK-ONE-MARK') && p.includes('# Code design standard') && p.includes('# Testing standard') && !p.includes('# Test operations standard') && !p.includes('This is a re-review'));
  fillFile(join(drafts(wt), 'plan-ledger.plan-review.md'));
  assert.throws(() => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}), e => /^needs-independent \(stop\)/.test(e.message) && /re-check line asks for a fresh reviewer/.test(e.message));
}));

test('raised simple plan-review packet: the item yes is not a plan approval, and the first review is fresh and whole', () => inRepo(repo => {
  const rated = PLAN().replace(/^Review: .*\nWhy: .*/m, 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file')
    .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker')
    .replace(/## Executive summary\n\n- A sample\.\n\n/, '');
  const {wt} = planSimple(repo, {plan: rated});
  level(ctx(wt), {name: 'p1', words: ['reach', 'high'], why: 'it touches the store too'});
  const started = start(ctx(wt), {action: 'plan-review', ...P}).output;
  assert.match(started, /the plan review, at the level [a-z]+, by a fresh reviewer/);
  const p = handed(wt, 'plan-review');
  assert.match(p, /Not yet approved: the work left the simple path after the plan was recorded, and the owner's yes to what is wanted is not an approval of this plan\./);
  assert.ok(!p.includes('The owner approved this plan in entry'));
  assert.match(p, /The plan's ratings, each with its reason\./);
  assert.ok(p.includes('- **Choice:** plain grep.') && p.includes('# Code design standard') && p.includes('# Testing standard') && !p.includes('# Test operations standard'), 'the raised simple plan gets the whole first-review packet');
  fillFile(join(drafts(wt), 'plan-ledger.plan-review.md'));
  assert.throws(() => route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'}), e => /^needs-independent \(stop\)/.test(e.message) && /first review is by a fresh reviewer/.test(e.message));
}));


// ---- pure re-review packet diff, finding and cost text over plain data.
test('pure packet diff section: heading names both ends, diff is fenced, no changes is said', () => {
  const d = packetDiffSection({from: 'aaaaaaa', to: 'bbbbbbb', diff: '--- a/x\n+++ b/x\n+new'});
  assert.equal(d.heading, 'Diff since the earlier review (aaaaaaa..bbbbbbb)');
  assert.match(d.body, /^`{4}diff\n--- a\/x\n\+\+\+ b\/x\n\+new\n`{4}$/);
  assert.deepEqual(packetDiffSection({from: 'a', to: 'b', diff: ''}), {heading: 'Diff since the earlier review (a..b)', body: 'no changes'});
});

test('pure finding section: newest entry gives finding lines, earlier entries are named, empty says none', () => {
  const entry = (number, route, body) => ({number, body, header: [{key: 'kind', value: 'plan-review'}, {key: 'route', value: route}]});
  const last = entry(5, 'findings', 'kind: plan-review\n- [open] FIVE · evidence: x\n- [note] NOTE · evidence: y\n');
  const earlier = [entry(2, 'findings', ''), entry(3, 'passed', ''), last];
  assert.deepEqual(settledFindings(earlier, last), [
    'Entry 5 (findings):',
    '- [open] FIVE · evidence: x',
    '- [note] NOTE · evidence: y',
    '',
    'The findings of the earlier entries 2, 3 were settled before entry 5.',
  ]);
  assert.deepEqual(settledFindings([last], last), ['Entry 5 (findings):', '- [open] FIVE · evidence: x', '- [note] NOTE · evidence: y']);
  const empty = entry(4, 'passed', 'kind: plan-review\n');
  assert.deepEqual(settledFindings([empty], empty), ['Entry 4 (passed):', 'no finding lines']);
});

test('pure cost text: launcher cost wins, zero reports none, session log prices or says unpriced, no log reports none', () => {
  assert.equal(costLine('$0.25', {tokens: {}}), 'cost: $0.25');
  assert.equal(costLine(null, null), 'cost: not reported by the launcher');
  assert.equal(costLine(null, {cost: 0.5, model: 'm', tokens: {input: 11, cacheWrite: 2, cacheRead: 3, output: 7}}),
    'cost: $0.50 (from the session log: 11 in, 2 cache-write, 3 cache-read, 7 out)');
  assert.equal(costLine(null, {cost: null, model: 'none-priced', tokens: {input: 1, cacheWrite: 0, cacheRead: 0, output: 2}}),
    'cost: unpriced, no price for none-priced (from the session log: 1 in, 0 cache-write, 0 cache-read, 2 out)');
  assert.equal(costLine(null, {cost: null, model: '', tokens: {input: 0, cacheWrite: 0, cacheRead: 0, output: 0}}),
    'cost: unpriced, no price for the model (from the session log: 0 in, 0 cache-write, 0 cache-read, 0 out)');
});

test('pure meaning section of a re-review: moved meaning diff, wording-only reason with approved diff, or unchanged line', () => {
  const approved = {text: 'old', reasons: ['the reason']};
  let M = meaningReReview({meaningMoved: true, sinceMeaning: {text: '--- a\n+++ b\n-old\n+new'}, approved, meaningNow: 'new', meaningAtFrom: 'old', unapproved: false});
  assert.match(M.join('\n'), /The Meaning changed since the earlier review/);
  assert.match(M.join('\n'), /`{4}diff\n--- a\n\+\+\+ b\n-old\n\+new\n`{4}/);
  M = meaningReReview({meaningMoved: false, sinceMeaning: null, approved, meaningNow: 'new', meaningAtFrom: 'old', unapproved: false});
  const t = M.join('\n');
  assert.match(t, /Changed in wording only, as the planner says: the reason\. Judge that reason\./);
  assert.match(t, /Against the Meaning the owner last approved:/);
  assert.ok(!t.includes('Unchanged since its approval'));
  M = meaningReReview({meaningMoved: false, sinceMeaning: null, approved: {text: 'same', reasons: []}, meaningNow: 'same', meaningAtFrom: 'same', unapproved: false});
  assert.equal(M.join('\n'), 'Unchanged since its approval: yes.');
  M = meaningReReview({meaningMoved: false, sinceMeaning: null, approved: {text: 'same', reasons: []}, meaningNow: 'same', meaningAtFrom: 'same', unapproved: true});
  assert.equal(M.join('\n'), 'Unchanged since the earlier review; the owner has not approved it yet.');
});
