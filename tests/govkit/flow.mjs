// Shared by the completion, hand-over and follow-up tests: a plan carried from its items to the point where completion is next.
// Builds on fixtures.mjs; every call runs without a launcher unless a test passes one.
import {writeFileSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {start, draftPlan} from '../../govkit/bin/lib/action.mjs';
import {rateStartingItems, git, ctx, intentDir, fill, checked, PLAN, openChange, route, toMeaning, built, seed, approveIntent, planPath} from './fixtures.mjs';

export const wtOf = (repo, name = 'p1') => join(repo, '.govkit', 'worktrees', name);
export const draftsIn = (wt, name = 'p1') => join(wt, '.govkit', 'drafts', `plan-${name}`);

// An item body from blocks: {capability: [{group, text}, …]}, depending on `deps`. A block is made by add, change or remove.
export function body(blocks, deps = []) {
  const caps = Object.entries(blocks).map(([c, list]) => {
    const groups = ['Added', 'Changed', 'Removed'].map(g => [g, list.filter(b => b.group === g)]).filter(([, l]) => l.length);
    return `## Capability: ${c}\n\n${groups.map(([g, l]) => `### ${g} requirements\n\n${l.map(b => b.text).join('\n\n')}`).join('\n\n')}`;
  });
  return `# It works

## Why
Notes are lost. The owner wants them kept.

## Contributes to
${Object.keys(blocks).map(c => `- ${c}: it works.`).join('\n')}
- Objective: owner experience.

## What changes
- It works.

## Why this is the least
A smaller change would leave the wanted outcome undone.

## You will see
- It works.

## Not included
Sync.

## Depends on
${deps.length ? deps.map(d => `- \`${d}\`: it builds on it`).join('\n') : 'none'}

${caps.join('\n\n')}

## Follow-ups taken up
none
`;
}
const scen = (name, s) => `##### Scenario: ${name}\n- WHEN ${s.when}\n- THEN ${s.then}`;
export const add = (name, s = {when: `${name.toLowerCase()} is tried`, then: 'it works'}) => ({group: 'Added', text: `#### Requirement: ${name}\n${name} holds.\n\n${scen('It is tried', s)}`});
export const change = (n, name, s = {when: `${name.toLowerCase()} is tried again`, then: 'it still works'}) => ({group: 'Changed', text: `#### Requirement: ${name} (R${n})\n${name} holds, now better.\n\n${scen('It is tried again', s)}`});
export const remove = (n, name) => ({group: 'Removed', text: `#### Requirement: ${name} (R${n})\nBecause it is no longer wanted.`});

// A plan for `items` with one row of the scenario table for each scenario ([id, requirement name, scenario name]).
export function planFor(name, items, shown, {review = 'check', research = 'none needed, because nothing is unknown.'} = {}) {
  return PLAN(name, items)
    .replace(/^\| (?!Item|---).*\n/gm, '')
    .replace('|---|---|---|---|---|\n', `|---|---|---|---|---|\n${shown.map(([id, req, sc = 1]) => `| ${id} | ${req} | ${sc} | a test shows it | proof |`).join('\n')}\n`)
    .replace(/^Review: .*/m, `Review: ${review}`)
    .replace('- none needed, because nothing is unknown.', `- ${research}`)
    .replace('Realizes: Notes can be searched', `Realizes: ${[...new Set(shown.map(m => m[1]))].join('; ')}`);
}

// The project seeded and the items approved (`approveIntent`'s options), as a copy of a built state: the start of most cases that need an opened change.
function buildSeededIntent(repo, o = {}) { seed(repo); approveIntent(repo, o); }
export const seededIntent = (repo, o = {}) => built(repo, buildSeededIntent, o);

// Open `name` for `items` (wanted on the records branch), write `plan` and take plan written. Returns the worktree.
export function buildOpenAndPlan(repo, {name = 'p1', items = ['alpha'], plan = PLAN(name, items), format, owner = 'the meaning, yes'} = {}) {
  start(ctx(repo), {action: 'planning', name});
  rateStartingItems(ctx(repo), name);
  const wt = openChange(ctx(repo), {name, items: items.join(','), plan, format}).worktree;
  checked(ctx(wt), {action: 'planning', name, route: 'plan written', owner});
  return wt;
}
export const openAndPlan = (repo, o) => built(repo, buildOpenAndPlan, o);
// Cached stage snapshots after the plan: planned (open and plan written), reviewed (plan review passed), executed (executed and
// delivered), delivered (delivery review passed). Each is built once per test process from plain-data arguments and copied per case.
export const planned = (repo, o = {}) => built(repo, buildOpenAndPlan, o);
function buildReviewedStage(repo, o = {}) { const wt = buildOpenAndPlan(repo, o); passPlanReview(wt, o.name ?? 'p1'); return wt; }
export const reviewed = (repo, o = {}) => built(repo, buildReviewedStage, o);
function buildExecutedStage(repo, o = {}) { const wt = buildReviewedStage(repo, o); execute(wt, o.name ?? 'p1', o.files); return wt; }
export const executed = (repo, o = {}) => built(repo, buildExecutedStage, o);
function buildDeliveredStage(repo, o = {}) { const wt = buildExecutedStage(repo, o); passDeliveryReview(wt, o.name ?? 'p1'); return wt; }
export const delivered = (repo, o = {}) => built(repo, buildDeliveredStage, o);
// Simple work by the new way: the owner's yes to what is wanted makes its place, and its plan is recorded under that yes with no second ask
// (or under the owner's words, when given). Returns the change's folder and the output of plan written.
function buildPlanSimple(repo, {name = 'p1', plan, format, owner, seeded = false} = {}) {
  const wt = toMeaning(repo, {name, words: ['risk', 'low', 'openness', 'low', 'reach', 'low'], seeded});
  start(ctx(wt), {action: 'planning', name}); draftPlan(ctx(wt), {name, items: 'alpha'});
  writeFileSync(planPath(draftsIn(wt, name), format), plan);
  const out = route(ctx(wt), {action: 'planning', name, route: 'plan written', ...(owner ? {owner} : {})}).output;
  return {wt, out};
}
export const planSimple = (repo, o = {}) => built(repo, buildPlanSimple, o);
export function passPlanReview(wt, name = 'p1') {
  start(ctx(wt), {action: 'plan-review', name});
  fill(join(draftsIn(wt, name), 'plan-ledger.plan-review.md'), {extra: {summary: 'PLAN-REVIEW-MARK'}});
  return route(ctx(wt), {action: 'plan-review', name, route: 'passed'});
}
export function execute(wt, name = 'p1', files = {'search.txt': 'DELIVERED-FILE\n'}, differs = 'no', worker = 'w1 · test', actions = null) {
  start(ctx(wt), {action: 'execute', name});
  for (const [p, t] of Object.entries(files)) writeFileSync(join(wt, p), t);
  const file = join(draftsIn(wt, name), 'plan-ledger.evidence.md');
  fill(file, {extra: {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1', worker}});
  writeFileSync(file, readFileSync(file, 'utf8').replace('## Differs from the task\nFilled in.', `## Differs from the task\n${differs}`));
  if (actions) writeFileSync(file, readFileSync(file, 'utf8').replace('## Actions that needed a yes\nFilled in.', `## Actions that needed a yes\n${actions}`));
  return route(ctx(wt), {action: 'execute', name, route: 'delivered'});
}
export function passDeliveryReview(wt, name = 'p1') {
  start(ctx(wt), {action: 'delivery-review', name});
  const file = join(draftsIn(wt, name), 'plan-ledger.delivery-review.md'), written = readFileSync(file, 'utf8'), part = h => new RegExp(`(^## ${h}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm');
  fill(file, {extra: {summary: 'DELIVERY-REVIEW-MARK'}});
  // the command's own sections stay as it wrote them, as a reviewer leaves them
  writeFileSync(file, ['Proofs run', 'Mechanical check'].reduce((t, h) => t.replace(part(h), (_, head) => `${head}${part(h).exec(written)[2]}`), readFileSync(file, 'utf8')));
  return route(ctx(wt), {action: 'delivery-review', name, route: 'passed', owner: 'test: the planner reviews it'});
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
// start completion and fill its draft as accepted.
export function readyCompletion(wt, name = 'p1', c = ctx(wt)) {
  const out = start(c, {action: 'completion', name}).output;
  fill(join(draftsIn(wt, name), 'plan-ledger.completion.md'), {extra: {outcome: 'accepted', summary: 'COMPLETION-MARK'}});
  return out;
}
export const OWNER = 'Yes, I accept it as it is';
// The owner's yes after the check (the check runs without the test's seams: they belong to the call that decides).
export const accept = (dir, name = 'p1', extra = {}) => { route(ctx(dir), {action: 'completion', name, route: 'accepted', check: true}); return finish(dir, name, extra); };
// The call that finishes a completion an earlier call cut: it needs no check.
export const finish = (dir, name = 'p1', extra = {}) => route({...ctx(dir), ...extra}, {action: 'completion', name, route: 'accepted', owner: OWNER});
export const tipOf = (repo, b) => git(repo, 'rev-parse', '--verify', '-q', b).trim();
export {intentDir};
