// Feature tests for `govkit assess` and `govkit priorities` and the Intent yes that records an assessment (V3, V4, V5): real repos, locks, child processes and records commits.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, cpSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inRepo, seed, approveIntent, git, ctx, KIT, NOLAUNCH, intentDir, read, INTENT, refused} from './fixtures.mjs';
import {start, advance, queuedYes, approvalEntry} from '../../govkit/bin/lib/milestones.mjs';
import {readRecord, commitRecords} from '../../govkit/bin/lib/store.mjs';
import {assess} from '../../govkit/bin/lib/priorities.mjs';
import {takeLock, changeLockPath} from '../../govkit/bin/lib/hand-store.mjs';
import {appendOnly, appendEntry, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {PRIORITIES_FILE, parseAssessment, parsePriorities} from '../../govkit/bin/lib/priorities-core.mjs';
import {changeFile, planLedger} from '../../govkit/bin/lib/paths.mjs';
import {targetOf, hv} from '../../govkit/bin/lib/target.mjs';
import {approvalBase} from '../../govkit/bin/lib/inputs.mjs';

const runKit = (repo, args) => spawnSync(process.execPath, [KIT, ...args], {cwd: repo, encoding: 'utf8', env: NOLAUNCH});
// Starts the command while the test holds a lock it needs; resolves once it is seen waiting for that lock, and rejects if it ends without waiting.
const WAITS = 'data:text/javascript,' + encodeURIComponent('import {writeSync} from "node:fs"; const wait = Atomics.wait; Atomics.wait = (...a) => { writeSync(2, "waits for a lock\\n"); return wait(...a); };');
const startWaiting = (repo, args) => new Promise((resolve, reject) => {
  const child = spawn(process.execPath, ['--import', WAITS, KIT, ...args], {cwd: repo, env: NOLAUNCH, stdio: ['ignore', 'pipe', 'pipe']});
  let stdout = '', stderr = '';
  const ended = new Promise(done => child.on('close', status => { done({status, stdout, stderr}); reject(new Error(`ended without waiting: ${stderr}`)); }));
  child.stdout.on('data', d => { stdout += d; });
  child.stderr.on('data', d => { stderr += d; if (stderr.includes('waits for a lock')) resolve({ended}); });
  child.on('error', reject);
});
const inRepoAsync = async fn => {
  let src;
  inRepo(r => { src = mkdtempSync(join(tmpdir(), 'kit-async-')); cpSync(r, src, {recursive: true}); });
  try { return await fn(src); } finally { rmSync(src, {recursive: true, force: true}); }
};
const recordsCount = repo => Number(git(repo, 'rev-list', '--count', 'records').trim());
const recordsTip = repo => git(repo, 'rev-parse', 'records').trim();
const makeItems = (ids, o = {}) => Object.fromEntries(ids.map(id => [id, o]));

test('V3: one yes to an Intent and its sequence records their assessments, orders the lists and names the first ready item; a bad line is a note and nothing blocks', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'first');
  const assessed = (o, ...lines) => INTENT(o).replace('nothing to weigh', () => ['nothing to weigh', ...lines].join('\n'));
  start(c, {action: 'planning', name: 'first'});
  writeFileSync(join(dir, 'change.md'), assessed({}, 'Priority: Refactor', 'Value: high: opens now', 'Effort: low'));
  writeFileSync(join(dir, 'change.a-weak.md'), assessed({add: 'Notes have tags'}, 'Priority: Refactor', 'Value: low: little', 'Effort: high'));
  writeFileSync(join(dir, 'change.b-strong.md'), assessed({deps: ['c-step'], add: 'Notes have colours'}, 'Priority: Refactor', 'Value: high: much', 'Effort: low'));
  writeFileSync(join(dir, 'change.c-step.md'), assessed({add: 'Notes have dates'}, 'Priority: Refactor', 'Value: low: a step', 'Effort: high'));
  writeFileSync(join(dir, 'change.d-odd.md'), assessed({add: 'Notes have links'}, 'Value: urgent: now', 'Effort: low'));

  const ask = advance(c, 'first', {check: true}).output, notes = ask.split('\n').filter(l => l.startsWith('note: '));
  assert.ok(notes.some(l => l.includes('d-odd') && l.includes('Value')), 'a line that cannot be read is noted');
  assert.ok(notes.some(l => l.includes('Refactor')), 'a priority that is not listed is noted');
  assert.deepEqual([...advance(c, 'first', {owner: 'yes, all of them'}).queued].sort(), ['a-weak', 'b-strong', 'c-step', 'd-odd']);

  const listed = args => { const r = runKit(repo, args); assert.equal(r.status, 0, r.stderr); return r.stdout; };
  const queued = listed(['items']).split('\n').map(l => /^- ([^:]+):/.exec(l)?.[1]).filter(id => id && id !== 'first');
  assert.deepEqual(queued, ['c-step', 'b-strong', 'a-weak', 'd-odd'], 'after that one yes, a step goes before what needs it, then by value and effort');
  assert.match(listed(['next']), /^first ready: c-step /m);

  assert.equal(advance(c, 'a-weak').transition, 'intent approved', 'a lower item opens out of turn on the same yes');
}));

test('V4: assess sets seven items in one commit, keeps empty, removes none, blocks multiline injection, keeps base & stale detection, refuses bad batches', () => inRepo(repo => {
  const base = seed(repo);
  const ids = ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7'];
  approveIntent(repo, {name: 'batch', items: makeItems(ids)});
  const pRes = runKit(repo, ['priorities', 'Refactor: faster changes', '--owner', 'yes, name Refactor']);
  assert.equal(pRes.status, 0, pRes.stderr);

  const before = recordsCount(repo);
  const res = runKit(repo, [
    'assess',
    'i1 | Refactor | high: line one\nEvil: injected (Cost) | low',
    'i2 | Refactor | middle: decent | middle',
    'i3 | | high: keeps empty | low',
    'i4 | Refactor | low: minor | high',
    'i5 | Refactor | middle: ok | low',
    'i6 | Refactor | high: big | high',
    'i7 | Unlisted | middle: unlisted group | low',
    '--owner', 'yes, assess all seven',
  ]);
  assert.equal(res.status, 0, res.stderr);
  assert.equal(recordsCount(repo), before + 1, 'all seven items in one commit');
  assert.match(res.stdout, /i7.*not listed in priorities\.md/i);
  assert.match(git(repo, 'log', '-1', '--format=%B', 'records'), /yes, assess all seven/);

  // Multiline pasted value reason collapsed to one line; no extra Intent line entered.
  const i1Text = readRecord(repo, changeFile('i1'));
  assert.equal(/^Evil:/m.test(i1Text), false, 'multiline reason cannot inject an extra line');
  assert.equal(parseAssessment(parsePlan(i1Text).intent.strategy).value, 'high');

  // Every item still binds its approval and keeps the earlier base.
  for (const id of ids) {
    const text = readRecord(repo, changeFile(id));
    const ledger = readRecord(repo, planLedger(id));
    assert.equal(queuedYes({text, ledger}, text), true, `${id} still opens on its approval`);
    assert.equal(approvalBase(ledger), base, `${id} keeps the earlier base`);
    const last = parseLedger(ledger).entries.findLast(e => hv(e, 'kind') === 'approval');
    assert.equal(hv(last, 'authority'), 'yes, assess all seven');
  }

  // Empty part keeps existing value; `none` removes it.
  const keepRm = runKit(repo, ['assess', 'i1 | | | none', '--owner', 'drop effort']);
  assert.equal(keepRm.status, 0, keepRm.stderr);
  const a1 = parseAssessment(parsePlan(readRecord(repo, changeFile('i1'))).intent.strategy);
  assert.equal(a1.priority, 'Refactor');
  assert.equal(a1.value, 'high');
  assert.equal(a1.effort, null);

  // Refusals write nothing for any item: missing owner, unknown item, hand-edited item, already-open item.
  const tipBefore = recordsTip(repo);
  assert.notEqual(runKit(repo, ['assess', 'i2 | Refactor | high: x | low']).status, 0);
  assert.notEqual(runKit(repo, ['assess', 'i2 | Refactor | high: x | low', 'missing | Refactor | high: x | low', '--owner', 'ok']).status, 0);
  assert.equal(recordsTip(repo), tipBefore);

  // A delivered item, still "wanted" in its queued copy, refuses the whole batch by name.
  git(repo, 'commit', '-q', '--allow-empty', '-m', 'completion: accepted (plan i4)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan i4\nGovkit-To: integrated');
  const done = runKit(repo, ['assess', 'i2 | Refactor | low: x | low', 'i4 | Refactor | low: x | low', '--owner', 'ok']);
  assert.match(done.stderr, /already-delivered.*i4/);
  assert.equal(recordsTip(repo), tipBefore);

  // Hand-edited item on records refuses the whole batch.
  const handText = readRecord(repo, changeFile('i3')).replace('It works.', 'Edited by hand.');
  commitRecords({repo, files: [{path: changeFile('i3'), content: handText}], message: 'hand edit'});
  const tipAfterEdit = recordsTip(repo);
  const badHand = runKit(repo, ['assess', 'i2 | Refactor | low: x | low', 'i3 | Refactor | low: x | low', '--owner', 'ok']);
  assert.notEqual(badHand.status, 0);
  assert.match(badHand.stderr, /i3/);
  assert.equal(recordsTip(repo), tipAfterEdit);

  // Requirement moved on main: advance reports stale for an assessed item whose delta is changed.
  approveIntent(repo, {name: 'stale', items: {s1: {change: true}}});
  assert.equal(runKit(repo, ['assess', 's1 | Refactor | high: fix | low', '--owner', 'assess s1']).status, 0);
  writeFileSync(join(repo, 'capabilities', 'notes.md'), read(join(repo, 'capabilities', 'notes.md')).replace('Notes are kept in a file.', 'Notes are kept in SQLite.'));
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', 'move R1');
  const staleCheck = runKit(repo, ['advance', 's1', '--check']);
  assert.match(staleCheck.stdout + staleCheck.stderr, /stale|changed/i);
}));

test('V4: started draft updated when unedited, kept with note when edited, already-open refused, ledger passes appendOnly', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo, {name: 'drafts', items: {clean: {}, dirty: {}}});
  const c = ctx(repo);

  // Start planning on both items before assessing them.
  start(c, {action: 'planning', name: 'clean'});
  start(c, {action: 'planning', name: 'dirty'});
  const dirtyDraft = join(intentDir(repo, 'dirty'), 'change.md');
  writeFileSync(dirtyDraft, read(dirtyDraft).replace('It works.', 'Custom draft edit.'));

  const res = runKit(repo, [
    'assess',
    'clean | Refactor | high: clean win | low',
    'dirty | Refactor | high: dirty win | low',
    '--owner', 'assess both drafts',
  ]);
  assert.equal(res.status, 0, res.stderr);
  assert.match(res.stdout, /note: dirty.*edited draft/i);
  assert.match(read(dirtyDraft), /Custom draft edit\./, 'edited draft kept its edits');

  // Unedited draft opens with the new text and ledger and no further yes.
  const recLedgerBefore = readRecord(repo, planLedger('clean'));
  const opened = advance(c, 'clean');
  assert.equal(opened.transition, 'intent approved');
  const branchText = read(join(opened.worktree, changeFile('clean')));
  const branchLedger = read(join(opened.worktree, planLedger('clean')));
  assert.equal(branchText, readRecord(repo, changeFile('clean')));
  assert.deepEqual(appendOnly(recLedgerBefore, branchLedger), [], 'archive append-only check accepts opened ledger');

  // Edited draft asks for a yes.
  const dirtyCheck = runKit(repo, ['advance', 'dirty', '--check']);
  assert.match(dirtyCheck.stdout + dirtyCheck.stderr, /--owner|yes|owner/i);

  // Already-open item refuses the whole batch.
  const tipBefore = recordsTip(repo);
  const openRefused = runKit(repo, ['assess', 'clean | Refactor | low: x | low', 'dirty | Refactor | low: x | low', '--owner', 'nope']);
  assert.notEqual(openRefused.status, 0);
  assert.match(openRefused.stderr, /clean/);
  assert.equal(recordsTip(repo), tipBefore);
}));

test('V4: while opening holds the lock assess waits and refuses once the branch exists; while assess holds it opening waits and gets the new text and ledger', () => inRepoAsync(async repo => {
  seed(repo);
  approveIntent(repo, {name: 'locks', items: {race1: {}, race3: {}}});

  // 1) Opening holds the lock; assess waits; once branch exists assess refuses the whole batch.
  const lock1 = changeLockPath(repo, 'race1.open');
  const rel1 = takeLock(lock1, 'test-open');
  const pAssess = await startWaiting(repo, ['assess', 'race1 | Refactor | high: late | low', 'race3 | Refactor | high: ok | low', '--owner', 'too late']);
  const tipBefore = recordsTip(repo);
  const wt1 = join(repo, '.govkit', 'worktrees', 'race1');
  git(repo, 'worktree', 'add', '-q', '-b', 'change/race1', wt1, 'main');
  rel1();
  const rAssess = await pAssess.ended;
  assert.notEqual(rAssess.status, 0);
  assert.match(rAssess.stderr, /race1/);
  assert.equal(recordsTip(repo), tipBefore);

  // 2) Assessment holds the lock; opening waits; branch then has the new text and ledger.
  const lock3 = changeLockPath(repo, 'race3.open');
  const rel3 = takeLock(lock3, 'test-assess');
  const pOpen = await startWaiting(repo, ['advance', 'race3']);
  const oldText = readRecord(repo, changeFile('race3'));
  const oldLedger = readRecord(repo, planLedger('race3'));
  const newText = oldText.replace('Evidence: a fixture, nothing to weigh', 'Evidence: a fixture, nothing to weigh\nPriority: Refactor\nValue: high: won the race\nEffort: low');
  const entry = approvalEntry(ctx(repo), targetOf('race3'), {text: newText, base: approvalBase(oldLedger), owner: 'won the race', route: 'intent approved', approved: 'intent', summary: 'assessment updated: race3 (queued)', sections: h => [`intent: ${h.intent}`, `ratings: ${h.ratings}`]});
  commitRecords({repo, files: [{path: changeFile('race3'), content: newText}, {path: planLedger('race3'), content: appendEntry(oldLedger, entry)}], message: 'assess: race3 (won the race)'});
  rel3();

  const rOpen = await pOpen.ended;
  assert.equal(rOpen.status, 0, rOpen.stderr);
  const wt3 = join(repo, '.govkit', 'worktrees', 'race3');
  assert.equal(read(join(wt3, changeFile('race3'))), newText);
  assert.match(read(join(wt3, planLedger('race3'))), /won the race/);
}));

test('V5: priorities add/change/remove/list, concurrent lock waiting on names and one item, conflict outside lock refused', () => inRepoAsync(async repo => {
  seed(repo);
  approveIntent(repo, {name: 'conc', items: {solo: {}}});

  assert.equal(runKit(repo, ['priorities']).stdout.trim(), 'none');
  assert.notEqual(runKit(repo, ['priorities', 'Refactor: faster']).status, 0, 'needs --owner');
  assert.equal(runKit(repo, ['priorities', 'Refactor: faster', 'Later: parked', '--owner', 'name both']).status, 0);
  assert.equal(runKit(repo, ['priorities', 'Refactor: quicker to change', '--owner', 'refine Refactor']).status, 0);
  assert.equal(runKit(repo, ['priorities']).stdout, '- Later: parked\n- Refactor: quicker to change\n');

  // Two sessions changing different names, one waiting for the other: both kept.
  const pLock = changeLockPath(repo, PRIORITIES_FILE);
  const relP = takeLock(pLock, 'session-1');
  const waiting = await startWaiting(repo, ['priorities', 'Speed: faster runs', '--owner', 'add Speed']);
  const curP = readRecord(repo, PRIORITIES_FILE);
  commitRecords({repo, files: [{path: PRIORITIES_FILE, content: `${curP.trimEnd()}\n- Docs: clear guides\n`}], message: 'priorities: Docs'});
  relP();
  const rWait = await waiting.ended;
  assert.equal(rWait.status, 0, rWait.stderr);
  const map = parsePriorities(readRecord(repo, PRIORITIES_FILE));
  assert.equal(map.Docs, 'clear guides');
  assert.equal(map.Speed, 'faster runs');
  assert.equal(map.Refactor, 'quicker to change');

  // Remove one leaves the others.
  assert.equal(runKit(repo, ['priorities', 'Later', '--remove', '--owner', 'drop Later']).status, 0);
  const afterRm = parsePriorities(readRecord(repo, PRIORITIES_FILE));
  assert.equal('Later' in afterRm, false);
  assert.equal(afterRm.Speed, 'faster runs');

  // Two sessions assessing different lines of one item, one waiting for the other: both changes and both approval entries kept.
  const sLock = changeLockPath(repo, 'solo.open');
  const relS = takeLock(sLock, 'assess-1');
  const waitAssess = await startWaiting(repo, ['assess', 'solo | | | low', '--owner', 'set effort']);
  const oldT = readRecord(repo, changeFile('solo'));
  const oldL = readRecord(repo, planLedger('solo'));
  const midT = oldT.replace('Evidence: a fixture, nothing to weigh', 'Evidence: a fixture, nothing to weigh\nValue: high: big win');
  const midEntry = approvalEntry(ctx(repo), targetOf('solo'), {text: midT, base: approvalBase(oldL), owner: 'set value', route: 'intent approved', approved: 'intent', summary: 'assessment updated: solo (queued)', sections: h => [`intent: ${h.intent}`, `ratings: ${h.ratings}`]});
  commitRecords({repo, files: [{path: changeFile('solo'), content: midT}, {path: planLedger('solo'), content: appendEntry(oldL, midEntry)}], message: 'assess: solo (set value)'});
  relS();
  const rWaitAssess = await waitAssess.ended;
  assert.equal(rWaitAssess.status, 0, rWaitAssess.stderr);
  const finalA = parseAssessment(parsePlan(readRecord(repo, changeFile('solo'))).intent.strategy);
  assert.equal(finalA.value, 'high');
  assert.equal(finalA.effort, 'low');
  const auths = parseLedger(readRecord(repo, planLedger('solo'))).entries.map(e => hv(e, 'authority'));
  assert.ok(auths.includes('set value'));
  assert.ok(auths.includes('set effort'));

  // A record changed outside the lock, after the command read it and before it writes, is refused and the other change is kept.
  const outside = [
    () => ({path: changeFile('solo'), content: readRecord(repo, changeFile('solo')).replace('It works.', 'Changed elsewhere.')}),
    () => ({path: planLedger('solo'), content: appendEntry(readRecord(repo, planLedger('solo')), midEntry)}),
  ];
  for (const other of outside) {
    const c = ctx(repo), env = c.env;
    let file = null;
    Object.defineProperty(c, 'env', {get() { if (!file) { file = other(); commitRecords({repo, files: [file], message: 'another session'}); } return env; }});
    refused('clash', () => assess(c, {specs: ['solo | | low: late | high'], owner: 'too late'}), 'retry-safe');
    assert.equal(readRecord(repo, file.path), file.content);
    assert.match(git(repo, 'log', '-1', '--format=%s', 'records'), /another session/);
    if (file.path === changeFile('solo')) commitRecords({repo, files: [{path: file.path, content: file.content.replace('Changed elsewhere.', 'It works.')}], message: 'put back'});
  }
}));
