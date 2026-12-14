// The action command at the intent stage: next, start planning, draft, the planning routes before `open`, the items commands,
// govkit.yaml, and the command line. On scratch repositories; no test starts a session.
// This file: corrections, findings, re-checks, follow-ups taken, rounds since the owner.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {next, start, open, draftPlan, itemsMoved, loopCommand} from '../../govkit/bin/lib/action.mjs';
import {executionPolicy} from '../../govkit/bin/lib/loop.mjs';
import {draft, items} from '../../govkit/bin/lib/items.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';
import {appendEntry, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {settle, list as listFindings, roundsSince} from '../../govkit/bin/lib/finding.mjs';
import {add as addFollowUp, set as setFollowUp} from '../../govkit/bin/lib/follow-up.mjs';
import {KIT, NOLAUNCH, firstLook, git, inRepo, built, ctx, refused, intentDir, read, edit, fill, seed, itemBody, writeItem, approveIntent, checked, openChange, route, toMeaning} from './fixtures.mjs';
import {seededIntent, openAndPlan, planSimple, passPlanReview, passDeliveryReview, execute, draftsIn, add} from './flow.mjs';
import {reviewBase} from '../../govkit/bin/lib/deliver.mjs';
import {level, hold} from '../../govkit/bin/lib/level.mjs';
import {reviewedPlan, writtenPlan, checkReviewedPlan, nextDecision, reviewedPlanRefusal, routesOfAction, routeNamed, routeWorkerOutRefusal, dispositionsOf, correctedTo} from '../../govkit/bin/lib/action.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {nextOf} from '../../govkit/bin/lib/action.mjs';
import {PLAN} from './fixtures.mjs';
import {plan, take, records, findingsOnDelivery} from './action-shared.mjs';

test('plan written with --unchanged records the reason and needs no owner; the next plan review quotes it', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  const wt = openAndPlan(repo), p = join(wt, 'plans/p1/plan.md'), args = {action: 'planning', name: 'p1', route: 'plan written'}, ledger = () => read(join(wt, 'plans/p1/ledger.md'));
  const findings = () => { start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}); fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'), {open: true}); route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'findings'}); };
  findings(); start(ctx(wt), {action: 'planning', name: 'p1'});
  writeFileSync(p, read(p).replace('plain grep', 'a plain grep'));
  refused('needs-owner', () => route(ctx(wt), args), 'owner-action');
  // a reason that is empty, holds a line break, or holds < or >, and both flags, are refused
  for (const bad of ['', '  ', 'two\nlines', 'the <hours> changed']) refused('bad-reason', () => route(ctx(wt), {...args, unchanged: bad}), 'retry-safe');
  refused('unchanged-refused', () => route(ctx(wt), {...args, unchanged: 'wording', owner: 'yes'}), 'retry-safe');
  // the finding is still open: no route past it; settled, the route is taken
  refused('open-findings', () => route(ctx(wt), {...args, unchanged: 'the Decisions wording is plainer'}), 'retry-safe');
  settle(ctx(wt), {name: 'p1', ref: '2.1', status: 'corrected', touches: 'meaning', why: 'worded again'});
  // the lines the owner approved from are not wording: each is refused, naming it
  for (const [from, to, line] of [['sync.', 'sync, and more.', 'Not included'], ['a test finds milk', 'a test finds bread', 'How each scenario is shown'], ['A sample.', 'Another sample.', 'Executive summary'], ['a long file is slow', 'a long file is very slow', 'Risks and assumptions']]) {
    const was = read(p); writeFileSync(p, was.replace(from, to));
    assert.throws(() => route(ctx(wt), {...args, unchanged: 'wording'}), e => e.message.startsWith('unchanged-refused (retry-safe): ') && e.message.includes(`"${line}"`) && e.message.includes('only in Decisions and Research relied on'), line);
    writeFileSync(p, was);
  }
  // taken: no owner, no approval entry, the reason in the commit's trailer
  assert.match(route(ctx(wt), {...args, unchanged: 'the Decisions wording is plainer'}).output, /\nthe Meaning was changed in wording only, as you say: the Decisions wording is plainer;/);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /Govkit-Route: plan written\n[\s\S]*Govkit-Meaning-Unchanged: the Decisions wording is plainer\n/);
  assert.equal([...ledger().matchAll(/^kind: approval$/gm)].length, 1, 'nothing was recorded as approved');
  // a second, free `plan written` before the review keeps the reason; the start output prints it
  start(ctx(wt), {action: 'planning', name: 'p1'});
  writeFileSync(p, read(p) + '\n');
  assert.match(route(ctx(wt), args).output, /^commit: /);
  assert.match(start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}).output, /Written with --unchanged since the last plan review: the Decisions wording is plainer\n/);
  // the next plan review quotes the reason, and the entry validates
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}); fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'));
  route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
  assert.match(ledger(), /^meaning-unchanged: wording: the Decisions wording is plainer$/m);
  // After the wording-only write and its unmarked equivalent were reviewed, a task correction stays free.
  execute(wt); findingsOnDelivery(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  settle(ctx(wt), {name: 'p1', ref: '5.1', status: 'corrected', touches: 'tasks', why: 'the task is clearer'});
  writeFileSync(p, read(p).replace('the search file is made', 'the search file is made, with a line'));
  const kinds = () => [...ledger().matchAll(/^kind: (\S+)$/gm)].map(m => m[1]);
  const before = kinds();
  assert.match(route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'}).output, /\nnext: execute for plan p1\n/);
  assert.deepEqual(kinds(), before, 'no new approval or plan review');
  assert.match(start(ctx(wt), {action: 'execute', name: 'p1'}).output, /execute/);
  // a plan whose ledger holds no approval needs the owner
  const second = ctx(repo, {GOVKIT_SESSION: 'owner-p2'});
  start(second, {action: 'planning', name: 'p2'}); firstLook(second, 'p2');
  const wt2 = openChange(second, {name: 'p2', items: 'beta'}).worktree;
  writeFileSync(join(wt2, 'plans/p2/plan.md'), PLAN('p2', ['beta']).replaceAll('Notes can be searched', 'Notes have tags'));
  refused('unchanged-refused', () => route(ctx(wt2, second.env), {action: 'planning', name: 'p2', route: 'plan written', unchanged: 'wording'}), 'retry-safe');
}));

const findingsOnPlan = wt => {
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'), {open: true});
  route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'findings'});
  start(ctx(wt), {action: 'planning', name: 'p1'});
};

test('corrected: tasks corrected with the Meaning as approved go to execute, with no owner, approval or review; plan written then names corrected', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), p = join(wt, 'plans/p1/plan.md'), ledger = join(wt, 'plans/p1/ledger.md'), args = {action: 'planning', name: 'p1', route: 'corrected'};
  findingsOnPlan(wt);
  // a plan review was routed and the Meaning is as approved: `plan written` is for a changed Meaning, so it names `corrected`
  assert.match(start(c, {action: 'planning', name: 'p1', fresh: true}).output, /govkit route planning p1 "corrected"/);
  assert.throws(() => route(c, {...args, route: 'plan written'}), e => e.message.startsWith('use-corrected (retry-safe): ') && e.message.includes('take the route corrected'));
  refused('open-findings', () => route(c, args), 'retry-safe');
  settle(c, {name: 'p1', ref: '2.1', status: 'corrected', touches: 'tasks', why: 'the task is clearer'});
  // a settled finding with no reason is refused
  const settled = read(ledger);
  writeFileSync(ledger, settled.replace(' · why: the task is clearer', ''));
  refused('no-reason', () => route(c, args), 'retry-safe');
  writeFileSync(ledger, settled);
  // a changed Meaning is refused and names `plan written`
  const text = read(p);
  writeFileSync(p, text.replace('A sample.', 'Another sample.'));
  assert.throws(() => route(c, args), e => e.message.startsWith('meaning-changed (retry-safe): ') && e.message.includes('plan written'));
  writeFileSync(p, text);
  // --unchanged belongs to `plan written`
  refused('unchanged-refused', () => route(c, {...args, unchanged: 'wording'}), 'retry-safe');
  writeFileSync(p, text.replace('the search file is made', 'the search file is made, with a line'));
  // the check names the target; the route commits the plan and the ledger and goes to execute, with no approval entry and no owner
  const kinds = () => [...read(ledger).matchAll(/^kind: (\S+)$/gm)].map(m => m[1]);
  const before = kinds();
  assert.match(route(c, {...args, check: true}).output, /task 1 still needs work, so the target is execute/);
  const out = route(c, args).output;
  assert.match(out, /^commit: \w+ on change\/p1: plans\/p1\/ledger\.md, plans\/p1\/plan\.md\n/);
  assert.match(out, /\nnext: execute for plan p1\n/);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /Govkit-Route: corrected\nGovkit-Target: plan p1\nGovkit-To: execute\n/);
  assert.deepEqual(kinds(), before, 'no approval entry and no review entry');
  // execute starts on the corrected plan, with no new plan review
  assert.match(start(c, {action: 'execute', name: 'p1'}).output, /execute/);
}));

test('corrected: a correction that leaves every task delivered goes to the delivery review', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), p = join(wt, 'plans/p1/plan.md');
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  settle(c, {name: 'p1', ref: '4.1', status: 'corrected', touches: 'tasks', why: 'the Documentation line is clearer'});
  writeFileSync(p, read(p).replace('none, because no user-facing text changes.', 'none, because nothing user-facing changes.'));
  const out = route(c, {action: 'planning', name: 'p1', route: 'corrected'}).output;
  assert.match(out, /every task is already delivered, so the target is delivery-review/);
  assert.match(out, /\nnext: delivery-review for plan p1\n/);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /Govkit-To: delivery-review\n/);
  // a task changed in its text is no longer delivered: the target is execute
  findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  settle(c, {name: 'p1', ref: '5.1', status: 'corrected', touches: 'tasks', why: 'the proof is stricter'});
  writeFileSync(p, read(p).replace('shows the file', 'shows the file and it is not empty'));
  assert.match(route(c, {action: 'planning', name: 'p1', route: 'corrected'}).output, /task 1 still needs work, so the target is execute/);
}));

test('finding list and settle: an open line stops every route past it until it is settled; the line is rewritten in the worktree', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md'), args = {action: 'planning', name: 'p1', route: 'corrected'};
  findingsOnPlan(wt);
  assert.equal(listFindings(c, {name: 'p1'}).output, '2.1 - [open] a finding\n');
  refused('open-findings', () => route(c, args), 'retry-safe');
  const bad = (code, o) => refused(code, () => settle(c, {name: 'p1', ref: '2.1', status: 'corrected', touches: 'tasks', why: 'fixed', ...o}), 'retry-safe');
  bad('no-such-finding', {ref: '2.2'}); bad('no-such-finding', {ref: '9.1'}); bad('bad-status', {status: 'rejected'}); bad('bad-touches', {touches: 'purpose'}); bad('bad-reason', {why: 'two\nlines'}); bad('bad-reason', {why: ''});
  const was = read(ledger);
  const out = settle(c, {name: 'p1', ref: '2.1', status: 'corrected', touches: 'tasks', why: 'the task now names the file'}).output;
  assert.match(out, /^2\.1: - \[corrected\] a finding · touches: tasks · why: the task now names the file\n/);
  assert.equal(read(ledger), was.replace('- [open] a finding', '- [corrected] a finding · touches: tasks · why: the task now names the file'));
  assert.equal(parseLedger(read(ledger)).entries.length, 2, 'only that line changed');
  bad('already-settled', {});
  assert.equal(listFindings(c, {name: 'p1'}).output, 'none\n');
  // the next route commits the rewritten line
  assert.match(route(c, args).output, /^commit: /);
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /- \[corrected\] a finding · touches: tasks · why: the task/);
}));

test('finding settle takes several ids in one call: one --why for all, or one each; one that is no finding refuses all, one already settled is skipped and said', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  findingsOnPlan(wt);
  writeFileSync(ledger, read(ledger).replace('- [open] a finding', '- [open] a finding\n- [open] second\n- [open] third'));
  const was = read(ledger);
  refused('no-such-finding', () => settle(c, {name: 'p1', refs: ['2.1', '2.9'], status: 'corrected', touches: 'tasks', why: 'fixed'}), 'retry-safe');
  refused('bad-reason', () => settle(c, {name: 'p1', refs: ['2.1', '2.2', '2.3'], status: 'corrected', touches: 'tasks', why: ['one', 'two']}), 'retry-safe');
  assert.equal(read(ledger), was, 'nothing was written');
  const out = settle(c, {name: 'p1', refs: ['2.1', '2.2'], status: 'corrected', touches: 'tasks', why: 'both fixed'}).output;
  assert.match(out, /^2\.1: - \[corrected\] a finding · touches: tasks · why: both fixed\n2\.2: - \[corrected\] second · touches: tasks · why: both fixed\n/);
  const run = (...a) => spawnSync('node', [KIT, ...a], {cwd: wt, env: NOLAUNCH, encoding: 'utf8'});
  assert.equal(listFindings(c, {name: 'p1'}).output, '2.3 - [open] third\n');
  refused('already-settled', () => settle(c, {name: 'p1', refs: ['2.1'], status: 'corrected', touches: 'tasks', why: 'x'}), 'retry-safe');
  const cli = run('finding', 'settle', 'p1', '2.1', '2.3', 'accepted', '--touches', 'tasks', '--why', 'fine as it is');
  assert.equal(cli.status, 0, cli.stderr);
  assert.match(cli.stdout, /\nskipped: 2\.1 is already corrected\n/);
  assert.match(read(ledger), /- \[accepted\] third · touches: tasks · why: fine as it is/);
}));

test('a finding the reviewer tagged with other touches keeps both; the CLI settles and lists', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), ledger = join(wt, 'plans/p1/ledger.md');
  findingsOnPlan(wt);
  writeFileSync(ledger, read(ledger).replace('- [open] a finding', '- [open] a finding · evidence: plan.md · touches: tasks'));
  const run = (...a) => spawnSync('node', [KIT, ...a], {cwd: wt, env: NOLAUNCH, encoding: 'utf8'});
  assert.match(run('finding', 'list', 'p1').stdout, /^2\.1 - \[open\] a finding · evidence: plan\.md · touches: tasks\n$/);
  const r = run('finding', 'settle', 'p1', '2.1', 'accepted', '--touches', 'meaning', '--why', 'it is a meaning matter');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /^2\.1: - \[accepted\] a finding · evidence: plan\.md · touches: meaning \(the reviewer said tasks\) · why: it is a meaning matter\n/);
  assert.equal(run('finding', 'settle', 'p1', '2.1', 'dropped', '--touches', 'meaning').status, 1);
  assert.match(run('finding', 'wipe', 'p1').stderr, /finding takes list or settle/);
}));

test('a review with only [note] lines takes the route passed; findings needs an open line', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), file = join(draftsIn(wt), 'plan-ledger.plan-review.md');
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}); fill(file);
  writeFileSync(file, read(file).replace(/(## Findings\n)Filled in\./, '$1- [note] the Read line could name one more file · evidence: task 1\n'));
  refused('no-finding', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'findings'}), 'retry-safe');
  assert.match(route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /- \[note\] the Read line/);
  assert.match(listFindings(ctx(wt), {name: 'p1'}).output, /^2\.1 - \[note\] the Read line/);
}));

test('re-check: a revised Meaning is re-reviewed in context only when the approval says so; a short same-context entry is accepted', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Review: .*/m, 'Review: review')}), p = join(wt, 'plans/p1/plan.md'), ledger = join(wt, 'plans/p1/ledger.md');
  const review = (short = false) => {
    start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
    const file = join(draftsIn(wt), 'plan-ledger.plan-review.md'); fill(file);
    if (short) writeFileSync(file, read(file).slice(0, read(file).indexOf('\n\n')) + '\n\n## What was corrected\nThe Meaning.\n\n## Checked against\nThe findings.\n\n## Findings\nnone\n');
    return file;
  };
  const file = review();
  writeFileSync(ledger, appendEntry(read(ledger), read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
  const revise = recheck => {
    start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
    writeFileSync(p, read(p).replace(/- \*\*Choice:\*\* .*/, `- **Choice:** ${recheck.slice(0, 5)} grep.`));
    const a = join(draftsIn(wt), 'plan-ledger.approval.md'); fill(a, {extra: {'re-check': recheck, approved: 'meaning'}});
    writeFileSync(a, read(a).replace('## What changed\nFilled in.', '## What changed\n'));   // the command writes it
    return checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'the revision, yes'});
  };
  // a fresh reviewer is asked for: the in-context re-review is refused
  revise('fresh reviewer');
  assert.match(read(ledger), /approved: revised meaning\nre-check: fresh reviewer\nchecked: /);
  assert.match(read(ledger), /## What changed\nrevised meaning; changed since the last approval: Decisions\n/);
  review();
  refused('needs-independent', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}), 'stop');
  // the planner's judgment in context allows it, in the short form
  revise('in context: a one-word edit to a decision');
  review(true);
  assert.match(route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
  assert.match(read(ledger), /re-check: in context: a one-word edit to a decision/);
  // a bad re-check line is refused
  assert.throws(() => revise('whatever'), e => /^draft-invalid \(retry-safe\): .*re-check/.test(e.message));
}));

test('intent approved sets taken the follow-ups an item lists, with the item\'s id; one marked answered is left and listed', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), mk = s => addFollowUp(c, {for: 'notes', summary: s, why: 'W', seen: 'S', owner: 'yes, take it up'}).id;
  const one = mk('First thing'), two = mk('Second thing'), three = mk('Third thing');
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1');
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody().replace('## Follow-ups taken up\nnone', `## Follow-ups taken up\n- ${one}\n- ${two} (answered by a re-review instead)\n- ${three}\n- no-such-follow-up`));
  setFollowUp(c, {id: three, status: 'dropped', owner: 'no, drop it'});
  fill(join(intentDir(repo), 'governance-ledger.approval.md'));
  const out = checked(c, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes, as shown'}).output;
  assert.match(out, new RegExp(`follow-up: ${one} · taken · for notes\n`));
  assert.match(out, new RegExp(`not marked: ${two} \\(answered by a re-review instead\\)\n`));
  assert.match(out, new RegExp(`not marked: ${three} \\(follow-up ${three} is dropped`));
  assert.match(out, /not marked: no-such-follow-up \(there is no follow-up/);
  assert.match(readRecord(repo, `follow-ups/${one}.md`), /^- status: taken\n- note: taken: alpha \(the owner said: yes, as shown\)$/m);
  assert.match(readRecord(repo, `follow-ups/${two}.md`), /^- status: open$/m);
}));

test('intent approved: the owner\'s yes covers an offered follow-up the item takes up; it is marked taken with their words', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), offered = addFollowUp(c, {for: 'notes', summary: 'Offered thing', why: 'W', seen: 'S'}).id;
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1');
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody().replace('## Follow-ups taken up\nnone', `## Follow-ups taken up\n- ${offered}`));
  fill(join(intentDir(repo), 'governance-ledger.approval.md'));
  const out = checked(c, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes, as shown'}).output;
  assert.match(out, new RegExp(`follow-up: ${offered} · taken · for notes\n`));
  assert.match(readRecord(repo, `follow-ups/${offered}.md`), /^- status: taken\n- note: taken: alpha \(the owner said: yes, as shown\)$/m);
}));

test('start by a session that started an action of this plan before prints the short form; --full and a session that started nothing print everything', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), card = o => /^# Procedure$/m.test(o);
  const first = start(ctx(wt, {GOVKIT_SESSION: 's9'}), {action: 'plan-review', name: 'p1'}).output;
  assert.ok(card(first) && first.includes('## The plan as it stands'), 'a session that started nothing of the plan gets everything');
  // this session started planning for p1 (openAndPlan): plan-review prints its own card the first time, and not the inputs it was given and that have not changed
  const second = start(c, {action: 'plan-review', name: 'p1'}).output;
  assert.ok(card(second) && !second.includes('# Start again') && second.includes('Next for the target: plan-review') && second.includes('# Drafts\n'));
  const again = start(c, {action: 'plan-review', name: 'p1'}).output;
  assert.ok(!card(again) && again.includes('You hold the plan-review card') && again.includes('- The plan as it stands') && !again.includes('## The plan as it stands') && again.split('\n').length < second.split('\n').length);
  const all = start(c, {action: 'plan-review', name: 'p1', full: true}).output;
  assert.ok(card(all) && all.includes('## The plan as it stands'));
}));

test('a route out of planning that starts planning itself at the open stage makes no intent-approval draft', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo);
  passPlanReview(wt);
  // the drafts folder belongs to plan-review's route; a later planning start of the planner's own makes the approval draft only when asked for
  const r = start(ctx(wt), {action: 'planning', name: 'p1', auto: true, fresh: true});
  assert.ok(!r.drafts.some(f => f.endsWith('governance-ledger.approval.md')) && !readdirSync(draftsIn(wt)).includes('governance-ledger.approval.md'));
  assert.ok(!r.records.includes('intent-approval'), 'and none is listed');
  assert.ok(start(ctx(wt), {action: 'planning', name: 'p1', fresh: true}).drafts.some(f => f.endsWith('governance-ledger.approval.md')), 'a start of the planner\'s own still makes it');
}));

// ---- rounds since the owner
const entryText = (n, kind, route, authority = 'none needed') => `entry: ${n}\nkind: ${kind}\nrecord: plan-ledger\nplan: p1\naction: x\nroute: ${route}\ndate: 2026-12-05\nsession: s\nauthority: ${authority}\nbase: abc\nsummary: s\n\n## Findings\nnone\n`;
const ledgerOf = (...es) => ['# Plan ledger: p1', ...es.map((e, i) => entryText(i + 1, ...e).replace(/\n$/, ''))].join('\n\n---\n\n') + '\n';

test('pure: roundsSince counted from the ledger text alone', () => {
  const same = (es, count, entries) => assert.deepEqual(roundsSince(ledgerOf(...es)), {count, entries});
  same([], 0, []);
  // plan and delivery reviews with findings count together, after the approval
  same([['approval', 'plan written', 'the meaning, yes'], ['plan-review', 'findings'], ['plan-review', 'passed'], ['evidence', 'delivered'], ['delivery-review', 'findings'], ['plan-review', 'findings']], 3, [2, 5, 6]);
  // every retry counts: an execute entry with route findings, a blocked entry; the evidence entries of one route are one round
  same([['approval', 'plan written', 'yes'], ['evidence', 'findings'], ['evidence', 'findings'], ['plan-review', 'blocked'], ['delivery-review', 'findings']], 3, [2, 4, 5]);
  same([['approval', 'plan written', 'yes'], ['evidence', 'blocked'], ['plan-review', 'passed'], ['evidence', 'blocked']], 2, [2, 4]);
  // owner words that are not an answer at a stop (a reviewer line, an entry of another kind) do not restart the count
  same([['approval', 'plan written', 'yes'], ['plan-review', 'findings'], ['question', 'plan written', 'carry on'], ['plan-review', 'findings']], 2, [2, 4]);
  assert.equal(roundsSince(ledgerOf(['approval', 'plan written', 'yes'], ['plan-review', 'findings'])).count, 1);
  assert.equal(roundsSince(ledgerOf(['approval', 'plan written', 'yes']).replace('summary: s\n\n## Findings', 'reviewer: independent · the owner said: ok\nsummary: s\n\n## Findings')).count, 0);
  // an entry that holds the owner's words restarts the count: an approval, an owner-answer
  const answered = ledgerOf(['approval', 'plan written', 'yes'], ['plan-review', 'findings'], ['delivery-review', 'findings'], ['owner-answer', 'plan written', 'carry on'], ['plan-review', 'findings']);
  assert.deepEqual(roundsSince(answered.replace(/(kind: owner-answer[\s\S]*?\n## )Findings\n/, '$1Rounds answered\n\n- entry 2\n- entry 3\n\n## Findings\n')), {count: 1, entries: [5]});
  // an owner-answer that answers no round (the owner's words on a route that needed none) does not restart it
  same([['approval', 'plan written', 'yes'], ['plan-review', 'findings'], ['owner-answer', 'plan written', 'carry on'], ['plan-review', 'findings']], 2, [2, 4]);
  same([['plan-review', 'findings'], ['approval', 'plan written', 'a revised meaning, yes']], 0, []);
  // a ledger that cannot be read is refused, not counted as none
  assert.throws(() => roundsSince('# title\n\n---\n\nentry: 1\nnot a header line\n'), /cannot be counted/);
});

test('pure: roundsSince contiguous evidence of one route is one round; a review, a separate return or another route counts again', () => {
  const ev = (n, route, {task = '1', summary = 's', base = 'abc'} = {}) => entryText(n, 'evidence', route)
    .replace(/^base: abc$/m, `base: ${base}`)
    .replace(/^summary: s$/m, `summary: ${summary}`)
    .replace(/^action: x$/m, `action: x\ntask: ${task}`);
  const ledger = (...es) => ['# Plan ledger: p1', ...es].join('\n\n---\n\n') + '\n';
  const approval = ['approval', 'plan written', 'yes'];
  // multi-task single-return, with differing base commits and summaries, is one round
  assert.deepEqual(
    roundsSince(ledger(entryText(1, ...approval), ev(2, 'findings', {task: '1', summary: 'a', base: '111'}), ev(3, 'findings', {task: '2', summary: 'b', base: '222'}))),
    {count: 1, entries: [2]});
  // an interleaved plan-review breaks the run: two blocked rounds
  assert.deepEqual(
    roundsSince(ledger(entryText(1, ...approval), ev(2, 'blocked'), entryText(3, 'plan-review', 'passed'), ev(4, 'blocked'))),
    {count: 2, entries: [2, 4]});
  // two separate routed returns are two rounds
  assert.deepEqual(
    roundsSince(ledger(entryText(1, ...approval), ev(2, 'findings'), entryText(3, 'plan-review', 'passed'), ev(4, 'findings'))),
    {count: 2, entries: [2, 4]});
  // a different route is a distinct round, and a duplicate report of one attempt adds none
  assert.deepEqual(
    roundsSince(ledger(entryText(1, ...approval), ev(2, 'findings'), ev(3, 'blocked'), ev(4, 'blocked'))),
    {count: 2, entries: [2, 3]});
  // the same task reported again for the same attempt stays one round
  assert.deepEqual(
    roundsSince(ledger(entryText(1, ...approval), ev(2, 'findings', {task: '1', summary: 'a', base: '111'}), ev(3, 'findings', {task: '1', summary: 'a', base: '111'}))),
    {count: 1, entries: [2]});
  // the same task with a different attempt (a new base or summary) starts a new round even when contiguous
  assert.deepEqual(
    roundsSince(ledger(entryText(1, ...approval), ev(2, 'findings', {task: '1', summary: 'a', base: '111'}), ev(3, 'findings', {task: '1', summary: 'b', base: '222'}))),
    {count: 2, entries: [2, 3]});
  assert.deepEqual(
    roundsSince(ledger(entryText(1, ...approval), ev(2, 'findings', {task: '1', summary: 'a', base: '111'}), ev(3, 'findings', {task: '1', summary: 'a', base: '222'}))),
    {count: 2, entries: [2, 3]});
});

test('delivery disposition: rounds since the owner: a third round\'s correction needs the owner, whose answer is recorded', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md'), written = {action: 'planning', name: 'p1', route: 'corrected'}, back = {action: 'planning', name: 'p1', route: 'delivery corrected'};
  // two plan-review rounds, each corrected freely
  for (const ref of ['2.1', '3.1']) { findingsOnPlan(wt); settle(c, {name: 'p1', ref, status: 'corrected', touches: 'tasks', why: 'fixed'}); route(c, written); }
  assert.match(start(c, {action: 'planning', name: 'p1', fresh: true}).output, /Rounds since the owner's last answer: 2 \(entries 2, 3\)\.\n/);
  start(c, {action: 'plan-review', name: 'p1', fresh: true});
  // the third, a delivery-review round
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  settle(c, {name: 'p1', ref: '6.1', status: 'corrected', touches: 'delivery', why: 'the delivery was corrected'});
  const head = git(wt, 'rev-parse', 'HEAD'), text = read(ledger);
  for (const o of [written, back, {...written, check: true}, {...back, check: true}]) {
    assert.throws(() => route(c, o), e => e.message.startsWith('owner-action (owner-action): ') && e.message.includes('3 rounds of findings or blocks') && e.message.includes('--owner "<their words>"'));
    assert.equal(git(wt, 'rev-parse', 'HEAD'), head); assert.equal(read(ledger), text);
  }
  refused('unchanged-refused', () => route(c, {...written, unchanged: 'wording', owner: 'yes'}), 'retry-safe');
  refused('use-corrected', () => route(c, {...written, route: 'plan written', owner: 'yes'}), 'retry-safe');
  const out = start(c, {action: 'planning', name: 'p1', fresh: true}).output;
  assert.match(out, /Rounds since the owner's last answer: 3 \(entries 2, 3, 6\)\. The corrections need the owner's answer first/);
  assert.match(out, /The owner's answer is needed first: 3 rounds of findings or blocks/);
  assert.doesNotMatch(out, /no owner is needed/);
  // with the owner's words the route is taken and the answer is recorded; the count starts again
  // The owner's words alone do not substitute for the delivery finding's disposition.
  refused('no-disposition', () => route(c, {...back, owner: 'Carry on, I have seen the failures'}), 'retry-safe');
  route(c, {...back, owner: 'Carry on, I have seen the failures', disposition: ['6.1=review']});
  const last = parseLedger(read(ledger)).entries.at(-1), has = k => last.header.find(h => h.key === k).value;
  assert.deepEqual([has('kind'), has('authority'), has('route'), has('summary')], ['owner-answer', 'Carry on, I have seen the failures', 'delivery corrected', 'the owner answered 3 rounds of findings']);
  assert.match(last.body, /- entry 2\n- entry 3\n- entry 6\n/);
  assert.equal(roundsSince(read(ledger)).count, 0);
  assert.equal(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), read(ledger));
}));

test('owner words on a route that needs none are recorded as an owner-answer entry and do not restart the count', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  passPlanReview(wt);
  start(c, {action: 'execute', name: 'p1'});
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\n');
  const file = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(file, {extra: {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(file, read(file).replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const out = route(c, {action: 'execute', name: 'p1', route: 'delivered', owner: 'Fine, go on'}).output;
  assert.match(out, /the owner's words are recorded as an owner-answer entry/);
  const es = parseLedger(read(ledger)).entries, last = es.at(-1), has = k => last.header.find(h => h.key === k).value;
  assert.deepEqual([has('kind'), has('authority'), has('route')], ['owner-answer', 'Fine, go on', 'delivered']);
  assert.match(last.body, /- none: the route needed no owner/);
  assert.equal(roundsSince(read(ledger)).count, 0);
}));


test('the planning start lists, under its own heading, an offered follow-up from a project and one from direct work, and not one offered in an open plan', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}, delta: {}}});
  const holder = ctx(repo, {GOVKIT_SESSION: 'holder-p9'});
  start(holder, {action: 'planning', name: 'p9'}); firstLook(holder, 'p9'); openChange(holder, {name: 'p9', items: 'delta'});
  const fromProject = addFollowUp(ctx(repo), {for: 'new', summary: 'Kit misses a thing', why: 'W', seen: 'S', project: 'myproject'}).id;
  const direct = addFollowUp(ctx(repo), {for: 'new', summary: 'Noticed in direct work', why: 'W', seen: 'S', seenIn: 'direct work'}).id;
  const inOpen = addFollowUp(ctx(repo), {for: 'new', summary: 'Noticed in p9', why: 'W', seen: 'S', seenIn: 'p9'}).id;
  const inOld = addFollowUp(ctx(repo), {for: 'new', summary: 'Noticed in a finished plan', why: 'W', seen: 'S', seenIn: 'old'}).id;
  const o = plan(repo).output, i = o.indexOf('## Offered follow-ups to put to the owner'); assert.ok(i >= 0, 'its own heading');
  const block = o.slice(i, o.indexOf('\n## ', i + 1));
  assert.match(block, new RegExp(`- ${fromProject} · for new capability · seen in direct work · from project myproject · Kit misses a thing`));
  assert.match(block, new RegExp(`- ${direct} · for new capability · seen in direct work · Noticed in direct work`));
  assert.match(block, new RegExp(`- ${inOld} · .*seen in old`));
  assert.doesNotMatch(block, new RegExp(inOpen));
  assert.doesNotMatch(o.slice(0, i), new RegExp(`${fromProject}`));
}));

// ---- the simple path through the routes, and a raise after the yes
const RATED = () => PLAN().replace(/^Review: .*\nWhy: .*/m, 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file')
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker')
  ;
const SIMPLE = () => RATED().replace(/## Executive summary\n\n- A sample\.\n\n/, '');
const nextAction = (wt, name = 'p1') => nextOf(ctx(wt), load(KIT.replace(/bin\/govkit\.mjs$/, '')), {name, label: `plan ${name}`});
const last = wt => git(wt, 'log', '-1', '--format=%B');
const raise = (wt, words, why = 'a new fact') => level(ctx(wt), {name: 'p1', words, why});
// A review that answers the two openness questions, as a fresh reviewer's entry at level challenge holds them, committed as an earlier route would have;
// the in-context `passed` that follows it is what records the review as passed.
const recheck = (wt, sections) => {
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const f = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md'); fill(f);
  if (sections) {
    // The entry of a plan whose openness was raised already holds the two questions (rule: their sections are due for an open problem): their answers are set, or added when it does not.
    const set = (text, [h, v]) => text.includes(`\n## ${h}\n`) ? text.split('\n## ').map(x => x.startsWith(`${h}\n`) ? `${h}\n${v}\n` : x).join('\n## ') : text.replace(/^## Findings$/m, `## ${h}\n${v}\n\n## Findings`);
    const asked = Object.entries(sections).reduce(set, read(f).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings'));
    writeFileSync(ledger, appendEntry(read(ledger), asked)); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'a fresh re-check');
    start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}); fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'));
  }
  return route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
};
// A first review of rated work is a fresh reviewer's: this commits one as an earlier route would have, so the reviews that follow may be made in context.
const independentFirst = wt => {
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const file = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md'); fill(file);
  writeFileSync(ledger, appendEntry(read(ledger), read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
};

test('the simple path: plan written goes to execute with no plan review, and execute, the delivery check and the delivery review rest on that commit', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: SIMPLE()}), c = ctx(wt), written = writtenPlan(wt, {name: 'p1', label: 'plan p1'});
  assert.match(last(wt), /Govkit-Route: plan written\nGovkit-Target: plan p1\nGovkit-To: execute\n/);
  assert.match(last(wt), /^Govkit-Items: /m, 'the items as they stood are recorded, as a passed review records them');
  assert.equal(nextAction(wt).action, 'execute');
  assert.equal(reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit, written.commit);
  execute(wt);
  assert.equal(nextAction(wt).action, 'delivery-review');
  passDeliveryReview(wt);
  assert.equal(reviewBase(wt, {name: 'p1', label: 'plan p1'}), written.commit, 'the delivery check and the count of changed lines start from the plan written commit');
  assert.equal(nextAction(wt).action, 'completion');
}));

test('the simple path: an item and its plan drafted in one action, opened and written by plan written, are accepted by the start of execute', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'plan written'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  draftPlan(ctx(repo), {name: 'p1', items: 'alpha'}); writeFileSync(join(dir, 'plan.md'), SIMPLE());
  route(ctx(repo), {...args, check: true});
  const wt = open(ctx(repo), {name: 'p1', items: 'alpha', approved: 'yes, as shown'}).worktree;
  assert.ok(!readRecord(repo, 'items/alpha.md'), 'the item is not recorded before plan written');
  checked(ctx(wt), {...args, owner: 'yes, as shown'});
  assert.match(last(wt), /Govkit-Route: plan written\nGovkit-Target: plan p1\nGovkit-To: execute\n/);
  assert.match(readRecord(repo, 'items/alpha.md'), /^- route: plan written$/m, 'the item was first recorded by the same route');
  assert.match(last(wt), new RegExp(`^Govkit-Items: alpha=${git(repo, 'rev-parse', 'records:items/alpha.md').trim()}$`, 'm'), 'the item is held as it was recorded, not as none');
  assert.equal(nextAction(wt).action, 'execute');
  assert.match(start(ctx(wt), {action: 'execute', name: 'p1'}).output, /# Start .*: execute for plan p1/, 'the start of execute accepts the plan');
  // an item changed afterwards is still read as changed since the plan was approved
  const reviewed = reviewedPlan(wt, {name: 'p1', label: 'plan p1'}), id = git(repo, 'rev-parse', 'records:items/alpha.md').trim();
  assert.equal(itemsMoved(wt, reviewed, ['alpha'], [['alpha', id]]), null);
  assert.match(itemsMoved(wt, reviewed, ['alpha'], [['alpha', 'ffff']]), /^the item alpha changed on the records branch since the plan's review passed/);
}));

test('a raise off the simple path: the plan review is next and execute is refused until it has passed; then the work goes on', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: SIMPLE()});
  assert.match(raise(wt, ['reach', 'high']).output, /Ratings of plan p1: reach low → high/);
  const n = nextAction(wt);
  assert.equal(n.action, 'plan-review'); assert.match(n.why, /off the simple path: the plan review is next, by a fresh reviewer, and the reviewed plan is put to the owner before more is built; the owner is to be told now and accepts at the end/);
  refused('not-next', () => start(ctx(wt), {action: 'execute', name: 'p1'}), 'stop');
  refused('plan-raised', () => start(ctx(wt), {action: 'delivery-review', name: 'p1'}), 'stop');
  independentFirst(wt); passPlanReview(wt);   // the short plan is reviewed as it is written
  assert.equal(nextAction(wt).action, 'execute');
  execute(wt); passDeliveryReview(wt);
  assert.equal(nextAction(wt).action, 'completion');
}));

test('a raise of risk on the reviewed path leaves execute next; a raise of openness after a passed review makes a re-check due, until a review answers the two questions and cites research', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: RATED().replace('Reach: low', 'Reach: high').replace('Risk: low', 'Risk: middle')});
  independentFirst(wt); passPlanReview(wt);
  assert.doesNotMatch(raise(wt, ['risk', 'high']).output, /re-check|simple path/);
  assert.equal(nextAction(wt).action, 'execute', 'a raise of risk asks no re-check of the plan');
  start(ctx(wt), {action: 'execute', name: 'p1'});
  assert.match(raise(wt, ['openness', 'middle']).output, /A re-check of the plan is due: review it again, answering whether the research is enough and whether a better way exists, and cite a research entry/);
  assert.equal(nextAction(wt).action, 'plan-review'); assert.match(nextAction(wt).why, /openness was raised .* after a plan review passed, so the plan is checked again/);
  refused('not-next', () => start(ctx(wt), {action: 'execute', name: 'p1'}), 'stop');
  refused('recheck-due', () => start(ctx(wt), {action: 'delivery-review', name: 'p1'}), 'stop');
  // a review that answers nothing about openness leaves it due; one that answers and cites a research entry settles it
  recheck(wt);
  assert.equal(nextAction(wt).action, 'plan-review');
  recheck(wt, {'Is the research enough to judge the approach?': 'Enough: it rests on #1.', 'Is there a better way the plan did not list?': 'None: the plan is the least.'});
  assert.equal(nextAction(wt).action, 'execute');
  execute(wt);
}));

test('simple work by the yes to its item: plan written asks no second yes, records the yes to what is wanted and goes to the build', () => inRepo(repo => {
  const {wt, out} = planSimple(repo, {plan: SIMPLE()});
  assert.match(out, /^opened: change\/p1$/m);
  assert.match(last(wt), /Govkit-To: execute\n/);
  const a = parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.find(e => /^kind: approval$/m.test(e.raw));
  assert.match(a.raw, /^authority: yes, plan it now$/m); assert.match(a.raw, /^approved: what is wanted$/m);
  assert.match(a.raw, /The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks/);
  assert.match(a.raw, /## Shown to the owner\n[\s\S]*Item 1 of 1: It works/, 'the ask as it was shown');
  assert.equal(nextAction(wt).action, 'execute');
}));

test('simple work by the yes to its item: the check before plan written says the yes covers the plan only while it stays within the item, names the planner\'s comparison and the way out', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
  start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'}); writeFileSync(join(draftsIn(wt), 'plan.md'), SIMPLE());
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output, line = out.split('\n')[0];
  assert.match(line, /^the owner's yes to what is wanted \("yes, plan it now"\) covers this plan of simple work only while the plan stays within the item\./, out);
  assert.match(line, /compare-with-item/, 'the comparison the planner makes is named');
  assert.match(line, /goes outside the item, do not take the route on that yes: put the plan to the owner, and on their yes take it with --owner "<their words>"; nothing is built before that$/, 'the way out');
  assert.doesNotMatch(out, /covers this plan of simple work: no ask; take the route/, 'never "take the route" without the condition');
  assert.match(out, /^check passed: planning for plan p1: plan written can be taken\.$/m);
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'the check records nothing');
}));

test('simple work by the yes to its item: the owner\'s words are taken when given, on the ask on a plan as for other work; a plan whose ratings leave the path with a design choice is refused', () => inRepo(repo => {
  const w0 = toMeaning(repo, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
  start(ctx(w0), {action: 'planning', name: 'p1'}); draftPlan(ctx(w0), {name: 'p1', items: 'alpha'}); writeFileSync(join(draftsIn(w0), 'plan.md'), SIMPLE());
  const asked = route(ctx(w0), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, this plan', check: true}).output;
  // a plan put to the owner is asked as the ask on a plan: how it will be built, its actions, the choice; not the ask about what is wanted again
  assert.match(asked, /### How it will be built\n[\s\S]*### Actions that need your yes\n[\s\S]*### Your choice\n/, asked);
  assert.doesNotMatch(asked, /### Item 1 of 1: |How it goes: /);
  const wt = route(ctx(w0), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, this plan'}) && w0;   // a plan put to the owner: checked, then their words
  const ledger = read(join(wt, 'plans/p1/ledger.md')), shown = /## Shown to the owner\n([\s\S]*?)(?=\n## )/.exec(ledger)?.[1] ?? '';
  assert.match(ledger, /^authority: yes, this plan$/m);
  assert.match(shown, /### How it will be built\n[\s\S]*### Your choice\n/, 'the route records the ask as it was shown');
  assert.doesNotMatch(shown, /### Item 1 of 1: /);
  inRepo(r2 => {
    const w2 = toMeaning(r2, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
    start(ctx(w2), {action: 'planning', name: 'p1'}); draftPlan(ctx(w2), {name: 'p1', items: 'alpha'});
    writeFileSync(join(draftsIn(w2), 'plan.md'), RATED().replace('Openness: low: one clear way', 'Openness: middle: two ways'));
    refused('not-simple', () => route(ctx(w2), {action: 'planning', name: 'p1', route: 'plan written'}), 'owner-action');
    assert.equal(git(r2, 'rev-parse', 'change/p1'), git(r2, 'rev-parse', 'main'), 'nothing recorded');
  });
}));

test('simple work by the yes to its item whose plan leaves the path with openness low: recorded and reviewed with no owner\'s words, under that yes, then asked on the reviewed plan', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
  start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  writeFileSync(join(draftsIn(wt), 'plan.md'), RATED().replace('Reach: low: one file', 'Reach: high: every project'));
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}).output;
  assert.match(out, /^opened: change\/p1$/m); assert.match(out, /no ask: the plan has no design choice/); assert.match(out, /^next: plan-review for plan p1$/m);
  assert.equal(approvals(wt).length, 0, 'no approval entry: the yes to the item is not an approval of the plan');
  independentFirst(wt); passPlanReview(wt);
  const n = nextAction(wt);
  assert.equal(n.action, 'planning'); assert.match(n.why, /govkit route planning p1 "plan approved"/);
  refused('not-next', () => start(ctx(wt), {action: 'execute', name: 'p1'}), 'stop');
}));

test('simple work: plan written is refused for a session weaker than the planner\'s profile', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
  start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'}); writeFileSync(join(draftsIn(wt), 'plan.md'), SIMPLE());
  const weak = ctx(wt, {GOVKIT_SESSION: 's1', PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-haiku-5-5', PI_REASONING_LEVEL: 'low'});
  refused('planner-weaker', () => route(weak, {action: 'planning', name: 'p1', route: 'plan written'}), 'retry-safe');
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'nothing recorded');
}));

test('simple work by the yes to its item, raised off the path after its plan was recorded: reviewed, then put to the owner before the build; ratings stay raised', () => inRepo(repo => {
  const {wt} = planSimple(repo, {plan: SIMPLE()});
  raise(wt, ['reach', 'high']);
  assert.equal(nextAction(wt).action, 'plan-review');
  independentFirst(wt); passPlanReview(wt);
  const n = nextAction(wt);
  assert.equal(n.action, 'planning'); assert.match(n.why, /yes to what is wanted is not an approval of the plan, so the reviewed plan is put to the owner next/);
  refused('not-next', () => start(ctx(wt), {action: 'execute', name: 'p1'}), 'stop');
  refused('plan-not-approved', () => checkReviewedPlan(wt, {name: 'p1', kind: 'plan', label: 'plan p1'}, ''), 'owner-action');
  // the ratings stay raised: lowering back to the simple path needs the owner
  refused('lower-needs-owner', () => raise(wt, ['reach', 'low'], 'lowered again'), 'stop');
}));

// ---- a plan with no design choice is reviewed before the owner is asked (beyond simple, openness low)
const REVIEW_FIRST = () => RATED().replace('Risk: low: nothing is published', 'Risk: middle: it changes a file others read');
const planReviewFirst = (repo, plan = REVIEW_FIRST(), look) => {
  const wt = toMeaning(repo, look ? {words: look} : {});
  start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  writeFileSync(join(draftsIn(wt), 'plan.md'), plan);
  return wt;
};
const approvals = wt => parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.filter(e => /^kind: approval$/m.test(e.raw));
const T = {name: 'p1', kind: 'plan', label: 'plan p1'};
const yesArgs = {action: 'planning', name: 'p1', route: 'plan approved'};

test('reviewed first: plan written with no owner commits the plan and its ledger with no approval and goes to the fresh review; nothing is built before the yes', () => inRepo(repo => {
  const wt = planReviewFirst(repo), args = {action: 'planning', name: 'p1', route: 'plan written'};
  assert.match(route(ctx(wt), {...args, check: true}).output, /would commit, with no ask: the plan and its ledger, with no approval, on change\/p1/);
  const out = route(ctx(wt), args).output;
  assert.match(out, /^opened: change\/p1$/m); assert.match(out, /^next: plan-review for plan p1$/m); assert.match(out, /govkit hand p1 --unit plan-review/);
  assert.match(last(wt), /Govkit-Route: plan written\nGovkit-Target: plan p1\nGovkit-To: plan-review\n/);
  assert.deepEqual(git(wt, 'show', '--name-only', '--format=', 'HEAD').trim().split('\n').sort(), ['plans/p1/ledger.md', 'plans/p1/plan.md']);
  assert.equal(approvals(wt).length, 0, 'no approval entry');
  assert.equal(nextAction(wt).action, 'plan-review');
  refused('not-next', () => start(ctx(wt), {action: 'execute', name: 'p1'}), 'stop');
  independentFirst(wt); passPlanReview(wt);
  const n = nextAction(wt);
  assert.equal(n.action, 'planning'); assert.match(n.why, /reviewed before the owner was asked, and they have not approved it yet[^\n]*govkit route planning p1 "plan approved"/);
  for (const a of ['execute', 'delivery-review', 'completion']) assert.throws(() => start(ctx(wt), {action: a, name: 'p1'}), /(not-next|plan-not-approved) \((stop|owner-action)\)/, a);
  refused('plan-not-approved', () => checkReviewedPlan(wt, T, ''), 'owner-action');
}));

test('reviewed first: a plan with openness middle or high is refused without the owner\'s words, as before', () => inRepo(repo => {
  const wt = planReviewFirst(repo, REVIEW_FIRST().replace('Openness: low: one clear way', 'Openness: middle: two ways'), ['risk', 'middle', 'openness', 'middle', 'reach', 'low']);
  refused('not-open', () => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}), 'retry-safe');
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'nothing committed');
}));

test('reviewed first: tasks not written are refused before anything is committed', () => inRepo(repo => {
  const wt = planReviewFirst(repo, REVIEW_FIRST().replace(/## Tasks[\s\S]*$/, '## Tasks\n'));
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}), /plan-invalid/);
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'nothing committed');
}));

test('reviewed first: the ask on the reviewed plan names what the review found; plan approved needs the check and the owner\'s words, writes the approval and goes to the build', () => inRepo(repo => {
  const wt = planReviewFirst(repo);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  independentFirst(wt); passPlanReview(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  refused('no-check', () => route(ctx(wt), {...yesArgs, owner: 'yes'}), 'stop');
  const chk = route(ctx(wt), {...yesArgs, check: true}).output;
  assert.match(chk, /### What the review found\n\nA fresh reviewer reviewed this plan before you were asked/);
  assert.match(chk, /4\. Withdraw: the change is dropped, and its plan and its review with it\./);
  assert.match(chk, /Ask the owner, then: govkit route planning p1 "plan approved" --owner "<their words>"/);
  refused('needs-owner', () => route(ctx(wt), yesArgs), 'owner-action');
  const out = route(ctx(wt), {...yesArgs, owner: 'yes, build it'}).output;
  assert.match(out, /^next: execute for plan p1$/m); assert.match(out, /govkit hold p1 --owner/);
  const a = approvals(wt);
  assert.equal(a.length, 1); assert.match(a[0].raw, /^authority: yes, build it$/m); assert.match(a[0].raw, /^approved: meaning$/m); assert.match(a[0].raw, /^route: plan approved$/m);
  assert.match(a[0].raw, /## Shown to the owner\n[\s\S]*### What the review found/);
  assert.match(last(wt), /Govkit-Route: plan approved\nGovkit-Target: plan p1\nGovkit-To: execute\n/);
  assert.equal(nextAction(wt).action, 'execute');
  assert.doesNotThrow(() => checkReviewedPlan(wt, T, ''));
  refused('not-due', () => route(ctx(wt), {...yesArgs, check: true}), 'retry-safe');
}));

test('reviewed first: approve and hold holds the build', () => inRepo(repo => {
  const wt = planReviewFirst(repo);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  independentFirst(wt); passPlanReview(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'}); route(ctx(wt), {...yesArgs, check: true});
  route(ctx(wt), {...yesArgs, owner: 'approve and hold'});
  hold(ctx(wt), {name: 'p1', owner: 'approve and hold'});
  const n = nextAction(wt);
  assert.equal(n.action, null); assert.equal(n.held?.state, 'held');
}));

test('reviewed first: corrections before the yes need no owner and go back to planning; the ask shows each finding and how it was settled; a plan changed since the check is refused', () => inRepo(repo => {
  const wt = planReviewFirst(repo), p = join(wt, 'plans/p1/plan.md');
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  // a review with a finding, settled
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const f = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md'); fill(f, {open: true});
  writeFileSync(ledger, appendEntry(read(ledger), read(f).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'Govkit-Action: plan-review\nGovkit-Route: findings\nGovkit-Target: plan p1\nGovkit-To: planning');
  assert.equal(nextAction(wt).action, 'planning');
  start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
  settle(ctx(wt), {name: 'p1', ref: '1.1', status: 'corrected', touches: 'meaning', why: 'worded again'});
  writeFileSync(p, read(p).replace('A sample.', 'A sample, plainer.'));
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'}).output;
  assert.match(out, /corrected before the owner's yes \(the Meaning too\)/); assert.match(out, /^next: planning for plan p1$/m);
  assert.equal(approvals(wt).length, 0);
  assert.equal(nextAction(wt).action, 'planning'); assert.match(nextAction(wt).why, /not approved it yet/);
  // the ask shows the finding and how it was settled
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const chk = route(ctx(wt), {...yesArgs, check: true}).output;
  assert.match(chk, /It raised one point[\s\S]*1\. Found: [\s\S]*Corrected: worded again/);
  writeFileSync(p, read(p).replace('A sample, plainer.', 'A sample, plainest.')); git(wt, 'commit', '-qam', 'edit');
  assert.throws(() => route(ctx(wt), {...yesArgs, owner: 'yes'}), /plan-moved|changed-since-check/);
}));

// Shared approved revision: the review changes Meaning before the owner's first approval.
function approvedRevision(repo) {
  const wt = planReviewFirst(repo), c = ctx(wt), p = join(wt, 'plans/p1/plan.md');
  route(c, {action: 'planning', name: 'p1', route: 'plan written'});
  start(c, {action: 'plan-review', name: 'p1', fresh: true});
  const f = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md');
  fill(f, {open: true});
  writeFileSync(ledger, appendEntry(read(ledger), read(f).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'Govkit-Action: plan-review\nGovkit-Route: findings\nGovkit-Target: plan p1\nGovkit-To: planning');
  start(c, {action: 'planning', name: 'p1', fresh: true});
  settle(c, {name: 'p1', ref: '1.1', status: 'corrected', touches: 'meaning', why: 'the summary is clearer'});
  writeFileSync(p, read(p).replace('A sample.', 'A sample, plainer.'));
  route(c, {action: 'planning', name: 'p1', route: 'corrected'});
  start(c, {action: 'planning', name: 'p1'});
  checked(c, {...yesArgs, owner: 'yes, build the revised plan'});
  return wt;
}

test('approved revision allows task-only correction', () => inRepo(repo => {
  const wt = built(repo, approvedRevision), c = ctx(wt), p = join(wt, 'plans/p1/plan.md');
  start(c, {action: 'execute', name: 'p1'});
  const f = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(f, {open: true, extra: {summary: 'task finding', outcome: 'partly done', task: '1', worker: 'w1 · test'}});
  route(c, {action: 'execute', name: 'p1', route: 'findings'});
  start(c, {action: 'planning', name: 'p1'});
  const findings = listFindings(c, {name: 'p1'}).output;
  const ref = /^(\d+\.\d+) - \[open\]/m.exec(findings)?.[1];
  assert.ok(ref, findings);
  settle(c, {name: 'p1', ref, status: 'corrected', touches: 'tasks', why: 'the task is clearer'});
  writeFileSync(p, read(p).replace('the search file is made', 'the search file is made, with a line'));
  const ledger = join(wt, 'plans/p1/ledger.md');
  const kinds = () => parseLedger(read(ledger)).entries.map(e => /^kind: (.*)$/m.exec(e.raw)?.[1]);
  const before = kinds();
  const approvalDraft = join(draftsIn(wt), 'plan-ledger.approval.md'), blankApproval = read(approvalDraft);
  fill(approvalDraft);
  assert.throws(() => route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true}), /use-corrected/);
  writeFileSync(approvalDraft, blankApproval);
  const args = {action: 'planning', name: 'p1', route: 'corrected'};
  assert.match(route(c, {...args, check: true}).output, /task 1 still needs work, so the target is execute/);
  assert.match(route(c, args).output, /next: execute for plan p1/);
  assert.deepEqual(kinds(), before, 'no new approval or plan review');
  assert.match(start(c, {action: 'execute', name: 'p1'}).output, /execute/);
}));

test('approved revision rejects rollback to initial Meaning', () => inRepo(repo => {
  const wt = built(repo, approvedRevision), c = ctx(wt), p = join(wt, 'plans/p1/plan.md');
  const approval = git(wt, 'rev-parse', '--short', 'HEAD').trim();
  const initial = git(wt, 'log', '--reverse', '--format=%h', '--grep=^Govkit-Route: plan written$', 'HEAD').trim().split('\n')[0];
  assert.notEqual(approval, initial);
  start(c, {action: 'execute', name: 'p1'});
  const f = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(f, {open: true, extra: {summary: 'rollback finding', outcome: 'partly done', task: '1', worker: 'w1 · test'}});
  route(c, {action: 'execute', name: 'p1', route: 'findings'});
  start(c, {action: 'planning', name: 'p1'});
  const findings = listFindings(c, {name: 'p1'}).output;
  const ref = /^(\d+\.\d+) - \[open\]/m.exec(findings)?.[1];
  assert.ok(ref, findings);
  settle(c, {name: 'p1', ref, status: 'corrected', touches: 'meaning', why: 'the original summary is restored'});
  writeFileSync(p, read(p).replace('A sample, plainer.', 'A sample.'));
  refused('meaning-changed', () => route(c, {action: 'planning', name: 'p1', route: 'corrected'}), 'retry-safe');
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
  assert.throws(() => route(c, {action: 'planning', name: 'p1', route: 'plan written'}), e =>
    e.message.startsWith('needs-owner (owner-action): ') && e.message.includes(approval) && !e.message.includes(initial));
}));

test('reviewed first: no rating can be lowered before the yes', () => inRepo(repo => {
  const wt = planReviewFirst(repo);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  refused('lower-needs-owner', () => raise(wt, ['risk', 'low'], 'lowered'), 'stop');
  const p = join(wt, 'plans/p1/plan.md');
  writeFileSync(p, read(p).replace('Risk: middle: it changes a file others read', 'Risk: low: nothing is published')); git(wt, 'commit', '-qam', 'lowered by hand');
  refused('rating-lowered', () => start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}), 'stop');
}));

test('reviewed first: withdrawn before the yes removes the branch, with the plan and its review, though it holds commits', () => inRepo(repo => {
  const wt = planReviewFirst(repo);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  independentFirst(wt); passPlanReview(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const args = {action: 'planning', name: 'p1', route: 'withdrawn'};
  assert.match(route(ctx(wt), {...args, check: true}).output, /no approval is recorded on the branch, so the plan and its review go with it/);
  const out = route(ctx(wt), {...args, owner: 'No, drop it'}).output;
  assert.match(out, /removed: change\/p1/);
  assert.ok(!git(repo, 'branch', '--list', 'change/*').includes('change/p1'));
  assert.match(git(repo, 'show', 'records:ledger.md'), /No, drop it/);
}));

// ---- what the trial runs found (moments 4a and 6): a planner the kit started is measured against the profile it was started on, and the check refuses what the route refuses
const NORMAL = {GOVKIT_SESSION: 's2', PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-opus-5-5', PI_REASONING_LEVEL: 'low'};   // the normal planner
const profileOf = out => /## Profile\n\n([\s\S]*?)(?=\n\n|\n## |$)/.exec(out)?.[1] ?? '';
test('a planner on the normal planner is not told it is weaker and records its plan: simple work, and work beyond simple whose ratings give that profile', () => {
  inRepo(repo => {
    const wt = toMeaning(repo, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']}), c = ctx(wt, NORMAL);
    const said = profileOf(start(c, {action: 'planning', name: 'p1'}).output);
    assert.doesNotMatch(said, /weaker|strong-planner/); assert.match(said, /: enough\./);
    draftPlan(c, {name: 'p1', items: 'alpha'}); writeFileSync(join(draftsIn(wt), 'plan.md'), SIMPLE());
    assert.match(route(c, {action: 'planning', name: 'p1', route: 'plan written'}).output, /^next: execute for plan p1$/m);
  });
  inRepo(repo => {
    const wt = toMeaning(repo), c = ctx(wt, NORMAL);   // risk middle, openness low, reach low: beyond simple, and the planner follows openness and reach only
    const said = profileOf(start(c, {action: 'planning', name: 'p1'}).output);
    assert.doesNotMatch(said, /weaker/); assert.match(said, /: enough\./);
    draftPlan(c, {name: 'p1', items: 'alpha'}); writeFileSync(join(draftsIn(wt), 'plan.md'), REVIEW_FIRST());
    assert.match(route(c, {action: 'planning', name: 'p1', route: 'plan written'}).output, /^next: plan-review for plan p1$/m);
  });
  // a session that takes in a request is still measured against the intake profile, and a planner weaker than its ratings call for is told so
  inRepo(repo => {
    seed(repo);
    const wt = toMeaning(repo, {words: ['risk', 'middle', 'openness', 'low', 'reach', 'high'], seeded: true});
    assert.match(profileOf(start(ctx(wt, NORMAL), {action: 'planning', name: 'p1'}).output), /the work calls for the strong-planner \(the ratings: openness low, reach high[^\n]*: weaker\.[\s\S]*The route plan written is refused from it until the owner's answer is recorded\./);
  });
});

test('plan written --check refuses what plan written refuses: a weaker session, an owner decision drafted on a plan recorded with no ask, and an item drafted beside it', () => {
  const args = {action: 'planning', name: 'p1', route: 'plan written'};
  inRepo(repo => {   // the profile: the same refusal from the check and from the route
    const c = ctx(planReviewFirst(repo, REVIEW_FIRST().replace('Reach: low: one file', 'Reach: high: every project')), NORMAL);
    refused('planner-weaker', () => route(c, {...args, check: true}), 'retry-safe');
    refused('planner-weaker', () => route(c, args), 'retry-safe');
  });
  inRepo(repo => {   // an approval draft filled in on a plan that is recorded with no ask
    const wt = planReviewFirst(repo);
    fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
    refused('needs-owner-route', () => route(ctx(wt), {...args, check: true}), 'retry-safe');
    refused('needs-owner-route', () => route(ctx(wt), args), 'retry-safe');
    assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'nothing committed');
  });
  inRepo(repo => {   // a revised item is reviewed with the plan, then approved with it
    const wt = planReviewFirst(repo);
    draft(ctx(wt), {name: 'p1', kind: 'item', id: 'alpha'});
    const checked = route(ctx(wt), {...args, check: true}).output;
    assert.match(checked, /no ask|review/i);
    assert.match(route(ctx(wt), args).output, /^next: plan-review for plan p1$/m);
  });
});

// ---- delivery disposition: a corrected delivery line says what the work still needs, and only a mapped repair goes to execute.
const DTASK = (n, title, file) => `### ${n}. ${title}

Realizes: Notes can be searched

Write: \`${file}\`

Read: \`README.md\`

Mechanical: ineligible: it needs judgment about the wording
- ${n}.1 \`new: ${file}\`: the ${title.toLowerCase()} is made
Proof: \`test -f ${file}\` shows the file is there
Where: a worker
Profile: executor: the wording is judged
`;
const SIMPLE_TWO = SIMPLE()
  .replace('- `new: search.txt`: the search file · used by: the find command', '- `new: search.txt`: the search file · used by: the find command\n- `new: notes.txt`: the notes file · used by: the notes task')
  .replace(/### 1\. Add search[\s\S]*$/, `${DTASK(1, 'Add search', 'search.txt')}\n${DTASK(2, 'Add notes', 'notes.txt')}`);
const deliveryFinding = c => {
  const fs = listFindings(c, {name: 'p1'}).output.split('\n').filter(Boolean);
  const one = fs.find(l => / \[open\] /.test(l));
  assert.ok(one, `a delivery finding is open: ${fs.join(' | ')}`);
  return one.match(/^(\d+\.\d+)/)[1];
};
// One execution round: both tasks' settled entries in the one evidence draft, then the delivered route; the code is what a worker left.
const deliverTwo = wt => {
  start(ctx(wt), {action: 'execute', name: 'p1'});
  writeFileSync(join(wt, 'search.txt'), 'SEARCH-DELIVERED\n'); writeFileSync(join(wt, 'notes.txt'), 'NOTES-DELIVERED\n');
  const f = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(f, {extra: {summary: 'ONE-EVIDENCE-MARK', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(f, read(f).replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const one = parseLedger(read(f)).entries[0].raw;
  writeFileSync(f, appendEntry(read(f), one.replace(/^task: .*$/m, 'task: 2').replace(/^summary: .*$/m, 'summary: TWO-EVIDENCE-MARK')));
  route(ctx(wt), {action: 'execute', name: 'p1', route: 'delivered'});
};
const repairEvidence = (wt, task, mark, base) => {
  const f = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(f, {extra: {summary: mark, outcome: 'done', task: String(task), worker: 'w1 · test'}});
  if (base) writeFileSync(f, read(f).replace(/^base: .*$/m, `base: ${base}`));
};

test('delivery disposition: a corrected delivery line without a disposition is refused, and a mapped repair reopens the named task even with no code diff', () => inRepo(repo => {
  const {wt} = planSimple(repo, {plan: SIMPLE_TWO}), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  deliverTwo(wt);
  findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  const ref = deliveryFinding(c);
  settle(c, {name: 'p1', ref, status: 'corrected', touches: 'delivery', why: 'the search fix was never made'});
  const head = git(wt, 'rev-parse', 'HEAD'), text = read(ledger);
  // The old unqualified route is the silent bounce: it must refuse and write nothing.
  refused('no-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'delivery corrected'}), 'retry-safe');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head); assert.equal(read(ledger), text);
  // The mapped repair names the approved task, and only it.
  const out = route(c, {action: 'planning', name: 'p1', route: 'delivery corrected', disposition: [`${ref}=1`]}).output;
  assert.match(out, /^next: execute for plan p1$/m);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /Govkit-To: execute\n/);
  const started = start(c, {action: 'execute', name: 'p1'}).output;
  assert.doesNotMatch(started, /## Already delivered[\s\S]*- task 1:/, 'the repaired task is not read as delivered from its pre-correction evidence');
  assert.match(started, /## Already delivered[\s\S]*- task 2:/, 'the unaffected task keeps its evidence');
  assert.match(started, /govkit hand p1 --unit tasks --tasks 1/, 'the named task, and only it, is handed again');
  assert.doesNotMatch(started, /--tasks 1,2/);
  // Old evidence cannot deliver the repair: the unqualified delivered route refuses instead of bouncing to review.
  assert.throws(() => route(c, {action: 'execute', name: 'p1', route: 'delivered'}), e =>
    /^(record-missing|data-missing|evidence-stale|repair-outstanding) \(/.test(e.message));
  // Fresh, verifier-eligible evidence after the real repair returns to review; task 2's old evidence is reused.
  writeFileSync(join(wt, 'search.txt'), 'SEARCH-REPAIRED\n');
  start(c, {action: 'execute', name: 'p1'});
  repairEvidence(wt, 1, 'REPAIR-EVIDENCE-MARK');
  const back = route(c, {action: 'execute', name: 'p1', route: 'delivered'}).output;
  assert.match(back, /^next: delivery-review for plan p1$/m);
  const es = parseLedger(read(ledger)).entries.filter(e => /^kind: evidence$/m.test(e.raw));
  assert.deepEqual(es.map(e => Number(/^task: (.*)$/m.exec(e.raw)[1])), [1, 2, 1], 'the repair adds one current-round entry and reuses the other task');
}));

test('delivery disposition: the loop starts and recovers on the computed pending queue, not on every task in the plan', () => inRepo(repo => {
  seededIntent(repo);
  const eligible = `### 2. Add notes

Realizes: Notes can be searched

Write: \`notes.txt\`

Read: \`README.md\`

Mechanical: eligible

- 2.1 \`new: notes.txt\`: the notes file is made
Proof: \`test -f notes.txt\` shows the file is there
Where: a worker
Profile: cheap-executor: a mechanical edit a command proves
`;
  const LOOP_PLAN = PLAN().replace(/### 1\. Add search[\s\S]*$/, `${DTASK(1, 'Add search', 'search.txt')}${eligible}`);
  // Both tasks delivered in one round; task 1 is ineligible and stays delivered, and only task 2 is reopened by the correction.
  const wt = openAndPlan(repo, {plan: LOOP_PLAN});
  passPlanReview(wt);
  start(ctx(wt), {action: 'execute', name: 'p1'});
  writeFileSync(join(wt, 'search.txt'), 'SEARCH-DELIVERED\n'); writeFileSync(join(wt, 'notes.txt'), 'NOTES-DELIVERED\n');
  const f = join(draftsIn(wt), 'plan-ledger.evidence.md');
  fill(f, {extra: {summary: 'ONE-EVIDENCE', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(f, read(f).replace('## Differs from the task\nFilled in.', '## Differs from the task\nno'));
  const one = parseLedger(read(f)).entries[0].raw;
  writeFileSync(f, appendEntry(read(f), one.replace(/^task: .*$/m, 'task: 2').replace(/^summary: .*$/m, 'summary: TWO-EVIDENCE')));
  route(ctx(wt), {action: 'execute', name: 'p1', route: 'delivered'});
  findingsOnDelivery(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const ref = deliveryFinding(ctx(wt));
  settle(ctx(wt), {name: 'p1', ref, status: 'corrected', touches: 'delivery', why: 'the notes fix was never made'});
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'delivery corrected', disposition: [`${ref}=2`]}).output;
  assert.match(out, /^next: execute for plan p1$/m, 'the reopened task 2 is what remains');
  const launches = [];
  const host = {
    snapshot: () => ({index: {}, worktree: {}}), changed: () => [], dirty: () => [], diff: () => '',
    launch(loop, req) { launches.push(req.task); return {ok: true, hand: `hand-${req.task}`, ref: `ref-${req.task}`}; },
    result(loop, req) { return {state: 'returned', hand: `hand-${req.task}`, run: loop.run, task: req.task, text: LOOP_ENTRY(req.task)}; },
    notify: () => ({ok: true}), sleep() {},
  };
  const policy = {...executionPolicy({repo: wt, name: 'p1', ctx: ctx(wt)}),
    proof: () => ({ok: true, verdict: 'passed', boundedOutput: '', command: 'true'}), file: () => ({ok: true})};
  loopCommand(ctx(wt), {sub: 'start', name: 'p1', policy, host, startHost: () => ({kind: 'terminal', id: 't1'})});
  const file = join(wt, '.govkit', 'hand', 'loop-p1.json'), saved = () => JSON.parse(read(file));
  assert.deepEqual(saved().tasks.map(t => t.n), [2], 'the saved queue is the reopened task only, though task 1 is ineligible and delivered');
  assert.deepEqual(launches, [], 'starting the loop dispatches nothing');
  const ran = loopCommand(ctx(wt), {sub: 'run', name: 'p1', policy, host});
  assert.deepEqual(launches, [2], 'only the second task is dispatched');
  assert.equal(ran.state, 'finished');
  assert.deepEqual(saved().tasks.map(t => t.n), [2], 'adoption keeps exactly the saved task, and the delivered ineligible predecessor never empties the queue');
}));
const LOOP_ENTRY = task => `entry: 1
kind: evidence
record: plan-ledger
plan: p1
action: execute
route: pending
date: 2026-12-13
session: s1
base: abc1234
summary: task ${task} done
task: ${task}
outcome: done
worker: hand-${task}

## Done

all of it

## Proof observed

passed

## Findings

none
`;

// ---- correction routing guard: each correction route admits only what it can act on, and a check-only call writes nothing.
const routingState = wt => ({head: git(wt, 'rev-parse', 'HEAD'), status: git(wt, 'status', '--porcelain'), ledger: read(join(wt, 'plans/p1/ledger.md')), drafts: readdirSync(join(wt, '.govkit', 'drafts', 'plan-p1')).sort()});
// A reviewed plan delivered with one delivery review that returned a finding, settled as `touches` says.
function settledDelivery(repo, touches) {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt);
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  const ref = deliveryFinding(c);
  settle(c, {name: 'p1', ref, status: 'corrected', touches, why: 'the settlement is recorded in the test'});
  return {wt, c, ref};
}
// Three rounds since the owner, the third a delivery review whose corrected delivery line is settled: the next correction needs the owner.
function thirdRound(repo) {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md'), written = {action: 'planning', name: 'p1', route: 'corrected'};
  for (const ref of ['2.1', '3.1']) { findingsOnPlan(wt); settle(c, {name: 'p1', ref, status: 'corrected', touches: 'tasks', why: 'fixed'}); route(c, written); }
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  settle(c, {name: 'p1', ref: '6.1', status: 'corrected', touches: 'delivery', why: 'the delivery was corrected'});
  return {wt, c, ledger, back: {action: 'planning', name: 'p1', route: 'delivery corrected'}};
}

test('correction routing guard: a route with no delivery correction refuses a disposition and writes nothing', () => inRepo(repo => {
  const {wt, c} = settledDelivery(repo, 'delivery');
  start(c, {action: 'planning', name: 'p1', fresh: true});
  const before = routingState(wt);
  // `blocked` is not a correction route: it may not consume a disposition silently.
  refused('bad-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'blocked', disposition: [`1.1=review`], owner: 'the owner said to stop'}), 'retry-safe');
  assert.deepEqual(routingState(wt), before, 'the refusal writes nothing');
}));

test('correction routing guard: delivery corrected refuses a task or a Meaning settlement on a frozen, fully delivered plan', () => {
  for (const touches of ['tasks', 'meaning']) inRepo(repo => {
    const {wt, c} = settledDelivery(repo, touches);
    const before = routingState(wt);
    // A task or Meaning point is not implementation the delivery route may reopen: it must not promise an empty execute.
    refused('bad-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'delivery corrected'}), 'retry-safe');
    refused('bad-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'delivery corrected', check: true}), 'retry-safe');
    assert.deepEqual(routingState(wt), before, `${touches}: nothing is written, and the check writes nothing`);
  });
});

test('correction routing guard: corrected refuses a plan change outside the task terms as no amendment at all', () => inRepo(repo => {
  const {wt, c, ref} = settledDelivery(repo, 'delivery');
  const p = join(wt, 'plans/p1/plan.md');
  // The plan's Tests section is not a task's assignment: a change here amends no task.
  writeFileSync(p, read(p).replace('cheapest at unit level · task 1', 'cheapest at unit level · task 1, reviewed again'));
  const before = routingState(wt);
  refused('bad-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'corrected', disposition: [`${ref}=review`]}), 'retry-safe');
  refused('bad-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'corrected', disposition: [`${ref}=1`], check: true}), 'retry-safe');
  assert.deepEqual(routingState(wt), before, 'a change outside the task terms writes nothing');
}));

test('correction routing guard: a malformed declaration at the owner stop is answered by the stop, not by the declaration', () => inRepo(repo => {
  const {wt, c, back} = thirdRound(repo);
  const before = routingState(wt);
  // The third round is answered first: a supplied declaration, however malformed, is not read before the required owner stop.
  refused('owner-action', () => route(c, {...back, disposition: ['not-a-declaration']}), 'owner-action');
  refused('owner-action', () => route(c, {...back, disposition: ['1.1=review'], check: true}), 'owner-action');
  assert.deepEqual(routingState(wt), before, 'the stop and its check write nothing');
  // Once the owner has answered, a malformed declaration is still refused as one.
  refused('bad-disposition', () => route(c, {...back, owner: 'Carry on, I have seen the failures', disposition: ['not-a-declaration']}), 'retry-safe');
  assert.deepEqual(routingState(wt), before, 'the malformed declaration writes nothing');
}));

test('correction routing guard: the planning start names the actual conditional destination of each correction route', () => inRepo(repo => {
  const {wt, c, ref} = settledDelivery(repo, 'delivery');
  const startOut = start(c, {action: 'planning', name: 'p1', fresh: true}).output;
  // A review-only delivery line returns to the review, so the start may not promise a fixed execute for delivery corrected.
  assert.match(startOut, /delivery corrected[^\n]{0,140}(delivery-review|delivery review)/, 'the start names where a delivery correction actually goes');
  const out = route(c, {action: 'planning', name: 'p1', route: 'delivery corrected', disposition: [`${ref}=review`]}).output;
  assert.match(out, /^next: delivery-review for plan p1$/m, 'the taken route names the computed destination');
  assert.match(start(c, {action: 'planning', name: 'p1'}).output, /Next for the target: delivery-review/, 'the next start agrees with the saved destination');
}));

test('simple plan revision: Parts affected and Tasks stay in scope without a second owner stop, while rating raises, restricted actions and drafted item changes stop', () => inRepo(repo => {
  const {wt} = planSimple(repo, {plan: SIMPLE()}), c = ctx(wt), p = join(wt, 'plans/p1/plan.md');
  const approvalCount = () => parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.filter(e => /^kind: approval$/m.test(e.raw)).length;
  const before = approvalCount(), text = read(p);
  start(c, {action: 'planning', name: 'p1', fresh: true});
  writeFileSync(p, text
    .replace('- `new: search.txt`: the search file · used by: the find command', '- `new: search.txt`: the search file · used by: the find command\n- `new: extra.txt`: the extra file · used by: the find command')
    .replace('shows the file', 'shows the file is present'));
  const out = route(c, {action: 'planning', name: 'p1', route: 'plan written'}).output;
  assert.match(out, /^next: execute for plan p1$/m);
  assert.equal(approvalCount(), before, 'no second approval entry');
  // a rating raise in the plan stops for the owner
  start(c, {action: 'planning', name: 'p1', fresh: true});
  writeFileSync(p, read(p).replace('Reach: low: one file', 'Reach: high: every project'));
  refused('needs-owner', () => route(c, {action: 'planning', name: 'p1', route: 'plan written'}), 'owner-action');
  writeFileSync(p, read(p).replace('Reach: high: every project', 'Reach: low: one file'));
  // a restricted action change stops for the owner
  writeFileSync(p, read(p).replace('- none, because nothing here needs one.', '- publish the branch'));
  refused('needs-owner', () => route(c, {action: 'planning', name: 'p1', route: 'plan written'}), 'owner-action');
  writeFileSync(p, read(p).replace('- publish the branch', '- none, because nothing here needs one.'));
  // a drafted item change stops for the owner
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(draftsIn(wt), 'item.alpha.md'), itemBody().replace('It works.', 'It works better.'));
  refused('needs-owner', () => route(c, {action: 'planning', name: 'p1', route: 'plan written'}), 'owner-action');
}));

test('governance approval: repeated simple plan written keeps one governance-ledger entry, while a real Phase 2 item revision records its approval', () => {
  inRepo(repo => {
    const wt = toMeaning(repo, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
    const dir = join(wt, '.govkit/drafts/plan-p1');
    start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
    writeFileSync(join(dir, 'plan.md'), SIMPLE());
    fill(join(dir, 'governance-ledger.approval.md'));
    checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, this plan'});
    const gov = parseLedger(readRecord(repo, 'ledger.md')).entries.filter(e => /^record: governance-ledger$/m.test(e.raw) && /^kind: approval$/m.test(e.raw));
    assert.equal(gov.length, 1, 'one governance approval entry, not a duplicate from plan written');
  });
  inRepo(repo => {
    const wt = toMeaning(repo, {words: ['risk', 'middle', 'openness', 'middle', 'reach', 'low']});
    const dir = join(wt, '.govkit/drafts/plan-p1');
    start(ctx(wt), {action: 'planning', name: 'p1'});
    draft(ctx(wt), {name: 'p1', kind: 'item', id: 'alpha'});
    writeItem(join(dir, 'item.alpha.md'), itemBody().replace('A word finds a note', 'A revised word finds a note').replace('- It works.\n\n## Why this is the least', '- The revised search works.\n\n## Why this is the least'));
    fill(join(dir, 'governance-ledger.approval.md'));
    draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
    writeFileSync(join(dir, 'plan.md'), PLAN('p1').replace('A word finds a note', 'A revised word finds a note'));
    route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
    const opened = open(ctx(wt), {name: 'p1', items: 'alpha', approved: 'yes, build it'}).worktree;
    checked(ctx(opened), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, build it'});
    const gov = parseLedger(readRecord(repo, 'ledger.md')).entries.filter(e => /^record: governance-ledger$/m.test(e.raw) && /^kind: approval$/m.test(e.raw));
    assert.equal(gov.length, 2, 'the intent approval and the revised item approval are both recorded');
    assert.match(readRecord(repo, 'items/alpha.md'), /The revised search works/);
  });
});

test('restart: recorded approvals survive --fresh and action switches, and cleared fields are not resurrected', () => {
  inRepo(repo => {
    const wt = toMeaning(repo, {words: ['risk', 'middle', 'openness', 'low', 'reach', 'low']});
    openChange(ctx(wt), {name: 'p1', items: 'alpha', plan: REVIEW_FIRST()});
    const dir = join(wt, '.govkit/drafts/plan-p1'), file = join(dir, '.start.json'), editStart = fn => writeFileSync(file, JSON.stringify(fn(JSON.parse(read(file))), null, 2) + '\n');
    editStart(s => ({...s, yesItem: {words: 'yes, plan it', shown: ''}, itemYes: {words: 'yes, plan it', shown: ''}, reviewFirst: true}));
    const want = ['approved', 'yesFor', 'yesItem', 'reviewFirst', 'check', 'itemYes'];
    start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
    let now = JSON.parse(read(file)); for (const k of want) assert.ok(now[k] !== undefined, `${k} kept across --fresh`);
    start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
    now = JSON.parse(read(file)); for (const k of want) assert.ok(now[k] !== undefined, `${k} kept across an action switch`);
  });
  inRepo(repo => {
    const wt = toMeaning(repo, {words: ['risk', 'middle', 'openness', 'low', 'reach', 'low']});
    openChange(ctx(wt), {name: 'p1', items: 'alpha', plan: REVIEW_FIRST()});
    const dir = join(wt, '.govkit/drafts/plan-p1'), file = join(dir, '.start.json'), editStart = fn => writeFileSync(file, JSON.stringify(fn(JSON.parse(read(file))), null, 2) + '\n');
    editStart(s => { for (const k of ['approved', 'yesFor', 'yesItem', 'reviewFirst', 'check', 'itemYes']) delete s[k]; return s; });
    start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
    const now = JSON.parse(read(file));
    for (const k of ['approved', 'yesFor', 'yesItem', 'reviewFirst', 'check', 'itemYes']) assert.equal(now[k], undefined, `${k} not resurrected`);
  });
});

test('itemCovered: mechanical item coverage refuses a simple plan outside its item and passes inside it', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
  const dir = join(wt, '.govkit/drafts/plan-p1');
  start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  fill(join(dir, 'governance-ledger.approval.md'));
  writeFileSync(join(dir, 'plan.md'), SIMPLE().replace('- `new: search.txt`: the search file · used by: the find command\n', ''));
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}), e => e.message.startsWith('plan-invalid (retry-safe): ') && e.message.includes('Write lists search.txt, which lies outside every part listed in Parts affected'));
  writeFileSync(join(dir, 'plan.md'), SIMPLE());
  assert.match(route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output, /^check passed: planning for plan p1: plan written can be taken\.$/m);
  assert.match(route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}).output, /^next: execute for plan p1$/m);
}));


// ---- pure routing, next-step, correction and disposition decisions over plain facts.
const T6 = {name: 'p1', label: 'plan p1'};
const DOC = {actions: [{id: 'planning'}, {id: 'plan-review'}, {id: 'execute'}, {id: 'delivery-review'}, {id: 'completion'}, {id: 'worker'}]};
const R = (action, route, to) => ({action, route, to});

test('pure: nextDecision sends findings and blocked to planning, keeps a held build at the hold, and ends an unoffered target', () => {
  assert.equal(nextDecision({doc: DOC, t: T6, stage: 'open', last: R('plan-review', 'findings', 'planning')}).action, 'planning');
  assert.equal(nextDecision({doc: DOC, t: T6, stage: 'open', last: R('execute', 'blocked', 'execute')}).action, 'planning');
  const held = nextDecision({doc: DOC, t: T6, stage: 'open', last: R('plan-review', 'passed', 'execute'), reviewed: true, held: {state: 'held', words: 'until they say go', since: 'abc'}});
  assert.equal(held.action, null); assert.equal(held.held.state, 'held');
  assert.match(held.why, /is held by the owner/);
  const ended = nextDecision({doc: DOC, t: T6, stage: 'open', last: R('planning', 'withdrawn', 'integrated')});
  assert.deepEqual([ended.action, ended.ended], [null, 'withdrawn']);
  assert.equal(nextDecision({doc: DOC, t: T6, stage: 'open', last: R('plan-review', 'passed', 'execute'), reviewed: true}).action, 'execute');
});

test('pure: nextDecision asks for plan review when a rating raise left no review, on a re-check, and puts an unapproved reviewed plan to the owner', () => {
  const last = R('plan-review', 'passed', 'execute');
  assert.match(nextDecision({doc: DOC, t: T6, stage: 'open', last, reviewed: false}).why, /A rating was raised after the plan was written/);
  assert.match(nextDecision({doc: DOC, t: T6, stage: 'open', last, reviewed: true, again: 'the openness was raised (abc) after a plan review passed'}).why, /re-check|checked again|openness was raised/);
  const plain = nextDecision({doc: DOC, t: T6, stage: 'open', last, reviewed: true, unapproved: true, itemYes: false});
  assert.equal(plain.action, 'planning'); assert.match(plain.why, /reviewed before the owner was asked/);
  const item = nextDecision({doc: DOC, t: T6, stage: 'open', last, reviewed: true, unapproved: true, itemYes: true});
  assert.match(item.why, /left the simple path/);
  const passedToPlanning = nextDecision({doc: DOC, t: T6, stage: 'open', last: R('plan-review', 'passed', 'planning'), reviewed: true, unapproved: true});
  assert.equal(passedToPlanning.action, 'planning');
});

test('pure: nextDecision says meaning, in place and the held in-place mark from plain stage and record facts', () => {
  const meaning = nextDecision({doc: DOC, t: T6, stage: 'meaning', inPlace: true, folder: '/repo/.govkit/worktrees/p1'});
  assert.equal(meaning.action, 'planning'); assert.match(meaning.why, /at meaning, not approved/); assert.match(meaning.why, /done in place/); assert.match(meaning.why, /\.govkit\/worktrees\/p1/);
  const none = nextDecision({doc: DOC, t: T6, stage: 'intent', last: null, rec: null});
  assert.equal(none.stage, 'intent'); assert.match(none.why, /no route has been committed/);
  const rec = {action: 'planning', route: 'intent approved'};
  assert.match(nextDecision({doc: DOC, t: T6, stage: 'intent', rec}).why, /on the records branch/);
  const held = nextDecision({doc: DOC, t: T6, stage: 'intent', rec, heldMark: {words: 'yes', items: ['alpha']}});
  assert.match(held.why, /marked as done in place/); assert.match(held.why, /govkit open p1 --items alpha/);
  const openNone = nextDecision({doc: DOC, t: T6, stage: 'open', last: null});
  assert.equal(openNone.why, 'no route has been committed for the plan yet.');
});

test('pure: reviewedPlanRefusal gives every reviewed-plan refusal in plain wording and order', () => {
  const tail = 'Nothing was committed.';
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: null, wasSimple: false}), e => /^plan-moved \(stop\): no review of this plan has passed/.test(e.message));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: null, wasSimple: true}), e => /^plan-raised \(stop\): a rating was raised/.test(e.message));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: {commit: 'abc'}, again: 'the openness was raised'}), e => /^recheck-due \(stop\): the openness was raised; run: govkit start plan-review p1\./.test(e.message));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: {commit: 'abc'}, unapproved: true, itemYes: true}), e => /^plan-not-approved \(owner-action\)/.test(e.message) && /left the simple path/.test(e.message) && /govkit route planning p1 "plan approved"/.test(e.message));
  assert.doesNotThrow(() => reviewedPlanRefusal({t: T6, tail, forAsk: true, reviewed: {commit: 'abc'}, unapproved: true}));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: {commit: 'abc'}, written: {commit: 'def'}, writtenAfterReview: true, writtenShort: 'def123', reviewedShort: 'abc123'}), e => /written again \(def123\) after its review passed \(abc123\)/.test(e.message));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: {commit: 'abc'}, dropped: ['the item alpha was dropped']}), e => /^item-not-wanted \(stop\): the item alpha was dropped/.test(e.message));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: {commit: 'abc'}, moved: 'the item alpha changed'}), e => /^plan-moved \(stop\): the item alpha changed/.test(e.message));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: {commit: 'abc'}, planChanged: true, inPlanning: true, standsShort: 'abc123'}), e => /the plan changed after its review passed \(abc123\)/.test(e.message) && /take the route corrected/.test(e.message));
  assert.throws(() => reviewedPlanRefusal({t: T6, tail, reviewed: {commit: 'abc'}, planChanged: true, inPlanning: false, standsShort: 'abc123'}), e => /take the route findings/.test(e.message));
});

test('pure: routesOfAction adds findings, blocked and the planning-only owner routes; routeNamed refuses an unknown route with the names', () => {
  const a = {routes: [{name: 'passed', to: 'execute', kind: 'next', decided: []}]};
  assert.deepEqual(routesOfAction({a, action: 'plan-review'}).map(r => r.name), ['passed', 'blocked', 'findings']);
  assert.deepEqual(routesOfAction({a, action: 'planning'}).map(r => r.name), ['passed', 'blocked', 'findings', 'plan approved', 'done in place']);
  assert.equal(routeNamed({a, action: 'plan-review', name: 'passed'}).r.to, 'execute');
  assert.throws(() => routeNamed({a, action: 'plan-review', name: 'pased'}), e => /^no-such-route \(retry-safe\): "pased" is not a route of plan-review; the routes are: passed, blocked, findings/.test(e.message) && /did you mean passed\?/.test(e.message));
});

test('pure: routeWorkerOutRefusal refuses a normal route while a worker is out, and lets the giving-up routes stop it', () => {
  const outNow = [{id: 'w1', unit: 'tasks'}];
  assert.throws(() => routeWorkerOutRefusal({action: 'execute', name: 'delivered', t: T6, outNow}), e => /^worker-out \(stop\): delivered is refused: the worker w1 \(tasks\) handed for execute is still out/.test(e.message) && /govkit hand stop w1 --why "<reason>"/.test(e.message));
  for (const name of ['blocked', 'findings', 'withdrawn']) assert.doesNotThrow(() => routeWorkerOutRefusal({action: 'execute', name, t: T6, outNow}));
  assert.doesNotThrow(() => routeWorkerOutRefusal({action: 'execute', name: 'delivered', t: T6, outNow: []}));
});

const LINES = [{entry: 2, n: 1, status: 'corrected'}, {entry: 2, n: 2, status: 'accepted'}, {entry: 2, n: 3, status: 'corrected'}];
const TASKS = [{n: 1}, {n: 2}, {n: 3}];
test('pure: dispositionsOf maps plain delivery lines and refuses missing, stale, duplicate and impossible declarations', () => {
  const d = dispositionsOf({declared: ['2.3=2,1', '2.1=review', '2.2=review'], lines: LINES, tasks: TASKS, reviewEntry: 2});
  assert.deepEqual(d.lines, ['2.1=review', '2.2=review', '2.3=1,2']);
  assert.deepEqual([...d.tasks].sort(), [1, 2]); assert.equal(d.reviewEntry, 2);
  assert.throws(() => dispositionsOf({declared: [], lines: LINES, tasks: TASKS, reviewEntry: 2}), e => /^no-disposition \(retry-safe\): each corrected or accepted delivery line/.test(e.message));
  assert.throws(() => dispositionsOf({declared: ['2.1=1', '2.1=review'], lines: LINES, tasks: TASKS, reviewEntry: 2}), e => /finding 2\.1 is given more than once/.test(e.message));
  assert.throws(() => dispositionsOf({declared: ['2.1=1', '2.2=review', '2.3=2', '9.1=1'], lines: LINES, tasks: TASKS, reviewEntry: 2}), e => /the disposition 9\.1 does not answer/.test(e.message));
  assert.throws(() => dispositionsOf({declared: ['2.1=1'], lines: LINES, tasks: TASKS, reviewEntry: 2}), e => /^no-disposition/.test(e.message) && /still say what the delivery needs/.test(e.message));
  assert.throws(() => dispositionsOf({declared: ['2.1=1'], lines: [{entry: 2, n: 1, status: 'accepted'}], tasks: TASKS, reviewEntry: 2}), e => /finding 2\.1 is accepted, not corrected: it reopens no task/.test(e.message));
  assert.throws(() => dispositionsOf({declared: ['2.1=9'], lines: [{entry: 2, n: 1, status: 'corrected'}], tasks: TASKS, reviewEntry: 2}), e => /task 9 is not an approved task/.test(e.message));
  assert.throws(() => dispositionsOf({declared: ['bad'], lines: LINES, tasks: TASKS, reviewEntry: 2}), e => /--disposition takes FINDING=review/.test(e.message));
});

test('pure: correctedTo chooses execute or the delivery review from tasks, done tasks and reopened repairs', () => {
  assert.deepEqual(correctedTo({tasks: TASKS, delivered: [1, 2, 3]}), {to: 'delivery-review', todo: []});
  assert.deepEqual(correctedTo({tasks: TASKS, delivered: [1]}), {to: 'execute', todo: [TASKS[1], TASKS[2]]});
  assert.equal(correctedTo({tasks: TASKS, delivered: [1, 2, 3], reopened: 1}).to, 'execute');
  assert.equal(correctedTo({tasks: [], delivered: []}).to, 'execute');
});
