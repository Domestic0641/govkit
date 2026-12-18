// The change's place, intake ownership and plan-drafting helpers shared by action, hand and record commands.
import {randomUUID} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync, rmSync, mkdirSync, readdirSync, statSync, realpathSync} from 'node:fs';
import {join, basename, resolve, sep} from 'node:path';
import {load} from './framework.mjs';
import {renderCard, templateOf} from './render.mjs';
import {parseLedger} from './records-core.mjs';
import {newEntry, entryDef, dueText, sharedGuidance} from './records.mjs';
import {inCommand, git, readAt, listAt, worktreesOf, commitOf, inspectCallerOrigin, decideIntakeCaller, readsChanged} from './git-store.mjs';
import {HAND, NAME, CHANGE_PREFIX, RECORDS_BRANCH, draftsDir, worktreeDir, changeFile, itemFile, purposeFile, requirementsFile} from './paths.mjs';
import {resolveModels} from './models.mjs';
import {parsePlan, follows, phaseOneRatingsOf, approvedOf, realizableNames, meaningDraft, scenariosOf, criteriaOf, baselineProblems, FACTORS, inPlaceEligible} from './plan.mjs';
import {today, sessionOf, primaryTop, defaultOrHead, defaultPair, worktreeOf, projectItems, readItem, staleOf, shortRef, kitTextOf, capabilityNames, baselineOfItems, resolveDraftIn, resolveWorktreePath} from './inputs.mjs';
import {Refusal, refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {hv, collapse, setHeader, firstLine} from './target-core.mjs';
import {targetOf, stageOf, checkout, draftDir, readStart, updateStart, sha1, shortOf, hasBranch, branchOf, pendingCommit, ensureExcluded, changeFolder} from './target.mjs';
import {ensureWorkspace, ownSession, operationsOf} from './launch.mjs';
import {canStartPlanner} from './launch-core.mjs';
import {heldBy, remember} from './session.mjs';
import {checkIntentDrafts, draftText} from './items.mjs';
import {rated, itemsOf, readyItemChecks, inPlaceOf, draftPlanRefusal, LEDGER_DRAFT} from './action-core.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {checkDiverged, configOf, trailersWhere, acceptedCompletionOf, hasAcceptedCompletion} from './plan-state.mjs';
import {requirementChanges} from './complete-core.mjs';
import {ID as HAND_ID} from './hand-core.mjs';
export const SLOT = '<!-- slot: inputs -->';
export const phaseCard = (doc, kitRoot, planning) => renderCard(doc, 'planning', kitRoot, {planning}).replace(SLOT, '');

// ---- workspaces (hand-over.md, "Workspaces"): one output line; never fails the call.
export function workspaceLine(ctx, {path, title}) {
  if (!ctx.launcher) return null;
  try {
    const w = ensureWorkspace(ctx.launcher, {repo: primaryTop(ctx.repo), path, title});
    return w.id ? `workspace: ${title} (${w.id})` : `workspace: not made (${w.why ?? 'no id'})`;
  } catch (e) { return `workspace: not made (${firstLine(e)})`; }
}


// The session memory survives draft renewal and worktree retirement. The place marker
// binds it to this incarnation; approval of an earlier incarnation cannot release it.
const continuationFile = wt => join(wt, '.govkit', 'continuation');
export function placeToken(wt) {
  if (!wt) return null;
  try { return readFileSync(continuationFile(wt), 'utf8').trim(); }
  catch (e) { if (e.code === 'ENOENT') return null; throw e; }
}
export function ensurePlaceToken(wt) {
  const existing = placeToken(wt);
  if (existing) return existing;
  const token = randomUUID();
  try { writeFileSync(continuationFile(wt), `${token}\n`, {flag: 'wx'}); }
  catch (e) { if (e.code === 'EEXIST') return placeToken(wt); throw e; }
  return token;
}
export function bindContinuation(ctx, t, wt) {
  const id = sessionOf(ctx.env ?? {});
  if (!id || id === 'unknown') return; // Without an ID the actual worktree is the only ownership evidence.
  const token = ensurePlaceToken(wt);
  const base = commitOf(ctx.repo, defaultOrHead(ctx.repo));
  remember(ctx, 'continuations', t.name, {token, base});
}
export function releaseContinuation(ctx, name) {
  if (heldBy(ctx).continuations?.[name]) remember(ctx, 'continuations', name, null);
}
export const plannerProof = hand => `${hand.id} ${hand.ref}`;
const recordedPlanner = c => /^planning-\d{14}(?:-\d+)? (.+)$/.exec(c['planner-hand'] ?? '')?.[1];
function withdrawalOf(repo, name, tip, matches) {
  const terminal = c => c.action === 'planning' && c.route === 'withdrawn' && c.to === 'withdrawn' &&
    c.target === `plan ${name}` && !!c.continuation && matches(c);
  // A records commit alone is not terminal for a retained branch: the branch commit may have failed,
  // or the place may have moved on since an older withdrawal.
  if (tip && !trailersWhere(repo, tip, '^Govkit-Route: withdrawn$', c => c.commit === tip && terminal(c))) return null;
  return trailersWhere(repo, RECORDS_BRANCH, '^Govkit-Route: withdrawn$', terminal);
}
function ownershipFor(ctx, repo, origin, target, tail) {
  const active = new Map(), withdrawn = new Set();
  const env = ctx.env ?? {}, session = sessionOf(env), host = ownSession(ctx.launcher, env);
  const hands = host ? currentPlannerHands(repo, placeToken) : new Map();
  for (const [name, claim] of Object.entries(heldBy({...ctx, repo}).continuations ?? {})) {
    if (!claim || !NAME.test(name)) continue;
    const {token, base} = claim, branch = `refs/heads/${CHANGE_PREFIX}${name}`;
    const wt = worktreeOf(repo, CHANGE_PREFIX + name), matches = !!token && placeToken(wt) === token;
    const tip = commitOf(repo, branch);
    const defaults = [...new Set([defaultOrHead(repo), defaultPair(repo)?.local].filter(Boolean))];
    const retired = base && defaults.some(ref => {
      const acceptance = acceptedCompletionOf(repo, name, `${base}..${ref}`);
      return acceptance && (!matches || !tip || git(repo, ['merge-base', '--is-ancestor', tip, acceptance.commit], {soft: true}) !== null);
    });
    if (retired) continue;
    if (token && (!tip || (matches && !hands.has(name))) && withdrawalOf(repo, name, tip, c => c.continuation === token && c.session === session)) {
      withdrawn.add(name);
      continue;
    }
    active.set(name, {name, matches});
  }
  for (const [name, hand] of hands) {
    if (hand.launcher !== ctx.launcher.kind || hand.ref !== host.id) continue;
    const tip = commitOf(repo, `refs/heads/${CHANGE_PREFIX}${name}`);
    if (tip && hand.token && withdrawalOf(repo, name, tip, c => c.continuation === hand.token && c['planner-hand'] === plannerProof(hand))) {
      withdrawn.add(name);
      continue;
    }
    active.set(name, {name, matches: !!tip});
  }
  if (!active.size) {
    if (host && origin.kind === 'retired-child' && !hasBranch(repo, origin.name) &&
        withdrawalOf(repo, origin.name, null, c => recordedPlanner(c) === host.id)) withdrawn.add(origin.name);
    return {verifiedWithdrawal: withdrawn.has(origin.name)};
  }
  const [claim] = active.values();
  if (active.size !== 1 || origin.kind === 'ambiguous' || (origin.kind === 'active' && origin.name !== claim.name))
    throw refuse('ambiguous-origin', 'stop', 'the caller origin and its current ownership do not establish one change', tail);
  if (target === claim.name && claim.matches) return {decision: {allowed: true, mode: 'own-change', change: claim.name, origin}};
  throw refuse('active-change', 'stop', `this session owns active change ${claim.name} and cannot take unrelated intake`, tail);
}

// Validates caller origin for intake / mutating named work, carrying the validated decision without granting authority from target alone.
export function checkIntakeCaller(ctx, target = null, {top = null, tail = NOTHING_WRITTEN} = {}) {
  if (ctx?.intake) {
    if (!ctx.intake.allowed) throw refuse(ctx.intake.code ?? 'caller-refused', 'stop', `${ctx.intake.reason}.`, tail);
    return ctx.intake;
  }
  const repoTop = top ?? ctx?.repo;
  if (!repoTop || !ctx?.cwd) return null;
  const origin = inspectCallerOrigin(ctx.cwd, repoTop);
  const {decision: owned, verifiedWithdrawal} = ownershipFor(ctx, repoTop, origin, target, tail);
  if (owned) return owned;
  const branchExists = origin.kind === 'retired-child' ? hasBranch(repoTop, origin.name) : false;
  const receiptExists = origin.kind === 'retired-child' ? hasAcceptedCompletion(repoTop, origin.name) : false;
  const decision = decideIntakeCaller({origin, target, hasBranch: branchExists, hasReceipt: receiptExists, verifiedWithdrawal});
  if (!decision.allowed) throw refuse(decision.code, 'stop', `${decision.reason}.`, tail);
  return decision;
}

const handDirs = top => { const d = join(top, HAND); try { return readdirSync(d).map(x => join(d, x)).filter(x => existsSync(join(x, 'hand.json'))); } catch { return []; } };
const readJson = p => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };
// A confirmed planning hand in a registered change worktree survives action draft renewal.
// Pick the latest successful transfer, not an older hand, launch attempt or host title.
export function currentPlannerHands(repo, tokenOf) {
  const planners = new Map();
  for (const {path, branch} of worktreesOf(repo)) {
    if (!branch?.startsWith(CHANGE_PREFIX)) continue;
    const name = branch.slice(CHANGE_PREFIX.length);
    if (!NAME.test(name)) continue;
    const token = tokenOf(path);
    const latest = handDirs(path).map(dir => {
      const h = readJson(join(dir, 'hand.json'));
      return h?.id === basename(dir) ? h : null;
    }).filter(h => h?.unit === 'planning' && h.id.startsWith('planning-') && HAND_ID.test(h.id) &&
      h.plan === name && h.target === `plan ${name}` && h.state === 'handed-on' &&
      typeof h.ref === 'string' && h.ref && (!h.place || h.place === token))
      .sort((a, b) => b.id.localeCompare(a.id, 'en', {numeric: true}))[0];
    if (latest) planners.set(name, {...latest, token});
  }
  return planners;
}

// The requirement changes of a plan's items, applied together to the requirements at the default ref, as completion will.
export function checkApplicable(repo, ids, itemOf, ref, tail = NOTHING_COMMITTED) {
  const items = Object.fromEntries(ids.map(id => [id, itemOf(id)]).filter(([, it]) => it));
  const bad = requirementChanges(items, ids, c => readAt(repo, ref, requirementsFile(c)), 'check').filter(r => r.problems.length);
  if (bad.length) throw refuse('items-invalid', 'retry-safe', `the item${ids.length > 1 ? 's' : ''} ${ids.join(', ')} cannot ${ids.length > 1 ? 'all ' : ''}be applied: ${bad.map(r => `${r.capability}: ${r.problems.join('; ')}`).join('; ')}; draft them so that they agree, or plan them apart.`, tail);
}
export const folderTaken = wt => existsSync(wt) && !(statSync(wt).isDirectory() && readdirSync(wt).length === 0);
export function readyToPlan(ctx, t, wanted) {
  const {repo, kitRoot} = ctx, stage = stageOf(repo, t), branch = CHANGE_PREFIX + t.name;
  // An open change that already has its plan has it in the checkout that runs the call or on its branch: neither place is drafted again.
  if (stage === 'open' && (resolveWorktreePath(repo, t.name) || listAt(repo, branch, `plans/${t.name}`).length)) throw refuse('plan-exists', 'stop', `the branch ${branch} already exists.`, NOTHING_WRITTEN);
  // An open change with no plan file is drafted only in its own checkout; from another one the branch it cannot reach is the answer.
  if (stage === 'open' && branchOf(repo) !== branch) throw refuse('plan-exists', 'stop', `the branch ${branch} already exists.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  checkDiverged(repo, NOTHING_WRITTEN);
  const ref = defaultOrHead(repo), wt = stage === 'meaning' || stage === 'open' ? changeFolder(repo, t.name) : join(primaryTop(repo), worktreeDir(t.name));
  const dir = draftDir(repo, t, stage), started = readStart(dir);
  if (!started || started.action !== 'planning' || started.target !== t.label)
    throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}; run: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  if (started.items?.length && (wanted.length !== started.items.length || wanted.some(id => !started.items.includes(id))))
    throw refuse('bad-items', 'retry-safe', 'Use the item selection recorded for this change.', NOTHING_WRITTEN);
  const earlier = pendingCommit(repo, started);
  if (earlier) throw refuse('earlier-commit-pending', 'stop', `the route ${started.recordsRoute ?? '?'} of ${started.action} already committed to the records branch (${shortOf(repo, earlier)}); take that route again to finish.`, NOTHING_WRITTEN);
  if (listAt(repo, ref, `plans/${t.name}`).length) throw refuse('plan-exists', 'stop', `plans/${t.name}/ already exists on ${ref}.`, NOTHING_WRITTEN);
  if (stage === 'intent' && folderTaken(wt)) throw refuse('plan-exists', 'stop', `the folder ${wt} already exists.`, NOTHING_WRITTEN);
  configOf(repo, NOTHING_WRITTEN);
  // The drafts as they stand, checked as a planning route would (the approval is not required yet).
  const intent = checkIntentDrafts(ctx, {t, dir, started, route: 'plan written', ownerRoute: true, collect: true, earlier: null, tail: NOTHING_WRITTEN});
  const view = intent.view ?? projectItems(repo, ref, {except: t.name});
  const known = [...new Set([...Object.keys(view.wanted), ...intent.items.map(x => x.id)])].sort(), hasDraft = {}, states = {}, stale = {};
  for (const id of wanted) {
    hasDraft[id] = existsSync(join(dir, `item.${id}.md`));
    states[id] = view.states?.[id] ?? view.states?.get?.(id);
    if (known.includes(id) && states[id] === 'ready' && !(id in intent.overlay)) stale[id] = staleOf(repo, view.all[id], ref);
  }
  readyItemChecks({t, stage, dir, wanted, known, hasDraft, states, overlay: intent.overlay, stale});
  checkApplicable(repo, wanted, id => intent.overlay[id] ?? view.all[id], ref, NOTHING_WRITTEN);
  return {ref, branch, wt, dir, started, intent, view, stage};
}

const replaceSectionBody = (text, heading, body) => !body ? text : text.replace(new RegExp(`(^## ${heading}\\n(?:> [^\\n]*\\n)*)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm'), (_, head) => `${head}${body.trim()}\n`);

function intentDraft(template, {ids, parsed, asked, modelsLine}) {
  const linesOf = field => ids.flatMap(id => String(parsed[id]?.[field] ?? '').split('\n').map(l => l.trimEnd()).filter(Boolean));
  const bulletsOf = field => {
    const ls = linesOf(field);
    return ls.length ? ls.map(l => l.startsWith('- ') ? l : `- ${l}`).join('\n') : '';
  };
  const purpose = ids.map(id => {
    const it = parsed[id], caps = (it?.capabilities ?? []).map(c => c.name).join(', ');
    const why = collapse(it?.why || it?.title || id);
    return `- ${caps ? `${caps}: ` : ''}${why}`;
  }).join('\n');
  const deltas = ids.flatMap(id => (parsed[id]?.capabilities ?? []).flatMap(c => c.noChange
    ? [`- ${c.name}: No requirement changes: ${c.why}`]
    : c.ops.map(op => `- ${c.name}: ${op.op} ${op.name}${op.n ? ` (R${op.n})` : ''} (${op.scenarios.length} scenario${op.scenarios.length === 1 ? '' : 's'})`))).join('\n');
  const deps = ids.flatMap(id => parsed[id]?.dependsNone ? [] : String(parsed[id]?.dependsText ?? '').split('\n').map(l => l.trim()).filter(l => l && !/^none$/i.test(l)));
  const followUps = ids.flatMap(id => String(parsed[id]?.followUps ?? '').split('\n').map(l => l.trim()).filter(l => l && !/^none$/i.test(l)));
  let out = String(template).replace(/^Items:.*$/m, `Items: ${ids.join(', ')}`);
  if (asked) out = FACTORS.reduce((s, f) => s.replace(new RegExp(`^${f[0].toUpperCase()}${f.slice(1)}: <.*$`, 'm'), () => `${f[0].toUpperCase()}${f.slice(1)}: ${asked[f].rating} (first guess): ${asked[f].reason}`), out);
  if (modelsLine) out = out.replace(/^Models:.*$/m, () => `Models: ${modelsLine}`);
  out = replaceSectionBody(out, 'Purpose', purpose);
  out = replaceSectionBody(out, 'What changes', bulletsOf('whatChanges'));
  out = replaceSectionBody(out, 'Definition of Done', bulletsOf('see'));
  out = replaceSectionBody(out, 'Not included', bulletsOf('notIncluded'));
  if (deps.length) out = replaceSectionBody(out, 'Depends on', deps.map(l => l.startsWith('- ') ? l : `- ${l}`).join('\n'));
  if (deltas) out = replaceSectionBody(out, 'Capability deltas', deltas);
  out = replaceSectionBody(out, 'Actions that need a yes', '- none: none known at intent');
  if (followUps.length) out = replaceSectionBody(out, 'Follow-ups taken up', followUps.map(l => l.startsWith('- ') ? l : `- ${l}`).join('\n'));
  return out;
}

export const draftPlan = (...a) => inCommand(() => draftPlanRun(...a));
function draftPlanRun(ctx, opts) {
  const {repo, kitRoot, env} = ctx, t = targetOf(opts.name, NOTHING_WRITTEN), wanted = itemsOf(opts);
  const {ref, dir, started, intent, view, stage} = readyToPlan(ctx, t, wanted), path = join(dir, 'change.md'), approvalPath = join(dir, 'plan-ledger.approval.md');
  draftPlanRefusal({t, path, exists: Boolean(resolveDraftIn(dir, t.name)), stage, rated: rated(started)});
  const records = Object.fromEntries(wanted.map(id => [id, intent.overlay[id] ?? view.all[id]]).filter(([, it]) => it));
  const parsed = Object.fromEntries(wanted.map(id => [id, records[id]?.parsed]).filter(([, p]) => p));
  const baseline = baselineOfItems(repo, records), authored = criteriaOf(parsed, wanted, baseline).filter(c => c.authored), missingBaseline = baselineProblems(parsed, wanted, baseline);
  const bases = wanted.map(id => `${id} at ${records[id]?.base && records[id].base !== 'none' ? shortRef(repo, records[id].base) : 'no recorded base'}`).join(', ');
  const locator = `Complete criteria: the item texts and the requirements at each recorded base (${bases}); ${missingBaseline.length ? `the baseline is missing, so ${missingBaseline[0].replace(/^How each scenario is shown: /, '')}` : 'only added, changed and removed scenarios are listed above, and the inputs list every criterion.'}`;
  const asked = rated(started) ? phaseOneRatingsOf(started) : null;
  const modelsLine = asked ? Object.entries(resolveModels({kitRoot, repo, env: env ?? {}, ratings: asked})).map(([role, r]) => `${role}=${r.profile ?? r.model}`).join(', ') : '';
  const gatesConfig = asked ? loadGatesConfig(repo, {kitRoot}).config : null;
  const capabilityDeltas = wanted.flatMap(id => (parsed[id]?.capabilities ?? []).filter(c => !c.noChange).map(c => c.name));
  const gateSnapshot = asked ? {files: [], capabilityDeltas, taskCount: Math.max(1, wanted.length), verify: 'command',
    ratings: {risk: asked.risk.rating, openness: asked.openness.rating, reach: asked.reach.rating}} : null;
  const fol = asked ? follows({risk: asked.risk.rating, openness: asked.openness.rating, reach: asked.reach.rating, kitText: kitTextOf(repo), gateSnapshot}, gatesConfig) : null;
  const holds = fol ? fol.holds : null;
  const intentBody = intentDraft(templateOf(kitRoot, 'plan', 'intent'), {ids: wanted, parsed, asked, modelsLine});
  const meaningTemplate = dueText(templateOf(kitRoot, 'plan', 'meaning'), entryDef(kitRoot, 'plan', 'meaning'), holds)
    .replace(/^\|.*<scenario>.*\|[ \t]*$/m, '| <item id> | <requirement name> | <scenario name> | <what the owner will see> |  |');
  // The tasks part holds the blocks its template makes due, by the gate-driven execution mode and template conditions.
  const execMode = fol?.gates?.byGate?.[5]?.mode ?? null;
  const whereDefault = asked?.risk?.rating === 'low' && asked?.openness?.rating === 'low' && (execMode === 'worker' || execMode === 'loop') ? 'Where: a worker' : null;
  const tasksTemplate = (x => whereDefault ? x.replace(/^Where: <.*>$/m, whereDefault) : x)(dueText(templateOf(kitRoot, 'plan', 'tasks'), entryDef(kitRoot, 'plan', 'tasks'), holds));
  const shared = sharedGuidance([]).map(l => `> ${l}`).join('\n');
  const text = `${intentBody.trimEnd()}\n\n${shared}\n${meaningDraft(meaningTemplate, wanted, authored, {locator}).trimEnd()}\n\n${tasksTemplate.replace(/^> Realizes: .*$/m, `> Realizes: copy the names exactly, separated by semicolons. The requirements of the items (an item that changes none is named by its id): ${realizableNames(parsed, wanted).join('; ') || 'none'}.`).trimEnd()}\n`;
  const approval = newEntry(kitRoot, 'plan-ledger', 'approval', {plan: t.name, action: 'planning', route: 'pending', date: today(), session: sessionOf(env), base: shortRef(repo, ref)});
  writeFileSync(path, text);
  writeFileSync(approvalPath, approval);
  updateStart(dir, cur => { const o = cur ?? started; return {...o, items: wanted, drafts: {...(o.drafts ?? {}), 'change.md': {path, sha1: sha1(text)}, 'plan-ledger.approval.md': {path: approvalPath, sha1: sha1(approval)}}}; });
  const enteringPhaseTwo = stage === 'intent' && !started.items?.length && !canStartPlanner(ctx.launcher) && wanted.every(id => !(id in intent.overlay));
  const card = enteringPhaseTwo ? `\n${phaseCard(load(kitRoot), kitRoot, {phase: 2, way: fol.way})}` : '';
  return {output: `draft: ${path}\nitems: ${wanted.join(', ')}\n${stageOf(repo, t) === 'meaning' ? `The plan's Meaning is written here, in the change's folder; nothing is committed on ${CHANGE_PREFIX}${t.name} until the owner says yes.` : "The plan's Meaning is written here; no branch or worktree exists until the owner says yes."} Check it: govkit route planning ${t.name} "plan written" --check\n${card}`, path};
}

const realOrResolve = p => { if (!p) return ''; try { return realpathSync(p); } catch { return resolve(p); } };
// Removes a place this call made: the worktree, its folder and the branch.
export function removePlace(repo, t, wt) {
  const primary = realOrResolve(primaryTop(repo)), target = realOrResolve(wt);
  if (!wt || !target || target === primary || primary.startsWith(target === sep ? target : target + sep)) {
    throw refuse('primary-checkout', 'stop', `refusing to remove primary checkout ${wt || '(empty)'}.`, NOTHING_WRITTEN);
  }
  git(repo, ['worktree', 'remove', '--force', wt], {soft: true});
  rmSync(wt, {recursive: true, force: true});
  git(repo, ['worktree', 'prune'], {soft: true});
  git(repo, ['branch', '-D', CHANGE_PREFIX + t.name], {soft: true});
}
// The change's place: its branch from the default branch, its folder (a worktree), the drafts moved there from the primary checkout with their start record,
// and its workspace. Callable before a plan exists; the start record carries no `approved`, so the change reads as at the meaning stage until the plan's yes.
// `record`: fields added to the start record. Returns {wt, newDir, record, ws}; on a failure nothing is left and the drafts are as they were.
export function makePlace(ctx, t, {dir, started, items, record: extra = {}, inSession = false}) {
  const {repo} = ctx, branch = CHANGE_PREFIX + t.name, wt = join(primaryTop(repo), worktreeDir(t.name));
  if (hasBranch(repo, t.name)) throw refuse('plan-exists', 'stop', `the branch ${branch} already exists.`, NOTHING_WRITTEN);
  if (folderTaken(wt)) throw refuse('plan-exists', 'stop', `the folder ${wt} already exists.`, NOTHING_WRITTEN);
  // The drafts as they will be in the worktree (read now, so that a draft that does not parse refuses before any write).
  const newDir = join(wt, draftsDir(t.name)), files = readdirSync(dir).filter(f => !f.startsWith('.start.')), moved = new Map();
  for (const f of files) {
    const text = readFileSync(join(dir, f), 'utf8');
    if (LEDGER_DRAFT.test(f)) { try { parseLedger(text); } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${f}: ${firstLine(e)}.`, NOTHING_WRITTEN); } }
    moved.set(f, text);
  }
  ensureExcluded(repo);
  let ok = false, created = false;   // created: this call made the branch and the worktree, so only then may it remove them
  try {
    git(repo, ['worktree', 'add', '-q', '--no-track', '-b', branch, wt, defaultOrHead(repo)]);
    created = true;
    ctx.afterWorktree?.(wt); readsChanged();
    mkdirSync(newDir, {recursive: true});
    const record = {...started, ...extra, ...(inSession ? {inSession: true} : {}), stage: 'meaning', head: commitOf(wt, 'HEAD'), items, drafts: {}};
    delete record.approved;
    for (const [f, text] of moved) {
      writeFileSync(join(newDir, f), text);
      record.drafts[f] = {...(started.drafts?.[f] ?? {sha1: null}), path: join(newDir, f)};   // same text, same sha1: touched stays touched
    }
    updateStart(newDir, () => record);
    ctx.afterDrafts?.(wt); readsChanged();
    ok = true;
    rmSync(dir, {recursive: true, force: true});
    if (inSession) bindContinuation(ctx, t, wt);
    return {wt, newDir, record, ws: inSession ? null : workspaceLine(ctx, {path: wt, title: t.name})};
  } catch (e) {
    if (ok) throw e;
    if (created) removePlace(repo, t, wt);
    if (e instanceof Refusal) throw e;
    throw refuse('open-failed', 'stop', `${firstLine(e)}; ${created ? 'the branch and the worktree were removed' : 'nothing was created'} and the drafts are as they were.`);
  }
}
