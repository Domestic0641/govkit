// Feature tests for the governed lifecycle: cases that need a real Git repository, worktree, or child process.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, lstatSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {acceptanceRecord, readRecorded} from '../../govkit/bin/lib/measure.mjs';
import {fileCorrectedResearch} from '../../govkit/bin/lib/hand-takein.mjs';
import {advance, start, items, next} from '../../govkit/bin/lib/milestones.mjs';
import {status} from '../../govkit/bin/lib/hand-workers.mjs';
import {accepted} from '../../govkit/bin/lib/complete.mjs';
import {parseLedger, appendEntry} from '../../govkit/bin/lib/records.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {draftsDir} from '../../govkit/bin/lib/paths.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {evaluateChange} from '../../govkit/bin/lib/gate-snapshot.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {initiateCheck} from '../../govkit/bin/lib/deliver.mjs';
import {commitRecords, researchIndex, readResearch} from '../../govkit/bin/lib/store.mjs';
import {deliveredIds} from '../../govkit/bin/lib/inputs.mjs';
import {hv} from '../../govkit/bin/lib/target-core.mjs';
import {dispatchResearch} from '../../govkit/bin/lib/research.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {inRepo, ctx, seed, approveIntent, PLAN, INTENT, intentLedger, deltas, git, refused, intentDir, fill, built} from './fixtures.mjs';
import {toCompletion, planned, accept, delivered, OWNER, openAndPlan, passPlanReview, passDeliveryReview, checkedAndReviewed, executed, execute, seededExecuted, draftsIn, writePlanReviewHand} from './flow.mjs';
import {inRepo as handRepo, ctx as handCtx, begin, handJson, fakeResearch, writeResult, cleanup} from './hand-shared.mjs';

after(cleanup);

const filedResearch = repo => readResearch(repo, researchIndex(repo).map(x => x.n)).map(x => parseLedger(x.text).entries[0]);
const approvalsIn = text => parseLedger(text).entries.filter(e => hv(e, 'kind') === 'approval');
const completionOf = ledger => parseLedger(ledger).entries.filter(e => hv(e, 'kind') === 'completion').at(-1);
const acceptP1 = wt => accept(wt);
const STRAT = /## Strategy check\nKind: fix\nDepth: light\nEvidence: a fixture, nothing to weigh\nSmallest: the fixture itself; nothing beyond it\n\n/;

// ---- records R1: queued change.md items on the records branch

test('records R1: an ordered sequence is approved by one yes: one hash-bound entry per queued item in one commit, only the first opened', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'first');
  start(c, {action: 'planning', name: 'first'});
  const second = INTENT({deps: ['first'], add: 'Notes have tags'}), third = INTENT({deps: ['second'], add: 'Notes have colours'});
  writeFileSync(join(dir, 'change.md'), INTENT());
  writeFileSync(join(dir, 'change.third.md'), third);
  writeFileSync(join(dir, 'change.second.md'), second);
  const ask = advance(c, 'first', {check: true}).output;
  assert.ok(ask.indexOf('### second') > 0 && ask.indexOf('### second') < ask.indexOf('### third'), 'the ask shows the sequence in Depends on order');
  const r = advance(c, 'first', {owner: 'yes, all three in that order'});
  assert.deepEqual(r.queued, ['second', 'third']);
  assert.ok(git(repo, 'rev-parse', '--verify', '-q', 'change/first').trim(), 'the first item is opened');
  for (const id of ['second', 'third']) assert.throws(() => git(repo, 'rev-parse', '--verify', '-q', `change/${id}`), undefined, `${id} is not opened`);
  const commits = git(repo, 'log', '--format=%H', 'records', '--', 'plans/second', 'plans/third').trim().split('\n');
  assert.equal(commits.length, 1, 'the queued items are written in one commit');
  for (const [id, text] of [['second', second], ['third', third]]) {
    assert.equal(git(repo, 'show', `records:plans/${id}/change.md`), text);
    const [a, ...more] = approvalsIn(git(repo, 'show', `records:plans/${id}/ledger.md`)), h = hashSections(text);
    assert.equal(more.length, 0, 'one approval entry');
    assert.deepEqual([hv(a, 'approved'), hv(a, 'authority')], ['intent', 'yes, all three in that order']);
    assert.match(a.body, new RegExp(`^intent: ${h.intent}$[\\s\\S]*^ratings: ${h.ratings}$`, 'm'), 'bound to the hashes of its Intent and ratings');
  }
  assert.equal(hv(approvalsIn(git(repo, 'show', 'change/first:plans/first/ledger.md'))[0], 'authority'), 'yes, all three in that order', 'the first item carries the same words');
  assert.equal(existsSync(join(dir, 'change.second.md')), false, 'the queued drafts are gone from the drafts folder');
  refused('item-waiting', () => advance(c, 'second'), 'stop');
}));

test('records R1: items lists the queued change.md items in dependency order, ready, waiting or stale; a ready one opens on its approval', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo, {items: {gamma: {add: 'Notes survive a restart'}, beta: {deps: ['alpha'], add: 'Notes have tags'}, alpha: {}}});
  const c = ctx(repo), lines = items(c).output.trim().split('\n');
  assert.deepEqual(lines.map(l => l.replace(/ — .*/, '')), ['- alpha: It works.', '- beta: It works.', '- gamma: It works.']);
  assert.match(lines[0], /— ready · touches notes · depends on nothing$/);
  assert.match(lines[1], /— waiting on alpha · touches notes · depends on alpha$/);
  assert.match(lines[2], /— stale: notes: add "Notes survive a restart": a requirement of that name already exists in notes/);
  assert.deepEqual(items(c, {ready: true}).output, `${lines[0]}\n`);
  assert.ok(next(c).output.startsWith(lines.join('\n')), 'next lists the same items');
  assert.equal(items(c, {capability: 'other'}).output, 'none\n');
  const r = advance(c, 'alpha');
  assert.equal(r.transition, 'intent approved', 'the queued approval opens it, with no second ask');
  assert.equal(hv(approvalsIn(git(repo, 'show', 'change/alpha:plans/alpha/ledger.md'))[0], 'authority'), 'yes, queue it');
  assert.match(items(c).output, /- alpha: It works\. — in progress: plan alpha/);
}));

test('records archive: on, the plan folder is on records and gone from main, capabilities update, the plan still counts as delivered', () => inRepo(repo => {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'records:\n  archive_plans: true\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-m', 'archive on');
  const wt = toCompletion(repo);
  assert.match(acceptP1(wt).output, /requirement: notes: added R2 · Notes can be searched/);
  assert.equal(git(repo, 'ls-tree', '-r', '--name-only', 'main', '--', 'plans/p1').trim(), '', 'absent on main');
  assert.match(git(repo, 'show', 'records:plans/p1/ledger.md'), /summary: plan approved: p1/, 'the ledger is on records');
  assert.match(git(repo, 'show', 'records:plans/p1/change.md'), /Capability: notes/);
  assert.match(git(repo, 'show', 'main:capabilities/notes.md'), /Notes can be searched \(R2\)/);
  const done = completionOf(git(repo, 'show', 'records:plans/p1/ledger.md'));
  assert.deepEqual([hv(done, 'authority'), hv(done, 'outcome')], [OWNER, 'accepted'], "the owner path files its completion entry, on the owner's words");
  assert.ok(deliveredIds(repo, 'main').includes('p1'), 'an archived accepted plan still counts as delivered');
}));

const ARCHIVE_ON = 'records:\n  archive_plans: true\ncheck:\n  command: ["true"]\n';
const recordsTip = repo => git(repo, 'for-each-ref', '--format=%(objectname)', 'refs/heads/records').trim();
function buildSeededToCompletion(repo) { const wt = seededExecuted(repo); passDeliveryReview(wt); return wt; }
const seededToCompletion = repo => built(repo, buildSeededToCompletion);
function buildArchiveChecked(repo) { seed(repo); commitOnMain(repo, 'govkit.yaml', ARCHIVE_ON); return checkedAndReviewed(repo); }
const archiveChecked = repo => built(repo, buildArchiveChecked);

test('records archive: when main moves or its checkout is dirty at the last step, nothing is filed and the retry is accepted', () => inRepo(repo => {
  const wt = archiveChecked(repo), before = recordsTip(repo);
  commitOnMain(repo, 'first.txt', 'one\n');   // main moved since the check, so the check runs again and `say` is called during the merge
  let said = 0;
  assert.throws(() => advance({...ctx(wt), say: () => { if (!said++) commitOnMain(repo, 'other.txt', 'from another session\n'); }}, 'p1', {owner: 'yes'}), /default-moved/);
  assert.equal(said > 0, true, 'main moved while the merge was built');
  assert.equal(recordsTip(repo), before, 'nothing is filed when main moved');
  writeFileSync(join(repo, 'other.txt'), 'not committed\n');
  assert.throws(() => advance(ctx(wt), 'p1', {owner: 'yes'}), /primary-dirty/);
  assert.equal(recordsTip(repo), before, 'nothing is filed when the checkout is dirty');
  git(repo, 'checkout', '-q', '--', 'other.txt');
  assert.equal(advance(ctx(wt), 'p1', {owner: 'yes'}).transition, 'accepted');
  assert.equal(parseLedger(git(repo, 'show', 'records:plans/p1/ledger.md')).entries.filter(e => hv(e, 'kind') === 'completion').length, 1);
}));

test('records archive: a ledger filed by an attempt that never merged is kept and noted, and one that differs is refused', () => inRepo(repo => {
  const wt = archiveChecked(repo), path = 'plans/p1/ledger.md', mine = readFileSync(join(wt, path), 'utf8');
  const early = appendEntry(mine, 'entry: ?\nkind: completion\nrecord: plan-ledger\nplan: p1\nroute: accepted\nsummary: the early attempt\noutcome: accepted\n\nnote: a line of the body\n');
  const file = content => { if (recordsTip(repo)) git(repo, 'branch', '-D', 'records'); commitRecords({repo, files: [{path, content}], message: 'an earlier attempt'}); };
  const main = git(repo, 'rev-parse', 'main');
  file(early.replace('summary: plan approved: p1', 'summary: something else'));
  assert.throws(() => advance(ctx(wt), 'p1', {owner: 'yes'}), /archive-failed/);
  assert.equal(git(repo, 'rev-parse', 'main'), main, 'a ledger that differs is not merged over');
  file(early);
  assert.equal(advance(ctx(wt), 'p1', {owner: 'yes'}).transition, 'accepted');
  const all = parseLedger(git(repo, 'show', `records:${path}`)).entries, [first, last] = all.slice(-2);
  assert.equal(all.length, parseLedger(mine).entries.length + 2);
  assert.deepEqual([hv(first, 'summary'), hv(first, 'note'), hv(last, 'authority'), last.number], ['the early attempt', 'this attempt was not merged; see the acceptance after it', 'yes', first.number + 1]);
  assert.match(first.raw, /\n\nnote: a line of the body$/, 'the body is left as it was');
}));

// A scratch home with the planner's Claude log in the change's worktree folder: one owner message after the request, one kit command.
function plannerHome(wt) {
  const home = mkdtempSync(join(tmpdir(), 'kit-record-home-')), dir = join(home, '.claude', 'projects', wt.replace(/[/.]/g, '-'));
  const at = m => new Date(Date.UTC(2026, 11, 22, 10, m)).toISOString();
  const said = (m, content) => ({type: 'user', timestamp: at(m), message: {role: 'user', content}});
  const turn = (m, id, content) => ({type: 'assistant', timestamp: at(m), message: {role: 'assistant', id, model: 'claude-opus-5-5', content, usage: {input_tokens: 1000000, output_tokens: 0}}});
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 's1.jsonl'), [said(0, 'plan it'), turn(1, 'm1', [{type: 'tool_use', id: 't1', name: 'Bash', input: {command: 'bin/govkit next p1'}}]),
    said(2, 'go on'), turn(3, 'm2', [{type: 'text', text: 'three words shown'}])].map(x => JSON.stringify(x)).join('\n'));
  return home;
}
const SIX = ['Cost', 'Time', 'Owner', 'Review rounds', 'Kit commands', 'Tool calls'];

test("completion entry: a change accepted on the owner's words records them and the six measured lines, read back as recorded", () => inRepo(repo => {
  const wt = seededToCompletion(repo), home = plannerHome(wt);
  try {
    const out = accept(wt, 'p1', {env: {...ctx(wt).env, HOME: home}}).output;
    const ledger = git(repo, 'show', 'main:plans/p1/ledger.md'), done = completionOf(ledger);
    assert.deepEqual([hv(done, 'authority'), hv(done, 'summary')], [OWNER, 'accepted: p1']);
    assert.match(done.body, /accepted on the owner's yes/);
    for (const key of SIX) assert.match(done.body, new RegExp(`^- ${key}: `, 'm'));
    assert.match(done.body, /^- Cost: about \$[\d.]+ at list prices in 1 session, up to acceptance$/m);
    assert.match(done.body, /^- Time: 3m elapsed, 3m active$/m);
    assert.match(done.body, /^- Owner: stops \d+ · messages 1 · words shown up to 3$/m);
    assert.match(done.body, /^- Review rounds: plan-review 1 · plan-check 0 · delivery-review 1$/m);
    assert.match(done.body, /^- Kit commands: planning\/build\/review 1\/0\/0 · refusals none$/m);
    assert.match(done.body, /^- Tool calls: planning\/build\/review 1\/0\/0 · failures 0$/m);
    assert.match(out, /cost so far: about \$[\d.]+ at list prices in 1 session/, 'the closing line is the same measurement');
    const later = acceptanceRecord({...ctx(repo), env: {HOME: home}}, targetOf('p1'), {text: ledger, words: ''});
    assert.equal(readRecorded(done).stops, readRecorded({body: later.lines.join('\n')}).stops);
    assert.deepEqual({...readRecorded(done), cost: null, stops: null}, {cost: null, partial: false, elapsed: 3, active: 3, stops: null, planReviews: 1, planChecks: 0, deliveryReviews: 1});
  } finally { rmSync(home, {recursive: true, force: true}); }
}));

test('completion entry: a measurement that fails is recorded with its reason and the change still merges', () => inRepo(repo => {
  const wt = seededToCompletion(repo);
  const env = {...ctx(wt).env, get PASEO_HOME() { throw new Error('the logs cannot be read'); }};
  const r = accepted({...ctx(wt), env}, {t: targetOf('p1'), entries: [], dir: join(wt, draftsDir('p1')), started: {}, message: 'completion: accepted (plan p1)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p1\nGovkit-To: integrated\n', owner: 'Yes, <all> of it'});
  assert.match(r.output, /cost so far: unknown \(the logs cannot be read\)/);
  const done = completionOf(git(repo, 'show', 'main:plans/p1/ledger.md'));
  assert.match(done.body, /^- Cost: not recorded \(the logs cannot be read\)$/m);
  assert.equal(hv(done, 'authority'), 'Yes, ‹all› of it', 'angle brackets in the owner\'s words do not block the acceptance');
  assert.equal(readRecorded(done), null, 'nothing measured is read back');
}));

// ---- records R1 review fixes
const rewriteR1 = repo => {
  writeFileSync(join(repo, 'capabilities', 'notes.md'), readFileSync(join(repo, 'capabilities', 'notes.md'), 'utf8').replace('Notes are kept in a file.', 'Notes are kept in a file, synced nightly.'));
  git(repo, 'commit', '-q', '-am', 'another change rewrote notes R1');
};

test('records R1: a queued item whose changed requirement moved on since its approval is stale and refused, not opened', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo, {items: {alpha: {change: true}}});
  const c = ctx(repo);
  assert.match(items(c).output, /- alpha: It works\. — ready/, 'unchanged since its approval, it is ready');
  rewriteR1(repo);
  assert.match(items(c).output, /— stale: notes: R1 changed since its Intent was approved at /);
  refused('item-stale', () => advance(c, 'alpha'), 'owner-action');
  assert.throws(() => git(repo, 'rev-parse', '--verify', '-q', 'change/alpha'), undefined, 'nothing is opened');
}));

test('records R1: a sequence refused at opening (its folder taken) writes nothing to records and keeps the drafts', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'first');
  start(c, {action: 'planning', name: 'first'});
  writeFileSync(join(dir, 'change.md'), INTENT());
  writeFileSync(join(dir, 'change.second.md'), INTENT({deps: ['first'], add: 'Notes have tags'}));
  const tipOfRecords = () => { try { return git(repo, 'rev-parse', '--verify', '-q', 'records').trim(); } catch { return null; } }, records = tipOfRecords();
  mkdirSync(join(repo, '.govkit', 'worktrees', 'first', 'x'), {recursive: true});
  refused('plan-exists', () => advance(c, 'first', {owner: 'yes, both'}), 'stop');
  assert.equal(tipOfRecords(), records, 'records is untouched');
  assert.ok(existsSync(join(dir, 'change.second.md')), 'the queued draft is kept');
}));

test("records R1: the first item of a sequence cannot depend on an item queued after it", () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'first');
  start(c, {action: 'planning', name: 'first'});
  writeFileSync(join(dir, 'change.md'), INTENT({deps: ['second']}));
  writeFileSync(join(dir, 'change.second.md'), INTENT({deps: ['first'], add: 'Notes have tags'}));
  refused('intent-invalid', () => advance(c, 'first', {owner: 'yes'}), 'retry-safe');
  assert.throws(() => advance(c, 'first', {owner: 'yes'}), /cycle \((first, second|second, first)\)/);
  assert.throws(() => git(repo, 'rev-parse', '--verify', '-q', 'records:plans/second/change.md'), undefined, 'nothing is queued');
}));

test('records R1: a change whose change.md carries Capability blocks touches a protected surface: plan review is due and it never auto-merges', () => inRepo(repo => {
  seed(repo);
  const low = p => p.replace('Openness: middle: the owner is asked first', 'Openness: low: a fixture');
  for (const [name, plan, prot] of [['p1', low(PLAN()), true], ['p2', low(PLAN()).replace(/## Capability deltas[\s\S]*?(?=\n# Plan)/, `${deltas({noChange: true})}\n`), false]]) {
    const wt = planned(repo, {name, plan}), tip = git(wt, 'rev-parse', 'HEAD').trim();
    const {verdict, snapshot} = evaluateChange(ctx(wt), {t: targetOf(name), plan: parsePlan(plan), tip, defRef: 'refs/heads/main', ledger: parseLedger(git(wt, 'show', `HEAD:plans/${name}/ledger.md`)).entries});
    assert.deepEqual(snapshot.capabilityDeltas, prot ? ['capabilities/notes.md'] : []);
    assert.equal(verdict.milestones.plan_approved.review === 'required', prot);
    assert.equal(verdict.allLowUnprotected, !prot);
  }
}));

test('execute: advance stops on a planned proof the drafts lack, then files a multi-entry plan-ledger.evidence.md', () => inRepo(repo => {
  seed(repo);
  const twoTaskPlan = PLAN()
    .replace('Openness: middle: the owner is asked first', 'Openness: low: a fixture')
    .replace(/## Capability deltas[\s\S]*?(?=\n# Plan)/, `${deltas({noChange: true})}\n`)
    .replace('Where: a worker', 'Where: a worker\n\n### 2. Second\nRealizes: Executive summary\nWrite: `src/b.mjs`\nRead: none\nVerify: command\nActions: none\n- 2.1 `src/b.mjs`: done\nProof: `node -e "process.exit(0)"` exits 0\nWhere: a worker');
  const wt = planned(repo, {name: 'p2', plan: twoTaskPlan});
  const dir = join(wt, draftsDir('p2'));
  mkdirSync(dir, {recursive: true});
  const ev = n => `entry: ?\nkind: evidence\nrecord: plan-ledger\nplan: p2\naction: execute\nroute: pending\ndate: 2026-12-20\nsession: s1\nauthority: none\nbase: deadbee\nsummary: task ${n} done\ntask: ${n}\noutcome: done\nworker: tasks-1 · executor\n\n## Done\n- done ${n}\n\n## Proof observed\n- passed\n\n## Differs from the task\nno\n\n## Actions that needed a yes\nnone\n\n## What could be improved\nnone\n\n## Findings\nnone\n`;
  const drafts = `${ev(1)}\n---\n\n${ev(2)}`;
  writeFileSync(join(dir, 'plan-ledger.evidence.md'), drafts);
  refused('proof-missing', () => advance(ctx(wt), 'p2'), 'retry-safe');
  writeFileSync(join(dir, 'plan-ledger.evidence.md'), drafts.replace('- passed', '- V1: ran it → ok'));
  const res = advance(ctx(wt), 'p2');
  assert.equal(res.transition, 'delivered');
  const entries = parseLedger(readFileSync(join(wt, 'plans/p2/ledger.md'), 'utf8')).entries.filter(e => e.header.find(h => h.key === 'kind')?.value === 'evidence');
  assert.equal(entries.length, 2);
}));

test('without gates.yaml on main, a delivered middle-risk plan gets its delivery check through advance', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'p3');
  const plan = PLAN().replace('Risk: low', 'Risk: middle').replace('Openness: middle: the owner is asked first', 'Openness: low: a fixture')
    .replace('Where: here', 'Where: a worker')
    .replace(/## Capability deltas[\s\S]*?(?=\n# Plan)/, `${deltas({noChange: true})}\n`), at = plan.indexOf('# Plan');
  start(c, {action: 'planning', name: 'p3'});
  writeFileSync(join(dir, 'change.md'), plan.slice(0, at));
  advance(c, 'p3', {owner: 'yes'});
  const wt = join(repo, '.govkit', 'worktrees', 'p3'), chPath = join(wt, 'plans', 'p3', 'change.md');
  writeFileSync(chPath, `${readFileSync(chPath, 'utf8').trimEnd()}\n\n${plan.slice(at)}`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'add plan');
  let early = null;
  try { early = advance(ctx(wt), 'p3', {owner: 'yes'}).transition; } catch { /* refused */ }
  assert.notEqual(early, 'plan approved', 'no approval before the plan review');
  passPlanReview(wt, 'p3');
  assert.equal(advance(ctx(wt), 'p3', {owner: 'yes'}).transition, 'plan approved');
  writeFileSync(join(wt, 'search.txt'), 'found\n');
  mkdirSync(join(wt, draftsDir('p3')), {recursive: true});
  writeFileSync(join(wt, draftsDir('p3'), 'plan-ledger.evidence.md'), 'entry: ?\nkind: evidence\nrecord: plan-ledger\nplan: p3\naction: execute\nroute: pending\ndate: 2026-12-20\nsession: s1\nauthority: none\nbase: deadbee\nsummary: task 1 done\ntask: 1\noutcome: done\nworker: tasks-1 · executor\n\n## Done\n- done\n\n## Proof observed\n- V1: ran it → passed\n\n## Differs from the task\nno\n\n## Actions that needed a yes\nnone\n\n## What could be improved\nnone\n\n## Findings\nnone\n');
  assert.equal(advance(ctx(wt), 'p3').transition, 'delivered');
  assert.match(advance(ctx(wt), 'p3').output, /# Mechanical delivery check: plan p3/);
}));

test('a review result is found until taken, and filing it closes the reviewer session and deletes its timer', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'p3');
  start(c, {action: 'planning', name: 'p3'});
  writeFileSync(join(dir, 'change.md'), INTENT());
  advance(c, 'p3', {owner: 'yes'});
  const wt = join(repo, '.govkit', 'worktrees', 'p3'), chPath = join(wt, 'plans', 'p3', 'change.md');
  writeFileSync(chPath, `${readFileSync(chPath, 'utf8').trimEnd()}\n\n${PLAN().slice(PLAN().indexOf('# Plan')).replace('Where: here', 'Where: a worker')}`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'add plan');
  const hdir = join(wt, '.govkit', 'hand', 'plan-review-20261220170000'), bin = mkdtempSync(join(tmpdir(), 'paseo-')), cli = join(bin, 'paseo'), log = join(bin, 'log');
  try {
    const base = git(wt, 'rev-parse', '--short', 'HEAD').trim();
    mkdirSync(hdir, {recursive: true});
    writeFileSync(join(hdir, 'result.md'), `entry: ?\nkind: plan-review\nrecord: plan-ledger\nplan: p3\naction: plan-review\nroute: pending\ndate: 2026-12-20\nsession: s1\nauthority: none\nbase: ${base}\nsummary: found issue\nlevel: review\nreviewer: independent · gemini\nmeaning-unchanged: yes\n\n## Checked\n- plan\n\n## Judgment\nFindings.\n\n## Findings\n- [open] design: plan skips guard · in use: protection can be bypassed · instead: add guard\n`);
    writeFileSync(join(hdir, 'hand.json'), JSON.stringify({id: 'plan-review-20261220170000', unit: 'plan-review', taken: true}));
    assert.match(advance(ctx(wt), 'p3', {check: true}).output, /will be handed to a fresh reviewer/);
    writeFileSync(join(hdir, 'hand.json'), JSON.stringify({id: 'plan-review-20261220170000', unit: 'plan-review', taken: false, ref: 'a1', model: 'host/handed-model', wakeups: {ids: ['w1']}}));
    assert.match(advance(ctx(wt), 'p3', {check: true}).output, /Ready to record plan-review \(findings\)/);
    writeFileSync(cli, `#!/bin/sh\necho "$@" >> '${log}'\necho '{"Status":"idle"}'\n`, {mode: 0o755});
    const out = advance({...ctx(wt), launcher: {kind: 'paseo', cli}}, 'p3').output;
    const calls = readFileSync(log, 'utf8');
    const filed = parseLedger(readFileSync(join(wt, 'plans/p3/ledger.md'), 'utf8')).entries.find(e => hv(e, 'kind') === 'plan-review');
    assert.equal(hv(filed, 'reviewer'), 'independent · host/handed-model', 'the hand record names the reviewer, not the result');
    assert.match(out, /session a1 closed/);
    assert.match(calls, /^schedule delete w1 /m);
    assert.match(calls, /^archive a1 /m);
    const h = JSON.parse(readFileSync(join(hdir, 'hand.json'), 'utf8'));
    assert.deepEqual([h.taken, h.closed, h.wakeups], [true, true, undefined]);
  } finally { rmSync(bin, {recursive: true, force: true}); }
}));

test('a queued item whose owner yes still binds its text opens with no Strategy check, with or without --owner; an edited one is checked', () => inRepo(repo => {
  seed(repo);
  const old = INTENT().replace(STRAT, '');
  commitRecords({repo, files: [{path: 'plans/old/change.md', content: old}, {path: 'plans/old/ledger.md', content: intentLedger('old', old, undefined, git(repo, 'rev-parse', '--short', 'HEAD').trim())}], message: 'intent approved: old'});
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'old'});
  assert.match(advance(c, 'old', {check: true}).output, /queued with the owner's Intent approval/);
  assert.match(advance(c, 'old', {check: true, owner: 'yes'}).output, /Ask the owner/, 'with --owner it is asked afresh, and still not refused for the missing block');
  writeFileSync(join(intentDir(repo, 'old'), 'change.md'), old.replace('It works.', 'It works, edited.'));
  assert.throws(() => advance(c, 'old', {check: true}), e => /Kind must be/.test(e.message));
}));

test('start planning --request seeds the Strategy check block as a placeholder', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), r = start(c, {action: 'planning', name: 'first', request: 'add tags'});
  const drafted = readFileSync(r.drafts[0], 'utf8');
  assert.match(drafted, /## Strategy check\n(?:>.*\n)?Kind: <fix \| simplify \| addition \| portfolio>\nDepth: <light \| focused \| full>\nEvidence: <what was checked>\nSmallest: <the smallest version [^\n]*>\n/);
  for (const h of ['## Purpose', '## Ratings & models', '## What changes', '## Definition of Done', '## Capability deltas', '## Actions that need a yes', '## Follow-ups taken up']) assert.ok(drafted.includes(h), `draft Intent has ${h}`);
  assert.match(drafted, /## Purpose[\s\S]*- add tags/);
}));

test('V3 & V6: --intent-only binds Intent alone, joint yes binds both, no Plan ready binds Intent, and approvals hold shown text', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'v3');
  start(c, {action: 'planning', name: 'v3'});
  writeFileSync(join(dir, 'change.md'), INTENT());
  advance(c, 'v3', {owner: 'yes intent'});
  const wt = join(repo, '.govkit', 'worktrees', 'v3'), chPath = join(wt, 'plans', 'v3', 'change.md'), lPath = join(wt, 'plans', 'v3', 'ledger.md');
  const firstAp = approvalsIn(readFileSync(lPath, 'utf8'))[0];
  assert.match(firstAp.body, /## Shown to the owner\n  Intent: plans\/v3\/change\.md \(hash-bound in Approved\)/);
  assert.match(firstAp.body, /## What changed\nfirst approval/);
  writeFileSync(chPath, readFileSync(chPath, 'utf8').replace('It works.', 'It works better.'));
  assert.equal(advance(ctx(wt), 'v3', {owner: 'yes revised'}).transition, 'intent approved');
  const secondAp = approvalsIn(readFileSync(lPath, 'utf8')).at(-1);
  assert.equal(hv(secondAp, 'approved'), 'intent');
  writeFileSync(chPath, `${readFileSync(chPath, 'utf8').trimEnd()}\n\n${PLAN().slice(PLAN().indexOf('# Plan')).replace('Where: here', 'Where: a worker')}`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'add plan');
  const ddir = join(wt, draftsDir('v3')); mkdirSync(ddir, {recursive: true});
  const passReview = () => {
    const b = git(wt, 'rev-parse', '--short', 'HEAD').trim();
    const raw = `entry: ?\nkind: plan-review\nrecord: plan-ledger\nplan: v3\naction: plan-review\nroute: pending\ndate: 2026-12-20\nsession: s1\nauthority: none\nbase: ${b}\nsummary: ok\nlevel: review\nreviewer: independent · gemini\nmeaning-unchanged: yes\n\n## Checked\n- plan\n\n## Judgment\nPassed.\n\n## Findings\nnone\n`;
    writeFileSync(join(ddir, 'plan-ledger.plan-review.md'), raw);
    writePlanReviewHand(wt, 'v3', raw, {base: b});
    advance(ctx(wt), 'v3');
  };
  passReview();
  writeFileSync(chPath, readFileSync(chPath, 'utf8').replace('It works better.', 'It works even better.'));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'revise intent');
  assert.equal(advance(ctx(wt), 'v3', {owner: 'yes intent only', intentOnly: true}).transition, 'intent approved');
  const onlyAp = approvalsIn(readFileSync(lPath, 'utf8')).at(-1);
  assert.equal(hv(onlyAp, 'approved'), 'intent');
  writeFileSync(chPath, readFileSync(chPath, 'utf8').replace('It works even better.', 'It works best.'));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'revise intent again');
  passReview();
  assert.match(advance(ctx(wt), 'v3', {check: true}).output, /both the revised Intent and the Plan/);
  assert.equal(advance(ctx(wt), 'v3', {owner: 'yes both'}).transition, 'plan approved');
  const planAp = approvalsIn(readFileSync(lPath, 'utf8')).at(-1);
  assert.equal(hv(planAp, 'approved'), 'meaning');
  assert.match(planAp.body, /## Shown to the owner\n  ### /);
  assert.doesNotMatch(planAp.body, /\n### /);
}));

test('V4: an unfiled plan review is filed even after an edit below the Intent', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'v4');
  start(c, {action: 'planning', name: 'v4'});
  writeFileSync(join(dir, 'change.md'), INTENT());
  advance(c, 'v4', {owner: 'yes'});
  const wt = join(repo, '.govkit', 'worktrees', 'v4'), chPath = join(wt, 'plans', 'v4', 'change.md');
  writeFileSync(chPath, `${readFileSync(chPath, 'utf8').trimEnd()}\n\n${PLAN().slice(PLAN().indexOf('# Plan')).replace('Where: here', 'Where: a worker')}`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'add plan');
  const oldBase = git(wt, 'rev-parse', '--short', 'HEAD').trim();
  const hdir = join(wt, '.govkit', 'hand', 'plan-review-20261220170001');
  mkdirSync(hdir, {recursive: true});
  writeFileSync(join(hdir, 'result.md'), `entry: ?\nkind: plan-review\nrecord: plan-ledger\nplan: v4\naction: plan-review\nroute: pending\ndate: 2026-12-20\nsession: s1\nauthority: none\nbase: ${oldBase}\nsummary: ok\nlevel: review\nreviewer: independent · gemini\nmeaning-unchanged: yes\n\n## Checked\n- plan\n\n## Judgment\nPassed.\n\n## Findings\nnone\n`);
  writeFileSync(join(hdir, 'hand.json'), JSON.stringify({id: 'plan-review-20261220170001', unit: 'plan-review', action: 'plan-review', plan: 'v4', head: oldBase, taken: false}));
  writeFileSync(chPath, readFileSync(chPath, 'utf8').replace('A sample.', 'A changed sample.'));
  const chk = advance(ctx(wt), 'v4', {check: true});
  assert.match(chk.output, /Ready to record plan-review \(passed\)/);
}));

test("the planner's own re-check without an independent hand is refused", () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = openAndPlan(repo), plan = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(plan, readFileSync(plan, 'utf8').replace('Where: here', 'Where: a worker')); git(wt, 'commit', '-qam', 'a worker');
  passPlanReview(wt);
  start(ctx(wt), {action: 'plan-review', name: 'p1'});
  const draft = join(draftsIn(wt, 'p1'), 'plan-ledger.plan-review.md');
  fill(draft, {extra: {summary: 'corrected', reviewer: 'same context · planner', level: 'review'}});
  writeFileSync(plan, readFileSync(plan, 'utf8').replace('- 1.1 ', '- 1.1 corrected: '));
  assert.throws(() => advance(ctx(wt), 'p1'), /independent reviewer: remove the draft/);
}));

// Everything a write could touch: every ref, the status with ignored files, and each file under .govkit/ with its content.
const govkitFiles = (dir, rel = '.govkit') => { let out = []; try { for (const n of readdirSync(join(dir, rel)).sort()) { const r = `${rel}/${n}`; out = lstatSync(join(dir, r)).isDirectory() ? [...out, ...govkitFiles(dir, r)] : [...out, `${r}\n${readFileSync(join(dir, r), 'utf8')}`]; } } catch { /* none */ } return out; };
const stateOf = dir => [git(dir, 'for-each-ref', '--format=%(objectname) %(refname)'), git(dir, 'status', '--porcelain', '-uall', '--ignored'), ...govkitFiles(dir)].join('\n');
const checkWritesNothing = (repo, at, name, milestone) => {
  assert.equal(next(ctx(at), {name}).milestone, milestone);
  const before = [stateOf(repo), stateOf(at)];
  const r = advance(ctx(at), name, {check: true});
  assert.equal(r.check, true, `${milestone}: a check answers as a check`);
  assert.deepEqual([stateOf(repo), stateOf(at)], before, `${milestone}: advance --check wrote nothing`);
};

test('advance --check writes nothing at intent and accept stages: git status, refs and .govkit/ are unchanged', () => {
  inRepo(repo => {
    seed(repo);
    start(ctx(repo), {action: 'planning', name: 'p3'});
    writeFileSync(join(intentDir(repo, 'p3'), 'change.md'), INTENT());
    checkWritesNothing(repo, repo, 'p3', 'intent');
  });
  inRepo(repo => checkWritesNothing(repo, delivered(repo), 'p1', 'accept'));
});

test('advance files only the corrected research report, ignores legacy hands without committed mark, and files nothing on --check', () => handRepo(repo => {
  const wt = begin(repo); const {l} = fakeResearch(repo), x = handCtx(repo, {launcher: l, env: {}});
  const ids = ['Which modules own routing?', 'Which modules own take-in?'].map(question => {
    const r = dispatchResearch(x, {name: 'p1', question, where: 'govkit/bin/lib/', concerns: 'routing', budget: 'read and stop'});
    writeResult(repo, r.id, {outcome: 'unclear', summary: `About: ${question}`});
    assert.doesNotMatch(handWait(x, {id: r.id}).output, /committed: #/, 'an incomplete report is not committed at take-in');
    return r.id;
  });
  assert.deepEqual(researchIndex(repo), []);
  assert.equal(handJson(repo, ids[0]).committed, false);
  const legacy = join(repo, '.govkit', 'hand', ids[1], 'hand.json'), {committed: _c, ...old} = handJson(repo, ids[1]);
  writeFileSync(legacy, JSON.stringify(old));
  const report = join(wt, 'research.report.md');
  writeFileSync(report, readFileSync(report, 'utf8').replace('outcome: unclear', 'outcome: answered'));
  writeFileSync(join(wt, 'change.md'), INTENT());
  assert.doesNotMatch(advance(x, 'p1', {check: true}).output, /filed research/, 'a check files nothing');
  assert.deepEqual(researchIndex(repo), []);
  assert.match(advance(x, 'p1', {owner: 'yes'}).output, /^filed research: #1, #2$/m);
  assert.deepEqual(filedResearch(repo).map(e => hv(e, 'kind')), ['question', 'report']);
  assert.deepEqual(handJson(repo, ids[0]).committed, [1, 2]);
  assert.equal(handJson(repo, ids[1]).committed, undefined, 'the hand with no committed mark is left alone');
  assert.deepEqual(fileCorrectedResearch(x, {repo, plan: 'p1'}), [], 'filed once, not again');
}));

test('V7: --check with --waive writes nothing; waiver by exact name is recorded with owner words, stops auto-merge, and unknown name is refused', () => inRepo(repo => {
  const wt = delivered(repo), before = git(wt, 'rev-parse', 'HEAD');
  assert.match(advance(ctx(wt), 'p1', {check: true, waive: 'Notes can be searched', owner: 'skip it'}).output, /Nothing was written/);
  assert.equal(git(wt, 'rev-parse', 'HEAD'), before);
  assert.equal(git(wt, 'status', '--porcelain'), '');
  assert.throws(() => advance(ctx(wt), 'p1', {waive: 'No such requirement', owner: 'skip it'}), /bad-waiver/);
  assert.throws(() => advance(ctx(wt), 'p1', {waive: 'Notes can be searched'}), /needs-owner/);
  const r = advance(ctx(wt), 'p1', {waive: 'Notes can be searched', owner: 'skip for this change'});
  assert.equal(r.transition, 'waived');
  const led = readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  assert.match(led, /action: waiver/);
  assert.match(led, /- waived: Notes can be searched/);
  assert.match(led, /skip for this change/);
  assert.throws(() => advance(ctx(wt), 'p1', {}), /owner-action/);
  const done = advance(ctx(wt), 'p1', {owner: 'yes, accept with waiver'});
  assert.equal(done.transition, 'accepted');
  const finalLed = readFileSync(join(repo, 'plans', 'p1', 'ledger.md'), 'utf8');
  assert.match(finalLed, /waived — skip for this change/);
  assert.match(finalLed, /## Waived\n- Notes can be searched: skip for this change/);
}));

// ---- preview and acceptance read the same real problems from Git and the worktree
const missingOf = fn => { try { const r = fn(); return r.transition === 'accepted' && !/Not ready for acceptance/.test(r.output) ? 'accepts' : r.output; } catch (e) { return e.message; } };
const reasonsIn = text => text.split('\n').map(l => l.replace(/^- /, '').trim()).filter(l => l && !/^(gate-failed \(stop\)|Milestones|Not ready|note: )/.test(l)).map(l => l.replace(/ ?Nothing was written\.$/, ''));
const bothSay = (wt, wanted) => {
  const main = git(wt, 'rev-parse', 'main'), shown = missingOf(() => advance(ctx(wt), 'p1', {check: true})), refused = missingOf(() => advance(ctx(wt), 'p1', {owner: 'yes'}));
  assert.match(shown, wanted);
  assert.deepEqual(reasonsIn(refused), reasonsIn(shown));
  assert.equal(git(wt, 'rev-parse', 'main'), main, 'nothing is merged');
};
const commitOnMain = (repo, file, text) => { writeFileSync(join(repo, file), text); git(repo, 'add', file); git(repo, 'commit', '-q', '-m', `main: ${file}`); };
const withOrigin = repo => { commitOnMain(repo, 'govkit.yaml', 'publication: balanced\n'); const bare = join(repo, '.git', 'origin.git'); git(repo, 'init', '-q', '--bare', bare); git(repo, 'remote', 'add', 'origin', bare); git(repo, 'push', '-q', 'origin', 'main'); return bare; };
const originMovesOn = repo => { commitOnMain(repo, 'theirs.txt', 'theirs\n'); git(repo, 'push', '-q', 'origin', 'main'); git(repo, 'reset', '-q', '--hard', 'HEAD~1'); };
const commitAll = (wt, m) => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); };
const LOW = () => PLAN().replace('Openness: middle: the owner is asked first', 'Openness: low: a fixture').replace(/\n## Capability deltas[\s\S]*?(?=\n# Plan)/, '');

test('V10: --check and acceptance find the same real problems: dirty file, stale proof, partial check and conflict', () => inRepo(repo => {
  const wt = seededExecuted(repo);
  initiateCheck(wt, targetOf('p1'), {stored: true});
  writeFileSync(join(wt, 'search.txt'), 'CHANGED AFTER THE CHECK\n'); commitAll(wt, 'moved on');
  passDeliveryReview(wt);
  initiateCheck(wt, targetOf('p1'), {tasks: [1], fresh: true});
  commitOnMain(repo, 'search.txt', 'ANOTHER\n');
  writeFileSync(join(wt, 'search.txt'), 'unsaved\n');
  bothSay(wt, /uncommitted changes: search\.txt[\s\S]*stale proof: run the delivery check again[\s\S]*a full check is still due[\s\S]*merge conflicts with main: search\.txt/);
}));

test('V10: --check and acceptance find the same real problems: diverged default branch, changed requirement, and open finding', () => inRepo(repo => {
  seed(repo);
  withOrigin(repo);
  const plan = PLAN().replace(deltas(), deltas({change: true})).replaceAll('Notes can be searched', 'Notes survive a restart').replace('A word finds a note', 'A note is kept after the terminal closes');
  const wt = checkedAndReviewed(repo, {plan});
  originMovesOn(repo);
  const f = join(repo, 'capabilities/notes.md');
  commitOnMain(repo, 'capabilities/notes.md', readFileSync(f, 'utf8').replace('Notes are kept', 'Notes are always kept'));
  bothSay(wt, /have each moved on[\s\S]*the change is stale/);
  const l = join(wt, 'plans/p1/ledger.md');
  writeFileSync(l, readFileSync(l, 'utf8').replace(/## Findings\nnone\n*$/, '## Findings\n- [open] not right · touches: delivery\n')); commitAll(wt, 'a finding');
  bothSay(wt, /open finding/);
}));

test('V10: --check and acceptance report default branch behind, and offline origin notes on preview and refuses on yes', () => inRepo(repo => {
  seed(repo);
  withOrigin(repo);
  const wt = checkedAndReviewed(repo);
  git(repo, 'update-ref', '-d', 'refs/remotes/origin/main');
  originMovesOn(repo);
  git(repo, 'update-ref', '-d', 'refs/remotes/origin/main');
  bothSay(wt, /origin\/main has commits the local main does not/);
  git(repo, 'remote', 'set-url', 'origin', join(repo, 'no-such-origin'));
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /note: offline: origin could not be reached/);
  assert.throws(() => advance(ctx(wt), 'p1', {owner: 'yes'}), /origin cannot be reached/);
}));

test("V10: when only main moved, the preview notes it and the owner's yes merges once the project check passes on the merged code", () => inRepo(repo => {
  commitOnMain(repo, 'govkit.yaml', 'check:\n  command: ["sh", "-c", "test ! -f broken.txt"]\n');
  const wt = checkedAndReviewed(repo), ledger = join(wt, 'plans/p1/ledger.md');
  // A review that recorded an over-time run.
  writeFileSync(ledger, readFileSync(ledger, 'utf8').replace(/^- Project check: .*$/m, '$&\n    Over budget: the everyday run took 400 s, budget 360 s'));
  commitAll(wt, 'an over-time run');
  commitOnMain(repo, 'other.txt', 'from main\n');
  const shown = advance(ctx(wt), 'p1', {check: true}).output;
  assert.match(shown, /^- Size: \d+ files? changed/m);
  assert.match(shown, /^- Over budget: the everyday run took 400 s/m);
  assert.doesNotMatch(shown, /Not ready|stale proof/);
  assert.match(shown, /note: main moved since the check; the check will run again at merge/);
  assert.equal(advance(ctx(wt), 'p1', {owner: 'yes'}).transition, 'accepted');
}));

test('V10: when only main moved, auto-merge notes it and refuses when the project check fails on the merged code', () => inRepo(repo => {
  commitOnMain(repo, 'govkit.yaml', 'check:\n  command: ["sh", "-c", "test ! -f broken.txt"]\n');
  const wt = checkedAndReviewed(repo, {plan: LOW()});
  commitOnMain(repo, 'broken.txt', 'from main\n');
  const main = git(repo, 'rev-parse', 'main');
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /note: main moved since the check; the check will run again at merge/);
  assert.throws(() => advance(ctx(wt), 'p1'), /check/);
  assert.equal(git(wt, 'rev-parse', 'main'), main, 'nothing is merged');
}));

// ---- V3, V4, V11, V12: separate records remote, local-only, private.md guard, and transition commits
const bareRemote = (repo, name) => {
  const dir = mkdtempSync(join(tmpdir(), `kit-${name}-`));
  git(dir, 'init', '-q', '--bare');
  git(repo, 'remote', 'add', name, dir);
  return dir;
};
const hasPlansInNewCommits = (bare, before) => {
  const list = git(bare, 'log', '--name-only', '--format=', before ? `${before}..main` : 'main').trim().split('\n').filter(Boolean);
  return list.some(p => p.startsWith('plans/'));
};
const secondPlan = (repo, name = 'p2', cfgText = null) => {
  const wt = toCompletion(repo, {name, plan: PLAN().replaceAll('Notes can be searched', `Feature ${name}`)});
  if (cfgText !== null) { writeFileSync(join(wt, 'govkit.yaml'), cfgText); commitAll(wt, `settings for ${name}`); passDeliveryReview(wt, name); }
  return wt;
};

test('V3: with a named records remote, acceptance pushes main to origin and records to the private remote', () => inRepo(repo => {
  seed(repo);
  commitOnMain(repo, 'govkit.yaml', 'publication: balanced\nrecords:\n  remote: private\n');
  const orig = bareRemote(repo, 'origin'), priv = bareRemote(repo, 'private');
  try {
    git(repo, 'push', '-q', 'origin', 'main');
    const before = git(orig, 'rev-parse', 'main').trim();
    const wt = toCompletion(repo);
    const out = acceptP1(wt).output;
    assert.match(out, /pushed: main/);
    assert.match(out, /pushed to private: records/);
    assert.throws(() => git(orig, 'rev-parse', '--verify', '-q', 'records'), undefined, 'origin has no records branch');
    assert.equal(hasPlansInNewCommits(orig, before), false, 'no commit origin gained holds a file under plans/');
    assert.match(git(priv, 'show', 'records:plans/p1/change.md'), /Capability: notes/);
    assert.match(git(priv, 'show', 'records:plans/p1/ledger.md'), /outcome: accepted/);
    assert.ok(git(priv, 'show', 'records:private.md'));
  } finally { rmSync(orig, {recursive: true, force: true}); rmSync(priv, {recursive: true, force: true}); }
}));

test('V4: under manual, acceptance names a safe private remote and suggests pushing records there', () => inRepo(repo => {
  seed(repo);
  const at = n => join(repo, '.git', n);
  for (const n of ['origin.git', 'private.git']) git(repo, 'init', '-q', '--bare', at(n));
  git(repo, 'remote', 'add', 'origin', at('origin.git'));
  git(repo, 'remote', 'add', 'private', at('private.git'));
  git(repo, 'remote', 'set-url', '--add', '--push', 'private', at('private.git'));
  commitOnMain(repo, 'govkit.yaml', 'publication: manual\nrecords:\n  remote: private\n');
  const out = acceptP1(toCompletion(repo)).output;
  assert.match(out, /not pushed: the policy is manual/);
  assert.match(out, /git push private records/);
}));

test('V11: removing records.remote publishes no private record across two acceptances, even with no private.md beforehand', () => {
  for (const [label, from] of [['from none', 'none'], ['from named', 'private']]) inRepo(repo => {
    seed(repo);
    const orig = bareRemote(repo, 'origin'), priv = from === 'private' ? bareRemote(repo, 'private') : null;
    try {
      commitOnMain(repo, 'govkit.yaml', `publication: balanced\nrecords:\n  remote: ${from}\n`);
      git(repo, 'push', '-q', 'origin', 'main');
      // Seed a marked private entry on records with NO private.md yet
      commitRecords({repo, files: [{path: 'research/1-secret.md', content: '# Research\n\n---\n\nentry: 1\nkind: note\nrecord: research\ndate: 2026-12-20\nsummary: s\n\n## Finding\nPRIVATE-MARK-XYZ\n'}], message: 'seed private', remote: null, markPrivate: false});
      assert.throws(() => git(repo, 'show', 'records:private.md'), undefined, `${label}: no private.md before first`);
      const wt1 = secondPlan(repo, 'p1', 'publication: balanced\n');
      const out1 = accept(wt1, 'p1').output;
      assert.ok(git(repo, 'show', 'records:private.md'), `${label}: private.md written on first`);
      assert.match(out1, /private\.md is on the branch; never pushed to origin/, `${label}: first says why`);
      assert.throws(() => git(orig, 'rev-parse', '--verify', '-q', 'records'), undefined, `${label}: first leaves origin without records`);
      assert.doesNotMatch(git(orig, 'cat-file', '--batch-all-objects', '--batch'), /PRIVATE-MARK-XYZ/, `${label}: no object holds private entry after first`);
      if (from === 'none') return;
      // Second acceptance with setting already gone: it reads only the private.md that the first one left
      const wt2 = secondPlan(repo, 'p2', null);
      const out2 = accept(wt2, 'p2').output;
      assert.match(out2, /private\.md is on the branch; never pushed to origin/, `${label}: second says why`);
      assert.throws(() => git(orig, 'rev-parse', '--verify', '-q', 'records'), undefined, `${label}: second leaves origin without records`);
      assert.doesNotMatch(git(orig, 'cat-file', '--batch-all-objects', '--batch'), /PRIVATE-MARK-XYZ/, `${label}: no object holds private entry after second`);
    } finally { rmSync(orig, {recursive: true, force: true}); if (priv) rmSync(priv, {recursive: true, force: true}); }
  });
});

test('a resumed acceptance publishes by the policy from before the merge, not by the one its own change brought', () => inRepo(repo => {
  seed(repo);
  commitOnMain(repo, 'govkit.yaml', 'publication: manual\n');
  const bare = join(repo, '.git', 'origin.git');
  git(repo, 'init', '-q', '--bare', bare); git(repo, 'remote', 'add', 'origin', bare); git(repo, 'push', '-q', 'origin', 'main');
  const before = git(bare, 'rev-parse', 'main'), wt = secondPlan(repo, 'p1', 'publication: balanced\n'), tip = git(wt, 'rev-parse', 'HEAD').trim();
  accept(wt, 'p1');
  git(repo, 'branch', 'change/p1', tip);   // as when the first call was cut before the clean-up
  const again = accepted(ctx(repo), {t: targetOf('p1'), dir: null, started: {}, message: 'again\n', owner: OWNER}).output;
  assert.match(again, /by an earlier call[\s\S]*not pushed: the policy is manual/);
  assert.equal(git(bare, 'rev-parse', 'main'), before);
}));

test('V12: the change that turns records.remote on archives onto the private remote history or a new root for none, never origin/records', () => {
  for (const [label, remoteVal] of [['named', 'private'], ['none', 'none']]) {
    inRepo(repo => {
      seed(repo);
      commitOnMain(repo, 'govkit.yaml', 'publication: balanced\n');
      const orig = bareRemote(repo, 'origin'), priv = bareRemote(repo, 'private');
      try {
        git(repo, 'push', '-q', 'origin', 'main');
        // Old copy on origin/records and different copy on private/records, NO local records
        const origRec = commitRecords({repo, files: [{path: 'old-origin.md', content: 'pub\n'}], message: 'origin rec', remote: null, markPrivate: false}).commit;
        git(repo, 'update-ref', 'refs/remotes/origin/records', origRec);
        git(repo, 'branch', '-D', 'records');
        const privRec = commitRecords({repo, files: [{path: 'old-priv.md', content: 'priv\n'}], message: 'priv rec', remote: null, markPrivate: false}).commit;
        git(repo, 'update-ref', 'refs/remotes/private/records', privRec);
        git(repo, 'branch', '-D', 'records');
        const wt = secondPlan(repo, 'p1', `publication: balanced\nrecords:\n  remote: ${remoteVal}\n`);
        const out = accept(wt, 'p1').output;
        const recTip = git(repo, 'rev-parse', 'records').trim();
        const isAnc = (a, b) => { try { git(repo, 'merge-base', '--is-ancestor', a, b); return true; } catch { return false; } };
        assert.equal(isAnc(origRec, recTip), false, `${label}: does not descend from origin/records`);
        assert.equal(isAnc(privRec, recTip), remoteVal === 'private', `${label}: descends from private/records only when named`);
        assert.ok(git(repo, 'show', 'records:private.md'), `${label}: private.md written`);
        if (remoteVal === 'none') {
          assert.match(out, /stay on this machine \(records\.remote is none\)/, 'none: says records stay on this machine');
          assert.throws(() => git(orig, 'rev-parse', '--verify', '-q', 'records'), undefined, 'none: origin has no records');
        }
      } finally { rmSync(orig, {recursive: true, force: true}); rmSync(priv, {recursive: true, force: true}); }
    });
  }
});

test('a delivery review that came back but was not taken in is filed by advance', () => inRepo(repo => {
  const wt = executed(repo), dir = join(wt, '.govkit', 'hand', 'delivery-review-20261224000001'), draft = join(draftsIn(wt, 'p1'), 'plan-ledger.delivery-review.md');
  initiateCheck(wt, targetOf('p1'), {stored: true});
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  const kept = readFileSync(draft, 'utf8');
  fill(draft, {extra: {summary: 'came back'}});
  const result = readFileSync(draft, 'utf8');
  writeFileSync(draft, kept);
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'result.md'), result);
  writeFileSync(join(dir, 'hand.json'), JSON.stringify({id: 'delivery-review-20261224000001', unit: 'delivery-review', action: 'delivery-review', plan: 'p1', target: 'plan p1', head: git(wt, 'rev-parse', 'HEAD').trim(), model: 'm', state: 'running', taken: false}));
  assert.equal(advance(ctx(wt), 'p1').transition, 'delivery-review: passed');
}));

test('V10: an approved all-low plan raised by an uncommitted edit goes to plan review, not to the owner', () => inRepo(repo => {
  seed(repo);
  const plan = PLAN().replace('Openness: middle: the owner is asked first', 'Openness: low: a fixture')
    .replace('Where: here', 'Where: a worker')
    .replace(/## Capability deltas[\s\S]*?(?=\n# Plan)/, `${deltas({noChange: true})}\n`);
  const wt = openAndPlan(repo, {plan}), file = join(wt, 'plans', 'p1', 'change.md');
  const next = () => advance(ctx(wt), 'p1', {check: true}).output;
  assert.doesNotMatch(next(), /plan.review will be handed|Plan review/i);
  const raised = {
    risk: plan.replace('Risk: low', 'Risk: middle'),
    openness: plan.replace('Openness: low', 'Openness: middle'),
    reach: plan.replace('Reach: low', 'Reach: middle'),
    protected: plan.replace('Write: ', 'Write: `capabilities/notes.md`, '),
  };
  for (const [what, text] of Object.entries(raised)) {
    assert.notEqual(text, plan, what);
    writeFileSync(file, text);
    const out = next();
    assert.match(out, /will be handed to a fresh reviewer/, `${what}: ${out}`);
    assert.doesNotMatch(out, /Ask the owner/, what);
  }
}));

const statusActionOf = (repo, name = 'p1') => {
  const out = status(ctx(repo)).output;
  const m = new RegExp(`^- ${name}(?: \\([^)]*\\))?: next (\\S+)`, 'm').exec(out);
  return m ? m[1] : null;
};

const assertStatusNextAdvanceAgree = (repo, wt, name, expectedAction, checkRe) => {
  const stAction = statusActionOf(repo, name);
  const nx = next(ctx(wt), {name});
  const adv = advance(ctx(wt), name, {check: true});
  assert.equal(stAction, expectedAction, `status from main for ${name}`);
  assert.equal(nx.action, expectedAction, `next in worktree for ${name}`);
  assert.match(adv.output, checkRe, `advance --check for ${name}`);
};

test('V5: status from main, next from worktree, and advance --check agree across unwritten plan, approval, execute, delivery review, confirm, and protected edits', () => {
  // 1-2. Unwritten # Plan after approved Intent and after revised Intent
  inRepo(repo => {
    seed(repo);
    const c = ctx(repo), dir = intentDir(repo, 'p1');
    start(c, {action: 'planning', name: 'p1'});
    writeFileSync(join(dir, 'change.md'), INTENT());
    advance(c, 'p1', {owner: 'yes'});
    const wt = join(repo, '.govkit', 'worktrees', 'p1'), chPath = join(wt, 'plans', 'p1', 'change.md');
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'planning', /not written yet/);
    writeFileSync(chPath, readFileSync(chPath, 'utf8').replace('It works.', 'It works better.'));
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'planning', /# Intent changed since its approval/);
  });

  // 3-4. Reviewed plan waiting for approval, execute, edited approved plan with review out, and protected edits
  inRepo(repo => {
    seed(repo);
    const c = ctx(repo), dir = intentDir(repo, 'p1');
    start(c, {action: 'planning', name: 'p1'});
    writeFileSync(join(dir, 'change.md'), INTENT());
    advance(c, 'p1', {owner: 'yes'});
    const wt = join(repo, '.govkit', 'worktrees', 'p1');
    writeFileSync(join(wt, 'plans', 'p1', 'change.md'), PLAN().replace('Where: here', 'Where: a worker'));
    git(wt, 'add', '-A');
    git(wt, 'commit', '-q', '-m', 'write plan');
    passPlanReview(wt);
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'planning', /Build this plan|Ask the owner/);
  });

  inRepo(repo => {
    seed(repo);
    const wt = planned(repo, {plan: LOW().replace('Where: here', 'Where: a worker')});
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'execute', /Execution \(/);
    // Plan edited after approval with a fresh plan-review hand out
    const chPath = join(wt, 'plans', 'p1', 'change.md'), prev = readFileSync(chPath, 'utf8');
    writeFileSync(chPath, prev.replace('shows the file', 'shows the file exists'));
    const hDir = join(wt, '.govkit', 'hand', 'plan-review-20261229000001');
    mkdirSync(hDir, {recursive: true});
    writeFileSync(join(hDir, 'hand.json'), JSON.stringify({id: 'plan-review-20261229000001', unit: 'plan-review', action: 'plan-review', target: 'plan p1', plan: 'p1', state: 'running', ref: 'pid:999999'}));
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'plan-review', /reused existing plan-review hand|will be handed to a fresh reviewer/);
    rmSync(hDir, {recursive: true, force: true});
    writeFileSync(chPath, prev);
    // All-low change with uncommitted and then committed protected-file edit outside Write:
    const cap = join(wt, 'capabilities', 'notes.md');
    writeFileSync(cap, readFileSync(cap, 'utf8') + '\nEdited outside Write.\n');
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'plan-review', /will be handed to a fresh reviewer/);
    git(wt, 'add', '-A');
    git(wt, 'commit', '-q', '-m', 'edit protected file outside Write');
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'plan-review', /will be handed to a fresh reviewer/);
  });

  // 5-7. All-low in-session delivered with check passed and no reviewer due (auto-merge vs [owner] proof)
  inRepo(repo => {
    const wt = planned(repo, {plan: LOW().replace('Where: here', 'Where: here: search.txt')});
    execute(wt, 'p1', {'search.txt': 'DELIVERED-FILE\n'}, 'no', 'this session · test');
    initiateCheck(wt, targetOf('p1'), {stored: true});
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'completion', /Ask the owner|Ready/);
    assert.doesNotMatch(next(ctx(wt), {name: 'p1'}).next, /--owner/);
  });

  inRepo(repo => {
    const wt = planned(repo, {plan: LOW().replace('Where: here', 'Where: here: search.txt').replace('- V1 [suite everyday]', '- V1 [owner]')});
    execute(wt, 'p1', {'search.txt': 'DELIVERED-FILE\n'}, 'no', 'this session · test');
    initiateCheck(wt, targetOf('p1'), {stored: true});
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'completion', /Ask the owner/);
    assert.match(next(ctx(wt), {name: 'p1'}).next, /--owner/);
  });

  // Low-risk / middle-openness / low-reach change at acceptance shows --owner
  inRepo(repo => {
    const wt = executed(repo, {plan: PLAN().replace('Where: here', 'Where: a worker')});
    initiateCheck(wt, targetOf('p1'), {stored: true});
    passDeliveryReview(wt);
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'completion', /Ask the owner/);
    assert.match(next(ctx(wt), {name: 'p1'}).next, /--owner/);
  });

  // 5-7. Delivery review, record-only confirm (before/after check), and all-low acceptance needing --owner ([owner] proof)
  inRepo(repo => {
    const wt = executed(repo, {plan: LOW().replace('Where: here', 'Where: a worker').replace('- V1 [suite everyday]', '- V1 [owner]')});
    initiateCheck(wt, targetOf('p1'), {stored: true});
    passDeliveryReview(wt);
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'completion', /Ask the owner/);
    assert.match(next(ctx(wt), {name: 'p1'}).next, /--owner/);
  });

  // 5-6. Delivery review and record-only delivery-finding confirmation (before and after delivery check)
  inRepo(repo => {
    const wt = executed(repo);
    initiateCheck(wt, targetOf('p1'), {stored: true});
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'delivery-review', /delivery-review will be handed to a fresh reviewer/);
    // Record a delivery-review entry with a corrected finding so `confirm` is active
    const lPath = join(wt, 'plans', 'p1', 'ledger.md'), head = git(wt, 'rev-parse', '--short', 'HEAD').trim();
    const revEntry = `entry: ?\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: findings\ndate: 2026-12-20\nsession: s1\nauthority: none\nbase: ${head}\nsummary: corrected in records\nlevel: review\nreviewer: independent · test\n\n## Checked\n- diff\n\n## Judgment\nCorrected.\n\n## Findings\n- [corrected] result: typo · touches: delivery · why: fixed · elsewhere: none\n`;
    writeFileSync(lPath, appendEntry(readFileSync(lPath, 'utf8'), revEntry));
    git(wt, 'add', '-A');
    git(wt, 'commit', '-q', '-m', 'delivery-review: findings (plan p1)\n\nGovkit-Action: delivery-review\nGovkit-Route: findings\nGovkit-Target: plan p1\nGovkit-To: planning\n');
    // Before delivery check is current for the new commit
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'delivery-review', /Delivery check|older code|reopened to confirm/);
    // Add the required Proof of fixes note for the record-only finding, then run delivery check
    const chPath = join(wt, 'plans', 'p1', 'change.md');
    writeFileSync(chPath, `${readFileSync(chPath, 'utf8').trimEnd()}\n\n# Delivery\n\n## Proof of fixes\n- 4.1: no test: record-only typo correction\n`);
    git(wt, 'add', '-A');
    git(wt, 'commit', '-q', '-m', 'add proof of fixes');
    initiateCheck(wt, targetOf('p1'), {stored: true});
    assertStatusNextAdvanceAgree(repo, wt, 'p1', 'delivery-review', /reopened to confirm|delivery-review will be handed/);
  });
});
