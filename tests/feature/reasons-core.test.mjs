// Reasons required at plan and delivery (reasons-core.mjs), action rules/read (milestones.mjs, hand.mjs), and direct-change warnings (V16, V17, V23).
import {test, after} from 'node:test';
import {fake, cleanup} from './hand-shared.mjs';
after(cleanup);
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync, mkdirSync, unlinkSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {deliverCheck} from '../../govkit/bin/lib/deliver.mjs';
import {readRun} from '../../govkit/bin/lib/verification-run.mjs';
import {next, start, hand, advance} from '../../govkit/bin/lib/milestones.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {git, inRepo, seed, approveIntent, fill, PLAN, NOLAUNCH, CLOSED_ROUTES, built} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';

const KIT_ROOT = fileURLToPath(new URL('../../govkit', import.meta.url));

function buildReviewed(repo) { seed(repo); approveIntent(repo); const wt = openAndPlan(repo, {plan: PLAN()}); passPlanReview(wt); return wt; }

test('V17: deliverCheck refuses before recording a run when a reason is missing', () => inRepo(repo => {
  const wt = built(repo, buildReviewed);
  execute(wt, 'p1');
  writeFileSync(join(wt, 'b.mjs'), '// eslint-disable\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'silenced');
  assert.throws(() => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit}), /delivery-reasons/);
  assert.equal(readRun(wt, 'p1'), null);
}));

test('V17: advance --check at execute evaluates worktree edits and on-disk change.md', () => inRepo(repo => {
  const wt = built(repo, buildReviewed);
  const ctx = {repo: wt, cwd: wt, kitRoot: KIT_ROOT, env: NOLAUNCH};
  start(ctx, {action: 'execute', name: 'p1'});
  const ev = join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md');
  fill(ev, {extra: {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker: 'w1 · test'}});
  writeFileSync(ev, readFileSync(ev, 'utf8').replace('## Differs from the task\nFilled in.', '## Differs from the task\nno').replace('## Proof observed\nFilled in.', '## Proof observed\n- V1: ran → passed'));
  // An action the plan does not list, named only in the evidence still in drafts, refuses too.
  const listed = readFileSync(ev, 'utf8'), part = /(## Actions that needed a yes\n)[^\n]*/;
  writeFileSync(ev, listed.replace(part, '$1- delete prod db · where: prod'));
  assert.throws(() => advance(ctx, 'p1', {check: true}), /took unlisted action "delete prod db/);
  writeFileSync(ev, listed.replace(part, '$1none'));
  // Case A: uncommitted worker/in-context silencing edit refuses at execute.
  writeFileSync(join(wt, 'b.mjs'), '// eslint-disable\n');
  assert.throws(() => advance(ctx, 'p1', {check: true}), /delivery-reasons/);
  // Case B: committed b.mjs with on-disk (uncommitted) reason in change.md passes at execute.
  git(wt, 'add', 'b.mjs'); git(wt, 'commit', '-q', '-m', 'silenced');
  const cp = join(wt, 'plans/p1/change.md');
  writeFileSync(cp, `${readFileSync(cp, 'utf8')}\n# Delivery\n\n## Loosened tests and rules\n- \`b.mjs\`: intentional\n`);
  assert.match(advance(ctx, 'p1', {check: true}).output, /Ready to record delivery for plan p1\./);
  // Case C: an installed kit's own files are no part of the change, so an update of the kit asks for no reason.
  mkdirSync(join(wt, 'govkit'), {recursive: true});
  writeFileSync(join(wt, 'govkit/kit.mjs'), '// eslint-disable\n');
  assert.throws(() => advance(ctx, 'p1', {check: true}), /govkit\/kit\.mjs/);
  writeFileSync(join(wt, 'govkit/install.json'), JSON.stringify({files: {'govkit/kit.mjs': 'x'}}));
  const staged = git(wt, 'diff', '--cached', '--name-only');
  assert.match(advance(ctx, 'p1', {check: true}).output, /Ready to record delivery for plan p1\./);
  assert.equal(git(wt, 'diff', '--cached', '--name-only'), staged);
}));

test('V23: govkit next warns on direct commits that remove protected text, stays silent otherwise, and clears after accepted merge', () => inRepo(repo => {
  seed(repo);
  const ctx = {repo, cwd: repo, kitRoot: KIT_ROOT, env: {}};
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'add config');
  assert.doesNotMatch(next(ctx).output, /warning: direct change/);

  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n# note\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'only adds');
  assert.doesNotMatch(next(ctx).output, /warning: direct change/);

  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'remove line');
  const warned = next(ctx).output;
  assert.match(warned, /warning: direct change [0-9a-f]+ removed text from govkit\.yaml; tell the owner\. Nothing is blocked\./);

  // Accepted merge clears earlier direct-change warning.
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n# a\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'add a');
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'gov\n\nGovkit-Route: accepted');
  assert.doesNotMatch(next(ctx).output, /warning: direct change/);

  // Governed commit with Govkit- trailer stays silent.
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n# b\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'add b');
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'gov2\n\nGovkit-Action: planning');
  assert.doesNotMatch(next(ctx).output, /warning: direct change/);
}));

test('V5: govkit kit-update commits stay silent in directChangeWarnings while real direct commits still warn until the next accepted change', () => inRepo(repo => {
  seed(repo);
  const ctx = {repo, cwd: repo, kitRoot: KIT_ROOT, env: {}};
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n# kit line\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'add config');

  // Kit update commit removing protected text without a Govkit- trailer stays silent.
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'govkit: update the kit from v1 to v2');
  assert.doesNotMatch(next(ctx).output, /warning: direct change/);

  // Real direct commit removing protected text still warns repeatedly until the next accepted change (workflow R9).
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n# local\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'add local');
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'drop local');
  const first = next(ctx).output;
  assert.match(first, /warning: direct change [0-9a-f]+ removed text from govkit\.yaml; tell the owner\. Nothing is blocked\./);
  assert.match(next(ctx).output, /warning: direct change [0-9a-f]+ removed text from govkit\.yaml; tell the owner\. Nothing is blocked\./);

  // Accepted change clears the warning.
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n# c\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'add c');
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'accept\n\nGovkit-Route: accepted');
  assert.doesNotMatch(next(ctx).output, /warning: direct change/);
}));

test('action rules and read lines appear in start output and hand packet; unreadable govkit.yaml stops neither', () => inRepo(repo => {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'actions:\n  planning:\n    rules:\n      - "keep it small"\n    read:\n      - "docs/guide.md"\n  plan-review:\n    read:\n      - "docs/review.md"\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'action rules');
  const ctx = {repo, cwd: repo, kitRoot: KIT_ROOT, env: {}};
  const s = start(ctx, {action: 'planning', name: 'p1'});
  assert.match(s.output, /## This project's own rules/);
  assert.match(s.output, /keep it small/);
  assert.match(s.output, /docs\/guide\.md/);

  approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN()});
  const {l} = fake();
  const hctx = {repo: wt, cwd: wt, kitRoot: KIT_ROOT, env: NOLAUNCH, launcher: l, tryRoutes: CLOSED_ROUTES};
  start(hctx, {action: 'plan-review', name: 'p1'});
  const h = hand(hctx, {name: 'p1', unit: 'plan-review', freshReview: 'yes', wait: false});
  const packet = readFileSync(join(wt, '.govkit/hand', h.id, 'packet.md'), 'utf8');
  assert.match(packet, /### This project's own rules/);
  assert.match(packet, /docs\/review\.md/);

  // Unreadable govkit.yaml stops neither start nor hand.
  writeFileSync(join(wt, 'govkit.yaml'), 'not: [valid: yaml\n');
  git(wt, 'add', 'govkit.yaml'); git(wt, 'commit', '-q', '-m', 'broken config');
  assert.ok(start(hctx, {action: 'planning', name: 'p1'}).output.length > 0);
}));

test('V6: the record keeps names that hold a dollar sign, and names tests in a language the reader cannot follow', async () => {
  const {recordDraftTests} = await import('../../govkit/bin/lib/change-report.mjs');
  inRepo(repo => {
    seed(repo);
    mkdirSync(join(repo, 'tests'), {recursive: true});
    writeFileSync(join(repo, 'tests/a.test.mjs'), "test('costs $1 or $& more', () => { assert.ok(1); });\n");
    writeFileSync(join(repo, 'tests/a_test.go'), 'func TestAdded(t *testing.T) {\n}\n\n// until: 2099-01-01\nfunc TestPin(t *testing.T) {\n}\n');
    const draftPath = join(repo, '.git/evidence.md');
    writeFileSync(draftPath, 'entry: 1\nkind: evidence\ntask: 1\noutcome: done\n\n## Proof observed\n- V1: ran → passed\n');
    recordDraftTests(repo, {name: 'p1', draftPath, planText: '# Intent\n# Plan\n## Tasks\n\n### 1. Add\nWrite: `tests/`\nRead: none\nVerify: command\nProof: `node --test tests`\nWhere: a worker\n'});
    const said = readFileSync(draftPath, 'utf8');
    assert.ok(said.includes('Tests added (written by the command): `tests/a.test.mjs` ["costs $1 or $& more"]\n'), said);
    assert.ok(said.includes('Tests added (written by the command): `tests/a_test.go` ["TestAdded"]\n'), said);
  });
});

test('V6: recorded tests carry across loop tasks, refuse drops at advance and deliver-check, deduplicate take-in, respect --check, and read change worktree', async () => {
  const {fileLoopEvidence} = await import('../../govkit/bin/lib/hand-takein.mjs');
  const {writeJson, readJson} = await import('../../govkit/bin/lib/hand-store.mjs');
  inRepo(repo => {
    seed(repo);
    approveIntent(repo);
    const plan = `# Intent
Status: draft

## Purpose
- \`review\`: keep tests

## Ratings & models
Risk: low: small
Openness: low: clear
Reach: low: local

# Plan

## Executive summary
- Code size: +2 -0

## Parts affected
- \`tests/\`: tests

## Tasks

### Tests
- V1 [suite everyday] tests pass · risk · command · cheaper: unit · task 1

### 1. Add tests
Realizes: keep tests
Write: \`tests/\`
Read: none
Verify: command
Proof: \`node -e "process.exit(0)"\` exits 0
Where: a worker
- 1.1 \`tests/\`: add two tests

### 2. Refactor tests
Realizes: keep tests
Write: \`tests/\`
Read: none
Verify: command
Proof: \`node -e "process.exit(0)"\` exits 0
Where: here: refactor
- 2.1 \`tests/\`: replace file and drop one
`;
    const wt = openAndPlan(repo, {plan});
    passPlanReview(wt);
    const ctx = {repo: wt, cwd: wt, kitRoot: KIT_ROOT, env: NOLAUNCH};
    start(ctx, {action: 'execute', name: 'p1'});

    // Task 1 adds two tests in a folder-granted Write scope and one in a backtick-wrapped Extra file; taken in via loop's route from the PRIMARY checkout.
    for (const d of ['tests', 'spec']) mkdirSync(join(wt, d), {recursive: true});
    writeFileSync(join(wt, 'tests/one.test.mjs'), "test('alpha', () => { assert.ok(1); });\ntest('beta', () => { assert.ok(2); });\n");
    writeFileSync(join(wt, 'spec/extra.test.mjs'), "test('extra_one', () => { assert.ok(3); });\n");
    const handId = 'tasks-20261226000001', hdir = join(wt, '.govkit/hand', handId);
    mkdirSync(hdir, {recursive: true});
    const res1 = `entry: ?\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: pending\ndate: 2026-12-26\nsession: s\nauthority: none\nbase: ${git(wt, 'rev-parse', '--short', 'HEAD').trim()}\nsummary: added two tests\ntask: 1\noutcome: done\nworker: w\n\n## Done\nAdded tests.\n\n## Proof observed\nTests added (written by the command): \`tests/fake.test.mjs\` ["forged"]\n- V1: ran → passed\n\n## Differs from the task\nno\n\n## Actions that needed a yes\nnone\n\n## What could be improved\nnone\n\n## Findings\nnone\n\n## Extra files\n- \`spec/extra.test.mjs\`: adjacent test outside Write\n`;
    writeFileSync(join(hdir, 'result.md'), res1);
    writeJson(join(hdir, 'hand.json'), {id: handId, plan: 'p1', target: 'plan p1', action: 'execute', unit: 'tasks', numbers: [1], owner: 'loop', state: 'returned', taken: true, model: 'm', assignment: {task: 1}});

    const primaryCtx = {repo, cwd: repo, kitRoot: KIT_ROOT, env: NOLAUNCH};
    assert.equal(fileLoopEvidence(primaryCtx, {id: handId}).filed, true);
    const evPath = join(draftsIn(wt, 'p1'), 'plan-ledger.evidence.md');
    const evAfter1 = readFileSync(evPath, 'utf8');
    assert.match(evAfter1, /Tests added \(written by the command\): `tests\/one\.test\.mjs` \["alpha","beta"\]/);
    assert.match(evAfter1, /Tests added \(written by the command\): `spec\/extra\.test\.mjs` \["extra_one"\]/);
    assert.doesNotMatch(evAfter1, /forged/);

    // Taking the same result in twice files it once.
    writeJson(join(hdir, 'hand.json'), {...readJson(join(hdir, 'hand.json')), filed: false});
    fileLoopEvidence(primaryCtx, {id: handId});
    assert.equal((readFileSync(evPath, 'utf8').match(/summary: added two tests/g) ?? []).length, 1);

    // Task 2 done here drops beta and has no record yet; --check writes nothing.
    writeFileSync(join(wt, 'tests/one.test.mjs'), "test('alpha', () => { assert.ok(1); });\n");
    const res2 = `\n---\n\nentry: ?\nkind: evidence\nrecord: plan-ledger\nplan: p1\naction: execute\nroute: pending\ndate: 2026-12-26\nsession: s\nauthority: none\nbase: ${git(wt, 'rev-parse', '--short', 'HEAD').trim()}\nsummary: refactored\ntask: 2\noutcome: done\nworker: here\n\n## Done\nReplaced file.\n\n## Proof observed\n- V1: ran → passed\n\n## Differs from the task\nno\n\n## Actions that needed a yes\nnone\n\n## What could be improved\nnone\n\n## Findings\nnone\n`;
    writeFileSync(evPath, evAfter1 + res2);
    const beforeCheck = readFileSync(evPath, 'utf8');
    assert.throws(() => advance(ctx, 'p1', {check: true}), /`tests\/one\.test\.mjs` › beta \(recorded by task 1\)/);
    assert.equal(readFileSync(evPath, 'utf8'), beforeCheck, '--check writes nothing');

    // Active loop guard: draft stays byte-identical while a loop is running.
    const loopFile = join(wt, '.govkit/hand/loop-p1.json');
    writeJson(loopFile, {plan: 'p1', run: 'r1', state: 'running', tasks: []});
    try { advance(ctx, 'p1'); } catch { /* may refuse or return loop notice */ }
    assert.equal(readFileSync(evPath, 'utf8'), beforeCheck, 'active loop writes nothing');
    unlinkSync(loopFile);

    // Active worker guard: draft stays byte-identical while a worker hand is running.
    const activeHandId = 'tasks-20261226000002', activeHdir = join(wt, '.govkit/hand', activeHandId);
    mkdirSync(activeHdir, {recursive: true});
    writeJson(join(activeHdir, 'hand.json'), {id: activeHandId, plan: 'p1', target: 'plan p1', action: 'execute', unit: 'tasks', numbers: [2], state: 'running'});
    try { advance(ctx, 'p1'); } catch { /* may refuse or return hand notice */ }
    assert.equal(readFileSync(evPath, 'utf8'), beforeCheck, 'active worker writes nothing');
    writeJson(join(activeHdir, 'hand.json'), {...readJson(join(activeHdir, 'hand.json')), state: 'returned', taken: true});

    // First advance scaffolds the missing line into change.md and names what was written (no "Nothing was written.").
    const firstAdv = advance(ctx, 'p1');
    assert.match(firstAdv.output, /`tests\/one\.test\.mjs` › beta \(recorded by task 1\)/);
    assert.match(firstAdv.output, /Wrote 1 line\(s\) to ## Loosened tests and rules/);
    assert.doesNotMatch(firstAdv.output, /Nothing was written\./);
    assert.match(readFileSync(evPath, 'utf8'), /Tests added \(written by the command\): `tests\/one\.test\.mjs` \["alpha"\]/);
    const scaffoldedPlan = readFileSync(join(wt, 'plans/p1/change.md'), 'utf8');
    assert.equal((scaffoldedPlan.match(/- `tests\/one\.test\.mjs` › beta:/g) ?? []).length, 1);

    // Second advance while placeholder remains refuses without duplicating the line.
    assert.throws(() => advance(ctx, 'p1'), /`tests\/one\.test\.mjs` › beta/);
    assert.equal((readFileSync(join(wt, 'plans/p1/change.md'), 'utf8').match(/- `tests\/one\.test\.mjs` › beta:/g) ?? []).length, 1);

    // Committed code: deliverCheck refuses too.
    const lp = join(wt, 'plans/p1/ledger.md');
    writeFileSync(lp, `${readFileSync(lp, 'utf8')}\n---\n\n${evAfter1}\n`);
    git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'drop beta');
    const base = reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit;
    assert.throws(() => deliverCheck(wt, {name: 'p1', base}), /`tests\/one\.test\.mjs` › beta \(recorded by task 1\)/);

    // With an answer replacing the scaffolded placeholder, both go on and the check's text lists it for the review.
    const cp = join(wt, 'plans/p1/change.md');
    writeFileSync(cp, readFileSync(cp, 'utf8').replace('- `tests/one.test.mjs` › beta: gone: <why what it protected is gone>', '- `tests/one.test.mjs` › beta: replaced by `tests/one.test.mjs` › alpha'));
    git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'answer beta');
    assert.match(advance(ctx, 'p1', {check: true}).output, /Ready to record delivery for plan p1\./);
    const dc = deliverCheck(wt, {name: 'p1', base, project: false});
    assert.match(dc.mech, /- Tests replaced or gone: `tests\/one\.test\.mjs` › beta: replaced by `tests\/one\.test\.mjs` › alpha/);
  });
});

test('V2: proveFixes runs test-code proofs without a diff patch, and advance --check names govkit advance on uncommitted fix proofs', async () => {
  const {proveFixes} = await import('../../govkit/bin/lib/proof-run.mjs');
  const {fixLinesOf} = await import('../../govkit/bin/lib/deliver-core.mjs');
  inRepo(repo => {
    seed(repo);
    approveIntent(repo);
    const wt = openAndPlan(repo, {plan: PLAN()});
    passPlanReview(wt);
    execute(wt, 'p1');
    const tried = proveFixes(wt, {ref: 'HEAD', proofs: [{id: '10.7', testCode: true, test: 'node -e "process.exit(0)"', what: 'checked branch'}]});
    assert.equal(tried.length, 1);
    assert.equal(tried[0].ok, true);
    assert.match(tried[0].text, /^- Fix proof: 10\.7 · test code · `node -e "process\.exit\(0\)"` · passed \(\d+(?:\.\d+)? s\) · checked branch$/);
    assert.deepEqual(fixLinesOf(tried[0].text), [tried[0].text]);

    // Uncommitted change.md with a standing delivery-review finding that is corrected -> advance --check names govkit advance.
    const lp = join(wt, 'plans/p1/ledger.md'), head = git(wt, 'rev-parse', '--short', 'HEAD').trim();
    const review = `\n---\n\nentry: 10\nkind: delivery-review\nrecord: plan-ledger\nplan: p1\naction: delivery-review\nroute: findings\ndate: 2026-12-28\nsession: s\nauthority: none\nbase: ${head}\nsummary: review\nreviewer: independent\n\n## Findings\n- [corrected] agreed: fix test · in use: bad · instead: fix\n`;
    writeFileSync(lp, `${readFileSync(lp, 'utf8')}${review}`);
    git(wt, 'add', 'plans/p1/ledger.md'); git(wt, 'commit', '-q', '-m', 'review\n\nGovkit-Action: delivery-review\nGovkit-Route: findings\nGovkit-Target: plan p1\nGovkit-To: planning\n');
    const cp = join(wt, 'plans/p1/change.md');
    writeFileSync(cp, `${readFileSync(cp, 'utf8')}\n# Delivery\n\n## Proof of fixes\n- 10.1: no test: comment\n`);
    const ctx = {repo: wt, cwd: wt, kitRoot: KIT_ROOT, env: NOLAUNCH};
    const chk = advance(ctx, 'p1', {check: true});
    assert.match(chk.output, /govkit advance p1/);
    assert.doesNotMatch(chk.output, /govkit deliver-check p1/);
  });
});
