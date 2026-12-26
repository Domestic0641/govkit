// V4: settling delivery findings in a real repository, accepting known limits, mixed rounds, all-low stop, and code change after acceptance.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {advance, next, start} from '../../govkit/bin/lib/milestones.mjs';
import {settle} from '../../govkit/bin/lib/finding.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {initiateCheck} from '../../govkit/bin/lib/deliver.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {evaluateChange} from '../../govkit/bin/lib/gate-snapshot.mjs';
import {stepOf} from '../../govkit/bin/lib/advance-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {inRepo, ctx, seed, PLAN, deltas, git, refused, kitRoot} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';
import {fake, fillText, ctx as handCtx, cleanup, packetOf, handJson} from './hand-shared.mjs';

after(cleanup);

function fillDeliveryResult(pkt, findings) {
  const form = /## Result to fill[\s\S]*?\n(`{3,})[a-z]*\n([\s\S]*?)\n\1/.exec(pkt)[2];
  const part = (text, head, body) => text.replace(new RegExp(`(^## ${head}\\n)[\\s\\S]*?(?=\\n## |(?![\\s\\S]))`, 'm'), (_, h) => `${h}${body}\n`);
  const kept = head => (new RegExp(`^## ${head}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(form)?.[1] ?? '').split('\n').filter(x => !x.startsWith('>')).join('\n').trim();
  let text = fillText(form, {summary: 'reviewed'});
  for (const head of ['Proofs run', 'Mechanical check']) text = part(text, head, kept(head) || 'passed');
  return part(text, 'Findings', findings.join('\n'));
}

function runDeliveryReview(wt, findings, name = 'p1') {
  const {l} = fake(), c = handCtx(wt, {launcher: l});
  start(c, {action: 'delivery-review', name});
  initiateCheck(wt, targetOf(name), {stored: true});
  const id = hand(c, {name, unit: 'delivery-review'}).id, dir = join(wt, '.govkit', 'hand', id);
  writeFileSync(join(dir, 'result.md'), fillDeliveryResult(readFileSync(join(dir, 'packet.md'), 'utf8'), findings));
  const out = handWait(c, {id, timeout: 1});
  assert.equal(out.state, 'returned', out.output);
  return advance(c, name);
}

const lastEntry = wt => readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8').match(/^entry: \d+$/gm).length;
const isClean = wt => git(wt, 'status', '--porcelain', '--untracked-files=no').trim() === '';

test('V4: corrected needs elsewhere, accepted needs owner and commits, accepted-only goes straight to acceptance, code change re-triggers review', () => inRepo(repo => {
  seed(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace('Where: here', 'Where: a worker')});
  passPlanReview(wt);
  execute(wt);
  assert.match(runDeliveryReview(wt, [
    '- [open] result: search.txt:1 wrong edge case · instead: guard it',
    '- [note] minor remark',
  ]).output, /Recorded delivery-review \(findings\)/);
  const ref = `${lastEntry(wt)}.1`;

  assert.match(next(ctx(wt), {name: 'p1'}).output, /milestone: findings/);
  // corrected refused without elsewhere or with bare values
  refused('needs-elsewhere', () => settle(ctx(wt), {name: 'p1', refs: [ref], status: 'corrected', touches: 'delivery', why: 'fixed it'}));
  for (const bare of ['none', 'no', 'nothing', 'nowhere', 'n/a']) {
    refused('needs-elsewhere', () => settle(ctx(wt), {name: 'p1', refs: [ref], status: 'corrected', touches: 'delivery', why: `fixed · elsewhere: ${bare}`}));
  }
  // accepted refused without owner
  refused('needs-owner', () => settle(ctx(wt), {name: 'p1', refs: [ref], status: 'accepted', touches: 'delivery', why: 'rare case'}), 'owner-action');

  // accepted with owner commits the ledger at once and goes straight to acceptance with clean worktree
  const settled = settle(ctx(wt), {name: 'p1', refs: [ref], status: 'accepted', touches: 'delivery', why: 'rare case', owner: 'leave it as a limit'});
  assert.match(settled.output, /Committed\./);
  assert.equal(isClean(wt), true, 'ledger committed at once');

  assert.match(next(ctx(wt), {name: 'p1'}).output, /milestone: accept/);
  const ask = advance(ctx(wt), 'p1', {check: true});
  assert.equal(ask.transition, 'accepted');
  assert.match(ask.output, /Known limits the owner accepted:\n\d+\.1: .*owner: "leave it as a limit"/);
  assert.match(ask.output, /Notes from the delivery reviews, which stop nothing: 1 \(govkit finding list p1\)/);

  // code change after accepting makes a review due again
  writeFileSync(join(wt, 'search.txt'), 'CHANGED-AFTER-ACCEPT\n');
  git(wt, 'commit', '-q', '-am', 'changed after accept');
  const nextStep = advance(ctx(wt), 'p1', {check: true});
  assert.notEqual(nextStep.transition, 'accepted', 'review is due again after code change');
  assert.match(next(ctx(wt), {name: 'p1'}).output, /milestone: verify/);
}));

test('V4: corrected accepts meaningful elsewhere containing none; mixed settlement keeps accepted limit after passing check', () => inRepo(repo => {
  seed(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace('Where: here', 'Where: a worker')});
  passPlanReview(wt);
  execute(wt);
  assert.match(runDeliveryReview(wt, [
    '- [open] result: search.txt:1 limit one · instead: guard it',
    '- [open] proof: search.txt:1 weak test · instead: tighten it',
    '- [note] first note',
  ]).output, /Recorded delivery-review \(findings\)/);
  const entry = lastEntry(wt);

  settle(ctx(wt), {name: 'p1', refs: [`${entry}.1`], status: 'accepted', touches: 'delivery', why: 'rare', owner: 'keep limit one'});
  assert.equal(isClean(wt), true);
  settle(ctx(wt), {name: 'p1', refs: [`${entry}.2`], status: 'corrected', touches: 'delivery', why: 'tightened · elsewhere: checked complete.mjs, none found'});
  git(wt, 'commit', '-q', '-am', 'settled corrected finding');
  assert.match(runDeliveryReview(wt, ['none']).output, /Recorded delivery-review \(passed\)/);

  const ask = advance(ctx(wt), 'p1', {check: true});
  assert.equal(ask.transition, 'accepted');
  assert.match(ask.output, /Known limits the owner accepted:\n\d+\.1: .*limit one.*owner: "keep limit one"/);
  assert.match(ask.output, /Notes from the delivery reviews, which stop nothing: 1 \(govkit finding list p1\)/);
}));

test('V4: all-low unprotected no-delta worker change can auto-merge when passing, but waits for owner with quoted accepted known limit', () => inRepo(repo => {
  seed(repo);
  const lowNoDelta = PLAN()
    .replace(/Risk: \w+/, 'Risk: low')
    .replace(/Openness: \w+/, 'Openness: low')
    .replace(/Reach: \w+/, 'Reach: low')
    .replace(/## Capability deltas[\s\S]*?(?=\n# Plan)/, `${deltas({noChange: true})}\n`)
    .replace('Where: here', 'Where: a worker');
  // Passing twin: prove it is eligible for auto-merge
  const wtPass = openAndPlan(repo, {name: 'p-pass', plan: lowNoDelta});
  passPlanReview(wtPass, 'p-pass');
  execute(wtPass, 'p-pass');
  assert.match(runDeliveryReview(wtPass, ['none'], 'p-pass').output, /Recorded delivery-review \(passed\)/);
  const tipPass = git(wtPass, 'rev-parse', 'HEAD').trim();
  const ledPass = parseLedger(readFileSync(join(wtPass, 'plans', 'p-pass', 'ledger.md'), 'utf8')).entries;
  const evPass = evaluateChange(ctx(wtPass), {t: targetOf('p-pass'), plan: parsePlan(lowNoDelta), tip: tipPass, defRef: 'refs/heads/main', ledger: ledPass});
  assert.equal(evPass.verdict.allLowUnprotected, true);
  assert.equal(evPass.verdict.milestones.accepted.mode, 'auto-merge', `equivalent passing case can auto-merge (${evPass.verdict.milestones.accepted.reasons.join(', ')})`);

  // Known-limit twin: accepted limit with leading quoted phrase vetoes auto-merge and shows owner words
  const wt = openAndPlan(repo, {plan: lowNoDelta});
  passPlanReview(wt);
  execute(wt);
  assert.match(runDeliveryReview(wt, [
    '- [open] design: search.txt:1 small quirk · instead: clean up',
  ]).output, /Recorded delivery-review \(findings\)/);
  const ref = `${lastEntry(wt)}.1`;
  settle(ctx(wt), {name: 'p1', refs: [ref], status: 'accepted', touches: 'delivery', why: 'tiny', owner: '"Keep it" for now'});
  assert.equal(isClean(wt), true);

  const tip = git(wt, 'rev-parse', 'HEAD').trim();
  const led = parseLedger(readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8')).entries;
  const ev = evaluateChange(ctx(wt), {t: targetOf('p1'), plan: parsePlan(lowNoDelta), tip, defRef: 'refs/heads/main', ledger: led});
  assert.equal(ev.deliveryDue, 'accepted');
  assert.equal(ev.verdict.milestones.accepted.mode, 'owner-accept', 'known limit vetoes auto-merge');
  const ask = advance(ctx(wt), 'p1', {check: true});
  assert.equal(ask.transition, 'accepted');
  assert.match(ask.output, /owner: ""Keep it" for now"/);
  refused('owner-action', () => advance(ctx(wt), 'p1'), 'owner-action');
}));

test('Entry 10: hand admission guards, next after reapproval, and clean-code confirm guard', () => inRepo(repo => {
  seed(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace('Where: here', 'Where: a worker')});
  passPlanReview(wt);
  execute(wt);
  const {l} = fake(), c = handCtx(wt, {launcher: l});

  // Finding 10: confirm is true only when settled code is unchanged
  assert.match(runDeliveryReview(wt, ['- [open] result: search.txt:1 glitch · instead: fix it']).output, /Recorded delivery-review \(findings\)/);
  settle(ctx(wt), {name: 'p1', refs: [`${lastEntry(wt)}.1`], status: 'corrected', touches: 'delivery', why: 'fixed · elsewhere: checked all'});
  const checkConfirm = () => {
    const tip = git(wt, 'rev-parse', 'HEAD').trim();
    const planText = readFileSync(join(wt, 'plans', 'p1', 'change.md'), 'utf8');
    const led = parseLedger(readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8')).entries;
    const ev = evaluateChange(ctx(wt), {t: targetOf('p1'), plan: parsePlan(planText), tip, defRef: 'refs/heads/main', ledger: led, includeDirty: true});
    return {confirm: ev.confirm, step: stepOf({text: planText, ledger: led, last: {action: 'delivery-review', route: 'findings'}, ...ev, drafted: false})};
  };
  assert.deepEqual(checkConfirm(), {confirm: true, step: 'delivery-review'}, 'records-only correction bypasses execute');
  writeFileSync(join(wt, 'search.txt'), 'DIRTY\n');
  assert.deepEqual(checkConfirm(), {confirm: false, step: 'execute'}, 'uncommitted code change goes through execute');
  git(wt, 'commit', '-q', '-am', 'committed code change');
  assert.deepEqual(checkConfirm(), {confirm: false, step: 'execute'}, 'committed code change goes through execute');

  // Finding 4: failed second check stops public hand --unit delivery-review until owner answers
  git(wt, 'commit', '-q', '--allow-empty', '-m', 'execute: delivered (plan p1)\n\nGovkit-Action: execute\nGovkit-Route: delivered\nGovkit-Target: plan p1\nGovkit-To: delivery-review');
  assert.match(runDeliveryReview(wt, ['- [open] result: search.txt:1 still bad · instead: fix again']).output, /Recorded delivery-review \(findings\)/);
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  refused('two-rounds', () => hand(c, {name: 'p1', unit: 'delivery-review'}), 'owner-action');

  // Owner answers -> authorized next check is allowed and passes
  advance(ctx(wt), 'p1', {owner: 'try one more check'});
  settle(ctx(wt), {name: 'p1', refs: [`${lastEntry(wt) - 1}.1`], status: 'corrected', touches: 'delivery', why: 'fixed · elsewhere: checked all'});
  git(wt, 'commit', '-q', '-am', 'settled after owner answer');
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  const okHand = hand(c, {name: 'p1', unit: 'delivery-review'});
  writeFileSync(join(wt, '.govkit', 'hand', okHand.id, 'result.md'), fillDeliveryResult(packetOf(wt, okHand.id), ['- [open] design: search.txt:1 limit · instead: clean']));
  assert.equal(handWait(c, {id: okHand.id, timeout: 1}).state, 'returned');
  assert.equal(advance(c, 'p1').transition, 'delivery-review: findings');

  // Accepting all findings blocks public hand on unchanged code, allows it after code change
  settle(ctx(wt), {name: 'p1', refs: [`${lastEntry(wt)}.1`], status: 'accepted', touches: 'delivery', why: 'minor', owner: 'leave it'});
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  refused('review-current', () => hand(c, {name: 'p1', unit: 'delivery-review'}), 'stop');

  // Finding 5: Plan reapproval with unchanged Intent and code makes next report execute (not accept)
  const cpath = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(cpath, readFileSync(cpath, 'utf8').replace('Proof: `test -f search.txt` shows the file', 'Proof: `test -s search.txt` shows the file'));
  git(wt, 'commit', '-q', '-am', 'reword task proof');
  passPlanReview(wt);
  advance(ctx(wt), 'p1', {owner: 'yes to updated plan'});
  assert.match(next(ctx(wt), {name: 'p1'}).output, /milestone: execute/);
  assert.notEqual(advance(ctx(wt), 'p1', {check: true}).transition, 'accepted');
}));

test('V5: delivery check reopens prior reviewer by commit despite another model, falls back cleanly, fresh on changed Intent, refuses wrong commit', () => inRepo(repo => {
  seed(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace('Where: here', 'Where: a worker')});
  passPlanReview(wt);
  execute(wt);
  const {l, set, calls} = fake(), c = handCtx(wt, {launcher: l});
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  const h1 = hand(c, {name: 'p1', unit: 'delivery-review'}).id;
  writeFileSync(join(wt, '.govkit', 'hand', h1, 'result.md'), fillDeliveryResult(packetOf(wt, h1), ['- [open] result: search.txt:1 wrong · instead: fix it']));
  assert.equal(handWait(c, {id: h1, timeout: 1}).state, 'returned');
  assert.equal(advance(c, 'p1').transition, 'delivery-review: findings');

  // Fix code and settle finding
  settle(ctx(wt), {name: 'p1', refs: [`${lastEntry(wt)}.1`], status: 'corrected', touches: 'delivery', why: 'fixed · elsewhere: checked all'});
  writeFileSync(join(wt, 'search.txt'), 'FIXED\n');
  git(wt, 'commit', '-q', '-am', 'fix code');
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});

  // Pretend the earlier review ran on a different model, and confirm it is still reopened and recorded with that model
  const hf1 = join(wt, '.govkit', 'hand', h1, 'hand.json');
  const h1Rec = JSON.parse(readFileSync(hf1, 'utf8'));
  writeFileSync(hf1, JSON.stringify({...h1Rec, model: 'claude-bridge/claude-sonnet-5-5'}));
  const ended = {send: {out: {}}, inspect: {out: {Status: 'idle'}}, archive: {out: {}}, stop: {out: {}}}; set(ended);
  const reopen = {clock: () => 0, pause: () => set({...ended, inspect: {out: {Status: 'running'}}})};
  const h2 = hand(handCtx(wt, {launcher: l, reopen}), {name: 'p1', unit: 'delivery-review'});
  assert.equal(handJson(wt, h2.id).resumedFrom, h1);
  assert.equal(handJson(wt, h2.id).model, 'claude-bridge/claude-sonnet-5-5');
  assert.match(h2.output, /model: claude-bridge\/claude-sonnet-5-5/);
  assert.match(calls().find(x => x[0] === 'send' && x[1] === h1Rec.ref)?.[5] ?? '', /You raised findings on this change earlier in this session\. Files have changed since: read them again\./);
  set(ended);
  assert.match(packetOf(wt, h2.id), /Check whether each fix holds, whether the same fault is still in a place named after `elsewhere:`/);

  // Close h2 as failed so h1 remains newest returned; test reopen failure fallback -> fresh gets check only
  writeFileSync(join(wt, '.govkit', 'hand', h2.id, 'hand.json'), JSON.stringify({...handJson(wt, h2.id), state: 'failed'}));
  set({send: {code: 1, err: 'gone'}});
  const h3 = hand(handCtx(wt, {launcher: l}), {name: 'p1', unit: 'delivery-review'});
  assert.equal(handJson(wt, h3.id).resumedFrom, undefined);
  assert.match(packetOf(wt, h3.id), /Check whether each fix holds/);
  assert.doesNotMatch(packetOf(wt, h3.id), /### Steps to do/);

  // Wrong commit is never opened
  writeFileSync(join(wt, '.govkit', 'hand', h3.id, 'hand.json'), JSON.stringify({...handJson(wt, h3.id), state: 'failed'}));
  writeFileSync(hf1, JSON.stringify({...h1Rec, head: '0000000000000000000000000000000000000000'}));
  set(ended);
  const beforeWrong = calls().length;
  const h4 = hand(handCtx(wt, {launcher: l, reopen}), {name: 'p1', unit: 'delivery-review'});
  assert.equal(handJson(wt, h4.id).resumedFrom, undefined);
  assert.ok(!calls().slice(beforeWrong).some(x => x[0] === 'send'), 'never sends to session of another commit');

  // Changed Intent gets full review with exact text and card
  writeFileSync(join(wt, '.govkit', 'hand', h4.id, 'hand.json'), JSON.stringify({...handJson(wt, h4.id), state: 'failed'}));
  writeFileSync(hf1, JSON.stringify(h1Rec));
  const cpath = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(cpath, readFileSync(cpath, 'utf8').replace('A sample intent.', 'A changed intent.'));
  git(wt, 'commit', '-q', '-am', 'change intent');
  passPlanReview(wt);
  advance(ctx(wt), 'p1', {owner: 'yes to revised intent'});
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  const h5 = hand(handCtx(wt, {launcher: l, reopen}), {name: 'p1', unit: 'delivery-review'});
  assert.equal(handJson(wt, h5.id).resumedFrom, undefined);
  assert.match(packetOf(wt, h5.id), /A fresh reviewer reviews this change whole: the Intent or its agreed design changed since the last review\. Review everything\./);
  assert.match(packetOf(wt, h5.id), /### Steps to do/);
}));

test('V6: card in full packet only, bad reason refused at take-in and unfiled advance, wrapped finding read whole, note-only passes', () => inRepo(repo => {
  seed(repo);
  const wt = openAndPlan(repo, {plan: PLAN().replace('Where: here', 'Where: a worker')});
  passPlanReview(wt);
  execute(wt);
  const {l, set} = fake(), c = handCtx(wt, {launcher: l});
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  const h1 = hand(c, {name: 'p1', unit: 'delivery-review'}).id;
  const pkt1 = packetOf(wt, h1);
  const card = readFileSync(join(kitRoot, 'cards', 'delivery-review.md'), 'utf8');
  const checks = card.split('\n').filter(line => line.startsWith('- '));
  assert.ok(checks.length >= 5);
  for (const line of checks) assert.ok(pkt1.includes(line), `full packet includes card line: ${line}`);
  assert.doesNotMatch(pkt1, /· evidence: <what> · touches: <meaning\|tasks\|delivery>/, 'form leaves out generic finding format');

  // Bad reason and settlement status refused at take-in
  writeFileSync(join(wt, '.govkit', 'hand', h1, 'result.md'), fillDeliveryResult(pkt1, ['- [open] no reason here']));
  assert.equal(handWait(c, {id: h1, timeout: 1}).state, 'failed');
  const h1b = hand(c, {name: 'p1', unit: 'delivery-review'}).id;
  writeFileSync(join(wt, '.govkit', 'hand', h1b, 'result.md'), fillDeliveryResult(packetOf(wt, h1b), ['- [accepted] result: bad total']));
  assert.equal(handWait(c, {id: h1b, timeout: 1}).state, 'failed');

  // Bad reason left unfiled (never taken in) is set aside by advance, and next advance starts a new review
  const h2 = hand(c, {name: 'p1', unit: 'delivery-review'}).id;
  writeFileSync(join(wt, '.govkit', 'hand', h2, 'result.md'), fillDeliveryResult(packetOf(wt, h2), ['- [open] still no reason']));
  assert.match(advance(c, 'p1', {check: true}).output, /is stale/);
  const h3 = advance(c, 'p1').handId;
  assert.equal(handJson(wt, h2).state, 'stale');
  assert.ok(h3 && h3 !== h2);

  // Wrapped finding over two lines is read whole
  writeFileSync(join(wt, '.govkit', 'hand', h3, 'result.md'), fillDeliveryResult(packetOf(wt, h3), [
    '- [open] result: search.txt:1 wrapped across',
    '  two lines · instead: keep it together',
  ]));
  assert.equal(handWait(c, {id: h3, timeout: 1}).state, 'returned');
  assert.equal(advance(c, 'p1').transition, 'delivery-review: findings');

  // Check packet does NOT hold card lines; note-only result is filed as passed
  settle(ctx(wt), {name: 'p1', refs: [`${lastEntry(wt)}.1`], status: 'corrected', touches: 'delivery', why: 'fixed · elsewhere: checked all'});
  git(wt, 'commit', '-q', '-am', 'settled');
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  const ended = {send: {out: {}}, inspect: {out: {Status: 'idle'}}, archive: {out: {}}, stop: {out: {}}}; set(ended);
  const h4 = hand(handCtx(wt, {launcher: l, reopen: {clock: () => 0, pause: () => set({...ended, inspect: {out: {Status: 'running'}}})}}), {name: 'p1', unit: 'delivery-review'}).id;
  set(ended);
  const pkt4 = packetOf(wt, h4);
  for (const line of checks) assert.ok(!pkt4.includes(line), `check packet omits card line: ${line}`);
  writeFileSync(join(wt, '.govkit', 'hand', h4, 'result.md'), fillDeliveryResult(pkt4, ['- [note] minor observation']));
  assert.equal(handWait(c, {id: h4, timeout: 1}).state, 'returned');
  assert.equal(advance(c, 'p1').transition, 'delivery-review: passed');
}));
