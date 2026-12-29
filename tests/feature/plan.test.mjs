import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdirSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {advance, start, next} from '../../govkit/bin/lib/milestones.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {checkReviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {SEP} from '../../govkit/bin/lib/records-core.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {planCheckProblem} from '../../govkit/bin/lib/gate-snapshot.mjs';
import {newEntry} from '../../govkit/bin/lib/records.mjs';
import {inspectFramework} from '../../govkit/bin/lib/framework.mjs';
import {readsChanged} from '../../govkit/bin/lib/git-store.mjs';
import {inRepo, ctx, seed, approveIntent, git, INTENT, intentDir, intentLedger, PLAN as FIXTURE_PLAN, deltas, fill, read, kitRoot, refused, route} from './fixtures.mjs';
import {openAndPlan, passPlanReview, commitDraft, draftsIn, buildOpenAndPlan, execute, passDeliveryReview, accept} from './flow.mjs';
import {fake, standInWatcher, writeResult, packetOf, cleanup} from './hand-shared.mjs';

test.after(cleanup);

test('advance --check reports an Intent Depends on item that has no reason', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), dir = intentDir(repo, 'first');
  start(c, {action: 'planning', name: 'first'});
  writeFileSync(join(dir, 'change.md'), INTENT().replace('- none\n\n', '- item-b\n\n'));
  assert.throws(() => advance(c, 'first', {check: true}), e => /Depends on item-b: give a reason/.test(e.message));
}));

const DESIGN_REFUSAL = /Openness is middle or high, so the Intent needs `## Design`: how it works, the options and what could go wrong\. Agree it with the owner before the plan's detail\./;

test('an open change whose Openness was raised from low needs `## Design`, also with --intent-only; a queued item with a binding yes does not', () => inRepo(repo => {
  seed(repo);
  // Queued with middle Openness and no design: the owner's yes still binds, so it is not asked for one.
  const queued = INTENT().replace('Openness: low', 'Openness: middle');
  commitRecords({repo, files: [{path: 'plans/alpha/change.md', content: queued}, {path: 'plans/alpha/ledger.md', content: intentLedger('alpha', queued)}], message: 'queued'});
  start(ctx(repo), {action: 'planning', name: 'alpha'});
  assert.doesNotMatch(advance(ctx(repo), 'alpha', {check: true}).output, DESIGN_REFUSAL);
  const plan = FIXTURE_PLAN('Original intent.').replace('Openness: middle', 'Openness: low').replace(/## Design\n[^\n]*\n\n/, '');
  const wt = openAndPlan(repo, {plan});
  const lpath = join(wt, 'plans', 'p1', 'ledger.md'), ledger = readFileSync(lpath, 'utf8');
  writeFileSync(lpath, `${ledger.slice(0, ledger.search(/^entry: /m)).replace(/-+\s*$/, '').trimEnd()}\n`);
  const cpath = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(cpath, plan.replace('Openness: low', 'Openness: middle'));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'raise Openness');
  for (const intentOnly of [false, true]) assert.throws(() => advance(ctx(wt), 'p1', {check: true, intentOnly}), e => DESIGN_REFUSAL.test(e.message));
}));

// Depth focused rests on research: `evidence` is the Evidence line.
const focused = (text, evidence) => text.replace('Depth: light', 'Depth: focused').replace(/^Evidence: .*$/m, `Evidence: ${evidence}`);
const UNCITED = /Evidence at Depth focused must cite at least one research entry/, MISSING = /Evidence cites #99, not on `records`/;
const research = (repo, ...numbers) => commitRecords({repo, files: numbers.map(n => ({path: `research/${n}-entry-${n}.md`, content: `# Research${SEP}entry: ${n}\nkind: report\nrecord: research\nsummary: finding ${n}\n\n`})), message: 'research'});
const commitAll = (wt, message) => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', message); };

test('a new Intent and a later item of its sequence are refused for a missing entry and pass with a real one', () => inRepo(repo => {
  seed(repo);
  research(repo, 1);
  const c = ctx(repo), dir = intentDir(repo, 'first');
  start(c, {action: 'planning', name: 'first'});
  const check = () => advance(c, 'first', {check: true}).output;
  writeFileSync(join(dir, 'change.md'), focused(INTENT(), 'read #99'));
  assert.throws(check, MISSING);
  writeFileSync(join(dir, 'change.md'), focused(INTENT(), 'read #1'));
  assert.match(check(), /Ask the owner, then:/);
  writeFileSync(join(dir, 'change.later.md'), focused(INTENT(), 'read the queue'));
  assert.throws(check, e => /change\.later\.md: Strategy check: Evidence at Depth focused must cite/.test(e.message));
  writeFileSync(join(dir, 'change.later.md'), focused(INTENT(), 'read #1'));
  assert.match(check(), /Queued after it/);
}));

test('a revised Intent on an open change with a written plan is held to its citations, with and without --intent-only', () => inRepo(repo => {
  seed(repo);
  research(repo, 1);
  const plan = FIXTURE_PLAN('Original intent.').replace('Where: here', 'Where: a worker'), wt = openAndPlan(repo, {plan}), cpath = join(wt, 'plans', 'p1', 'change.md');
  for (const [evidence, refusal] of [['read #99', MISSING], ['read #1', null]]) {
    writeFileSync(cpath, focused(plan, evidence));
    commitAll(wt, evidence);
    for (const intentOnly of [false, true]) {
      const check = () => advance(ctx(wt), 'p1', {check: true, intentOnly});
      if (refusal) assert.throws(check, refusal); else assert.doesNotThrow(check);
    }
  }
}));

test('a queued item without a citation opens with a note, and is refused once its Intent is edited', () => inRepo(repo => {
  seed(repo);
  const queued = focused(INTENT(), 'read the queue');
  commitRecords({repo, files: [{path: 'plans/alpha/change.md', content: queued}, {path: 'plans/alpha/ledger.md', content: intentLedger('alpha', queued)}], message: 'queued'});
  start(ctx(repo), {action: 'planning', name: 'alpha'});
  const note = /^note: Strategy check: Evidence at Depth focused must cite.*It opens on the approval it already has/m;
  assert.match(advance(ctx(repo), 'alpha', {check: true}).output, note);
  const opened = advance(ctx(repo), 'alpha', {});
  assert.match(opened.output, note);
  writeFileSync(join(opened.worktree, 'plans', 'alpha', 'change.md'), queued.replace('- It works.', '- It works well.'));
  commitAll(opened.worktree, 'edit the Intent');
  assert.throws(() => advance(ctx(opened.worktree), 'alpha', {check: true}), UNCITED);
}));

test('start planning lists what the change cites, once each and in order, with the note; without either there is no heading', () => inRepo(repo => {
  seed(repo);
  research(repo, 2, 10);
  commitRecords({repo, files: [{path: 'research/3-entry-3.md', content: '# Research\n'}], message: 'an entry that cannot be read'});
  const c = ctx(repo), file = join(intentDir(repo, 'first'), 'change.md');
  const started = () => start(c, {action: 'planning', name: 'first'}).output;
  started();
  writeFileSync(file, INTENT());
  assert.doesNotMatch(started(), /## Research this change cites/);
  writeFileSync(file, `${focused(INTENT(), 'read #10, #2 and #99')}\n# Plan\n\n## Research relied on\n\n- #2: again\n- #3: another\n`);
  const out = started();
  assert.ok(out.includes(['## Research this change cites', '- #2 · finding 2 · govkit research show 2', '- #3 · the entry cannot be read · govkit research show 3',
    '- #10 · finding 10 · govkit research show 10', '- #99 · no such entry on records', 'note: Strategy check: Evidence cites #99'].join('\n')), out);
  assert.ok(out.indexOf('## Research this change cites') < out.indexOf('## Current change.md'));
}));

test('a task changed after the plan yes asks the owner again, and their new yes lets workers start', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  const wt = openAndPlan(repo, {plan: FIXTURE_PLAN('Original intent.').replace('Where: here', 'Where: a worker')});
  const lpath = join(wt, 'plans', 'p1', 'ledger.md'), ledger = readFileSync(lpath, 'utf8');
  writeFileSync(lpath, `${ledger.slice(0, ledger.search(/^entry: /m)).replace(/-+\s*$/, '').trimEnd()}\n`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'withdraw the plan yes for the test');
  passPlanReview(wt, 'p1');
  advance(ctx(wt), 'p1', {owner: 'yes, as shown'});
  const cpath = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(cpath, readFileSync(cpath, 'utf8').replace('Proof: `test -f search.txt` shows the file', 'Proof: `test -s search.txt` shows the file'));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'correct task 1 proof');
  const t = targetOf('p1');
  assert.throws(() => checkReviewedPlan(wt, t, ''), /plan-moved/);
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /Ask the owner, then:/);
  assert.match(advance(ctx(wt), 'p1', {owner: 'yes, the corrected task'}).output, /Plan approved for plan p1/);
  checkReviewedPlan(wt, t, '');
}));

test('the Milestone 2 plan ask shows planWarnings as notes, and only when there are some', () => {
  // The plan is written and not yet approved: openChange records a plan yes, so that entry is withdrawn here (the phase-one ratings stay).
  const askOf = (plan, research = null) => inRepo(repo => {
    seed(repo);
    if (research) commitRecords({repo, files: [{path: 'research/1-entry-1.md', content: research}], message: 'research'});
    approveIntent(repo, {name: 'p0', items: {alpha: {}}});
    const wt = openAndPlan(repo, {plan});
    const lpath = join(wt, 'plans', 'p1', 'ledger.md'), ledger = readFileSync(lpath, 'utf8');
    writeFileSync(lpath, `${ledger.slice(0, ledger.search(/^entry: /m)).replace(/-+\s*$/, '').trimEnd()}\n`);
    git(wt, 'add', '-A');
    git(wt, 'commit', '-q', '-m', 'withdraw the plan yes for the test');
    // A capability change makes plan review due; it is passed so the plan ask is what is shown.
    passPlanReview(wt, 'p1');
    return advance(ctx(wt), 'p1', {check: true}).output;
  });
  // `Where: here` needs a warm anchor under the gates, so the cases name a worker instead.
  const base = FIXTURE_PLAN('Original intent.').replace('Where: here', 'Where: a worker').replace('- A sample.', '- A sample.\n- Code size: about 10 lines.');
  const noted = askOf(base.replace('Proof: `test -f search.txt` shows the file', 'Proof: `rg -n DELIVERED search.txt` finds nothing'));
  assert.match(noted, /Ask the owner, then:/);
  assert.match(noted, /note: task 1: Proof runs `rg -n DELIVERED search\.txt` and expects no match; add "exits 1"/);
  const plain = askOf(base);
  assert.match(plain, /Ask the owner, then:/);
  assert.doesNotMatch(plain, /note: /);
  assert.match(askOf(base.replace('\n- Code size: about 10 lines.', '')), /note: Executive summary: no "- Code size:" bullet/);
  // A cited research report on the records branch is an entry of the research ledger at Milestone 2 too.
  const cited = askOf(base.replace('- none needed, because nothing is unknown.', '- #1: what the report found.'), `# Research${SEP}entry: 1\nkind: report\nrecord: research\nsummary: entry 1\n\n`);
  assert.match(cited, /Ask the owner, then:/);
});

// A plan rated middle that touches nothing protected, approved with no review, its work built by then: in `reviewed` also delivery-reviewed, as the kit allowed before.
function takeOver(repo, reviewed) {
  seed(repo);
  const wt = openAndPlan(repo, {plan: FIXTURE_PLAN('Original intent.').replace(deltas(), deltas({noChange: true})).replace('Where: here', 'Where: a worker')});
  const c = {...ctx(wt), launcher: fake().l, pollMs: 5, startWatcher: standInWatcher()};
  const draft = (kind, extra) => {
    const file = join(draftsIn(wt), `plan-ledger.${kind}.md`);
    mkdirSync(draftsIn(wt), {recursive: true});
    writeFileSync(file, newEntry(kitRoot, 'plan-ledger', kind, {plan: 'p1', action: kind === 'evidence' ? 'execute' : kind, route: 'pending', date: '2026-12-20', session: 's1', base: git(wt, 'rev-parse', '--short', 'HEAD').trim()}));
    fill(file, {extra});
    writeFileSync(file, read(file).replace('## Actions that needed a yes\nFilled in.', '## Actions that needed a yes\nnone').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno').replace('## Proof observed\nFilled in.', '## Proof observed\n- V1: ran it → passed'));
    return file;
  };
  const evidence = () => draft('evidence', {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker: 'w1 · test'});
  writeFileSync(join(wt, 'search.txt'), 'DELIVERED-FILE\n');
  if (reviewed) {
    commitDraft(wt, 'p1', evidence(), 'execute', 'delivered', 'delivery-review');
    commitDraft(wt, 'p1', draft('delivery-review', {summary: 'OLD-REVIEW'}), 'delivery-review', 'passed', 'completion');
  }
  assert.equal(next(c, {name: 'p1'}).milestone, 'plan');
  const handed = unit => {
    start(c, {action: unit, name: 'p1'});
    const out = hand(c, {name: 'p1', unit}), id = /(plan-review|delivery-review)-\d+[\w-]*/.exec(out.handId ?? out.id ?? out.output)[0];
    writeResult(wt, id, {summary: `${unit} done`, reviewer: 'independent · test', level: 'review'});
    const result = join(wt, '.govkit', 'hand', id, 'result.md');
    writeFileSync(result, read(result).replace('## Findings\nFilled in.', '## Findings\nnone'));
    return id;
  };
  handed('plan-review');
  advance(c, 'p1');
  assert.doesNotMatch(advance(c, 'p1', {check: true}).output, /Plan approved needs|Ask the owner/);
  if (!reviewed) evidence();
  advance(c, 'p1');
  advance(c, 'p1');
  const packet = packetOf(wt, handed('delivery-review'));
  assert.match(packet, /### Range\n\n[0-9a-f]+\.\.[0-9a-f]+/);
  assert.match(packet, /### Diff stat\n\n(`{3,})[^\n]*\n(?:(?!\1)[\s\S])*search\.txt/);
  assert.match(packet, /EVIDENCE-MARK/);
  assert.doesNotMatch(packet, /This is a re-review|Earlier review, by commit|no changes\n/);
  advance(c, 'p1');
  assert.match(advance(c, 'p1', {check: true}).output, /search\.txt/);
}

for (const reviewed of [false, true]) test(`V3: a plan approved with no review is taken over ${reviewed ? 'after its delivery review' : 'with its work uncommitted'}, and all of it is reviewed`, () => inRepo(repo => takeOver(repo, reviewed)));

const setPlanCheck = (repo, list) => {
  writeFileSync(join(repo, 'govkit.yaml'), `check:\n  command: ["node", "-e", "0"]\n  plan: ${JSON.stringify(list)}\n`);
  commitAll(repo, 'set check.plan');
};
const openUnapproved = (repo, plan = FIXTURE_PLAN('Original intent.').replace('Where: here', 'Where: a worker')) => {
  const wt = openAndPlan(repo, {plan}), lpath = join(wt, 'plans', 'p1', 'ledger.md'), ledger = readFileSync(lpath, 'utf8');
  writeFileSync(lpath, `${ledger.slice(0, ledger.search(/^entry: /m)).replace(/-+\s*$/, '').trimEnd()}\n`);
  commitAll(wt, 'withdraw plan yes for test');
  return wt;
};

test('V9: advance --check shows the missingProofFiles note and still proceeds', () => inRepo(repo => {
  seed(repo);
  const plan = FIXTURE_PLAN('Original intent.').replace('Where: here', 'Where: a worker').replace('Proof: `test -f search.txt` shows the file', 'Proof: `node --test tests/absent.test.mjs` passes');
  const wt = openUnapproved(repo, plan);
  passPlanReview(wt, 'p1');
  const out = advance(ctx(wt), 'p1', {check: true}).output;
  assert.match(out, /Ask the owner, then:/);
  assert.match(out, /note: task 1: Proof names `tests\/absent\.test\.mjs`, which does not exist and which no task marks `new:`/);
}));

test('V3: check.plan stops advance, advance --check, and direct plan-review hand, passes change.md, and reports errors and signals', () => inRepo(repo => {
  seed(repo);
  // Failing check prints the last argument and long output (>4000 chars).
  setPlanCheck(repo, ['node', '-e', 'const fs=require("fs");const f=process.argv.at(-1);console.log("HEAD"+"x".repeat(4100)+"ARG:"+f+":TAIL");process.exit(2)']);
  const wt = openUnapproved(repo), c = ctx(wt);
  // Removing check.plan on the change's branch loosens nothing.
  writeFileSync(join(wt, 'govkit.yaml'), 'publication: manual\n');
  commitAll(wt, 'remove check.plan on branch');
  const checkErr = e => {
    const out = e.message.split('failed with exit 2:\n')[1]?.replace(/\. Nothing was written\.$/, '');
    assert.ok(out, e.message);
    assert.equal(out.length, 4000);
    assert.match(out, /ARG:plans\/p1\/change\.md:TAIL$/);
    assert.doesNotMatch(out, /HEAD/);
    return true;
  };
  assert.throws(() => advance(c, 'p1'), checkErr);
  assert.throws(() => advance(c, 'p1', {check: true}), checkErr);
  start(c, {action: 'plan-review', name: 'p1'});
  assert.throws(() => hand(c, {name: 'p1', unit: 'plan-review'}), e => /^plan-invalid \(/.test(e.message) && /failed with exit 2:/.test(e.message));
  // Does not run when the kit's own checks fail (f.bad non-empty).
  const cpath = join(wt, 'plans', 'p1', 'change.md'), goodPlan = readFileSync(cpath, 'utf8');
  writeFileSync(cpath, goodPlan.replace(/^Risk:.*$/m, 'Risk: bogus: invalid'));
  commitAll(wt, 'break plan rating');
  assert.throws(() => advance(c, 'p1', {check: true}), e => !/failed with exit 2:/.test(e.message));
  // Does not run on inline Intent edit when f.intentBad fails while f.bad is empty.
  writeFileSync(cpath, goodPlan.replace('## Strategy check', '## Depends on\n- item-b\n\n## Strategy check'));
  commitAll(wt, 'break intent depends on');
  assert.throws(() => advance(c, 'p1', {check: true, intentOnly: true}), e => /Depends on item-b: give a reason/.test(e.message) && !/failed with exit 2:/.test(e.message));
  writeFileSync(cpath, goodPlan);
  commitAll(wt, 'restore plan');
  // A plan already reviewed is still stopped at step === 'plan' before Plan approval.
  passPlanReview(wt, 'p1');
  assert.throws(() => advance(c, 'p1', {check: true}), checkErr);

  // Program not found reports could not start.
  setPlanCheck(repo, ['govkit-no-such-program-xyz']);
  assert.throws(() => advance(c, 'p1', {check: true}), /the project's plan check \(govkit-no-such-program-xyz\) could not start:/);

  // Signal termination reports failed with <signal>:.
  setPlanCheck(repo, ['node', '-e', 'process.kill(process.pid,"SIGKILL")']);
  assert.throws(() => advance(c, 'p1', {check: true}), /failed with SIGKILL:/);

  // Timeout wording helper covers timedOut branch directly.
  assert.match(planCheckProblem('slow cmd', {timedOut: true, code: null, signal: 'SIGKILL', text: 'partial out'}), /took over 60 seconds and was stopped:\npartial out/);

  // Passing check lets the plan proceed.
  setPlanCheck(repo, ['node', '-e', 'const fs=require("fs");if(!fs.existsSync(process.argv.at(-1)))process.exit(1)']);
  assert.match(advance(c, 'p1', {check: true}).output, /Ask the owner, then:/);
}));

test('in the kit\'s own repository an all-low plan waits for the owner when it sets or changes its govkit/bin/ allowance', () => inRepo(repo => {
  mkdirSync(join(repo, 'govkit'), {recursive: true});
  writeFileSync(join(repo, 'govkit/install-manifest.txt'), 'govkit/bin/a.mjs\n');
  seed(repo);
  approveIntent(repo, {name: 'p1', items: {p1: {noChange: true}}});
  const wt = advance(ctx(repo), 'p1').worktree, c = ctx(wt), planFile = join(wt, 'plans', 'p1', 'change.md');
  const plan = FIXTURE_PLAN().slice(FIXTURE_PLAN().indexOf('# Plan')).replace(/^Where: here.*$/m, 'Where: here: one small edit').replace('Realizes: Notes can be searched', 'Realizes: maintenance');
  const sized = n => plan.replace('## Executive summary\n', `## Executive summary\n- Code size: govkit/bin/ +${n} lines: a small fix\n`), intent = read(planFile), write = text => writeFileSync(planFile, `${intent}\n${text}`);
  write(sized(20));
  refused('owner-action', () => advance(c, 'p1'), 'owner-action');
  assert.equal(advance(c, 'p1', {owner: 'yes, 20 lines'}).transition, 'plan approved');
  write(sized(300));
  refused('owner-action', () => advance(c, 'p1'), 'owner-action');
}));

test('level refuses uncommitted edits to approved sections, lets reach approval stand, asks again on risk, and records owner words on the same rating with unfinished plan text', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo, {name: 'p1', items: {p1: {}}});
  const wt = advance(ctx(repo), 'p1').worktree, c = ctx(wt), planFile = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(planFile, INTENT().replace(/^Risk: low/m, 'Risk: middle').replace(/^Reach: low/m, 'Reach: middle'));
  commitAll(wt, 'first ratings');
  writeFileSync(planFile, `${read(planFile)}\n${FIXTURE_PLAN().slice(FIXTURE_PLAN().indexOf('# Plan')).replace('Where: here', 'Where: a worker')}`);

  const kept = level(c, {name: 'p1', words: ['reach', 'middle', 'risk', 'middle'], owner: 'keep both at middle'});
  assert.match(kept.output, /reach middle → middle, risk middle → middle/);
  assert.match(kept.output, /unfinished text/);
  assert.doesNotMatch(kept.output, /approv/);
  assert.match(level(c, {name: 'p1', words: ['reach', 'middle'], owner: 'keep both at middle'}).output, /already middle/);

  passPlanReview(wt, 'p1');
  advance(c, 'p1', {owner: 'yes, the plan'});

  const approved = read(planFile);
  writeFileSync(planFile, approved.replace('plain grep', 'plain awk'));
  refused('plan-changed', () => level(c, {name: 'p1', words: ['reach', 'high'], why: 'core file'}), 'stop');
  writeFileSync(planFile, approved);

  assert.match(level(c, {name: 'p1', words: ['reach', 'high'], why: 'a core file changed'}).output, /The plan's approval stands\./);
  assert.match(level(c, {name: 'p1', words: ['risk', 'high'], why: 'the store changed'}).output, /The owner is asked to approve the plan again\./);
}));

test('a reach raised in a revised Intent is noted at acceptance and kept in one line; a comparison that fails gives no note', () => inRepo(repo => {
  seed(repo);
  const wt = buildOpenAndPlan(repo, {plan: FIXTURE_PLAN().replace(/^Where: here.*$/m, 'Where: a worker')});
  const planFile = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(planFile, read(planFile).replace(/^Reach: low.*$/m, 'Reach: high: a core file'));
  commitAll(wt, 'revised Intent');
  readsChanged();
  passPlanReview(wt, 'p1');
  assert.equal(advance(ctx(wt), 'p1', {owner: 'yes, the plan'}).transition, 'plan approved');
  execute(wt, 'p1');
  passDeliveryReview(wt, 'p1');

  const preview = () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
  assert.match(preview(), /Reach was raised from low to high after the plan was first committed \(.*a core file.*\), as read from the plan's commits\./);

  // A real fault: the tree of the revising commit is gone, so Git cannot walk the plan's history.
  const revised = git(wt, 'log', '--format=%H', '--grep=^revised Intent$').trim();
  const tree = git(wt, 'rev-parse', `${revised}^{tree}`).trim(), object = join(repo, '.git', 'objects', tree.slice(0, 2), tree.slice(2)), kept = readFileSync(object);
  rmSync(object);
  readsChanged();
  assert.doesNotMatch(preview(), /was raised from/);
  writeFileSync(object, kept);
  readsChanged();

  accept(wt);
  const completion = git(repo, 'show', 'main:plans/p1/ledger.md').split(/^entry: /m).at(-1);
  assert.deepEqual(completion.match(/^- Rating raised: .*$/gm), ['- Rating raised: reach low → high · a core file']);
}));

test('framework gates refuses malformed default govkit.yaml', () => inRepo(repo => {
  writeFileSync(join(repo, 'govkit.yaml'), 'nonsense: 1\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'malformed settings');
  readsChanged();
  assert.throws(() => inspectFramework(kitRoot, {repo, slice: 'gates'}), e => e.name === 'ConfigError');
}));
