// Helpers shared by the action tests, which are split into action-intent.test.mjs and action-corrections.test.mjs.
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {git, ctx, intentDir, itemBody, writeItem, checked, fill, route, seed, firstLook, approveIntent, built} from './fixtures.mjs';
import {body, add, draftsIn} from './flow.mjs';

export const plan = (repo, o = {}) => start(ctx(repo), {action: 'planning', name: 'p1', ...o});
export const take = (repo, name, o = {}) => (o.owner && name === 'intent approved' ? checked : route)(ctx(repo), {action: 'planning', name: 'p1', route: name, ...o});
export const draftItem = (repo, id, body = itemBody(), name = 'p1') => { draft(ctx(repo), {name, kind: 'item', id}); writeItem(join(intentDir(repo, name), `item.${id}.md`), body); };
// The seeded project with planning started and its first look recorded: built once and copied when the options are plain data.
function buildStarted(repo, o = {}) {
  seed(repo, {items: o.items});
  plan(repo, o.plan);
  if (o.look !== false) firstLook(ctx(repo), o.name ?? 'p1', o.words);
  return intentDir(repo, o.name ?? 'p1');
}
export const started = (repo, o = {}) => built(repo, buildStarted, o);
// The seeded project with one drafted item, or with the intent approved, as cached stage snapshots copied from plain-data arguments.
function buildDrafted(repo, o = {}) {
  const dir = buildStarted(repo, o);
  for (const [id, body] of Object.entries(o.drafts ?? {alpha: itemBody()})) draftItem(repo, id, body, o.name ?? 'p1');
  return dir;
}
export const drafted = (repo, o = {}) => built(repo, buildDrafted, o);
function buildApproved(repo, o = {}) { seed(repo, {items: o.items}); return approveIntent(repo, o); }
export const approved = (repo, o = {}) => built(repo, buildApproved, o);
export const records = repo => git(repo, 'log', '--format=%s', 'records').trim().split('\n');
export const config = (repo, text) => { writeFileSync(join(repo, 'govkit.yaml'), text); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'config'); };
export const findingsOnDelivery = wt => {
  start(ctx(wt), {action: 'delivery-review', name: 'p1'});
  fill(join(draftsIn(wt), 'plan-ledger.delivery-review.md'), {open: true});
  route(ctx(wt), {action: 'delivery-review', name: 'p1', route: 'findings'});
};
