// The action command at the intent stage: next, start planning, draft, the planning routes before `open`, the items commands,
// govkit.yaml, and the command line. On scratch repositories; no test starts a session.
// This file: next, start, draft, the intent routes, items, govkit.yaml, the command line and the review level.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync, spawn} from 'node:child_process';
import {Refusal, next, start, open, draftPlan, meaningUnchanged, reviewedPlan, loopTasks, startAdmission, nextDecision, itemsOf, draftPlanRefusal, freshPlanDecision} from '../../govkit/bin/lib/action.mjs';
import {deliverCheck, repairTasks} from '../../govkit/bin/lib/deliver.mjs';
import {changedFilesLines} from '../../govkit/bin/lib/inputs.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {checkout, targetOf} from '../../govkit/bin/lib/target.mjs';
import {NOTHING_WRITTEN} from '../../govkit/bin/lib/refusal.mjs';
import {load} from '../../govkit/bin/lib/framework.mjs';
import {draft, items, itemShow, itemDrop} from '../../govkit/bin/lib/items.mjs';
import {readRecord, commitRecords} from '../../govkit/bin/lib/store.mjs';
import {appendEntry, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {settle, findingsOf, readLedger} from '../../govkit/bin/lib/finding.mjs';
import {recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {add as addFollowUp, set as setFollowUp} from '../../govkit/bin/lib/follow-up.mjs';
import {rule, standard} from '../../govkit/bin/lib/session.mjs';
import {KIT, kitRoot, NOLAUNCH, firstLook, draftChecked, git, inRepo, ctx, refused, intentDir, read, edit, fill, seed, itemBody, itemRecord, writeItem, approveIntent, checked, researchDraft, submitDraft, PURPOSE, PURPOSE_BODY, writePurpose, openChange, toMeaning, route, rateStartingItems} from './fixtures.mjs';
import {seededIntent, openAndPlan, passPlanReview, execute, draftsIn, add} from './flow.mjs';
import {PLAN} from './fixtures.mjs';
import {plan, take, draftItem, records, config, findingsOnDelivery} from './action-shared.mjs';
import {fake} from './hand-shared.mjs';
import {mkdirSync as mkdirP} from 'node:fs';
import {worktreeDir} from '../../govkit/bin/lib/paths.mjs';

// ---- next
test('next: with no name the project view and how to start; with a name, planning until a change is open', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}, beta: {deps: ['alpha'], add: 'Notes are tidy'}}});
  const all = next(ctx(repo), {});
  assert.equal(all.output, '- alpha: outcome of alpha — ready · touches notes · depends on nothing\n- beta: outcome of beta — waiting on alpha · touches notes · depends on alpha\nnext: planning (govkit start planning <a name> --request "<what the owner asks>")\n');
  assert.match(next(ctx(repo), {name: 'p1'}).output, /^next: planning for plan p1\nno route has been committed for plan p1, and no change is open for it\.\n$/);
  approveIntent(repo, {items: {gamma: {add: 'Notes have tags'}}});
  assert.match(next(ctx(repo), {name: 'p1'}).output, /^next: planning for plan p1\nno change is open for plan p1; the last route was planning: intent approved, on the records branch\.\n$/);
  refused('bad-name', () => next(ctx(repo), {name: 'Bad'}), 'retry-safe');
}));

// ---- start
test('start planning at the intent stage: the three drafts in the primary checkout, .govkit/ hidden, the inputs, the hint', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}}});
  const r = plan(repo, {request: 'I want search'}), dir = intentDir(repo);
  assert.equal(r.dir, dir);
  assert.deepEqual(r.drafts.map(p => p.slice(dir.length + 1)).sort(), ['governance-ledger.approval.md']);
  const s = JSON.parse(read(join(dir, '.start.json')));
  assert.equal(s.target, 'plan p1'); assert.equal(s.stage, 'intent'); assert.equal(s.action, 'planning');
  assert.match(read(join(repo, '.git', 'info', 'exclude')), /^\.govkit\/$/m);
  assert.equal(git(repo, 'status', '--porcelain'), '');
  const o = r.output;
  assert.match(o, /- Target: plan p1\n- Stage: intent \(no change is open yet\)/);
  assert.match(o, /## The owner's request\n\nI want search\n/);
  assert.match(o, /## Capabilities\n\n- notes: keeps notes\.\n  - R1 · Notes survive a restart\n/);
  assert.match(o, /## Wanted items\n\n- alpha: outcome of alpha — ready · touches notes · depends on nothing\n/);
  assert.match(o, /## Open follow-ups\n\nFollow-ups: 0 offered, 0 open, 0 taken, 0 dropped, 0 done, 0 merged\n\nnone\nOther open follow-ups: 0 — list them: govkit follow-up list --status open\n/);
  assert.match(o, /## Research entries\n\nnone\nOther research entries: 0 — list them: govkit research list; show one: govkit research show <n>\nThe next research entry will be number 1\./);
  assert.match(o, /## Open plans\n\nnone\n/);
  assert.match(o, /## Drafting\n\n[^\n]+\n\n- govkit draft p1 item <id>\n- govkit draft p1 purpose <capability>\n\n/);
  assert.ok(!o.includes('The drafts folder:') && o.includes('The drafts are in .govkit/drafts/plan-p1.\n\n# Drafts\n\nrecord: intent-approval for p1\n') && !/^\d+\. /m.test(o.slice(o.indexOf('# Drafts'))), 'the drafts folder is printed once, short, then each draft with its sections');
  assert.ok(!o.includes('research.question.md') && o.includes('- research question: govkit record new p1 question'), 'a research question waits on the planner: its line is named, no draft is made');
  assert.ok(o.includes('The command made no draft') === false && o.includes('Answer them, then submit them all: govkit record submit p1'), 'it ends with the one submit command');
  assert.ok(!/## Project rules for this action/.test(o), 'no rules block without govkit.yaml');
  assert.ok(!/## The plan as it stands/.test(o), 'no re-entry blocks at the intent stage');
  assert.match(o, /Before you ask the owner, check the drafts\. The check exits 0 and prints the text to put to the owner: govkit route planning p1 "intent approved" --check\n$/);
}));

test('start planning at the intent stage prints the steps up to write-intent and the routes of that stage, no open-stage step; no template is printed', () => inRepo(repo => {
  seed(repo);
  const o = plan(repo).output;
  const stepped = l => new RegExp('^\\d+\\. \\w+ `'+l+'`', 'm').test(o);
  for (const l of ['read-context', 'understand', 'shape-items', 'rate-starting', 'approve-intent']) assert.ok(stepped(l), l);
  for (const l of ['develop-meaning', 'approve-meaning', 'write-tasks', 'settle-findings']) assert.ok(!stepped(l), l);
  assert.doesNotMatch(o, /## First look/);
  assert.ok(o.includes('- **intent approved**') && !o.includes('- **plan written**'));
  assert.ok(!/^## Template:/m.test(o) && !o.includes('## Proof observed'));
  assert.match(o, /- `research` · [^\n]+ · `govkit rule research`/);
  assert.doesNotMatch(o, /- `findings` ·/);
  assert.ok(!o.includes('Two rounds, then the owner'), 'a rule is printed by its command, not on the card');
}));

test('start twice in one session with nothing committed between: the second prints what is new and one line instead of the card; --full, another session and no session print the card', () => inRepo(repo => {
  seed(repo);
  const card = o => /^# Procedure$/m.test(o), notice = 'You hold the planning card (printed earlier in this session). To print it again: govkit start planning p1 --full\n';
  assert.ok(card(plan(repo).output));
  const again = plan(repo).output;
  assert.ok(!card(again) && !/^# Records$/m.test(again) && !/^# Routes$/m.test(again));
  assert.ok(again.startsWith('This output is') && again.includes(notice) && again.includes('--full') && again.includes('# Drafts\n\nrecord: intent-approval for p1') && again.includes('--check\n'));
  assert.ok(again.includes('- Capabilities: unchanged since you were given it') && !again.includes('## Capabilities\n'), 'the inputs are named, not printed again');
  assert.match(again, /^This output is (\d+) lines\. Read it whole\.\n/);
  assert.equal(Number(/^This output is (\d+) lines/.exec(again)[1]), again.split('\n').length - 1);
  const fullOut = plan(repo, {full: true}).output;
  assert.ok(card(fullOut) && fullOut.includes('## Capabilities'), '--full prints the card and the inputs');
  assert.ok(!card(plan(repo).output), 'and it is still held');
  const other = o => start(ctx(repo, {GOVKIT_SESSION: 's2'}), {action: 'planning', name: 'p1', ...o}).output;
  assert.ok(card(other()) && !card(other()), 'another session is given the card once itself');
  const none = () => start(ctx(repo, {}), {action: 'planning', name: 'p1'}).output;
  assert.ok(card(none()) && card(none()), 'no session id: nothing is remembered');
  assert.ok(!existsSync(join(repo, '.govkit', 'sessions', 'unknown.json')));
  const file = join(repo, '.govkit', 'sessions', 's1.json'), held = JSON.parse(read(file));
  assert.deepEqual(Object.keys(held.procedures), ['planning:1:ask-first']);
  writeFileSync(file, JSON.stringify({procedures: {'planning:1:ask-first': 'changed'}}));
  assert.ok(card(plan(repo).output), 'a card that is not the one held (the kit changed) is printed again');
  assert.equal(git(repo, 'status', '--porcelain'), '');
}));

test('rule and standard print one text whole every time and note it for the session; an unknown name is refused with the names', () => inRepo(repo => {
  seed(repo);
  const a = rule(ctx(repo), {name: 'findings'}).output;
  assert.ok(a.startsWith('## Rule `findings` · Findings\n\n') && a.includes('Two rounds, then the owner'));
  assert.equal(rule(ctx(repo), {name: 'findings'}).output, a, 'asked again, printed again');
  assert.ok(standard(ctx(repo), {name: 'testing'}).output.startsWith('# Testing standard'));
  const held = JSON.parse(read(join(repo, '.govkit', 'sessions', 's1.json')));
  assert.deepEqual([Object.keys(held.rules), Object.keys(held.standards)], [['findings'], ['testing']]);
  refused('no-such-rule', () => rule(ctx(repo), {name: 'nope'}), 'retry-safe');
  assert.throws(() => rule(ctx(repo), {name: 'nope'}), /the rules are capabilities, findings, follow-ups, ratings, research, workers\./);
  assert.throws(() => standard(ctx(repo), {name: 'testing-guide'}), /no-such-standard.*the standards are code-design, documentation, live-check, test-operations, testing\./);
  assert.throws(() => standard(ctx(repo), {name: 'nope'}), /no-such-standard.*the standards are code-design, documentation, live-check, test-operations, testing\./);
  assert.throws(() => rule(ctx(repo), {name: 'always'}), /no-such-rule/);
  const cli = (...args) => spawnSync('node', [KIT, ...args], {cwd: repo, env: {...NOLAUNCH, GOVKIT_SESSION: 's3'}, encoding: 'utf8'});
  assert.equal(cli('rule', 'findings').stdout, a);
  assert.equal(cli('rule', 'nope').status, 1);
  assert.match(cli('rule', 'nope').stderr, /^no-such-rule \(retry-safe\)/);
  assert.equal(cli('rule').status, 2);
  assert.ok(JSON.parse(read(join(repo, '.govkit', 'sessions', 's3.json'))).rules.findings);
}));

test('start: a restart keeps the drafts and the item drafts; --fresh replaces them', () => inRepo(repo => {
  seed(repo);
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo), q = researchDraft(repo);
  edit(q, 'summary:', 'summary: kept');
  draftItem(repo, 'alpha');
  plan(repo); firstLook(ctx(repo));
  assert.match(read(q), /^summary: kept$/m);
  assert.ok(existsSync(join(dir, 'item.alpha.md')));
  assert.ok(JSON.parse(read(join(dir, '.start.json'))).drafts['item.alpha.md']);
  plan(repo, {fresh: true});
  assert.ok(!existsSync(q), 'a fresh start makes no research draft');
  assert.ok(!existsSync(join(dir, 'item.alpha.md')));
}));

test('start refuses what is not allowed, each before any write', () => inRepo(repo => {
  seed(repo);
  refused('bad-name', () => start(ctx(repo), {action: 'planning', name: 'Bad Name'}), 'retry-safe');
  refused('worker-only', () => start(ctx(repo), {action: 'worker', name: 'p1'}), 'stop');
  assert.throws(() => start(ctx(repo), {action: 'purpose', name: 'p1'}), e => e instanceof Refusal && /^no-such-action \(retry-safe\): "purpose" is not an action/.test(e.message));
  assert.throws(() => start(ctx(repo), {action: 'plan-review', name: 'p1'}), e => e instanceof Refusal && /^not-open \(stop\): plan-review runs on an open change.*govkit open p1 --items <id> --approved "<their words>"\)\. Nothing was written\.$/.test(e.message));
  mkdirSync(join(repo, 'plans', 'p1'), {recursive: true}); writeFileSync(join(repo, 'plans', 'p1', 'plan.md'), '# Plan: p1\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'an old plan');
  refused('plan-exists', () => plan(repo), 'stop');
  git(repo, 'checkout', '-q', '-b', 'change/other');
  assert.throws(() => start(ctx(repo), {action: 'planning', name: 'p2'}), e => e instanceof Refusal && /^active-change \(stop\): this session is in active change other and cannot take unrelated intake\./.test(e.message));
  assert.ok(!existsSync(join(repo, '.govkit')));
  assert.throws(() => checkout(repo, targetOf('p2'), NOTHING_WRITTEN), e => e instanceof Refusal && /^wrong-checkout \(stop\): plan p2 has no change open, so its calls run in the primary checkout, and this checkout is on change\/other\. Nothing was written\.$/.test(e.message));
  assert.ok(!existsSync(join(repo, '.govkit')));
  git(repo, 'checkout', '-q', '-b', 'ordinary');
  git(repo, 'branch', 'change/p2');
  assert.throws(() => start(ctx(repo), {action: 'planning', name: 'p2'}), e => e instanceof Refusal && /^wrong-checkout \(stop\): the change change\/p2 is open, so a call for plan p2 runs in its worktree \([^\n]+\), but this checkout is on ordinary\. Nothing was written\.$/.test(e.message));
  assert.ok(!existsSync(join(repo, '.govkit')));
}));

// ---- draft
test('draft: a new item and a new purpose come from the templates; an existing one from its record', () => inRepo(repo => {
  const base = seed(repo, {items: {alpha: {}}});
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  assert.match(draft(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'}).output, /^draft: .*item\.beta\.md\nfrom the template: a new item\n$/);
  const beta = read(join(dir, 'item.beta.md'));
  assert.match(beta, /^# <[^\n]*>\n\n## Why\n[\s\S]*\n## Record\n- entry: \?\n- kind: item\n- record: items\n- action: planning\n- route: pending\n[\s\S]*^- authority: \(written by the command\)$\n^- base: [0-9a-f]+$\n^- summary:$\n^- status: wanted\n^- note:\n$/m);
  assert.match(draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'}).output, /from the template: a new capability purpose\n$/);
  assert.match(read(join(dir, 'purpose.tags.md')), /^# tags\n\n## Purpose\n[\s\S]*- \*\*What it is:\*\* <one or two sentences>[\s\S]*\n## Record\n- entry: \?\n- kind: purpose\n/);
  assert.match(draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}).output, /from the record on records: items\/alpha\.md\n$/);
  const alpha = read(join(dir, 'item.alpha.md'));
  assert.match(alpha, /^- route: pending$/m); assert.match(alpha, /^- authority: \(written by the command\)$/m); assert.match(alpha, new RegExp(`^- base: ${base}$`, 'm'));
  assert.equal(alpha.slice(0, alpha.indexOf('\n## Record')), itemRecord('alpha').slice(0, itemRecord('alpha').indexOf('\n## Record')), 'the text above the foot is the record\'s');
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'notes'});
  assert.equal(read(join(dir, 'purpose.notes.md')).split('\n## Record')[0], PURPOSE('notes').split('\n## Record')[0]);
  const s = JSON.parse(read(join(dir, '.start.json')));
  for (const f of ['item.alpha.md', 'item.beta.md', 'purpose.notes.md', 'purpose.tags.md']) assert.ok(s.drafts[f]?.sha1 && s.drafts[f].tip, f);
}));

test('draft refuses: not started, a bad kind or id, a draft that exists, an item that is not wanted', () => inRepo(repo => {
  seed(repo, {items: {gone: {status: 'dropped', note: 'dropped: no'}}});
  refused('not-started', () => draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}), 'retry-safe');
  plan(repo); firstLook(ctx(repo));
  refused('bad-kind', () => draft(ctx(repo), {name: 'p1', kind: 'task', id: 'alpha'}), 'retry-safe');
  refused('bad-name', () => draft(ctx(repo), {name: 'p1', kind: 'item', id: 'Alpha'}), 'retry-safe');
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  refused('draft-exists', () => draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}), 'retry-safe');
  refused('item-not-open', () => draft(ctx(repo), {name: 'p1', kind: 'item', id: 'gone'}), 'stop');
  assert.ok(!existsSync(join(intentDir(repo), 'item.gone.md')));
}));

// ---- intent approved
test('intent approved: purposes, items, the approval and research in one records commit, with the owner\'s words and base', () => inRepo(repo => {
  const base = seed(repo);
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'}); writePurpose(join(dir, 'purpose.tags.md'), 'tags');
  draftItem(repo, 'alpha');
  draftItem(repo, 'beta', itemBody({cap: 'tags', add: 'Notes have tags', deps: ['alpha']}));
  fill(join(dir, 'governance-ledger.approval.md'));
  fill(researchDraft(repo), {extra: {status: 'answered'}});
  const before = records(repo).length;
  const out = take(repo, 'intent approved', {owner: 'yes, both, as shown'}).output;
  assert.equal(records(repo).length, before + 1, 'one commit');
  assert.deepEqual(git(repo, 'show', '--name-only', '--format=', 'records').trim().split('\n').sort(), ['capabilities/tags/purpose.md', 'items/alpha.md', 'items/beta.md', 'ledger.md', 'research.md']);
  const msg = git(repo, 'log', '-1', '--format=%B', 'records');
  assert.match(msg, /^planning: intent approved \(plan p1\)\n\nGovkit-Action: planning\nGovkit-Route: intent approved\nGovkit-Target: plan p1\nGovkit-To: intent recorded\nGovkit-Session: s1\n/);
  const purpose = readRecord(repo, 'capabilities/tags/purpose.md');
  assert.ok(purpose.startsWith(PURPOSE_BODY('tags')));
  assert.match(purpose, /\n## Record\n- entry: 1\n- kind: purpose\n- record: capability\n[\s\S]*- authority: yes, both, as shown\n[\s\S]*- summary: keeps notes\.\n$/);
  const alpha = readRecord(repo, 'items/alpha.md');
  assert.match(alpha, /^## Record\n- entry: 1\n- kind: item\n- record: items\n- action: planning\n- route: intent approved\n/m);
  assert.match(alpha, /^- authority: yes, both, as shown$/m);
  // The base is stored as the full commit id (r5 finding 9), shown short by item show.
  const full = git(repo, 'rev-parse', base).trim();
  assert.match(alpha, new RegExp(`^- base: ${full}$`, 'm'));
  assert.match(itemShow(ctx(repo), {id: 'alpha'}).output, new RegExp(`^- base: ${base}$`, 'm'));
  assert.match(alpha, new RegExp(`^- date: ${new Date().toISOString().slice(0, 10)}$`, 'm'));
  assert.match(readRecord(repo, 'ledger.md'), /^entry: 1\nkind: approval\nrecord: governance-ledger\n[\s\S]*^authority: yes, both, as shown$/m);
  assert.match(readRecord(repo, 'ledger.md'), /## Approved\n- purpose tags\n- item alpha\n- item beta\n/, 'the Approved list is written from the drafts');
  assert.match(readRecord(repo, 'research.md'), /^entry: 1\nkind: question\n[\s\S]*^authority: none needed$/m);
  assert.match(out, /^commit: [0-9a-f]+ on records: /);
  assert.match(out, /\n## What can be planned now\n\n- alpha: outcome of alpha — ready · touches notes · depends on nothing\n\nRun: govkit start planning <a name>\nThen: govkit draft <a name> plan --items <id>\n$/);
  assert.ok(!/beta.*ready/.test(out.slice(out.indexOf('## What can'))), 'beta waits on alpha');
  assert.ok(!existsSync(dir), 'the drafts folder is removed');
  assert.equal(git(repo, 'branch', '--list', 'change/*').trim(), '', 'no branch is made');
}));

test('intent approved refuses: no owner, nothing drafted, no approval, a placeholder, a bad item, an authority filled in', () => inRepo(repo => {
  seed(repo);
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo), appr = join(dir, 'governance-ledger.approval.md');
  refused('needs-owner', () => take(repo, 'intent approved'), 'owner-action');
  fill(appr);
  refused('nothing-drafted', () => take(repo, 'intent approved', {owner: 'yes'}), 'retry-safe');
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'});
  edit(join(dir, 'purpose.tags.md'), '<one or two sentences>', 'tags notes.');
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^record-incomplete \(retry-safe\): a record is incomplete\.\npurpose\.tags\.md: incomplete: \d+ sections?\n\s+Purpose: (missing|still the template's text)/.test(e.message));
  writePurpose(join(dir, 'purpose.tags.md'), 'tags');
  draftItem(repo, 'alpha', itemBody({cap: 'nowhere'}));
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^record-incomplete \(retry-safe\): a record is incomplete\.\nitem\.alpha\.md: incomplete: 1 section\n\s+Capability: nowhere: wrong: no such capability; the capabilities are [^\n]*\n[\s\S]*answer: edit the draft, then govkit record submit p1 item --id alpha/.test(e.message));
  writeItem(join(dir, 'item.alpha.md'), itemBody({deps: ['ghost']}));
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^record-incomplete \(retry-safe\): a record is incomplete\.\nitem\.alpha\.md: incomplete: 1 section\n\s+Depends on: wrong: depends on "ghost", which is neither wanted nor delivered/.test(e.message));
  writeItem(join(dir, 'item.alpha.md'), itemBody());
  edit(join(dir, 'item.alpha.md'), /^- status: wanted$/m, '- status: dropped');
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^draft-invalid \(retry-safe\): item\.alpha\.md: its status is "dropped"/.test(e.message));
  edit(join(dir, 'item.alpha.md'), /^- status: dropped$/m, '- status: wanted');
  edit(join(dir, 'item.alpha.md'), /^- authority: .*$/m, '- authority: me');   // the command writes authority: a filled one is no refusal, and the route overwrites it
  assert.match(route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes', check: true}).output, /^check passed/);
  edit(join(dir, 'item.alpha.md'), /^- authority: me$/m, '- authority: (written by the command)');
  const saved = read(appr); writeFileSync(appr, saved.replace(/^summary: .*$/m, 'summary:'));   // touched, but a key is empty
  refused('record-incomplete', () => take(repo, 'intent approved', {owner: 'yes'}), 'retry-safe');
  assert.equal(records(repo).length, 1, 'nothing was committed');
  writeFileSync(appr, saved);
  take(repo, 'intent approved', {owner: 'yes'});
  assert.equal(records(repo).length, 2);
}));

test('intent approved: an approval is required once a purpose or an item is drafted', () => inRepo(repo => {
  seed(repo);
  plan(repo); firstLook(ctx(repo));
  draftItem(repo, 'alpha');
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^record-missing \(retry-safe\): a purpose or an item is drafted, so the approval is required/.test(e.message));
}));

test('an item delivered, dropped or in progress is not drafted over; a record that moved since the draft is changed', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}, beta: {add: 'B works'}, gamma: {add: 'G works'}, delta: {add: 'D works'}}});
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  fill(join(dir, 'governance-ledger.approval.md'));
  // Drafted while open; then alpha is delivered (a plan on main with an accepted completion), gamma dropped, delta taken by a plan.
  draftItem(repo, 'alpha', itemBody({add: 'Other'}));
  draftItem(repo, 'gamma', itemBody({add: 'G works better'}));
  draftItem(repo, 'delta', itemBody({add: 'D works better'}));
  mkdirSync(join(repo, 'plans', 'old'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'old', 'plan.md'), '# Plan: old\n\nItems: alpha\n');
  writeFileSync(join(repo, 'plans', 'old', 'ledger.md'), '# Plan ledger: old\n\n---\n\nentry: 1\nkind: completion\nrecord: plan-ledger\noutcome: accepted\nsummary: done\n\n## A\nx\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'old plan accepted');
  itemDrop(ctx(repo), {id: 'gamma', owner: 'not now'});
  const holder = ctx(repo, {GOVKIT_SESSION: 'holder-p9'});
  start(holder, {action: 'planning', name: 'p9'}); firstLook(holder, 'p9'); openChange(holder, {name: 'p9', items: 'delta'});
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^item-not-open \(stop\): the item alpha cannot be changed here: it was delivered\./.test(e.message));
  rmSync(join(dir, 'item.alpha.md'));
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^item-not-open \(stop\): the item gamma cannot be changed here: it is dropped\./.test(e.message));
  rmSync(join(dir, 'item.gamma.md'));
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^item-not-open \(stop\): the item delta cannot be changed here: it is in progress in the plan p9\./.test(e.message));
  rmSync(join(dir, 'item.delta.md'));
  draftItem(repo, 'beta', itemBody({add: 'B works better'}));
  const moved = readRecord(repo, 'items/beta.md').replace('summary: outcome of beta', 'summary: changed elsewhere');
  commitRecords({repo, files: [{path: 'items/beta.md', content: moved}], message: 'another session'});
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^changed \(retry-safe\): items\/beta\.md changed on the records branch since item\.beta\.md was drafted; .*govkit draft p1 item beta again/.test(e.message));
}));

test('intent routes: plan written needs a plan draft; withdrawn, blocked and findings commit research only', () => inRepo(repo => {
  seed(repo);
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  assert.throws(() => take(repo, 'plan written', {owner: 'yes'}), e => e instanceof Refusal && /^no-plan-draft \(retry-safe\): the plan is not drafted: govkit draft p1 plan --items <id>\[,<id>\]; the change is opened only on the owner's yes\. Nothing was committed\.$/.test(e.message));
  draftItem(repo, 'alpha');
  assert.throws(() => take(repo, 'blocked'), e => e instanceof Refusal && /^needs-owner-route \(retry-safe\): item\.alpha\.md records what the owner wants/.test(e.message));
  refused('needs-owner', () => take(repo, 'withdrawn'), 'owner-action');
  fill(researchDraft(repo), {extra: {status: 'open'}});
  const out = take(repo, 'withdrawn', {owner: 'stop this'}).output;
  assert.deepEqual(git(repo, 'show', '--name-only', '--format=', 'records').trim().split('\n'), ['research.md']);
  assert.match(out, /^commit: [0-9a-f]+ on records: research\.md\nnext: withdrawn for plan p1\n$/);
  assert.equal(readRecord(repo, 'items/alpha.md'), null);
  // findings: research with an open finding line, at the intent stage.
  plan(repo); firstLook(ctx(repo));
  fill(researchDraft(repo), {extra: {status: 'open'}, open: true});
  assert.match(take(repo, 'findings').output, /^commit: [0-9a-f]+ on records: research\.md\nnext: planning for plan p1\nRun: govkit start planning p1\n$/);
}));

test('intent approved is refused once the change is open; a planning route on a change branch for another plan is refused', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}}});
  plan(repo); firstLook(ctx(repo));
  git(repo, 'branch', 'change/p1');
  assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && /^wrong-checkout \(stop\): the change change\/p1 is open/.test(e.message));
}));

// ---- items, item show, item drop
test('items: in order, by capability, ready only, and all; item show prints the file', () => inRepo(repo => {
  seed(repo, {items: {beta: {deps: ['alpha'], add: 'B'}, alpha: {}, other: {cap: 'notes', add: 'C'}, gone: {status: 'dropped', note: 'dropped: not now', add: 'D'}}});
  const lines = items(ctx(repo)).output.split('\n');
  assert.deepEqual(lines.map(l => l.split(':')[0]), ['- alpha', '- beta', '- other', '']);
  assert.match(items(ctx(repo), {ready: true}).output, /^- alpha: .*\n- other: .*\n$/);
  assert.equal(items(ctx(repo), {capability: 'tags'}).output, 'none\n');
  assert.match(items(ctx(repo), {all: true}).output, /\n- gone: outcome of gone — dropped \(not now\) · touches notes · depends on nothing\n$/);
  refused('bad-name', () => items(ctx(repo), {capability: 'Bad'}), 'retry-safe');
  assert.equal(itemShow(ctx(repo), {id: 'alpha'}).output, `${readRecord(repo, 'items/alpha.md')}\nScenarios (a plan may refer to one by its number or its name):\n- alpha · Notes can be searched · 1 (A word finds a note)\n`);
  assert.throws(() => itemShow(ctx(repo), {id: 'alpah'}), e => e instanceof Refusal && /^no-such-item \(retry-safe\): there is no item "alpah" on the records branch; the items are alpha, beta, gone, other.*alpha/.test(e.message));
}));

test('items: a stale item reads stale with the reason of govkit open, for each cause, and is left out of --ready', () => inRepo(repo => {
  const base = seed(repo, {items: {chg: {change: true}, twin: {add: 'Notes are tidy'}, bad: {change: true, base: 'not-a-commit'}, fresh: {add: 'Notes have tags'}}});
  writeFileSync(join(repo, 'capabilities/notes.md'), read(join(repo, 'capabilities/notes.md')).replace('Notes are kept in a file.', 'Notes are kept in two files.')
    + '\n### Requirement: Notes are tidy (R2)\nNotes are tidy.\n\n#### Scenario: A note is added\n- WHEN a note is added\n- THEN it is tidy\n\n(plan `other`)\n');
  git(repo, 'commit', '-q', '-am', 'R1 moved, R2 added');
  const line = id => items(ctx(repo)).output.split('\n').find(l => l.startsWith(`- ${id}: `));
  const short = git(repo, 'rev-parse', '--short', base).trim();
  assert.equal(line('chg'), `- chg: outcome of chg — stale: notes R1 changed since its base ${short} · touches notes · depends on nothing`);
  assert.equal(line('twin'), '- twin: outcome of twin — stale: notes already has a requirement "Notes are tidy" (R2) · touches notes · depends on nothing');
  assert.equal(line('bad'), '- bad: outcome of bad — stale: its base "not-a-commit" is not a commit of this repository · touches notes · depends on nothing');
  assert.equal(line('fresh'), '- fresh: outcome of fresh — ready · touches notes · depends on nothing');
  assert.equal(items(ctx(repo), {ready: true}).output, '- fresh: outcome of fresh — ready · touches notes · depends on nothing\n');
}));

test('item drop: needs the owner; refuses an item another wanted item depends on, or one in progress; then commits', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}, beta: {deps: ['alpha'], add: 'B'}, solo: {add: 'S'}}});
  refused('needs-owner', () => itemDrop(ctx(repo), {id: 'beta'}), 'owner-action');
  assert.throws(() => itemDrop(ctx(repo), {id: 'alpha', owner: 'no'}), e => e instanceof Refusal && /^item-needed \(stop\): the wanted item beta depends on alpha/.test(e.message));
  git(repo, 'branch', 'change/p9');
  const wt = join(repo, '.govkit', 'worktrees', 'p9');
  git(repo, 'worktree', 'add', '-q', wt, 'change/p9');
  mkdirSync(join(wt, '.govkit', 'drafts', 'plan-p9'), {recursive: true});
  writeFileSync(join(wt, '.govkit', 'drafts', 'plan-p9', '.start.json'), JSON.stringify({items: ['solo']}));
  assert.throws(() => itemDrop(ctx(repo), {id: 'solo', owner: 'no'}), e => e instanceof Refusal && /^item-not-open \(stop\): the item solo is in progress in the plan p9/.test(e.message));
  const out = itemDrop(ctx(repo), {id: 'beta', owner: 'not any more'}).output;
  assert.match(out, /^item: beta · dropped\ncommit: [0-9a-f]+ on records: items\/beta\.md\n$/);
  const beta = readRecord(repo, 'items/beta.md');
  assert.match(beta, /^- status: dropped$/m); assert.match(beta, /^- note: dropped: not any more$/m);
  refused('item-not-open', () => itemDrop(ctx(repo), {id: 'beta', owner: 'again'}), 'stop');
  refused('no-such-item', () => itemDrop(ctx(repo), {id: 'nope', owner: 'x'}), 'retry-safe');
}));

// ---- govkit.yaml
test('govkit.yaml: the action\'s rules and read paths in the inputs, a missing path marked; a malformed file refuses', () => inRepo(repo => {
  seed(repo);
  config(repo, 'publication: manual\nactions:\n  planning:\n    rules:\n      - Ask before naming a capability.\n    read:\n      - README.md\n      - docs/missing.md\n  execute:\n    rules:\n      - Not shown to planning.\n');
  const o = plan(repo).output;
  assert.match(o, /## Project rules for this action\n\n- Ask before naming a capability\.\n\nRead before you go on:\n- README\.md\n- docs\/missing\.md \(missing\)\n/);
  assert.ok(!o.includes('Not shown to planning'));
  config(repo, 'publication: sometimes\n');
  assert.throws(() => plan(repo), e => e instanceof Refusal && /^bad-config \(stop\): govkit\.yaml .*malformed.*Nothing was written\.$/.test(e.message));
  assert.throws(() => take(repo, 'blocked'), e => e instanceof Refusal && /^bad-config \(stop\): .*Nothing was committed\.$/.test(e.message));
  config(repo, 'actions:\n  planning:\n    colour: blue\n');
  refused('bad-config', () => plan(repo), 'stop');
}));

// ---- the command line
const kit = (repo, ...args) => spawnSync('node', [KIT, ...args], {cwd: repo, encoding: 'utf8', env: NOLAUNCH});
test('govkit.mjs: the usage names the new commands; old forms are usage errors; draft, items and item run', () => inRepo(repo => {
  const h = kit(repo, 'help');
  assert.equal(h.status, 0);
  for (const s of ['govkit next [<name>]', 'govkit draft <name> item <id>', 'govkit open <name> --items <id>[,<id>]', 'govkit items [--capability <c>] [--ready] [--all]', 'govkit item drop <id> --owner', '[--fresh] [--full]', 'govkit rule <name>', 'govkit standard <name>']) assert.ok(h.stdout.includes(s), s);
  assert.equal(kit(repo, 'start', 'planning', 'demo', '--plan', 'p1').status, 2);
  assert.equal(kit(repo, 'open', 'demo', 'p1', '--item', 'a').status, 2);
  assert.equal(kit(repo, 'item', 'list').status, 2);
  seed(repo, {items: {alpha: {}}});
  assert.equal(kit(repo, 'start', 'planning', 'p1').status, 0); assert.equal(kit(repo, 'level', 'p1', 'risk', 'low', 'openness', 'low', 'reach', 'low', '--why', 'small', '--why', 'clear', '--why', 'local').status, 0);
  const d = kit(repo, 'draft', 'p1', 'item', 'beta');
  assert.equal(d.status, 0); assert.match(d.stdout, /^draft: .*item\.beta\.md\n/);
  assert.match(kit(repo, 'items', '--ready').stdout, /^- alpha: /);
  assert.equal(kit(repo, 'item', 'show', 'alpha').stdout, `${readRecord(repo, 'items/alpha.md')}\nScenarios (a plan may refer to one by its number or its name):\n- alpha · Notes can be searched · 1 (A word finds a note)\n`);
  const r = kit(repo, 'route', 'planning', 'p1', 'intent', 'approved');
  assert.equal(r.status, 1); assert.match(r.stderr, /^needs-owner \(owner-action\)/);
  const p = spawnSync('bash', ['-c', `node "${KIT}" items | head -5`], {cwd: repo, encoding: 'utf8', env: NOLAUNCH});
  assert.equal(p.status, 0); assert.match(p.stdout, /^- alpha: /);
  const s1 = kit(repo, 'start', 'planning', 'p2'), n = s1.stdout.split('\n').length - 1;
  assert.equal(s1.stdout.split('\n')[0], `This output is ${n} lines. Read it whole.`); assert.equal(s1.stdout.split('\n')[1], 'Next command: govkit record submit p2 (after you answer the drafts); then govkit route planning p2 "intent approved" --check'); assert.equal(s1.stdout.split('\n')[2], '');
  assert.ok(s1.stdout.trimEnd().split('\n').at(-1).includes('govkit route planning p2 "intent approved" --check'), 'the last lines name it too');
}));

test('an item left without a summary gets its title; the approval\'s concerns and an empty Follow-ups read are written by the command', () => inRepo(repo => {
  seed(repo); plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  draftItem(repo, 'alpha'); writeItem(join(dir, 'item.alpha.md'), itemBody(), '');
  const got = submitDraft(join(dir, 'item.alpha.md'));
  assert.ok(got.complete && !/^summary/m.test(got.output), got.output);
  fill(join(dir, 'governance-ledger.approval.md'));
  writeFileSync(join(dir, 'governance-ledger.approval.md'), read(join(dir, 'governance-ledger.approval.md')).replace('## Follow-ups read\nFilled in.', '## Follow-ups read\n'));
  take(repo, 'intent approved', {owner: 'yes, as shown'});
  assert.match(readRecord(repo, 'items/alpha.md'), /^- summary: It works$/m);
  assert.match(readRecord(repo, 'ledger.md'), /^concerns: alpha \(notes\)$/m);
  assert.match(readRecord(repo, 'ledger.md'), /## Follow-ups read\nnone open\n/);
}));

test('a Follow-ups read left empty is incomplete while a follow-up is open for the capability', () => inRepo(repo => {
  seed(repo); plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  setFollowUp(ctx(repo), {id: addFollowUp(ctx(repo), {for: 'notes', summary: 'Check the alpha path', why: 'W', seen: 'S'}).id, status: 'open', owner: 'yes'});
  draftItem(repo, 'alpha');
  fill(join(dir, 'governance-ledger.approval.md'));
  writeFileSync(join(dir, 'governance-ledger.approval.md'), read(join(dir, 'governance-ledger.approval.md')).replace('## Follow-ups read\nFilled in.', '## Follow-ups read\n'));
  assert.match(submitDraft(join(dir, 'governance-ledger.approval.md')).output, /Follow-ups read: missing: 1 open or offered follow-up to answer: /);
}));

test('Follow-ups read is checked on the simple path for an offered follow-up, and passes once answered', () => inRepo(repo => {
  seed(repo); plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo), file = join(dir, 'governance-ledger.approval.md');
  const offered = addFollowUp(ctx(repo), {for: 'notes', summary: 'Check the alpha path', why: 'W', seen: 'S'}).id;
  draftItem(repo, 'alpha');
  fill(file);
  writeFileSync(file, read(file).replace('## Follow-ups read\nFilled in.', '## Follow-ups read\n'));
  assert.match(submitDraft(file).output, new RegExp(`Follow-ups read: missing: 1 open or offered follow-up to answer: ${offered}`), 'an offered follow-up is settled in this same ask, on the simple path too');
  writeFileSync(file, read(file).replace('## Follow-ups read\n', `## Follow-ups read\n- keep ${offered}: still wanted\n`));
  assert.equal(submitDraft(file).complete, true, 'answered, the simple path passes');
}));

test('start planning labels an owner-raised open follow-up [owner] and keeps the newest first', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}}});
  const ownerId = addFollowUp(ctx(repo), {for: 'notes', summary: 'Keep the note format', why: 'W', seen: 'S', owner: 'yes, keep it'}).id;
  const agentId = addFollowUp(ctx(repo), {for: 'notes', summary: 'Zoom the note display', why: 'W', seen: 'S'}).id;
  setFollowUp(ctx(repo), {id: agentId, status: 'open', owner: 'yes, show it'});
  const o = start(ctx(repo), {action: 'planning', name: 'p1', capability: 'notes'}).output;
  assert.match(o, new RegExp(`- ${ownerId} \\[owner\\] · for notes · Keep the note format`));
  assert.match(o, new RegExp(`- ${agentId} · for notes · Zoom the note display`));
  assert.ok(o.indexOf(`- ${agentId} ·`) < o.indexOf(`- ${ownerId} [owner]`), 'the newest first, whatever raised it');
  assert.match(o, /Other open follow-ups: 0 — list them: govkit follow-up list --status open/);
  assert.match(o, /Other research entries: 0 — list them: govkit research list; show one: govkit research show <n>/);
}));

// ---- a record changed by another session between the checks and the commit (r5 finding 2)
test('a concurrent change to an item or a purpose between the check and the commit is refused changed; a ledger is retried', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}}});
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  edit(join(dir, 'item.alpha.md'), 'It works.', 'It works, MINE.');
  fill(join(dir, 'governance-ledger.approval.md'));
  let n = 0;
  const theirs = readRecord(repo, 'items/alpha.md').replace('It works.', 'It works, THEIRS.');
  const other = () => { if (n++) return; commitRecords({repo, files: [{path: 'items/alpha.md', content: theirs}], message: 'other session'}); };
  assert.throws(() => checked({...ctx(repo), afterCheck: other}, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'}),
    e => e instanceof Refusal && /^changed \(retry-safe\): items\/alpha\.md changed on the records branch since item\.alpha\.md was drafted; .*Nothing was committed\.$/.test(e.message));
  assert.equal(records(repo)[0], 'other session');
  assert.equal(readRecord(repo, 'items/alpha.md'), theirs);
  // The same for a purpose.
  rmSync(join(dir, 'item.alpha.md'));
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'notes'});
  edit(join(dir, 'purpose.notes.md'), 'keeps notes.', 'keeps notes, MINE.');
  n = 0;
  const purpose = readRecord(repo, 'capabilities/notes/purpose.md').replace('keeps notes.', 'keeps notes, THEIRS.');
  const other2 = () => { if (n++) return; commitRecords({repo, files: [{path: 'capabilities/notes/purpose.md', content: purpose}], message: 'other session 2'}); };
  refused('changed', () => checked({...ctx(repo), afterCheck: other2}, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'}), 'retry-safe');
  assert.equal(readRecord(repo, 'capabilities/notes/purpose.md'), purpose);
  // A ledger another session appended to meanwhile is read again and the route goes through.
  rmSync(join(dir, 'purpose.notes.md'));
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'notes'});
  edit(join(dir, 'purpose.notes.md'), 'keeps notes, THEIRS.', 'keeps notes, MINE.');
  n = 0;
  const entry = 'entry: 1\nkind: approval\nrecord: governance-ledger\naction: planning\nroute: intent approved\ndate: 2026-01-01\nsession: s9\nauthority: theirs\nbase: none\nsummary: theirs\n\n## Approved\nx\n';
  const ledger = () => { if (n++) return; commitRecords({repo, files: [{path: 'ledger.md', content: appendEntry('', entry)}], message: 'other ledger'}); };
  const out = checked({...ctx(repo), afterCheck: ledger}, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'}).output;
  assert.match(out, /^commit: [0-9a-f]+ on records: capabilities\/notes\/purpose\.md, ledger\.md\n/);
  assert.equal(records(repo)[1], 'other ledger');
  assert.match(readRecord(repo, 'ledger.md'), /^authority: theirs$[\s\S]*^authority: yes$/m);
}));

test('item drop: an item changed by another session between the check and the commit is refused changed', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}}});
  const theirs = readRecord(repo, 'items/alpha.md').replace('It works.', 'It works, THEIRS.');
  let n = 0;
  const other = () => { if (n++) return; commitRecords({repo, files: [{path: 'items/alpha.md', content: theirs}], message: 'other session'}); };
  refused('changed', () => itemDrop({...ctx(repo), afterCheck: other}, {id: 'alpha', owner: 'not now'}), 'retry-safe');
  assert.equal(readRecord(repo, 'items/alpha.md'), theirs);
}));

// ---- a stale item approved again as written (r5 finding 7)
test('a stale item drafted again and left as it is is collected by intent approved; it is then fresh, and an untouched fresh draft is not', () => inRepo(repo => {
  seed(repo, {items: {old: {change: true}, fresh: {}, still: {change: true}}});
  writeFileSync(join(repo, 'capabilities/notes.md'), read(join(repo, 'capabilities/notes.md')).replace('Notes are kept in a file.', 'Notes are kept in two files.'));
  git(repo, 'commit', '-q', '-am', 'R1 moved');
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'q'}); firstLook(c, 'q');
  refused('item-stale', () => openChange(c, {name: 'q', items: 'old'}), 'owner-action');
  draft(c, {name: 'q', kind: 'item', id: 'old'}); draft(c, {name: 'q', kind: 'item', id: 'fresh'});
  fill(join(intentDir(repo, 'q'), 'governance-ledger.approval.md'));
  const out = checked(c, {action: 'planning', name: 'q', route: 'intent approved', owner: 'yes, still as written'}).output;
  assert.match(out, /items\/old\.md/); assert.doesNotMatch(out, /items\/fresh\.md/);
  const planned = out.split('## What can be planned now')[1];
  assert.match(planned, /\n- old: /); assert.match(planned, /\n- fresh: /); assert.doesNotMatch(planned, /\n- still: /);
  assert.match(items(ctx(repo)).output, /\n- old: outcome of old — ready · /);
  assert.match(items(ctx(repo)).output, /\n- still: outcome of still — stale: notes R1 changed since its base /);
  const rec = readRecord(repo, 'items/old.md');
  assert.match(rec, new RegExp(`^- base: ${git(repo, 'rev-parse', '--short', 'HEAD').trim()}`, 'm'));
  assert.match(rec, /^- authority: .*yes, still as written/m);
  start(c, {action: 'planning', name: 'q2'}); firstLook(c, 'q2');
  assert.match(openChange(c, {name: 'q2', items: 'old'}).output, /^opened: change\/q2\n/);
}));

// ---- govkit draft refuses an item that is not open, at once (r5 finding 9)
test('draft: a delivered, dropped or elsewhere-in-progress item is refused item-not-open at once; nothing is written', () => inRepo(repo => {
  seed(repo, {items: {alpha: {}, gamma: {add: 'G works'}, delta: {add: 'D works'}}});
  mkdirSync(join(repo, 'plans', 'old'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'old', 'plan.md'), '# Plan: old\n\nItems: alpha\n');
  writeFileSync(join(repo, 'plans', 'old', 'ledger.md'), '# Plan ledger: old\n\n---\n\nentry: 1\nkind: completion\nrecord: plan-ledger\noutcome: accepted\nsummary: done\n\n## A\nx\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'old plan accepted');
  itemDrop(ctx(repo), {id: 'gamma', owner: 'not now'});
  const holder = ctx(repo, {GOVKIT_SESSION: 'holder-p9'});
  start(holder, {action: 'planning', name: 'p9'}); firstLook(holder, 'p9'); openChange(holder, {name: 'p9', items: 'delta'});
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo), before = read(join(dir, '.start.json'));
  for (const [id, re] of [['alpha', /^item-not-open \(stop\): the item alpha was delivered; .*Nothing was written\.$/],
    ['gamma', /^item-not-open \(stop\): the item gamma is dropped; only a wanted item is drafted again\. Nothing was written\.$/],
    ['delta', /^item-not-open \(stop\): the item delta is in progress in the plan p9; .*Nothing was written\.$/]]) {
    assert.throws(() => draft(ctx(repo), {name: 'p1', kind: 'item', id}), e => e instanceof Refusal && re.test(e.message), id);
    assert.ok(!existsSync(join(dir, `item.${id}.md`)), id);
  }
  assert.equal(read(join(dir, '.start.json')), before);
}));

// ---- a purpose draft must be the purpose of its capability (r5 finding 9)
test('intent approved: a purpose draft that is empty, headed for another capability, or with an empty Purpose field is draft-invalid', () => inRepo(repo => {
  seed(repo);
  plan(repo); firstLook(ctx(repo));
  const dir = intentDir(repo);
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'});
  fill(join(dir, 'governance-ledger.approval.md'));
  const p = join(dir, 'purpose.tags.md'), orig = read(p);
  for (const [text, re] of [
    ['', /^record-incomplete \(retry-safe\): a record is incomplete\.\npurpose\.tags\.md: incomplete: [\s\S]*it must begin "# tags"/],
    [PURPOSE('other'), /^record-incomplete \(retry-safe\): a record is incomplete\.\npurpose\.tags\.md: incomplete: [\s\S]*it must begin "# tags"/],
    [PURPOSE('tags').replace('- **Why it exists:** the owner forgets things.', '- **Why it exists:**'), /^record-incomplete \(retry-safe\): a record is incomplete\.\npurpose\.tags\.md: incomplete: [\s\S]*Purpose: missing: Why it exists/],
    [PURPOSE('tags').replace('- **Success:** the owner remembers.\n', ''), /^record-incomplete \(retry-safe\): a record is incomplete\.\npurpose\.tags\.md: incomplete: [\s\S]*Purpose: missing: Success/]]) {
    writeFileSync(p, text);
    assert.throws(() => take(repo, 'intent approved', {owner: 'yes'}), e => e instanceof Refusal && re.test(e.message), JSON.stringify(text.slice(0, 30)));
  }
  writeFileSync(p, orig); writePurpose(p, 'tags');
  assert.match(take(repo, 'intent approved', {owner: 'yes'}).output, /^commit: /);
}));

test('draft: several draft processes at once each leave their registration in .start.json', async () => {
  const repo = mkdtempSync(join(tmpdir(), 'kit-test-'));   // not inRepo: that removes the folder when its function returns, before the processes end
  try {
    git(repo, 'init', '-q', '-b', 'main'); git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
    writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
    seed(repo, {items: {alpha: {}}});
    assert.equal(kit(repo, 'start', 'planning', 'p1').status, 0);
    const ids = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'];
    const codes = await Promise.all(ids.map(id => new Promise(done => { const c = spawn('node', [KIT, 'draft', 'p1', 'item', id], {cwd: repo, env: NOLAUNCH, stdio: 'ignore'}); c.on('close', done); })));
    assert.deepEqual(codes, ids.map(() => 0));
    const started = JSON.parse(read(join(intentDir(repo), '.start.json')));
    assert.deepEqual(Object.keys(started.drafts).filter(f => f.startsWith('item.')).sort(), ids.map(id => `item.${id}.md`));
    assert.deepEqual(readdirSync(intentDir(repo)).filter(f => f.startsWith('.start.')), ['.start.json']);
  } finally { rmSync(repo, {recursive: true, force: true}); }
});

// ---- corrections go only as far back as they must

test('delivery disposition: delivery corrected goes to execute only with the reviewed plan', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN('p1').replace('Where: here', 'Where: a worker')}), p = join(wt, 'plans/p1/plan.md'), args = {action: 'planning', name: 'p1', route: 'delivery corrected'};
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  refused('open-findings', () => route(ctx(wt), args), 'retry-safe');
  settle(ctx(wt), {name: 'p1', ref: '4.1', status: 'corrected', touches: 'delivery', why: 'the delivery was corrected'});
  // a plan changed since its review is refused, and nothing is committed
  const was = read(p), head = git(wt, 'rev-parse', 'HEAD');
  writeFileSync(p, was.replace('plain grep', 'a slower grep'));
  refused('plan-moved', () => route(ctx(wt), args), 'stop');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head);
  // the reviewed plan: no owner, no check, no approval entry; execute can then be started
  writeFileSync(p, was);
  const out = route(ctx(wt), {...args, disposition: ['4.1=1']}).output;
  assert.match(out, /\nnext: execute for plan p1\nRun: govkit start execute p1\n/);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /Govkit-Route: delivery corrected\nGovkit-Target: plan p1\nGovkit-To: execute\n/);
  const started = start(ctx(wt), {action: 'execute', name: 'p1'}).output;
  assert.match(started, /# Action: execute|You hold the execute card|# Start \(short, the work is handed\): execute/);
  assert.match(started, /govkit hand p1 --unit tasks --tasks 1/, 'the mapped task is handed again though its code did not change');
  assert.doesNotMatch(started, /## Already delivered[\s\S]*- task 1:/, 'its pre-correction evidence does not deliver the repair');
}));

test('delivery disposition: start execute after a correction: a task whose text and code are as its evidence found them is already delivered; the route delivered needs no new evidence', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), back = {action: 'planning', name: 'p1', route: 'delivery corrected'};
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  settle(ctx(wt), {name: 'p1', ref: '4.1', status: 'corrected', touches: 'delivery', why: 'the delivery was corrected'});
  const ledger = join(wt, 'plans/p1/ledger.md');
  const evidence = () => parseLedger(read(ledger)).entries.filter(e => e.header.some(h => h.key === 'kind' && h.value === 'evidence')).map(e => e.raw);
  const before = evidence();
  // Evidence only: the explicit review-only disposition returns straight to the review, with no empty execute to start.
  const out = route(ctx(wt), {...back, disposition: ['4.1=review']}).output;
  assert.match(out, /^next: delivery-review for plan p1$/m, 'the review is next, not an execute');
  assert.doesNotMatch(out, /^next: execute for plan p1$/m);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /Govkit-Route: delivery corrected\nGovkit-Target: plan p1\nGovkit-To: delivery-review\n/);
  // The evidence the task already recorded is unchanged, and no new entry was needed for the review to be next.
  assert.deepEqual(evidence(), before, 'the unchanged evidence stands as the record of the task');
  assert.doesNotMatch(out, /govkit hand p1 --unit tasks/);
}));

test('a re-review may be made in context after an independent review', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Review: .*/m, 'Review: review')});
  const review = () => { start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}); fill(join(draftsIn(wt), 'plan-ledger.plan-review.md')); return join(draftsIn(wt), 'plan-ledger.plan-review.md'); };
  // the first review in context is refused
  const file = review();
  refused('needs-independent', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}), 'stop');
  // an independent review of that action is committed on the branch
  const ledger = join(wt, 'plans/p1/ledger.md');
  writeFileSync(ledger, appendEntry(read(ledger), read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review, as committed by an earlier route');
  // the second, in the planner's context, is taken; the other action still needs its own independent review
  review();
  assert.match(route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
  assert.match(git(wt, 'show', 'HEAD:plans/p1/ledger.md'), /reviewer: same context · model unknown/);
  execute(wt, 'p1', undefined, 'no', 'this session');
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(join(draftsIn(wt), 'plan-ledger.delivery-review.md'));
  refused('needs-independent', () => route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'passed'}), 'stop');
}));

test('review level: a check is taken in context, a review or a challenge needs an independent reviewer; the draft and the card carry the level', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Review: .*/m, 'Review: challenge')}), file = join(draftsIn(wt), 'plan-ledger.plan-review.md');
  const r = start(ctx(wt), {action: 'plan-review', name: 'p1', full: true});
  assert.match(read(file), /^level: challenge$/m);
  assert.match(r.output, /challenge/i);
  assert.match(r.output, /\d\. review `challenge-alternatives`/);
  // without --full the start is short: what is handed and the exact line, what to do on the return, the routes; no plan, items, requirements or card
  const short = start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true}).output;
  assert.match(short, /## What will be handed\n\n- the plan review, at the level challenge, by a fresh reviewer\n- Hand it: govkit hand p1 --unit plan-review\n/);
  assert.match(short, /## When it returns[\s\S]*Judge the return by its entry[\s\S]*Take a route: passed → /);
  assert.ok(short.includes('## Open findings') && short.includes('--full') && !/^## (The plan as it stands|Items of this plan|Requirements now|Standards)/m.test(short) && !/^# Procedure$/m.test(short), 'the short start leaves out the plan, items, requirements, standards and card');
  assert.ok(r.output.includes('## The plan as it stands') && r.output.length > short.length * 2, '--full prints everything');
  fill(file);
  refused('needs-independent', () => route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}), 'stop');
}));

test('a plan review at the level check is done by the planner, so its start is not short', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), out = start(ctx(wt, {GOVKIT_SESSION: 's7'}), {action: 'plan-review', name: 'p1'}).output;
  assert.ok(!out.includes('## What will be handed') && out.includes('## The plan as it stands'));
}));

test('the plan-review card of a check prints only the check steps', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = start(ctx(wt), {action: 'plan-review', name: 'p1'}).output;
  assert.match(c, /\d\. review `check-tasks`/); assert.doesNotMatch(c, /\d\. review `(review-risks|challenge-alternatives)`/); assert.match(c, /^Level check: steps/m);
  assert.match(read(join(draftsIn(wt), 'plan-ledger.plan-review.md')), /^level: check$/m);
}));

test('an old entry header with `depth:` is still a valid entry', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo);
  start(ctx(wt), {action: 'plan-review', name: 'p1'});
  const f = join(draftsIn(wt), 'plan-ledger.plan-review.md');
  fill(f); edit(f, /^level:.*$/m, 'depth: verification');
  assert.match(route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
}));

test('govkit level: an agent may raise it with a reason, only the owner lowers it, and the approval of the Meaning stands', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), p = join(wt, 'plans/p1/plan.md'), args = {name: 'p1'}, review = () => /^Review: (.*)$/m.exec(read(p))[1];
  refused('no-reason', () => level(ctx(wt), {...args, level: 'review'}), 'retry-safe');
  refused('bad-level', () => level(ctx(wt), {...args, level: 'deep', why: 'x'}), 'retry-safe');
  refused('bad-words', () => level(ctx(wt), {...args, level: 'review', why: 'two\nlines'}), 'retry-safe');
  assert.equal(review(), 'check');
  assert.match(level(ctx(wt), {...args, level: 'challenge', why: 'it touches the store'}).output, /check → challenge/);
  assert.equal(review(), 'challenge');
  assert.match(read(p), /^Why: a fixture plan, reviewed in the test's own context · raised: it touches the store$/m);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /^level: challenge \(plan p1\)\n\nGovkit-Level: challenge · raised: it touches the store\n/);
  assert.equal(git(wt, 'status', '--porcelain', '--', 'plans').trim(), '', 'the change is committed alone');
  refused('lower-needs-owner', () => level(ctx(wt), {...args, level: 'review', why: 'less'}), 'stop');
  assert.equal(review(), 'challenge');
  assert.match(level(ctx(wt), {...args, level: 'check', owner: 'a check is enough'}).output, /challenge → check/);
  assert.equal(review(), 'check');
  assert.match(read(p), /raised: it touches the store · set by the owner: a check is enough$/m);
  assert.match(level(ctx(wt), {...args, level: 'check', owner: 'again'}).output, /already check/);
  // other edits to the plan, not yet committed, refuse it
  writeFileSync(p, read(p).replace('plain grep', 'a plain grep'));
  refused('plan-changed', () => level(ctx(wt), {...args, level: 'review', why: 'x'}), 'stop');
  writeFileSync(p, read(p).replace('a plain grep', 'plain grep'));
  // the Meaning's approval is not disturbed: a check passes in context
  start(ctx(wt), {action: 'plan-review', name: 'p1'}); fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'));
  assert.match(route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
  assert.match(git(wt, 'log', '--format=%B', '-3'), /^Govkit-Level: check · set by the owner: a check is enough$/m);
  assert.equal(meaningUnchanged(wt, {name: 'p1', label: 'plan p1'}), true);
}));

// ---- the ratings: govkit level for a plan with ratings
const RATED_LINES = 'Risk: low (first guess): nothing is published\nOpenness: low (first guess): one clear way\nReach: low (first guess): one file';
const RATED_PARTS = '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n';
// A plan with ratings is built by a worker: on the simple path a task kept `here` is refused.
const ratedPlan = () => PLAN().replace(/^Review: .*\nWhy: .*/m, RATED_LINES).replace('## Simpler alternatives considered', RATED_PARTS + '## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');
const line = (p, label) => new RegExp(`^${label}: (.*)$`, 'm').exec(read(p))?.[1];

test('govkit level on a rated plan draft: any rating, with a reason or the owner\'s words, written in the draft and committed nowhere; simple needs the owner', () => inRepo(repo => {
  seededIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = draftChecked(ctx(repo), {plan: ratedPlan()}), p = join(dir, 'plan.md'), args = {name: 'p1'}, before = git(repo, 'rev-parse', 'HEAD');
  refused('no-reason', () => level(ctx(repo), {...args, words: ['risk', 'high']}), 'retry-safe');
  refused('bad-form', () => level(ctx(repo), {...args, words: ['risk']}), 'retry-safe');
  refused('bad-form', () => level(ctx(repo), {...args, words: ['risk', 'huge'], why: 'x'}), 'retry-safe');
  refused('bad-form', () => level(ctx(repo), {...args, words: ['check'], why: 'x'}), 'retry-safe');
  refused('simple-needs-owner', () => level(ctx(repo), {...args, words: ['simple'], why: 'x'}), 'stop');
  assert.match(level(ctx(repo), {...args, words: ['risk', 'high', 'openness', 'middle'], why: ['it touches the store', 'design choice']}).output, /risk low → high, openness low → middle/);
  assert.equal(line(p, 'Risk'), 'high: it touches the store'); assert.equal(line(p, 'Openness'), 'middle: design choice'); assert.match(line(p, 'Reach'), /^low \(first guess\)/);
  level(ctx(repo), {...args, words: ['risk', 'low'], owner: 'it is only a note'});   // the planner may lower a rating in the draft
  assert.equal(line(p, 'Risk'), 'low: set by the owner: it is only a note');
  assert.match(level(ctx(repo), {...args, words: ['reach', 'low'], why: 'one file'}).output, /Ratings of plan p1/);   // the same rating, still a first guess: made firm
  assert.equal(line(p, 'Reach'), 'low: one file');
  assert.match(level(ctx(repo), {...args, words: ['reach', 'low'], why: 'one file'}).output, /already low/);
  level(ctx(repo), {...args, words: ['simple'], owner: 'take the simple path'});
  assert.equal(line(p, 'Path'), 'simple: take the simple path'); assert.equal(line(p, 'Risk'), 'low: set by the owner: it is only a note');
  assert.equal(git(repo, 'rev-parse', 'HEAD'), before, 'nothing is committed before the change is open');
}));

test('govkit level <plan> simple with the owner\'s words writes the Path line only: each rating, its reason and its first-guess mark stay as they were', () => inRepo(repo => {
  seededIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  const dir = draftChecked(ctx(repo), {plan: ratedPlan()}), p = join(dir, 'plan.md'), was = read(p), args = {name: 'p1', words: ['simple']};
  assert.match(was, /^Risk: low \(first guess\): nothing is published$/m);
  level(ctx(repo), {...args, owner: 'yes, take the simple path'});
  const now = read(p);
  assert.equal(now, was.replace('Reach: low (first guess): one file', 'Reach: low (first guess): one file\nPath: simple: yes, take the simple path'), 'the Path line is the only change');
  for (const l of ['Risk: low (first guess): nothing is published', 'Openness: low (first guess): one clear way', 'Reach: low (first guess): one file']) assert.ok(now.split('\n').includes(l), l);
  level(ctx(repo), {...args, owner: 'simple, I said'});
  assert.equal(read(p), was.replace('Reach: low (first guess): one file', 'Reach: low (first guess): one file\nPath: simple: simple, I said'), 'said again: the Path line is replaced and nothing else');
}));

test('govkit level on a rated plan: an agent raises with a reason in a commit of its own, only the owner lowers, the owner\'s word for simple is a Path line, the approval stands', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: ratedPlan().replace(/ \(first guess\)/g, '')}), p = join(wt, 'plans/p1/plan.md'), args = {name: 'p1'};
  refused('no-reason', () => level(ctx(wt), {...args, words: ['risk', 'high']}), 'retry-safe');
  assert.match(level(ctx(wt), {...args, words: ['risk', 'high', 'reach', 'middle'], why: ['it touches the store', 'multiple parts']}).output, /risk low → high, reach low → middle/);
  assert.equal(line(p, 'Risk'), 'high: nothing is published · raised: it touches the store');
  assert.equal(line(p, 'Reach'), 'middle: one file · raised: multiple parts');
  assert.match(git(wt, 'log', '-1', '--format=%B'), /^level: risk high, reach middle \(plan p1\)\n\nGovkit-Level: risk high, reach middle · raised: risk: it touches the store; reach: multiple parts\n/);
  assert.equal(git(wt, 'status', '--porcelain', '--', 'plans').trim(), '', 'committed alone');
  const head = git(wt, 'rev-parse', 'HEAD');
  refused('lower-needs-owner', () => level(ctx(wt), {...args, words: ['risk', 'low', 'openness', 'middle'], why: ['cheaper', 'simpler']}), 'stop');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head, 'a refused lower writes nothing, not even the raise beside it'); assert.match(line(p, 'Risk'), /^high/); assert.match(line(p, 'Openness'), /^low/);
  assert.match(level(ctx(wt), {...args, words: ['risk', 'high'], why: 'again'}).output, /already high/);
  level(ctx(wt), {...args, words: ['risk', 'low'], owner: 'it is only a note'});
  assert.match(line(p, 'Risk'), /^low: nothing is published · raised: it touches the store · set by the owner: it is only a note$/);
  assert.match(git(wt, 'log', '-1', '--format=%B'), /^Govkit-Level: risk low · set by the owner: it is only a note$/m);
  level(ctx(wt), {...args, words: ['simple'], owner: 'take the simple path'});
  assert.equal(line(p, 'Path'), 'simple: take the simple path'); assert.match(line(p, 'Risk'), /^low:/, 'the ratings are left as they were');
  assert.match(git(wt, 'log', '-1', '--format=%B'), /^Govkit-Level: simple · set by the owner: take the simple path$/m);
  refused('simple-needs-owner', () => level(ctx(wt), {...args, words: ['simple'], why: 'x'}), 'stop');
  writeFileSync(p, read(p).replace('plain grep', 'a plain grep'));
  refused('plan-changed', () => level(ctx(wt), {...args, words: ['risk', 'high'], why: 'x'}), 'stop');
  writeFileSync(p, read(p).replace('a plain grep', 'plain grep'));
  assert.equal(meaningUnchanged(wt, {name: 'p1', label: 'plan p1'}), true, 'the approval of the Meaning stands');
}));

test('a raise off the simple path names the plan review as next and says the owner is to be told; a raise of openness after a passed review says a re-check is due', () => inRepo(repo => {
  seededIntent(repo);
  const simple = ratedPlan().replace(/ \(first guess\)/g, '').replace(/## Executive summary\n\n- A sample\.\n\n/, '');
  const wt = openAndPlan(repo, {plan: simple}), args = {name: 'p1'};
  assert.equal(next(ctx(wt), args).action, 'execute', 'simple work goes from the plan to the build');
  const said = level(ctx(wt), {...args, words: ['reach', 'high'], why: 'it touches the store too'}).output;
  assert.match(said, /off the simple path: the plan review is next, by a fresh reviewer, and the reviewed plan is put to the owner before more is built\. Tell the owner now; they accept at the end\./);
  assert.doesNotMatch(said, /re-check/, 'no review had passed, so none is to be checked again');
  assert.equal(next(ctx(wt), args).action, 'plan-review');
  assert.match(next(ctx(wt), args).output, /next: plan-review for plan p1/);
}));

test('raising openness on an unapproved review-first plan clears reviewFirst and says the plan is now ask-first', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'middle', 'openness', 'low', 'reach', 'low']});
  start(ctx(wt), {action: 'planning', name: 'p1'});
  draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  const dir = draftsIn(wt), file = join(dir, 'plan.md');
  writeFileSync(file, ratedPlan().replace(/ \(first guess\)/g, '').replace('Risk: low', 'Risk: middle'));
  const opened = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}).output;
  assert.match(opened, /no ask: the plan has no design choice/);
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, '.start.json'), JSON.stringify({reviewFirst: true}));
  const said = level(ctx(wt), {name: 'p1', words: ['openness', 'middle'], why: 'a design choice'}).output;
  assert.match(said, /now ask-first: it must be put to the owner before its review/);
  assert.equal(startOf(dir).reviewFirst, undefined);
}));

test('the routes refuse a plan whose rating is lower than at the approval, or that has gained a Path line, with no level commit holding the owner\'s words', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: ratedPlan().replace(/ \(first guess\)/g, '').replace('Risk: low', 'Risk: high')}), p = join(wt, 'plans/p1/plan.md'), args = {name: 'p1'}, was = read(p);
  const go = () => start(ctx(wt), {action: 'plan-review', name: 'p1'});
  go();   // as approved: fine
  writeFileSync(p, was.replace('Risk: high', 'Risk: low'));
  refused('rating-lowered', go, 'stop');
  git(wt, 'commit', '-qam', 'edit by hand');   // committed by hand: still no owner's words
  refused('rating-lowered', go, 'stop');
  start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
  refused('rating-lowered', () => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}), 'stop');
  git(wt, 'revert', '--no-edit', 'HEAD');
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  writeFileSync(p, was.replace('Reach: low', 'Path: simple: i said so\nReach: low'));
  refused('rating-lowered', go, 'stop');
  writeFileSync(p, was);
  level(ctx(wt), {...args, words: ['risk', 'low'], owner: 'it is only a note'});   // the owner's words, by the command: allowed
  go();
  level(ctx(wt), {...args, words: ['simple'], owner: 'take the simple path'});
  go();
  level(ctx(wt), {...args, words: ['openness', 'high'], why: 'a raise needs no owner'});
  go();
}));

test('an old "Independent review: no" line reads as a check: the review is taken in context', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace(/^Review: .*\nWhy: .*/m, 'Independent review: no: a one-line edit')});
  start(ctx(wt), {action: 'plan-review', name: 'p1'}); fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'));
  assert.match(route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'}).output, /^commit: /);
}));

// ---- Phase 1 ratings follow the context and carry one reason per factor.
test('Phase 1 ratings are recorded with distinct reasons, not requested upfront', () => inRepo(repo => {
  seed(repo); const c = ctx(repo), dir = intentDir(repo);
  const out = start(c, {action: 'planning', name: 'p1'}).output;
  assert.doesNotMatch(out, /## First look/);
  refused('no-reason', () => level(c, {name: 'p1', words: ['risk', 'low', 'openness', 'low', 'reach', 'low'], why: 'one reason'}), 'retry-safe');
  const said = level(c, {name: 'p1', words: ['risk', 'low', 'openness', 'low', 'reach', 'low'], why: ['small risk', 'clear approach', 'one file']}).output;
  assert.match(said, /Ratings for what starts now/);
  const ratings = JSON.parse(read(join(dir, '.start.json'))).phaseOneRatings;
  assert.equal(ratings.risk.reason, 'small risk'); assert.equal(ratings.openness.reason, 'clear approach'); assert.equal(ratings.reach.reason, 'one file');
}));

test('Phase 1 names the intake and the intended planner profile without stopping intake', () => inRepo(repo => {
  seed(repo); const c = ctx(repo, {GOVKIT_SESSION: 's1', PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-sonnet-5-5', PI_REASONING_LEVEL: 'medium'});
  assert.match(start(c, {action: 'planning', name: 'p1'}).output, /## Profile/);
  const out = level(c, {name: 'p1', words: ['risk', 'low', 'openness', 'high', 'reach', 'high'], why: ['safe', 'open choice', 'wide']}).output;
  assert.match(out, /The planner starts on the strong-architect/);
}));

// The model check at the yes: a session weaker than the planner's profile is not stopped when the yes starts the planner, and is stopped as before for simple work and where no planner can start.
const weakAtYes = (repo, look) => {
  const c = ctx(repo, {GOVKIT_SESSION: 's1', PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-sonnet-5-5', PI_REASONING_LEVEL: 'medium'}), dir = intentDir(repo);
  seed(repo); start(c, {action: 'planning', name: 'p1'});
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  firstLook(c, 'p1', look);
  return c;
};
const YES = {action: 'planning', name: 'p1', route: 'intent approved and planning', owner: 'yes, plan it now', check: true};
test('model check at the yes: a weaker session is not stopped when the yes starts the planner (the host can start one, and the place is free)', () => inRepo(repo => {
  const c = weakAtYes(repo, ['risk', 'middle', 'openness', 'high', 'reach', 'high']), {l} = fake({'agent detach': {out: {}}});
  assert.doesNotThrow(() => route({...c, launcher: l}, YES), 'the planner is started on its profile, so this session is not stopped for it');
}));
test('model check at the yes: a weaker session is stopped as before where the host cannot start a planner', () => inRepo(repo => {
  const c = weakAtYes(repo, ['risk', 'middle', 'openness', 'high', 'reach', 'high']);
  refused('planner-weaker', () => route(c, YES), 'retry-safe');
}));
test('model check at the yes: a weaker session is stopped as before where the place cannot be made (the folder is taken)', () => inRepo(repo => {
  const c = weakAtYes(repo, ['risk', 'middle', 'openness', 'high', 'reach', 'high']), {l} = fake({'agent detach': {out: {}}});
  mkdirP(join(repo, worktreeDir('p1'), 'kept'), {recursive: true});   // a folder with something in it is taken; an empty one counts as absent
  refused('planner-weaker', () => route({...c, launcher: l}, YES), 'retry-safe');
}));
test('model check at the yes: a weaker session is not stopped for simple work where a planner can be started, and is stopped where it carries on as the planner (no launcher, or work done in place)', () => inRepo(repo => {
  const c = weakAtYes(repo, ['risk', 'low', 'openness', 'low', 'reach', 'low']), {l} = fake({'agent detach': {out: {}}});
  refused('planner-weaker', () => route(c, YES), 'retry-safe');
  writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({noChange: true}));   // an item with no requirement text, so the work may be done in place
  level(c, {name: 'p1', words: ['in-place', 'the read-me shows the line']});
  refused('planner-weaker', () => route({...c, launcher: l}, YES), 'retry-safe');
  level(c, {name: 'p1', words: ['in-place', 'off']});
  assert.doesNotThrow(() => route({...c, launcher: l}, YES), 'the planner is started on its profile, so this session is not stopped for it');
}));
test('model check at approve-and-stop: a weaker session is not stopped for the planner when the work is beyond simple and the host can start one (the planner is started later)', () => inRepo(repo => {
  const c = weakAtYes(repo, ['risk', 'middle', 'openness', 'high', 'reach', 'high']), {l} = fake({'agent detach': {out: {}}});
  assert.doesNotThrow(() => route({...c, launcher: l}, {...YES, route: 'intent approved', owner: 'yes'}));
}));
test('model check at approve-and-stop: a weaker session is not stopped for simple work where a planner can be started, and is stopped where none can', () => inRepo(repo => {
  const c = weakAtYes(repo, ['risk', 'low', 'openness', 'low', 'reach', 'low']), {l} = fake({'agent detach': {out: {}}});
  refused('planner-weaker', () => route(c, {...YES, route: 'intent approved', owner: 'yes'}), 'retry-safe');
  assert.doesNotThrow(() => route({...c, launcher: l}, {...YES, route: 'intent approved', owner: 'yes'}));
}));

// ---- the mark of work done in place (govkit level <plan> in-place)
const markedStart = repo => JSON.parse(read(join(intentDir(repo), '.start.json'))).inPlace;
test('the mark of work done in place: kept at the first look with its check; refused unless all three ratings are low or when an item holds requirement text; a raise takes it off and says a planner takes the work', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  const c = ctx(repo), mark = (...words) => level(c, {name: 'p1', words: ['in-place', ...words]});
  start(c, {action: 'planning', name: 'p1'});
  refused('no-phase-one-ratings', () => mark('the read-me shows the line'), 'retry-safe');
  level(c, {name: 'p1', words: ['risk', 'low', 'openness', 'low', 'reach', 'middle'], why: ['two files', 'clear scope', 'local reach']});
  refused('in-place-not-low', () => mark('the read-me shows the line'), 'stop');
  firstLook(c, 'p1');
  refused('bad-form', () => mark(), 'retry-safe');
  refused('bad-form', () => level(c, {name: 'p1', words: ['in-place', 'x'], why: 'y'}), 'retry-safe');
  draft(c, {name: 'p1', kind: 'item', id: 'beta'}); writeItem(join(intentDir(repo), 'item.beta.md'), itemBody({add: 'Notes have tags'}));
  refused('in-place-requirement', () => mark('the read-me shows the line'), 'stop');
  writeItem(join(intentDir(repo), 'item.beta.md'), itemBody({noChange: true}));
  const marked = mark('the read-me shows the line').output;
  assert.match(marked, /marked as done in place by this session, shown right by: the read-me shows the line/);
  assert.match(marked, /command first in backticks.*manual look before closing/);
  assert.deepEqual(markedStart(repo), {check: 'the read-me shows the line'});
  assert.match(mark('the read-me shows the line').output, /already marked/);
  const raised = level(c, {name: 'p1', words: ['risk', 'middle', 'openness', 'low', 'reach', 'low'], why: ['it reaches the check', 'clear scope', 'local reach']}).output;
  assert.match(raised, /The mark of work done in place is taken off: the work now goes to a planner/);
  assert.equal(markedStart(repo), undefined);
  firstLook(c, 'p1'); mark('the read-me shows the line');
  assert.match(mark('off').output, /taken off plan p1: the work now goes to a planner/);
  assert.equal(markedStart(repo), undefined);
  assert.match(mark('off').output, /not marked as done in place; nothing was written/);
}));
test('the mark of work done in place: taking it off is refused while the change\'s folder holds an edit, and says to put the edit back first', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1');
  level(ctx(repo), {name: 'p1', words: ['in-place', 'the read-me shows the line']});
  const wt = join(repo, worktreeDir('p1')), drafts = join(wt, '.govkit', 'drafts', 'plan-p1');   // the branch and folder the yes will make (task 5), cut by hand here
  git(repo, 'worktree', 'add', '-q', '-b', 'change/p1', wt);
  mkdirP(drafts, {recursive: true}); writeFileSync(join(drafts, '.start.json'), read(join(intentDir(repo), '.start.json')));
  writeFileSync(join(wt, 'NOTES.md'), 'an edit\n');
  const off = () => level(ctx(wt), {name: 'p1', words: ['in-place', 'off']});
  refused('edit-in-folder', off, 'stop');
  assert.throws(off, e => /holds an edit \(NOTES\.md\); put the edit back first/.test(e.message));
  rmSync(join(wt, 'NOTES.md'));
  assert.match(off().output, /taken off plan p1: the work now goes to a planner/);
}));
test('the mark of work done in place survives a new start of planning after the first look, and after the yes the next step named is its closing route', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1');
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({noChange: true}));
  level(c, {name: 'p1', words: ['in-place', 'the read-me shows the line']});
  start(c, {action: 'planning', name: 'p1'});
  assert.deepEqual(markedStart(repo), {check: 'the read-me shows the line'});
  fill(join(intentDir(repo), 'governance-ledger.approval.md'));
  const approved = checked(c, {action: 'planning', name: 'p1', route: 'intent approved and planning', owner: 'yes, edit it'}).output;
  assert.match(approved, /^\d+\. act `edit-in-place`/m);
  assert.doesNotMatch(approved, /^\d+\. (?:judge|act) `develop-meaning`/m);
  const said = next(c, {name: 'p1'}).output;
  assert.match(said, /It is done in place: the session that took it makes the edit in [^\n]+, then closes it: govkit route planning p1 "done in place"\./);
}));
// Work marked as done in place, drafted and ready for its ask (the trial runs, moment 1: three of four sessions recorded the yes on a route that holds the work).
const markedForAsk = repo => {
  seededIntent(repo, {name: 'p0'});
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1');
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(intentDir(repo), 'item.alpha.md'), itemBody({noChange: true}));
  level(c, {name: 'p1', words: ['in-place', 'the read-me shows the line']});
  fill(join(intentDir(repo), 'governance-ledger.approval.md'));
  return c;
};
test('in-place eligibility is checked again before the owner ask if the starting item gains a requirement', () => inRepo(repo => {
  const c = markedForAsk(repo), file = join(intentDir(repo), 'item.alpha.md');
  writeItem(file, itemBody({add: 'Notes have tags'}));
  const args = {action: 'planning', name: 'p1', route: 'intent approved and planning'};
  refused('in-place-requirement', () => route(c, {...args, check: true}), 'stop');
  refused('in-place-requirement', () => route(c, {...args, owner: 'yes'}), 'stop');
}));
const startOf = dir => JSON.parse(read(join(dir, '.start.json')));
test('work done in place: the text at the yes names the one route that opens the change for the edit, and the holding route only for a hold', () => inRepo(repo => {
  const c = markedForAsk(repo);
  const asked = route(c, {action: 'planning', name: 'p1', route: 'intent approved', check: true}).output;
  assert.match(asked, /^Ask the owner\. At their yes take this one route[^\n]*: govkit route planning p1 "intent approved and planning" --owner "<their words>"$/m);
  assert.match(asked, /^Only when the owner says to hold the work: govkit route planning p1 "intent approved" --owner/m);
  assert.doesNotMatch(asked, /^Ask the owner, then: /m, 'no second line that names the holding route for a yes');
  // govkit open records no approval of what is wanted: before the item is approved it names the one route
  assert.throws(() => open(c, {name: 'p1', items: 'alpha', approved: 'yes'}), e => /^item-not-approved \(owner-action\)/.test(e.message) && /"intent approved and planning"/.test(e.message));
  assert.equal(existsSync(join(repo, '.govkit', 'worktrees', 'p1')), false, 'nothing was opened');
}));
test('work done in place: a yes recorded on the holding route keeps the mark and names the edit as next, with no second ask; govkit open then makes the place for the edit', () => inRepo(repo => {
  const c = markedForAsk(repo), wt = join(repo, '.govkit', 'worktrees', 'p1');
  const held = checked(c, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes, fix it now'}).output;
  assert.match(held, /stays marked as done in place/); assert.match(held, /govkit open p1 --items alpha/);
  assert.doesNotMatch(held, /What can be planned now|govkit draft/, 'no plan is offered for it');
  assert.equal(existsSync(wt), false, 'the holding route opens nothing');
  assert.deepEqual(markedStart(repo), {check: 'the read-me shows the line'});
  assert.match(next(c, {name: 'p1'}).output, /marked as done in place and the owner's yes to what is wanted is recorded \("yes, fix it now"\): no new ask and no plan[^\n]*govkit open p1 --items alpha/);
  start(c, {action: 'planning', name: 'p1'});   // a new start keeps the mark and the yes
  const out = open(c, {name: 'p1', items: 'alpha'}).output;
  assert.match(out, /^opened for the edit: change\/p1 /m); assert.match(out, /govkit route planning p1 "done in place"/);
  assert.match(out, /^\d+\. act `edit-in-place`/m);
  assert.match(out, /^next: the route done in place for plan p1/m);
  const st = startOf(join(wt, '.govkit', 'drafts', 'plan-p1'));
  assert.deepEqual(st.inPlace, {check: 'the read-me shows the line'}); assert.equal(st.itemYes.words, 'yes, fix it now');
  assert.equal(existsSync(join(wt, 'plans', 'p1', 'plan.md')), false, 'no plan is written');
  assert.match(next(ctx(wt), {name: 'p1'}).output, /It is done in place: [^\n]*govkit route planning p1 "done in place"\./);
}));
test('work done in place: govkit open with the owner\'s words, for an item already wanted, keeps the mark and names the edit and its closing route', () => inRepo(repo => {
  const c = markedForAsk(repo);
  checked(c, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'});
  rmSync(intentDir(repo), {recursive: true, force: true});   // a session that kept nothing of the yes
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1');
  level(c, {name: 'p1', words: ['in-place', 'the read-me shows the line']});
  refused('needs-owner', () => open(c, {name: 'p1', items: 'alpha'}), 'owner-action');
  const out = open(c, {name: 'p1', items: 'alpha', approved: 'yes, go on'}).output;
  assert.match(out, /stays marked as done in place: no plan is written, and the owner is not asked again/);
  const st = startOf(join(repo, '.govkit', 'worktrees', 'p1', '.govkit', 'drafts', 'plan-p1'));
  assert.deepEqual(st.inPlace, {check: 'the read-me shows the line'}); assert.equal(st.itemYes.words, 'yes, go on');
}));

test('in-place marking scopes the starting item and ignores a queued requirement', () => inRepo(repo => {
  seed(repo); const c = ctx(repo), dir = intentDir(repo); start(c, {action: 'planning', name: 'p1'}); firstLook(c);
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody({noChange: true}));
  draft(c, {name: 'p1', kind: 'item', id: 'beta'}); writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes have tags', deps: ['alpha']}));
  refused('in-place-requirement', () => level(c, {name: 'p1', words: ['in-place', 'inspect']}), 'stop');
  level(c, {name: 'p1', words: ['in-place', 'inspect'], items: 'alpha'});
  fill(join(dir, 'governance-ledger.approval.md'));
  assert.match(route(c, {action: 'planning', name: 'p1', route: 'intent approved and planning', start: 'alpha', check: true}).output, /Ask the owner/);
}));

test('changing the path renders the new Phase 2 card without erasing the plan draft', () => inRepo(repo => {
  const wt = toMeaning(repo); const c = ctx(wt);
  const dir = draftChecked(c, {plan: ratedPlan()}), file = join(dir, 'plan.md');
  const before = read(file); const out = level(c, {name: 'p1', words: ['openness', 'high'], why: 'a design choice'}).output;
  assert.match(out, /# Action: planning/); assert.match(out, /`develop-meaning`/);
  assert.ok(read(file).includes('plain grep')); assert.ok(before.includes('plain grep'));
}));

// Real Git is necessary here: the CLI must distinguish retired and primary cwd and read committed terminal receipts.
test('intake continuation keeps local ownership until the matching receipt and preserves fresh handoffs', () => {
  let root, fakeDir;
  try {
    inRepo(repo => {
      root = repo;
      seed(repo);
      config(repo, 'in_place:\n  - README.md\n');
      const host = fake({'agent detach': {out: {}}});
      fakeDir = dirname(host.l.cli);
      const retired = join(repo, worktreeDir('previous'));
      mkdirSync(retired, {recursive: true});
      const accepted = name => git(repo, 'commit', '-q', '--allow-empty', '-m', `Fixture receipt\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan ${name}`);
      accepted('previous');
      accepted('local'); // Same name, but predates this place.
      const caller = 'continuing-session';
      const cli = (cwd, live, ...args) => spawnSync(process.execPath, [KIT, ...args], {
        cwd, encoding: 'utf8', timeout: 10_000, env: {...NOLAUNCH, GOVKIT_SESSION: caller, PASEO_AGENT_ID: caller,
          ...(live ? {GOVKIT_LAUNCHER: 'paseo', GOVKIT_PASEO_CLI: host.l.cli, PASEO_HOME: fakeDir} : {})},
      });
      const ok = (cwd, live, ...args) => {
        const r = cli(cwd, live, ...args);
        assert.equal(r.status, 0, r.stderr || String(r.error ?? args));
        return r.stdout;
      };
      const no = (cwd, live, code, ...args) => {
        const r = cli(cwd, live, ...args);
        assert.equal(r.status, 1, r.stderr || String(r.error ?? args));
        assert.match(r.stderr, new RegExp(`^${code} `));
      };
      const draftIntent = (name, item, {live = false, simple = false, inPlace = false} = {}) => {
        ok(retired, live, 'start', 'planning', name, '--request', item);
        const c = ctx(repo, {GOVKIT_SESSION: caller});
        firstLook(c, name, ['risk', simple ? 'low' : 'middle', 'openness', 'low', 'reach', 'low']);
        draft(c, {name, kind: 'item', id: item});
        writeItem(join(intentDir(repo, name), `item.${item}.md`), itemBody({noChange: true}));
        if (inPlace) level(c, {name, words: ['in-place', 'the read-me shows the edit']});
        fill(join(intentDir(repo, name), 'governance-ledger.approval.md'));
      };
      const approve = (name, live, stop = false) => {
        const args = ['route', 'planning', name, stop ? 'intent approved' : 'intent approved and planning'];
        ok(retired, live, ...args, '--check');
        return ok(retired, live, ...args, '--owner', 'yes');
      };
      const runs = () => host.calls().filter(a => a[0] === 'run').length;
      const assertOwned = (name, live) => {
        for (const origin of [repo, retired]) {
          ok(origin, live, 'start', 'planning', name);
          no(origin, live, 'active-change', 'start', 'planning', 'unrelated', '--request', 'not now');
        }
        assert.equal(existsSync(intentDir(repo, 'unrelated')), false);
      };
      try {
        draftIntent('local', 'alpha');
        assert.match(approve('local', false), /this session carries on as the planner/);
        accepted('other-change');
        assertOwned('local', false);
        ok(retired, false, 'route', 'planning', 'local', 'withdrawn', '--owner', 'stop this change');

        draftIntent('in-place', 'beta', {live: true, simple: true, inPlace: true});
        assert.match(approve('in-place', true), /next: the route done in place/);
        assertOwned('in-place', true);
        assert.equal(runs(), 0);
        writeFileSync(join(repo, worktreeDir('in-place'), 'README.md'), 'edit in the worktree\n');
        ok(retired, true, 'route', 'planning', 'in-place', 'done in place');
        ok(repo, false, 'start', 'planning', 'primary-again', '--request', 'new topic');

        draftIntent('wanted', 'gamma', {live: true});
        approve('wanted', true, true);
        assert.equal(existsSync(join(repo, worktreeDir('wanted'))), false);
        assert.equal(runs(), 0);
        ok(retired, true, 'start', 'planning', 'wanted');
        firstLook(ctx(repo), 'wanted', ['risk', 'middle', 'openness', 'low', 'reach', 'low']);
        assert.match(ok(retired, true, 'hand', 'wanted', '--unit', 'planning', '--items', 'gamma'), /its planner owns it/);
        no(retired, true, 'planner-holds', 'start', 'planning', 'wanted');
        assert.equal(runs(), 1);

        draftIntent('simple-next', 'delta', {live: true, simple: true});
        assert.match(approve('simple-next', true), /its planner owns it/);
        no(repo, true, 'planner-holds', 'start', 'planning', 'simple-next');
        assert.equal(runs(), 2);

        draftIntent('transfer', 'epsilon');
        approve('transfer', false);
        assert.match(ok(retired, true, 'hand', 'transfer', '--unit', 'planning', '--brief', join(repo, 'README.md')), /the new session owns this change/);
        no(repo, true, 'planner-holds', 'start', 'planning', 'transfer');
        assert.equal(runs(), 3);

        draftIntent('uncertain', 'zeta', {live: true});
        host.set({run: {out: {}}});
        const out = approve('uncertain', true);
        assert.match(out, /the start may have happened/);
        assert.doesNotMatch(out, /start it again|carry on as its planner/);
        const id = /govkit-hand=(planning-[\d-]+)/.exec(out)?.[1];
        assert.ok(id, out);
        assert.match(ok(retired, true, 'hand', 'wait', id), /launch still uncertain/);
        no(retired, true, 'planner-uncertain', 'hand', 'uncertain', '--unit', 'planning', '--items', 'zeta');
        no(repo, true, 'planner-uncertain', 'hand', 'uncertain', '--unit', 'planning', '--brief', join(repo, 'README.md'));
        assert.equal(runs(), 4, 'an uncertain launch is never started twice');
      } finally {
        try {
          const paths = () => git(repo, 'worktree', 'list', '--porcelain').split('\n').filter(l => l.startsWith('worktree ')).map(l => l.slice(9));
          for (const wt of paths().slice(1)) git(repo, 'worktree', 'remove', '--force', wt);
          assert.deepEqual(paths(), [repo]);
        } finally { rmSync(fakeDir, {recursive: true, force: true}); }
      }
    });
  } finally {
    assert.ok(!root || !existsSync(root));
    assert.ok(!fakeDir || !existsSync(fakeDir));
  }
});

// ---- atomic task lifecycle: the new task format is required of every new plan, and a task boundary change needs new evidence
// (plan atomic-task-slicing). The task block is the shape the plan template now asks for; `write: null` omits the Write line.
const NEWTASK = (o = {}) => `### 1. Add search

Realizes: Notes can be searched

${o.write === null ? '' : `Write: ${o.write ?? '`search.txt`'}`}

Read: \`README.md\`

Mechanical: ineligible: it needs judgment about the wording
- 1.1 \`new: search.txt\`: the search file is made
Proof: \`test -f search.txt\` shows the file is there
Where: ${o.where ?? 'a worker'}
Profile: ${o.profile ?? 'executor: the search wording is judged'}
`;
const NEWPLAN = (o = {}) => {
  let text = PLAN('p1', ['alpha']).replace(/### 1\. Add search[\s\S]*$/, NEWTASK(o));
  if (o.ratings) text = text.replace(/^Review: .*\nWhy: .*$/m, `Risk: ${o.ratings[0]}: it is bounded\nOpenness: ${o.ratings[1]}: one way is clear\nReach: ${o.ratings[2]}: one file`).replace('## Simpler alternatives considered', RATED_PARTS + '## Simpler alternatives considered');
  return text;
};
const refusedAt = (fn, re) => assert.throws(fn, e => e instanceof Refusal && re.test(e.message), `expected a refusal matching ${re}`);
// The task block, and the plan around it, that an earlier kit wrote: its Read line is one line of prose, it has no Write and no
// Mechanical line, and its plan-written commit carries no record of the format. It is seeded as history, never made by taking the
// marker off a fresh start.
const OLDTASK = `### 1. Add search

Realizes: Notes can be searched
Read: the files read to write the task: \`README.md\`
- 1.1 \`new: search.txt\`: the search file is made
Proof: \`test -f search.txt\` shows the file is there
Where: a worker
Profile: executor: the search wording is judged
`;
const OLDPLAN = () => NEWPLAN().replace(/### 1\. Add search[\s\S]*$/, OLDTASK);

// One case per way the work goes, each its own test, so every path's refusal is exercised on its own.
const NO_WRITE_ROUTES = {
  simple: repo => { const wt = toMeaning(repo, {name: 'p1', words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
    start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
    writeFileSync(join(wt, '.govkit', 'drafts', 'plan-p1', 'plan.md'), NEWPLAN({write: null, ratings: ['low', 'low', 'low']}));
    return () => checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}); },
  'meaning-first': repo => { seededIntent(repo); start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo), 'p1');
    const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: NEWPLAN({write: null})}).worktree;
    start(ctx(wt), {action: 'planning', name: 'p1'});
    return () => checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, as shown'}); },
  'review-first': repo => { seededIntent(repo); start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo), 'p1');
    const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: NEWPLAN({write: null, ratings: ['middle', 'low', 'middle']})}).worktree;
    start(ctx(wt), {action: 'planning', name: 'p1'});
    return () => checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, as shown'}); },
};
for (const [way, make] of Object.entries(NO_WRITE_ROUTES))
  test(`atomic task lifecycle: a new plan with no Write line is refused at plan written, on ${way} planning`, () => inRepo(repo => refusedAt(make(repo), /Write|task 1/)));

test('atomic format persistence: a committed new plan stays in the format after a later action replaces the start draft', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: NEWPLAN()}), planFile = join(wt, 'plans', 'p1', 'plan.md');
  passPlanReview(wt);                                   // the review's start replaces the draft the format was recorded in
  start(ctx(wt), {action: 'planning', name: 'p1'});
  // The correction takes both new fields off the task: its Write list and its eligibility.
  writeFileSync(planFile, read(planFile).replace(/^Write: .*\n\n?/m, '').replace(/^Mechanical: .*\n/m, ''));
  refusedAt(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'}), /task 1|Write|Mechanical/);
  const receipt = recordSubmit(ctx(wt), {name: 'p1', kind: 'plan'});
  assert.equal(receipt.complete, false, `the plan receipt refuses the plan once its fields are gone: ${receipt.output}`);
  assert.ok(receipt.rows.some(x => x.name === 'task 1' && /Write|Mechanical/.test(x.status)), JSON.stringify(receipt.rows));
}));

test('atomic format persistence: a plan committed before the format keeps its old treatment, from its committed history', () => inRepo(repo => {
  seededIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo), 'p1');
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: NEWPLAN()}).worktree;
  // The history an earlier kit left on the change branch: the plan written in the old shape, with no format in the commit.
  const planFile = join(wt, 'plans', 'p1', 'plan.md');
  mkdirSync(join(wt, 'plans', 'p1'), {recursive: true});
  writeFileSync(planFile, OLDPLAN());
  git(wt, 'add', 'plans/p1/plan.md');
  git(wt, 'commit', '-q', '-m', 'planning: plan written (plan p1)');
  // The drafts of that plan are long gone (they are transient and kept out of Git): planning starts on the plan the branch holds.
  rmSync(join(wt, '.govkit', 'drafts', 'plan-p1'), {recursive: true, force: true});
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const record = JSON.parse(read(join(wt, '.govkit', 'drafts', 'plan-p1', '.start.json')));
  assert.ok(!Object.keys(record).some(k => /format|shape|version/i.test(k)), 'a plan already committed on the branch records no format at a fresh start');
  const receipt = recordSubmit(ctx(wt), {name: 'p1', kind: 'plan'});
  assert.ok(receipt.complete, `a plan committed before the format keeps its old treatment: ${receipt.output}`);
}));

test('atomic task lifecycle: a fresh plan that omits a label is not quietly read as a legacy one', () => inRepo(repo => {
  seededIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo), 'p1');
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: NEWPLAN({write: null})}).worktree;
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const startFile = join(wt, '.govkit', 'drafts', 'plan-p1', '.start.json'), was = JSON.parse(read(startFile));
  assert.ok(Object.keys(was).some(k => /format|shape|version/i.test(k)), 'a new start records the task format it began with, so a missing label is not read as legacy');
  refusedAt(() => checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, as shown'}), /Write|task 1/);
}));

test('atomic task lifecycle: a fresh plan in the new shape is written through the real check, and its authority is due at plan written', () => inRepo(repo => {
  seededIntent(repo);
  const c = ctx(repo), dir = intentDir(repo), startFile = join(dir, '.start.json'), planFile = join(dir, 'plan.md');
  start(c, {action: 'planning', name: 'p1'}); rateStartingItems(c, 'p1'); draftPlan(c, {name: 'p1', items: 'alpha'});
  writeFileSync(planFile, NEWPLAN());
  assert.ok(!JSON.parse(read(startFile)).check, 'nothing records a check before the command runs one');
  assert.doesNotThrow(() => route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true}), 'a fresh plan in the new shape passes the real check');
  assert.ok(JSON.parse(read(startFile)).check, 'the command recorded the check it made, not one made up for it');
  // The owner's yes is due at plan written: without it the change does not open.
  refusedAt(() => checked(c, {action: 'planning', name: 'p1', route: 'plan written'}), /owner|yes|approv|not-open/i);
  const wt = open(c, {name: 'p1', items: 'alpha', approved: 'yes, as shown'}).worktree;
  start(ctx(wt), {action: 'planning', name: 'p1'});
  assert.doesNotThrow(() => checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, as shown'}));
  assert.match(next(ctx(wt), {name: 'p1'}).output, /next: plan-review for plan p1/);
}));

test('atomic task correction reuse: a Write boundary corrected alone needs its task handed again, though the code did not change', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: NEWPLAN()}), planFile = join(wt, 'plans', 'p1', 'plan.md');
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  for (const f of findingsOf(readLedger(wt, 'p1')).filter(x => x.status === 'open')) settle(ctx(wt), {name: 'p1', ref: `${f.entry}.${f.n}`, status: 'corrected', touches: 'tasks', why: 'a task boundary was corrected'});
  writeFileSync(planFile, read(planFile).replace('Write: `search.txt`', 'Write: `search.txt` `new: notes.md`'));
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'});
  assert.match(next(ctx(wt), {name: 'p1'}).output, /next: execute for plan p1/, 'the correction returns to execute');
  let out = '';
  assert.doesNotThrow(() => { out = start(ctx(wt), {action: 'execute', name: 'p1'}).output; });
  assert.doesNotMatch(out, /## Already delivered/, 'the corrected Write boundary invalidates the earlier evidence');
  assert.match(out, /govkit hand p1 --unit tasks --tasks 1/, 'the task is handed again');
}));

// ---- atomic exact route and reuse regression (plan atomic-task-slicing, task 2.4): the route and its receipt accept a task that reads
// nothing, refuse anything that is not a file, and refuse to keep a legacy Read or a later proof command as unchanged evidence.
const RTASK = (o = {}) => `### 1. Add search

Realizes: Notes can be searched

Write: \`search.txt\`

Read: ${o.read ?? 'none'}

Mechanical: ${o.mechanical ?? 'ineligible: it needs judgment about the wording'}

- 1.1 \`new: search.txt\`: the search file is made
Proof: ${o.proof ?? '`test -f search.txt` shows it is there'}
Where: a worker
Profile: ${o.profile ?? 'executor: the search wording is judged'}
`;
const ROUTE_PLAN = (o = {}) => NEWPLAN().replace(/### 1\. Add search[\s\S]*$/, RTASK(o));
// A fresh planning start with a plan written into its draft, for the receipt and the route to read.
const drafted = (repo, plan) => { const c = ctx(repo), dir = intentDir(repo);
  start(c, {action: 'planning', name: 'p1'}); rateStartingItems(c, 'p1'); draftPlan(c, {name: 'p1', items: 'alpha'});
  writeFileSync(join(dir, 'plan.md'), plan); return c; };

test('atomic exact route: Read: none passes the plan receipt and the written route', () => inRepo(repo => {
  seededIntent(repo);
  const c = drafted(repo, ROUTE_PLAN());
  const receipt = recordSubmit(c, {name: 'p1', kind: 'plan'});
  assert.ok(receipt.complete, `the plan receipt accepts a task whose Read line is "none": ${receipt.output}`);
  assert.doesNotThrow(() => route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true}), 'the written route accepts a task whose Read line is "none"');
}));

test('atomic exact route: a Git tree on an exact file list is refused', () => inRepo(repo => {
  seededIntent(repo);
  const c = drafted(repo, ROUTE_PLAN({read: '`tests/govkit`'}));
  refusedAt(() => route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true}), /tests\/govkit|file|tree|directory/i);
  assert.equal(recordSubmit(c, {name: 'p1', kind: 'plan'}).complete, false, 'the receipt refuses a tree on a list of files too');
}));

test('atomic exact route: a path after none on a list is refused', () => inRepo(repo => {
  seededIntent(repo);
  const c = drafted(repo, ROUTE_PLAN({read: 'none `README.md`'}));
  refusedAt(() => route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true}), /none|README|list|exact/i);
  assert.equal(recordSubmit(c, {name: 'p1', kind: 'plan'}).complete, false, 'the receipt refuses a path left after none as well');
}));

test('atomic reuse regression: a legacy plan whose Read text changed needs its task handed again', () => inRepo(repo => {
  seededIntent(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo), 'p1');
  const wt = openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: NEWPLAN()}).worktree, planFile = join(wt, 'plans', 'p1', 'plan.md');
  // The history an earlier kit left on the change branch: the plan in the old shape, committed with no record of the format.
  writeFileSync(planFile, OLDPLAN());
  git(wt, 'add', 'plans/p1/plan.md'); git(wt, 'commit', '-q', '-m', 'planning: plan written (plan p1)');
  rmSync(join(wt, '.govkit', 'drafts', 'plan-p1'), {recursive: true, force: true});
  // A fresh start on the committed plan: no format marker, so the old shape is kept as the branch holds it.
  start(ctx(wt), {action: 'planning', name: 'p1'});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, as shown'});
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  for (const f of findingsOf(readLedger(wt, 'p1')).filter(x => x.status === 'open')) settle(ctx(wt), {name: 'p1', ref: `${f.entry}.${f.n}`, status: 'corrected', touches: 'tasks', why: 'the Read text was corrected'});
  // Only the legacy Read prose changes: the code and every other term of the task stay as the evidence found them.
  writeFileSync(planFile, read(planFile).replace('Read: the files read to write the task: `README.md`', 'Read: the files read to write the task: `capabilities/notes.md`'));
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'});
  assert.match(next(ctx(wt), {name: 'p1'}).output, /next: execute for plan p1/, 'the correction returns to execute');
  let out = '';
  assert.doesNotThrow(() => { out = start(ctx(wt), {action: 'execute', name: 'p1'}).output; });
  assert.doesNotMatch(out, /## Already delivered/, 'a changed legacy Read text invalidates the earlier evidence');
  assert.match(out, /govkit hand p1 --unit tasks --tasks 1/, 'the task is handed again');
}));

test('atomic reuse regression: a changed later proof command on a new ineligible task needs its task handed again', () => inRepo(repo => {
  seededIntent(repo);
  // The proof of an ineligible task may name more than one command: its first, and a later one the evidence also rests on.
  const wt = openAndPlan(repo, {plan: NEWPLAN().replace(/^Proof: .*$/m, 'Proof: `test -f search.txt` shows it is there, and `test -f README.md` shows the notes')});
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  for (const f of findingsOf(readLedger(wt, 'p1')).filter(x => x.status === 'open')) settle(ctx(wt), {name: 'p1', ref: `${f.entry}.${f.n}`, status: 'corrected', touches: 'tasks', why: 'the later proof command was corrected'});
  const planFile = join(wt, 'plans', 'p1', 'plan.md');
  // Only the second command of an ineligible task's proof changes; its Write, Read, steps and code stay as they were.
  writeFileSync(planFile, read(planFile).replace('`test -f README.md`', '`test -f capabilities/notes.md`'));
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'corrected'});
  assert.match(next(ctx(wt), {name: 'p1'}).output, /next: execute for plan p1/);
  let out = '';
  assert.doesNotThrow(() => { out = start(ctx(wt), {action: 'execute', name: 'p1'}).output; });
  assert.doesNotMatch(out, /## Already delivered/, 'a changed later proof command invalidates the earlier evidence');
  assert.match(out, /govkit hand p1 --unit tasks --tasks 1/);
}));

// ---- atomic Read reporting (plan atomic-task-slicing, task 2.6; plan delivery-check-coordination, task 12): naming a file for
// reading is not granting a write. The changed-files report credits the file the task's Write list owns, and the delivery check's
// own comparison calls an edit to a read-only path unplanned: the two reports agree.
test('atomic Read reporting: a file the task writes is credited and an edit to a read-only path is not, by both reports', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: NEWPLAN()}), planFile = join(wt, 'plans', 'p1', 'plan.md'), text = read(planFile);
  passPlanReview(wt);
  const base = reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit;
  // The task writes search.txt; README.md is only read by it. Both change, in a commit of their own.
  writeFileSync(join(wt, 'search.txt'), 'MADE\n');
  writeFileSync(join(wt, 'README.md'), read(join(wt, 'README.md')) + '\nmore notes\n');
  git(wt, 'add', 'search.txt', 'README.md'); git(wt, 'commit', '-q', '-m', 'the task reads the notes it changed');
  const dc = deliverCheck(wt, {name: 'p1', base, tasks: [1], project: false});
  // Both reports use the approved Write scope: the file the task wrote is credited, and the read-only edit is nobody's write.
  assert.deepEqual({report: changedFilesLines(wt, 'p1', text),
    unplanned: /- Changed outside all task write scopes: (.*)$/m.exec(dc.mech)?.[1], flag: dc.flags.includes('unplanned file (1)')},
  {report: ['- README.md · no task', '- search.txt · task 1'], unplanned: 'README.md', flag: true}, 'a written file is credited and an edit to a read-only path is not, by both reports');
}));

// ---- delivery disposition: neither route may leave a corrected delivery finding without saying what it needs.
test('delivery disposition: plain corrected is no bypass on an unchanged plan, and a mixed correction carries the delivery repair mapping', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  const open = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open');
  assert.equal(open.length, 1);
  const ref = `${open[0].entry}.${open[0].n}`;
  settle(c, {name: 'p1', ref, status: 'corrected', touches: 'delivery', why: 'the check needs its timing evidence'});
  const head = git(wt, 'rev-parse', 'HEAD'), text = read(ledger);
  // The same unchanged plan through plain corrected: without a disposition it must not bounce to review.
  refused('no-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'corrected'}), 'retry-safe');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head); assert.equal(read(ledger), text);
  // Nor may a mapping stand in for an amendment: a delivery-only correction is no task change, so plain corrected refuses it too.
  assert.throws(() => route(c, {action: 'planning', name: 'p1', route: 'corrected', disposition: [`${ref}=review`]}), e =>
    e instanceof Refusal && e.exit === 1 && /disposition|amendment|corrected/i.test(e.message), 'the mapping cannot make corrected a bypass');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head, 'the refusal writes nothing'); assert.equal(read(ledger), text);
  // The evidence-only destination is reached through the delivery route, with the explicit review-only choice.
  assert.match(route(c, {action: 'planning', name: 'p1', route: 'delivery corrected', disposition: [`${ref}=review`]}).output, /^next: delivery-review for plan p1$/m);
}));

test('delivery disposition: corrected with a real reviewed task amendment and an unchanged delivery repair needs the repair mapping', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN('p1').replace('Where: here', 'Where: a worker')}), c = ctx(wt), p = join(wt, 'plans/p1/plan.md');
  passPlanReview(wt); execute(wt);
  // A delivery review with a task wording point and a delivery point, each settled on its own.
  start(c, {action: 'delivery-review', name: 'p1'});
  const file = join(draftsIn(wt), 'plan-ledger.delivery-review.md');
  fill(file);
  writeFileSync(file, read(file).replace('## Findings\nFilled in.', '## Findings\n- [open] the task wording is unclear · evidence: plan.md · touches: tasks\n- [open] the check has no timing evidence · evidence: the check · touches: delivery'));
  route(c, {action: 'delivery-review', name: 'p1', route: 'findings'});
  start(c, {action: 'planning', name: 'p1'});
  const [taskPoint, deliveryPoint] = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open').map(f => `${f.entry}.${f.n}`);
  settle(c, {name: 'p1', ref: taskPoint, status: 'corrected', touches: 'tasks', why: 'the task wording is clearer'});
  settle(c, {name: 'p1', ref: deliveryPoint, status: 'corrected', touches: 'delivery', why: 'the timing evidence was supplied'});
  writeFileSync(p, read(p).replace('the search file is made', 'the search file is made, with a line'));
  const head = git(wt, 'rev-parse', 'HEAD');
  // A task amendment is no substitute for the delivery finding's disposition.
  refused('no-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'corrected'}), 'retry-safe');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head, 'nothing is committed without it');
  const out = route(c, {action: 'planning', name: 'p1', route: 'corrected', disposition: [`${deliveryPoint}=1`]}).output;
  assert.match(out, /^next: execute for plan p1$/m);
  const started = start(c, {action: 'execute', name: 'p1'}).output;
  assert.match(started, /govkit hand p1 --unit tasks --tasks 1/, 'the ordinary hand takes only the repair task');
  assert.doesNotMatch(started, /--tasks 1,2/);
  assert.deepEqual(loopTasks(wt, 'p1'), [], 'the loop takes no ineligible task, so it cannot widen the repair');
}));

test('delivery disposition: an accepted delivery line needs a review disposition; a task mapping is refused and =review returns to the review without reopening a task', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), ledger = join(wt, 'plans/p1/ledger.md');
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  const open = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open');
  assert.equal(open.length, 1);
  const ref = `${open[0].entry}.${open[0].n}`;
  settle(c, {name: 'p1', ref, status: 'accepted', touches: 'delivery', why: 'the timing evidence is accepted as it stands'});
  const head = git(wt, 'rev-parse', 'HEAD'), text = read(ledger);
  // An accepted line is a delivery line too: leaving it unanswered is refused on both correction routes, and nothing is written.
  refused('no-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'delivery corrected'}), 'retry-safe');
  refused('no-disposition', () => route(c, {action: 'planning', name: 'p1', route: 'corrected'}), 'retry-safe');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head); assert.equal(read(ledger), text);
  // An accepted line reopens no task, so naming one is refused.
  assert.throws(() => route(c, {action: 'planning', name: 'p1', route: 'delivery corrected', disposition: [`${ref}=1`]}), e =>
    e instanceof Refusal && e.exit === 1 && /^bad-disposition \(retry-safe\): finding \d+\.\d+ is accepted, not corrected/.test(e.message), 'an accepted line takes =review only');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head, 'the refusal writes nothing'); assert.equal(read(ledger), text);
  // =review returns to the delivery review, records the line as it was accepted, and reopens no task.
  assert.match(route(c, {action: 'planning', name: 'p1', route: 'delivery corrected', disposition: [`${ref}=review`]}).output, /^next: delivery-review for plan p1$/m);
  assert.match(git(wt, 'log', '-1', '--format=%B'), new RegExp(`Govkit-Route: delivery corrected\\nGovkit-Target: plan p1\\nGovkit-To: delivery-review\\n[\\s\\S]*Govkit-Disposition: ${ref.replace('.', '\\.')}=review\\n`));
  assert.deepEqual(repairTasks(wt, 'p1'), [], 'an accepted line reopens no task');
}));

// ---- correction routing guard: a standing plan after an earlier approved task correction is the baseline for a mixed correction.
test('correction routing guard: a mixed correction changes an approved task term, not the plan text anywhere', () => inRepo(repo => {
  seededIntent(repo);
  const wt = openAndPlan(repo), c = ctx(wt), p = join(wt, 'plans/p1/plan.md');
  passPlanReview(wt); execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  const first = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open').map(f => `${f.entry}.${f.n}`);
  assert.equal(first.length, 1);
  settle(c, {name: 'p1', ref: first[0], status: 'corrected', touches: 'tasks', why: 'the task proof is tightened'});
  writeFileSync(p, read(p).replace('Proof: `test -f search.txt` shows the file', 'Proof: `test -f search.txt && test -s search.txt` shows the file is not empty'));
  // A pure planning correction of the tasks needs no delivery mapping and goes back to execute: the standing plan is committed.
  assert.match(route(c, {action: 'planning', name: 'p1', route: 'corrected'}).output, /^next: execute for plan p1$/m);
  execute(wt); findingsOnDelivery(wt);
  start(c, {action: 'planning', name: 'p1'});
  const second = findingsOf(readLedger(wt, 'p1')).filter(f => f.status === 'open').map(f => `${f.entry}.${f.n}`);
  assert.equal(second.length, 1);
  settle(c, {name: 'p1', ref: second[0], status: 'corrected', touches: 'delivery', why: 'the evidence is supplied'});
  const head = git(wt, 'rev-parse', 'HEAD'), ledger = read(join(wt, 'plans/p1/ledger.md'));
  // A change outside the task terms leaves the standing task unchanged: it is no task amendment, so corrected refuses it.
  writeFileSync(p, read(p).replace('cheapest at unit level · task 1', 'cheapest at unit level · task 1, reviewed again'));
  assert.throws(() => route(c, {action: 'planning', name: 'p1', route: 'corrected', disposition: [`${second[0]}=review`]}), e =>
    e instanceof Refusal && /^(bad-disposition|frozen-plan|plan-moved) \(retry-safe\):/.test(e.message), 'a change outside the task terms cannot count as an amendment');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head); assert.equal(read(join(wt, 'plans/p1/ledger.md')), ledger, 'nothing is committed');
  // The same unchanged task named by the mapping is still no amendment: corrected asks for work done in the plan.
  assert.throws(() => route(c, {action: 'planning', name: 'p1', route: 'corrected', disposition: [`${second[0]}=1`], check: true}), e =>
    e instanceof Refusal && /^(bad-disposition|frozen-plan|plan-moved) \(retry-safe\):/.test(e.message), 'an unchanged standing task cannot count as a task amendment');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head); assert.equal(read(join(wt, 'plans/p1/ledger.md')), ledger, 'the check writes nothing');
  // A genuine mixed repair changes the standing task's terms and carries the delivery line's mapping.
  writeFileSync(p, read(p).replace('Proof: `test -f search.txt && test -s search.txt` shows the file is not empty', 'Proof: `test -f search.txt && test -s search.txt` shows a non-empty file'));
  assert.match(route(c, {action: 'planning', name: 'p1', route: 'corrected', disposition: [`${second[0]}=review`]}).output, /^next: execute for plan p1$/m, 'a genuine mixed repair still reopens work');
}));


// ---- pure start, draft, item and approval decisions over plain facts.
const T6 = {name: 'p1', label: 'plan p1'};
const DOC6 = {actions: [{id: 'planning'}, {id: 'plan-review'}, {id: 'execute'}, {id: 'completion'}, {id: 'worker'}]};
const entry6 = (pairs, number = 1) => ({number, header: Object.entries(pairs).map(([key, value]) => ({key, value}))});

test('pure: startAdmission refuses a held build, a wrong next action and a plan of the name on the default branch', () => {
  const held = {held: true, action: null, why: 'held: plan p1 is held by the owner'};
  assert.throws(() => startAdmission({t: T6, stage: 'open', action: 'execute', n: held}), e => /^held \(stop\): execute is refused: held: plan p1 is held by the owner/.test(e.message) && /Nothing was written\./.test(e.message));
  for (const action of ['planning', 'plan-review', 'delivery-review']) assert.doesNotThrow(() => startAdmission({t: T6, stage: 'open', action, n: held}));
  assert.throws(() => startAdmission({t: T6, stage: 'open', action: 'execute', n: {action: 'planning'}}), e => /^not-next \(stop\): the next action for plan p1 is planning, not execute\. Run: govkit start planning p1\./.test(e.message));
  assert.throws(() => startAdmission({t: T6, stage: 'open', action: 'execute', n: {action: null}}), e => /is nothing \(it ended\), not execute\./.test(e.message));
  assert.throws(() => startAdmission({t: T6, stage: 'intent', action: 'planning', n: {}, planOnDefault: true}), e => /^plan-exists \(stop\): plans\/p1\/ is on the default branch: a plan of that name was opened before; choose another name\./.test(e.message));
  assert.doesNotThrow(() => startAdmission({t: T6, stage: 'open', action: 'execute', n: {action: 'execute'}, planOnDefault: true}));
});

test('pure: nextDecision states planning next for intent with no route, a records route, and a held in-place yes', () => {
  const none = nextDecision({doc: DOC6, t: T6, stage: 'intent', last: null, rec: null});
  assert.deepEqual([none.action, none.last, none.stage], ['planning', null, 'intent']);
  assert.match(none.why, /no route has been committed for plan p1, and no change is open for it\./);
  const rec = {action: 'planning', route: 'intent approved'};
  const withRec = nextDecision({doc: DOC6, t: T6, stage: 'intent', rec});
  assert.equal(withRec.last, rec); assert.match(withRec.why, /the last route was planning: intent approved, on the records branch\./);
  const held = nextDecision({doc: DOC6, t: T6, stage: 'intent', rec, heldMark: {words: 'the README reads right', items: ['alpha', 'beta']}});
  assert.match(held.why, /marked as done in place and the owner's yes to what is wanted is recorded \("the README reads right"\)/);
  assert.match(held.why, /govkit open p1 --items alpha,beta/);
});

test('pure: itemsOf trims a valid selection and refuses missing, malformed and repeated item ids', () => {
  assert.deepEqual(itemsOf({items: 'alpha, beta ,gamma'}), ['alpha', 'beta', 'gamma']);
  assert.throws(() => itemsOf({items: ''}), e => /^bad-items \(retry-safe\): name the items the change is for: --items <id>\[,<id>\]\./.test(e.message));
  assert.throws(() => itemsOf({items: 'alpha,Bad'}), e => /^bad-name \(retry-safe\): "Bad" is not a valid item id/.test(e.message));
  assert.throws(() => itemsOf({items: 'alpha,alpha'}), e => /^bad-items \(retry-safe\): an item is named twice in --items alpha,alpha\./.test(e.message));
});

test('pure: draftPlanRefusal refuses an existing draft and an unrated intent, and passes a rated meaning draft', () => {
  assert.throws(() => draftPlanRefusal({t: T6, path: '/d/plan.md', exists: true, stage: 'meaning', rated: true}), e => /^draft-exists \(retry-safe\): the draft \/d\/plan\.md already exists; edit it, or delete it to draft it again\./.test(e.message));
  assert.throws(() => draftPlanRefusal({t: T6, path: '/d/plan.md', exists: false, stage: 'intent', rated: false}), e => /^no-phase-one-ratings \(retry-safe\): Rate the starting items before drafting the plan\./.test(e.message));
  assert.doesNotThrow(() => draftPlanRefusal({t: T6, path: '/d/plan.md', exists: false, stage: 'intent', rated: true}));
  assert.doesNotThrow(() => draftPlanRefusal({t: T6, path: '/d/plan.md', exists: false, stage: 'meaning', rated: false}));
});

test('pure: freshPlanDecision chooses a fresh or in-context plan review from plain ledger entries and re-check facts', () => {
  assert.deepEqual([freshPlanDecision({es: [entry6({kind: 'evidence'})], yes: true}).why, freshPlanDecision({es: [entry6({kind: 'evidence'})], yes: true}).fresh], ['first', true]);
  assert.deepEqual(freshPlanDecision({es: [entry6({kind: 'plan-review', reviewer: 'independent · model'})], replaced: false, first: false, revised: false}), {fresh: false, why: null, reason: '', replaced: false, first: false, revised: false, rc: '', freshLine: false, inContext: false, prior: 0});
  const replaced = freshPlanDecision({es: [entry6({kind: 'plan-review'})], replaced: true, first: false, revised: false});
  assert.equal(replaced.fresh, true); assert.equal(replaced.why, 'replaced'); assert.equal(replaced.reason, 'over half of the protected Meaning was replaced since the last plan review');
  const beyond = freshPlanDecision({es: [], replaced: false, first: false, revised: true, rc: 'fresh reviewer: a new approach'});
  assert.deepEqual([beyond.fresh, beyond.why, beyond.reason], [true, 'beyond', 'a new approach']);
  const missing = freshPlanDecision({es: [], replaced: false, first: false, revised: true, rc: ''});
  assert.deepEqual([missing.fresh, missing.why, missing.reason], [true, 'missing', 'the revised Meaning has no in-context re-check line']);
  const inContext = freshPlanDecision({es: [entry6({kind: 'plan-review'}), entry6({kind: 'approval', approved: 'revised meaning', 're-check': 'in context: one word'}, 2)], replaced: false, first: false});
  assert.deepEqual([inContext.fresh, inContext.why, inContext.revised, inContext.inContext, inContext.rc], [false, null, true, true, 'in context: one word']);
});
