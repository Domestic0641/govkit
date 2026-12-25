import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {advance, start} from '../../govkit/bin/lib/milestones.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {checkReviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {SEP} from '../../govkit/bin/lib/records-core.mjs';
import {inRepo, ctx, seed, approveIntent, git, INTENT, intentDir, intentLedger, PLAN as FIXTURE_PLAN} from './fixtures.mjs';
import {openAndPlan, passPlanReview} from './flow.mjs';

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
