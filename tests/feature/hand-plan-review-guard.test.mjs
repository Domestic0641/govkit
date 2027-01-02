import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {appendFileSync, readdirSync, existsSync, readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {start, advance} from '../../govkit/bin/lib/milestones.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {settle} from '../../govkit/bin/lib/finding.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {hv} from '../../govkit/bin/lib/target-core.mjs';
import {git, KIT, NOLAUNCH, seed, approveIntent, PLAN, intentDir} from './fixtures.mjs';
import {inRepo, ctx, planned, fake, cleanup, P, drafts, packetOf, handJson} from './hand-shared.mjs';
after(cleanup);

function setup(repo, previous, route = 'passed') {
  const wt = planned(repo); start(ctx(wt), {action: 'plan-review', ...P});
  if (previous) {
    const base = git(wt, 'rev-parse', 'HEAD').trim();
    appendFileSync(join(wt, 'plans/p1/ledger.md'), `\n\n---\n\nentry: 2\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: ${route}\ndate: 2026-01-01\nsession: s\nbase: ${base}\nreviewer: independent · test\nlevel: review\nsummary: reviewed\n\n## Checked\nchecked\n\n## Judgment\n${route}\n\n## Findings\n${route === 'findings' ? '- [open] design: missing guard · instead: add guard\n' : 'none\n'}`);
    git(wt, 'add', 'plans/p1/ledger.md'); git(wt, 'commit', '-q', '-m', 'record review');
  }
  return wt;
}
function withdrawPlanYes(wt) {
  const lpath = join(wt, 'plans/p1/ledger.md'), led = readFileSync(lpath, 'utf8');
  writeFileSync(lpath, `${led.slice(0, led.search(/^entry: /m)).replace(/-+\s*$/, '').trimEnd()}\n`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'withdraw plan yes');
}
function setHighRiskReach(wt) {
  commitRecords({repo: wt, files: [{path: 'research/1-entry-1.md', content: `# Research${SEP}entry: 1\nkind: report\nrecord: research\nsummary: finding 1\n\n`}], message: 'research'});
  const cpath = join(wt, 'plans/p1/change.md');
  writeFileSync(cpath, readFileSync(cpath, 'utf8')
    .replace(/^Risk: \w+/m, 'Risk: high')
    .replace(/^Reach: \w+/m, 'Reach: high')
    .replace('- none needed, because nothing is unknown.', '- #1: finding 1'));
  git(wt, 'add', 'plans/p1/change.md'); git(wt, 'commit', '-q', '-m', 'high risk and reach');
}
function writeHand(wt, id, base, body, {taken = false, state = 'running', model = 'claude-bridge/claude-opus-5-5', level = 'review', ref = 'a1'} = {}) {
  const dir = join(wt, '.govkit/hand', id);
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'result.md'), body);
  writeFileSync(join(dir, 'hand.json'), JSON.stringify({id, unit: 'plan-review', action: 'plan-review', plan: 'p1', target: 'plan p1', head: base, level, model, provider: 'pi', thinking: 'medium', ref, state, taken, started: new Date().toISOString()}));
  return dir;
}
const resultEntry = (base, {summary = 'reviewed', level = 'review', findings = 'none'} = {}) =>
  `entry: ?\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: pending\ndate: 2026-12-24\nsession: s\nauthority: none\nbase: ${base}\nsummary: ${summary}\nreviewer: independent · m\nlevel: ${level}\nmeaning-unchanged: yes\n\n## Checked\nchecked\n\n## Judgment\nok\n\n## Findings\n${findings}\n`;

test('unnecessary isolated review is refused without packet or launch', () => inRepo(repo => {
  const wt = setup(repo, true, 'passed'), {l, calls} = fake(), dir = join(wt, '.govkit/hand');
  const before = existsSync(dir) ? readdirSync(dir) : [];
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), /no plan review is due; pass --fresh-review/);
  assert.deepEqual(existsSync(dir) ? readdirSync(dir) : [], before); assert.equal(calls().length, 0);
}));

test('owner can request a fresh review and required reviews remain allowed', () => {
  for (const previous of [true, false]) inRepo(repo => {
    const wt = setup(repo, previous, 'passed'), {l, calls} = fake();
    const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review', ...(previous ? {freshReview: 'please use a fresh reviewer'} : {})});
    assert.ok(r.id); assert.ok(calls().some(c => c[0] === 'run'));
  });
});

// In a scratch repository with no launcher, so the command is refused after parsing and never starts a real reviewer.
test('fresh-review is parsed as a value by the CLI', () => inRepo(repo => {
  const r = spawnSync(process.execPath, [KIT, 'hand', 'p1', '--unit', 'plan-review', '--fresh-review', 'please review freshly'], {cwd: repo, env: NOLAUNCH, encoding: 'utf8'});
  assert.doesNotMatch(r.stderr + r.stdout, /unknown option|not allowed|usage:/i);
  assert.equal(r.status, 1, r.stderr);
}));

test('V4: blocked review -> check (reopen & fresh fallback) -> edit task -> Plan ask -> second block owner stop & direct guards', () => inRepo(repo => {
  const wt = setup(repo, false);
  withdrawPlanYes(wt);
  setHighRiskReach(wt);
  const {l, set, calls} = fake();
  // First review handed and returned blocked.
  const h1 = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  const pkt1 = packetOf(wt, h1.id);
  const whatBlocks = readFileSync(join(process.cwd(), 'govkit', 'rules', 'findings.md'), 'utf8').split(/^## What blocks\s*$/m)[1].split(/^## /m)[0].trim();
  const planCardQs = readFileSync(join(process.cwd(), 'govkit', 'cards', 'plan-review.md'), 'utf8').split('\n').filter(l => l.startsWith('- '));
  assert.ok(planCardQs.length >= 4);
  assert.ok(pkt1.includes('### What blocks') && pkt1.includes(whatBlocks), 'full plan review holds What blocks');
  for (const q of planCardQs) assert.ok(pkt1.includes(q), `full plan review holds card question: ${q}`);
  const b1 = git(wt, 'rev-parse', '--short', 'HEAD').trim();
  writeFileSync(join(wt, '.govkit/hand', h1.id, 'result.md'), resultEntry(b1, {summary: 'blocked 1', findings: '- [open] design: gap one · in use: breaks in ordinary use · instead: fix one'}));
  // Direct hand-over with unfiled review is refused, also with --fresh-review.
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), new RegExp(`the plan review ${h1.id} is back and not filed; run govkit advance p1`));
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review', freshReview: 'override'}), /is back and not filed/);
  // File blocked review.
  assert.equal(advance(ctx(wt, {launcher: l}), 'p1').transition, 'plan-review: findings');
  // Direct hand-over with open finding is refused.
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), /1 open finding\(s\) must be settled/);
  // Settle finding, commit, and hand check -> reopens earlier reviewer with limited packet and level check.
  settle(ctx(wt), {name: 'p1', ref: '1.1', status: 'corrected', touches: 'tasks', why: 'fixed'});
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'settle 1.1');
  const ended = {send: {out: {}}, inspect: {out: {Status: 'idle'}}, archive: {out: {}}, stop: {out: {}}}; set(ended);
  const reopen = {clock: () => 0, pause: () => set({...ended, inspect: {out: {Status: 'running'}}})};
  const h2 = hand(ctx(wt, {launcher: l, reopen}), {...P, unit: 'plan-review'});
  set(ended);
  assert.equal(handJson(wt, h2.id).level, 'check');
  assert.equal(handJson(wt, h2.id).resumedFrom, h1.id, 'the same reviewer is reopened');
  assert.ok(calls().some(c => c[0] === 'send' && c[1] === handJson(wt, h1.id).ref));
  const pkt2 = packetOf(wt, h2.id);
  assert.match(pkt2, /Check whether these fixes hold and whether one causes a new blocking problem/);
  assert.doesNotMatch(pkt2, /### Review level/);
  assert.ok(pkt2.includes('### What blocks') && pkt2.includes(whatBlocks), 'plan review check holds What blocks');
  for (const q of planCardQs) assert.ok(!pkt2.includes(q), `plan review check omits card question: ${q}`);
  assert.match(pkt2, /^level: check$/m);
  // Check passes, edit a task -> next stop is owner's with "Tasks" as changed.
  const b2 = git(wt, 'rev-parse', '--short', 'HEAD').trim();
  writeFileSync(join(wt, '.govkit/hand', h2.id, 'result.md'), resultEntry(b2, {summary: 'check ok', level: 'check', findings: 'none'}));
  assert.equal(advance(ctx(wt, {launcher: l}), 'p1').transition, 'plan-review: passed');
  const cpath = join(wt, 'plans/p1/change.md');
  writeFileSync(cpath, readFileSync(cpath, 'utf8').replace('Proof: `test -f search.txt` shows the file', 'Proof: `test -s search.txt` shows the file'));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'edit task');
  const ask = advance(ctx(wt), 'p1', {check: true}).output;
  assert.match(ask, /### Since the plan review/);
  assert.match(ask, /Changed since the last full review: Tasks/);
}));

test('V4: second blocked check stops advance and hand (--fresh-review included) naming only last check findings; owner answer unlocks', () => inRepo(repo => {
  const wt = setup(repo, false);
  withdrawPlanYes(wt);
  setHighRiskReach(wt);
  const {l, set, calls} = fake();
  const h1 = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  const b1 = git(wt, 'rev-parse', '--short', 'HEAD').trim();
  writeFileSync(join(wt, '.govkit/hand', h1.id, 'result.md'), resultEntry(b1, {findings: '- [open] design: FIRST-ONLY · in use: breaks in ordinary use · instead: fix first'}));
  advance(ctx(wt, {launcher: l}), 'p1');
  settle(ctx(wt), {name: 'p1', ref: '1.1', status: 'corrected', touches: 'tasks', why: 'fixed'});
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'fix 1');
  // Reopen fails -> fresh session gets check packet.
  const callsBefore = calls().length;
  set({send: {code: 1, err: 'gone'}});
  const h2 = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  const after = calls().slice(callsBefore);
  const sendIdx = after.findIndex(c => c[0] === 'send' && c[1] === handJson(wt, h1.id).ref);
  const runIdx = after.findIndex(c => c[0] === 'run');
  assert.ok(sendIdx >= 0, 'failed send to original ref was attempted');
  assert.ok(runIdx > sendIdx, 'new run follows the failed send');
  assert.equal(handJson(wt, h2.id).resumedFrom, undefined, 'fresh launch has no resumedFrom');
  assert.equal(handJson(wt, h2.id).level, 'check');
  assert.match(packetOf(wt, h2.id), /Check whether these fixes hold/);
  const b2 = git(wt, 'rev-parse', '--short', 'HEAD').trim();
  writeFileSync(join(wt, '.govkit/hand', h2.id, 'result.md'), resultEntry(b2, {level: 'check', findings: '- [open] harm: SECOND-ONLY · in use: breaks in ordinary use · instead: fix second'}));
  advance(ctx(wt, {launcher: l}), 'p1');
  // Stopped: advance, hand, hand --fresh-review all refuse naming ONLY SECOND-ONLY.
  for (const fn of [
    () => advance(ctx(wt, {launcher: l}), 'p1'),
    () => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}),
    () => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review', freshReview: 'please'}),
  ]) {
    assert.throws(fn, e => /This review still has blocking findings:[\s\S]*SECOND-ONLY/.test(e.message) && !/FIRST-ONLY/.test(e.message));
  }
  advance(ctx(wt), 'p1', {owner: 'try again with fresh reviewer'});
  settle(ctx(wt), {name: 'p1', ref: '2.1', status: 'corrected', touches: 'tasks', why: 'fixed'});
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'fix 2');
  const h3 = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review', freshReview: 'owner asked'});
  assert.ok(h3.id);
  // The review the owner asked for is filed before the Plan ask, although none was due.
  assert.doesNotMatch(advance(ctx(wt, {launcher: l}), 'p1', {check: true}).output, /Say yes to approve/);
  writeFileSync(join(wt, '.govkit/hand', h3.id, 'result.md'), resultEntry(git(wt, 'rev-parse', '--short', 'HEAD').trim()));
  assert.equal(advance(ctx(wt, {launcher: l}), 'p1').transition, 'plan-review: passed');
  assert.match(advance(ctx(wt, {launcher: l}), 'p1', {check: true}).output, /Say yes to approve/);
}));

test('V5: unfiled review survives commits, Intent edits, empty started draft; wrong form is set aside once; --check writes nothing', () => inRepo(repo => {
  const wt = setup(repo, false);
  withdrawPlanYes(wt);
  const cpath = join(wt, 'plans/p1/change.md'), base = git(wt, 'rev-parse', '--short', 'HEAD').trim();
  // An empty started draft hides no returned result.
  const draftPath = join(drafts(wt), 'plan-ledger.plan-review.md');
  assert.ok(existsSync(draftPath));
  writeHand(wt, 'plan-review-20261224000001', base, resultEntry(base, {findings: '- [open] design: bad form with no instead'}));
  const checkBefore = git(wt, 'status', '--porcelain');
  const chk1 = advance(ctx(wt), 'p1', {check: true});
  assert.match(chk1.output, /is stale/);
  assert.equal(git(wt, 'status', '--porcelain'), checkBefore, '--check writes nothing');
  assert.equal(JSON.parse(readFileSync(join(wt, '.govkit/hand/plan-review-20261224000001/hand.json'), 'utf8')).taken, false, '--check does not mark stale');
  // Real advance sets the bad-form hand aside once and hands again.
  const {l} = fake();
  const adv = advance(ctx(wt, {launcher: l}), 'p1');
  assert.ok(adv.handId);
  assert.equal(JSON.parse(readFileSync(join(wt, '.govkit/hand/plan-review-20261224000001/hand.json'), 'utf8')).state, 'stale');
  // Edit Intent after hand-out: valid passed result is still filed, then leads to one full review (intent).
  writeFileSync(cpath, readFileSync(cpath, 'utf8').replace('A sample intent.', 'Changed intent.'));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'edit intent');
  writeFileSync(join(wt, '.govkit/hand', adv.handId, 'result.md'), resultEntry(base, {findings: 'none'}));
  assert.equal(advance(ctx(wt, {launcher: l}), 'p1').transition, 'plan-review: passed');
  const led = parseLedger(readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8')).entries;
  assert.equal(hv(led.at(-1), 'base'), base, 'filed against commit it read');
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /plan-review will be handed to a fresh reviewer/);
}));

test('V5: a blocked review counts although the Intent was edited before it was filed: first the check, then the owner', () => inRepo(repo => {
  const wt = setup(repo, false), {l} = fake(), cpath = join(wt, 'plans/p1/change.md');
  withdrawPlanYes(wt);
  const round = (n, words) => {
    const h = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), base = git(wt, 'rev-parse', '--short', 'HEAD').trim();
    writeFileSync(join(wt, '.govkit/hand', h.id, 'result.md'), resultEntry(base, {level: n === 1 ? 'review' : 'check', findings: `- [open] ${n === 1 ? 'design' : 'agreed'}: gap ${n} · in use: breaks in ordinary use · instead: fix ${n}`}));
    writeFileSync(cpath, readFileSync(cpath, 'utf8').replace(...words)); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', `intent edit ${n}`);
    assert.equal(advance(ctx(wt, {launcher: l}), 'p1').transition, 'plan-review: findings');
    return h;
  };
  round(1, ['A sample intent.', 'Changed once.']);
  settle(ctx(wt), {name: 'p1', ref: '1.1', status: 'corrected', touches: 'meaning', why: 'fixed'});
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'settle 1.1');
  const h2 = round(2, ['Changed once.', 'Changed twice.']);
  assert.equal(handJson(wt, h2.id).level, 'check');
  assert.throws(() => advance(ctx(wt, {launcher: l}), 'p1'), /This review still has blocking findings:[\s\S]*gap 2/);
}));

test('V5: a late result of a review whose second hand was filed is not filed again', () => inRepo(repo => {
  const wt = setup(repo, false);
  withdrawPlanYes(wt);
  const base = git(wt, 'rev-parse', '--short', 'HEAD').trim(), head = git(wt, 'rev-parse', 'HEAD').trim();
  writeHand(wt, 'plan-review-20261224000001', head, resultEntry(base), {state: 'failed'});
  writeHand(wt, 'plan-review-20261224000002', head, resultEntry(base), {state: 'returned'});
  assert.equal(advance(ctx(wt), 'p1').transition, 'plan-review: passed');
  const reviews = () => parseLedger(readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8')).entries.filter(e => hv(e, 'kind') === 'plan-review').length;
  assert.equal(reviews(), 1);
  assert.doesNotMatch(advance(ctx(wt), 'p1', {check: true}).output, /Ready to record plan-review/);
  assert.ok(hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'plan-review', freshReview: 'one more please'}).id, 'nor does it hold up a later review');
}));

test('V2: a drafted review is filed only as the reviewer wrote it; base, level and reviewer come from the hand', () => inRepo(repo => {
  const wt = setup(repo, false);
  withdrawPlanYes(wt);
  const head = git(wt, 'rev-parse', 'HEAD').trim(), short = git(wt, 'rev-parse', '--short', 'HEAD').trim(), draft = join(drafts(wt), 'plan-ledger.plan-review.md');
  const A = '- [open] design: gap A · in use: breaks in ordinary use · instead: fix A', B = '- [note] remark B', result = resultEntry(short, {findings: `${A}\n${B}`});
  const put = text => writeFileSync(draft, text), ledger = () => parseLedger(readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8')).entries;
  const count = ledger().length;
  put(result);
  assert.throws(() => advance(ctx(wt), 'p1'), /done by an independent reviewer/, 'no hand behind it');
  writeHand(wt, 'plan-review-20261224000001', head, result, {state: 'returned', taken: true, model: 'the-model'});
  for (const [what, text] of [['reworded', result.replace('gap A', 'gap a bit')], ['lowered', result.replace('[open] design', '[note] design')], ['settled', result.replace('[open]', '[corrected]')],
    ['removed', result.replace(`${A}\n`, '')], ['added', result.replace(B, `${B}\n- [note] mine`)]]) {
    put(text);
    assert.throws(() => advance(ctx(wt), 'p1'), /not as the reviewer wrote it/, what);
  }
  assert.equal(ledger().length, count, 'nothing was filed');
  put(result.replace(`base: ${short}`, 'base: 1234567').replace('level: review', 'level: check').replace('independent · m', 'independent · typed'));
  assert.equal(advance(ctx(wt), 'p1').transition, 'plan-review: findings');
  const e = ledger().at(-1);
  assert.deepEqual([hv(e, 'base'), hv(e, 'level'), hv(e, 'reviewer')], [short, 'review', 'independent · the-model']);
  settle(ctx(wt), {name: 'p1', ref: `${e.number}.1`, status: 'corrected', touches: 'tasks', why: 'fixed'});
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'settled');
  put(result);
  assert.throws(() => advance(ctx(wt), 'p1'), /done by an independent reviewer/, 'its only hand was filed before');
}));

test('V5: a review refused for its form holds up no retry, by hand or by advance, due or asked for by the owner', () => inRepo(repo => {
  const wt = setup(repo, false), {l} = fake(), c = ctx(wt, {launcher: l}), again = extra => hand(c, {...P, unit: 'plan-review', ...extra});
  withdrawPlanYes(wt);
  const give = (id, findings) => writeFileSync(join(wt, '.govkit/hand', id, 'result.md'), resultEntry(git(wt, 'rev-parse', '--short', 'HEAD').trim(), {findings}));
  const first = again({}).id;
  give(first, '- [open] design: no harm · instead: fix it');
  assert.equal(handWait(c, {id: first}).state, 'failed', 'plan review without in use: is refused');
  const second = again({}).id;
  assert.notEqual(second, first, 'the command the refusal prints works');
  give(second, 'none');
  assert.equal(advance(c, 'p1').transition, 'plan-review: passed');
  // Now none is due: one the owner asked for, refused at take-in or found by advance.
  const third = again({freshReview: 'one more'}).id;
  give(third, '- [open] design: no remedy');
  assert.equal(handWait(c, {id: third}).state, 'failed');
  const fourth = again({freshReview: 'one more'}).id;
  give(fourth, '- [open] design: no remedy');
  assert.match(advance(c, 'p1').output, /is stale[\s\S]*no plan review is due; pass --fresh-review/);
  assert.equal(handJson(wt, fourth).state, 'stale');
  assert.match(advance(c, 'p1', {check: true}).output, /Say yes to approve/);
}));

test('a plan check with another model set still goes to a new reviewer', () => inRepo(repo => {
  const wt = setup(repo, false);
  withdrawPlanYes(wt);
  setHighRiskReach(wt);
  const {l, set, calls} = fake();
  const h1 = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'});
  writeFileSync(join(wt, '.govkit/hand', h1.id, 'result.md'), resultEntry(git(wt, 'rev-parse', '--short', 'HEAD').trim(), {findings: '- [open] design: gap · in use: breaks in ordinary use · instead: fix'}));
  assert.equal(advance(ctx(wt, {launcher: l}), 'p1').transition, 'plan-review: findings');
  settle(ctx(wt), {name: 'p1', ref: '1.1', status: 'corrected', touches: 'tasks', why: 'fixed'});
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'settle 1.1');
  const hf = join(wt, '.govkit/hand', h1.id, 'hand.json');
  writeFileSync(hf, JSON.stringify({...JSON.parse(readFileSync(hf, 'utf8')), model: 'claude-bridge/claude-sonnet-5-5'}));
  const before = calls().length;
  const ended = {send: {out: {}}, inspect: {out: {Status: 'idle'}}, archive: {out: {}}, stop: {out: {}}}; set(ended);
  const h2 = hand(ctx(wt, {launcher: l, reopen: {clock: () => 0, pause: () => set({...ended, inspect: {out: {Status: 'running'}}})}}), {...P, unit: 'plan-review'});
  assert.equal(handJson(wt, h2.id).resumedFrom, undefined, 'different model starts a fresh plan reviewer');
  assert.ok(!calls().slice(before).some(c => c[0] === 'send'), 'no send attempted to the earlier model session');
}));
