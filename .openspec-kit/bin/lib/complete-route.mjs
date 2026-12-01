// change.complete's `archived` and `not accepted` routes (C6 design D1, D3, D4). The archived route runs under the target lock
// `<target>#complete`; it refuses, in order, follow-up-open, target-busy, primary-dirty, scope and no-check-record, then makes
// the one completion commit, commits the follow-up answers and the realized disposition onto `ideas`, runs `integrate` and
// prints the report. A re-run after its commit makes no second commit. Returns {refusal} or {output, exit, commit}; the
// caller (action.mjs) turns a refusal into its Refusal. Node built-ins only.
import {cleanupLine, localOnlyAsk} from './complete.mjs';
import {readFileSync, writeFileSync, rmSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {git, revParse, readAt, isAncestor, draftPaths} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines, readLines} from './records.mjs';
import {admitComplete} from './complete.mjs';
import {archiveState, checkedRecord, ledgerPath, prepareArchivedBlocked, acceptedYes} from './complete-steps.mjs';
import {message, commitChange, prepare, commit} from './route.mjs';
import {integrate, renderIntegrate, followUpsOpen, completionEntryAt, checkPassed, integrationMode, holderOf, holderUnclean} from './integrate.mjs';
import {withTargetLock, TargetBusy} from './target-lock.mjs';
import {linesOf, isOpen} from './dispose.mjs';
import {notGitHub} from './publish.mjs';
import {completionDefault} from './completion-default.mjs';
export {completionDefault};
import {listFollowUps} from './follow-ups.mjs';

const short = c => (c ?? 'none').slice(0, 9);
const norm = w => String(w ?? '').replace(/\s+/g, ' ').trim();
// K2 D12a: the owner's words an acceptance entry records: the first quoted passage of its Approval section, else the section
export function grantWords(entry) {
  const t = norm(sectionLines(body(entry), 'Approval').join('\n')), q = /["\u201c]([^"\u201d]+)["\u201d]/.exec(t);
  return norm(q ? q[1] : t);
}
// The ledger path when `acc` is an acceptance entry in the worktree's ledger and not in HEAD's, else null.
function draftedAcceptance(wt, name, acc) {
  const lp = ledgerPath(wt, name); if (!lp || !acc) return null;
  let old; try { old = new Set(parseRecord(readAt(wt, 'HEAD', lp) ?? '').entries.map(e => `${numberOf(e)}`)); } catch { old = new Set(); }
  return old.has(`${numberOf(acc)}`) ? null : lp;
}
const refuse = (code, kind, text) => ({refusal: `${code} (${kind}): ${text}`});
// The completing session's place (D5 safeguard 4): its session file header's cwd, where T's planners run (the primary
// checkout), or null without a readable session file. Where the command itself runs does not decide it.
export function sessionPlace(me) {
  try { const cwd = JSON.parse(readFileSync(me?.file, 'utf8').split('\n', 1)[0]).cwd; return typeof cwd === 'string' && cwd ? cwd : null; } catch { return null; }
}
// What the cleanup protects: the session's place, else (no session file) the command's checkout
const guarded = (me, place, wt) => { const sp = sessionPlace(me); return sp ? {protectedPaths: [sp], startup: false} : {protectedPaths: [place.top ?? wt], startup: true}; };
const STEPS_AGAIN = name => `./osgk change.complete ${name} --step links-and-integration-check, then ./osgk change.complete ${name} --step record-completion`;

// Whether `commit` is this change's completion commit: its trailers name change.complete and the archived route.
export function isCompletionCommit(repo, commit, name) {
  const m = git(repo, ['show', '-s', '--format=%B', commit], {soft: true}) ?? '';
  return /^Osgk-From: change\.complete$/m.test(m) && /^Osgk-Route: archived$/m.test(m) && new RegExp(`^Osgk-Target: change/${name.replace(/\./g, '\\.')}$`, 'm').test(m);
}
// The completion entry drafted in the worktree and not yet in HEAD, with its check record, or null.
export function draftedCompletion(wt, name) {
  const lp = ledgerPath(wt, name); if (!lp) return null;
  let es; try { es = parseRecord(readFileSync(join(wt, lp), 'utf8')).entries; } catch { return null; }
  let old; try { old = new Set(parseRecord(readAt(wt, 'HEAD', lp) ?? readAt(wt, 'HEAD', `openspec/changes/${name}/ledger.md`) ?? '').entries.map(e => `${numberOf(e)}`)); } catch { old = new Set(); }
  const e = es.filter(x => get(x, 'kind') === 'completion' && !old.has(`${numberOf(x)}`)).at(-1);
  if (!e) return null;
  const pic = sectionLines(body(e), 'Pre-integration check').join('\n'), it = /Integrated tree ([0-9a-f]{40}) \(checked tree ([0-9a-f]{40})\): ([^\n]*)/.exec(pic);
  return {number: numberOf(e), path: lp, integratedTree: it?.[1] ?? null, checkedTree: it?.[2] ?? null, record: it?.[3] ?? null, waiver: /\bwaive[rd]\b/i.test(pic)};
}
// Step 2: the follow-up answers and the idea-ledger drafts of this session, committed onto ideas (route.mjs prepare and commit).
function ideasStep({wt, slug, me, dec, r, name, profile = 'planner', also = []}) {
  // a change without an idea lineage commits only follow-up answers; its label names the change
  const label = slug ? {action: 'change.complete', target: `idea ${slug}`} : {action: 'change.complete', target: `change ${name}`};
  let prep; try { prep = prepare({repo: wt, slug: slug ?? name, label, me, routeName: r.name, also, forChange: name}); } catch (e) { if (e.refusal) return {refused: e.message}; throw e; }
  const warn = (prep.warnings ?? []).map(w => `\nwarning: follow-up draft ${w.id} not committed: ${w.reason}`).join('');
  if (!prep.files.length) return {line: `ideas: nothing to commit (no follow-up answer or idea-ledger draft of this change's sessions)${warn}`};
  const msg = message({action: 'change.complete', route: r, decided: dec, slug: slug ?? name, reference: me, profile, writes: prep.files.flatMap(f => f.added), target: slug ? `idea/${slug}` : `change/${name}`, context: `the follow-up answers and records of change ${name}'s completion`});
  try {
    const c = commit({repo: wt, files: prep.files, msg});
    // 2b.5 Finding 8: the follow-up drafts now committed onto ideas are removed from the change's worktree, so they do not keep
    // it from cleanup (a draft that differs from what was committed, or another checkout's, stays)
    for (const f of prep.files) if (f.src) { try { if (readFileSync(f.src, 'utf8') === f.original) writeFileSync(f.src, f.after); } catch { /* kept */ } }   // task 9.2: the primary checkout's draft now equals what ideas holds
    for (const f of prep.files) if (f.path.startsWith('follow-ups/') && f.abs.startsWith(wt)) { try { if (readFileSync(f.abs, 'utf8') === f.after) rmSync(f.abs); } catch { /* kept */ } }
    try { const d = join(wt, 'follow-ups'); if (existsSync(d) && !readdirSync(d).length) rmSync(d, {recursive: true}); } catch { /* kept */ }
    return {line: `ideas: committed ${c.commit ?? c} (${prep.files.map(f => f.path).join(', ')})${warn}`};
  }
  catch (e) { if (e.refusal) return {refused: e.message}; throw e; }
}
function report({name, made, ideas, ir, wt, repo, defaultRef, planner, env = process.env}) {
  const st = archiveState(wt, name), out = [];
  out.push(ir.status === 'integrated' || ir.status === 'already-integrated' ? `result: change ${name} is archived and integrated into ${ir.defaultBranch} (${ir.status}).` : `result: change ${name} is archived and committed; integration stopped (${ir.code}).`);
  out.push(`completion commit: ${made}`, ideas, renderIntegrate(ir), `archive: ${st.archived ?? 'none'}`);
  const done = listFollowUps({repo, filters: {origin: `change ${name}`}, opts: {defaultRef}});
  const by = new Map(); for (const x of done) if (!by.has(x.id) || x.uncommitted) by.set(x.id, x);
  const fu = [...by.values()], next = fu.filter(x => x.status === 'open' && /take (it )?up|next/i.test(x.authority ?? '')), rest = fu.filter(x => !next.includes(x) && x.status !== 'dropped'), dropped = fu.filter(x => x.status === 'dropped');
  out.push(fu.length ? 'follow-ups the change raised:' : 'follow-ups the change raised: none', ...[...next, ...rest, ...dropped].map((x, i) => `${i + 1}. ${x.id} · ${x.status} · for ${x.for} · ${x.summary}`));
  // the session part of cleanup (D5): the change's finished sessions were closed by branch-cleanup; the planner is listed
  const closed = ir.cleanup?.closed ?? [];
  out.push(`sessions closed: ${closed.length ? closed.join(', ') : 'none'}`);
  out.push(planner ? `the planner session ${planner}: recommendation: close it once this cleanup has reported; it is closed only on your answer naming it (osgk session close ${planner} --owner-words "<your words>")` : 'the planner session: none found open');
  const kept = (ir.cleanup?.candidates ?? []).filter(c => c.result !== 'removed');
  if (ir.status === 'integrated' || ir.status === 'already-integrated') out.push(cleanupLine(repo, name, env));
  out.push(`remains: ${ir.status === 'integrated' || ir.status === 'already-integrated' ? (kept.length ? `kept by cleanup: ${kept.map(c => `${c.branch} (${c.reason})`).join('; ')}` : 'nothing kept by cleanup') : `integration: ${ir.reason}`}.`);
  return out.join('\n');
}

// The archived route. opts: {place, name, slug, label, r, dec, me, env, defaultRefOf}.
// The planner sessions of the change (K2 D9 item 3), by their stored label: profile planner, target this change, open or not.
export function plannerRefs(find, target) {
  try { return ((find ? find(target) : null)?.sessions ?? []).filter(s => s.profile === 'planner' && (s.label?.target ?? target) === target).map(s => s.reference).filter(Boolean); } catch { return []; }
}
export function archivedRoute({place, name, slug, label, r, dec, me, env = process.env, find = null, sessions, ownerWords = null, profile = 'planner'}) {
  const also = plannerRefs(find, label.target);
  const given = norm(ownerWords);
  const repo = place.primary, ad = admitComplete({place, name, env});
  if (!ad.ok) return {refusal: ad.message.replace(/Nothing was written\.$/, 'Nothing was committed.')};
  const wt = ad.wt, def = completionDefault(repo);
  // The planner is read before the integration: cleanup may remove the worktree the route runs in, and the lookup reads
  // the change's commits and labels from that place (a removed place found no planner: run (d) of the live proof).
  const plannerOf = (() => { let v; return () => v !== undefined ? v : (v = (() => { try { return (find ? find(label.target) : null)?.planner ?? null; } catch { return null; } })()); })();
  // 0. no-acceptance: the owner's yes names the admitted delivery commit, later than the latest not accepted (FI2)
  const acc = acceptedYes(wt, name, ad.delivery);
  if (!acc) return refuse('no-acceptance', 'retry-safe', `no acceptance entry with approved: yes names the delivery commit ${short(ad.delivery)} that review.delivery entry ${ad.review.number} passed, later than the latest not accepted. Acceptance is never inferred: draft the acceptance entry from the owner's answer at owner-acceptance first. Nothing was committed.`);
  // K2 D12a: on a not-GitHub remote (D1's notGitHub, through localOnlyAsk), when the acceptance entry records
  // local-only-grant: asked, the grant is that entry's owner words; a --approval that differs is refused. Without the record,
  // words given are refused grant-not-asked. On a GitHub remote the words pass on as before (integrate does not use them).
  const lo = localOnlyAsk(repo, name, def.ref);
  let localOnlyGrant = given;
  if (lo && get(acc, 'local-only-grant') === 'asked') {
    localOnlyGrant = grantWords(acc);
    if (given && given !== localOnlyGrant) return refuse('grant-mismatch', 'stop', `--approval "${given}" differs from the owner's words that acceptance entry ${numberOf(acc)} records ("${localOnlyGrant}"). The route takes the local-only grant from that entry, so run it again without --approval. Nothing was committed.`);
  } else if (lo && given) return refuse('grant-not-asked', 'owner-action', `the acceptance entry does not record local-only-grant: asked, so the words given are not the local-only grant, which is never inferred. Ask the owner: "${lo.sentence}" On the owner's yes, draft a new acceptance entry with local-only-grant: asked and their words in quotes in its Approval section, then run the route again with no --approval: it commits that entry on change/${name} and takes the grant from it. Nothing was committed.`);
  if (!archiveState(wt, name).archived) return refuse('step-order', 'retry-safe', `the archived route needs the archived change and the drafted completion entry: run ./osgk change.complete ${name} --step archive-change and the steps after it first. Nothing was committed.`);
  // 1. follow-up-open (the M3 mark, record-completion 12-16)
  const fu = followUpsOpen(repo, name, {defaultRef: def.ref});
  if (fu.raised.length || fu.open.length) return refuse('follow-up-open', 'stop', `${[...fu.raised.map(x => `${x.id} (unconfirmed, raised by the change)`), ...fu.open.map(x => `${x.id} (open, for the change)`)].join(', ')}: a follow-up that is unconfirmed or open appeared after ready-to-archive, or was not answered. Do not take the archived route: take the blocked route (./osgk change.complete --route blocked), which commits the archived state as it is; the missing answer is an owner question at owner-acceptance on re-entry (recovery.archived-change). Nothing was committed.`);
  const go = () => {
    plannerOf();
    // 2. the re-run after the completion commit: no second commit
    const tip = revParse(wt, 'HEAD'), drafted = draftedCompletion(wt, name);
    if (isCompletionCommit(repo, tip, name) && !drafted) {
      const ideas = ideasStep({wt, slug, me: me.reference, dec, r, name, profile, also});
      if (ideas.refused) return refuse(/^follow-up-moved/.test(ideas.refused) ? 'follow-up-moved' : 'ideas-not-committed', 'retry-safe', `${ideas.refused.replace(/ Nothing was committed\.?$/, '')} The completion commit ${short(tip)} is kept; run the route again.`);
      // K2 D4 (Plan Review round 5 Finding 2): on a not-GitHub origin def is the local default the grant merges into, never the
      // remote-tracking ref the grant leaves where it was (completionDefault)
      const ce = completionEntryAt(repo, tip, name), dt = revParse(repo, def.ref);
      if (ce.ok && ce.checkedDefault && dt !== ce.checkedDefault && !isAncestor(repo, tip, dt)) return refuse('default-moved', 'stop', `the default ${def.ref} is at ${short(dt)}, past the checked default ${short(ce.checkedDefault)} of completion commit ${short(tip)}. Repeat ${STEPS_AGAIN(name)}: they check the new integrated tree and draft a successor completion entry; the next --route archived makes a successor completion commit and integrates it. Nothing earlier is rewritten (recovery.archived-change). ${ideas.line}.`);
      // K2 D12a item 2: an acceptance entry drafted after the completion commit (the grant-not-asked recovery) is committed
      // on change/<name> as a record commit before integrating, so the merged ledger holds the record the trailer relies on
      let at = tip, rec = '';
      const fresh = draftedAcceptance(wt, name, acc);
      if (fresh) {
        const msg = message({action: 'change.complete', route: r, decided: dec, slug: name, reference: me.reference, profile, writes: [fresh], target: `change/${name}`, context: `acceptance entry ${numberOf(acc)}, drafted after the completion commit ${short(tip)}`});
        try { git(wt, ['add', '--', fresh]); git(wt, ['commit', '-q', '-m', msg, '--', fresh]); at = revParse(wt, 'HEAD'); rec = ` committed acceptance entry ${numberOf(acc)} as the record commit ${short(at)}.`; }
        catch (e) { git(wt, ['reset', '-q', '--', fresh], {soft: true}); return refuse('commit-failed', 'stop', `the record commit of acceptance entry ${numberOf(acc)} on change/${name} failed: ${e.message.split('\n')[0]}. Nothing was committed.`); }
      }
      const ir = integrate({repo, name, completion: at, env, me: me.reference, ...guarded(me, place, wt), sessions, localOnlyGrant});
      return {output: [`re-run: change/${name} is at its completion commit ${short(tip)}; no second commit is made.${rec}`, report({name, made: at, ideas: ideas.line, ir, wt, repo, defaultRef: def.ref, planner: plannerOf(), env})].join('\n'), exit: ['integrated', 'already-integrated'].includes(ir.status) ? 0 : 1, commit: null, integrate: ir};
    }
    // 3. primary-dirty, under a local-only policy, before any commit (safeguard 3)
    if (integrationMode(repo).mode === 'local-only' || (localOnlyGrant && notGitHub(repo, 'origin'))) {   // K2 D4b: a grant on a not-GitHub remote ends in the same fast-forward
      const h = holderOf(repo, def.ref.replace(localOnlyGrant ? /^refs\/(?:heads|remotes\/[^/]+)\// : /^refs\/heads\//, '')), dirty = h && holderUnclean(h);
      if (dirty) return refuse('primary-dirty', 'stop', `${dirty}; under a local-only policy integration fast-forwards it, so it must be clean before the completion commit. Nothing was committed.`);
    }
    // 4. scope, then no-check-record
    const cr = checkedRecord(wt, name);
    if (!cr.ok && /outside the ledger/.test(cr.why)) return refuse('scope', 'stop', `the commit about to be made differs from the checked tree: ${cr.why.replace(/^the worktree changed since the check outside the ledger: /, '')} ${/,/.test(cr.why) ? 'are' : 'is'} outside the ledger. Nothing was committed.`);
    if (!drafted || !cr.ok || !drafted.integratedTree || !checkPassed(drafted) || drafted.integratedTree !== cr.checked.integratedTree)
      return refuse('no-check-record', 'retry-safe', `${!drafted ? 'no drafted completion entry (route pending) in the ledger' : !cr.ok ? cr.why : `the drafted completion entry ${drafted.number} records no pass, reused or waiver for the checked integrated tree ${short(cr.checked.integratedTree)}; its section "Pre-integration check" must keep the drafted line "Integrated tree ${cr.checked.integratedTree} (checked tree <tree>): pre-integration check: …" as record-completion wrote it (none declared counts as recorded)`}. Run ./osgk change.complete ${name} --step record-completion. Nothing was committed.`);
    const pc = prepareArchivedBlocked({wt, name, label, routeName: r.name});
    if (pc.refusal) return {refusal: pc.refusal.replace(/^scope \(stop\): after archive-change the blocked route/, 'scope (stop): the archived route')};
    const msg = message({action: 'change.complete', route: r, decided: dec, slug: name, reference: me.reference, profile, writes: pc.files.flatMap(f => f.added), target: `change/${name}`});
    let made; try { made = commitChange({wt, name, files: pc.files, msg, all: true, exclude: draftPaths(wt)}); } catch (e) { if (e.refusal) return {refusal: e.message}; throw e; }
    const out = [`committed the completion commit ${made} on change/${name}: ${msg.split('\n')[0]}`, `files: ${pc.files.map(f => f.path).join(', ')}`];
    const ideas = ideasStep({wt, slug, me: me.reference, dec, r, name, profile, also});
    if (ideas.refused) return {output: [...out, `${/^follow-up-moved/.test(ideas.refused) ? '' : 'ideas-not-committed (retry-safe): '}${ideas.refused.replace(/ Nothing was committed\.?$/, '')} The completion commit ${short(made)} is kept; run ./osgk change.complete --route archived again: it resumes from the ideas commit.`].join('\n'), exit: 1, commit: made};
    const ir = integrate({repo, name, completion: made, env, me: me.reference, ...guarded(me, place, wt), sessions, localOnlyGrant});
    out.push(report({name, made, ideas: ideas.line, ir, wt, repo, defaultRef: def.ref, planner: plannerOf(), env}));
    return {output: out.join('\n'), exit: ['integrated', 'already-integrated'].includes(ir.status) ? 0 : 1, commit: made, integrate: ir};
  };
  try { return withTargetLock(repo, `${label.target}#complete`, go, {env}); }
  catch (e) { if (e instanceof TargetBusy) return {refusal: e.message.replace(/nothing was started or written\. Run the command again\./, 'nothing was committed. Run the route again.')}; throw e; }
}

// The not accepted route's check before its commit: the drafted review entry has an open line naming what was not accepted,
// and names by id each follow-up for the change still open (each answered "not accepted").
export function notAcceptedCheck({repo, wt, name}) {
  const lp = ledgerPath(wt, name); let es = [], old = new Set();
  try { es = parseRecord(readFileSync(join(wt, lp), 'utf8')).entries; } catch { /* none */ }
  try { old = new Set(parseRecord(readAt(wt, 'HEAD', lp) ?? readAt(wt, 'HEAD', `openspec/changes/${name}/ledger.md`) ?? '').entries.map(e => `${numberOf(e)}`)); } catch { /* none */ }
  const fresh = es.filter(e => !old.has(`${numberOf(e)}`) && get(e, 'action') === 'change.complete');
  const rev = fresh.filter(e => get(e, 'kind') === 'review').at(-1), acc = fresh.find(e => get(e, 'kind') === 'acceptance');
  const lines = rev ? sectionLines(body(rev), 'Lines').join('\n') : '';
  // the line is read as review.dispose reads it (its `- **Result**:` field), so a line this route admits is one review.dispose
  // finds open (run (d) of the live proof: a Result without the leading "- " passed here and review.dispose saw no open line)
  const open = rev && linesOf(body(rev)).some(isOpen);
  const fu = followUpsOpen(repo, name).open.filter(x => !lines.includes(x.id));
  if (!acc || !open || fu.length) return {refusal: `no-open-line (retry-safe): the not accepted route commits the acceptance entry and a review entry with an open line naming what was not accepted${fu.length ? ` and the id of each follow-up answered "not accepted" (${fu.map(x => x.id).join(', ')} not named)` : ''}; ${!acc ? 'no drafted acceptance entry' : !rev ? 'no drafted review entry' : !open ? `review entry ${numberOf(rev)} has no line whose Result is open (a line's field "- **Result**: open", as review.dispose reads it)` : `review entry ${numberOf(rev)} does not name every one`}. Draft it, then take the route again. Nothing was committed.`};
  return null;
}
