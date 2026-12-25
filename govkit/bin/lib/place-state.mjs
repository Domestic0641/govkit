// Change workspace/place management and intake ownership verification.
import {randomUUID} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync, rmSync, mkdirSync, readdirSync, statSync, realpathSync} from 'node:fs';
import {join, basename, resolve, sep} from 'node:path';
import {parseLedger} from './records-core.mjs';
import {git, worktreesOf, commitOf, inspectCallerOrigin, decideIntakeCaller, readsChanged, realOrResolve} from './git-store.mjs';
import {HAND, NAME, CHANGE_PREFIX, draftsDir, worktreeDir} from './paths.mjs';
import {sessionOf, primaryTop, defaultOrHead, defaultPair, worktreeOf} from './inputs.mjs';
import {Refusal, refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {firstLine} from './target-core.mjs';
import {updateStart, hasBranch, ensureExcluded} from './target.mjs';
import {ownSession} from './launch.mjs';
import {heldBy, remember} from './session.mjs';
import {LEDGER_DRAFT} from './plan-state-core.mjs';
import {acceptedCompletionOf, hasAcceptedCompletion} from './plan-state.mjs';
import {ID as HAND_ID} from './hand-core.mjs';
import {handDirs} from './hand-store.mjs';

export const SLOT = '<!-- slot: inputs -->';
const folderTaken = wt => existsSync(wt) && !(statSync(wt).isDirectory() && readdirSync(wt).length === 0);
const continuationFile = wt => join(wt, '.govkit', 'continuation');
const readJson = p => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };

export function placeToken(wt) {
  if (!wt) return null;
  try { return readFileSync(continuationFile(wt), 'utf8').trim(); }
  catch (e) { if (e.code === 'ENOENT') return null; throw e; }
}
export function ensurePlaceToken(wt) {
  const existing = placeToken(wt);
  if (existing) return existing;
  const token = randomUUID();
  try { writeFileSync(continuationFile(wt), `${token}\n`, {flag: 'wx'}); return token; }
  catch (e) { if (e.code === 'EEXIST') return placeToken(wt); throw e; }
}
export function bindContinuation(ctx, t, wt) {
  const id = sessionOf(ctx.env ?? {});
  if (id && id !== 'unknown') remember(ctx, 'continuations', t.name, {token: ensurePlaceToken(wt), base: commitOf(ctx.repo, defaultOrHead(ctx.repo))});
}
export function releaseContinuation(ctx, name) {
  if (heldBy(ctx).continuations?.[name]) remember(ctx, 'continuations', name, null);
}
// The change this session owns (its remembered continuation, or a planner hand it hosts) refuses unrelated intake.
function ownershipFor(ctx, repo, origin, target, tail) {
  const active = new Map(), host = ownSession(ctx.launcher, ctx.env ?? {});
  for (const [name, claim] of Object.entries(heldBy({...ctx, repo}).continuations ?? {})) {
    if (!claim || !NAME.test(name)) continue;
    const {token, base} = claim, matches = !!token && placeToken(worktreeOf(repo, CHANGE_PREFIX + name)) === token, tip = commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`);
    const defaults = [...new Set([defaultOrHead(repo), defaultPair(repo)?.local].filter(Boolean))];
    if (base && defaults.some(ref => { const a = acceptedCompletionOf(repo, name, `${base}..${ref}`); return a && (!matches || !tip || git(repo, ['merge-base', '--is-ancestor', tip, a.commit], {soft: true}) !== null); })) continue;
    active.set(name, {name, matches});
  }
  if (host) for (const [name, hand] of currentPlannerHands(repo, placeToken)) {
    if (hand.launcher === ctx.launcher.kind && hand.ref === host.id) active.set(name, {name, matches: !!commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`)});
  }
  if (!active.size) return {};
  const [claim] = active.values();
  if (active.size !== 1 || origin.kind === 'ambiguous' || (origin.kind === 'active' && origin.name !== claim.name))
    throw refuse('ambiguous-origin', 'stop', 'the caller origin and its current ownership do not establish one change', tail);
  if (target === claim.name && claim.matches) return {decision: {allowed: true, mode: 'own-change', change: claim.name, origin}};
  throw refuse('active-change', 'stop', `this session owns active change ${claim.name} and cannot take unrelated intake`, tail);
}
export function checkIntakeCaller(ctx, target = null, {top = null, tail = NOTHING_WRITTEN} = {}) {
  if (ctx?.intake) { if (!ctx.intake.allowed) throw refuse(ctx.intake.code ?? 'caller-refused', 'stop', `${ctx.intake.reason}.`, tail); return ctx.intake; }
  const repoTop = top ?? ctx?.repo;
  if (!repoTop || !ctx?.cwd) return null;
  const origin = inspectCallerOrigin(ctx.cwd, repoTop), {decision: owned} = ownershipFor(ctx, repoTop, origin, target, tail);
  if (owned) return owned;
  const decision = decideIntakeCaller({origin, target, hasBranch: origin.kind === 'retired-child' ? hasBranch(repoTop, origin.name) : false, hasReceipt: origin.kind === 'retired-child' ? hasAcceptedCompletion(repoTop, origin.name) : false, verifiedWithdrawal: false});
  if (!decision.allowed) throw refuse(decision.code, 'stop', `${decision.reason}.`, tail);
  return decision;
}
function currentPlannerHands(repo, tokenOf) {
  const planners = new Map();
  for (const {path, branch} of worktreesOf(repo)) {
    if (!branch?.startsWith(CHANGE_PREFIX)) continue;
    const name = branch.slice(CHANGE_PREFIX.length);
    if (!NAME.test(name)) continue;
    const token = tokenOf(path);
    const latest = handDirs(path).map(d => { const h = readJson(join(d, 'hand.json')); return h?.id === basename(d) ? h : null; })
      .filter(h => h?.unit === 'planning' && h.id.startsWith('planning-') && HAND_ID.test(h.id) && h.plan === name && h.target === `plan ${name}` && h.state === 'handed-on' && typeof h.ref === 'string' && h.ref && (!h.place || h.place === token))
      .sort((a, b) => b.id.localeCompare(a.id, 'en', {numeric: true}))[0];
    if (latest) planners.set(name, {...latest, token});
  }
  return planners;
}

export function removePlace(repo, t, wt) {
  const primary = realOrResolve(primaryTop(repo)), target = realOrResolve(wt);
  if (!wt || !target || target === primary || primary.startsWith(target === sep ? target : target + sep)) throw refuse('primary-checkout', 'stop', `refusing to remove primary checkout ${wt || '(empty)'}.`, NOTHING_WRITTEN);
  git(repo, ['worktree', 'remove', '--force', wt], {soft: true});
  rmSync(wt, {recursive: true, force: true});
  git(repo, ['worktree', 'prune'], {soft: true});
  git(repo, ['branch', '-D', CHANGE_PREFIX + t.name], {soft: true});
}
// What would refuse opening the change's place, checked before anything is written: {wt, moved} (the drafts to move).
export function checkPlace(ctx, t, dir) {
  const {repo} = ctx, wt = join(primaryTop(repo), worktreeDir(t.name));
  if (hasBranch(repo, t.name)) throw refuse('plan-exists', 'stop', `the branch ${CHANGE_PREFIX + t.name} already exists.`, NOTHING_WRITTEN);
  if (folderTaken(wt)) throw refuse('plan-exists', 'stop', `the folder ${wt} already exists.`, NOTHING_WRITTEN);
  const moved = new Map();
  for (const f of existsSync(dir) ? readdirSync(dir).filter(f => !f.startsWith('.start.')) : []) {
    const text = readFileSync(join(dir, f), 'utf8');
    if (LEDGER_DRAFT.test(f)) { try { parseLedger(text); } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${f}: ${firstLine(e)}.`, NOTHING_WRITTEN); } }
    moved.set(f, text);
  }
  return {wt, moved};
}
// The change's folder before its place is made: made when it is missing, refused when something is in it. `made` says whether this call made it.
export function ensureChangeFolder(repo, name) {
  const dir = join(primaryTop(repo), worktreeDir(name)), made = !existsSync(dir);
  if (folderTaken(dir)) throw refuse('plan-exists', 'stop', `the folder ${dir} already exists and is not empty.`, NOTHING_WRITTEN);
  mkdirSync(dir, {recursive: true});
  return {dir, made};
}
export function makePlace(ctx, t, {dir, started, record: extra = {}, inSession = false}) {
  const {repo} = ctx, branch = CHANGE_PREFIX + t.name, {wt, moved} = checkPlace(ctx, t, dir), newDir = join(wt, draftsDir(t.name));
  ensureExcluded(repo);
  const hadFolder = existsSync(wt);
  let ok = false, created = false;
  try {
    git(repo, ['worktree', 'add', '-q', '--no-track', '-b', branch, wt, defaultOrHead(repo)]);
    created = true; ctx.afterWorktree?.(wt); readsChanged();
    mkdirSync(newDir, {recursive: true});
    const record = {...started, ...extra, ...(inSession ? {inSession: true} : {}), stage: 'meaning', head: commitOf(wt, 'HEAD'), drafts: {}};
    delete record.approved;
    for (const [f, text] of moved) { writeFileSync(join(newDir, f), text); record.drafts[f] = {...started.drafts?.[f], path: join(newDir, f)}; }
    updateStart(newDir, () => record);
    ctx.afterDrafts?.(wt); readsChanged(); ok = true;
    rmSync(dir, {recursive: true, force: true});
    if (inSession) bindContinuation(ctx, t, wt);
    return {wt, newDir, record};
  } catch (e) {
    if (ok) throw e;
    if (created) removePlace(repo, t, wt);
    if (hadFolder) mkdirSync(wt, {recursive: true});   // a planner may sit in it
    if (e instanceof Refusal) throw e;
    throw refuse('open-failed', 'stop', `${firstLine(e)}; ${created ? 'the branch and the worktree were removed' : 'nothing was created'} and the drafts are as they were.`);
  }
}
