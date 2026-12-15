// Helpers shared by the complete tests, which are split into complete-merge.test.mjs and complete-clones-and-checks.test.mjs.
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, writeFileSync, realpathSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {next} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {git, read, seed, approveIntent, built} from './fixtures.mjs';
import {draftsIn, add, change, toCompletion, readyCompletion as fillCompletion, tipOf} from './flow.mjs';

export const made = [];
export const cleanup = () => { for (const d of made) rmSync(d, {recursive: true, force: true}); };
export const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
export const commitOnMain = (repo, files, msg = 'main work') => {
  for (const [p, t] of Object.entries(files)) { mkdirSync(join(repo, p, '..'), {recursive: true}); writeFileSync(join(repo, p), t); }
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', msg);
};
export const ITEMS = {alpha: {}, beta: {deps: ['alpha'], add: 'Notes have tags'}};
// The project seeded (notes R1 on main), the items approved by plan p0, then p1 for alpha carried to where completion is next.
function buildReviewed(repo, o = {}) {
  seed(repo);
  if (o.config) commitOnMain(repo, {'govkit.yaml': o.config}, 'config');
  o.origin?.(repo);
  approveIntent(repo, {name: 'p0', items: o.approve ?? ITEMS});
  return toCompletion(repo, o);
}
// Copied from a built state when its arguments are plain data; an `origin` callback, or a config that names a temporary path, builds fresh.
export const reviewed = (repo, o = {}) => built(repo, buildReviewed, o);
// The same state with completion started and its draft filled as accepted, built once and copied when its arguments are plain data.
function buildReadyReviewed(repo, o = {}) {
  const wt = buildReviewed(repo, o);
  fillCompletion(wt, o.name ?? 'p1');
  return wt;
}
export const readyReviewed = (repo, o = {}) => built(repo, buildReadyReviewed, o);
export const readyCompletion = readyReviewed;
export const state = (repo, wt) => ({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p1'), records: tipOf(repo, 'records'),
  draft: read(join(draftsIn(wt), 'plan-ledger.completion.md')), scratch: git(repo, 'worktree', 'list').split('\n').filter(l => l.includes('kit-merge-')).length});
export const throwsWith = (fn, re) => assert.throws(fn, e => re.test(e.message), String(re));
export const hv = (e, k) => e.header.find(h => h.key === k)?.value;
export const BALANCED = 'publication: balanced\n';
export const bareOrigin = repo => {
  const bare = tmp('kit-complete-origin-');
  git(bare, 'init', '-q', '--bare');
  git(repo, 'remote', 'add', 'origin', bare);
  git(repo, 'push', '-q', 'origin', 'main');
  return bare;
};
