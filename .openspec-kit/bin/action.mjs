// The action commands' skeleton (C3b design D1, D2): `osgk <action> [<idea slug>]` starts or re-enters one of the four planning
// actions in the calling session; `osgk <action> --part <n>` prints one part of the card last made for this session. Everything
// specific to an action comes from framework.md. Names no harness: the session adapter does that.
// Usage: node bin/action.mjs <action> [<idea slug>] [--full] | <action> --part <n>
// Step 0 of each call: output piped to another program or sent to a file is refused output-cut (D10).
// Exit codes: 0 done; 1 refused (one line: code (recovery class): what and how to fix); 2 bad usage.
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {realpathSync, writeSync, rmSync, mkdtempSync, writeFileSync, existsSync, readFileSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {outputTarget, outputCutLine, samePlace} from './lib/output-check.mjs';
import {resolve} from 'node:path';
import {load, printedFacts} from './lib/framework.mjs';
import {renderCard} from './lib/render.mjs';
import {ownerTurnAfterAsk, askedOwner, caller, selfRecord, currentState, isReady, store, withHostCache, handsOff, ownWorkspace, projectFor} from './lib/session-adapter.mjs';
import {labelText, sessionName, ownerProblem} from './lib/label.mjs';
import {givenFromFile, recordEntries} from './lib/given.mjs';
import {deliver, partOf, cardCheck} from './lib/delivery.mjs';
import {ledgerOf} from './lib/dispatch.mjs';
import {ACTIONS, CHANGE_ACTIONS, DISPATCHED, labelCheck, admit, plannerLookup, placement, lineageOf} from './lib/action-admission.mjs';
import {planCommitOf} from './lib/change-start.mjs';
import {admitChange, openItemsChange, linesUnresolved, planProgress, runBlockChange, admitReview, reviewCoverage, passOrHold, acceptancePreview} from './lib/change-start.mjs';
import {readiness, trailer as readinessTrailer} from './lib/readiness.mjs';
import {stripFiles} from './lib/whitespace.mjs';
import {ownSessions, unitFileMissing, admitExecute, reviewedPlanRefusal, reviewedDeliveryRefusal, executionBlock, executionDirection, directionPair, tick, unitTasks, unitPacket, followUpCheck, renderPacket, unitReturn, applyFold, draftedEntries, verified, rel as relOf, dirtCheck, scopeCheck, claimedInEvidence} from './lib/execute.mjs';
import {readTasks} from './lib/chain.mjs';
import {runBlock, decidedOptions, openItems, factSlots, fillSlots, baseOf, qualifiedDefault} from './lib/action-start.mjs';
import {findSessions, doReturn, startRun, readSession, startedUnnamed} from './session.mjs';
import {admitDelivery, deliveryBlock} from './lib/review-delivery.mjs';
import {admitComplete, completeBlock} from './lib/complete.mjs';
import {runStep, runAll, completionStatus, archiveState, prepareArchivedBlocked, acceptedYes, carryAcceptance, blockerCheck} from './lib/complete-steps.mjs';
import {archivedRoute, notAcceptedCheck, completionDefault, isCompletionCommit, draftedCompletion, plannerRefs} from './lib/complete-route.mjs';
import {admitDispose, disposeBlock, disposeCheck, openLines, recordComputed, recordOwnUnit, STOPS_EXECUTION, ledgerFile, committedLedger, readFileOr, ownerDirectionBlock, writeOwnerDirection} from './lib/dispose.mjs';
import {runStop} from './execution-stop.mjs';
import {ledgerQuery} from './lib/ledger.mjs';
import {claimPlanner, TargetBusy, routeLeadsTo, recoveryOf} from './lib/session-ops.mjs';
// Whether a planner session of the target, open or closed, records the entry `key` as the one it was started for (Sb D1).
export const freshUsed = (target, find) => key => find(target).sessions.some(s => s.profile === 'planner' && s.freshFor === key);
import {decide, prepare, message, commit, prepareChange, commitChange, fillBecame, changeRecordsMissing, becameUnconfirmed, recordCall, routeCommits} from './lib/route.mjs';
import {worktreeVerify, worktreePlace} from './lib/change-place.mjs';
import {preflight} from './openspec-preflight.mjs';
import {approvalCommit} from './lib/chain.mjs';
import {contextOf, contextLedgers} from './lib/action-admission.mjs';
import {packetOf, unitFile, planUnits, unitReports, fold} from './lib/research-units.mjs';
import {readAt, git, draftPaths, revParse} from './lib/git-store.mjs';
import {integratedTree} from './lib/integrated-tree.mjs';
import {spawnSync} from 'node:child_process';
import {sameButDirection} from './lib/execution-direction.mjs';
import {traceGaps} from './lib/trace-table.mjs';
import {didYouMean} from './lib/suggest.mjs';
import {listFollowUps, addFollowUp, doneFollowUp} from './lib/follow-ups.mjs';
import {sectionLines, body as bodyOf, parseRecord, get as getH, numberOf as numOf, setHeader, serializeRecord} from './lib/records.mjs';
import {headerFromLabel, evidenceDefaults} from './record.mjs';
import {appendEntry, catalogue} from './lib/records.mjs';
import {ideasRead, resolveTarget} from './lib/state.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
const USAGE = 'usage: osgk <action> [<idea slug> | <change name>] [--full] [--owner "<owner\'s words>"] [--owner-message-file <file>] | research.execute <idea slug> --unit <name> | execute.worker <change name> --unit <task[,task…]> | change.execute <change name> (--tick <task> | --done <task> --body-file <path|-> | --status) | change.complete [<change name>] (--run [--judged] | --status | --step <step label> [--apply]) | <action> --part <n> | <action> --route "<route name>" [--decided <step>=<answer> …] [--change <name>] [--approval "<owner\'s words>"] [--reset fresh --reason "<text>"] [--to "<idea <slug>|change <name>>" --entry <action>] [--where here|apart] | review.dispose [<change name> | --idea <idea slug>] (--help prints this)';
const ROUTE_OPTIONS = ['--route', '--decided', '--change', '--approval', '--to', '--entry', '--where', '--reset', '--reason'];
export class Refusal extends Error { constructor(line, code = 1) { super(line); this.exit = code; } }
const today = () => new Date().toISOString().slice(0, 10);

// The routes of an action as the card lists them: F's routes, and the two preamble routes when the action has none of its own.
export function routesOf(a) {
  const rs = [...a.routes];
  if (!rs.some(r => r.kind === 'blocked')) rs.push({name: 'blocked', kind: 'blocked', to: 'review.dispose', decided: []});
  if (!rs.some(r => r.name === 'findings')) rs.push({name: 'findings', kind: 're-route', to: 'review.dispose', decided: []});
  return rs;
}

// A start (D2). opts: {action, slug, full, cwd, env, me, find}. Returns {output, delivery, label, replaced}.
// C4 D7: review.worker runs in a reviewer session, which has no shell; its card is the packet's first part, and the dispatch
// takes its return route on the worker's behalf.
export const reviewerOnly = action => `reviewer-only (stop): ${action} is worked only inside an isolated reviewer session, which has no shell and runs no command. Its card is the first part of the packet that osgk ${DISPATCHED[action]} builds, and the dispatch takes its return route when it collects the result. Run osgk ${DISPATCHED[action]} <name> from review.planning instead.`;
export function start({action, slug, target: given = null, full = false, unit = null, owner = null, ownerMessageFile = null, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me), launch = {startRun}}) {
  // C4 D1: the target is `idea <slug>` or `change <name>`; an action of CHANGE_ACTIONS takes a change
  if (DISPATCHED[action]) throw new Refusal(reviewerOnly(action));
  const tg = given ?? (CHANGE_ACTIONS.includes(action) || action === 'review.dispose' ? `change ${slug}` : `idea ${slug}`);   // C6 D6: review.dispose takes a change, or an idea by --idea
  if (tg.startsWith('change ')) return startChange({action, name: tg.slice(7), full, unit, owner, ownerMessageFile, cwd, env, me, find, launch});
  if (tg.startsWith('idea ')) slug = tg.slice(5);   // C6 D6: a route from a change to an idea action names the origin idea by its target
  // 1. the caller
  if (!me.reference) throw new Refusal(`no-session (stop): ${action} runs inside an agent session, because an action needs a label and a label needs a session. To print a card outside a session use node bin/render.mjs ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), target = `idea ${slug}`;
  const {state} = currentState(me, env), label = state?.label ?? null;
  // 2. the label check: a label for the idea or for a change its origin entry names is one target (C4 D1, the lineage)
  const lin = lineageOf(placement(cwd).primary ?? null, target);
  const lc = labelCheck(label, {action, target, lineage: lin.names});
  if (!lc.ok) throw new Refusal(lc.message);
  // 2a. the owner's direction (R2a D3): a start from no label needs the owner's words; a session labelled for the target keeps its own
  const direction = label?.mode === 'GOVERNED' && lin.names.includes(label.target) ? label.direction ?? null : label ? null : owner ?? state?.pendingDirection ?? null;
  if (!label && !direction) throw new Refusal(`needs-direction (owner-action): this session has no label, so starting ${action} needs the owner's direction in their own words: --owner "<words>". Nothing was written.`);
  // 3. admission
  const worked = label?.mode === 'GOVERNED' && lin.names.includes(label.target);
  // C4 D11: a re-entry of change.propose from the worktree of a change the idea's lineage names is admitted there
  const branch = placement(cwd).branch, here = action === 'change.propose' ? lin.names.find(n => n.startsWith('change ') && branch === `change/${n.slice(7)}`)?.slice(7) ?? null : null;
  const ad = admit({cwd, action, slug, change: here, contextField: a.fields.Context, worked, leadsTo: r => routeLeadsTo('review.dispose', r), used: freshUsed(target, find),
    ...(state?.directionToCheck && direction ? {direction: {text: direction, target}} : {})});
  if (!ad.ok) throw new Refusal(ad.message);
  const dsp = action === 'review.dispose' ? admitDispose(ad.place.primary, target) : null;   // C6 D6: no-open-lines
  if (dsp && !dsp.ok) throw new Refusal(dsp.message);
  // research.execute (Sb D2): the unit's packet from the drafted plan entry in the primary checkout, never reconstructed
  const isPlannerAction = (String(a.fields.Profile ?? '').trim() || 'planner') === 'planner';
  let packet = null;
  if (action === 'research.execute') {
    unit = unit ?? state?.unit ?? null;
    if (!unit) throw new Refusal(`missing-option (retry-safe): research.execute needs --unit <name>, the plan's unit it answers. Nothing was written.`);
    const pk = packetOf(ad.place.primary, slug, unit);
    if (!pk.ok) throw new Refusal(`packet-missing (stop): ${pk.why}. The packet is never reconstructed from context: idea.research drafts it at plan-questions. Nothing was written.`);
    packet = pk.unit;
  }
  // 4-5. the planner-session lookup and the label, under the target lock for a planner action (Sb D3): the lock is released
  // once the label's request and its harness copy are both written, which is what `find` reads (Sb task 1.2).
  const next = {mode: 'GOVERNED', target, action, ...(direction ? {direction} : {})}, profile = state?.profile ?? (String(a.fields.Profile ?? '').trim() || 'planner');
  const name = sessionName(next, profile);
  const claim = () => {
    if (isPlannerAction) {   // Sb D2: an action whose Profile is not planner skips the planner lookup and the target lock
      const pl = plannerLookup(target, me.reference, find, {lineage: lin});
      if (!pl.ok) throw new Refusal(pl.message);
      const ho = !label && profile === 'planner' ? handOff({action, target, me, env, cwd, primary: ad.place.primary, lin, words: direction, ownerMessageFile, launch}) : null;
      if (ho) return {handoff: ho};
    }
    if (!isReady(me.reference, env)) throw new Refusal('session-store-missing (stop): the session has no label store loaded (no ready file); start the session in a project where the kit is installed');
    return store(me, {label: next, profile, startedBy: state?.startedBy ?? null, name, ...(state?.replaces ? {replaces: state.replaces} : {}), ...(state?.freshFor ? {freshFor: state.freshFor} : {}), ...(state?.handedOff ? {handedOff: true} : {}),   // 3.7b Finding 2
      ...(state?.pendingContext ? {pendingContext: state.pendingContext} : {}), ...(direction && !(label?.direction) ? {pendingDirection: direction} : state?.pendingDirection ? {pendingDirection: state.pendingDirection} : {}), ...(unit ? {unit} : state?.unit !== undefined ? {unit: state.unit} : {})}, {name, env});
  };
  let warning, handoff;
  try { ({warning, handoff} = profile === 'planner' && isPlannerAction ? claimPlanner(ad.place.primary, target, claim, {env}) : claim()); }
  catch (e) { if (e instanceof TargetBusy) throw new Refusal(e.message); throw e; }
  if (handoff) return handoff;
  // 6. the helpers
  const repo = ad.place.primary, def = qualifiedDefault(repo), base = baseOf(repo, def.ref);
  const held = givenFromFile(me.file);
  const heldIds = full ? [] : Object.keys(held.rules).filter(id => held.rules[id] === 'held' && doc.rules.some(r => r.id === id));
  const oi = openItems(repo, {action, slug, defaultRef: def.ref});
  // C6 D6: review.dispose's ledger.open-items is the open lines with their source kept apart and their records
  const facts = {...factSlots(repo, {printed: printedFacts(doc, a).filter(f => !(dsp && f === 'ledger.open-items')), slug, env, defaultRef: def.ref}), ...(dsp ? {'ledger.open-items': disposeBlock(repo, dsp, {env, self: selfRecord(me, undefined, env)})} : {})};
  // 7. the card
  const card = fillSlots(renderCard(doc, action, join(KIT, 'templates'), {given: heldIds, full}), {openItemsText: oi.text, facts});
  const routes = routesOf(a), dec = decidedOptions(routes);
  const packetText = (packet ? `\n\n## The packet: unit ${packet.name}\n\nFrom the drafted plan entry in ${join(repo, `ideas/${slug}/research.md`)}. Draft one report entry for each question, with its outcome (answered, stopped at the budget, blocked, or owner question with the question), in ${join(repo, unitFile(slug, packet.name))}: \`./osgk record-header --file ${unitFile(slug, packet.name)} --record research --kind report …\`. Follow-ups go through \`./osgk follow-up add\`. Then: \`./osgk research.execute --route return\`.\n\n${packet.packet}` : '');
  const make = line => card.replace('<!-- slot: run block -->', () => runBlock({action, slug, label: next, replaced: label ? labelText(label).replace(/\n/g, ' · ') : 'no label', reference: me.reference, date: today(), base, primary: repo, routes, decidedOptions: dec, deliveryLine: line}) + packetText);
  const d = deliver({reference: me.reference, action, make, env});
  const pre = [`label replaced: ${label ? labelText(label).replace(/\n/g, ' · ') : 'no label'}`, ...(warning ? [warning] : []), ...(def.note ? [def.note] : []), ...(held.note && !full ? [held.note] : [])];
  return {output: `${pre.join('\n')}\n${d.output}`, delivery: d, label: next, replaced: label, held: heldIds, openItems: oi, facts};
}

// A change target's start (C4 D1): the lineage's label check, D1's admission, the lookup and the label under the lineage's
// lock, then the card with the change's run block, open items and facts. Commits nothing (G4).
export function startChange({action, name, full = false, unit = null, owner = null, ownerMessageFile = null, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me), launch = {startRun}}) {
  if (!me.reference) throw new Refusal(`no-session (stop): ${action} runs inside an agent session, because an action needs a label and a label needs a session. To print a card outside a session use node bin/render.mjs ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), target = `change ${name}`;
  const place = placement(cwd);
  if (!place.top) throw new Refusal(`not-a-checkout (stop): ${cwd} is not in a Git checkout. Run the command from the change's worktree.`);
  const {state} = currentState(me, env), label = state?.label ?? null, lin = lineageOf(place.primary, target);
  const lc = labelCheck(label, {action, target, lineage: lin.names});
  if (!lc.ok) throw new Refusal(lc.message);
  // C5 D4: execute.worker's unit comes from --unit or the stored state; its packet from the worktree's plan, never reconstructed
  if (action === 'execute.worker' && state?.profile !== 'worker') throw new Refusal(workerOnly(name));   // R2b D4: in-session work stays in change.execute
  if (action === 'execute.worker') { unit = unit ?? state?.unit ?? null; if (!unit) throw new Refusal(unitTasks(null, name, '').message); }
  const doneProfile = action === 'change.complete' ? (state?.profile ?? 'planner') : null;
  const ad = action === 'change.complete' ? admitComplete({place, name, env}) : admitChange({place, action, name, env, after: ['change.execute', 'execute.worker'].includes(action) ? o => admitExecute({...o, name}) : null});   // C6 D1
  if (!ad.ok) throw new Refusal(ad.message);
  const carried = action === 'change.complete' && doneProfile === 'planner' ? carryAcceptance({wt: ad.wt, name, delivery: ad.delivery}) : null;   // task 7.1: the one site
  const acc = doneProfile === 'worker' ? acceptedYes(ad.wt, name, ad.delivery) : null;   // K2 D9 item 7: the worker only after the yes
  if (doneProfile === 'worker' && !acc) throw new Refusal(`no-acceptance (retry-safe): this worker session runs change.complete only after the owner's yes: no acceptance entry with approved: yes names the delivery commit ${String(ad.delivery).slice(0, 9)}. Acceptance is the planner session's (owner-acceptance). Nothing was written.`);
  const dsp = action === 'review.dispose' ? admitDispose(place.primary, target) : null;   // C6 D6: no-open-lines
  if (dsp && !dsp.ok) throw new Refusal(dsp.message);
  const pk = action === 'execute.worker' ? unitPacket(ad.wt, name, unit) : null;
  if (pk && !pk.ok) throw new Refusal(pk.message);
  const rv = action === 'review.planning' ? admitReview({repo: place.primary, wt: ad.wt, name, tip: ad.tip}) : null;   // C4 D5
  if (rv && !rv.ok) throw new Refusal(rv.message);
  const dv = action === 'review.delivery' ? admitDelivery({repo: place.primary, wt: ad.wt, name, tip: ad.tip}) : null;   // C5 D8
  if (dv && !dv.ok) throw new Refusal(dv.message);
  const next = {mode: 'GOVERNED', target, action, ...(label?.direction ? {direction: label.direction} : {})}, profile = state?.profile ?? (String(a.fields.Profile ?? '').trim() || 'planner');
  const sname = sessionName(next, profile);
  const claim = () => {
    if (profile === 'planner') {   // C5 D2: an executor or worker session runs beside the open planner session
      const pl = plannerLookup(target, me.reference, find, {lineage: lin});
      if (!pl.ok) throw new Refusal(pl.message);
      const ho = !label ? handOff({action, target, me, env, cwd, primary: place.primary, lin, words: owner, ownerMessageFile, launch}) : null;
      if (ho) return {handoff: ho};
    }
    if (!isReady(me.reference, env)) throw new Refusal('session-store-missing (stop): the session has no label store loaded (no ready file); start the session in a project where the kit is installed');
    const {label: _l, name: _n, ...kept} = state ?? {};   // the profile and the stored state stay (G8)
    return store(me, {...kept, label: next, profile, startedBy: state?.startedBy ?? null, name: sname, ...(pk ? {unit: pk.ids.join(',')} : {})}, {name: sname, env, ...(profile === 'planner' && label?.target?.startsWith('idea ') ? {prev: label} : {})});   // task 3.6a item 3: prev only for a planner's idea-to-change move, which renames its workspace
  };
  let warning, handoff;
  try { ({warning, handoff} = profile === 'planner' ? claimPlanner(place.primary, target, claim, {env}) : claim()); }
  catch (e) { if (e instanceof TargetBusy) throw new Refusal(e.message); throw e; }
  if (handoff) return handoff;
  const repo = place.primary, def = action === 'change.complete' ? completionDefault(repo) : qualifiedDefault(repo), base = ad.tip;
  const held = givenFromFile(me.file);
  const heldIds = full ? [] : Object.keys(held.rules).filter(id => held.rules[id] === 'held' && doc.rules.some(r => r.id === id));
  const oi = openItemsChange(repo, {action, name, wt: ad.wt, tip: ad.tip});
  const printed = printedFacts(doc, a);
  const facts = {...factSlots(ad.wt, {printed: printed.filter(f => !['plan.progress', 'review.coverage'].includes(f) && !(dsp && f === 'ledger.open-items')), slug: lin.idea, env, defaultRef: def.ref}),
    ...(dsp ? {'ledger.open-items': disposeBlock(repo, dsp, {wt: ad.wt, env, self: selfRecord(me, undefined, env)})} : {}),   // C6 D6   // the project's context read where the change's openspec/ is
    ...(printed.includes('plan.progress') ? {'plan.progress': planProgress(ad.wt, name, env)} : {}),
    ...(printed.includes('review.coverage') ? {'review.coverage': reviewCoverage(repo, ad.tip, name)} : {})};
  const card = fillSlots(renderCard(doc, action, join(KIT, 'templates'), {given: heldIds, full}), {openItemsText: oi.text, facts});
  const routes = routesOf(a), was = label ? labelText(label).replace(/\n/g, ' · ') : 'no label';
  const make = line => card.replace('<!-- slot: run block -->', () => runBlockChange({action, name, label: next, replaced: was, reference: me.reference, date: today(), base, primary: repo, wt: ad.wt, status: ad.status, routes, deliveryLine: line, defaultRef: def.ref, review: rv ? {...rv, coverage: reviewCoverage(repo, ad.tip, name)} : ad.more ? {plan: ad.more.plan, readiness: planCommitOf(repo, name)?.readiness ?? 'none'} : null,
    execution: action === 'change.complete' ? `${carried ? `carried the owner's acceptance forward: wrote acceptance entry ${carried.carried} (from entry ${carried.from}) for the new delivery commit; review entry ${carried.review} names no invalidated accepted claim. The owner is not asked again at owner-acceptance, and you copy nothing.\n` : ''}${completeBlock({repo, wt: ad.wt, name, ad, defaultRef: def.ref, env})}\n${acc ? `acceptance stop skipped in this worker session: acceptance entry ${numOf(acc)} records the owner's yes.\nrun from ${ad.wt}: every step and route below runs there.\nwhen the route stops or finishes, osgk session return the report (or the stop with its question) to the planner; never ask the owner.\nthe worker never closes itself (no osgk session close): after osgk session return, wait for the planner's answer or close.\n${workerNext(ad.wt, name, repo)}` : `after the owner's yes at owner-acceptance, start the completion worker: ${handOn(name, repo)}\nthe worker runs the steps and the archived route; the planner session does not.`}` : dv ? deliveryBlock({repo, wt: ad.wt, name, tip: ad.tip, baseline: dv.baseline, me: me.reference, defaultRef: def.ref, env}) : action === 'change.write' ? ownerDirectionBlock(ad.wt, name, writeOwnerDirection(ad.wt, name)) : action === 'change.execute' ? executionBlock({repo, wt: ad.wt, name, tip: ad.tip, plan: ad.more.plan, plans: ad.more.plans, env, sessions: () => find(target).sessions, defaultRef: def.ref, recordOf: ref => { try { const r = readSession(ref, me, env).record; return typeof r === 'string' && r.startsWith('/') ? r : null; } catch { return null; } }}) : null}) + (pk ? `\n\n${renderPacket(pk, {name})}` : ''));
  const d = deliver({reference: me.reference, action, make, env});
  const pre = [`label replaced: ${was}`, `label now: ${labelText(next).replace(/\n/g, ' · ')}`, ...(warning ? [warning] : []), ...(def.note ? [def.note] : []), ...(held.note && !full ? [held.note] : [])];
  return {output: `${pre.join('\n')}\n${d.output}`, delivery: d, label: next, replaced: label, held: heldIds, openItems: oi, facts, worktree: ad.wt};
}

// D10: under the adapter that hands off, an unlabelled session's planner action runs in a planner session in the target's own workspace. Called under
// the target lock after the planner lookup, in place of the label store. Returns null (the caller's workspace is the target's own:
// it becomes the planner in place, or another adapter) or {output, handoff} (the planner was launched; the caller stores nothing).
// Refuses, writing nothing, when the workspace cannot be told, the message file is missing, or the launch is refused or uncertain.
export const HANDOFF_DIRECTION_LIMIT = 300;   // 3.7b Finding 5: the bound on a direction taken from the owner's message
export function handOff({action, target, me, env, cwd, primary, lin, words, ownerMessageFile, launch}) {
  if (!handsOff(me)) return null;
  const titles = lin.names.flatMap(n => n.startsWith('change ') ? [n, `${n} · worktree`] : [n]);
  const folders = [primary, ...lin.names.filter(n => n.startsWith('change ')).map(n => worktreePlace(primary, n.slice(7)))];
  const prj = projectFor(primary, env, {make: false});
  const own = ownWorkspace(me.reference, {titles, folders, project: prj.ok ? prj.name : null}, env);   // no project: no workspace is the target's own
  if (own.unknown) throw new Refusal(`workspace-unknown (owner-action): ${own.unknown}. An unlabelled session hands ${action} for ${target} to a planner session in the target's own workspace, and this session's workspace cannot be told. Nothing was written. Fix: run ${action} from a session the harness lists in a workspace (one the owner opened there), or, after the owner's yes, label this session in place with osgk session-label set and run it again.`);   // 3.7b Finding 4
  if (own.own) return null;
  const retry = 'Nothing was written; retry with the same owner message.';
  if (!ownerMessageFile) throw new Refusal(`missing-option (retry-safe): this session's workspace (${own.workspace.name ?? own.workspace.id}) is not ${target}'s own, so ${action} is handed to a new planner session, which needs the owner's message word for word: write it to a file under ~/.cache/osgk/handoff/ and pass --owner-message-file <file>. ${retry}`);
  let text; try { text = readFileSync(resolve(cwd, ownerMessageFile), 'utf8'); } catch { throw new Refusal(`missing-option (retry-safe): --owner-message-file ${ownerMessageFile} cannot be read. ${retry}`); }
  if (!text.trim()) throw new Refusal(`missing-option (retry-safe): --owner-message-file ${ownerMessageFile} is empty. ${retry}`);
  const direction = String(words ?? '').trim() || text.replace(/\s+/g, ' ').trim();
  // 3.7b Finding 5: a direction taken from the message is the owner's words, checked as --owner is and bounded
  if (!String(words ?? '').trim()) { const bad = ownerProblem(direction) ?? (direction.length > HANDOFF_DIRECTION_LIMIT ? `is longer than ${HANDOFF_DIRECTION_LIMIT} characters` : null);
    if (bad) throw new Refusal(`missing-option (retry-safe): the owner's message, taken as the planner's direction, ${bad}; pass --owner "<the owner's words, one line>" as well. ${retry}`); }
  const {r} = launch.startRun(['--profile', 'planner', '--target', target, '--action', action, '--task-file', resolve(cwd, ownerMessageFile), '--task-by', 'owner',
    '--covered-by', `${action} entered for ${target}`], {env, cwd, ownerDirection: direction});
  if (r.result === 'uncertain') throw new Refusal(`launch-uncertain (stop): the planner session for ${target} may have started (marker ${r.marker ?? 'none'}, reference ${r.reference ?? 'unknown'}): ${r.detail ?? ''}. Do not retry: check it with osgk session read ${r.reference ?? '<reference>'}; a later start finds it through the planner lookup. Nothing was written here.`);
  // a session that is already the target's planner (its own commits name the target) continues in place: no second planner, no overlap with itself
  if (r.result === 'exists' && r.reference && r.reference === me.reference) return null;
  if (r.result !== 'started') throw new Refusal([`handoff-refused (stop): the planner session for ${target} was not started (${r.result}). ${retry}`,
    ...(r.problems ?? []).map(x => typeof x === 'string' ? x : `${x.code} (${recoveryOf(x.code)}): ${x.fix}`), ...(r.result === 'exists' ? [`${target} already has a planner session: ${r.reference}`] : [])].join('\n'));
  return {output: `handed on: ${action} for ${target} continues in planner session ${r.reference} (${r.name}) in workspace ${target} (${r.workspace}), on ${r.pair}. Your turn ends: tell the owner, and do not start it here.`, handoff: r, label: null};
}

// The checks a route runs after its drafts are prepared and before any write (C4 D2): `<action>/<route>` → fn({repo, wt, name,
// files, env}) returning null (go on, no trailer), {trailer} (go on, the trailer added to the commit) or {refusal} (nothing is
// written). Generic, so that later routes may name their own; only `plan written` has one.
export const BEFORE_COMMIT = {
  'change.write/plan written': ({repo, wt, name, files, tip, env}) => {
    // the design's Execution direction section is change.write's (C5 design D14); the rest of the design and the proposal are frozen
    const apc = approvalCommit(repo, name, `refs/heads/change/${name}`), dp = `openspec/changes/${name}/design.md`;
    const directionOnly = f => f.path === dp && apc && sameButDirection(existsSync(join(wt, dp)) ? readFileSync(join(wt, dp), 'utf8') : null, readAt(repo, apc, dp));
    const frozen = files.filter(f => [`openspec/changes/${name}/proposal.md`, dp].includes(f.path) && !directionOnly(f)).map(f => f.path);
    if (frozen.length) return {refusal: `meaning-edited (stop): ${frozen.join(' and ')} changed in the worktree since the approval commit. The proposal and design are frozen, but for the design's Execution direction section: what undermines them leaves through the meaning check (meaning-still-holds), not through an edit here. Nothing was committed.`};
    const lu = linesUnresolved({wt, name, pasted: openItemsChange(repo, {action: 'change.write', name, wt, tip}).lines});
    if (lu) return {refusal: lu};
    const r = readiness({repo, wt, name, env});
    if (!r.ok) return {refusal: [`plan-not-ready (retry-safe): plan-readiness found ${r.lines.length} failure${r.lines.length === 1 ? '' : 's'}; go back to write-plan, fix each, and run the route again. Nothing was committed.`, ...r.lines.map(l => `- ${l}`)].join('\n')};
    return {trailer: readinessTrailer(r)};
  },
  // C4 D9: lines-open, no-approval; the trailer Osgk-Authority
  'review.planning/plan passed': o => { const drafted = ledgerOf(o.wt, o.name).drafted; return planOnlyLedger(o) ?? reviewedPlanRefusal({...o, drafted}) ?? passOrHold({...o, drafted}); },
  'review.planning/hold': o => planOnlyLedger(o) ?? passOrHold({...o, drafted: ledgerOf(o.wt, o.name).drafted}),
  // C5 D8: review.delivery's routes commit the change ledger only; the delivery under review is the delivery commit's
  'review.delivery/delivery passed': o => ledgerOnly(o, 'review.delivery', 'the delivery commit\'s: route the change back through change.execute') ?? reviewedDeliveryRefusal({...o, drafted: ledgerOf(o.wt, o.name).drafted}),
  'review.delivery/findings': o => ledgerOnly(o, 'review.delivery', 'the delivery commit\'s: route the change back through change.execute'),
  'review.delivery/blocked': o => ledgerOnly(o, 'review.delivery', 'the delivery commit\'s: route the change back through change.execute'),
  // C6 D1: not accepted commits the acceptance entry and the review entry with the open line
  'change.complete/not accepted': o => notAcceptedCheck(o),
};
function ledgerOnly({name, files}, action, under) {
  const other = files.map(f => f.path).filter(f => f !== `openspec/changes/${name}/ledger.md`);
  return other.length ? {refusal: `delivery-moved (stop): this route would commit ${other.join(', ')}; a route of ${action} changes only the change ledger. The delivery under review is ${under}. Nothing was committed.`} : null;
}
// C4 D16 item 5: the routes of review.planning commit the change ledger only, as admission allows.
function planOnlyLedger({name, files}) {
  const other = files.map(f => f.path).filter(f => f !== `openspec/changes/${name}/ledger.md`);
  return other.length ? {refusal: `plan-moved (stop): this route would commit ${other.join(', ')}; a route of review.planning changes only the change ledger. The plan under review is the plan commit's: route the change back through change.write. Nothing was committed.`} : null;
}
// What a route prints after its commit (C4 D9): the acceptance preview of `plan passed` and `hold`.
export const AFTER_COMMIT = {
  'review.planning/plan passed': ({repo, commit, name}) => acceptancePreview(repo, commit, name),
  'review.planning/hold': ({repo, commit, name}) => acceptancePreview(repo, commit, name),
};
// The last line of the route's output (C4 D16 item 1): the preview is relayed and the reply ends.
const RELAY = 'Relay the acceptance preview above to the owner as printed, with the tasks\' independence notes, and end your reply with no question.';
// C5 D9: plan passed's relay line by where execution runs.
export const RELAY_WHERE = {
  apart: `${RELAY} Execution runs in the executor session started above.`,
  here: 'Relay the acceptance preview above to the owner as printed, with the tasks\' independence notes; then carry out change.execute below in this session.',
};
// C5 D9: a review entry records an isolated review unless its Isolation section's first line says in context or none. Returns
// the line that records it, or null. The drafted review.planning entry is read, else the newest committed one.
// C5 D9: tasks done needs every task ticked and a drafted entry of the tests run before the commit (kind evidence, task none).
// The accepted or narrowed lines of a disposition entry, by their of value (e.g. "review 3 line 1").
const reworkLines = d => { const out = []; for (const sec of bodyOf(d).split(/\n(?=### )/).slice(1)) { const of = (sec.match(/^of: (.+)$/m) ?? [])[1], disp = (sec.match(/^- \*\*Disposition\*\*: ?(.*)$/m) ?? [])[1] ?? ''; if (of && /^(accepted|narrowed)\b/i.test(disp.trim())) out.push(of.trim()); } return out; };
// R2b D4: a task of a unit handed to a worker session of this execution has its evidence entry drafted by that worker (or a
// replacement worker for the unit); another session's drafted entry for it refuses tasks done, unless the worker stopped without a
// return and the entry records the unit blocked. A worker of this execution: one whose entries are not already committed at HEAD.
export function unitTakenCheck(wt, name, sessions = []) {
  sessions = ownSessions(sessions, name);
  const F = `openspec/changes/${name}`, committed = new Set();
  for (const f of ['ledger.md']) { try { for (const e of parseRecord(git(wt, ['cat-file', 'blob', `HEAD:${F}/${f}`], {soft: true}) ?? '').entries) committed.add(String(getH(e, 'session') ?? '').trim()); } catch { /* none */ } }
  const workers = sessions.filter(s => s.profile === 'worker' && s.unit && !committed.has(s.reference)), unitOf = s => String(s.unit).split(',').map(x => x.trim());
  if (!workers.length) return null;
  const atHead = new Set(); try { for (const e of parseRecord(git(wt, ['cat-file', 'blob', `HEAD:${F}/ledger.md`], {soft: true}) ?? '').entries) atHead.add(numOf(e)); } catch { /* none */ }
  const drafted = draftedEntries(wt, name).filter(d => !(d.where === 'ledger.md' && atHead.has(d.number)));
  const bad = [];
  for (const w of workers) for (const t of unitOf(w)) for (const d of drafted.filter(d => d.task === t && d.session && d.session !== w.reference)) {
    if (workers.some(o => o.reference === d.session && unitOf(o).includes(t))) continue;   // a replacement worker for the unit
    const stopped = w.state !== 'running' && !drafted.some(x => x.task === t && x.session === w.reference);
    if (stopped && /^(blocked|partly done)$/.test(d.outcome)) continue;   // the worker stopped without a return; the unit recorded blocked
    bad.push(`task ${t} (entry ${d.number} in ${d.where}, session ${d.session}; unit handed to worker ${w.reference})`);
  }
  return bad.length ? `unit-taken-by-caller (stop): ${bad.join('; ')}: a unit handed to a worker session is drafted by that worker, and its return is read from its unit file; the entry was drafted in another session. Restore the worker's own entry, or record the unit blocked if the worker stopped without returning. Nothing was committed.` : null;
}
export function tasksDoneCheck(wt, name, sessions = []) {
  const taken = unitTakenCheck(wt, name, sessions);
  if (taken) return taken;
  const gone = unitFileMissing(wt, name, sessions);
  if (gone) return gone;
  const F = join(wt, `openspec/changes/${name}`);
  let t = ''; try { t = readFileSync(join(F, 'tasks.md'), 'utf8'); } catch { /* none */ }
  const open = readTasks(t).filter(x => !x.done).map(x => x.id);
  if (open.length) return `tasks-open (retry-safe): task${open.length === 1 ? '' : 's'} ${open.join(', ')} ${open.length === 1 ? 'is' : 'are'} not ticked. tasks done is taken when every task is verified and ticked (osgk change.execute ${name} --tick <task>); otherwise take blocked. Nothing was committed.`;
  // R2b 8.11 (runs u-2 and c-2: ticks made by editing tasks.md were accepted): a task ticked since HEAD needs what `--tick`
  // requires, a drafted evidence entry for it whose Verification begins with "pass"
  const tickedAtHead = new Set(readTasks(git(wt, ['cat-file', 'blob', `HEAD:openspec/changes/${name}/tasks.md`], {soft: true}) ?? '').filter(x => x.done).map(x => x.id));
  const ds = draftedEntries(wt, name), unverified = readTasks(t).filter(x => x.done && !tickedAtHead.has(x.id) && !ds.some(d => d.task === x.id && verified(d))).map(x => x.id);
  if (unverified.length) return `tick-unverified (retry-safe): task${unverified.length === 1 ? '' : 's'} ${unverified.join(', ')} ${unverified.length === 1 ? 'is' : 'are'} ticked with no drafted evidence entry whose Verification begins with "pass". A tick is made only by osgk change.execute ${name} --tick <task>, after verify-units; untick the box, verify the entry, then tick with that command. Nothing was committed.`;
  const dirt = dirtCheck({wt, name, committed: true}) ?? scopeCheck({wt, name, committed: true});
  if (dirt) return dirt;
  const was = git(wt, ['cat-file', 'blob', `HEAD:openspec/changes/${name}/ledger.md`], {soft: true}) ?? '';
  let now = []; try { now = parseRecord(readFileSync(join(F, 'ledger.md'), 'utf8')).entries; } catch { /* none */ }
  const old = new Set(parseRecord(was).entries.map(e => numOf(e)));
  const tests = now.some(e => !old.has(numOf(e)) && getH(e, 'kind') === 'evidence' && /^none\b/i.test(String(getH(e, 'task') ?? '').trim()));
  // C6 D8: rework's lines. Each accepted or narrowed line of a rework disposition later than the last review.delivery review needs a
  // later evidence entry whose source names the disposition entry and the line, and whose task is a task (not none).
  const rv = now.filter(e => getH(e, 'kind') === 'review' && getH(e, 'action') === 'review.delivery').map(e => Number(numOf(e))), since = rv.length ? Math.max(...rv) : 0;
  const missing = [];
  for (const d of now.filter(e => getH(e, 'kind') === 'review disposition' && String(getH(e, 'route') ?? '').trim() === 'rework' && Number(numOf(e)) > since)) {
    const n = Number(numOf(d)), ev = now.filter(e => getH(e, 'kind') === 'evidence' && Number(numOf(e)) > n && !/^none\b/i.test(String(getH(e, 'task') ?? '').trim()));
    for (const ln of reworkLines(d)) if (!ev.some(e => { const src = String(getH(e, 'source') ?? ''); return new RegExp(`\\bentry ${n}\\b`).test(src) && new RegExp(`(?<![\\w.])${ln.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w])`).test(src); })) missing.push(`entry ${n} ${ln}`);
  }
  // task 6.1: every entry the route needs, listed in one refusal with its complete call (the tests entry, then each rework line's)
  const calls = [];
  if (!tests) calls.push(`- the entry of the tests run before the commit (kind evidence, task: none): with the delivery staged, run the tests that cover what was changed and record each command and its result in the change ledger itself, not in a unit file. ${recordCall(`openspec/changes/${name}/ledger.md`, 'evidence', '--task none --outcome done --summary "<the result>"')}, with the sections Number (none), Claim, Command or observation, Result, Verification`);
  if (missing.length) calls.push(...missing.map(m => `- the evidence entry for rework line ${m}, with the task whose delivered output the line concerns and a source that names the disposition entry and the line: ${recordCall(`openspec/changes/${name}/ledger.md`, 'evidence', `--task <task> --outcome done --source "${m} of the rework disposition"`)}`));
  if (calls.length) return `${!tests ? 'no-tests-entry' : 'rework-lines-open'} (retry-safe): ${calls.length === 1 ? 'one entry is' : `${calls.length} entries are`} missing.\n${calls.join('\n')}\nWrite ${calls.length === 1 ? 'it' : 'each'} and take the route again. Nothing was committed.`;
  return null;
}
// tasks done makes a trial merge of the qualified default into the delivery (git merge-tree --write-tree): it changes no ref and no file,
// so a clash with another change's history shows now and not at completion. A conflict refuses with the conflicting paths; any other
// result (clean, or a git that cannot say) continues as before. The branch is never merged.
export function defaultConflictCheck(wt, defaultRef) {
  if (!defaultRef) return null;
  // The delivery is the index (what is staged for the route's commit), not HEAD: an unreferenced commit of the index tree on HEAD is merged.
  let tree, head;
  try { tree = git(wt, ['write-tree']).trim(); head = git(wt, ['rev-parse', 'HEAD']).trim(); } catch { return null; }
  const m = integratedTree(wt, {defaultCommit: defaultRef, tree, parent: head});
  const paths = m.ok ? [] : m.conflicts;
  if (!paths.length) return null;
  return `default-conflict (blocked): a trial merge of ${defaultRef} into this delivery conflicts in ${paths.join(', ')}. Nothing was committed and no ref moved; the branch was not merged. Take the blocked route and name these paths in the blocker entry: the resolution follows rule recovery.mechanical-resolution.`;
}
// Execute escalation 4: blocked needs a drafted blocker entry (kind evidence, outcome blocked or partly done) not in HEAD,
// in the change ledger or a unit file.
export function blockedCheck(wt, name) {
  const F = `openspec/changes/${name}`, atHead = f => { const t = git(wt, ['cat-file', 'blob', `HEAD:${F}/${f}`], {soft: true}) ?? ''; try { return new Set(parseRecord(t).entries.map(e => numOf(e))); } catch { return new Set(); } };
  const old = {}, ds = draftedEntries(wt, name).filter(d => /^(blocked|partly done)$/.test(d.outcome) && !(old[d.where] ??= atHead(d.where)).has(d.number));
  return ds.length ? null : `no-blocker-entry (retry-safe): the change ledger and the unit files have no drafted blocker entry (kind evidence, task: <number>, outcome: blocked or partly done) that names the blocked task and its cause. Draft it, then take the route again. Nothing was committed.`;
}
export function isolatedPlanReview(wt, name) {
  let es = []; try { es = parseRecord(readFileSync(join(wt, `openspec/changes/${name}/ledger.md`), 'utf8')).entries; } catch { return null; }
  const e = es.filter(x => getH(x, 'kind') === 'review' && getH(x, 'action') === 'review.planning').at(-1);
  if (!e) return null;
  const first = sectionLines(bodyOf(e), 'Isolation').map(l => l.trim()).find(Boolean) ?? '';
  return /^(in context|none|not isolated)\b/i.test(first) ? null : `entry ${numOf(e)}, Isolation: ${first || '(empty)'}`;
}
export const RELAY_LAST = {
  'review.planning/plan passed': `${RELAY} Execution is not built yet (C5); the change waits at its reviewed plan.`,
  'review.planning/hold': `${RELAY} The change is held at the owner's 'plan only'.`,
};

const roundText = dc => dc.round === null ? 'round none (not a correction route)' : dc.previous === null ? 'round 1 (no counted disposition)' : dc.round === 1 ? `round 1 (an owner turn since disposition ${dc.previous}: the count starts again)` : `round ${dc.round} (no owner turn since disposition ${dc.previous})`;
// review.dispose's route side for a change (C6 D6). Before anything is committed: disposeCheck (no-disposition,
// round-limit; the round and reach written), rework's no-execution-approval, resume's raising action, then execution-stop
// for a route to the plan or earlier, this session's own unit recorded and never stopped. Returns {r, stopped, lines}.
function disposeRoute({doc, r, name, target, place, wt, state, me, find, env, launch}) {
  const ol = openLines(place.primary, target), file = ledgerFile(wt, name);
  const ask = doc.actions.find(x => x.id === 'review.dispose')?.steps.find(s => s.label === 'correction-reach')?.ask ?? '';
  const dc = disposeCheck({repo: place.primary, route: r.name, ledgerText: readFileOr(file), committedText: committedLedger(wt, name), ol, ask, self: selfRecord(me, undefined, env), env});
  if (!dc.ok) throw new Refusal(dc.message);
  if (r.name === 'rework') {
    let v = null; try { v = ledgerQuery(place.primary, 'execution-approval', {target, defaultRef: qualifiedDefault(place.primary).ref}).value; } catch { /* none */ }
    if (String(v ?? '').trim() !== 'yes') throw new Refusal(`no-execution-approval (stop): rework corrects the delivery of a plan that passed review with execution-approved: yes, and ${v ? `the latest plan review entry reads execution-approved: ${v}` : 'no plan review entry records execution-approved'} (ledger-query execution-approval). Without it the correction reaches the plan: take correct plan. Nothing was committed.`);
  }
  if (r.name === 'resume') {
    if (!dc.raising) throw new Refusal(`no-raising-action (retry-safe): resume hands back to the action that raised the lines, and the drafted entry ${dc.number}'s of names no review or blocker entry of the change ledger with an action. Name them in of, then take the route again. Nothing was committed.`);
    r = {...r, to: dc.raising};
  }
  recordComputed(file, dc.number, {round: dc.round, reach: dc.reach});
  const lines = [`review.dispose: disposition entry ${dc.number}, reach ${dc.reach}, ${roundText(dc)}.`];
  let stopped = false;
  if (STOPS_EXECUTION.includes(r.name)) {
    const notMe = t => { const f = find(t); return {...f, sessions: (f.sessions ?? []).filter(s => s.reference !== me.reference)}; };
    const st = runStop({name, disposition: String(dc.number), cwd: wt, env, find: notMe, close: launch.close ?? null});
    if (st.refusal) throw new Refusal(`${st.refusal.replace(/ Nothing was changed\.$/, '')} Nothing was committed.`);
    stopped = !!st.live; lines.push(st.output);
    if (state?.unit) { recordOwnUnit(file, dc.number, state.unit, git(wt, ['rev-parse', 'HEAD']).trim()); stopped = true; lines.push(`execution-stop: this session's own unit ${state.unit} is recorded on entry ${dc.number} as an unverified edit of a stopped unit; nothing of it was discarded.`); }
  }
  return {r, stopped, lines};
}

// A change target's route (C4 D1, "The route side"): the label is `change <name>`; the route commits the change folder's files
// in the worktree on change/<name> and nothing on ideas.
function routeChange({doc, action, a, routes, r, label, state, dec, me, find, cwd, env, ownerWords, reset, launch, beforeCommit, where = null}) {
  const name = label.target.slice(7), place = placement(cwd), target = label.target;
  const lin = lineageOf(place.primary, target), slug = lin.idea;
  const done = action === 'change.complete';
  const profile = state?.profile ?? 'planner';
  if (done && r.name === 'archived' && profile !== 'worker') throw new Refusal(completionInWorker(name, "change.complete's archived route", place.primary));   // K2 D9 item 7
  if (done && r.name === 'not accepted' && profile === 'worker') throw new Refusal(`planner-only (stop): the not accepted route belongs to the planner session, which keeps owner-acceptance; this worker session runs the work after the owner's yes. Nothing was committed.`);
  if (done && r.name === 'archived' && ownerWords !== null && ownerWords !== undefined) throw new Refusal(`unknown-option (retry-safe): --approval is not an option of the archived route: the local-only grant is the owner's words that the acceptance entry records with local-only-grant: asked, never words given here. Run it again without --approval. Nothing was committed.`);
  if (done && r.name === 'archived') {   // C6 D1: the archived route, under the completion lock
    const ar = archivedRoute({place, name, slug, label, r, dec, me, env, find, profile});
    if (ar.refusal) throw new Refusal(ar.refusal);
    return ar;
  }
  const ad = done ? admitComplete({place, name, env}) : admitChange({place, action, name, env});
  if (!ad.ok) throw new Refusal(ad.message.replace(/Nothing was written\.$/, 'Nothing was committed.'));
  const exec = action === 'change.execute', afterArchive = done && !archiveState(ad.wt, name).active;   // C6 D1: the blocked route after archive-change
  if (exec && r.name === 'tasks done') { const dcc = defaultConflictCheck(ad.wt, qualifiedDefault(place.primary).ref); if (dcc) throw new Refusal(dcc); }
  if (exec && r.name === 'tasks done') { const td = tasksDoneCheck(ad.wt, name, (() => { try { return find(target).sessions ?? []; } catch { return []; } })()) ?? followUpCheck({repo: place.primary, wt: ad.wt, name}); if (td) throw new Refusal(td); }
  if (exec && r.name === 'blocked') { const bc = blockedCheck(ad.wt, name); if (bc) throw new Refusal(bc); }
  if (done && r.name === 'blocked') { const bc = blockerCheck(ad.wt, name); if (bc) throw new Refusal(bc); }
  // C6 D6: review.dispose's routes: the disposition, the reach and the round; rework's execution approval; resume's raising action;
  // execution-stop before a route to the plan or earlier
  const ds = action === 'review.dispose' ? disposeRoute({doc, r, name, target, place, wt: ad.wt, state, me, find, env, launch}) : null;
  if (ds) r = ds.r;
  const folded = exec ? applyFold(ad.wt, name) : null;   // C5 D3: the unit files fold into the change ledger in the route's commit
  let pc; try { pc = afterArchive ? prepareArchivedBlocked({wt: ad.wt, name, label, routeName: r.name}) : prepareChange({wt: ad.wt, name, label, routeName: r.name, all: exec || !!ds?.stopped}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
  if (pc.refusal) throw new Refusal(pc.refusal);
  // C4 D2: the check before the commit
  const hook = beforeCommit !== undefined ? beforeCommit : BEFORE_COMMIT[`${action}/${r.name}`] ?? null;
  const checked = hook ? hook({repo: place.primary, wt: ad.wt, name, files: pc.files, tip: ad.tip, env}) : null;
  if (checked?.refusal) throw new Refusal(checked.refusal);
  if (where === 'here') { const iso = isolatedPlanReview(ad.wt, name); if (iso) throw new Refusal(`simple-change-only (retry-safe): --where here runs execution in this planner session, which only a simple change may do (work.handed-on, "A simple change in one session"), and the plan's review entry records an isolated review (${iso}). Take --where apart. Nothing was committed.`); }
  const go = () => {
    const plan = where ? {kind: where, line: where === 'apart' ? 'apart, an executor session' : 'here, a simple change'} : settleRoute({doc, action, r, slug, target, change: name, me, find, repo: place.primary, ownerWords, reset, env,
      ledgers: ds ? {'change-ledger': draftedRouted(readFileOr(ledgerFile(ad.wt, name)), r.name)} : null});
    const out = []; let made = null;
    // C7a D9: the plan's routes and `tasks done` strip trailing whitespace from the change's Markdown they commit, and report each file
    const stripped = ['change.propose', 'change.write'].includes(action) || (action === 'change.execute' && r.name === 'tasks done') ? stripFiles(pc.files, name) : [];
    if (!pc.files.length) out.push(`nothing committed: route "${r.name}" has no file of openspec/changes/${name}/ to commit in ${ad.wt}.`);
    else {
      const msg = message({action, route: r, decided: dec, slug: name, reference: me.reference, ...(done ? {profile} : {}), started: startedUnnamed(ad.wt, `change ${name}`, me, env, action), writes: pc.files.flatMap(f => f.added), target: `change/${name}`, context: [state?.pendingContext, plan.line].filter(Boolean).join('; ') || null}).trimEnd() + (checked?.trailer ? `\n${checked.trailer}` : '') + '\n';
      try { made = commitChange({wt: ad.wt, name, files: pc.files, msg, all: exec || afterArchive || !!ds?.stopped, exclude: afterArchive ? draftPaths(ad.wt) : []}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
      out.push(...(ds?.lines ?? []), ...stripped, `committed ${made} on change/${name} in ${ad.wt}: ${msg.split('\n')[0]}`, `files: ${pc.files.map(f => f.path).join(', ')}`, ...(folded ? [`folded: ${folded.added} unit entr${folded.added === 1 ? 'y' : 'ies'} into the change ledger; the unit files are removed`] : []));
    }
    out.push('not published: publication under the policy is checkpoint-publish\'s, which is not built.');
    if (checked?.lines) out.push(...checked.lines);
    if (exec && r.name === 'tasks done') out.push(...claimedInEvidence({wt: ad.wt, name}));
    const after = AFTER_COMMIT[`${action}/${r.name}`];
    if (after && made) out.push(after({repo: place.primary, commit: made, name}));
    const relay = made && !ds ? (where ? RELAY_WHERE[where] : RELAY_LAST[`${action}/${r.name}`]) : null;
    if (plan.kind === 'apart' && made) {   // C5 D9 and F8: the launch rule's line before the start
      const dp = directionPair(executionDirection(ad.wt, name));   // D14: the pair the plan's Execution direction names, else the role default
      const args = ['--profile', 'executor', '--target', target, '--action', 'change.execute', '--covered-by', ds ? `route rework of review.dispose at ${made}` : `plan passed at ${made}`, ...(dp ? ['--model', dp.model, '--thinking', dp.thinking, '--pair-source', 'plan'] : [])];
      out.push('./osgk rule sessions.launches sessions.waiting sessions.route-kinds', `session start ${args.map(x => /\s/.test(x) ? `"${x}"` : x).join(' ')}`);
      const {r: sr} = launch.startRun(args, {env, cwd: ad.wt});
      const ok = sr.result === 'started';
      out.push(ok ? `started: executor ${sr.reference}${sr.pair ? ` (${sr.pair})` : ''}` : `start: ${sr.result}${sr.problems ? `: ${sr.problems.map(x => `${x.code}: ${x.fix}`).join('; ')}` : sr.detail ? `: ${sr.detail}` : ''}`,
        ok ? 'your turn ends: change.execute continues in the executor session, which returns tasks done to this session.' : 'the route is committed, and the executor was not started: settle the start above before anything else.', relay);
      return {output: out.join('\n'), exit: ok ? 0 : 1, commit: made, started: sr};
    }
    if (plan.kind === 'end' && r.name === 'hold' && action === 'review.planning') { out.push('outcome: held until the owner starts it.', ...(relay ? [relay] : [])); return {output: out.join('\n'), exit: 0, commit: made}; }
    if (plan.kind === 'end') { out.push(`outcome: ${r.to}.`); return {output: out.join('\n'), exit: 0, commit: made}; }
    if (plan.kind === 'not-built') {
      // C5 D9: an executor's blocked route to an action not built returns to the planner session, which then stops there
      if (exec && state?.profile === 'executor' && made) {
        const rr = launch.doReturn(['--target', target, '--action', r.to, '--covered-by', `route ${r.name} of ${action} for ${target}`, '--direction', `route ${made}`], {env, cwd});
        out.push(`return: ${rr.result}${rr.reference ? ` ${rr.reference}` : ''}${rr.problems ? `: ${rr.problems.join('; ')}` : ''}`, `not-built (stop): osgk ${r.to} is not built yet. The route is committed and returned to the planner session, which stops there; your turn ends.`);
        return {output: out.join('\n'), exit: 1, commit: made, returned: rr};
      }
      out.push(`not-built (stop): osgk ${r.to} is not built yet. The route is committed.`, ...(relay ? [relay] : [])); return {output: out.join('\n'), exit: 1, commit: made};
    }
    if (plan.kind === 'return') {
      const rr = launch.doReturn(['--target', target, '--action', r.to, '--covered-by', plan.coveredBy, ...(exec && made ? ['--direction', `route ${made}`] : [])], {env, cwd});
      if (rr.result !== 'self') {
        const ok = ['delivered', 'queued', 'started-fresh', 'reopened'].includes(rr.result);
        out.push(`route kind: return to the planner session ${plan.to} (${plan.toState}).`, `return: ${rr.result}${rr.reference ? ` ${rr.reference}` : ''}`, ok ? `your turn ends: ${r.to} for ${target} continues in that session. Do not start it here.` : 'the route is committed, and the work was not handed on: settle the return above before anything else.');
        return {output: out.join('\n'), exit: ok ? 0 : 1, commit: made, returned: rr};
      }
    }
    if (plan.kind === 'fresh') { out.push(`not-built (stop): a fresh planner session from a change target's route is not built. The route is committed.`); return {output: out.join('\n'), exit: 1, commit: made}; }
    const onChange = CHANGE_ACTIONS.includes(r.to) || r.to === 'review.dispose';   // C6 D6: an idea action starts on the origin idea, in the primary checkout
    let s2; try { s2 = start({action: r.to, target: onChange ? target : `idea ${slug}`, cwd: onChange ? cwd : place.primary, env, me, find}); } catch (e) {
      if (!(e instanceof Refusal)) throw e;
      out.push(`${e.message} The route is committed; start ${r.to} once the refusal is cleared.`);
      return {output: out.join('\n'), exit: e.exit, commit: made};
    }
    if (plan.kind === 'here' && where && relay) out.push(relay);
    out.push(s2.output);
    return {output: out.join('\n'), exit: 0, commit: made, next: s2};
  };
  if (r.kind === 'end' || !ACTIONS.includes(r.to)) return go();
  try { return claimPlanner(place.primary, target, go, {env}); } catch (e) { if (e instanceof TargetBusy) throw new Refusal(`${e.message.replace(/ Run the command again\.$/, '')} Nothing was committed; run the route again.`); throw e; }
}

// A route (D8). opts: {action, routeName, decided: {step: answer}, change, cwd, env, me, find}. Returns {output, exit, commit}.
// The route's output ends with each commit it made (full id and branch) and the paths it changed, or `commit: none`; the nested
// call that folds research units into a first commit adds to the outer route's list.
let routeDepth = 0;
export function route(args) {
  if (routeDepth === 0) routeCommits.reset();
  routeDepth++;
  let r; try { r = routeNow(args); } finally { routeDepth--; }
  if (routeDepth !== 0 || !r || typeof r.output !== 'string') return r;
  // the relay instruction that ends a plan-review route's output (C5 D9) stays last
  const lines = r.output.replace(/\n+$/, '').split('\n'), relay = lines.length && lines.at(-1).startsWith('Relay the acceptance preview') ? [lines.pop()] : [];
  return {...r, output: [...lines, ...routeCommits.lines(), ...relay].join('\n')};
}
function routeNow({action, routeName, decided = {}, change = null, ownerWords = null, reset = null, to = null, entry = null, where = null, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me, env), beforeUpdate, beforeCommit, launch = {doReturn, startRun}, unitsFolded = false, sessionState = null}) {
  if (action === 'research.execute') return researchReturn({routeName, cwd, env, me, find, launch});
  if (action === 'execute.worker') return workerReturn({routeName, cwd, env, me, find, launch});
  if (!me.reference) throw new Refusal(`no-session (stop): a route of ${action} runs inside the session that is in ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), routes = routesOf(a);
  const {state} = currentState(me, env), label = state?.label ?? null;
  // 1. the label check and the route
  const lc = labelCheck(label, {action, target: label?.target ?? '', route: true});
  if (!lc.ok) throw new Refusal(lc.message);
  if (label.action !== action || !/^(idea [a-z0-9-]+|change [a-z0-9][a-z0-9.-]*)$/.test(label.target)) throw new Refusal(`label-elsewhere (owner-action): this session is in ${label.action} for ${label.target}, not in ${action}. Nothing was written.`);
  const isChange = label.target.startsWith('change '), slug = label.target.slice(isChange ? 7 : 5);
  let r = routes.find(x => x.name === routeName);
  if (!r) throw new Refusal(`no-such-route (stop): ${action} has no route "${routeName}". Its routes: ${routes.map(x => `"${x.name}"`).join(', ')}. Nothing was committed.`);
  // routing-adapter D1: --to and --entry belong to route elsewhere
  if ((to !== null || entry !== null) && r.name !== 'route elsewhere') throw new Refusal(`bad-option (retry-safe): --to and --entry belong to the route "route elsewhere", not "${r.name}". Nothing was committed.`);
  if (to !== null && !/^(idea|change) [a-z0-9][a-z0-9.-]*$/.test(to)) throw new Refusal(`bad-option (retry-safe): --to is "idea <slug>" or "change <name>", not "${to}". Nothing was committed.`);
  if (to === label.target) throw new Refusal(`bad-option (retry-safe): --to names the idea being routed, ${to}. Name the target that takes its content. Nothing was committed.`);
  if (entry !== null && !doc.actions.some(x => x.id === entry)) throw new Refusal(`bad-option (retry-safe): --entry names no action: "${entry}". Nothing was committed.`);
  // C5 D10 (CR3-2): an entry action that works on a change needs a change target
  if (entry !== null && to !== null && to.startsWith('idea ') && ['change.write', 'review.planning', 'change.execute'].includes(entry)) throw new Refusal(`entry-target-mismatch (retry-safe): --entry ${entry} works on a change, and --to names ${to}. Name the change target it needs: --to "change <name>". Nothing was committed.`);
  // C5 D9: --where belongs to review.planning's plan passed, and is required there
  const pp = (action === 'review.planning' && r.name === 'plan passed') || (action === 'review.dispose' && r.name === 'rework');   // C6 D8: rework takes --where as plan passed does
  if (where !== null && !pp) throw new Refusal(`bad-option (retry-safe): --where belongs to review.planning's route "plan passed" and review.dispose's "rework", not ${action}'s "${r.name}". Nothing was committed.`);
  if (pp && !['here', 'apart'].includes(where ?? '')) throw new Refusal(`missing-option (retry-safe): the route "${r.name}" needs --where here or --where apart${where ? `, not "${where}"` : ''}: here executes in this session (a simple change only), apart starts an executor session. Nothing was committed.`);
  // 1a. the card (D10, "A route waits for the whole card")
  const cc = cardCheck({reference: me.reference, action, slug, entries: recordEntries(me.file), place: me.file ?? undefined, env});
  if (!cc.ok) throw new Refusal(cc.message);
  if (isChange) {
    if (change !== null && change !== slug) throw new Refusal(`bad-option (retry-safe): this session's label is for change ${slug}; --change ${change} names another. Nothing was committed.`);
    let dec; try { dec = decide(r, decided); } catch (e) { throw new Refusal(e.message); }
    return routeChange({doc, action, a, routes, r, label, state, dec, me, find, cwd, env, ownerWords, reset, launch, beforeCommit, where});
  }
  const mw = action === 'change.propose' && r.name === 'meaning written';
  if (mw && !/^[a-z0-9][a-z0-9.-]*$/.test(change ?? '')) throw new Refusal(`needs-change (retry-safe): the route "meaning written" needs --change <name>, the change the owner approved. Nothing was committed.`);
  const toContext = String(doc.actions.find(x => x.id === r.to)?.fields.Context ?? '');
  if (!mw && change !== null && !toContext.includes('change-ledger')) throw new Refusal(`bad-option (retry-safe): --change belongs to change.propose's route "meaning written", and to a route whose target action reads the change ledger (Sb D1). Nothing was committed.`);
  if (reset && (reset.to !== 'fresh' || !String(reset.reason ?? '').trim())) throw new Refusal(`bad-option (retry-safe): a reset is --reset fresh --reason "<text>", the reason being one of rule sessions.context's. Nothing was committed.`);
  if (reset && (r.kind === 'end' || !ACTIONS.includes(r.to))) throw new Refusal(`bad-option (retry-safe): route "${r.name}" starts no built action, so no reset can be named to it. Nothing was committed.`);
  // 2. what decided it
  let dec; try { dec = decide(r, decided); } catch (e) { throw new Refusal(e.message); }
  // 3-5. the drafts, the checks, the fill (in memory)
  const ad0 = admit({cwd, action, slug, change, route: r.name, routes: routes.map(x => x.name)});
  if (!ad0.ok) throw new Refusal(ad0.message);
  const repo = ad0.place.primary;
  // C7a D5: idea.research's findings route folds the research unit files into research.md first, in its own commit, as `research
  // complete` does, and then takes the route again; a stray unit file still refuses unit-unknown. research.execute has one route,
  // `return`, so it never takes `findings` (Change Review round 1, F6; evidence 3.2).
  if (action === 'idea.research' && r.name === 'findings' && !unitsFolded) {
    let fz = null; try { fz = fold(repo, slug); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
    if (fz) {
      let fp; try { fp = prepare({repo, slug, label, me: me.reference, routeName: r.name, folded: fz, env, ...(sessionState ? {sessionState} : {})}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
      const files = fp.files.filter(f => f.path === `ideas/${slug}/research.md`);
      const msg = message({action, route: {name: 'research units folded', to: action}, decided: [], slug, reference: me.reference, writes: files.flatMap(f => f.added)}).replace(/^[^\n]*/, `${action}: research unit files folded into research.md (research.execute ${fz.choice})`);
      let c; try { c = commit({repo, files, msg, beforeUpdate}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
      for (const f of fz.files) rmSync(join(repo, f), {force: true});
      const done = [`committed ${c.commit} on ideas: ${msg.split('\n')[0]}`, `folded into research.md and removed: ${fz.files.join(', ')}`];
      let again;
      // Change Review round 1, F6: a refusal of the second pass leaves the fold committed; its "Nothing was committed" does not cover it
      try { again = route({action, routeName, decided, change, ownerWords, reset, to, entry, where, cwd, env, me, find, beforeUpdate, beforeCommit, launch, sessionState, unitsFolded: true}); }
      catch (e) { if (e instanceof Refusal) throw new Refusal([...done, `the fold stands, committed; the findings route was then refused, and its "nothing was committed" does not cover the fold:`, e.message].join('\n'), e.exit); throw e; }
      return {...again, output: [...done, `the findings route is taken again:`, again.output].join('\n')};
    }
  }
  // Sb D2: research complete folds the unit files into research.md (in memory; the unit files are removed after the commit)
  let folded = null;
  if (action === 'idea.research' && r.name === 'research complete') { try { folded = fold(repo, slug); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; } }
  if (to !== null) {   // the destination must exist: an idea with a committed idea.md, or a change with a folder, a branch or an archive marker
    const [dk, dn] = to.split(' '), ir = ideasRead(repo);
    const there = dk === 'idea' ? !!ir && readAt(repo, ir.ref, `ideas/${dn}/idea.md`) !== null : changeExists(repo, dn);
    if (!there) throw new Refusal(`no-such-target (stop): ${to} does not exist (${dk === 'idea' ? `ideas/${dn}/idea.md is not committed on the ideas branch` : `no change folder, branch or archive marker for ${dn}`}). Nothing was committed.`);
  }
  let ideaDisposeLine = null;   // task 13.6: what the change route prints, printed by the idea route too
  // C6 D6: review.dispose for an idea: the disposition, the reach and the round, resume's raising action (no execution to stop)
  if (action === 'review.dispose') {
    const ask = doc.actions.find(x => x.id === 'review.dispose')?.steps.find(s => s.label === 'correction-reach')?.ask ?? '', file = join(repo, `ideas/${slug}/ledger.md`), ir0 = ideasRead(repo);
    const dc = disposeCheck({repo, route: r.name, ledgerText: readFileOr(file), committedText: ir0 ? readAt(repo, ir0.ref, `ideas/${slug}/ledger.md`) ?? '' : '', ol: openLines(repo, `idea ${slug}`), ask, self: selfRecord(me, undefined, env), env});
    if (!dc.ok) throw new Refusal(dc.message);
    if (r.name === 'resume') { if (!dc.raising) throw new Refusal(`no-raising-action (retry-safe): resume hands back to the action that raised the lines, and the drafted entry ${dc.number}'s of names no review or blocker entry of the idea ledger with an action. Nothing was committed.`); r = {...r, to: dc.raising}; }
    recordComputed(file, dc.number, {round: dc.round, reach: dc.reach});
    ideaDisposeLine = `review.dispose: disposition entry ${dc.number}, reach ${dc.reach}, ${roundText(dc)}.`;
  }
  let prep; try { prep = prepare({repo, slug, label, me: me.reference, routeName: r.name, folded, env, ...(sessionState ? {sessionState} : {})}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
  // The trial (trial design D5, item 2): an idea with committed records is closed only with its disposition entry. `withdraw`
  // is refused without it, and prints the rule. `route elsewhere` is never refused (the content may not have moved yet); it says
  // in one line that no disposition was committed.
  let noDisposition = null;
  if (['idea.intent', 'change.propose'].includes(action) && ['withdraw', 'route elsewhere'].includes(r.name)) {
    const ir = ideasRead(repo), records = ir && ['idea.md', 'ledger.md'].some(f => readAt(repo, ir.ref, `ideas/${slug}/${f}`) !== null);
    if (records && !prep.files.some(f => f.added.includes('idea-ledger/disposition'))) {
      if (r.name === 'route elsewhere') noDisposition = `no disposition was committed: this idea has committed records and this commit adds no idea-ledger › disposition entry. That is right only while the other target does not yet have the content (routing.close-with-a-trace, "Primary first, then close").`;
      else {
        const rule = doc.rules.find(x => x.id === 'routing.close-with-a-trace');
        throw new Refusal([`close-incomplete (retry-safe): idea ${slug} has committed records, and withdrawing it needs its disposition entry (idea-ledger › disposition, outcome withdrawn) with the trace table. Draft the entry in ideas/${slug}/ledger.md, show the owner its trace table, and run the route again. Nothing was committed.`, '', `## Rule \`${rule.id}\` · ${rule.title}`, '', rule.fields.Statement].join('\n'));
      }
    }
  }
  // routing-adapter D1: the first form of route elsewhere (no closing disposition drafted) names its destination and entry action; the
  // second form takes them from the disposition, and a given --to must match its target
  let closing = null;
  if (r.name === 'route elsewhere') {
    closing = prep.files.flatMap(f => f.entries ?? []).find(e => e.kind === 'idea-ledger/disposition' && ['absorbed', 'superseded'].includes(e.outcome)) ?? null;
    if (!closing && (to === null || entry === null)) throw new Refusal(`missing-option (retry-safe): route elsewhere needs ${[to === null ? '--to "<idea <slug>|change <name>>"' : null, entry === null ? '--entry <action>' : null].filter(Boolean).join(' and ')}: the target that takes the content and the action that starts there. Nothing was committed.`);
    if (closing && to !== null && !new RegExp(`^target: ${to.replace(/[.]/g, '\\.')} @ `, 'm').test(closing.text)) throw new Refusal(`bad-option (retry-safe): --to ${to} is not the target of idea ${slug}'s disposition. Nothing was committed.`);
  }
  // routing-adapter D2: a disposition that closes the idea (withdrawn, or absorbed or superseded by route elsewhere) is committed
  // only with its trace table filled, and an absorbing or superseding one with the to-be-closed follow-up in "Other open items".
  if (['idea.intent', 'change.propose'].includes(action) && ['withdraw', 'route elsewhere'].includes(r.name)) {
    const disp = prep.files.flatMap(f => f.entries ?? []).find(e => e.kind === 'idea-ledger/disposition' && (r.name === 'withdraw' || ['absorbed', 'superseded'].includes(e.outcome)));
    if (disp) {
      const gaps = traceGaps(disp.text);
      if (gaps.length) throw new Refusal(`trace-incomplete (retry-safe): the trace table of idea ${slug}'s disposition has ${gaps.length} row(s) that are empty or not in a form the check accepts: ${gaps.map(g => g.part).join('; ')}. Fill each with "<idea|change> <name> @ <commit>" or dropped: "<the owner's words>" and run the route again. Nothing was committed.`);
      if (r.name === 'route elsewhere') {
        const open = listFollowUps({repo}).filter(x => x.for === `idea ${slug}` && /^to be closed:/.test(x.summary) && ['open', 'unconfirmed'].includes(x.status));
        const items = sectionLines(bodyOf(parseRecord(disp.text).entries[0]), 'Other open items').join('\n');
        const missing = open.filter(x => !items.includes(x.id));
        if (missing.length) throw new Refusal(`open-items-incomplete (retry-safe): the "Other open items" of idea ${slug}'s disposition does not list the to-be-closed follow-up ${missing.map(x => x.id).join(', ')}. List each by its id as done (what took it). Nothing was committed.`);
      }
    }
  }
  // D9: the change's worktree, its folder's drafts and an approval commit already made
  let wt = null, pc = null, approval = null;
  if (mw) {
    try { wt = worktreeVerify(repo, change); } catch (e) { throw new Refusal(`no-worktree (stop): ${e.message}. Run ./osgk worktree create ${change} first. Nothing was committed.`); }
    try { pc = prepareChange({wt: wt.path, name: change, label, routeName: r.name, ownerAnswers: true}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
    approval = approvalCommit(repo, change, `refs/heads/change/${change}`);
    if (!pc.files.length && !approval) throw new Refusal(`no-change-folder (stop): openspec/changes/${change}/ in ${wt.path} has nothing to commit and change/${change} has no approval commit. Write the change folder first. Nothing was committed.`);
    // C4 D16 item 4: the plan is change.write's; item 3: each pasted line resolved on re-entry
    const keep = ['proposal.md', 'design.md', '.openspec.yaml', 'ledger.md'].map(f => `openspec/changes/${change}/${f}`), plan = pc.files.map(f => f.path).filter(f => !keep.includes(f));
    if (plan.length) throw new Refusal(`plan-edited (stop): this route would commit ${plan.join(', ')}; meaning written commits only the proposal, the design, .openspec.yaml and the change ledger. The plan (tasks.md, specs/ and the plan's drafts) is change.write's. Nothing was committed.`);
    const lu = linesUnresolved({wt: wt.path, name: change, pasted: openItems(repo, {action, slug, defaultRef: qualifiedDefault(repo).ref}).lines});
    if (lu) throw new Refusal(lu);
    const crm = changeRecordsMissing({repo, wt: wt.path, name: change, slug, files: prep.files, approval, ideasRef: ideasRead(repo)?.ref ?? null});
    if (crm) throw new Refusal(crm);
    const bu = becameUnconfirmed({repo, slug});   // R2b D1
    if (bu) throw new Refusal(bu);
    // G9 (C4 design D3): the ordinary preflight before commit 1, OpenSpec's lines kept
    const pf = preflight({repo: wt.path, change, env});
    if (!pf.ok) throw new Refusal(`preflight-failed (stop): openspec-preflight (ordinary) in ${wt.path}: ${pf.failure}. Nothing was committed on either branch.`);
  }
  // 6. admission again
  const ad = admit({cwd, action, slug, change, route: r.name, routes: routes.map(x => x.name)});
  if (!ad.ok) throw new Refusal(ad.message);
  if (ad.tip !== prep.tip) throw new Refusal(`changed (stop): the ideas tip moved while the route read its drafts. Run the command again. Nothing was committed.`);
  // 6b. routing-adapter D1: route elsewhere's follow-up. The first form (committed records, nothing closing drafted) adds the
  // to-be-closed follow-up to this commit; the second form marks it done in this commit. Both are drafted here, after every check
  // that can refuse, and read back by a second prepare so that the commit carries them. A follow-up already added is not added again.
  let followUp = null, closedBy = null;
  if (r.name === 'route elsewhere') {
    const ir2 = ideasRead(repo), records = !!ir2 && ['idea.md', 'ledger.md'].some(f => readAt(repo, ir2.ref, `ideas/${slug}/${f}`) !== null);
    const mine = () => listFollowUps({repo}).filter(x => x.for === `idea ${slug}` && /^to be closed:/.test(x.summary) && ['open', 'unconfirmed'].includes(x.status));
    let made0 = null;
    if (!closing && records) {
      const have = mine().find(x => x.summary === `to be closed: content routed to ${to}`);
      if (have) followUp = have.id;
      else {
        const words = String(ownerWords ?? '').replace(/\s+/g, ' ').trim(), at = x => readAt(repo, ir2.ref, `ideas/${slug}/${x}`) !== null;
        const paths = ['idea.md', 'research.md'].filter(at).map(x => `ideas/${slug}/${x}`).join(', ');
        const note = [['Primary target', to], ['Why it matters', "closing keeps the idea's content traceable"], ["Owner's intent", words || `routed elsewhere at ${action}`],
          ['What happened', `${action} route elsewhere to ${to} (the commit that adds this follow-up)`], ['Evidence', paths], ['Related targets', to], ['Likely cause', 'overlap found at the approval stop'],
          ['Possible fix', `after ${to} commits the content, re-enter idea.intent for ${slug} and take route elsewhere again with the trace table filled`], ['Not checked', `whether ${to} takes all of it`]]
          .map(([h, t]) => `## ${h}\n${t}`).join('\n\n');
        try {
          made0 = addFollowUp({repo, for: `idea ${slug}`, slug: `close-${slug}`, summary: `to be closed: content routed to ${to}`, noteText: note, owner: words || undefined,
            header: {idea: slug, action, route: 'pending', session: me.reference, source: `${action} route elsewhere to ${to}`, purpose: "keep the idea's content traceable until it is closed", base: git(repo, ['rev-parse', 'HEAD']).trim()}});
        } catch (e) { throw new Refusal(`follow-up-failed (retry-safe): the to-be-closed follow-up could not be drafted: ${e.message}. Nothing was committed.`); }
        followUp = made0.id;
      }
    }
    if (closing) {
      const m = /^target: (idea|change) (\S+) @ ([0-9a-f]{7,40})$/m.exec(closing.text);
      closedBy = m ? {by: `${m[1]} ${m[2]}`, ref: m[3], outcome: closing.outcome} : null;
      const open = mine();
      if (closedBy) for (const x of open) {
        // a file left in the checkout by an earlier commit of the same text is no draft; drop it so that the copy carries its draft line
        const left = join(git(repo, ['rev-parse', '--show-toplevel']).trim(), 'follow-ups', `${x.id}.md`);
        if (existsSync(left) && ir2 && readFileSync(left, 'utf8') === readAt(repo, ir2.ref, `follow-ups/${x.id}.md`)) rmSync(left, {force: true});
        try { doneFollowUp({repo, id: x.id, by: closedBy.by, ref: closedBy.ref, session: me.reference}); } catch (e) { throw new Refusal(`follow-up-failed (retry-safe): follow-up ${x.id} could not be marked done: ${e.message}. Nothing was committed.`); }
        followUp = followUp ? `${followUp}, ${x.id}` : x.id;
      }
    }
    if (made0 || (closing && followUp)) {
      try { prep = prepare({repo, slug, label, me: me.reference, routeName: r.name, folded, env, ...(sessionState ? {sessionState} : {})}); }
      catch (e) { if (made0) rmSync(made0.path, {force: true}); if (e.refusal) throw new Refusal(e.message); throw e; }
      if (ad.tip !== prep.tip) { if (made0) rmSync(made0.path, {force: true}); throw new Refusal(`changed (stop): the ideas tip moved while the route read its drafts. Run the command again. Nothing was committed.`); }
    }
  }
  // 6a. where the target action runs, settled before the commit so that the commit can carry the Osgk-Context line (Sb D1),
  // under the target lock from the lookup through the commit and the call it makes (D3).
  const target = label.target;
  const go = () => {
  const away = r.name === 'route elsewhere' && !closing;
  const plan = away ? {kind: 'destination', line: null} : closing ? {kind: 'closed', line: null} : settleRoute({doc, action, r, slug, target, change: change ?? label.change ?? null, me, find, repo, ownerWords, reset, env});
  // 7. the commit (for meaning written: commit 1 on change/<name>, then commit 2 on ideas)
  const out = ideaDisposeLine ? [ideaDisposeLine] : [], others = prep.others.map(d => `- ${d.path} in ${d.checkout}${d.session ? ` (written by session ${d.session}, ${d.sessionState ?? 'state unknown'})` : ''}`);
  let made = null, made1 = null;
  if (mw) {
    if (pc.files.length) {
      out.push(...stripFiles(pc.files, change));   // C7a D9
      const msg1 = message({action, route: r, decided: dec, slug, reference: me.reference, started: startedUnnamed(wt.path, `change ${change}`, me, env, action), writes: pc.files.flatMap(f => f.added), target: `change/${change}`, direction: state?.pendingDirection ?? null, context: [state?.pendingContext, plan.line].filter(Boolean).join('; ') || null});
      try { made1 = commitChange({wt: wt.path, name: change, files: pc.files, msg: msg1}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
      approval = made1;
      out.push(`committed ${made1} on change/${change} in ${wt.path} (the approval commit): ${msg1.split('\n')[0]}`, `files: ${pc.files.map(f => f.path).join(', ')}`);
    } else out.push(`approval commit found: ${approval} on change/${change}; no second one is made.`);
    const filled = fillBecame(prep.files, change, approval);
    if (filled) out.push(`the became disposition's target now reads: change ${change} @ ${approval}`);
  }
  if (!prep.files.length) out.push(`nothing committed${mw ? ' on ideas' : ''}: route "${r.name}" has no ${mw ? 'idea ' : ''}draft to commit.`);
  else {
    const researchLine = folded ? `research.execute ${folded.choice}` : null;
    const msg = message({action, route: r, decided: dec, slug, reference: me.reference, started: startedUnnamed(repo, label?.target ?? `idea ${slug}`, me, env, action), writes: [...prep.files.flatMap(f => f.added), ...(followUp ? followUp.split(', ').map(x => `follow-ups/${x}`) : [])], destination: away ? `${to} ${entry}` : null, direction: made1 ? null : state?.pendingDirection ?? null, context: [made1 ? null : state?.pendingContext, researchLine, plan.line].filter(Boolean).join('; ') || null});
    let c; try { c = commit({repo, files: prep.files, msg, beforeUpdate}); } catch (e) {
      const stands = made1 ? ` The commit ${made1} on change/${change} stands; run the route again to make only the commit on ideas.` : '';
      if (e.refusal) throw new Refusal(e.message + stands); throw e;
    }
    made = c.commit;
    out.push(`committed ${c.commit} on ideas: ${msg.split('\n')[0]}`, `files: ${prep.files.map(f => f.path).join(', ')}`);
    if (folded) { for (const f of folded.files) rmSync(join(repo, f), {force: true}); out.push(`folded into research.md and removed: ${folded.files.join(', ')}`); }
  }
  // the line stored for this session's first commit (Sb D4 step 3; S §7) is written now; the stored state drops it
  if ((state?.pendingContext || state?.pendingDirection) && (made || made1)) { const {pendingContext, pendingDirection, schema, reference, ...rest} = state; store(me, rest, {name: state.name ?? sessionName(label, state.profile ?? 'planner'), env}); }
  if (noDisposition) out.push(noDisposition + (followUp ? ` The to-be-closed follow-up is ${followUp}.` : ''));
  if (others.length) out.push('other drafts, left where they are:', ...others);
  out.push('not published: publication under the policy is checkpoint-publish\'s, which is not built.');
  // 8. what comes next, as settled before the commit (Sb D1)
  if (followUp) out.push(`${closing ? 'marked done' : 'to-be-closed follow-up'}: ${followUp}`);
  if (plan.kind === 'closed') {
    out.push(closedBy ? `closed: idea ${slug} ${closedBy.outcome} by ${closedBy.by} @ ${closedBy.ref}` : `closed: idea ${slug} (its disposition names no target and commit that can be read).`, 'no action is entered.');
    return {output: out.join('\n'), exit: 0, commit: made};
  }
  if (plan.kind === 'destination') {
    if (!made) { out.push('the route committed nothing, so nothing was handed to the destination.'); return {output: out.join('\n'), exit: 1, commit: made}; }
    return {commit: made, followUp, ...settleDestination({to, entry, slug, action, commit: made, ownerWords, me, find, launch, env, cwd, repo, out})};
  }
  if (plan.kind === 'end') { out.push(`outcome: ${r.to}.`); return {output: out.join('\n'), exit: 0, commit: made}; }
  if (plan.kind === 'not-built') { out.push(`not-built (stop): osgk ${r.to} is not built yet. The route is committed.`); return {output: out.join('\n'), exit: 1, commit: made, approval}; }
  if (plan.line && !made && !made1) out.push(`the reset line was not written: this route committed nothing (Osgk-Context: ${plan.line}).`);
  if (plan.kind === 'return') {
    // Kind 3: the work goes to the target's planner session, open or closed (D4), and this session's turn ends.
    const rr = launch.doReturn(['--target', target, '--action', r.to, '--covered-by', plan.coveredBy, ...(made ? ['--direction', `route ${made}`] : [])], {env, cwd});
    // the return's own lookup found this session to be the planner: the work continues here (kind 1)
    if (rr.result !== 'self') {
    out.push(`route kind: return to the planner session ${plan.to} (${plan.toState}).`, `return: ${rr.result}${rr.reference ? ` ${rr.reference}` : ''}${rr.reason ? ` (${rr.reason})` : ''}`,
      ...(rr.problems ?? []).map(x => typeof x === 'string' ? x : `${x.code}: ${x.fix}`));
    const ok = ['delivered', 'queued', 'started-fresh', 'reopened'].includes(rr.result);
    out.push(ok ? `your turn ends: ${r.to} for ${target} continues in that session. Do not start it here.` : `the route is committed, and the work was not handed on: settle the return above before anything else.`);
    return {output: out.join('\n'), exit: ok ? 0 : 1, commit: made, returned: rr};
    }
  }
  if (plan.kind === 'fresh') {
    // Kind 3, a reset: a fresh planner session in the target action (case 5, or an agent-judged reset).
    const {r: sr} = launch.startRun([...plan.args, ...(made ? ['--direction', `route ${made}`] : [])], {env, cwd});
    if (sr.result !== 'started') {
      out.push(`route kind: fresh planner session (${plan.line}).`, `the fresh start was ${sr.result}: ${(sr.problems ?? []).map(x => `${x.code} (${recoveryOf(x.code)}): ${x.fix}`).join('; ') || sr.detail || ''}`,
        ...(sr.result === 'uncertain' ? [`check it with: osgk session read ${sr.reference ?? '<reference>'}; this session stays the planner session until that is settled.`] : []),
        `The route is committed; nothing else was started${plan.replaces ? `, and ${plan.replaces} stays the planner session` : ''}.`);
      return {output: out.join('\n'), exit: 1, commit: made, fresh: sr};
    }
    out.push(`route kind: fresh planner session (${plan.line}).`, `started ${sr.reference} (${sr.name}) in ${r.to}.`, ...(sr.replaced ? [`replaced session: ${sr.replaced}`] : []),
      `your turn ends: ${r.to} for ${target} continues in the fresh session. Do not start it here.`);
    return {output: out.join('\n'), exit: 0, commit: made, fresh: sr};
  }
  // Kind 1: the target action continues here. A refused start keeps the commit's lines: they are printed first, then the
  // refusal, with its non-zero exit.
  const toChange = CHANGE_ACTIONS.includes(r.to), nextName = toChange ? (change ?? label.change ?? null) : slug;
  let s2; try { s2 = toChange ? start({action: r.to, target: `change ${nextName}`, cwd: wt?.path ?? cwd, env, me, find}) : start({action: r.to, slug, target: `idea ${slug}`, cwd, env, me, find}); } catch (e) {
    if (!(e instanceof Refusal)) throw e;
    out.push(`${e.message} The route is committed; start ${r.to} once the refusal is cleared: ./osgk ${r.to} ${nextName}`);
    return {output: out.join('\n'), exit: e.exit, commit: made, approval};
  }
  if (toChange) out.push(`run the next commands from ${s2.worktree}`);
  out.push(s2.output);
  return {output: out.join('\n'), exit: 0, commit: made, next: s2, approval};
  };
  if (r.kind === 'end' || !ACTIONS.includes(r.to)) return go();
  try { return claimPlanner(repo, target, go, {env}); } catch (e) { if (e instanceof TargetBusy) throw new Refusal(`${e.message.replace(/ Run the command again\.$/, '')} Nothing was committed; run the route again.`); throw e; }
}

// A change exists when it has a folder, a branch or an archive marker (resolveTarget); where the default branch cannot be found, its branch or its folder in the checkout.
function changeExists(repo, name) {
  try { return resolveTarget(repo, 'change', name).state !== 'unknown'; }
  catch { return !!git(repo, ['rev-parse', '--verify', '--quiet', `refs/heads/change/${name}`], {soft: true})?.trim() || existsSync(join(repo, 'openspec/changes', name)); }
}

// routing-adapter D1: after a first-form route elsewhere is committed, the destination takes the work, under the destination's lock
// (taken after the routed idea's lock was released, so two opposite route elsewheres cannot wait on each other). An entry action that
// is not built starts nothing. Otherwise the destination's planner session, open or closed, gets the work by `session return`; with
// none, a fresh planner session starts in the entry action. Both carry the packet and the direction `route <commit>`.
export function settleDestination({to, entry, slug, action, commit, ownerWords, me, find, launch, env, cwd, repo, out}) {
  if (!ACTIONS.includes(entry)) {
    out.push(`not-built (stop): osgk ${entry} is not built yet. The route is committed.`);
    return {output: out.join('\n'), exit: 1};
  }
  const words = String(ownerWords ?? '').replace(/\s+/g, ' ').trim(), by = `route elsewhere of ${action} for idea ${slug}`;
  const act = words ? ['--approval', words] : ['--covered-by', by];
  const have = ['idea.md', 'research.md'].filter(f => readAt(repo, commit, `ideas/${slug}/${f}`) !== null).map(f => `ideas/${slug}/${f}`);
  const text = [`Idea ${slug}'s content is routed to ${to} (route elsewhere at ${action}, commit ${commit} on the ideas branch).`, `Read at that commit: ${have.join(', ') || 'nothing committed'}.`,
    `Start in ${entry}. When ${to} has the content committed, idea ${slug} is closed by re-entering idea.intent for it and taking route elsewhere again with its trace table filled.`].join('\n');
  const dir = mkdtempSync(join(tmpdir(), 'osgk-destination-')), file = join(dir, 'packet.md');
  writeFileSync(file, text + '\n');
  try {
    return claimPlanner(repo, to, () => {
      const f = find(to);
      if (f.planner) {
        const rr = launch.doReturn(['--target', to, '--action', entry, ...act, '--text-file', file, '--by', 'agent', '--direction', `route ${commit}`], {env, cwd});
        const ok = ['delivered', 'queued', 'started-fresh', 'reopened'].includes(rr.result);
        out.push(`destination: return to the planner session of ${to}: ${rr.result}${rr.reference ? ` ${rr.reference}` : ''}${rr.reason ? ` (${rr.reason})` : ''}`, ...(rr.problems ?? []).map(x => typeof x === 'string' ? x : `${x.code}: ${x.fix}`),
          ok ? `your turn ends: ${entry} for ${to} continues in that session. Do not start it here.` : 'the route is committed, and the work was not handed on: settle the return above before anything else.');
        return {output: out.join('\n'), exit: ok ? 0 : 1, returned: rr};
      }
      const {r: sr} = launch.startRun(['--profile', 'planner', '--target', to, '--action', entry, ...act, '--task-file', file, '--task-by', 'agent', '--direction', `route ${commit}`], {env, cwd});
      if (sr.result !== 'started') {
        out.push(`destination: the start in ${to} was ${sr.result}: ${(sr.problems ?? []).map(x => `${x.code} (${recoveryOf(x.code)}): ${x.fix}`).join('; ') || sr.detail || ''}`,
          ...(sr.result === 'uncertain' ? [`check it with: osgk session read ${sr.reference ?? '<reference>'}.`] : []), 'The route is committed; nothing else was started.');
        return {output: out.join('\n'), exit: 1, fresh: sr};
      }
      out.push(`destination: started ${sr.reference} (${sr.name}) in ${entry} for ${to}.`, `your turn ends: ${entry} for ${to} continues in that session. Do not start it here.`);
      return {output: out.join('\n'), exit: 0, fresh: sr};
    }, {env});
  } catch (e) {
    if (!(e instanceof TargetBusy)) throw e;
    out.push(`${e.message} The route is committed; nothing was handed on.`);
    return {output: out.join('\n'), exit: 1};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}

// research.execute's route `return` (Sb D2): each question of the unit has a drafted report entry with its outcome; nothing is
// committed (S §6). Here (the planner session ran it): the label goes back to idea.research and its card is reissued. Apart (a
// worker): `session return` to the session that started it, or to the target's planner when that one is closed or missing.
export function researchReturn({routeName, cwd, env, me, find, launch}) {
  if (routeName !== 'return') throw new Refusal(`no-such-route (stop): research.execute has one route, "return". Nothing was written.`);
  if (!me.reference) throw new Refusal('no-session (stop): a route runs inside the session that started the action.');
  const {state} = currentState(me, env), label = state?.label ?? null;
  const lc = labelCheck(label, {action: 'research.execute', target: label?.target ?? '', route: true});
  if (!lc.ok) throw new Refusal(lc.message);
  if (!/^idea \S+$/.test(label.target)) throw new Refusal(`label-elsewhere (owner-action): research.execute works for an idea, not ${label.target}. Nothing was written.`);
  const slug = label.target.split(' ')[1], unit = state?.unit ?? null;
  const place = placement(cwd);
  if (!unit) throw new Refusal(`no-unit (stop): this session's stored state names no unit; start the action with ./osgk research.execute ${slug} --unit <name>. Nothing was written.`);
  const pk = packetOf(place.primary, slug, unit);
  if (!pk.ok) throw new Refusal(`packet-missing (stop): ${pk.why}. Nothing was written.`);
  const rep = unitReports(place.primary, slug, unit, pk.unit.questions);
  if (!rep.ok) throw new Refusal(`reports-missing (retry-safe): ${rep.why}. Draft one report entry for each question of unit ${unit}, with its outcome, then run the route again. Nothing was written.`);
  const out = [`research.execute return: unit ${unit}, ${rep.reports.length} report entr${rep.reports.length === 1 ? 'y' : 'ies'} drafted in ${unitFile(slug, unit)}; nothing committed (idea.research's route research complete commits them).`];
  if ((state?.profile ?? 'planner') === 'planner') {
    const s2 = start({action: 'idea.research', slug, cwd, env, me, find});
    out.push('here: the label is back in idea.research; go on at review-research.', s2.output);
    return {output: out.join('\n'), exit: 0, commit: null, next: s2};
  }
  const rr = launch.doReturn(['--action', 'idea.research', '--covered-by', `route return of research.execute for ${label.target}`], {env, cwd});
  const ok = ['delivered', 'queued', 'started-fresh', 'reopened'].includes(rr.result);
  out.push(`apart: return ${rr.result}${rr.reference ? ` ${rr.reference}` : ''}${rr.reason ? ` (${rr.reason})` : ''}`, ...(rr.problems ?? []).map(x => typeof x === 'string' ? x : `${x.code}: ${x.fix}`),
    ok ? 'your turn ends: the planner session assesses the reports.' : 'the reports are drafted and were not handed on: settle the return above.');
  return {output: out.join('\n'), exit: ok ? 0 : 1, commit: null, returned: rr};
}

// R2b D4: execute.worker, start and return, runs only in a session with the profile worker; a unit kept in this session is done
// under change.execute's do-here, with no execute.worker start or return.
// K2 D9: change.complete's work after the owner's yes runs in a fresh worker session; the planner keeps acceptance.
// The worker's next line (2b.5 Finding 2): after the completion commit (no drafted successor entry) the re-run of the route,
// never the links step again, which would draft a successor entry and a second completion commit.
function workerNext(wt, name, repo) {
  const st = archiveState(wt, name);
  if (!st.archived) return `next: ./osgk change.complete ${name} --step ready-to-archive (or ./osgk change.complete ${name} --run, which runs every step in one call)`;
  const tip = revParse(wt, 'HEAD');
  if (isCompletionCommit(repo, tip, name) && !draftedCompletion(wt, name)) return `completion commit ${String(tip).slice(0, 9)} is made: the route is re-run, with no second commit.\nnext: ./osgk change.complete ${name} --route archived (on a remote that is not GitHub the route takes the local-only grant from the acceptance entry, with no --approval)`;
  return `archived at ${st.archived}: the steps go on from links-and-integration-check.\nnext: ./osgk change.complete ${name} --step links-and-integration-check`;
}
export const handOn = (name, primary) => `./osgk session start --profile worker --target "change ${name}" --action change.complete --place ${primary} --covered-by "change.complete owner-acceptance yes"`;
const completionInWorker = (name, what, primary) => `completion-in-worker (stop): ${what} runs in the completion worker, never in the planner session. After the owner's yes at owner-acceptance, start the completion worker: ${handOn(name, primary)}. Nothing was written.`;
const workerOnly = name => `worker-only (retry-safe): ./osgk execute.worker runs only in a worker session that change.execute started apart. A unit kept in this session is done under change.execute's do-here: draft one evidence entry per task in openspec/changes/${name}/ledger.md under change.execute, with no execute.worker start or return. Nothing was written.`;
// execute.worker's route `return` (C5 D4): each task of the unit has an evidence entry with an outcome, drafted in its unit file
// by this worker session; nothing is committed, and `session return` hands back to change.execute.
export function workerReturn({routeName, cwd, env, me, find, launch}) {
  if (routeName !== 'return') throw new Refusal(`no-such-route (stop): execute.worker has one route, "return". Nothing was written.`);
  if (!me.reference) throw new Refusal('no-session (stop): a route runs inside the session that started the action.');
  const {state} = currentState(me, env), label = state?.label ?? null;
  const lc = labelCheck(label, {action: 'execute.worker', target: label?.target ?? '', route: true});
  if (!lc.ok) throw new Refusal(lc.message);
  if (!/^change \S+$/.test(label.target)) throw new Refusal(`label-elsewhere (owner-action): execute.worker works for a change, not ${label.target}. Nothing was written.`);
  const name = label.target.slice(7), unit = state?.unit ?? null;
  if (state?.profile !== 'worker') throw new Refusal(workerOnly(name));
  if (!unit) throw new Refusal(`no-unit (stop): this session's stored state names no unit; start the action with ./osgk execute.worker ${name} --unit <tasks>. Nothing was written.`);
  let wt; try { wt = worktreeVerify(placement(cwd).primary ?? cwd, name).path; } catch (e) { throw new Refusal(`wrong-checkout (stop): ${e.message.split('\n')[0]}. Nothing was written.`); }
  const r = unitReturn(wt, name, unit);
  if (!r.ok) throw new Refusal(r.message);
  const other = r.entries.filter(e => e.session && e.session !== me.reference);
  if (other.length) throw new Refusal(`unit-elsewhere (stop): unit ${unit} was taken in another session (${other.map(e => `task ${e.task}, entry ${e.number}, session ${e.session}`).join('; ')}); a worker returns only the entries it drafted itself. Nothing was written.`);
  const out = [`execute.worker return: unit ${unit}, ${r.entries.map(e => `${e.task} ${e.outcome} (entry ${e.number})`).join(', ')} in ${relOf(name, r.where)}; nothing committed (change.execute verifies and ticks; its route tasks done commits them).`];
  const rr = launch.doReturn(['--action', 'change.execute', '--covered-by', `route return of execute.worker for ${label.target}`], {env, cwd});
  const ok = ['delivered', 'queued', 'started-fresh', 'reopened'].includes(rr.result);
  out.push(`apart: return ${rr.result}${rr.reference ? ` ${rr.reference}` : ''}${rr.reason ? ` (${rr.reason})` : ''}`, ...(rr.problems ?? []).map(x => typeof x === 'string' ? x : `${x.code}: ${x.fix}`),
    ok ? 'your turn ends: change.execute runs the record check and verifies the unit.' : 'the entries are drafted and were not handed on: settle the return above.');
  return {output: out.join('\n'), exit: ok ? 0 : 1, commit: null, returned: rr};
}

// Routes into a built action whose hand-on is not built yet (C5 task 9.1 wires `plan passed`).
const NOT_WIRED = new Set();
// The route kind (Sb D1), before the commit. Returns {kind: 'end'|'not-built'|'here'|'return'|'fresh', line?, ...}; refuses
// owner-words-needed when an effectively new correction's words do not name the older planner session. Writes nothing.
// The worktree ledger as settleRoute reads it: the drafted disposition still says `route: pending`, which the route fills in
// when it commits, so it is read here with the route being taken.
export function draftedRouted(text, routeName) {
  if (!text) return text;
  const rec = parseRecord(text), e = [...rec.entries].reverse().find(x => getH(x, 'kind') === 'review disposition');
  if (e && getH(e, 'route') === 'pending') setHeader(e, 'route', routeName);
  return serializeRecord(rec);
}
// `ledgers`: texts that replace the committed ones, as review.dispose passes the worktree ledger so that the drafted disposition
// being routed, not the last committed one, settles where the target action runs.
export function settleRoute({doc, action, r, slug, target, change, me, find, repo, ownerWords = null, reset = null, ledgers = null, env = process.env}) {
  if (r.kind === 'end') return {kind: 'end'};
  if (!ACTIONS.includes(r.to) || NOT_WIRED.has(`${action}/${r.name}`)) return {kind: 'not-built'};
  const b = doc.actions.find(x => x.id === r.to), f = find(target);
  const ctx = contextOf(b.fields.Context, {...contextLedgers(repo, {slug, change}), ...(ledgers ?? {})}, {action: r.to, leadsTo: x => routeLeadsTo('review.dispose', x),
    used: key => f.sessions.some(s => s.profile === 'planner' && s.freshFor === key)});
  const planners = f.sessions.filter(s => s.profile === 'planner' && s.label?.target === target);
  const closed = planners.filter(s => s.reference !== f.planner && s.reference !== me.reference);
  const older = f.planner ? planners.find(s => s.reference === f.planner) ?? {reference: f.planner} : closed[0] ?? null;
  const via = `route ${r.name} of ${action} for ${target}`;
  if (ctx.context === 'fresh' || reset) {
    const base = ['--profile', 'planner', '--target', target, '--action', r.to, ...(older ? ['--replaces', older.reference] : [])];
    if (ctx.context === 'fresh') {
      const words = String(ownerWords ?? ctx.entry?.authority ?? '').trim();
      // owner-stops-by-turn: the replacement passes on the owner's turn (never on words that name the older session); a refusal asks and notes the ask
      if (older) {
        const key = `replace-${older.reference}`, turn = ownerTurnAfterAsk({me, key, env});
        if (!turn.pass) { askedOwner(me.reference, key, env);
          throw new Refusal(`owner-words-needed (owner-action): ${r.to} for ${target} needs a fresh planner session for an effectively new correction (${ctx.entry.key}), and that replaces the planner session ${older.reference}${older.name ? ` (${older.name})` : ''}. ${turn.readable ? '' : `This session's record could not be read (looked for ${turn.looked}). `}Ask the owner: replace the planner session ${older.name ? `${older.name} ` : ''}(${String(older.reference).slice(0, 8)}) with a fresh one for this correction? On their answer, run the route again with their words in --approval "<owner's words>". Nothing was committed and nothing was started.`); }
      }
      return {kind: 'fresh', line: `fresh, effectively new correction, review disposition ${ctx.entry.n}`, replaces: older?.reference ?? null,
        args: [...base, '--fresh-for', ctx.entry.key, '--approval', words || `the owner's yes recorded in ${ctx.entry.key}`]};
    }
    return {kind: 'fresh', line: `fresh, ${reset.reason.trim()}`, replaces: older?.reference ?? null, args: [...base, '--reason', reset.reason.trim(), ...(String(ownerWords ?? '').trim() ? ['--approval', ownerWords.trim()] : ['--covered-by', `${via}, reset: ${reset.reason.trim()}`])]};   // the owner's words, when given, go as --approval so the packet prints them
  }
  if (f.planner === me.reference || (!f.planner && !closed.length)) return {kind: 'here'};
  return {kind: 'return', to: older.reference, toState: f.planner ? 'open' : 'closed', coveredBy: via};
}

// Task 11.7 (a): change.execute, review.delivery and execute.worker take the change name from the session's GOVERNED label when
// it is omitted. No label, or a label naming another kind of target, refuses as before with the reason.
const LABEL_NAMED = ['change.execute', 'review.delivery', 'execute.worker', 'change.complete', 'review.dispose'];
export function nameFromLabel(action, env, usage, me = caller(env)) {
  const label = me.reference ? currentState(me, env).state?.label ?? null : null;
  const m = /^change (\S+)$/.exec(label?.target ?? '');
  if (label?.mode === 'GOVERNED' && m) return m[1];
  throw new Refusal(`${action} needs one change name: ${!label ? 'this session has no label to take it from' : `this session's label names ${label.target || 'no target'}, not a change`}\n${usage}`, 2);
}

// C5 D2: `osgk change.execute <name> --tick <task>`, the supervisor's only tick path. Commits nothing.
export function tickCommand({action, rest, ti, env = process.env, cwd = process.cwd(), me = caller(env)}) {
  if (action !== 'change.execute') throw new Refusal(`--tick belongs to change.execute\n${USAGE}`, 2);
  const task = rest[ti + 1], names = rest.filter((x, i) => i !== ti && i !== ti + 1);
  if (!task || task.startsWith('--') || names.length > 1 || names.some(x => x.startsWith('--'))) throw new Refusal(`usage: osgk change.execute <change name> --tick <task>`, 2);
  if (!names.length) names.push(nameFromLabel(action, env, 'usage: osgk change.execute [<change name>] --tick <task>', me));
  const state = me.reference ? currentState(me, env).state : null, profile = state?.profile ?? null, label = state?.label ?? null;
  if (profile === 'worker') { const r = tick({profile}); throw new Refusal(r.message); }
  if (!label || label.target !== `change ${names[0]}` || label.action !== 'change.execute') throw new Refusal(`label-elsewhere (owner-action): a tick is made by the session in change.execute for change ${names[0]}; this session is ${label ? `in ${label.action} for ${label.target}` : 'not labelled'}. Nothing was written.`);
  let wt; try { wt = worktreeVerify(placement(cwd).primary ?? cwd, names[0]).path; } catch (e) { throw new Refusal(`wrong-checkout (stop): ${e.message.split('\n')[0]}. Nothing was written.`); }
  const r = tick({wt, name: names[0], task, profile, env});
  if (!r.ok) throw new Refusal(r.message);
  return {out: r.output};
}

// C7a D10: `osgk change.execute [<name>] --done <task> --body-file <path|->`: one call writes the task's evidence entry (outcome done,
// the header from the session's label), checks its Verification as `verify-units` does, and ticks the task as `--tick` does. Everything
// is checked before anything is written; the ledger goes back if the tick is refused.
export function doneCommand({action, rest, di, env = process.env, cwd = process.cwd(), me = caller(env), find = null}) {
  const usage = 'usage: osgk change.execute [<change name>] --done <task> --body-file <path|->';
  if (action !== 'change.execute') throw new Refusal(`--done belongs to change.execute\n${USAGE}`, 2);
  const task = rest[di + 1], bi = rest.indexOf('--body-file'), bodyArg = bi >= 0 ? rest[bi + 1] : null;
  const names = rest.filter((x, i) => i !== di && i !== di + 1 && i !== bi && i !== bi + 1);
  if (!task || task.startsWith('--') || !bodyArg || (bodyArg.startsWith('--') && bodyArg !== '-') || names.length > 1 || names.some(x => x.startsWith('--'))) throw new Refusal(usage, 2);
  if (!names.length) names.push(nameFromLabel(action, env, usage, me));
  const name = names[0], state = me.reference ? currentState(me, env).state : null, profile = state?.profile ?? null, label = state?.label ?? null;
  if (profile === 'worker') { const r = tick({profile}); throw new Refusal(r.message.replace('ticks a task', 'ticks or marks a task done')); }
  if (!label || label.target !== `change ${name}` || label.action !== 'change.execute') throw new Refusal(`label-elsewhere (owner-action): --done is made by the session in change.execute for change ${name}; this session is ${label ? `in ${label.action} for ${label.target}` : 'not labelled'}. Nothing was written.`);
  let wt; try { wt = worktreeVerify(placement(cwd).primary ?? cwd, name).path; } catch (e) { throw new Refusal(`wrong-checkout (stop): ${e.message.split('\n')[0]}. Nothing was written.`); }
  let sessions = []; try { sessions = (find ?? (t => findSessions(t, cwd, me, env)))(label.target).sessions ?? []; } catch { /* none */ }
  const apart = ownSessions(sessions, name).find(x => x.profile === 'worker' && x.unit && String(x.unit).split(',').map(y => y.trim()).includes(task));
  if (apart) throw new Refusal(`unit-handed-apart (stop): task ${task} belongs to a unit handed to worker session ${apart.reference}; the worker drafts its entry and returns it, and this session ticks it with --tick ${task} after verify-units. Nothing was written.`);
  const tf = join(wt, 'openspec/changes', name, 'tasks.md'), t = readTasks(existsSync(tf) ? readFileSync(tf, 'utf8') : '').find(x => x.id === task);
  if (!t) throw new Refusal(`no-such-task (retry-safe): tasks.md of change ${name} has no task ${task}. Nothing was written.`);
  if (t.done) throw new Refusal(`already-ticked (stop): task ${task} is already ticked; a tick is never removed or repeated. Nothing was written.`);
  let text; try { text = bodyArg === '-' ? readFileSync(0, 'utf8') : readFileSync(bodyArg, 'utf8'); } catch (e) { throw new Refusal(`body-unreadable (retry-safe): ${e.message.split('\n')[0]}. Nothing was written.`); }
  const ledger = join(wt, 'openspec/changes', name, 'ledger.md'), before = existsSync(ledger) ? readFileSync(ledger, 'utf8') : null;
  const flags = {file: ledger, record: 'change-ledger', kind: 'evidence'};
  try { headerFromLabel(flags, {env, me, cwd: wt}); } catch (e) { throw new Refusal(e.message); }
  const dflt = evidenceDefaults({task, outcome: 'done', text, wt, name});   // task 2.1: the defaults record-header uses
  const fields = {action: flags.action, route: flags.route, session: flags.session, base: flags.base, date: flags.date, ...dflt.fields};
  let made; try { made = appendEntry(catalogue(), before, {record: 'change-ledger', kind: 'evidence', target: {change: name}, fields, props: {task, outcome: 'done'}, body: dflt.body}); } catch (e) { throw new Refusal(e.message.split('\n')[0].replace(/^(?!body-form)/, 'entry-refused (retry-safe): ') + (/Nothing was written/.test(e.message) ? '' : ' Nothing was written.')); }
  const entry = parseRecord(made.text).entries.at(-1);
  if (!/^pass\b/i.test(sectionLines(bodyOf(entry), 'Verification').join('\n').trim())) throw new Refusal(`not-verified (retry-safe): the body's Verification section does not begin with "pass"; verify the task's result against its task and the proof it names, and rework it first. Nothing was written.`);
  mkdirSync(dirname(ledger), {recursive: true}); writeFileSync(ledger, made.text);
  const r = tick({wt, name, task, profile, env});
  if (!r.ok) { if (before === null) rmSync(ledger, {force: true}); else writeFileSync(ledger, before); throw new Refusal(r.message); }
  return {out: [`wrote evidence entry ${made.number} (change-ledger › evidence, task ${task}, outcome done) in ${ledger}`, ...(flags.ignored?.length ? [] : []), r.output].join('\n')};
}

// Change fewer-mechanical-steps, decision 3: `osgk change.execute [<name>] --status`, the task state without the card. Admission only:
// no label check, no label write, nothing written. Prints plan.progress and the next unticked task.
export function execStatusCommand({action, rest, si, env = process.env, cwd = process.cwd(), me = caller(env)}) {
  const usage = 'usage: osgk change.execute [<change name>] --status';
  if (action !== 'change.execute') throw new Refusal(`--status belongs to change.execute or change.complete\n${USAGE}`, 2);
  const names = rest.filter((x, i) => i !== si);
  if (names.length > 1 || names.some(x => x.startsWith('--'))) throw new Refusal(usage, 2);
  if (!names.length) names.push(nameFromLabel(action, env, usage, me));
  const place = placement(cwd);
  if (!place.top) throw new Refusal(`not-a-checkout (stop): ${cwd} is not in a Git checkout. Run the command from the change's worktree.`);
  const name = names[0], ad = admitChange({place, action, name, env, after: o => admitExecute({...o, name})});
  if (!ad.ok) throw new Refusal(ad.message);
  const file = join(ad.wt, 'openspec/changes', name, 'tasks.md'), ts = existsSync(file) ? readTasks(readFileSync(file, 'utf8')) : [], next = ts.find(t => !t.done);
  return {out: [planProgress(ad.wt, name, env), next ? `next: ${next.id} ${next.text.slice(0, 90)}` : 'next: none (every task is ticked)'].join('\n'), exit: 0};
}

// C6 D1: `osgk change.complete [<name>] --step <id> [--apply]`, and (change fewer-mechanical-steps) `--run [--judged]` and `--status`.
// Returns a promise of {out, exit}. --step and --run share one admission: the completion worker, the label and the owner's yes.
export async function stepCommand({action, rest, si, env = process.env, cwd = process.cwd(), me = caller(env), find = t => findSessions(t, cwd, me, env), runOpts = {}}) {
  const usage = 'usage: osgk change.complete [<change name>] --step <ready-to-archive | resolve-before-archive | archive-change | links-and-integration-check | record-completion> [--apply] | --run [--judged] | --status';
  if (action !== 'change.complete') throw new Refusal(`${rest[si]} belongs to change.complete\n${USAGE}`, 2);
  const mode = rest[si], step = mode === '--step' ? rest[si + 1] : null;
  const left = rest.filter((x, i) => i !== si && !(mode === '--step' && i === si + 1)), apply = left.includes('--apply'), judged = left.includes('--judged'), names = left.filter(x => x !== '--apply' && x !== '--judged');
  if ((mode === '--step' && (!step || step.startsWith('--'))) || (mode !== '--step' && apply) || (mode !== '--run' && judged) || names.length > 1 || names.some(x => x.startsWith('--'))) throw new Refusal(usage, 2);
  if (!names.length) names.push(nameFromLabel(action, env, usage, me));
  const place = placement(cwd), what = mode === '--step' ? `change.complete --step ${step}` : `change.complete ${mode}`;
  if (mode !== '--status' && me.reference && (currentState(me, env).state?.profile ?? 'planner') !== 'worker') throw new Refusal(completionInWorker(names[0], what, place.primary ?? cwd));   // K2 D9 item 7
  const ad = admitComplete({place, name: names[0], env});
  if (!ad.ok) throw new Refusal(ad.message);
  if (mode === '--status') return {out: completionStatus({ad, name: names[0]}).output, exit: 0};
  // K2 D9 item 7 (2b.5 Finding 7): the worker's label names this change and change.complete, and the owner's yes is recorded
  const wl = me.reference ? currentState(me, env).state?.label : null, target = `change ${names[0]}`;
  if (me.reference && (wl?.target !== target || wl?.action !== 'change.complete')) throw new Refusal(`completion-in-worker (stop): ${what} runs in the completion worker of ${target}; this worker session's label names ${wl ? `${wl.target ?? 'no target'}, ${wl.action ?? 'no action'}` : 'nothing'}. Start the completion worker: ${handOn(names[0], place.primary ?? cwd)}. Nothing was written.`);
  if (!acceptedYes(ad.wt, names[0], ad.delivery)) throw new Refusal(`no-acceptance (retry-safe): the completion steps run only after the owner's yes: no acceptance entry with approved: yes names the delivery commit ${String(ad.delivery).slice(0, 9)}. Acceptance is the planner session's (owner-acceptance). Nothing was written.`);
  // 2b.5 Finding 6: a follow-up draft counts over the committed copy only when this change's planner sessions or this session made it
  const sessions = [...new Set([...(me.reference ? [me.reference] : []), ...plannerRefs(find, target)])];
  const common = {ad, repo: place.primary, name: names[0], defaultRef: completionDefault(place.primary).ref, env, session: me.reference ?? null, sessions};
  const r = mode === '--run' ? await runAll({...common, judged, ...runOpts}) : await runStep({...common, step, apply});
  if (r.code) throw new Refusal(r.message);
  return {out: r.output, exit: r.exit ?? 0};
}

// One command, one cache of the harness's answers (R2b): a route or a start looks up the target's sessions several times.
// The session adapter clears it on any call that may change what the harness shows.
export function main(argv, env = process.env) { return withHostCache(() => mainNow(argv, env)); }
function mainNow(argv, env) {
  const [action, ...rest] = argv;
  if (!action || action === 'help' || action === '--help') return {out: USAGE};
  if (!ACTIONS.includes(action)) throw new Refusal(`not-built (stop): osgk ${action} is not built yet.`);
  if (rest[0] === 'help' || rest.includes('--help')) return {out: USAGE};   // R2b D2.1
  if (DISPATCHED[action]) throw new Refusal(reviewerOnly(action));
  const pi = rest.indexOf('--part');
  if (pi >= 0) {
    const n = Number(rest[pi + 1]);
    if (!Number.isInteger(n) || n < 1) throw new Refusal(`--part needs a part number\n${USAGE}`, 2);
    const me = caller(env);
    if (!me.reference) throw new Refusal('no-session (stop): a card\'s parts belong to the session that made it; run this inside that session.');
    try { return {out: partOf(me.reference, n, action, env)}; } catch (e) { throw new Refusal(`no-part (stop): ${e.message}`); }
  }
  const si = ['--step', ...(action === 'change.complete' ? ['--run'] : []), ...(['change.complete', 'change.execute'].includes(action) ? ['--status'] : [])].map(f => rest.indexOf(f)).find(i => i >= 0) ?? -1;
  if (si >= 0 && action === 'change.execute' && rest[si] === '--status') return execStatusCommand({action, rest, si, env});
  if (si >= 0) return stepCommand({action, rest, si, env});
  const ti = rest.indexOf('--tick');
  if (ti >= 0) return tickCommand({action, rest, ti, env});
  const di = rest.indexOf('--done');
  if (di >= 0) return doneCommand({action, rest, di, env});
  const ri = rest.indexOf('--route');
  if (ri >= 0) {
    const decided = {}; let change = null, name = null, ownerWords = null, reset = null, to = null, entry = null, where = null;
    for (let i = 0; i < rest.length; i++) {
      const x = rest[i], v = rest[i + 1];
      if (x === '--route') { name = v; i++; }
      else if (x === '--decided') { const eq = (v ?? '').indexOf('='); if (eq < 1) throw new Refusal(`--decided needs <step>=<answer>\n${USAGE}`, 2); decided[v.slice(0, eq)] = v.slice(eq + 1); i++; }
      else if (x === '--change') { change = v; i++; }
      else if (x === '--approval') { ownerWords = v; i++; }
      else if (x === '--to') { to = v ?? null; i++; }
      else if (x === '--entry') { entry = v ?? null; i++; }
      else if (x === '--where') { where = v ?? ''; i++; }
      else if (x === '--continue') throw new Refusal(`bad-option (retry-safe): --continue is removed: the owner's reply at the round limit is an owner turn; take the route again without it. Nothing was committed.`);
      else if (x === '--reset') { reset = {...(reset ?? {}), to: v}; i++; }
      else if (x === '--reason') { reset = {...(reset ?? {}), reason: v}; i++; }
      else throw new Refusal(`unexpected argument "${x}"${didYouMean(x, ROUTE_OPTIONS)}\n${USAGE}`, 2);
    }
    if (!name) throw new Refusal(`--route needs a route name\n${USAGE}`, 2);
    if (reset && !reset.to) throw new Refusal(`--reason goes with --reset fresh\n${USAGE}`, 2);
    const r = route({action, routeName: name, decided, change, ownerWords, reset, to, entry, where, env});
    return {out: r.output, exit: r.exit};
  }
  const ui = rest.indexOf('--unit'), unit = ui >= 0 ? rest[ui + 1] ?? null : null;
  if (ui >= 0 && !['research.execute', 'execute.worker'].includes(action)) throw new Refusal(`--unit belongs to research.execute and execute.worker\n${USAGE}`, 2);
  const ii = rest.indexOf('--idea'), ideaSlug = ii >= 0 ? rest[ii + 1] ?? null : null;   // C6 D6: review.dispose --idea <slug>
  if (ii >= 0 && (action !== 'review.dispose' || !ideaSlug || ideaSlug.startsWith('--'))) throw new Refusal(`--idea <slug> belongs to review.dispose\n${USAGE}`, 2);
  const oi = rest.indexOf('--owner'), owner = oi >= 0 ? rest[oi + 1] ?? null : null;
  const mi = rest.indexOf('--owner-message-file'), ownerMessageFile = mi >= 0 ? rest[mi + 1] ?? null : null;   // D10: the hand-off's task
  if (mi >= 0 && (!ownerMessageFile || ownerMessageFile.startsWith('--'))) throw new Refusal(`missing-option (retry-safe): --owner-message-file needs a file\n${USAGE}`, 2);
  if (oi >= 0) {   // R2a D3: one line, no control characters, no Osgk- prefix
    const bad = ownerProblem(owner);
    if (bad) throw new Refusal(`bad-option (retry-safe): --owner ${bad}. Nothing was written.`);
  }
  const drop = new Set([...(ui >= 0 ? [ui, ui + 1] : []), ...(oi >= 0 ? [oi, oi + 1] : []), ...(mi >= 0 ? [mi, mi + 1] : []), ...(ii >= 0 ? [ii, ii + 1] : [])]);
  const left = rest.filter((_, i) => !drop.has(i));
  const unknown = left.find(x => x.startsWith('--') && x !== '--full');
  if (unknown) throw new Refusal(`unknown option "${unknown}"${didYouMean(unknown, USAGE)}\n${USAGE}`, 2);
  const slugs = left.filter(x => !x.startsWith('--'));
  if (ideaSlug) { if (slugs.length) throw new Refusal(`review.dispose takes a change name or --idea <slug>, not both\n${USAGE}`, 2); return {out: start({action, slug: ideaSlug, target: `idea ${ideaSlug}`, full: left.includes('--full'), owner, ownerMessageFile, env}).output}; }
  if (!slugs.length && LABEL_NAMED.includes(action)) slugs.push(nameFromLabel(action, env, USAGE));
  if (slugs.length !== 1) throw new Refusal(`${action} needs one ${CHANGE_ACTIONS.includes(action) ? 'change name' : 'idea slug'}\n${USAGE}`, 2);
  return {out: start({action, slug: slugs[0], full: left.includes('--full'), unit, owner, ownerMessageFile, env}).output};
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  // Step 0 of a start, a --part call and a route (D2, D8): where the output goes (D10).
  const argv = process.argv.slice(2);
  if (ACTIONS.includes(argv[0]) && argv.length > 1 && argv[1] !== 'help' && !argv.includes('--help')) {   // the usage needs no whole-output check (R2b D2.1)
    const t = outputTarget();
    if (!t.ok) {
      const line = outputCutLine(t.where, argv) + '\n';
      try { writeSync(1, line); } catch {}
      if (!samePlace(1, 2)) try { writeSync(2, line); } catch {}
      process.exit(1);
    }
  }
  try { const r = await main(argv); process.stdout.write(r.out.replace(/\n?$/, '\n')); if (r.exit) process.exit(r.exit); }
  catch (e) { if (e instanceof Refusal) { console.error(e.message); process.exit(e.exit); } console.error(`failed (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
