// `govkit hand`, `govkit hand wait`, `govkit status`, the workspaces of open and withdrawn, and the independent review at the route; on scratch
// repositories with a fake `paseo` in the OS temp folder. The real `paseo` and `pi` are never called.
// This file: a re-review bounded to what changed, packet parts, costs, follow-ups, sessions.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {hand, handWait, status, sizeOf, splitPacket} from '../../govkit/bin/lib/hand.mjs';
import {findingsOf, readLedger, settle} from '../../govkit/bin/lib/finding.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {git, fill as fillFile, seed, approveIntent, checked, openChange, route} from './fixtures.mjs';
import {made, fake, inRepo, ctx, fill, HPLAN, begin, question, planned, P, drafts, passReview, delivered, packetOf, skeleton, writeResult, cleanup, reviewDraft} from './hand-shared.mjs';

after(cleanup);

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
