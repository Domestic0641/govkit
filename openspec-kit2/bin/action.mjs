// The action commands' skeleton (C3b design D1, D2): `osgk <action> [<idea slug>]` starts or re-enters one of the four planning
// actions in the calling session; `osgk <action> --part <n>` prints one part of the card last made for this session. Everything
// specific to an action comes from framework.md. Names no harness: the session adapter does that.
// Usage: node bin/action.mjs <action> [<idea slug>] [--full] | <action> --part <n>
// Step 0 of each call: output piped to another program or sent to a file is refused output-cut (D10).
// Exit codes: 0 done; 1 refused (one line: code (recovery class): what and how to fix); 2 bad usage.
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {realpathSync, writeSync, rmSync} from 'node:fs';
import {outputTarget, outputCutLine, samePlace} from './lib/output-check.mjs';
import {resolve} from 'node:path';
import {load, printedFacts} from './lib/framework.mjs';
import {renderCard} from './lib/render.mjs';
import {caller, currentState, isReady, store} from './lib/session-adapter.mjs';
import {labelText, sessionName} from './lib/label.mjs';
import {givenFromFile, recordEntries} from './lib/given.mjs';
import {deliver, partOf, cardCheck} from './lib/delivery.mjs';
import {ledgerOf} from './lib/dispatch.mjs';
import {ACTIONS, CHANGE_ACTIONS, DISPATCHED, labelCheck, admit, plannerLookup, placement, lineageOf} from './lib/action-admission.mjs';
import {admitChange, openItemsChange, linesUnresolved, planProgress, runBlockChange, admitReview, reviewCoverage, passOrHold, acceptancePreview} from './lib/change-start.mjs';
import {readiness, trailer as readinessTrailer} from './lib/readiness.mjs';
import {runBlock, decidedOptions, openItems, factSlots, fillSlots, baseOf, qualifiedDefault} from './lib/action-start.mjs';
import {findSessions, doReturn, startRun} from './session.mjs';
import {claimPlanner, TargetBusy, routeLeadsTo, recoveryOf} from './lib/session-ops.mjs';
// Whether a planner session of the target, open or closed, records the entry `key` as the one it was started for (Sb D1).
export const freshUsed = (target, find) => key => find(target).sessions.some(s => s.profile === 'planner' && s.freshFor === key);
import {decide, prepare, message, commit, prepareChange, commitChange, fillBecame, changeRecordsMissing} from './lib/route.mjs';
import {worktreeVerify} from './lib/change-place.mjs';
import {preflight} from './openspec-preflight.mjs';
import {approvalCommit} from './lib/chain.mjs';
import {contextOf, contextLedgers} from './lib/action-admission.mjs';
import {packetOf, unitFile, planUnits, unitReports, fold} from './lib/research-units.mjs';
import {readAt} from './lib/git-store.mjs';
import {ideasRead} from './lib/state.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
const USAGE = 'usage: osgk <action> [<idea slug> | <change name>] [--full] | research.execute <idea slug> --unit <name> | <action> --part <n> | <action> --route "<route name>" [--decided <step>=<answer> …] [--change <name>] [--approval "<owner\'s words>"] [--reset fresh --reason "<text>"]';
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
export function start({action, slug, target: given = null, full = false, unit = null, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me)}) {
  // C4 D1: the target is `idea <slug>` or `change <name>`; an action of CHANGE_ACTIONS takes a change
  if (DISPATCHED[action]) throw new Refusal(reviewerOnly(action));
  const tg = given ?? (CHANGE_ACTIONS.includes(action) ? `change ${slug}` : `idea ${slug}`);
  if (tg.startsWith('change ')) return startChange({action, name: tg.slice(7), full, cwd, env, me, find});
  // 1. the caller
  if (!me.reference) throw new Refusal(`no-session (stop): ${action} runs inside an agent session, because an action needs a label and a label needs a session. To print a card outside a session use node bin/render.mjs ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), target = `idea ${slug}`;
  const {state} = currentState(me, env), label = state?.label ?? null;
  // 2. the label check: a label for the idea or for a change its origin entry names is one target (C4 D1, the lineage)
  const lin = lineageOf(placement(cwd).primary ?? null, target);
  const lc = labelCheck(label, {action, target, lineage: lin.names});
  if (!lc.ok) throw new Refusal(lc.message);
  // 3. admission
  const worked = label?.mode === 'GOVERNED' && lin.names.includes(label.target);
  // C4 D11: a re-entry of change.propose from the worktree of a change the idea's lineage names is admitted there
  const branch = placement(cwd).branch, here = action === 'change.propose' ? lin.names.find(n => n.startsWith('change ') && branch === `change/${n.slice(7)}`)?.slice(7) ?? null : null;
  const ad = admit({cwd, action, slug, change: here, contextField: a.fields.Context, worked, leadsTo: r => routeLeadsTo('review.dispose', r), used: freshUsed(target, find)});
  if (!ad.ok) throw new Refusal(ad.message);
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
  const next = {mode: 'GOVERNED', target, action}, profile = state?.profile ?? (String(a.fields.Profile ?? '').trim() || 'planner');
  const name = sessionName(next, profile);
  const claim = () => {
    if (isPlannerAction) {   // Sb D2: an action whose Profile is not planner skips the planner lookup and the target lock
      const pl = plannerLookup(target, me.reference, find, {lineage: lin});
      if (!pl.ok) throw new Refusal(pl.message);
    }
    if (!isReady(me.reference, env)) throw new Refusal('session-store-missing (stop): the session has no label store loaded (no ready file); start the session in a project where the kit is installed');
    return store(me, {label: next, profile, startedBy: state?.startedBy ?? null, name, ...(state?.replaces ? {replaces: state.replaces} : {}), ...(state?.freshFor ? {freshFor: state.freshFor} : {}),
      ...(state?.pendingContext ? {pendingContext: state.pendingContext} : {}), ...(unit ? {unit} : state?.unit !== undefined ? {unit: state.unit} : {})}, {name, env});
  };
  let warning;
  try { ({warning} = profile === 'planner' && isPlannerAction ? claimPlanner(ad.place.primary, target, claim, {env}) : claim()); }
  catch (e) { if (e instanceof TargetBusy) throw new Refusal(e.message); throw e; }
  // 6. the helpers
  const repo = ad.place.primary, def = qualifiedDefault(repo), base = baseOf(repo, def.ref);
  const held = givenFromFile(me.file);
  const heldIds = full ? [] : Object.keys(held.rules).filter(id => held.rules[id] === 'held' && doc.rules.some(r => r.id === id));
  const oi = openItems(repo, {action, slug, defaultRef: def.ref});
  const facts = factSlots(repo, {printed: printedFacts(doc, a), slug, env, defaultRef: def.ref});
  // 7. the card
  const card = fillSlots(renderCard(doc, action, join(KIT, 'templates'), {given: heldIds, full}), {openItemsText: oi.text, facts});
  const routes = routesOf(a), dec = decidedOptions(routes);
  const packetText = packet ? `\n\n## The packet: unit ${packet.name}\n\nFrom the drafted plan entry in ${join(repo, `ideas/${slug}/research.md`)}. Draft one report entry for each question, with its outcome (answered, stopped at the budget, blocked, or owner question with the question), in ${join(repo, unitFile(slug, packet.name))}: \`./osgk record-header --file ${unitFile(slug, packet.name)} --record research --kind report …\`. Follow-ups go through \`./osgk follow-up add\`. Then: \`./osgk research.execute --route return\`.\n\n${packet.packet}` : '';
  const make = line => card.replace('<!-- slot: run block -->', () => runBlock({action, slug, label: next, replaced: label ? labelText(label).replace(/\n/g, ' · ') : 'no label', reference: me.reference, date: today(), base, primary: repo, routes, decidedOptions: dec, deliveryLine: line}) + packetText);
  const d = deliver({reference: me.reference, action, make, env});
  const pre = [`label replaced: ${label ? labelText(label).replace(/\n/g, ' · ') : 'no label'}`, ...(warning ? [warning] : []), ...(def.note ? [def.note] : []), ...(held.note && !full ? [held.note] : [])];
  return {output: `${pre.join('\n')}\n${d.output}`, delivery: d, label: next, replaced: label, held: heldIds, openItems: oi, facts};
}

// A change target's start (C4 D1): the lineage's label check, D1's admission, the lookup and the label under the lineage's
// lock, then the card with the change's run block, open items and facts. Commits nothing (G4).
export function startChange({action, name, full = false, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me)}) {
  if (!me.reference) throw new Refusal(`no-session (stop): ${action} runs inside an agent session, because an action needs a label and a label needs a session. To print a card outside a session use node bin/render.mjs ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), target = `change ${name}`;
  const place = placement(cwd);
  if (!place.top) throw new Refusal(`not-a-checkout (stop): ${cwd} is not in a Git checkout. Run the command from the change's worktree.`);
  const {state} = currentState(me, env), label = state?.label ?? null, lin = lineageOf(place.primary, target);
  const lc = labelCheck(label, {action, target, lineage: lin.names});
  if (!lc.ok) throw new Refusal(lc.message);
  const ad = admitChange({place, action, name, env});
  if (!ad.ok) throw new Refusal(ad.message);
  const rv = action === 'review.planning' ? admitReview({repo: place.primary, wt: ad.wt, name, tip: ad.tip}) : null;   // C4 D5
  if (rv && !rv.ok) throw new Refusal(rv.message);
  const next = {mode: 'GOVERNED', target, action}, profile = state?.profile ?? (String(a.fields.Profile ?? '').trim() || 'planner');
  const sname = sessionName(next, profile);
  const claim = () => {
    const pl = plannerLookup(target, me.reference, find, {lineage: lin});
    if (!pl.ok) throw new Refusal(pl.message);
    if (!isReady(me.reference, env)) throw new Refusal('session-store-missing (stop): the session has no label store loaded (no ready file); start the session in a project where the kit is installed');
    const {label: _l, name: _n, ...kept} = state ?? {};   // the profile and the stored state stay (G8)
    return store(me, {...kept, label: next, profile, startedBy: state?.startedBy ?? null, name: sname}, {name: sname, env});
  };
  let warning;
  try { ({warning} = profile === 'planner' ? claimPlanner(place.primary, target, claim, {env}) : claim()); }
  catch (e) { if (e instanceof TargetBusy) throw new Refusal(e.message); throw e; }
  const repo = place.primary, def = qualifiedDefault(repo), base = ad.tip;
  const held = givenFromFile(me.file);
  const heldIds = full ? [] : Object.keys(held.rules).filter(id => held.rules[id] === 'held' && doc.rules.some(r => r.id === id));
  const oi = openItemsChange(repo, {action, name, wt: ad.wt, tip: ad.tip});
  const printed = printedFacts(doc, a);
  const facts = {...factSlots(ad.wt, {printed: printed.filter(f => !['plan.progress', 'review.coverage'].includes(f)), slug: lin.idea, env, defaultRef: def.ref}),   // the project's context read where the change's openspec/ is
    ...(printed.includes('plan.progress') ? {'plan.progress': planProgress(ad.wt, name, env)} : {}),
    ...(printed.includes('review.coverage') ? {'review.coverage': reviewCoverage(repo, ad.tip, name)} : {})};
  const card = fillSlots(renderCard(doc, action, join(KIT, 'templates'), {given: heldIds, full}), {openItemsText: oi.text, facts});
  const routes = routesOf(a), was = label ? labelText(label).replace(/\n/g, ' · ') : 'no label';
  const make = line => card.replace('<!-- slot: run block -->', () => runBlockChange({action, name, label: next, replaced: was, reference: me.reference, date: today(), base, primary: repo, wt: ad.wt, status: ad.status, routes, deliveryLine: line, defaultRef: def.ref, review: rv && {...rv, coverage: reviewCoverage(repo, ad.tip, name)}}));
  const d = deliver({reference: me.reference, action, make, env});
  const pre = [`label replaced: ${was}`, `label now: ${labelText(next).replace(/\n/g, ' · ')}`, ...(warning ? [warning] : []), ...(def.note ? [def.note] : []), ...(held.note && !full ? [held.note] : [])];
  return {output: `${pre.join('\n')}\n${d.output}`, delivery: d, label: next, replaced: label, held: heldIds, openItems: oi, facts, worktree: ad.wt};
}

// The checks a route runs after its drafts are prepared and before any write (C4 D2): `<action>/<route>` → fn({repo, wt, name,
// files, env}) returning null (go on, no trailer), {trailer} (go on, the trailer added to the commit) or {refusal} (nothing is
// written). Generic, so that later routes may name their own; only `plan written` has one.
export const BEFORE_COMMIT = {
  'change.write/plan written': ({repo, wt, name, files, tip, env}) => {
    const frozen = files.filter(f => [`openspec/changes/${name}/proposal.md`, `openspec/changes/${name}/design.md`].includes(f.path)).map(f => f.path);
    if (frozen.length) return {refusal: `meaning-edited (stop): ${frozen.join(' and ')} changed in the worktree since the approval commit. The proposal and design are frozen: what undermines them leaves through the meaning check (meaning-still-holds), not through an edit here. Nothing was committed.`};
    const lu = linesUnresolved({wt, name, pasted: openItemsChange(repo, {action: 'change.write', name, wt, tip}).lines});
    if (lu) return {refusal: lu};
    const r = readiness({repo, wt, name, env});
    if (!r.ok) return {refusal: [`plan-not-ready (retry-safe): plan-readiness found ${r.lines.length} failure${r.lines.length === 1 ? '' : 's'}; go back to write-plan, fix each, and run the route again. Nothing was committed.`, ...r.lines.map(l => `- ${l}`)].join('\n')};
    return {trailer: readinessTrailer(r)};
  },
  // C4 D9: lines-open, no-approval; the trailer Osgk-Authority
  'review.planning/plan passed': o => planOnlyLedger(o) ?? passOrHold({...o, drafted: ledgerOf(o.wt, o.name).drafted}),
  'review.planning/hold': o => planOnlyLedger(o) ?? passOrHold({...o, drafted: ledgerOf(o.wt, o.name).drafted}),
};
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
const RELAY = 'Relay the acceptance preview above to the owner as printed, with each task\'s marks, and end your reply with no question.';
export const RELAY_LAST = {
  'review.planning/plan passed': `${RELAY} Execution is not built yet (C5); the change waits at its reviewed plan.`,
  'review.planning/hold': `${RELAY} The change is held at the owner's 'plan only'.`,
};

// A change target's route (C4 D1, "The route side"): the label is `change <name>`; the route commits the change folder's files
// in the worktree on change/<name> and nothing on ideas.
function routeChange({doc, action, a, routes, r, label, state, dec, me, find, cwd, env, ownerWords, reset, launch, beforeCommit}) {
  const name = label.target.slice(7), place = placement(cwd), target = label.target;
  const lin = lineageOf(place.primary, target), slug = lin.idea;
  const ad = admitChange({place, action, name, env});
  if (!ad.ok) throw new Refusal(ad.message.replace(/Nothing was written\.$/, 'Nothing was committed.'));
  let pc; try { pc = prepareChange({wt: ad.wt, name, label, routeName: r.name}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
  // C4 D2: the check before the commit
  const hook = beforeCommit !== undefined ? beforeCommit : BEFORE_COMMIT[`${action}/${r.name}`] ?? null;
  const checked = hook ? hook({repo: place.primary, wt: ad.wt, name, files: pc.files, tip: ad.tip, env}) : null;
  if (checked?.refusal) throw new Refusal(checked.refusal);
  const go = () => {
    const plan = settleRoute({doc, action, r, slug, target, change: name, me, find, repo: place.primary, ownerWords, reset});
    const out = []; let made = null;
    if (!pc.files.length) out.push(`nothing committed: route "${r.name}" has no file of openspec/changes/${name}/ to commit in ${ad.wt}.`);
    else {
      const msg = message({action, route: r, decided: dec, slug: name, reference: me.reference, writes: pc.files.flatMap(f => f.added), target: `change/${name}`, context: [state?.pendingContext, plan.line].filter(Boolean).join('; ') || null}).trimEnd() + (checked?.trailer ? `\n${checked.trailer}` : '') + '\n';
      try { made = commitChange({wt: ad.wt, name, files: pc.files, msg}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
      out.push(`committed ${made} on change/${name} in ${ad.wt}: ${msg.split('\n')[0]}`, `files: ${pc.files.map(f => f.path).join(', ')}`);
    }
    out.push('not published: publication under the policy is checkpoint-publish\'s, which is not built.');
    if (checked?.lines) out.push(...checked.lines);
    const after = AFTER_COMMIT[`${action}/${r.name}`];
    if (after && made) out.push(after({repo: place.primary, commit: made, name}));
    const relay = made ? RELAY_LAST[`${action}/${r.name}`] : null;
    if (plan.kind === 'end' && r.name === 'hold' && action === 'review.planning') { out.push('outcome: held until the owner starts it.', ...(relay ? [relay] : [])); return {output: out.join('\n'), exit: 0, commit: made}; }
    if (plan.kind === 'end') { out.push(`outcome: ${r.to}.`); return {output: out.join('\n'), exit: 0, commit: made}; }
    if (plan.kind === 'not-built') { out.push(`not-built (stop): osgk ${r.to} is not built yet${r.to === 'change.execute' ? ' (C5)' : ''}. The route is committed.`, ...(relay ? [relay] : [])); return {output: out.join('\n'), exit: 1, commit: made}; }
    if (plan.kind === 'return') {
      const rr = launch.doReturn(['--target', target, '--action', r.to, '--covered-by', plan.coveredBy], {env, cwd});
      if (rr.result !== 'self') {
        const ok = ['delivered', 'queued', 'started-fresh', 'reopened'].includes(rr.result);
        out.push(`route kind: return to the planner session ${plan.to} (${plan.toState}).`, `return: ${rr.result}${rr.reference ? ` ${rr.reference}` : ''}`, ok ? `your turn ends: ${r.to} for ${target} continues in that session. Do not start it here.` : 'the route is committed, and the work was not handed on: settle the return above before anything else.');
        return {output: out.join('\n'), exit: ok ? 0 : 1, commit: made, returned: rr};
      }
    }
    if (plan.kind === 'fresh') { out.push(`not-built (stop): a fresh planner session from a change target's route is not built. The route is committed.`); return {output: out.join('\n'), exit: 1, commit: made}; }
    let s2; try { s2 = start({action: r.to, target: CHANGE_ACTIONS.includes(r.to) ? target : `idea ${slug}`, cwd, env, me, find}); } catch (e) {
      if (!(e instanceof Refusal)) throw e;
      out.push(`${e.message} The route is committed; start ${r.to} once the refusal is cleared.`);
      return {output: out.join('\n'), exit: e.exit, commit: made};
    }
    out.push(s2.output);
    return {output: out.join('\n'), exit: 0, commit: made, next: s2};
  };
  if (r.kind === 'end' || !ACTIONS.includes(r.to)) return go();
  try { return claimPlanner(place.primary, target, go, {env}); } catch (e) { if (e instanceof TargetBusy) throw new Refusal(`${e.message.replace(/ Run the command again\.$/, '')} Nothing was committed; run the route again.`); throw e; }
}

// A route (D8). opts: {action, routeName, decided: {step: answer}, change, cwd, env, me, find}. Returns {output, exit, commit}.
export function route({action, routeName, decided = {}, change = null, ownerWords = null, reset = null, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me, env), beforeUpdate, beforeCommit, launch = {doReturn, startRun}}) {
  if (action === 'research.execute') return researchReturn({routeName, cwd, env, me, find, launch});
  if (!me.reference) throw new Refusal(`no-session (stop): a route of ${action} runs inside the session that is in ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), routes = routesOf(a);
  const {state} = currentState(me, env), label = state?.label ?? null;
  // 1. the label check and the route
  const lc = labelCheck(label, {action, target: label?.target ?? '', route: true});
  if (!lc.ok) throw new Refusal(lc.message);
  if (label.action !== action || !/^(idea [a-z0-9-]+|change [a-z0-9][a-z0-9.-]*)$/.test(label.target)) throw new Refusal(`label-elsewhere (owner-action): this session is in ${label.action} for ${label.target}, not in ${action}. Nothing was written.`);
  const isChange = label.target.startsWith('change '), slug = label.target.slice(isChange ? 7 : 5), r = routes.find(x => x.name === routeName);
  if (!r) throw new Refusal(`no-such-route (stop): ${action} has no route "${routeName}". Its routes: ${routes.map(x => `"${x.name}"`).join(', ')}. Nothing was committed.`);
  // 1a. the card (D10, "A route waits for the whole card")
  const cc = cardCheck({reference: me.reference, action, slug, entries: recordEntries(me.file), place: me.file ?? undefined, env});
  if (!cc.ok) throw new Refusal(cc.message);
  if (isChange) {
    if (change !== null && change !== slug) throw new Refusal(`bad-option (retry-safe): this session's label is for change ${slug}; --change ${change} names another. Nothing was committed.`);
    let dec; try { dec = decide(r, decided); } catch (e) { throw new Refusal(e.message); }
    return routeChange({doc, action, a, routes, r, label, state, dec, me, find, cwd, env, ownerWords, reset, launch, beforeCommit});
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
  // Sb D2: research complete folds the unit files into research.md (in memory; the unit files are removed after the commit)
  let folded = null;
  if (action === 'idea.research' && r.name === 'research complete') { try { folded = fold(repo, slug); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; } }
  let prep; try { prep = prepare({repo, slug, label, me: me.reference, routeName: r.name, folded}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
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
  // D9: the change's worktree, its folder's drafts and an approval commit already made
  let wt = null, pc = null, approval = null;
  if (mw) {
    try { wt = worktreeVerify(repo, change); } catch (e) { throw new Refusal(`no-worktree (stop): ${e.message}. Run ./osgk worktree create ${change} first. Nothing was committed.`); }
    try { pc = prepareChange({wt: wt.path, name: change, label, routeName: r.name}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
    approval = approvalCommit(repo, change, `refs/heads/change/${change}`);
    if (!pc.files.length && !approval) throw new Refusal(`no-change-folder (stop): openspec/changes/${change}/ in ${wt.path} has nothing to commit and change/${change} has no approval commit. Write the change folder first. Nothing was committed.`);
    // C4 D16 item 4: the plan is change.write's; item 3: each pasted line resolved on re-entry
    const keep = ['proposal.md', 'design.md', '.openspec.yaml', 'ledger.md'].map(f => `openspec/changes/${change}/${f}`), plan = pc.files.map(f => f.path).filter(f => !keep.includes(f));
    if (plan.length) throw new Refusal(`plan-edited (stop): this route would commit ${plan.join(', ')}; meaning written commits only the proposal, the design, .openspec.yaml and the change ledger. The plan (tasks.md, specs/ and the plan's drafts) is change.write's. Nothing was committed.`);
    const lu = linesUnresolved({wt: wt.path, name: change, pasted: openItems(repo, {action, slug, defaultRef: qualifiedDefault(repo).ref}).lines});
    if (lu) throw new Refusal(lu);
    const crm = changeRecordsMissing({repo, wt: wt.path, name: change, slug, files: prep.files, approval, ideasRef: ideasRead(repo)?.ref ?? null});
    if (crm) throw new Refusal(crm);
    // G9 (C4 design D3): the ordinary preflight before commit 1, OpenSpec's lines kept
    const pf = preflight({repo: wt.path, change, env});
    if (!pf.ok) throw new Refusal(`preflight-failed (stop): openspec-preflight (ordinary) in ${wt.path}: ${pf.failure}. Nothing was committed on either branch.`);
  }
  // 6. admission again
  const ad = admit({cwd, action, slug, change, route: r.name, routes: routes.map(x => x.name)});
  if (!ad.ok) throw new Refusal(ad.message);
  if (ad.tip !== prep.tip) throw new Refusal(`changed (stop): the ideas tip moved while the route read its drafts. Run the command again. Nothing was committed.`);
  // 6a. where the target action runs, settled before the commit so that the commit can carry the Osgk-Context line (Sb D1),
  // under the target lock from the lookup through the commit and the call it makes (D3).
  const target = label.target;
  const go = () => {
  const plan = settleRoute({doc, action, r, slug, target, change: change ?? label.change ?? null, me, find, repo, ownerWords, reset});
  // 7. the commit (for meaning written: commit 1 on change/<name>, then commit 2 on ideas)
  const out = [], others = prep.others.map(d => `- ${d.path} in ${d.checkout}`);
  let made = null, made1 = null;
  if (mw) {
    if (pc.files.length) {
      const msg1 = message({action, route: r, decided: dec, slug, reference: me.reference, writes: pc.files.flatMap(f => f.added), target: `change/${change}`, context: [state?.pendingContext, plan.line].filter(Boolean).join('; ') || null});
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
    const msg = message({action, route: r, decided: dec, slug, reference: me.reference, writes: prep.files.flatMap(f => f.added), context: [made1 ? null : state?.pendingContext, researchLine, plan.line].filter(Boolean).join('; ') || null});
    let c; try { c = commit({repo, files: prep.files, msg, beforeUpdate}); } catch (e) {
      const stands = made1 ? ` The commit ${made1} on change/${change} stands; run the route again to make only the commit on ideas.` : '';
      if (e.refusal) throw new Refusal(e.message + stands); throw e;
    }
    made = c.commit;
    out.push(`committed ${c.commit} on ideas: ${msg.split('\n')[0]}`, `files: ${prep.files.map(f => f.path).join(', ')}`);
    if (folded) { for (const f of folded.files) rmSync(join(repo, f), {force: true}); out.push(`folded into research.md and removed: ${folded.files.join(', ')}`); }
  }
  // the line stored for this session's first commit (Sb D4 step 3; S §7) is written now; the stored state drops it
  if (state?.pendingContext && (made || made1)) { const {pendingContext, schema, reference, ...rest} = state; store(me, rest, {name: state.name ?? sessionName(label, state.profile ?? 'planner'), env}); }
  if (noDisposition) out.push(noDisposition);
  if (others.length) out.push('other drafts, left where they are:', ...others);
  out.push('not published: publication under the policy is checkpoint-publish\'s, which is not built.');
  // 8. what comes next, as settled before the commit (Sb D1)
  if (plan.kind === 'end') { out.push(`outcome: ${r.to}.`); return {output: out.join('\n'), exit: 0, commit: made}; }
  if (plan.kind === 'not-built') { out.push(`not-built (stop): osgk ${r.to} is not built yet. The route is committed.`); return {output: out.join('\n'), exit: 1, commit: made, approval}; }
  if (plan.line && !made && !made1) out.push(`the reset line was not written: this route committed nothing (Osgk-Context: ${plan.line}).`);
  if (plan.kind === 'return') {
    // Kind 3: the work goes to the target's planner session, open or closed (D4), and this session's turn ends.
    const rr = launch.doReturn(['--target', target, '--action', r.to, '--covered-by', plan.coveredBy], {env, cwd});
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
    const {r: sr} = launch.startRun(plan.args, {env, cwd});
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
  let s2; try { s2 = toChange ? start({action: r.to, target: `change ${nextName}`, cwd: wt?.path ?? cwd, env, me, find}) : start({action: r.to, slug, cwd, env, me, find}); } catch (e) {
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

// The route kind (Sb D1), before the commit. Returns {kind: 'end'|'not-built'|'here'|'return'|'fresh', line?, ...}; refuses
// owner-words-needed when an effectively new correction's words do not name the older planner session. Writes nothing.
export function settleRoute({doc, action, r, slug, target, change, me, find, repo, ownerWords = null, reset = null}) {
  if (r.kind === 'end') return {kind: 'end'};
  if (!ACTIONS.includes(r.to)) return {kind: 'not-built'};
  const b = doc.actions.find(x => x.id === r.to), f = find(target);
  const ctx = contextOf(b.fields.Context, contextLedgers(repo, {slug, change}), {action: r.to, leadsTo: x => routeLeadsTo('review.dispose', x),
    used: key => f.sessions.some(s => s.profile === 'planner' && s.freshFor === key)});
  const planners = f.sessions.filter(s => s.profile === 'planner' && s.label?.target === target);
  const closed = planners.filter(s => s.reference !== f.planner && s.reference !== me.reference);
  const older = f.planner ? planners.find(s => s.reference === f.planner) ?? {reference: f.planner} : closed[0] ?? null;
  const via = `route ${r.name} of ${action} for ${target}`;
  if (ctx.context === 'fresh' || reset) {
    const base = ['--profile', 'planner', '--target', target, '--action', r.to, ...(older ? ['--replaces', older.reference] : [])];
    if (ctx.context === 'fresh') {
      const words = String(ownerWords ?? ctx.entry?.authority ?? '').trim();
      const names = older && words && (words.includes(older.reference) || (older.name && words.includes(older.name)));
      if (older && !names) throw new Refusal(`owner-words-needed (owner-action): ${r.to} for ${target} needs a fresh planner session for an effectively new correction (${ctx.entry.key}), and that replaces the planner session ${older.reference}${older.name ? ` (${older.name})` : ''}. The owner's yes must name it: pass their words as --approval "<owner's words>". Nothing was committed and nothing was started.`);
      return {kind: 'fresh', line: `fresh, effectively new correction, review disposition ${ctx.entry.n}`, replaces: older?.reference ?? null,
        args: [...base, '--fresh-for', ctx.entry.key, '--approval', words || `the owner's yes recorded in ${ctx.entry.key}`]};
    }
    return {kind: 'fresh', line: `fresh, ${reset.reason.trim()}`, replaces: older?.reference ?? null, args: [...base, '--reason', reset.reason.trim(), ...(String(ownerWords ?? '').trim() ? ['--approval', ownerWords.trim()] : ['--covered-by', `${via}, reset: ${reset.reason.trim()}`])]};   // always-ask refuses covered-by: the owner's words go as --approval
  }
  if (f.planner === me.reference || (!f.planner && !closed.length)) return {kind: 'here'};
  return {kind: 'return', to: older.reference, toState: f.planner ? 'open' : 'closed', coveredBy: via};
}

export function main(argv, env = process.env) {
  const [action, ...rest] = argv;
  if (!action || action === 'help' || action === '--help') return {out: USAGE};
  if (!ACTIONS.includes(action)) throw new Refusal(`not-built (stop): osgk ${action} is not built yet.`);
  if (DISPATCHED[action]) throw new Refusal(reviewerOnly(action));
  const pi = rest.indexOf('--part');
  if (pi >= 0) {
    const n = Number(rest[pi + 1]);
    if (!Number.isInteger(n) || n < 1) throw new Refusal(`--part needs a part number\n${USAGE}`, 2);
    const me = caller(env);
    if (!me.reference) throw new Refusal('no-session (stop): a card\'s parts belong to the session that made it; run this inside that session.');
    try { return {out: partOf(me.reference, n, action, env)}; } catch (e) { throw new Refusal(`no-part (stop): ${e.message}`); }
  }
  const ri = rest.indexOf('--route');
  if (ri >= 0) {
    const decided = {}; let change = null, name = null, ownerWords = null, reset = null;
    for (let i = 0; i < rest.length; i++) {
      const x = rest[i], v = rest[i + 1];
      if (x === '--route') { name = v; i++; }
      else if (x === '--decided') { const eq = (v ?? '').indexOf('='); if (eq < 1) throw new Refusal(`--decided needs <step>=<answer>\n${USAGE}`, 2); decided[v.slice(0, eq)] = v.slice(eq + 1); i++; }
      else if (x === '--change') { change = v; i++; }
      else if (x === '--approval') { ownerWords = v; i++; }
      else if (x === '--reset') { reset = {...(reset ?? {}), to: v}; i++; }
      else if (x === '--reason') { reset = {...(reset ?? {}), reason: v}; i++; }
      else throw new Refusal(`unexpected argument "${x}"\n${USAGE}`, 2);
    }
    if (!name) throw new Refusal(`--route needs a route name\n${USAGE}`, 2);
    if (reset && !reset.to) throw new Refusal(`--reason goes with --reset fresh\n${USAGE}`, 2);
    const r = route({action, routeName: name, decided, change, ownerWords, reset, env});
    return {out: r.output, exit: r.exit};
  }
  const ui = rest.indexOf('--unit'), unit = ui >= 0 ? rest[ui + 1] ?? null : null;
  if (ui >= 0 && action !== 'research.execute') throw new Refusal(`--unit belongs to research.execute\n${USAGE}`, 2);
  const left = ui >= 0 ? rest.filter((_, i) => i !== ui && i !== ui + 1) : rest;
  const unknown = left.find(x => x.startsWith('--') && x !== '--full');
  if (unknown) throw new Refusal(`unknown option "${unknown}"\n${USAGE}`, 2);
  const slugs = left.filter(x => !x.startsWith('--'));
  if (slugs.length !== 1) throw new Refusal(`${action} needs one ${CHANGE_ACTIONS.includes(action) ? 'change name' : 'idea slug'}\n${USAGE}`, 2);
  return {out: start({action, slug: slugs[0], full: left.includes('--full'), unit, env}).output};
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  // Step 0 of a start, a --part call and a route (D2, D8): where the output goes (D10).
  const argv = process.argv.slice(2);
  if (ACTIONS.includes(argv[0]) && argv.length > 1) {
    const t = outputTarget();
    if (!t.ok) {
      const line = outputCutLine(t.where, argv) + '\n';
      try { writeSync(1, line); } catch {}
      if (!samePlace(1, 2)) try { writeSync(2, line); } catch {}
      process.exit(1);
    }
  }
  try { const r = main(argv); process.stdout.write(r.out.replace(/\n?$/, '\n')); if (r.exit) process.exit(r.exit); }
  catch (e) { if (e instanceof Refusal) { console.error(e.message); process.exit(e.exit); } console.error(`failed (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
