// Completion on a plan (docs/completion.md): what `start completion` adds to the inputs, the route `accepted` (build the merge
// apart with the requirement changes of the plan's items, move the default branch, then publication and cleanup), and the cost
// lines that start and status show. An item's delivery is derived from the completion entry the merge carries: nothing is
// written to the records branch.
// Every check comes before the first write; after the default branch moves nothing is refused, and the route can be taken
// again to finish.
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync} from 'node:fs';
import {join, sep} from 'node:path';
import {git, inCommand, readsChanged, readAt, branchTip, commitOf, codeId} from './git-store.mjs';
import {parseLedger, appendEntry, newEntry, validateEntry, withoutInstructions} from './records.mjs';
import {NAME, CHANGE_PREFIX, RECORDS_BRANCH, planFile, planLedger, worktreeDir, itemFile, requirementsFile} from './paths.mjs';
import {parsePlan, scenariosOf, shownFor, applyRequirements, follows, FACTORS, RATINGS, phaseOneRatingsOf} from './plan.mjs';
import {primaryTop, defaultOrHead, worktreeOf, projectItems, itemLines, readItem, deliveredIds, staleOf, itemBlobs, today, sessionOf, shortRef, itemsHoldText} from './inputs.mjs';
import {policyOf, noCheckLine, buildMerge, previewMerge, advance, publish, cleanup} from './integrate.mjs';
import {readConfig} from './config.mjs';
import {archiveWorkspaces, archiveNotes, renameSession, ownSession} from './launch.mjs';
import {endHands} from './hand.mjs';
import {forget, retryForget, retained, readRun, wakeupIds} from './verification-run.mjs';
import {loadPrices, costOf, usageOfTarget, costLine} from './usage.mjs';
import {refuse, trailersWhere, trailersOf, hv, reviewedPlan, itemsMoved, itemsDropped, droppedRefusal, checkDiverged, followsOf, writtenPlan, ITEM_YES, DONE_IN_PLACE, inPlaceApproval, checkIntakeCaller} from './action.mjs';
import {changesBetween, changed as limitsChanged, changesText, changeLines as limitLines, LIST_PATH} from './text-size.mjs';
import {followUpsOf, countsLine} from './follow-up.mjs';
import {passOfEntries, recordedCheck, inPlaceFiles, changeKinds, timesHistory, clearCheckWakeup, projectCoverage} from './deliver.mjs';
import {projectInputs} from './verification-inputs.mjs';
import {readTimes, timesPath, sumTests, totalsLine, pickBaseline, costAgainst, costLines, levelOf, figureOf, recommendMove, moveLine, perFileApplies, permissionOf, named as namesFile} from './test-times.mjs';
import {findingsOf, readLedger} from './finding.mjs';
import {Refusal} from './refusal.mjs';
import {updateStart, readStart, draftDir, changeFolder, collapse} from './target.mjs';

const collapseWords = w => String(w ?? '').replace(/\s+/g, ' ').trim();
const firstLine = e => String(e?.message ?? e).split('\n')[0];
const sha = commitOf;
const short = (repo, c) => git(repo, ['rev-parse', '--short', c], {soft: true})?.trim() || String(c).slice(0, 7);
export const within = (path, dir) => !!path && !!dir && (path === dir || path.startsWith(dir.endsWith(sep) ? dir : dir + sep));
const BACK = 'Nothing was changed. Merge the default branch into the change and correct it, or take the route blocked.';

// The default branch's local name (as integrate.mjs takes it).
function defaultName(repo) {
  let name = defaultOrHead(repo).replace(/^refs\/heads\//, '');
  for (const r of (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean))
    if (name.startsWith(`${r}/`) && sha(repo, `refs/heads/${name.slice(r.length + 1)}`)) name = name.slice(r.length + 1);
  return name;
}

// ---- cost
export function planCostLine(ctx, t) {
  const {repo, kitRoot} = ctx;
  const refs = [`refs/heads/${CHANGE_PREFIX}${t.name}`, `refs/heads/${RECORDS_BRANCH}`, defaultOrHead(repo)];
  const prices = loadPrices(kitRoot);
  return costLine(costOf(usageOfTarget(repo, refs, t.label), prices), prices);
}
// What the tests cost (the owner's texts): the change's recorded check time against its level's figure, the tests and how many it added or removed, a move up when three runs
// in a row ran over, the test files it touched before and now with the net seconds, and the accepted findings the owner's yes allows. `tip`: the change's last commit.
// With no times file recorded for the change (a project that has not opted in) it is no lines at all; with no earlier change's times it says there is no baseline.
export function testsLines(repo, t, tip) {
  const mine = readTimes(tip ? readAt(repo, tip, timesPath(t.name)) : null, '/');
  if (!mine) return [];
  let cfg = null; try { cfg = readConfig(repo, tip ?? 'HEAD'); } catch { /* none */ }
  const level = levelOf(cfg?.times?.level), figure = cfg?.check && cfg.times ? figureOf(level, {target: cfg.check.timeout, startLimit: cfg.times.startLimit}) : null;
  const history = timesHistory(repo, t.name), base = pickBaseline(history), L = [];
  const kinds = tip ? changeKinds(repo, tip, tip) : {added: [], changed: [], removed: []};
  const tests = sumTests(mine.files), delta = base ? tests - sumTests(base.times.files) : null;
  L.push(`Check time: ${mine.total ?? 'not timed'} s in the run${figure === null ? '' : `, against ${figure} s at ${level}`}`);
  L.push(`Tests: ${totalsLine({tests, delta})}${base ? ` (against ${base.name})` : ''}`);
  const earlier = history.map(h => h.times.total).filter(x => typeof x === 'number');
  if (figure !== null && recommendMove({level, total: mine.total, earlier, figure})) L.push(`Recommendation: ${moveLine({level, total: mine.total, earlier, figure})}`);
  L.push(...(base ? costLines(costAgainst({before: base.times.files, now: mine.files, ...kinds})) : ['Test files this change touched, before and now: no baseline (no earlier change recorded its times)']));
  // An allowance is shown only while it still covers a measurement in front of the owner: an older free-text acceptance, an
  // expired one or one scoped to another change is history, and is not repeated as a question or waived in the report.
  const accepted = (() => { try { return findingsOf(readLedger(repo, t.name)).filter(f => f.status === 'accepted' && Object.entries(mine.files).some(([file, v]) => permissionOf(f.text, {file, seconds: v.seconds, name: t.name, today: today()}))); } catch { return []; } })();
  if (accepted.length) L.push(`Test files over the limit that your yes allows: ${[...new Set(accepted.map(f => /the test file `([^`]+)`/.exec(f.text)?.[1]).filter(Boolean))].join(', ')}`);
  return L;
}
export const costBlock = (ctx, t) => ['## Cost', '', planCostLine(ctx, t), ''].join('\n');

// ---- the requirement changes of a plan's items (docs/completion.md)
// The plan's items as they are on the records branch, and why one cannot be delivered: missing, not wanted, delivered by
// another plan, or stale (a requirement it changes or removes no longer reads as it did when the item was approved).
// `blobs`: each item's blob id at the records tip the items were read at (compared with what the plan's review saw).
export function planItems(repo, ids, ref) {
  const items = {}, notWanted = [], stale = [], delivered = deliveredIds(repo, ref), tip = branchTip(repo, RECORDS_BRANCH).tip;
  const blobs = itemBlobs(repo, ids, tip);
  for (const id of ids) {
    const it = NAME.test(id) && tip ? readItem(readAt(repo, tip, itemFile(id))) : null;
    if (!it) { notWanted.push(`the item ${id} is not on the ${RECORDS_BRANCH} branch`); continue; }
    items[id] = it;
    if (it.status !== 'wanted') { notWanted.push(`the item ${id} is ${it.status || 'without a status'}${it.note ? ` (${it.note})` : ''}`); continue; }
    if (delivered.includes(id)) { notWanted.push(`the item ${id} was delivered by another plan`); continue; }
    const why = staleOf(repo, it, ref);
    if (why.length) stale.push(`the item ${id} is stale: ${why.join('; ')}`);
  }
  return {items, notWanted, stale, blobs};
}
// For each capability the items touch, in the order the plan names them: every op of the plan's items for it, applied to the
// requirements file as `textOf(c)` gives it. [{capability, text, added, changed, removed, problems}]
export function requirementChanges(items, ids, textOf, plan) {
  const ops = new Map();
  for (const id of ids) for (const c of items[id]?.parsed?.capabilities ?? []) ops.set(c.name, [...(ops.get(c.name) ?? []), ...c.ops]);
  return [...ops].map(([capability, list]) => ({capability, ...applyRequirements(textOf(capability), list, {capability, plan})}));
}
// ---- read-only readiness: what the delivery gate and completion both check, evaluated without writing anything
// The pure readiness decision: every blocker from plain plan, ledger, evidence, item, requirement-change and merge facts.
export function preflightBlockers({name, plan, es = [], expected = null, check = null, now = null, short: shorten = c => String(c).slice(0, 7), got = {items: {}, notWanted: [], stale: []}, changes = [], preview = {ok: true}, def = 'main', tip = null}) {
  const blockers = [];
  // The verified evidence: the check this request holds, or the check a passed delivery review recorded. Prose or a bare commit
  // label is history only; a pending, failed or stale result is never a pass.
  // A passed delivery review's own record is the evidence, including a project that declares no check (its state is
  // `none declared`); the structured inputs and verdicts must be present, as they are for completion's reuse.
  let recorded = passOfEntries(es);
  if (!recorded) {
    const rev = [...es].reverse().find(e => hv(e, 'kind') === 'delivery-review');
    const r = rev ? recordedCheck(rev) : null;
    if (r && r.inputs && r.verdicts && r.state === r.verdicts.project && ['passed', 'none declared'].includes(r.verdicts.project))
      recorded = {code: r.code, onto: r.onto, at: 'the delivery review', inputs: r.inputs, verdicts: r.verdicts, state: r.state};
  }
  // The candidate and effective trusted settings now: a recorded pass counts only when its typed input identity is this
  // exact candidate, review base and settings, never on matching labels or prose.
  const recordedCovered = recorded && expected && projectCoverage(recorded, expected, {allowNone: true}) ? recorded : null;
  // The check this request holds counts only when its project check passed (or the project declares none), its inputs are the
  // current candidate's, and every task's result is a pass or a stated observation; a failed or timed-out result is never readiness.
  const checkPass = check && check.inputs && check.code && check.onto
    ? {code: check.code, onto: check.onto, inputs: check.inputs, verdicts: {project: check.state}, state: check.state} : null;
  const checkReady = !!checkPass && ['passed', 'none declared'].includes(check.state)
    && (!check.proofResults || check.proofResults.every(r => ['passed', 'observation'].includes(r.verdict)))
    && !!expected && !!projectCoverage(checkPass, expected, {allowNone: true});
  const current = checkReady ? {code: check.code, onto: check.onto, at: 'the mechanical check'} : recordedCovered;
  if (!current) blockers.push({code: 'evidence', detail: `no current delivery check is recorded as passed with its inputs and verdicts; run govkit deliver-check ${name}`});
  // A recorded pass read against an earlier default is stale readiness. A check made for this very request is not: the default may
  // move while it runs, and completion revalidates the actual merge inputs against the base then.
  if (!checkReady && recorded?.onto && now && recorded.onto !== now)
    blockers.push({code: 'base', detail: `the default branch moved from ${shorten(recorded.onto)} to ${shorten(now)} since the evidence was read against it; check the delivery again`});
  // The item state and the approval, as completion reads them.
  if (!plan.items.length) blockers.push({code: 'plan-invalid', detail: `the plan at ${shorten(tip)} names no item`});
  for (const x of got.notWanted) blockers.push({code: 'item-not-wanted', detail: x});
  for (const x of got.stale) blockers.push({code: 'item-stale', detail: x});
  if (!es.some(e => hv(e, 'kind') === 'approval')) blockers.push({code: 'approval', detail: `the plan ledger holds no approval of ${name}`});
  // The planned requirement application, against the default branch as it stands: an item whose edit cannot be applied, or a
  // duplicate requirement the default already holds, is named here, before any merge is built.
  if (plan.items.length)
    for (const r of changes)
      for (const p of r.problems) blockers.push({code: /twice|already exists/.test(p) ? 'duplicate' : 'requirement', detail: `${r.capability}: ${p}`});
  // The pinned candidate merge, evaluated in isolated storage: a conflict or a missing ref names itself and hides nothing else.
  if (!preview.ok) {
    const detail = Array.isArray(preview.detail) ? `the merge of ${CHANGE_PREFIX}${name} into ${def} conflicts in ${preview.detail.join(', ') || '(unknown paths)'}` : String(preview.detail ?? '');
    blockers.push({code: preview.code, detail});
  }
  const shown = current ?? recorded;
  return {ok: blockers.length === 0, blockers, evidence: shown ? {at: shown.at, code: shown.code, onto: shown.onto, recorded: recorded ?? null} : null, base: now ?? null, tip};
}
// ---- read-only readiness: what the delivery gate and completion both check, evaluated without writing anything
// The same planned requirement application, item state, approval, verified evidence and proposed merge, gathered into one verdict.
// Every independent blocker is reported together, so a refusal is seen before the delivery passes, not as each one blocks the next.
export function preflight(ctx, {name, check = null}) {
  const {repo} = ctx;
  const def = defaultName(repo), defRef = sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo);
  const tip = sha(repo, `refs/heads/${CHANGE_PREFIX}${name}`) ?? commitOf(repo, 'HEAD');
  const plan = parsePlan(tip ? readAt(repo, tip, planFile(name)) ?? '' : '');
  let es = []; try { es = parseLedger(tip ? readAt(repo, tip, planLedger(name)) ?? '' : '').entries; } catch { /* none */ }
  const reviewed = reviewedPlan(repo, {name, label: `plan ${name}`});
  const expected = tip ? projectInputs(repo, {name, base: reviewed?.commit ?? null, snapshot: codeId(repo, name, tip)}) : null;
  const now = sha(repo, `refs/heads/${def}`);
  const got = planItems(repo, plan.items, defRef);
  const changes = plan.items.length
    ? requirementChanges(got.items, plan.items, c => { try { return readAt(repo, defRef, requirementsFile(c)); } catch { return null; } }, name)
    : [];
  const preview = previewMerge({repo, plan: name});
  return preflightBlockers({name, plan, es, expected, check, now, short: c => short(repo, c), got, changes, preview, def, tip});
}

export const changeLines = r => [...r.added.map(a => `added R${a.n} · ${a.name}`), ...r.changed.map(c => `changed R${c.n} · ${c.name}`), ...r.removed.map(x => `removed R${x.n} · ${x.name}`)];
export const deliveredText = changes => changes.flatMap(r => changeLines(r).map(l => `${r.capability}: ${l}`));
// The output lines of a merge's requirement changes and items.
export const deliveredLines = d => [...(deliveredText(d?.changes ?? []).map(l => `requirement: ${l}`)), ...(d?.changes?.some(r => changeLines(r).length) ? [] : ['requirements: no change']), `items delivered: ${(d?.items ?? []).join(', ') || 'none'}`];
// A branch that edits a requirements file directly: requirements change only through the items' blocks.
const REQ_FILE = /^capabilities\/[^/]+\.md$/;
const editsRequirements = (repo, base, tip) => (git(repo, ['diff', '--name-only', `${base}...${tip}`], {soft: true}) ?? '').split('\n').filter(p => REQ_FILE.test(p));

// ---- who confirms each scenario (the plan's Confirmed by column)
// [{key, by, text}] for each scenario of the plan's items: `key` is "<item> · <requirement> · <scenario name>" (`also`: with the number, as start completion prints it), `by` the row's Confirmed by ('' for a plan from before the column).
const confirmRows = (items, plan) => scenariosOf(Object.fromEntries(Object.entries(items).map(([id, it]) => [id, it.parsed])), plan.items).map(s => {
  const row = shownFor(plan.shown.rows, s);
  return {key: `${s.item} · ${s.requirement} · ${s.name}`, also: `${s.item} · ${s.requirement} · ${s.scenario} (${s.name})`, by: row?.confirmedBy ?? '', text: row?.text ?? 'no row in the plan'};
});
// The check's lines: the rows by who confirms them, and how the completion entry's Scenarios should read.
export const confirmLines = rows => {
  const by = who => rows.filter(r => r.by === who), list = rs => rs.map(r => `- ${r.key}: ${r.text}`), L = [];
  if (by('owner').length) L.push('Rows the owner confirms (the Scenarios line holds "observed: <what the owner said they saw, in their words>" or "observed: not observed: <their words accepting without looking>"):', ...list(by('owner')));
  if (by('proof').length) L.push('Rows a test or check confirms (the Scenarios line says "accepted on the proof: <which>"):', ...list(by('proof')));
  if (rows.some(r => !['owner', 'proof'].includes(r.by))) L.push('Rows the plan does not mark:', ...list(rows.filter(r => !['owner', 'proof'].includes(r.by))));
  return L.length ? L : ['no scenarios'];
};
// The plan's scenario rows with who confirms each ({key, also, by, text}), for the plan at HEAD.
export function scenarioRows(ctx, t) {
  const {repo} = ctx, plan = parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '');
  return confirmRows(planItems(repo, plan.items, defaultOrHead(repo)).items, plan);
}

// ---- the ratings and any raise since the approval (the plan's rating lines as they are at `ref`, against the plan as it was written)
const LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'};
export function ratingLines(repo, t, ref) {
  const now = parsePlan(readAt(repo, ref, planFile(t.name)) ?? '').ratings;
  if (!now?.present) return [];
  const w = writtenPlan(repo, t), then = w ? parsePlan(readAt(repo, w.commit, planFile(t.name)) ?? '').ratings : null;
  const out = FACTORS.filter(f => now[f].line).map(f => {
    const was = then?.present ? then[f].rating : '', up = was && RATINGS.indexOf(now[f].rating) > RATINGS.indexOf(was);
    return `${LABEL[f]}: ${now[f].rating}${up ? ` (raised from ${was} since the approval)` : ''}${now[f].reason ? `: ${now[f].reason}` : ''}`;
  });
  if (now.path.line) out.push(`Path: ${now.path.line}`);
  return out;
}

// ---- simple work (docs/completion.md): merged on the owner's yes, with a report in place of an ask
// The yes: the words of the plan's latest approval entry. Its `approved: what is wanted` (ITEM_YES) says the yes was to what is wanted, under which the plan was
// recorded with no second ask; any other was a yes given at the plan, which was put to the owner.
const yesEntry = ledger => ledger.filter(e => hv(e, 'kind') === 'approval' && hv(e, 'authority')).at(-1) ?? null;
const yesOf = ledger => { const e = yesEntry(ledger); return e ? hv(e, 'authority') : ''; };
const yesWhere = ledger => { const e = yesEntry(ledger); return e && hv(e, 'approved') === ITEM_YES ? 'to what is wanted' : 'given at the plan'; };
const section = (raw, head, body) => raw.replace(new RegExp(`(^## ${head}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm'), (all, h) => `${h}${body}\n`);
// The completion entry of simple work, written by the command from the plan and the ledger (nobody answered here: the yes is the approval's).
function simpleEntry(ctx, t, {yes, where, rows, raised}) {
  const {repo, kitRoot, env} = ctx;
  let raw = newEntry(kitRoot, 'plan-ledger', 'completion', {action: 'completion', route: 'accepted', date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD'), plan: t.name, authority: yes,
    summary: `accepted on the owner's yes ${where}: ${t.name}`, outcome: 'accepted'});
  raw = section(raw, 'Scenarios', rows.length ? rows.map(r => `- ${r.key}: accepted on the delivery review: its check judged the scenario shown by evidence`).join('\n') : 'none: the item changes no requirement.');
  raw = section(raw, 'Waived', 'none');
  raw = section(raw, 'Follow-ups raised', raised.length ? raised.map(f => `- ${f.id} · ${f.status} · for ${f.for} · ${f.summary}`).join('\n') : 'none');
  raw = section(raw, 'Not accepted', 'none');
  raw = section(raw, 'Integrated', 'Written by the command when the merge is built.');
  raw = withoutInstructions(raw);
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the completion entry of simple work: ${bad[0]}.`, 'Nothing was changed.');
  return raw;
}
// What the owner is told when simple work is merged: what was done, what the check found, the ratings and any raise (the cost and the requirement text are added after the merge).
export function simpleReport(ledger, {ratings, check, offered, yes}) {
  const where = yesWhere(ledger);
  const done = ledger.filter(e => hv(e, 'kind') === 'evidence').map(e => `- task ${hv(e, 'task') || '?'}: ${hv(e, 'summary').replace(new RegExp(`^task ${hv(e, 'task') || '$^'}:\\s*`), '')}${hv(e, 'worker') ? ` (worker ${hv(e, 'worker')})` : ''}`);
  const actions = ledger.filter(e => hv(e, 'kind') === 'evidence').flatMap(e => {
    const m = /^## Actions that needed a yes\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e.body ?? e.raw ?? '');
    return (m ? m[1].split('\n') : []).map(l => l.trim()).filter(l => /^- /.test(l) && !/^- (none|not applicable)\b/i.test(l)).map(l => `- task ${hv(e, 'task') || '?'}: ${l.slice(2)}`);
  });
  const rev = ledger.filter(e => hv(e, 'kind') === 'delivery-review').at(-1), notes = rev ? rev.body.split('\n').filter(l => /^- \[note\]/.test(l)) : [];
  return {
    done: done.length ? done : ['- no evidence entry'],
    actions: actions.length ? actions : ['- none was taken'],
    found: [`- delivery review: ${rev ? `${hv(rev, 'route')}${hv(rev, 'summary') ? ` · ${hv(rev, 'summary')}` : ''}` : 'none'}`, ...notes.map(n => `  ${n.replace(/^- /, '')}`), `- project check: ${check}`],
    ratings: ratings.length ? ratings.map(l => `- ${l}`) : ['- none'],
    offered: offered.length ? offered.map(f => `- ${f.id} · for ${f.for} · ${f.summary} (offered; put to the owner at the next ask about what is wanted)`) : ['- none'],
    yes, where,
  };
}
// The text of each requirement a merge added or changed, as it reads in the capability.
export const appliedText = changes => changes.flatMap(r => [...r.added, ...r.changed].map(x => {
  const m = new RegExp(`^### Requirement: .*\\(R${x.n}\\)\\n[\\s\\S]*?(?=\\n### Requirement: |\\n## |(?![\\s\\S]))`, 'm').exec(r.text);
  return `- ${r.capability} R${x.n} · ${x.name}${m ? `\n${m[0].replace(/\n+$/, '').split('\n').map(l => `    ${l}`).join('\n')}` : ''}`;
}));

// ---- what start completion shows (docs/completion.md)
export function completionBlocks(ctx, t) {
  const {repo} = ctx, L = [], text = readAt(repo, 'HEAD', planFile(t.name)) ?? '', plan = parsePlan(text), ref = defaultOrHead(repo);
  const got = planItems(repo, plan.items, ref);
  L.push('## Scenarios', '');
  const scen = scenariosOf(Object.fromEntries(Object.entries(got.items).map(([id, it]) => [id, it.parsed])), plan.items);
  for (const c of scen) L.push(`- ${c.item} · ${c.requirement} · ${c.scenario} (${c.name}): ${c.text}`, `  - What the owner will see: ${shownFor(plan.shown.rows, c)?.text ?? 'no row in the plan'}`, `  - Confirmed by: ${shownFor(plan.shown.rows, c)?.confirmedBy || 'not marked'}`);
  if (!scen.length) L.push('none');
  let entries = [];
  try { entries = parseLedger(readFileSync(join(repo, planLedger(t.name)), 'utf8')).entries; } catch { /* none yet */ }
  L.push('', '## Evidence', '');
  const ev = entries.filter(e => hv(e, 'kind') === 'evidence');
  for (const e of ev) L.push(e.raw.replace(/\n+$/, ''), '');
  if (!ev.length) L.push('none', '');
  L.push('## Reviews', '');
  for (const kind of ['plan-review', 'delivery-review']) {
    const e = entries.filter(x => hv(x, 'kind') === kind).at(-1);
    L.push(e ? `- ${kind}: route ${hv(e, 'route')} · reviewer ${hv(e, 'reviewer') || '—'} · ${hv(e, 'summary')}` : `- ${kind}: none`);
  }
  const rated = ratingLines(repo, t, 'HEAD');
  if (rated.length) L.push('', '## Ratings and any raise since the approval', '', ...rated.map(l => `- ${l}`));
  L.push('', '## Requirement changes', '');
  const refuses = [...got.notWanted, ...got.stale], tip = sha(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`), base = sha(repo, ref);
  const edits = tip && base ? editsRequirements(repo, base, tip) : [];
  if (edits.length) refuses.push(`the branch edits ${edits.join(', ')} directly`);
  for (const r of requirementChanges(got.items, plan.items, c => readAt(repo, ref, requirementsFile(c)), t.name)) {
    L.push(`### ${r.capability}`, '');
    if (r.problems.length) L.push(...r.problems.map(p => `- cannot be applied: ${p}`));
    else { const l = changeLines(r); L.push(...(l.length ? l.map(x => `- ${x}`) : ['- no change'])); }
    L.push('');
    if (r.problems.length) refuses.push(`the changes to ${r.capability} cannot be applied`);
  }
  L.push(`Items delivered by a yes: ${plan.items.join(', ') || 'none'}`);
  // The kit text limits this change raises, adds or removes (the branch against the commit it was cut from): put to the owner with the acceptance.
  try {
    const cut = tip && base ? git(repo, ['merge-base', base, tip], {soft: true})?.trim() : null, lim = cut ? changesBetween((r, p) => readAt(repo, r, p), cut, tip) : null;
    if (lim && limitsChanged(lim)) L.push('', '## Kit text limits', '', changesText(lim), '', 'Put these to the owner with the acceptance: the route accepted merges them only on the owner\'s words.');
  } catch (e) { L.push('', '## Kit text limits', '', `${LIST_PATH} cannot be read: ${firstLine(e)}`); }
  if (refuses.length) L.push('', 'The route accepted will refuse:', ...refuses.map(x => `- ${x}`));
  // The policy as it is where the merge will be built: the local default branch, before the merge (what accepted reads).
  const def = defaultName(repo), policy = policyOf(repo, sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : ref), remote = git(repo, ['remote', 'get-url', 'origin'], {soft: true}) !== null;
  let check;
  try { const k = readConfig(repo, 'HEAD'), c = k.check; check = c ? `${c.command.join(' ')} (limit ${c.timeout} s)` : noCheckLine(k); } catch (e) { check = `${firstLine(e)}: the route accepted will refuse`; }
  const wt = worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`);
  L.push('', '## Follow-ups this change raised', '');
  const raised = followUpsOf(repo).filter(f => f.seenIn === t.name);
  if (raised.length) L.push(`Follow-ups this change raised: ${countsLine(raised)}`, '');
  for (const f of raised) L.push(`- ${f.id} · ${f.status} · for ${f.for} · ${f.summary}`);
  if (!raised.length) L.push('none');
  L.push('', '## What a yes sets going', '', `- merge ${CHANGE_PREFIX}${t.name} into ${def}, with the requirement changes above and the completion entry`, `- check: ${check}`,
    `- publication: policy ${policy}: ${policy === 'manual' || !remote ? `nothing is pushed${remote ? '' : ' (no remote origin)'}` : `pushes ${def} and ${RECORDS_BRANCH} to origin, and deletes origin's ${CHANGE_PREFIX}${t.name}`}`,
    `- cleanup: the worktree ${wt ?? '(none)'}, the branch ${CHANGE_PREFIX}${t.name}${ctx.launcher ? `, the workspace ${t.name}` : ''}`,
    '', ...testsBlock(repo, t, tip), costBlock(ctx, t));
  return L.join('\n');
}

const testsBlock = (repo, t, tip) => { const l = testsLines(repo, t, tip); return l.length ? ['## What the tests cost', '', ...l.map(x => `- ${x}`), ''] : []; };
// ---- the completion entry: its Integrated section is the command's
const INTEGRATED = '## Integrated';
function setIntegrated(raw, body) {
  const lines = raw.replace(/\n+$/, '').split('\n'), i = lines.indexOf(INTEGRATED);
  if (i < 0) return raw;
  const j = lines.findIndex((l, k) => k > i && /^## /.test(l));
  return [...lines.slice(0, i + 1), body.replace(/\n+$/, ''), ...(j < 0 ? [] : ['', ...lines.slice(j)])].join('\n') + '\n';
}
export function completionEntry(raw, name) {
  const e = parseLedger(raw).entries[0], outcome = hv(e, 'outcome');
  if (outcome && ['accepted', 'not accepted'].includes(outcome) && outcome !== name && ['accepted', 'not accepted'].includes(name))
    throw refuse('draft-invalid', 'retry-safe', `plan-ledger.completion.md: its outcome is "${outcome}" but this call takes "${name}".`);
  return setIntegrated(raw, name === 'accepted' ? 'Written by the command when the merge is built.' : 'none: not integrated.');
}

// Under balanced or always, the merge is published, so it must not be built on a default that origin has moved past.
function upToDate(repo, def, policy) {
  if (!['balanced', 'always'].includes(policy) || git(repo, ['remote', 'get-url', 'origin'], {soft: true}) === null) return;
  try {
    readsChanged();
    execFileSync('git', ['-C', repo, 'fetch', '-q', 'origin', def], {timeout: 60000, env: {...process.env, GIT_TERMINAL_PROMPT: '0'}, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
  } catch {
    throw refuse('remote-unreachable', 'owner-action', 'the policy publishes at completion and origin cannot be reached;', 'nothing was changed.');
  }
  const theirs = sha(repo, 'FETCH_HEAD'), mine = sha(repo, `refs/heads/${def}`);
  if (theirs && mine && theirs !== mine && git(repo, ['merge-base', '--is-ancestor', theirs, mine], {soft: true}) === null)
    throw refuse('default-behind', 'owner-action', `origin/${def} has commits the local ${def} does not; bring the local ${def} up to date (git pull --ff-only in ${primaryTop(repo)}), then take the route again.`, 'Nothing was changed.');
}

// ---- the route accepted, first call
export const accepted = (...a) => inCommand(() => acceptedRun(...a));
function acceptedRun(ctx, {t, entries, dir, started, message, report = null, owner = ''}) {
  const {repo} = ctx, branch = `${CHANGE_PREFIX}${t.name}`;
  const tip = sha(repo, `refs/heads/${branch}`);   // one commit for the last-route test and for the merge: the log is asked by this id
  const last = tip ? trailersOf(repo, tip, t.label) : null;
  if (!last || last.action !== 'delivery-review' || last.route !== 'passed')
    throw refuse('not-next', 'stop', `completion follows delivery-review: passed, and the last route on ${branch} is ${last ? `${last.action}: ${last.route}` : 'none'}.`);
  // The owner decides the follow-ups this change raised before the merge (rules/follow-ups.md, "The owner decides, once").
  const offered = followUpsOf(repo).filter(f => f.seenIn === t.name && f.status === 'offered');
  const plan0 = parsePlan(readAt(repo, tip, planFile(t.name)) ?? ''), simple = followsOf(readAt(repo, tip, planFile(t.name)) ?? '')?.path === 'simple';
  // Simple work is merged on the yes given at the plan: follow-ups it offered are put to the owner at the next ask about what is wanted, and hold nothing.
  if (offered.length && !report && !simple) throw refuse('follow-ups-offered', 'owner-action', `follow-ups this change raised are still offered: ${offered.map(f => f.id).join(', ')}. Ask the owner about them once; for each, run govkit follow-up set <id> open --owner "<their words>" to take it up, or govkit follow-up set <id> dropped --owner "<their words>" to drop it; then take the route again.`, 'Nothing was changed.');
  const dirty = (git(repo, ['status', '--porcelain', '--untracked-files=no']) ?? '').split('\n').filter(Boolean).map(l => l.slice(3));
  if (dirty.length) throw refuse('dirty-worktree', 'stop', `the worktree has uncommitted changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; commit them through a route or put them back.`);
  const plan = parsePlan(readAt(repo, tip, planFile(t.name)) ?? ''), def = defaultName(repo);
  let mine = entries.filter(x => x.d.id === 'plan-ledger'), simpleLedger = [];
  if (simple) {
    try { simpleLedger = parseLedger(readAt(repo, tip, planLedger(t.name)) ?? '').entries; } catch { /* none */ }
    const yes = yesOf(simpleLedger);
    if (!yes) throw refuse('no-yes', 'owner-action', `the ledger holds no approval entry with the owner's words, so no yes is recorded for this work; the owner is to be asked.`, 'Nothing was changed.');
    const rows0 = confirmRows(planItems(repo, plan0.items, defaultOrHead(repo)).items, plan0);
    mine = [...mine.filter(x => x.d.entry !== 'completion'), {d: {id: 'plan-ledger', entry: 'completion', file: '(written by the command)'}, raw: simpleEntry(ctx, t, {yes, where: yesWhere(simpleLedger), rows: rows0, raised: followUpsOf(repo).filter(f => f.seenIn === t.name)})}];
  }
  checkDiverged(repo, 'Nothing was changed.');
  const defRef = sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo);
  // The publication policy is read once, at the merge's base: a change that edits it takes effect from the next completion.
  const policy = policyOf(repo, defRef);
  upToDate(repo, def, policy);
  // The items as they are on the records branch, unless the merge is already on the default branch (then a later call finishes).
  const merged = hasAcceptedCompletion(repo, t, defRef);
  const got = planItems(repo, plan.items, defRef);
  if (!merged) {
    const reviewed = reviewedPlan(repo, t), moved = reviewed ? itemsMoved(repo, reviewed, plan.items, got.blobs) : 'no review of this plan has passed on its branch';
    const dropped = reviewed ? itemsDropped(repo, reviewed, plan.items, got.blobs) : [];
    if (dropped.length) throw droppedRefusal(dropped, 'Take the route blocked: planning settles it with the owner.', 'Nothing was changed.');
    if (moved) throw refuse('plan-moved', 'stop', `${moved}; review the plan again: govkit start plan-review ${t.name}.`, 'Nothing was changed.');
    if (!plan.items.length) throw refuse('plan-invalid', 'stop', `the plan at ${short(repo, tip)} names no item.`, 'Nothing was changed.');
    if (got.notWanted.length) throw refuse('item-not-wanted', 'stop', `${got.notWanted.join('; ')}; a plan delivers only wanted items. Take the route blocked: planning settles it with the owner.`, 'Nothing was changed.');
    if (got.stale.length) throw refuse('item-stale', 'owner-action', `${got.stale.join('; ')}; take the route blocked: planning drafts the item again (govkit draft ${t.name} item <id>) for the owner to approve against the requirements as they are now.`, 'Nothing was changed.');
  }
  // In the merge's scratch tree: the requirement changes of the plan's items, and the plan's ledger entries with Integrated.
  let limits = null;   // the kit text limits the merge raises, adds or removes, found in the merged tree
  const change = ({dir, base}) => {
    // Staleness again, against the default tip actually merged (it may have moved since the check above).
    const stale = plan.items.flatMap(id => { const why = got.items[id] ? staleOf(repo, got.items[id], base) : []; return why.length ? [`the item ${id} is stale: ${why.join('; ')}`] : []; });
    if (stale.length) throw Object.assign(new Error(stale.join('; ')), {govkitCode: 'item-stale'});
    const edits = editsRequirements(repo, base, tip);
    if (edits.length) throw new Error(`the change's branch edits ${edits.join(', ')} directly; requirements change only through the blocks of the plan's items.`);
    const read = c => { try { return readFileSync(join(dir, requirementsFile(c)), 'utf8'); } catch { return null; } };
    const changes = requirementChanges(got.items, plan.items, read, t.name);
    const bad = changes.filter(r => r.problems.length);
    if (bad.length) throw new Error(`the requirement changes cannot be applied: ${bad.map(r => `${r.capability}: ${r.problems.join('; ')}`).join('; ')}`);
    for (const r of changes) {
      if (!changeLines(r).length) continue;
      const path = join(dir, requirementsFile(r.capability));
      mkdirSync(join(path, '..'), {recursive: true});
      writeFileSync(path, r.text);
    }
    const lines = deliveredText(changes);
    // The kit text limits: the default branch's list against the merged result's. A raise, an added line or a removed line needs the owner's words.
    const mergedList = path => { try { return readFileSync(join(dir, path), 'utf8'); } catch { return null; } };
    limits = changesBetween((r, p) => r === 'merged' ? mergedList(p) : readAt(repo, r, p), base, 'merged');
    const limitWords = collapseWords(owner);
    if (limitsChanged(limits) && !limitWords && !report)
      throw Object.assign(new Error(`the merge changes the kit's text limits (${LIST_PATH}) and no words of the owner for it were passed on the route.\n${changesText(limits)}\nPut it to the owner, then take the route again with --owner "<their words>".`), {govkitCode: 'limit-raised'});
    const body = [`- Merged: ${short(repo, tip)} (${branch}) into ${def}`, ...(lines.length ? lines.map(l => `- ${l}`) : ['- Requirements: no change']),
      `- Items delivered: ${plan.items.join(', ')}`, ...(limitsChanged(limits) && limitWords ? limitLines(limits, limitWords).map(l => `- Kit text limit: ${l}`) : [])].join('\n');
    const lpath = join(dir, planLedger(t.name));
    let ledger = null; try { ledger = readFileSync(lpath, 'utf8'); } catch { /* new */ }
    ledger = ledger ?? `# Plan ledger: ${t.name}\n`;
    for (const x of mine) ledger = appendEntry(ledger, x.d.entry === 'completion' ? setIntegrated(x.raw, body) : x.raw);
    mkdirSync(join(lpath, '..'), {recursive: true});
    writeFileSync(lpath, ledger);
    return {delivered: {changes, items: plan.items}};
  };
  ctx.beforeMerge?.(); readsChanged();   // a seam for tests: the default branch may move here
  // The project's check is not run again on code a pass covers: the delivery review's (its ledger entry) or an earlier check of this route's (the start record).
  let ledger = []; try { ledger = parseLedger(readAt(repo, tip, planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  const passes = [started?.projectPass, passOfEntries(ledger)].filter(Boolean);
  let hit = null;
  const m = buildMerge({repo, plan: t.name, message, change, runCheck: true, say: ctx.say, reviewBase: reviewedPlan(repo, t)?.commit ?? null,
    covered: expected => (hit = passes.find(p => projectCoverage(p, expected)) ?? null)});
  if (m.ok && m.check === 'passed' && dir && m.inputs)
    updateStart(dir, cur => ({...cur, projectPass: {code: m.code, onto: m.base, at: "an earlier check of this route", state: 'passed', verdicts: {project: 'passed'}, inputs: {version: m.inputs.version, project: m.inputs.id}}}));
  if (m.ok && m.check === 'covered') m.check = `passed at ${hit.at} on this code; not run again`;
  if (!m.ok) {
    if (m.code === 'item-stale') throw refuse('item-stale', 'owner-action', `${m.detail}; take the route blocked: planning drafts the item again (govkit draft ${t.name} item <id>) for the owner to approve against the requirements as they are now.`, 'Nothing was changed.');
    const detail = Array.isArray(m.detail) ? `the merge conflicts in ${m.detail.join(', ') || '(unknown paths)'}.` : `${String(m.detail ?? '').replace(/\s+$/, '')}`;
    if (['merge-conflict', 'check-failed', 'change-failed'].includes(m.code)) throw refuse(m.code, 'blocked', detail, BACK);
    throw refuse(m.code, 'stop', detail, 'Nothing was changed.');
  }
  if (report) {
    const ratings = ratingLines(repo, t, tip), note = [...(simple ? [`simple work: merged on the owner's yes ${yesWhere(simpleLedger)}; nobody is asked`] : []), ...(ratings.length ? ['ratings and any raise since the approval:', ...ratings.map(l => `- ${l}`)] : []), ...(limits && limitsChanged(limits) ? [`kit text limits: ${owner ? 'recorded with the owner\'s words' : 'the route will refuse limit-raised until the owner\'s words are passed with --owner'}:`, ...changesText(limits).split('\n').slice(1)] : []), ...(offered.length ? [simple ? `offered follow-ups, which do not hold the merge: ${offered.map(f => f.id).join(', ')}` : `offered follow-ups, to be set open or dropped with the owner's words before the route: ${offered.map(f => f.id).join(', ')}`] : [])];
    if (m.already) return report([`merge: already on ${def}`, ...note]);
    return report([`merge: clean`, `project check: ${m.check}`, ...deliveredLines(m.delivered), ...confirmLines(confirmRows(got.items, plan)), ...note], [`would commit on ${def}: the merge of ${branch}`]);
  }
  if (m.already) return finish(ctx, t, {merge: m.merge, already: true});
  const said = simple ? simpleReport(simpleLedger, {ratings: ratingLines(repo, t, tip), check: m.check, offered, yes: yesOf(simpleLedger)}) : null;
  if (said) said.tests = (() => { try { return testsLines(repo, t, tip); } catch { return []; } })();
  if (said) said.limits = limits && limitsChanged(limits) ? limitLines(limits, collapseWords(owner)).map(l => `- ${l}`) : [];
  if (policyOf(repo, m.base) !== policy) throw refuse('default-moved', 'retry-safe', `${def} moved and its publication policy with it; take the route again: the merge is built anew on the new tip.`, 'Nothing was changed.');
  const a = advance({repo, base: m.base, merge: m.merge});
  if (!a.ok) {
    if (a.code === 'default-moved') throw refuse('default-moved', 'retry-safe', `${a.detail}; take the route again: the merge is built anew on the new tip.`, 'Nothing was changed.');
    if (a.code === 'primary-dirty') throw refuse('primary-dirty', 'owner-action', `the default branch's checkout ${primaryTop(repo)} has uncommitted changes, so it cannot be moved: ${a.detail}; commit or put them back there, then take the route again.`, 'Nothing was changed.');
    throw refuse(a.code, 'stop', a.detail, 'Nothing was changed.');
  }
  ctx.afterAdvance?.(); readsChanged();   // a seam for tests: a call cut here is finished by the next one
  return finish(ctx, t, {merge: m.merge, how: a.how, check: m.check, delivered: m.delivered, policy, said});
}

// ---- the route accepted, when the merge is already on the default branch
// Read-only receipt predicate: the accepted completion commit on the default branch for a plan (by name or target), or null.
export function acceptedCompletionOf(repo, nameOrTarget, ref = null) {
  const name = typeof nameOrTarget === 'string' ? nameOrTarget : nameOrTarget?.name;
  if (!name || !NAME.test(name)) return null;
  const label = `plan ${name}`;
  const at = ref ?? (() => { const local = `refs/heads/${defaultName(repo)}`; return sha(repo, local) ? local : defaultOrHead(repo); })();
  return trailersWhere(repo, at, '^Govkit-Action: completion$', x => x.action === 'completion' && x.route === 'accepted' && x.target === label);
}
export const hasAcceptedCompletion = (repo, nameOrTarget, ref = null) => !!acceptedCompletionOf(repo, nameOrTarget, ref);
export function finishedCompletion(ctx, t) {
  const c = acceptedCompletionOf(ctx.repo, t);
  return c ? finish(ctx, t, {merge: c.commit, already: true}) : null;
}

function pushLines(repo, pub, {def, change} = {}) {
  const out = [];
  if (pub.skipped) {
    out.push(`not pushed: ${pub.skipped}`);
    if (/manual/.test(pub.skipped) && git(repo, ['remote', 'get-url', 'origin'], {soft: true}) !== null && def)
      out.push(`  to publish: git push origin ${def} ${RECORDS_BRANCH}${change ? ` && git push origin --delete ${change}` : ''}`);
    return out;
  }
  if (pub.pushed.length) out.push(`pushed: ${pub.pushed.join(', ')}${pub.deleted.length ? `; deleted on origin: ${pub.deleted.join(', ')}` : ''}`);
  else if (pub.deleted.length) out.push(`deleted on origin: ${pub.deleted.join(', ')}`);
  for (const f of pub.failed) {
    if (/^not deleted/.test(f.why)) { out.push(`kept on origin: ${f.branch} (${f.why.replace(/^not deleted: /, '')})`); continue; }
    const del = /^delete failed/.test(f.why);
    out.push(`not pushed: ${f.branch ?? '?'}: ${f.why}${f.branch ? `; run: ${del ? `git push origin --delete ${f.branch}` : `git push origin ${f.branch}`}` : ''}`);
  }
  return out;
}
// Under the policy always, a route pushes the branches it committed to.
export function publishAlways(repo, branches) {
  if (!branches.length || policyOf(repo, defaultOrHead(repo)) !== 'always') return [];
  return pushLines(repo, publish({repo, policy: 'always', branches}));
}

// The change's worktree, branch, drafts and workspaces removed, from the primary checkout (the caller may stand in the worktree being removed).
// With `force` a worktree holding uncommitted files goes too, and the branch is deleted though unmerged: the withdrawal of a change nothing was committed on.
// The change's folder is made again, empty, and its workspace is left: the planner that is working there can still answer the owner (docs/completion.md).
export function removeChange(ctx, t, {force = false} = {}) {
  const {repo} = ctx, primary = primaryTop(repo), branch = `${CHANGE_PREFIX}${t.name}`, removed = [], kept = [];
  let emptied = null;
  const wt = worktreeOf(repo, branch), wtPath = wt ?? join(primary, worktreeDir(t.name));
  try {
    if (wt && within(process.cwd(), wt)) process.chdir(primary);
    // The workers the change's hand-overs started are closed, and their timed wake-ups removed, while their records are still in the worktree; a failure stops nothing.
    try { const e = endHands(ctx, {name: t.name}); removed.push(...e.ended); kept.push(...e.failed); } catch (e) { kept.push(`the workers of ${t.name} (${firstLine(e)})`); }
    // The check's timed wake-up goes with the change, so that no timer remains for a change that has ended; a failure stops nothing.
    // A check that may still be live keeps its timer and record as evidence for the deferred cleanup retry.
    let liveCheck = false;
    try { const r = readRun(primary, {name: t.name}); liveCheck = !!r && ['starting', 'running', 'uncertain'].includes(r.state); } catch { /* no readable check */ }
    if (!liveCheck) try { const w = clearCheckWakeup(repo, {name: t.name, launcher: ctx.launcher, env: ctx.env}); removed.push(...w.removed.map(x => `wake-up ${x} of the check of ${t.name}`)); kept.push(...w.failed.map(f => `wake-up ${f.id} of the check of ${t.name} (${f.why})`)); } catch (e) { kept.push(`the check's wake-up of ${t.name} (${firstLine(e)})`); }
    const cl = cleanup({repo: primary, plan: t.name, force});
    removed.push(...cl.removed); kept.push(...cl.kept.map(k => `${k.what} (${k.why})`));
    // The change's verification run storage goes with it, from the primary checkout; a run still starting, running or uncertain
    // is kept, recorded for the named retry, and nothing of it is removed.
    try {
      const fg = forget(primary, {name: t.name});
      if (fg.removed) removed.push(`the verification run of ${t.name}`);
      else if (fg.why) kept.push(`the verification run of ${t.name} (${fg.why})`);
    } catch (e) { kept.push(`the verification run of ${t.name} (${firstLine(e)})`); }
    if (ctx.launcher) {
      const w = archiveNotes(archiveWorkspaces(ctx.launcher, {repo: primary, paths: [primary, wtPath], title: t.name, leave: [wtPath]}), t.name);
      removed.push(...w.removed); kept.push(...w.kept);
    }
    const drafts = join(wtPath, '.govkit', 'drafts', `plan-${t.name}`);
    if (existsSync(drafts)) { rmSync(drafts, {recursive: true, force: true}); removed.push(drafts); }
    // The folder goes with the worktree; it is made again, empty, so the session working in it still has somewhere to stand.
    if (cl.removed.includes(wtPath) && !existsSync(wtPath)) { mkdirSync(wtPath, {recursive: true}); emptied = wtPath; }
  } catch (e) { kept.push(`${branch} (${firstLine(e)})`); }
  return {removed, kept, primary, emptied};
}

// The deferred cleanup a named next or terminal recovery retries for one ended change: only a retained generation is touched,
// and only after its own stop is proved. It removes the retained timer when the record still carries it, then the run storage.
export function retryCleanup(ctx, t) {
  const {repo} = ctx, primary = primaryTop(repo), name = t.name, removed = [], kept = [];
  try {
    const mark = retained(primary, {name});
    if (!mark) return {removed, kept};
    const rec = readRun(primary, {name});
    const blocked = !!rec && ['starting', 'running', 'uncertain'].includes(rec.state);
    if (!blocked && rec && rec.id === mark.id) {
      try {
        const w = clearCheckWakeup(primary, {name, id: rec.id, launcher: ctx.launcher, env: ctx.env});
        removed.push(...w.removed.map(x => `wake-up ${x} of the check of ${name}`));
        kept.push(...w.failed.map(f => `wake-up ${f.id} of the check of ${name} (${f.why})`));
        if (w.failed?.length) return {removed, kept};
        const left = wakeupIds(primary, {name});
        if (left.id === rec.id && left.ids.length) { kept.push(`the check's wake-up of ${name} (this call has no launcher)`); return {removed, kept}; }
      } catch (e) { kept.push(`the check's wake-up of ${name} (${firstLine(e)})`); return {removed, kept}; }
    }
    const fg = retryForget(primary, {name});
    if (fg.removed) removed.push(`the verification run of ${name}`);
    else if (fg.why) kept.push(`the verification run of ${name} (${fg.why})`);
  } catch (e) { kept.push(`the verification run of ${name} (${firstLine(e)})`); }
  return {removed, kept};
}

// Whether session `id` is the planner of change `t`: the command runs in the change's folder, or a planning hand-over of the change records the session.
function isPlannerOf(repo, t, id) {
  const wt = worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`) ?? join(primaryTop(repo), worktreeDir(t.name));
  if (within(process.cwd(), wt)) return true;
  for (const dir of [wt, primaryTop(repo)]) {
    const base = join(dir, '.govkit', 'hand');
    let names = []; try { names = readdirSync(base); } catch { continue; }
    for (const n of names) {
      try { const h = JSON.parse(readFileSync(join(base, n, 'hand.json'), 'utf8')); if (h?.unit === 'planning' && h.plan === t.name && h.ref === id) return true; } catch { /* unreadable record */ }
    }
  }
  return false;
}

// The last lines of a route that ends a change: what stays, and where later commands run.
export function endLines(t, primary, emptied, intake = null) {
  const lines = emptied ? [`kept: the folder ${emptied}, empty, and the workspace ${t.name}: the planner stays there for the owner to read, talk to and close; close nothing yourself`] : [];
  if (emptied && intake?.allowed && intake.mode === 'retired' && intake.retiredChange === t.name) {
    lines.push(`To take another request from this folder, use \`${join(primary, 'bin/govkit')}\` with \`start planning <new-name> --request "<what the owner asks>"\`.`,
      `For general use, run govkit from the main folder: ${primary}.`);
  } else lines.push(`Run later commands from the main folder: ${primary}.`);
  return lines;
}

export const reportHeading = () => ['## Report', '', 'Show the owner this report.'];

// Publication and cleanup: none refuses; each says what it did or left. The finishing call does what an earlier call left.
function finish(ctx, t, info) {
  const {repo} = ctx, primary = primaryTop(repo), def = defaultName(repo), defTip = sha(repo, `refs/heads/${def}`) ?? defaultOrHead(repo), branch = `${CHANGE_PREFIX}${t.name}`;
  const L = [info.already ? `merged: ${short(repo, info.merge)} into ${def} (by an earlier call)` : `merged: ${short(repo, info.merge)} into ${def} (${info.how})`];
  let changed = false;
  if (!info.already) L.push(`project check: ${info.check}`, ...deliveredLines(info.delivered));
  // publication
  try {
    // The policy at the merge's base: given by the call that merged, else read at the merge's first parent.
    const policy = info.policy ?? policyOf(repo, `${info.merge}^1`), branches = [def, ...(sha(repo, `refs/heads/${RECORDS_BRANCH}`) ? [RECORDS_BRANCH] : [])];
    const pub = publish({repo, policy, branches, deleteRemote: [branch]});
    if (pub.deleted.length) changed = true;
    L.push(...pushLines(repo, pub, {def, change: branch}));
  } catch (e) { L.push(`not pushed: ${firstLine(e)}`); }
  // The cost is worked out first: the running kit (its price list) may live in the worktree that is about to be removed.
  const costed = (() => { try { return planCostLine({...ctx, repo: primary}, t); } catch (e) { return `cost so far: unknown (${firstLine(e)})`; } })();
  // The calling session is renamed `done · <change>` while its folder is still there to name it from; it is not closed.
  // Only the change's planner is renamed: the session runs in the change's folder, or the planner's hand-over names it. A main session that completed simple work keeps its name.
  // Work done in place has no planner: the session that made the edit is a main session, though it closes the work from the change's folder, and keeps its name.
  const own = (() => {
    if (info.inPlace) return null;
    try {
      const id = ownSession(ctx.launcher, ctx.env)?.id ?? null;
      return id && isPlannerOf(repo, t, id) ? id : null;
    } catch { return null; }
  })();
  const {removed, kept, emptied} = removeChange(ctx, t);
  if (removed.length) changed = true;
  L.push(`removed: ${removed.length ? removed.join(', ') : 'nothing'}`, ...kept.map(k => `kept: ${k}`));
  if (own) {
    try { const r = renameSession(ctx.launcher, own, `done · ${t.name}`); if (!r.ok) L.push(`session: not renamed (${r.why ?? 'failed'})`); else if (!r.same) L.push(`session: renamed to done · ${t.name}`); }
    catch (e) { L.push(`session: not renamed (${firstLine(e)})`); }
  }
  if (info.already && !changed) L.push('Nothing was changed: the completion was already finished.');
  // What is now ready, the cost, and the end.
  // Simple work: the report in place of an ask (the yes was given at the plan).
  if (info.said) {
    const s = info.said;
    L.push('', ...reportHeading(), '', `Merged on the owner's yes ${s.where ?? 'given at the plan'} (${s.yes}); nobody was asked again.`, '', 'What was done:', ...s.done, '', 'Actions that needed a yes, taken:', ...s.actions, '', 'What the check found:', ...s.found, '',
      `The ratings${s.where === 'to what is wanted' ? ', as its planner set them firm,' : ''} and any raise since the approval:`, ...s.ratings, '', 'The requirement text applied:', ...(appliedText(info.delivered?.changes ?? []).length ? appliedText(info.delivered.changes) : ['- none: the item changes no requirement']), '',
      ...(s.limits?.length ? ['Kit text limits changed:', ...s.limits, ''] : []),
      ...(s.tests?.length ? ['What the tests cost:', ...s.tests.map(x => `- ${x}`), ''] : []),
      'Cost:', `- ${costed}`, '', 'Follow-ups the work offered:', ...s.offered);
  }
  // Work done in place: the report holds the change itself, what each check showed and the cost.
  if (info.inPlace) {
    const p = info.inPlace;
    L.push('', ...reportHeading(), '', `Done in place by this session on the owner's yes to what is wanted (${p.yes}); no planner and no reviewer was started.`, '', `Files changed: ${p.files.join(', ')}`, '',
      'What the checks showed:', `- the recorded look: ${p.look}`, `- the kit's check of the files against the list: passed (${p.files.length} of at most 2, each in the list, no requirement)`, `- project check: ${info.check}`, '',
      'The change:', ...p.diff, '', 'Cost:', `- ${costed}`);
  }
  L.push('', '## Now ready', '');
  try {
    const ready = itemLines(projectItems(primary, defTip), {ready: true});
    L.push(...(ready.length ? ready : ['none']));
  } catch (e) { L.push(`unknown (${firstLine(e)})`); }
  L.push('');
  L.push(costed);
  L.push(`next: integrated for ${t.label}`);
  // Recheck the actual caller after cleanup: the accepted route's checkout and intake mode may no longer apply.
  let intake = null;
  if (own && emptied && ctx.cwd === emptied) {
    try { intake = checkIntakeCaller({...ctx, repo: primary, intake: null}); } catch { /* only give the general location */ }
  }
  L.push('', ...endLines(t, primary, emptied, intake));
  return {output: L.join('\n') + '\n', to: 'integrated', merge: info.merge};
}

// ---- the route done in place (docs/completion.md): simple work marked done in place, closed by the session that made the edit. Its refusals stand in for a
// review: the files are checked against the project's list, the item must hold no requirement text, the recorded look and the project's check
// must pass. Then the edit is recorded on the change's branch with a plan (the item, the ratings, the Path line, the files changed) and an approval of what
// is wanted, merged with a completion entry, published as the policy says, and reported. A refusal or a failing check merges nothing and leaves the edit
// in the change's folder, uncommitted, for a correction or for a planner.
const OFF = (t, wt) => `put the edit back first (in ${wt}: git restore . and remove any new file), then take the mark off, which sends the work to a planner as simple work: govkit level ${t.name} in-place off`;
const lookCommand = check => /^`([^`]+)`/.exec(String(check ?? '').trim())?.[1] ?? null;
const ratingsOfLook = look => FACTORS.map(f => `${LABEL[f]}: ${look[f].rating}: ${look[f].reason || 'the recorded Phase 1 rating'}`);
function inPlacePlan(t, {items, look, check, files}) {
  return [`# Plan: ${t.name}`, '', `Items: ${items.join(', ')}`, ...ratingsOfLook(look), `Path: in place: ${check}`, '', '## Done in place', '',
    'Done by the session the owner talked to, on their yes to what is wanted; no planner, tasks or review. The files changed:', '', ...files.map(f => `- \`${f}\``), ''].join('\n');
}
const diffLines = (repo, a, b, files, max = 120) => {
  const L = (git(repo, ['diff', '--no-color', a, b, '--', ...files], {soft: true}) ?? '').replace(/\n+$/, '').split('\n');
  return (L.length > max ? [...L.slice(0, max), `… (${L.length - max} more lines: git show ${short(repo, b)})`] : L).map(l => `    ${l}`);
};
export const doneInPlace = (...a) => inCommand(() => doneInPlaceRun(...a));
function doneInPlaceRun(ctx, opts, {t, stage}) {
  const {repo, kitRoot, env} = ctx, branch = `${CHANGE_PREFIX}${t.name}`, NOTHING = 'Nothing was changed.';
  const dir = draftDir(repo, t, stage === 'open' ? 'open' : 'meaning'), started = stage === 'meaning' ? readStart(dir) : null, look = phaseOneRatingsOf(started);
  const marked = !!started?.inPlace?.check && !!look && FACTORS.every(f => look[f]?.rating === 'low');
  if (!marked) throw refuse('not-in-place', 'retry-safe', `${DONE_IN_PLACE} is offered only for work marked done in place whose place was made at the owner's yes, and ${t.label} ${stage === 'intent' ? `has no place yet: the owner's yes opens the change for the edit (govkit route planning ${t.name} "intent approved and planning" --owner "<their words>"), and this route closes it once the edit is made` : stage === 'open' ? 'has a plan on its branch' : 'is not marked'}; its routes are those of its card.`, NOTHING);
  const yes = collapse(started.itemYes?.words);
  if (!yes) throw refuse('no-yes', 'owner-action', `the start record of ${t.label} holds no owner's yes to what is wanted; the owner is to be asked.`, NOTHING);
  const wt = changeFolder(repo, t.name), items = started.items ?? [];
  if (!items.length) throw refuse('plan-invalid', 'stop', `${t.label} names no item.`, NOTHING);
  if (itemsHoldText(repo, {items})) throw refuse('in-place-requirement', 'stop', `the item ${items.join(', ')} adds, changes or removes a requirement, so the work is not done in place; ${OFF(t, wt)}.`, NOTHING);
  const base = (git(wt, ['merge-base', 'HEAD', defaultOrHead(repo)], {soft: true}) ?? '').trim() || sha(wt, 'HEAD');
  if (sha(wt, 'HEAD') !== base) throw refuse('not-in-place', 'stop', `${branch} has commits of its own; the edit done in place is left uncommitted in ${wt}, and the route records it.`, NOTHING);
  const cmp = inPlaceFiles(repo, {wt, base, name: t.name});
  if (!cmp.files.length) throw refuse('no-edit', 'retry-safe', `${wt} holds no edit; make it there, then take the route again.`, NOTHING);
  // An edit outside the two files or the list has outgrown the way: it is put back and goes to a planner. The owner is not asked to widen it.
  if (cmp.fails.length) throw refuse('not-in-place', 'stop', `the edit is not one that is done in place: ${cmp.fails.map(f => `${f.file}: ${f.why}`).join('; ')}. The work has outgrown the way: put the edit back first (in ${wt}: git restore . and remove any new file), then take the mark off: govkit level ${t.name} in-place off. That command starts the planner, which takes the work as simple work. Do not ask the owner to widen the edit or to allow the file: tell them the work turned out larger and goes to a planner.`, NOTHING);
  // The items as they are on the records branch.
  const def = defaultName(repo), defRef = sha(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo), got = planItems(repo, items, defRef);
  if (got.notWanted.length) throw refuse('item-not-wanted', 'stop', `${got.notWanted.join('; ')}; a change delivers only wanted items.`, NOTHING);
  checkDiverged(repo, NOTHING);
  const policy = policyOf(repo, defRef);
  upToDate(repo, def, policy);
  // The recorded look or command: a command in backticks at its start is run in the change's folder; any other look is this session's, made before the route.
  const cmd = lookCommand(started.inPlace.check);
  let lookSaid = `${started.inPlace.check}: a look by this session, which takes this route as having made it`;
  if (cmd) {
    readsChanged();
    const r = spawnSync('sh', ['-c', cmd], {cwd: wt, encoding: 'utf8', timeout: 600000, killSignal: 'SIGKILL'});
    readsChanged();
    const outText = `${r.stdout ?? ''}${r.stderr ?? ''}`.replace(/\s+$/, '').split('\n').slice(-15).join('\n');
    if (r.status !== 0) throw refuse('look-failed', 'blocked', `the recorded look, \`${cmd}\`, ${r.error?.code === 'ETIMEDOUT' ? 'did not finish in 600 s' : `ended with exit ${r.status ?? r.signal}`}${outText ? `:\n${outText}` : ''}\nNothing was merged and the edit is left in ${wt}: correct it and take the route again, or ${OFF(t, wt)}.`, NOTHING);
    lookSaid = `\`${cmd}\` passed`;
  }
  if (opts.check) return {output: [`check passed: planning for ${t.label}: ${DONE_IN_PLACE} can be taken.`, `files: ${cmp.files.join(', ')}`, `look: ${lookSaid}`, `would commit on ${branch}: the edit, ${planFile(t.name)} and ${planLedger(t.name)}; then merge into ${def} after the project's check`].join('\n') + '\n', check: true};
  // The edit, the plan and the approval of what is wanted, committed on the change's branch.
  const plan = inPlacePlan(t, {items, look, check: started.inPlace.check, files: cmp.files}), planPath = join(wt, planFile(t.name)), ledgerPath = join(wt, planLedger(t.name));
  const undo = () => { git(wt, ['reset', '-q', '--mixed', base], {soft: true}); rmSync(join(wt, 'plans', t.name), {recursive: true, force: true}); readsChanged(); };
  let tip;
  try {
    mkdirSync(join(planPath, '..'), {recursive: true});
    writeFileSync(planPath, plan);
    const approval = inPlaceApproval({...ctx, repo: wt}, {t, text: plan, started, words: yes});
    const bad = validateEntry(kitRoot, parseLedger(approval).entries[0]);
    if (bad.length) throw refuse('draft-invalid', 'stop', `the approval entry of work done in place: ${bad[0]}.`, NOTHING);
    writeFileSync(ledgerPath, appendEntry(`# Plan ledger: ${t.name}\n`, approval));
    git(wt, ['add', '-A', '--', ...cmp.files, `plans/${t.name}`]);
    git(wt, ['commit', '-q', '-F', '-'], {input: `planning: ${DONE_IN_PLACE} (${t.label})\n\nGovkit-Action: planning\nGovkit-Route: ${DONE_IN_PLACE}\nGovkit-Target: ${t.label}\nGovkit-To: completion\nGovkit-Session: ${sessionOf(env)}\n`});
    readsChanged();
    tip = sha(repo, `refs/heads/${branch}`);
  } catch (e) { undo(); if (e instanceof Refusal) throw e; throw refuse('commit-failed', 'stop', `the commit on ${branch} failed: ${firstLine(e)}.`, `${NOTHING} The edit is left in ${wt}.`); }
  let raw = newEntry(kitRoot, 'plan-ledger', 'completion', {action: 'completion', route: 'accepted', date: today(), session: sessionOf(env), base: short(repo, tip), plan: t.name, authority: yes,
    summary: `accepted, done in place on the owner's yes to what is wanted: ${t.name}`, outcome: 'accepted'});
  raw = section(raw, 'Scenarios', 'not applicable: done in place; the item changes no requirement.');
  raw = section(raw, 'Waived', 'none');
  raw = section(raw, 'Follow-ups raised', 'none');
  raw = section(raw, 'Not accepted', 'none');
  raw = section(raw, 'Integrated', 'Written by the command when the merge is built.');
  raw = withoutInstructions(raw);
  { const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]); if (bad.length) { undo(); throw refuse('draft-invalid', 'stop', `the completion entry of work done in place: ${bad[0]}.`, `${NOTHING} The edit is left in ${wt}.`); } }
  const message = `completion: accepted (${t.label})\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: ${t.label}\nGovkit-To: integrated\nGovkit-Session: ${sessionOf(env)}\n`;
  // The project's check runs on the merge after this entry is written, and a check that fails merges nothing: so a merged entry holds its pass. The settings it is read from are the default branch's, which the edit may not change.
  let projectSaid; try { const k = readConfig(repo, base); projectSaid = k.check ? `passed (${k.check.command.join(' ')}), run on the merge` : noCheckLine(k); } catch (e) { projectSaid = `unknown (${firstLine(e)})`; }
  const change = ({dir: tree}) => {
    const edits = editsRequirements(repo, base, tip);
    if (edits.length) throw new Error(`the change's branch edits ${edits.join(', ')} directly.`);
    const body = [`- Merged: ${short(repo, tip)} (${branch}) into ${def}`, `- Done in place: ${cmp.files.join(', ')}`, `- The look: ${lookSaid}`, `- The kit's check of the files against the list: passed`, `- The project's check: ${projectSaid}`, '- Requirements: no change', `- Items delivered: ${items.join(', ')}`].join('\n');
    const lpath = join(tree, planLedger(t.name));
    writeFileSync(lpath, appendEntry(readFileSync(lpath, 'utf8'), setIntegrated(raw, body)));
    return {delivered: {changes: [], items}};
  };
  ctx.beforeMerge?.(); readsChanged();
  const m = buildMerge({repo, plan: t.name, message, change, runCheck: true, say: ctx.say});
  if (!m.ok) {
    undo();
    const detail = Array.isArray(m.detail) ? `the merge conflicts in ${m.detail.join(', ') || '(unknown paths)'}.` : `${String(m.detail ?? '').replace(/\s+$/, '')}`;
    throw refuse(m.code, m.code === 'check-failed' ? 'blocked' : 'stop', detail, `Nothing was merged; the edit is left in ${wt}, uncommitted: correct it and take the route again, or ${OFF(t, wt)}.`);
  }
  const a = advance({repo, base: m.base, merge: m.merge});
  if (!a.ok) { undo(); throw refuse(a.code, a.code === 'default-moved' ? 'retry-safe' : 'stop', a.detail, `Nothing was merged; the edit is left in ${wt}: take the route again.`); }
  return finish(ctx, t, {merge: m.merge, how: a.how, check: m.check, delivered: m.delivered, policy, inPlace: {yes, files: cmp.files, look: lookSaid, diff: diffLines(repo, base, tip, cmp.files)}});
}
