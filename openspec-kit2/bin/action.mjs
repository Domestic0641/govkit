// The action commands' skeleton (C3b design D1, D2): `osgk <action> [<idea slug>]` starts or re-enters one of the four planning
// actions in the calling session; `osgk <action> --part <n>` prints one part of the card last made for this session. Everything
// specific to an action comes from framework.md. Names no harness: the session adapter does that.
// Usage: node bin/action.mjs <action> [<idea slug>] [--full] | <action> --part <n>
// Step 0 of each call: output piped to another program or sent to a file is refused output-cut (D10).
// Exit codes: 0 done; 1 refused (one line: code (recovery class): what and how to fix); 2 bad usage.
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {realpathSync, writeSync, rmSync, mkdtempSync, writeFileSync, existsSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {outputTarget, outputCutLine, samePlace} from './lib/output-check.mjs';
import {resolve} from 'node:path';
import {load, printedFacts} from './lib/framework.mjs';
import {renderCard} from './lib/render.mjs';
import {caller, currentState, isReady, store} from './lib/session-adapter.mjs';
import {labelText, sessionName, ownerProblem} from './lib/label.mjs';
import {givenFromFile, recordEntries} from './lib/given.mjs';
import {deliver, partOf, cardCheck} from './lib/delivery.mjs';
import {ACTIONS, labelCheck, admit, plannerLookup, placement} from './lib/action-admission.mjs';
import {runBlock, decidedOptions, openItems, factSlots, fillSlots, baseOf, qualifiedDefault} from './lib/action-start.mjs';
import {findSessions, doReturn, startRun} from './session.mjs';
import {claimPlanner, TargetBusy, routeLeadsTo, recoveryOf} from './lib/session-ops.mjs';
// Whether a planner session of the target, open or closed, records the entry `key` as the one it was started for (Sb D1).
export const freshUsed = (target, find) => key => find(target).sessions.some(s => s.profile === 'planner' && s.freshFor === key);
import {decide, prepare, message, commit, prepareChange, commitChange, fillBecame, changeRecordsMissing} from './lib/route.mjs';
import {worktreeVerify} from './lib/change-place.mjs';
import {approvalCommit} from './lib/chain.mjs';
import {contextOf, contextLedgers} from './lib/action-admission.mjs';
import {packetOf, unitFile, planUnits, unitReports, fold} from './lib/research-units.mjs';
import {readAt, git} from './lib/git-store.mjs';
import {traceGaps} from './lib/trace-table.mjs';
import {listFollowUps, addFollowUp, doneFollowUp} from './lib/follow-ups.mjs';
import {sectionLines, body as bodyOf, parseRecord} from './lib/records.mjs';
import {ideasRead, resolveTarget} from './lib/state.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
const USAGE = 'usage: osgk <action> [<idea slug>] [--full] [--owner "<owner\'s words>"] | research.execute <idea slug> --unit <name> | <action> --part <n> | <action> --route "<route name>" [--decided <step>=<answer> …] [--change <name>] [--approval "<owner\'s words>"] [--reset fresh --reason "<text>"] [--to "<idea <slug>|change <name>>" --entry <action>]';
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
export function start({action, slug, full = false, unit = null, owner = null, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me)}) {
  // 1. the caller
  if (!me.reference) throw new Refusal(`no-session (stop): ${action} runs inside an agent session, because an action needs a label and a label needs a session. To print a card outside a session use node bin/render.mjs ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), target = `idea ${slug}`;
  const {state} = currentState(me, env), label = state?.label ?? null;
  // 2. the label check
  const lc = labelCheck(label, {action, target});
  if (!lc.ok) throw new Refusal(lc.message);
  // 2a. the owner's direction (R2a D3): a start from no label needs the owner's words; a session labelled for the target keeps its own
  const direction = label?.mode === 'GOVERNED' && label.target === target ? label.direction ?? null : label ? null : owner ?? state?.pendingDirection ?? null;
  if (!label && !direction) throw new Refusal(`needs-direction (owner-action): this session has no label, so starting ${action} needs the owner's direction in their own words: --owner "<words>". Nothing was written.`);
  // 3. admission
  const worked = label?.mode === 'GOVERNED' && label.target === target;
  const ad = admit({cwd, action, slug, contextField: a.fields.Context, worked, leadsTo: r => routeLeadsTo('review.dispose', r), used: freshUsed(target, find),
    ...(state?.directionToCheck && direction ? {direction: {text: direction, target}} : {})});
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
  const next = {mode: 'GOVERNED', target, action, ...(direction ? {direction} : {})}, profile = state?.profile ?? (String(a.fields.Profile ?? '').trim() || 'planner');
  const name = sessionName(next, profile);
  const claim = () => {
    if (isPlannerAction) {   // Sb D2: an action whose Profile is not planner skips the planner lookup and the target lock
      const pl = plannerLookup(target, me.reference, find);
      if (!pl.ok) throw new Refusal(pl.message);
    }
    if (!isReady(me.reference, env)) throw new Refusal('session-store-missing (stop): the session has no label store loaded (no ready file); start the session in a project where the kit is installed');
    return store(me, {label: next, profile, startedBy: state?.startedBy ?? null, name, ...(state?.replaces ? {replaces: state.replaces} : {}), ...(state?.freshFor ? {freshFor: state.freshFor} : {}),
      ...(state?.pendingContext ? {pendingContext: state.pendingContext} : {}), ...(direction && !(label?.direction) ? {pendingDirection: direction} : state?.pendingDirection ? {pendingDirection: state.pendingDirection} : {}), ...(unit ? {unit} : state?.unit !== undefined ? {unit: state.unit} : {})}, {name, env, prev: state?.label ?? null});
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

// A route (D8). opts: {action, routeName, decided: {step: answer}, change, cwd, env, me, find}. Returns {output, exit, commit}.
export function route({action, routeName, decided = {}, change = null, ownerWords = null, reset = null, to = null, entry = null, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me, env), beforeUpdate, launch = {doReturn, startRun}}) {
  if (action === 'research.execute') return researchReturn({routeName, cwd, env, me, find, launch});
  if (!me.reference) throw new Refusal(`no-session (stop): a route of ${action} runs inside the session that is in ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), routes = routesOf(a);
  const {state} = currentState(me, env), label = state?.label ?? null;
  // 1. the label check and the route
  const lc = labelCheck(label, {action, target: label?.target ?? '', route: true});
  if (!lc.ok) throw new Refusal(lc.message);
  if (label.action !== action || !/^idea [a-z0-9-]+$/.test(label.target)) throw new Refusal(`label-elsewhere (owner-action): this session is in ${label.action} for ${label.target}, not in ${action}. Nothing was written.`);
  const slug = label.target.slice(5), r = routes.find(x => x.name === routeName);
  if (!r) throw new Refusal(`no-such-route (stop): ${action} has no route "${routeName}". Its routes: ${routes.map(x => `"${x.name}"`).join(', ')}. Nothing was committed.`);
  // routing-adapter D1: --to and --entry belong to route elsewhere
  if ((to !== null || entry !== null) && r.name !== 'route elsewhere') throw new Refusal(`bad-option (retry-safe): --to and --entry belong to the route "route elsewhere", not "${r.name}". Nothing was committed.`);
  if (to !== null && !/^(idea|change) [a-z0-9][a-z0-9.-]*$/.test(to)) throw new Refusal(`bad-option (retry-safe): --to is "idea <slug>" or "change <name>", not "${to}". Nothing was committed.`);
  if (to === label.target) throw new Refusal(`bad-option (retry-safe): --to names the idea being routed, ${to}. Name the target that takes its content. Nothing was committed.`);
  if (entry !== null && !doc.actions.some(x => x.id === entry)) throw new Refusal(`bad-option (retry-safe): --entry names no action: "${entry}". Nothing was committed.`);
  // 1a. the card (D10, "A route waits for the whole card")
  const cc = cardCheck({reference: me.reference, action, slug, entries: recordEntries(me.file), place: me.file ?? undefined, env});
  if (!cc.ok) throw new Refusal(cc.message);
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
  if (to !== null) {   // the destination must exist: an idea with a committed idea.md, or a change with a folder, a branch or an archive marker
    const [dk, dn] = to.split(' '), ir = ideasRead(repo);
    const there = dk === 'idea' ? !!ir && readAt(repo, ir.ref, `ideas/${dn}/idea.md`) !== null : changeExists(repo, dn);
    if (!there) throw new Refusal(`no-such-target (stop): ${to} does not exist (${dk === 'idea' ? `ideas/${dn}/idea.md is not committed on the ideas branch` : `no change folder, branch or archive marker for ${dn}`}). Nothing was committed.`);
  }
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
      if (gaps.length) throw new Refusal(`trace-incomplete (retry-safe): the trace table of idea ${slug}'s disposition has ${gaps.length} row(s) that are empty or not in a form the check accepts: ${gaps.map(g => g.part).join('; ')}. Fill each with "<idea|change> <name> @ <commit>" or "dropped, owner approved" and run the route again. Nothing was committed.`);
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
    try { pc = prepareChange({wt: wt.path, name: change, label, routeName: r.name}); } catch (e) { if (e.refusal) throw new Refusal(e.message); throw e; }
    approval = approvalCommit(repo, change, `refs/heads/change/${change}`);
    if (!pc.files.length && !approval) throw new Refusal(`no-change-folder (stop): openspec/changes/${change}/ in ${wt.path} has nothing to commit and change/${change} has no approval commit. Write the change folder first. Nothing was committed.`);
    const crm = changeRecordsMissing({repo, wt: wt.path, name: change, slug, files: prep.files, approval, ideasRef: ideasRead(repo)?.ref ?? null});
    if (crm) throw new Refusal(crm);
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
      try { prep = prepare({repo, slug, label, me: me.reference, routeName: r.name, folded}); }
      catch (e) { if (made0) rmSync(made0.path, {force: true}); if (e.refusal) throw new Refusal(e.message); throw e; }
      if (ad.tip !== prep.tip) { if (made0) rmSync(made0.path, {force: true}); throw new Refusal(`changed (stop): the ideas tip moved while the route read its drafts. Run the command again. Nothing was committed.`); }
    }
  }
  // 6a. where the target action runs, settled before the commit so that the commit can carry the Osgk-Context line (Sb D1),
  // under the target lock from the lookup through the commit and the call it makes (D3).
  const target = label.target;
  const go = () => {
  const away = r.name === 'route elsewhere' && !closing;
  const plan = away ? {kind: 'destination', line: null} : closing ? {kind: 'closed', line: null} : settleRoute({doc, action, r, slug, target, change: change ?? label.change ?? null, me, find, repo, ownerWords, reset});
  // 7. the commit (for meaning written: commit 1 on change/<name>, then commit 2 on ideas)
  const out = [], others = prep.others.map(d => `- ${d.path} in ${d.checkout}`);
  let made = null, made1 = null;
  if (mw) {
    if (pc.files.length) {
      const msg1 = message({action, route: r, decided: dec, slug, reference: me.reference, writes: pc.files.flatMap(f => f.added), target: `change/${change}`, direction: state?.pendingDirection ?? null, context: [state?.pendingContext, plan.line].filter(Boolean).join('; ') || null});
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
    const msg = message({action, route: r, decided: dec, slug, reference: me.reference, writes: [...prep.files.flatMap(f => f.added), ...(followUp ? followUp.split(', ').map(x => `follow-ups/${x}`) : [])], destination: away ? `${to} ${entry}` : null, direction: made1 ? null : state?.pendingDirection ?? null, context: [made1 ? null : state?.pendingContext, researchLine, plan.line].filter(Boolean).join('; ') || null});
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
  let s2; try { s2 = start({action: r.to, slug, cwd, env, me, find}); } catch (e) {
    if (!(e instanceof Refusal)) throw e;
    out.push(`${e.message} The route is committed; start ${r.to} once the refusal is cleared: ./osgk ${r.to} ${slug}`);
    return {output: out.join('\n'), exit: e.exit, commit: made};
  }
  out.push(s2.output);
  return {output: out.join('\n'), exit: 0, commit: made, next: s2};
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
    const decided = {}; let change = null, name = null, ownerWords = null, reset = null, to = null, entry = null;
    for (let i = 0; i < rest.length; i++) {
      const x = rest[i], v = rest[i + 1];
      if (x === '--route') { name = v; i++; }
      else if (x === '--decided') { const eq = (v ?? '').indexOf('='); if (eq < 1) throw new Refusal(`--decided needs <step>=<answer>\n${USAGE}`, 2); decided[v.slice(0, eq)] = v.slice(eq + 1); i++; }
      else if (x === '--change') { change = v; i++; }
      else if (x === '--approval') { ownerWords = v; i++; }
      else if (x === '--to') { to = v ?? null; i++; }
      else if (x === '--entry') { entry = v ?? null; i++; }
      else if (x === '--reset') { reset = {...(reset ?? {}), to: v}; i++; }
      else if (x === '--reason') { reset = {...(reset ?? {}), reason: v}; i++; }
      else throw new Refusal(`unexpected argument "${x}"\n${USAGE}`, 2);
    }
    if (!name) throw new Refusal(`--route needs a route name\n${USAGE}`, 2);
    if (reset && !reset.to) throw new Refusal(`--reason goes with --reset fresh\n${USAGE}`, 2);
    const r = route({action, routeName: name, decided, change, ownerWords, reset, to, entry, env});
    return {out: r.output, exit: r.exit};
  }
  const ui = rest.indexOf('--unit'), unit = ui >= 0 ? rest[ui + 1] ?? null : null;
  if (ui >= 0 && action !== 'research.execute') throw new Refusal(`--unit belongs to research.execute\n${USAGE}`, 2);
  const oi = rest.indexOf('--owner'), owner = oi >= 0 ? rest[oi + 1] ?? null : null;
  if (oi >= 0) {   // R2a D3: one line, no control characters, no Osgk- prefix
    const bad = ownerProblem(owner);
    if (bad) throw new Refusal(`bad-option (retry-safe): --owner ${bad}. Nothing was written.`);
  }
  const drop = new Set([...(ui >= 0 ? [ui, ui + 1] : []), ...(oi >= 0 ? [oi, oi + 1] : [])]);
  const left = rest.filter((_, i) => !drop.has(i));
  const unknown = left.find(x => x.startsWith('--') && x !== '--full');
  if (unknown) throw new Refusal(`unknown option "${unknown}"\n${USAGE}`, 2);
  const slugs = left.filter(x => !x.startsWith('--'));
  if (slugs.length !== 1) throw new Refusal(`${action} needs one idea slug\n${USAGE}`, 2);
  return {out: start({action, slug: slugs[0], full: left.includes('--full'), unit, owner, env}).output};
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
