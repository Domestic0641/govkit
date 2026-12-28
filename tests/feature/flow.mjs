// Shared by the completion, hand-over and follow-up tests: a change carried from its opening to the point where completion is next.
// Builds on fixtures.mjs; every call runs without a launcher unless a test passes one.
import {existsSync, writeFileSync, readFileSync, rmSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';
import {setHeader, targetOf} from '../../govkit/bin/lib/target.mjs';
import {readsChanged} from '../../govkit/bin/lib/git-store.mjs';
import {initiateCheck} from '../../govkit/bin/lib/deliver.mjs';
import {rateStartingItems, seed, git, ctx, fill, PLAN, openChange, route, built} from './fixtures.mjs';

export const draftsIn = (wt, name = 'p1') => join(wt, '.govkit', 'drafts', `plan-${name}`);

// Open `name`, write `plan` and take plan written. Returns the worktree.
export function buildOpenAndPlan(repo, {name = 'p1', plan = PLAN(), owner = 'the meaning, yes'} = {}) {
  start(ctx(repo), {action: 'planning', name});
  rateStartingItems(ctx(repo), name);
  return openChange(ctx(repo), {name, plan, approved: owner}).worktree;
}
export const openAndPlan = (repo, o) => built(repo, buildOpenAndPlan, o);
// Cached stage snapshots after the plan: planned (open and plan written), reviewed (plan review passed), executed (executed and
// delivered), delivered (delivery review passed). Each is built once per test process from plain-data arguments and copied per case.
export const planned = (repo, o = {}) => built(repo, buildOpenAndPlan, o);
function buildReviewedStage(repo, o = {}) { const wt = buildOpenAndPlan(repo, o); passPlanReview(wt, o.name ?? 'p1'); return wt; }
function buildExecutedStage(repo, o = {}) { const wt = buildReviewedStage(repo, o); execute(wt, o.name ?? 'p1', o.files); return wt; }
export const executed = (repo, o = {}) => built(repo, buildExecutedStage, o);
function buildSeededExecuted(repo, o) { seed(repo); return buildExecutedStage(repo, o); }
export const seededExecuted = (repo, o = {}) => built(repo, buildSeededExecuted, o);
function buildDeliveredStage(repo, o = {}) { const wt = buildExecutedStage(repo, o); passDeliveryReview(wt, o.name ?? 'p1'); return wt; }
export const delivered = (repo, o = {}) => built(repo, buildDeliveredStage, o);
export function commitDraft(wt, name, draftFile, action, routeName, to) {
  const lpath = join(wt, 'plans', name, 'ledger.md');
  const prev = existsSync(lpath) ? readFileSync(lpath, 'utf8') : `# Plan ledger: ${name}\n`;
  writeFileSync(lpath, appendEntry(prev, setHeader(readFileSync(draftFile, 'utf8'), 'route', routeName)));
  rmSync(draftFile, {force: true});
  rmSync(join(draftsIn(wt, name), '.start.json'), {force: true});
  git(wt, 'add', '-A');
  git(wt, 'commit', '-q', '-m', `${action}: ${routeName} (plan ${name})\n\nGovkit-Action: ${action}\nGovkit-Route: ${routeName}\nGovkit-Target: plan ${name}\nGovkit-To: ${to}`);
  readsChanged();
  return {output: `${action}: ${routeName}\n`};
}
export function writePlanReviewHand(wt, name, text, {taken = true, state = 'returned', model = 'test', level = 'review', base = null} = {}) {
  const head = base ?? git(wt, 'rev-parse', '--short', 'HEAD').trim(), id = `plan-review-20261220${String(Date.now()).slice(-6)}`;
  const dir = join(wt, '.govkit', 'hand', id);
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'result.md'), text);
  writeFileSync(join(dir, 'hand.json'), JSON.stringify({id, unit: 'plan-review', action: 'plan-review', plan: name, target: `plan ${name}`, head, level, model, state, taken, started: new Date().toISOString()}));
  return {id, dir, head};
}
export function passPlanReview(wt, name = 'p1') {
  start(ctx(wt), {action: 'plan-review', name});
  const file = join(draftsIn(wt, name), 'plan-ledger.plan-review.md');
  fill(file, {extra: {summary: 'PLAN-REVIEW-MARK', reviewer: 'independent · test'}});
  writePlanReviewHand(wt, name, readFileSync(file, 'utf8'));
  return commitDraft(wt, name, file, 'plan-review', 'passed', 'execute');
}
export function execute(wt, name = 'p1', files = {'search.txt': 'DELIVERED-FILE\n'}, differs = 'no', worker = 'w1 · test', actions = 'none') {
  start(ctx(wt), {action: 'execute', name});
  for (const [p, t] of Object.entries(files)) writeFileSync(join(wt, p), t);
  const file = join(draftsIn(wt, name), 'plan-ledger.evidence.md');
  fill(file, {extra: {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker}});
  writeFileSync(file, readFileSync(file, 'utf8').replace('## Differs from the task\nFilled in.', `## Differs from the task\n${differs}`));
  writeFileSync(file, readFileSync(file, 'utf8').replace('## Actions that needed a yes\nFilled in.', `## Actions that needed a yes\n${actions}`));
  return commitDraft(wt, name, file, 'execute', 'delivered', 'delivery-review');
}
export function passDeliveryReview(wt, name = 'p1') {
  start(ctx(wt), {action: 'delivery-review', name});
  const file = join(draftsIn(wt, name), 'plan-ledger.delivery-review.md'), written = readFileSync(file, 'utf8'), part = h => new RegExp(`(^## ${h}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm');
  fill(file, {extra: {summary: 'DELIVERY-REVIEW-MARK'}});
  // the command's own sections stay as it wrote them, as a reviewer leaves them
  writeFileSync(file, ['Proofs run', 'Mechanical check'].reduce((t, h) => t.replace(part(h), (_, head) => `${head}${part(h).exec(written)[2]}`), readFileSync(file, 'utf8')));
  return commitDraft(wt, name, file, 'delivery-review', 'passed', 'completion');
}
// Executed, really checked, and reviewed with that check recorded in the review entry, as a handed-out review records it.
export function checkedAndReviewed(repo, o = {}) {
  const wt = executed(repo, o), {dc} = initiateCheck(wt, targetOf('p1'), {stored: true}), ledger = join(wt, 'plans', 'p1', 'ledger.md');
  passDeliveryReview(wt);
  const text = readFileSync(ledger, 'utf8'), at = text.lastIndexOf('kind: delivery-review');
  const put = (t, h, body) => t.replace(new RegExp(`(^## ${h}\\n)[\\s\\S]*?(?=\\n## )`, 'm'), (_, head) => `${head}${body}\n`);
  writeFileSync(ledger, text.slice(0, at) + put(put(text.slice(at), 'Proofs run', dc.proofs), 'Mechanical check', dc.mech));
  git(wt, 'commit', '-q', '--amend', '--no-edit', '-a'); readsChanged();
  return wt;
}
// From open to completion next. `beforeReview(wt)` runs on the branch before the delivery review (to add work to it).
function buildToCompletion(repo, o = {}) {
  const name = o.name ?? 'p1', wt = openAndPlan(repo, o);
  passPlanReview(wt, name);
  execute(wt, name, o.files);
  o.beforeReview?.(wt);
  passDeliveryReview(wt, name);
  return wt;
}
export const toCompletion = (repo, o = {}) => built(repo, buildToCompletion, o);
export const OWNER = 'Yes, I accept it as it is';
// The owner's yes after the check (the check runs without the test's seams: they belong to the call that decides).
export const accept = (dir, name = 'p1', extra = {}) => { route(ctx(dir), {action: 'completion', name, route: 'accepted', check: true}); return finish(dir, name, extra); };
// The call that finishes a completion an earlier call cut: it needs no check.
export const finish = (dir, name = 'p1', extra = {}) => route({...ctx(dir), ...extra}, {action: 'completion', name, route: 'accepted', owner: OWNER});
