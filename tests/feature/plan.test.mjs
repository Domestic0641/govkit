import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdirSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {advance, start, next} from '../../govkit/bin/lib/milestones.mjs';
import {acceptanceReady} from '../../govkit/bin/lib/complete.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {checkReviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {SEP} from '../../govkit/bin/lib/records-core.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {planCheckProblem} from '../../govkit/bin/lib/gate-snapshot.mjs';
import {newEntry} from '../../govkit/bin/lib/records.mjs';
import {inspectFramework} from '../../govkit/bin/lib/framework.mjs';
import {readsChanged} from '../../govkit/bin/lib/git-store.mjs';
import {inRepo, ctx, seed, approveIntent, git, INTENT, intentDir, intentLedger, PLAN as FIXTURE_PLAN, deltas, fill, read, kitRoot, refused, route} from './fixtures.mjs';
import {openAndPlan, passPlanReview, commitDraft, draftsIn, buildOpenAndPlan, execute, passDeliveryReview, accept} from './flow.mjs';
import {fake, standInWatcher, writeResult, packetOf, cleanup} from './hand-shared.mjs';

test.after(cleanup);

const DESIGN_REFUSAL = /Openness is middle or high, so the Intent needs `## Design`: how it works, the options and what could go wrong\. Agree it with the owner before the plan's detail\./;

// Depth focused rests on research: `evidence` is the Evidence line.
const focused = (text, evidence) => text.replace('Depth: light', 'Depth: focused').replace(/^Evidence: .*$/m, `Evidence: ${evidence}`);
const MISSING = /Evidence cites #99, not on `records`/;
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

test('a queued item without a citation opens with a note', () => inRepo(repo => {
  seed(repo);
  const queued = focused(INTENT(), 'read the queue');
  commitRecords({repo, files: [{path: 'plans/alpha/change.md', content: queued}, {path: 'plans/alpha/ledger.md', content: intentLedger('alpha', queued)}], message: 'queued'});
  start(ctx(repo), {action: 'planning', name: 'alpha'});
  const note = /^note: Strategy check: Evidence at Depth focused must cite.*It opens on the approval it already has/m;
  assert.match(advance(ctx(repo), 'alpha', {check: true}).output, note);
  const opened = advance(ctx(repo), 'alpha', {});
  assert.match(opened.output, note);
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
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /No owner stop:/);
  assert.match(advance(ctx(wt), 'p1').output, /Plan approved for plan p1/);
  checkReviewedPlan(wt, t, '');
}));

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

test('planning joins: advance enforces Design, Removals, first-task removals, pre-rule Tests, missingProofFiles note, and kit govkit/bin/ allowance on one open change', () => inRepo(repo => {
  mkdirSync(join(repo, 'govkit'), {recursive: true});
  writeFileSync(join(repo, 'govkit/install-manifest.txt'), 'govkit/bin/a.mjs\n');
  seed(repo);
  const base = FIXTURE_PLAN('Original intent.').replace(deltas(), deltas({noChange: true})).replace('Openness: middle:', 'Openness: low:').replace(/## Design\n[^\n]*\n\n/, '').replace('Where: here', 'Where: a worker');
  const wt = openUnapproved(repo, base), c = ctx(wt), cpath = join(wt, 'plans', 'p1', 'change.md'), lpath = join(wt, 'plans', 'p1', 'ledger.md');
  const approveAt = text => { const h = hashSections(text); writeFileSync(lpath, `# Plan ledger: p1${SEP}entry: 1\nkind: approval\napproved: intent\nauthority: yes\n\n## Approved\nintent: ${h.intent}\nratings: ${h.ratings}\n`); };
  const writeIntent = text => { writeFileSync(cpath, text); commitAll(wt, 'update change.md'); };
  approveAt(base);

  // (b1) Late ## Removals (after ## Target shape) is refused on intent check.
  const removals = '## Removals\n- Searched: `rg dead` · src/ · 1 found, 1 unused\n- By name: checked config and scripts, none\n- Unused: `dead.mjs` · old helper · 0 imports · remove\n\n';
  const shape = '## Target shape\n- `a.mjs` · I/O · logic\n\n';
  const tests = '## Tests\n- `tests/a.test.mjs` · leave: fixture · covers a\n- Time: `everyday` · 1 s → 1 s · idle\n\n';
  const lengths = '## Expected lengths\n- `a.mjs` · 10 → 10\n\n';
  const simplifyLate = base.replace('Kind: fix', 'Kind: simplify').replace('## Capability deltas', `${shape}${removals}${tests}## Capability deltas`).replace('## Tasks\n', `${lengths}## Tasks\n`);
  writeIntent(simplifyLate);
  assert.throws(() => advance(c, 'p1', {check: true, intentOnly: true}), /put `## Removals` before `## Target shape`/);

  // (b2) First task omitting a piece marked `remove` is refused at plan check.
  const simplifyOrdered = base.replace('Kind: fix', 'Kind: simplify').replace('## Capability deltas', `${removals}${shape}${tests}## Capability deltas`);
  writeIntent(simplifyOrdered);
  assert.throws(() => advance(c, 'p1', {check: true}), /Removals: `dead\.mjs` is marked remove, so add it to the Write of the first task/);

  // (c) Pre-rule cleanup (intent approved without ## Tests, so intentChanged is false) is refused for missing ## Tests.
  const preRule = base.replace('Kind: fix', 'Kind: simplify').replace('## Capability deltas', `${removals}${shape}## Capability deltas`).replace('## Tasks\n', `${lengths}## Tasks\n`).replace('`README.md` `new: search.txt`', '`README.md` `new: search.txt` `dead.mjs`');
  approveAt(preRule);
  writeIntent(preRule);
  assert.throws(() => advance(c, 'p1', {check: true}), /Kind is simplify, so the Intent needs `## Tests`/);

  // (d) & (e) Approve revised Intent with --intent-only, then check missingProofFiles note and plain advance refused for new govkit/bin/ allowance.
  const withAllowanceAndMissing = preRule
    .replace('## Capability deltas', `${tests}## Capability deltas`)
    .replace('## Executive summary\n', '## Executive summary\n- Code size: govkit/bin/ +20 lines: a small fix\n')
    .replace('Proof: `test -f search.txt` shows the file', 'Proof: `node --test tests/absent.test.mjs` passes');
  writeIntent(withAllowanceAndMissing);
  assert.equal(advance(c, 'p1', {owner: 'yes to revised intent', intentOnly: true}).transition, 'intent approved');
  const checkOut = advance(c, 'p1', {check: true}).output;
  assert.match(checkOut, /Ask the owner, then:/);
  assert.match(checkOut, /note: task 1: Proof names `tests\/absent\.test\.mjs`, which does not exist and which no task marks `new:`/);
  refused('owner-action', () => advance(c, 'p1'), 'owner-action');

  // (a) Raising Openness to middle with nothing else edited in Intent requires ## Design.
  writeIntent(withAllowanceAndMissing.replace('Openness: low:', 'Openness: middle:'));
  for (const intentOnly of [false, true]) assert.throws(() => advance(c, 'p1', {check: true, intentOnly}), e => DESIGN_REFUSAL.test(e.message));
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
  assert.match(advance(c, 'p1', {check: true}).output, /No owner stop:/);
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
  assert.match(level(c, {name: 'p1', words: ['risk', 'high'], why: 'the store changed'}).output, /The plan approval no longer binds; advance stops for the owner only when a stop reason holds\./);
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
test('V1: Intent bin limit controls plan stop, and acceptance shows Rules to notice after auto-approval in both orders', () => inRepo(repo => {
  seed(repo); mkdirSync(join(repo, 'govkit'), {recursive: true}); writeFileSync(join(repo, 'govkit', 'install-manifest.txt'), '');
  git(repo, 'add', 'govkit/install-manifest.txt'); git(repo, 'commit', '-q', '-m', 'kit source');
  const rule = '## Where each rule sits\n- `AGENTS.md`: new rule · always-on · runs before any command';
  const base = (n, withRule = false) => FIXTURE_PLAN('Original intent.').replace('Where: here', 'Where: a worker').replace('## Strategy check', '## What changes\n- govkit/bin/ grows by at most 40 lines.\n\n## Strategy check').replace('## Executive summary\n\n- A sample.', `## Executive summary\n\n- Code size: govkit/bin/ +${n} lines: fix`).replace('## Tasks', withRule ? `${rule}\n\n## Tasks` : '## Tasks');
  const wt = openAndPlan(repo, {plan: base(30, false)}), cpath = join(wt, 'plans', 'p1', 'change.md'), lpath = join(wt, 'plans', 'p1', 'ledger.md');
  writeFileSync(lpath, intentLedger('p1', base(30, false), 'yes intent', git(wt, 'rev-parse', '--short', 'HEAD').trim())); commitAll(wt, 'intent yes');
  const askRules = () => acceptanceReady(ctx(wt), {t: targetOf('p1'), preview: true}).ask;
  passPlanReview(wt, 'p1');
  // Order A: plan-review -> auto-approved (inside intent) with rule
  writeFileSync(cpath, base(50, true)); commitAll(wt, 'over limit');
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /govkit\/bin\/ line allowance/);
  writeFileSync(cpath, base(30, true)); commitAll(wt, 'under limit');
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /No owner stop:/);
  assert.equal(advance(ctx(wt), 'p1').transition, 'plan approved');
  assert.match(askRules(), /### Rules to notice/);
  // Order B: real-owner approval after plan-review, then edit adding always-on rule -> auto-approved
  writeFileSync(cpath, base(30, false)); commitAll(wt, 'no rule'); passPlanReview(wt, 'p1');
  advance(ctx(wt), 'p1', {owner: 'yes'}); assert.doesNotMatch(askRules(), /### Rules to notice/);
  writeFileSync(cpath, base(30, true)); commitAll(wt, 'add rule');
  assert.equal(advance(ctx(wt), 'p1').transition, 'plan approved');
  assert.match(askRules(), /### Rules to notice/);
}));
