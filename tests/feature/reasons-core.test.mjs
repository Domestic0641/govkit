// Reasons required at plan and delivery (reasons-core.mjs), action rules/read (milestones.mjs, hand.mjs), and direct-change warnings (V16, V17, V23).
import {test} from 'node:test';
import {fake} from './hand-shared.mjs';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {deliverCheck} from '../../govkit/bin/lib/deliver.mjs';
import {readRun} from '../../govkit/bin/lib/verification-run.mjs';
import {next, start, hand, advance} from '../../govkit/bin/lib/milestones.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {git, inRepo, seed, approveIntent, fill, PLAN, NOLAUNCH} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';

const KIT_ROOT = fileURLToPath(new URL('../../govkit', import.meta.url));

test('V17: deliverCheck refuses before recording a run when a reason is missing', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN()});
  passPlanReview(wt);
  execute(wt, 'p1');
  writeFileSync(join(wt, 'b.mjs'), '// eslint-disable\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'silenced');
  assert.throws(() => deliverCheck(wt, {name: 'p1', base: reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit}), /delivery-reasons/);
  assert.equal(readRun(wt, 'p1'), null);
}));

test('V17: advance --check at execute evaluates worktree edits and on-disk change.md', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo);
  const wt = openAndPlan(repo, {plan: PLAN()});
  passPlanReview(wt);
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
  const hctx = {repo: wt, cwd: wt, kitRoot: KIT_ROOT, env: NOLAUNCH, launcher: l};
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
