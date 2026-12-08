// The target of a call (one plan, by name), its stage, the checkout rule, and the drafts folder with its start record.
// Before the change's place is made a plan is at the intent stage: no branch, calls in the primary checkout, drafts in
// <primary>/.govkit/drafts/plan-<name>/. At the meaning stage the place exists (change/<name>, its worktree, its drafts there)
// but the plan is not approved: nothing is committed on the branch and the start record carries no approval; every call runs in
// the worktree and otherwise acts as at the intent stage. Once the plan is approved (`govkit open`) the change is open.
import {readFileSync, writeFileSync, mkdirSync, appendFileSync, renameSync, rmSync, rmdirSync, statSync} from 'node:fs';
import {join, resolve, isAbsolute, relative} from 'node:path';
import {createHash} from 'node:crypto';
import {git, branchTip, branchNow, commitOf, commonDir} from './git-store.mjs';
import {NAME, CHANGE_PREFIX, RECORDS_BRANCH, draftsDir, worktreeDir} from './paths.mjs';
import {primaryTop, worktreeOf, defaultOrHead} from './inputs.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';

export const sha1 = text => createHash('sha1').update(text).digest('hex');
export const firstLine = e => String(e?.message ?? e).split('\n')[0];
export const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const shortOf = (repo, commit) => git(repo, ['rev-parse', '--short', commit]).trim();
export const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
export function setHeader(raw, key, value) {
  const lines = raw.split('\n');
  let end = lines.indexOf(''); if (end < 0) end = lines.length;
  const i = lines.slice(0, end).findIndex(l => l === `${key}:` || l.startsWith(`${key}: `)), line = value === '' ? `${key}:` : `${key}: ${value}`;
  if (i >= 0) lines[i] = line; else lines.splice(end, 0, line);
  return lines.join('\n');
}

export function targetOf(name, tail = NOTHING_WRITTEN) {
  if (typeof name !== 'string' || !NAME.test(name)) throw refuse('bad-name', 'retry-safe', `"${name}" is not a valid name (lower-case letters, digits and hyphens).`, tail);
  return {kind: 'plan', name, label: `plan ${name}`};
}
export const branchOf = branchNow;
export const hasBranch = (repo, name) => commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`) !== null;
// The commits on change/<name> beyond the default branch; null when that cannot be read.
export const ownCommitsOf = (repo, name) => { const n = git(repo, ['rev-list', '--count', `${defaultOrHead(repo)}..refs/heads/${CHANGE_PREFIX}${name}`], {soft: true}); return n === null ? null : Number(n.trim()); };
// The worktree of a change's branch, where it is checked out, else where the kit makes it.
export const changeFolder = (repo, name) => worktreeOf(repo, CHANGE_PREFIX + name) ?? join(primaryTop(repo), worktreeDir(name));
// 'intent' (no branch), 'meaning' (a branch with no commits of its own whose start record, made with the place, carries no approval), or 'open'.
// A change the old kit opened (`open` before the plan was written) has the approval in its start record and reads as open.
// A branch that holds a plan and its review and no approval (a plan with no design choice, reviewed before the owner is asked) reads as open, so that planning
// and the plan review run on it; the commands that need an approved plan refuse it by its ledger (`checkReviewedPlan`, action.mjs), not by its stage.
// Its start record, made when its plan was committed with no ask, says `reviewFirst` and carries no approval: it reads as open from then on, also before its first commit.
export function stageOf(repo, t) {
  if (!hasBranch(repo, t.name)) return 'intent';
  if (ownCommitsOf(repo, t.name) !== 0) return 'open';
  const st = readStart(join(changeFolder(repo, t.name), draftsDir(t.name)));
  // A branch with no start record in its folder (made by hand, or a folder already gone) is not a place the kit made: it reads as open, as before.
  return st && !st.approved && st.stage === 'meaning' ? 'meaning' : 'open';
}
// The folder where a call for plan `name` runs, whichever checkout it was typed in: the plan's worktree once its change is open,
// else the primary checkout (an intent-stage call typed in another plan's worktree still belongs there).
export function planCheckout(repo, name) {
  if (typeof name !== 'string' || !NAME.test(name)) return repo;
  if (hasBranch(repo, name)) return worktreeOf(repo, CHANGE_PREFIX + name) ?? repo;
  return branchOf(repo)?.startsWith(CHANGE_PREFIX) ? primaryTop(repo) : repo;
}
// A path as the caller can use it from where the command was run: relative to that folder when that is shorter, else absolute.
export function shownPath(ctx, p) {
  const r = relative(ctx.cwd ?? ctx.repo, p);
  return r === '' ? '.' : r.length < String(p).length ? r : p;
}
// The checkout rule; returns the branch the call runs on.
export function checkout(repo, t, tail, stage = stageOf(repo, t)) {
  const b = branchOf(repo);
  if (stage !== 'intent' && b !== CHANGE_PREFIX + t.name) {
    const wt = changeFolder(repo, t.name);
    throw refuse('wrong-checkout', 'stop', `the change ${CHANGE_PREFIX}${t.name} ${stage === 'open' ? 'is open' : 'has its place (its plan is not approved yet)'}, so a call for ${t.label} runs in its worktree (${wt}), but this checkout is on ${b ?? 'a detached HEAD'}.`, tail);
  }
  if (stage === 'intent' && b?.startsWith(CHANGE_PREFIX))
    throw refuse('wrong-checkout', 'stop', `${t.label} has no change open, so its calls run in the primary checkout, and this checkout is on ${b}.`, tail);
  return b;
}
// The drafts folder of the plan's actions: in the primary checkout at the intent stage, in the change's worktree after.
export const draftDir = (repo, t, stage = stageOf(repo, t)) => join(stage === 'open' ? repo : stage === 'meaning' ? changeFolder(repo, t.name) : primaryTop(repo), draftsDir(t.name));
export const readStart = dir => { try { return JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8')); } catch { return null; } };
// Changes `.start.json` under a lock (a folder `.start.lock`, stale after 10 s): reads the file inside the lock, gives it to
// `fn` (null when absent), writes what `fn` returns to a temp file and renames it over, so no reader sees half a file.
export function updateStart(dir, fn) {
  const lock = join(dir, '.start.lock'), file = join(dir, '.start.json'), pause = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
  mkdirSync(dir, {recursive: true});
  for (let tries = 0; ; tries++) {
    try { mkdirSync(lock); break; } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      let age = 0; try { age = Date.now() - statSync(lock).mtimeMs; } catch { continue; }   // gone meanwhile: take it
      if (age > 10_000 || tries > 1000) { try { rmdirSync(lock); } catch { /* another took it */ } continue; }
      pause(5 + Math.floor(Math.random() * 15));
    }
  }
  try {
    const next = fn(readStart(dir)), tmp = `${file}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify(next, null, 2) + '\n');
    renameSync(tmp, file);
    return next;
  } finally { rmSync(lock, {recursive: true, force: true}); }
}
// The commit on the records branch that an earlier try of a route made (its worktree commit then failed), while it is still on the branch.
export function pendingCommit(repo, started) {
  if (!started?.recordsCommit) return null;
  const tipNow = branchTip(repo, RECORDS_BRANCH).tip;
  return tipNow && git(repo, ['merge-base', '--is-ancestor', started.recordsCommit, tipNow], {soft: true}) !== null ? started.recordsCommit : null;
}
export function ensureExcluded(repo) {
  const common = commonDir(repo) ?? git(repo, ['rev-parse', '--git-common-dir']).trim(), file = join(isAbsolute(common) ? common : resolve(repo, common), 'info', 'exclude');
  let text = ''; try { text = readFileSync(file, 'utf8'); } catch { /* none yet */ }
  if (text.split('\n').some(l => l.trim() === '.govkit/')) return;
  mkdirSync(join(file, '..'), {recursive: true});
  appendFileSync(file, (text === '' || text.endsWith('\n') ? '' : '\n') + '.govkit/\n');
}
