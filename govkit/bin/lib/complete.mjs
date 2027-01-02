// Plan completion: delivery gate evaluation, squash-merge integration, publishing, and cleanup.
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync, rmdirSync, statSync} from 'node:fs';
import {join, dirname, basename, relative} from 'node:path';
import {git, inCommand, readsChanged, readAt, commitOf, listAt, isAncestor, changeAt, codeId} from './git-store.mjs';
import {readConfig, parseConfig, CONFIG_FILE} from './config.mjs';
import {commitRecords, readRecord, RECORDS_PRIVATE, recordsRemoteOf} from './store.mjs';
import {parseLedger, appendEntry, newEntry, validateEntry, withoutInstructions} from './records.mjs';
import {CHANGE_PREFIX, RECORDS_BRANCH, planLedger, worktreeDir, requirementsFile, REQUIREMENTS_PATH, within} from './paths.mjs';
import {hashSections} from './section-hash.mjs';
import {completionShown, parsePlan, parseRequirements} from './plan.mjs';
import {evaluateChange, raisesOf} from './gate-snapshot.mjs';
import {raiseNote, raiseLine} from './level-core.mjs';
import {primaryTop, defaultOrHead, worktreeOf, queuedItems, itemLines, today, sessionOf, shortRef, driftOf, approvalBase} from './inputs.mjs';
import {policyOf, buildMerge, advance, publish, cleanup} from './integrate.mjs';
import {archiveWorkspaces, archiveNotes, renameSession, ownSession} from './launch.mjs';
import {endHands} from './hand-workers.mjs';
import {readRun, forget} from './verification-run.mjs';
import {planCostLine, acceptanceRecord} from './measure.mjs';
import {refuse, Refusal} from './refusal.mjs';
import {hv, firstLine, isIntentYes} from './target-core.mjs';
import {trailersOf, reviewedPlan, writtenPlan, checkDiverged, hasAcceptedCompletion, defaultName, priorSetTimes, sinceReviewLines} from './plan-state.mjs';
import {isRealOwner} from './plan-state-core.mjs';
import {placementHighlight} from './reasons-core.mjs';
import {checkIntakeCaller} from './place-state.mjs';
import {followUpsOf, set as setFollowUp} from './follow-up.mjs';
import {passOfEntries, projectCoverage, reviewBase} from './deliver.mjs';
import {recordedLines, recordedCheck, timingTexts, binMiss} from './deliver-core.mjs';
import {parseSetTimes, budgetOverruns, overbudgetReasons, tightenOffers} from './test-times.mjs';
import {findingsOf, readLedger} from './finding.mjs';
import {updateStart} from './target.mjs';
import {parseShape, shapeShown, missedLengths} from './shape-core.mjs';
import {readExpectedLengths, treeLengthAt} from './change-report.mjs';
import {isKitSource} from './install.mjs';
import {MANUAL, stripOwnerAnnotation, requirementChanges, changeLines, deliveredText, deliveredLines, confirmRows, waiversOf, waivedMatch, validWaiverNames, acceptanceProblems, ratingLinesFrom, section, setHeaderLine, overbudgetSection, followUpsRaisedBody, deliverySpec, simpleReport, setIntegrated, endLines, pushLines, simpleReportLines, deliveryReviewNotes} from './complete-core.mjs';

const BACK = 'Nothing was changed. Merge the default branch into the change and correct it, or stop and ask the owner.';
// Every file under dir, as paths relative to root. A read error is thrown, so nothing is removed unarchived.
function filesUnder(root, dir) {
  return readdirSync(join(root, dir), {withFileTypes: true, recursive: true}).filter(e => !e.isDirectory()).map(e => relative(root, join(e.parentPath ?? e.path, e.name)));
}
const short = (repo, c) => git(repo, ['rev-parse', '--short', c], {soft: true})?.trim() || String(c).slice(0, 7);
const editsRequirements = (repo, base, tip) => (git(repo, ['diff', '--name-only', `${base}...${tip}`], {soft: true}) ?? '').split('\n').filter(p => REQUIREMENTS_PATH.test(p));
const reviewMechOf = ledger => { const rev = ledger.findLast(e => hv(e, 'kind') === 'delivery-review'); return rev ? recordedCheck(rev)?.mech ?? '' : ''; };
const passingFullOutput = (run, partialCheck) => !partialCheck && run?.state === 'passed' && typeof run?.output === 'string' ? run.output : '';
function slowestFor(texts, set) {
  const label = (set === 'everyday' ? 'the everyday run' : `feature set ${set}`).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`Over budget: ${label} took [^\\n]*\\n\\s*Slowest: ([^\\n]+)`);
  for (const t of texts) { const m = re.exec(t); if (m) return m[1].trim(); }
  return '';
}
function currentTimes(texts) {
  const out = {};
  for (const t of texts) for (const row of parseSetTimes(t)) if (!(row.set in out) || row.took < out[row.set]) out[row.set] = row.took;
  return out;
}
// The missed lengths of the plan's files and, in the kit's own repository, of its allowance: for the ask and for its waiver.
function allMissedLengths(repo, defRef, tip, plan) {
  if (!tip) return [];
  const linesAt = ref => treeLengthAt(repo, ref, 'govkit/bin') ?? 0, base = git(repo, ['merge-base', defRef, tip], {soft: true})?.trim() || defRef;
  const own = isKitSource(repo) ? binMiss({base: linesAt(base), head: linesAt(tip), summary: plan.meaning?.['Executive summary']}) : null;
  return [...missedLengths(plan, readExpectedLengths(repo, tip, plan)), ...(own ? [own] : [])];
}

function ratingLines(repo, t, ref) {
  const now = parsePlan(changeAt(repo, ref, t.name)?.text ?? '').ratings;
  if (!now?.present) return [];
  const w = writtenPlan(repo, t);
  return ratingLinesFrom(now, w ? parsePlan(changeAt(repo, w.commit, t.name)?.text ?? '').ratings : null);
}

// The completion entry of an accepted change: on the owner's words, or of all-low work merged under auto-merge on their earlier approval.
function completionEntry(ctx, t, {rows, raised, waivers = [], planText, checkedAt, owner}) {
  const {repo, kitRoot, env} = ctx, nowIso = new Date().toISOString(), words = stripOwnerAnnotation(owner).replace(/</g, '‹').replace(/>/g, '›');   // <…> would read as an unfilled placeholder
  const confirmed = words ? "accepted on the owner's yes" : 'accepted on the delivery review: its check judged the scenario shown by evidence';
  const scenLine = r => { const w = waivedMatch(r, waivers); return `- ${r.key}: ${w ? `waived — ${w.owner}` : confirmed}`; };
  let raw = newEntry(kitRoot, 'plan-ledger', 'completion', {action: 'completion', route: 'accepted', date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD'), plan: t.name, authority: words || 'auto-merge (Accepted)', checked: checkedAt ?? nowIso, recorded: nowIso, summary: `accepted${words ? '' : ' under auto-merge'}: ${t.name}`, outcome: 'accepted'});
  raw = section(raw, 'Approved', `intent: ${hashSections(planText).intent}`);
  raw = section(raw, 'Shown to the owner', "none: all-low work merged on the owner's earlier approval; nobody was asked at completion.");
  raw = section(raw, 'Scenarios', rows.length ? rows.map(scenLine).join('\n') : 'none: the change changes no requirement.');
  raw = section(raw, 'Waived', waivers.length ? waivers.map(w => `- ${w.name}: ${w.owner}`).join('\n') : 'none');
  raw = section(raw, 'Follow-ups raised', followUpsRaisedBody(raised)); raw = section(raw, 'Not accepted', 'none');
  raw = withoutInstructions(section(raw, 'Integrated', 'Written by the command when the merge is built.'));
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the completion entry: ${bad[0]}.`, 'Nothing was changed.');
  return raw;
}

function fetchStatus(repo, def, policy) {
  if (!['balanced', 'always'].includes(policy) || git(repo, ['remote', 'get-url', 'origin'], {soft: true}) === null) return {};
  try { readsChanged(); execFileSync('git', ['-C', repo, 'fetch', '-q', 'origin', def], {timeout: 60000, env: {...process.env, GIT_TERMINAL_PROMPT: '0'}, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}); }
  catch (e) { return {remoteError: firstLine(e) || 'unreachable'}; }
  const theirs = commitOf(repo, 'FETCH_HEAD'), mine = commitOf(repo, `refs/heads/${def}`);
  if (!theirs || !mine || isAncestor(repo, theirs, mine)) return {};
  return isAncestor(repo, mine, theirs) ? {defaultBehind: true} : {diverged: `the local ${def} and origin/${def} have each moved on; bring them together, then run it again`};
}

// Records the owner's waiver of a requirement or scenario for this change only. Stops without accepting.
export function recordWaiver(ctx, {t, name, owner = '', check = false}) {
  const {repo, kitRoot, env} = ctx, words = stripOwnerAnnotation(owner);
  if (!words) throw refuse('needs-owner', 'owner-action', `waiving "${name}" needs the owner's words: govkit advance ${t.name} --waive "${name}" --owner "<their words>".`, 'Nothing was changed.');
  const branch = `${CHANGE_PREFIX}${t.name}`, tip = commitOf(repo, `refs/heads/${branch}`), plan = parsePlan(changeAt(repo, tip, t.name)?.text ?? '');
  const def = defaultName(repo), defRef = commitOf(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo);
  const existing = listAt(repo, defRef, 'capabilities').filter(p => REQUIREMENTS_PATH.test(p)).flatMap(p => parseRequirements(readAt(repo, defRef, p) ?? '').requirements.filter(r => !r.removed).map(r => r.name));
  const missed = allMissedLengths(repo, defRef, tip, plan).map(m => m.waiver);
  const valid = [...validWaiverNames(plan, t.name, existing), ...missed];
  if (!valid.includes(name)) throw refuse('bad-waiver', 'retry-safe', `"${name}" is not a requirement, scenario or missed length of ${t.name} or a requirement in capabilities/; valid names: ${valid.join(', ') || 'none'}.`, 'Nothing was changed.');
  if (check) return {output: `Would record the waiver of "${name}" for ${t.label}. Nothing was written.\n`, check: true, transition: 'waived'};
  const raw = withoutInstructions(newEntry(kitRoot, 'plan-ledger', 'owner-answer', {plan: t.name, action: 'waiver', route: 'waived', date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD'), authority: words, summary: `waived: ${name}`})).replace(/(## Rounds answered\n)[\s\S]*?(?=\n## |$)/, `$1- waived: ${name}\n`);
  const lp = join(repo, planLedger(t.name));
  writeFileSync(lp, appendEntry(existsSync(lp) ? readFileSync(lp, 'utf8') : `# Plan ledger: ${t.name}\n`, raw));
  git(repo, ['add', '--', planLedger(t.name)]);
  git(repo, ['commit', '-q', '-F', '-', '--', planLedger(t.name)], {input: `planning: waived ${name} (${t.label})\n`});
  readsChanged();
  return {output: `Waived "${name}" for ${t.label} (owner's words recorded).\nAcceptance still waits for the owner's yes: govkit advance ${t.name} --check\n`, transition: 'waived'};
}

// One shared acceptance test for both `advance --check` and real acceptance: what is missing never depends on whether the owner has said yes.
export function acceptanceReady(ctx, {t, started = {}, owner = '', preview = false}) {
  const {repo} = ctx, branch = `${CHANGE_PREFIX}${t.name}`, tip = commitOf(repo, `refs/heads/${branch}`), last = tip ? trailersOf(repo, tip, t.label) : null;
  const found = changeAt(repo, tip, t.name), planText = found?.text ?? '', plan = parsePlan(planText);
  const def = defaultName(repo), defRef = commitOf(repo, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(repo);
  let simpleLedger = []; try { simpleLedger = parseLedger(readAt(repo, tip, planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  const ev = evaluateChange(ctx, {t, plan, tip, defRef, ledger: simpleLedger, owner}), {delivered, accepted: acceptance} = ev.verdict.milestones;
  const noReviewAllowed = ev.verdict.allLowUnprotected && delivered.status === 'pass' && delivered.reviewerMode === 'none' && last?.action === 'execute' && last?.route === 'delivered';
  const reviewMissing = !ev.reviewCurrent && !noReviewAllowed;
  const dirty = (git(repo, ['status', '--porcelain', '--untracked-files=no']) ?? '').split('\n').filter(Boolean).map(l => l.slice(3));
  const openFinding = findingsOf(readLedger(repo, t.name)).find(f => f.status === 'open') ?? null;
  const policy = policyOf(repo, defRef), remote = fetchStatus(repo, def, policy), merged = hasAcceptedCompletion(repo, t, defRef);
  let diverged = null; try { checkDiverged(repo, 'Nothing was changed.'); } catch (e) { if (e instanceof Refusal) diverged = firstLine(e); else throw e; }
  const reviewed = reviewedPlan(repo, t) ?? (ev.verdict.allLowUnprotected ? writtenPlan(repo, t) : null);
  const base = tip ? (git(repo, ['merge-base', defRef, tip], {soft: true})?.trim() || defRef) : defRef;
  const edits = tip && !merged ? editsRequirements(repo, base, tip) : [];
  const drift = !merged ? driftOf(repo, plan, approvalBase(readAt(repo, tip, planLedger(t.name))), defRef) : [];
  let conflict = false, conflictFiles = [];
  if (tip && !merged) {
    const mt = spawnSync('git', ['-C', repo, 'merge-tree', '--write-tree', '--name-only', '--no-messages', defRef, tip], {encoding: 'utf8'});
    if (mt.status === 1) { conflict = true; conflictFiles = mt.stdout.split('\n').slice(1).filter(Boolean).slice(0, 6); }
  }
  const run = readRun(repo, t.name), partialCheck = Boolean(run?.request?.tasks?.length);
  const askBase = reviewBase(repo, t);
  const waivers = waiversOf(simpleLedger), raisedAll = followUpsOf(repo).filter(f => f.seenIn === t.name), offered = raisedAll.filter(f => f.status === 'offered');
  const missed = tip && !merged ? allMissedLengths(repo, defRef, tip, plan).filter(m => !waivers.some(w => w.name === m.waiver)) : [];
  const tipCode = tip ? codeId(repo, t.name, tip) : null, runOut = passingFullOutput(run, partialCheck);
  const checkTexts = !merged ? timingTexts(reviewMechOf(simpleLedger), runOut, tipCode) : [];
  const overruns = budgetOverruns(checkTexts), overbudgetMap = overbudgetReasons(planText);
  const unjustifiedOverruns = overruns.filter(o => !overbudgetMap[o.set]).map(o => ({...o, slowest: slowestFor(checkTexts, o.set)}));
  const justifiedOverruns = overruns.filter(o => overbudgetMap[o.set]).map(o => ({...o, reason: overbudgetMap[o.set]}));
  const tighten = !merged && /^Kind:[ \t]*simplify\b/im.test(plan.intent?.strategy ?? '')
    ? (() => { try { return tightenOffers({check: readConfig(repo, defRef).check, current: currentTimes(checkTexts), prior: priorSetTimes(repo, defRef)}); } catch { return []; } })()
    : [];
  const {problems, notes} = acceptanceProblems({name: t.name, branch, def, primary: primaryTop(repo), last, reviewMissing, dirty, openFinding, diverged, ...remote, merged, reviewed, staleProof: acceptance.reasons.includes('stale-proof-veto'), partialCheck, edits, drift, conflict, conflictFiles, mainMoved: ev.mainMoved, preview, missed, unjustifiedOverruns, tighten});
  const raises = !merged ? raisesOf(repo, {name: t.name, tip}) : [];
  notes.push(...raises.map(raiseNote));
  const raisedLines = raises.map(raiseLine);
  const diffFiles = askBase ? (git(repo, ['diff', '--name-only', `${askBase}..${tip}`, '--', '.', `:(exclude)plans/${t.name}`], {soft: true}) ?? '').split('\n').filter(Boolean) : [];
  const shown = completionShown(deliverySpec({plan, rows: confirmRows(plan, t.name), diffFiles, evidence: simpleLedger.filter(e => hv(e, 'kind') === 'evidence'), deliveryCheck: started?.deliverCheck ?? null, followUps: raisedAll, waivers, branch, def}));
  const shape = shapeShown(parseShape(plan.intent?.targetShape), simpleLedger), lastPr = simpleLedger.findLastIndex(e => hv(e, 'kind') === 'plan-review');
  const prUnseen = lastPr >= 0 && !simpleLedger.slice(lastPr + 1).some(e => hv(e, 'kind') === 'approval' && !isIntentYes(e) && isRealOwner(e));
  const lastPlanAp = simpleLedger.findLast(e => hv(e, 'kind') === 'approval' && !isIntentYes(e)), rules = prUnseen || (lastPlanAp && !isRealOwner(lastPlanAp)) ? placementHighlight(plan) : [];
  const ask = [shown, recordedLines(simpleLedger, runOut, tipCode), overbudgetSection(justifiedOverruns), ...deliveryReviewNotes(simpleLedger), prUnseen ? sinceReviewLines(repo, t, {ledger: simpleLedger, text: planText}).join('\n') : '', rules.length ? ['### Rules to notice', '', ...rules.map(r => r.raw)].join('\n') : '', ...notes.map(n => `note: ${n}`), shape].filter(Boolean).join('\n\n');
  return {problems, notes, ask, shape, ev, branch, tip, found, planText, plan, def, defRef, simpleLedger, waivers, raisedAll, offered, policy, merged, noReviewAllowed, run, raisedLines, justifiedOverruns};
}

// The ledger to file. An earlier attempt may have filed it before the default branch moved: when `filed` is this ledger with only
// acceptances after it, those are kept and noted, and this acceptance goes last. Any other difference is left for the store to refuse.
const NOT_MERGED = 'this attempt was not merged; see the acceptance after it';
function afterEarlierAttempts(mine, filed) {
  if (filed === null) return mine;
  const a = parseLedger(mine).entries, b = parseLedger(filed).entries, own = a.slice(0, -1), extra = b.slice(own.length);
  const isCompletion = e => !!e && hv(e, 'kind') === 'completion';
  if (!isCompletion(a.at(-1)) || !extra.length || !extra.every(isCompletion) || own.some((e, i) => e.raw.trimEnd() !== b[i].raw.trimEnd())) return mine;
  const noted = raw => { const i = raw.indexOf('\n\n'), head = i < 0 ? raw : raw.slice(0, i); return setHeaderLine(head, 'note', NOT_MERGED) + raw.slice(head.length); };
  return appendEntry(extra.reduce((text, e) => text.replace(e.raw, () => noted(e.raw)), filed), a.at(-1).raw);
}

export const accepted = (...a) => inCommand(() => acceptedRun(...a));
function acceptedRun(ctx, {t, dir, started, message, owner = ''}) {
  const {repo} = ctx, ready = acceptanceReady(ctx, {t, started, owner, preview: false});
  const {branch, tip, found, planText, plan, def, simpleLedger, waivers, raisedAll, offered, policy, merged, run} = ready;
  const {verdict, digest, snapshot: gateSnap} = ready.ev, {accepted: acceptance} = verdict.milestones;
  if (ready.problems.length) throw refuse('gate-failed', 'stop', `${ready.problems.join('\n')}\nNothing was changed.`, 'Nothing was changed.');
  const keptRaised = owner ? raisedAll.map(f => f.status === 'offered' ? {...f, status: 'open'} : f) : raisedAll;
  let completion = null, measured = null, raised = [];
  if (!merged) {
    if (!owner && ready.justifiedOverruns?.length) {
      throw refuse('gate-failed', 'owner-action', `Accepted needs the owner's yes: justified over-budget test set(s) (${ready.justifiedOverruns.map(o => o.set).join(', ')}) cannot auto-merge. Nothing was changed.`, 'Nothing was changed.');
    }
    if (!owner && (acceptance.mode !== 'auto-merge' || acceptance.status !== 'pass')) {
      const reasons = Object.values(verdict.milestones).filter(m => m.status === 'fail').flatMap(m => m.reasons);
      throw refuse('gate-failed', 'owner-action', `Accepted needs the owner's yes (mode: ${acceptance.mode}): ${reasons.join(', ') || 'owner acceptance required'}. Nothing was changed.`, 'Nothing was changed.');
    }
    completion = completionEntry(ctx, t, {rows: confirmRows(plan, t.name), raised: keptRaised, waivers, planText, checkedAt: started?.check?.at, owner});
    raised = ready.raisedLines;
    measured = acceptanceRecord(ctx, t, {text: readAt(repo, tip, planLedger(t.name)) ?? '', words: owner});
  }
  let archive = false, archived = [], archiveRemote = 'origin', archivePrivate = false;
  const change = ({dir: mdir, base}) => {
    const mainRec = readConfig(repo, base).records;
    let mergedText = null; try { mergedText = readFileSync(join(mdir, CONFIG_FILE), 'utf8'); } catch { /* none */ }
    const mergedRec = parseConfig(mergedText, `${CONFIG_FILE} (merged)`).records;
    archive = mainRec.archivePlans || mergedRec.archivePlans;
    const archiveRec = mergedRec.remote !== undefined ? mergedRec : mainRec;
    archiveRemote = recordsRemoteOf(archiveRec); archivePrivate = archiveRec.remote !== undefined;
    const edits = editsRequirements(repo, base, tip);
    if (edits.length) throw new Error(`the change's branch edits ${edits.join(', ')} directly; requirements change only through the change's Capability blocks.`);
    const drift = driftOf(repo, plan, approvalBase(readAt(repo, tip, planLedger(t.name))), base);
    if (drift.length) throw new Error(`the change is stale: ${drift.join('; ')}; revise its Capability blocks against the requirements as they are now and have the owner approve the Intent again.`);
    const changes = requirementChanges(plan.capabilities, c => { try { return readFileSync(join(mdir, requirementsFile(c)), 'utf8'); } catch { return null; } }, t.name);
    const bad = changes.filter(r => r.problems.length);
    if (bad.length) throw new Error(`the requirement changes cannot be applied: ${bad.map(r => `${r.capability}: ${r.problems.join('; ')}`).join('; ')}`);
    for (const r of changes) if (changeLines(r).length) { const p = join(mdir, requirementsFile(r.capability)); mkdirSync(join(p, '..'), {recursive: true}); writeFileSync(p, r.text); }
    const lines = deliveredText(changes), body = [`- Merged: ${short(repo, tip)} (${branch}) into ${def}`, ...(lines.length ? lines.map(l => `- ${l}`) : ['- Requirements: no change']), ...(measured?.lines ?? []), ...raised].join('\n');
    const approvedText = [`artifact: ${found.path}`, `delivery: ${hashSections(planText).delivery}`].join('\n');
    const fillCompletionRaw = raw => {
      let out = setIntegrated(raw, body);
      out = setHeaderLine(out, 'recorded', new Date().toISOString());
      return section(section(section(out, 'Approved', approvedText), 'Shown to the owner', ready.ask || 'none'), 'Follow-ups raised', followUpsRaisedBody(keptRaised));
    };
    const lpath = join(mdir, planLedger(t.name));
    let ledger = null; try { ledger = readFileSync(lpath, 'utf8'); } catch { /* new */ }
    ledger = ledger ?? `# Plan ledger: ${t.name}\n`;
    if (completion) ledger = appendEntry(ledger, fillCompletionRaw(completion));
    mkdirSync(join(lpath, '..'), {recursive: true}); writeFileSync(lpath, ledger);
    if (archive) { const folder = `plans/${t.name}`; archived = filesUnder(mdir, folder).map(path => ({path, content: readFileSync(join(mdir, path), 'utf8')})); rmSync(join(mdir, folder), {recursive: true, force: true}); }
    return {delivered: {changes}};
  };
  readsChanged();
  const passes = [started?.projectPass, run?.verdicts?.project === 'passed' ? {...run, at: 'the delivery check'} : null, passOfEntries(simpleLedger)].filter(Boolean); let hit = null;
  const m = buildMerge({repo, plan: t.name, message, change, runCheck: true, say: ctx.say, reviewBase: reviewBase(repo, t), covered: expected => (hit = passes.find(p => projectCoverage(p, expected)) ?? null)});
  if (m.ok && m.check === 'passed' && dir && m.inputs) updateStart(dir, cur => ({...cur, projectPass: {code: m.code, onto: m.base, at: 'an earlier check of this route', state: 'passed', verdicts: {project: 'passed'}, inputs: {version: m.inputs.version, project: m.inputs.id}}}));
  if (m.ok && m.check === 'covered') m.check = `passed at ${hit.at} on this code; not run again`;
  if (!m.ok) {
    const detail = Array.isArray(m.detail) ? `the merge conflicts in ${m.detail.join(', ') || '(unknown paths)'}.` : String(m.detail ?? '').replace(/\s+$/, '');
    throw refuse(m.code, ['merge-conflict', 'check-failed', 'change-failed'].includes(m.code) ? 'blocked' : 'stop', detail, ['merge-conflict', 'check-failed', 'change-failed'].includes(m.code) ? BACK : 'Nothing was changed.');
  }
  if (m.already) return finish(ctx, t, {merge: m.merge, already: true});
  if (m.tip && m.tip !== tip) throw refuse('candidate-moved', 'retry-safe', `${branch} moved from ${short(repo, tip)} to ${short(repo, m.tip)} while the merge was built.`, 'Nothing was changed.');
  const autoReport = !owner && acceptance.mode === 'auto-merge' && acceptance.status === 'pass';
  const said = autoReport ? simpleReport(simpleLedger, {ratings: ratingLines(repo, t, tip), check: m.check, offered, yes: 'auto-merge (Accepted)', where: 'under auto-merge'}) : null;
  if (said) { said.shape = ready.shape; said.gate = `Accepted: ${acceptance.mode} (${digest.slice(0, 19)})`; said.diff = gateSnap.changedFiles.length ? diffLines(repo, gateSnap.baseTip, tip, gateSnap.changedFiles) : []; }
  if (policyOf(repo, m.base) !== policy) throw refuse('default-moved', 'retry-safe', `${def} moved and its publication policy with it; take the route again.`, 'Nothing was changed.');
  if (commitOf(repo, `refs/heads/${branch}`) !== tip) throw refuse('candidate-moved', 'retry-safe', `${branch} moved while the merge was built.`, 'Nothing was changed.');
  if (archive && archived.length) {
    // Filing comes before the default branch moves, so what would stop that move is looked at first: a refusal then leaves nothing filed.
    readsChanged();
    const at = commitOf(repo, `refs/heads/${def}`), top = worktreeOf(repo, def);
    if (at !== m.base) throw refuse('default-moved', 'retry-safe', `${def} is at ${at}, not ${m.base}.`, 'Nothing was changed.');
    if (top && git(top, ['status', '--porcelain', '--untracked-files=no']).trim()) throw refuse('primary-dirty', 'owner-action', `the default branch's checkout ${top} has uncommitted changes.`, 'Nothing was changed.');
    archived = archived.map(f => f.path === planLedger(t.name) ? {...f, content: afterEarlierAttempts(f.content, readRecord(repo, f.path, {remote: archiveRemote}))} : f);
  }
  if (archive && archived.length) try { commitRecords({repo, files: archived, message: `archive: plan ${t.name}`, remote: archiveRemote, markPrivate: archivePrivate}); } catch (e) { throw refuse('archive-failed', 'stop', `the plan's files could not be committed to ${RECORDS_BRANCH}: ${firstLine(e)}`, 'Nothing was changed.'); }
  const a = advance({repo, base: m.base, merge: m.merge});
  if (!a.ok) throw refuse(a.code, a.code === 'default-moved' ? 'retry-safe' : a.code === 'primary-dirty' ? 'owner-action' : 'stop', a.code === 'primary-dirty' ? `the default branch's checkout ${primaryTop(repo)} has uncommitted changes: ${a.detail}.` : a.detail, 'Nothing was changed.');
  const warnings = [];
  if (owner && offered.length) try { setFollowUp(ctx, {ids: offered.map(f => f.id), status: 'open', owner}); } catch (e) { warnings.push(`warning: could not keep offered follow-up(s) ${offered.map(f => f.id).join(', ')}: ${firstLine(e)}`); }
  const takenIds = takenFollowUps(repo, plan);
  if (takenIds.length) try { setFollowUp(ctx, {ids: takenIds, status: 'done', owner: owner || `accepted in ${t.name}`}); } catch (e) { warnings.push(`warning: could not mark taken follow-up(s) ${takenIds.join(', ')} done: ${firstLine(e)}`); }
  readsChanged();
  return finish(ctx, t, {merge: m.merge, how: a.how, check: m.check, delivered: m.delivered, policy, said, cost: measured?.cost, warnings});
}

const takenFollowUps = (repo, plan) => [...new Set([...String(plan.intent?.followUps ?? '').matchAll(/\b([a-z0-9][a-z0-9-]*-\d{8}(?:-\d+)?)\b/g)].map(x => x[1]))].filter(id => followUpsOf(repo).some(f => f.id === id && ['open', 'offered'].includes(f.status)));

const mergeDescOf = (primary, sha, branch, hasCommit) => {
  const subject = git(primary, ['log', '-1', '--format=%s', sha], {soft: true})?.trim() || '';
  const where = hasCommit ? (subject ? ` (${subject})` : '') : ` (${branch})${subject ? ` ${subject}` : ''}`;
  return `${short(primary, sha)}${where}`;
};
function overrideMergeOf(primary, def, defTip, name, commit) {
  const branch = `${CHANGE_PREFIX}${name}`, hasCommit = commit !== undefined;
  const mergeSha = commitOf(primary, hasCommit ? commit : `refs/heads/${branch}`);
  if (!mergeSha) throw refuse(hasCommit ? 'bad-commit' : 'not-merged', 'stop', hasCommit ? `commit "${commit}" was not found in this repository.` : `branch ${branch} does not exist; pass --commit <sha> to name the merged commit on ${def}.`, 'Nothing was changed.');
  if (!defTip || !isAncestor(primary, mergeSha, defTip)) throw refuse('not-merged', 'stop', hasCommit ? `commit ${short(primary, mergeSha)} is not an ancestor of ${def}.` : `${branch} (${short(primary, mergeSha)}) is not an ancestor of ${def}; merge it first or pass --commit <sha>.`, 'Nothing was changed.');
  return {mergeSha, mergeDesc: mergeDescOf(primary, mergeSha, branch, hasCommit)};
}

function overrideEntry({kitRoot, env}, {name, def, defRef, primary, item, mergeDesc, deltas, words}) {
  const nowIso = new Date().toISOString(), rows = confirmRows(item.plan, name);
  let raw = newEntry(kitRoot, 'plan-ledger', 'completion', {action: 'completion', route: 'accepted', date: today(), session: sessionOf(env), base: shortRef(primary, defRef), plan: name, authority: words, checked: nowIso, recorded: nowIso, summary: `accepted under owner override (no delivery check was made): ${name}`, outcome: 'accepted'});
  raw = section(raw, 'Approved', `intent: ${hashSections(item.text).intent}\noverride: no delivery check was made`);
  raw = section(raw, 'Shown to the owner', `owner override close: ${mergeDesc} into ${def}. No delivery check was made.`);
  raw = section(raw, 'Scenarios', rows.length ? rows.map(r => `- ${r.key}: accepted under owner override; no delivery check was made`).join('\n') : 'none: the change changes no requirement.');
  raw = section(raw, 'Waived', 'none'); raw = section(raw, 'Follow-ups raised', 'none'); raw = section(raw, 'Not accepted', 'none');
  const reqLine = deltas.length ? `- Requirements: not applied (${deltas.map(c => c.name).join(', ')})` : '- Requirements: no change';
  raw = withoutInstructions(section(raw, 'Integrated', `- Merged: ${mergeDesc} into ${def} (owner override; no delivery check was made)\n${reqLine}`));
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the completion entry: ${bad[0]}.`, 'Nothing was changed.');
  return raw;
}

function wantedItemOrThrow(q, name) {
  if (q.wanted[name]) return q.wanted[name];
  const why = q.delivered.includes(name) ? `${name} is already delivered` : q.all[name] ? `${name} has status "${q.all[name].status || 'unknown'}", not wanted` : `${name} is not a queued item on ${RECORDS_BRANCH}`;
  throw refuse('not-wanted', 'stop', `${why}.`, 'Nothing was changed.');
}

function markTakenFollowUps(ctx, repo, plan, owner) {
  const ids = takenFollowUps(repo, plan);
  if (!ids.length) return [];
  try { setFollowUp({...ctx, repo}, {ids, status: 'done', owner}); return []; }
  catch (e) { return [`warning: could not mark taken follow-up(s) ${ids.join(', ')} done: ${firstLine(e)}`]; }
}
const defaultRefOf = primary => { const def = defaultName(primary); return {def, defRef: commitOf(primary, `refs/heads/${def}`) ? `refs/heads/${def}` : defaultOrHead(primary)}; };

function overrideItemOf(primary, mergeSha, defRef, name, queued) {
  const text = changeAt(primary, mergeSha, name)?.text ?? changeAt(primary, defRef, name)?.text ?? queued.text;
  return {text, plan: parsePlan(text)};
}

// Closes a queued item that was merged outside govkit under an explicit owner override.
// Records an accepted completion entry on `records` (stating no delivery check was made), marks taken follow-ups done,
// and cleans up the worktree/branch via `removeChange`.
export const closeOverride = (...a) => inCommand(() => closeOverrideRun(...a));
function closeOverrideRun(ctx, {name, owner = '', commit, check = false}) {
  const words = stripOwnerAnnotation(owner).replace(/</g, '‹').replace(/>/g, '›');
  if (!words) throw refuse('needs-owner', 'owner-action', `closing "${name}" needs the owner's words: govkit items close ${name} --owner "<their words>".`, 'Nothing was changed.');
  const primary = primaryTop(ctx.repo), {def, defRef} = defaultRefOf(primary), queued = wantedItemOrThrow(queuedItems(primary, defRef), name);
  const {mergeSha, mergeDesc} = overrideMergeOf(primary, def, commitOf(primary, defRef), name, commit);
  const item = overrideItemOf(primary, mergeSha, defRef, name, queued);
  const deltas = (item.plan.capabilities ?? []).filter(c => c.ops.length);
  const warnings = deltas.length ? [`warning: ${name} has unapplied Capability deltas (${deltas.map(c => c.name).join(', ')}); they were not applied to capabilities/.`] : [];
  if (check) return {output: [`Would close ${name} as accepted under owner override.`, `commit: ${mergeDesc} (ancestor of ${def})`, 'No delivery check was made.', ...warnings, 'Nothing was written.'].join('\n') + '\n', check: true};
  const lpath = planLedger(name), oldLedger = readRecord(primary, lpath), raw = overrideEntry(ctx, {name, def, defRef, primary, item, mergeDesc, deltas, words});
  commitRecords({repo: primary, files: [{path: lpath, content: appendEntry(oldLedger ?? `# Plan ledger: ${name}\n`, raw)}], message: `close: ${name} (owner override)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan ${name}\n`, expect: {[lpath]: oldLedger}});
  warnings.push(...markTakenFollowUps(ctx, primary, item.plan, words));
  const t = {name, label: `plan ${name}`}, {removed, kept, emptied} = removeChange({...ctx, repo: primary}, t);
  readsChanged();
  const L = [`closed: ${name} as accepted under owner override (no delivery check was made)`, `commit: ${mergeDesc} (ancestor of ${def})`, `recorded: ${lpath} on ${RECORDS_BRANCH}`, `removed: ${removed.length ? removed.join(', ') : 'nothing'}`, ...kept.map(k => `kept: ${k}`), ...warnings, '', ...endLines(t, primary, emptied)];
  return {output: L.join('\n') + '\n', closed: name, commit: mergeSha, removed, kept, warnings};
}

function removeChange(ctx, t) {
  const {repo} = ctx, primary = primaryTop(repo), branch = `${CHANGE_PREFIX}${t.name}`, removed = [], kept = [];
  let emptied = null;
  const wt = worktreeOf(repo, branch), wtPath = wt ?? join(primary, worktreeDir(t.name));
  try {
    if (wt && within(process.cwd(), wt)) process.chdir(primary);
    try { const e = endHands(ctx, {name: t.name}); removed.push(...e.ended); kept.push(...e.failed); } catch (e) { kept.push(`the workers of ${t.name} (${firstLine(e)})`); }
    const cl = cleanup({repo: primary, plan: t.name}); removed.push(...cl.removed); kept.push(...cl.kept.map(k => `${k.what} (${k.why})`));
    try { const fg = forget(primary, {name: t.name}); if (fg.removed) removed.push(`the verification run of ${t.name}`); else if (fg.why) kept.push(`the verification run of ${t.name} (${fg.why})`); } catch (e) { kept.push(`the verification run of ${t.name} (${firstLine(e)})`); }
    if (ctx.launcher) { const w = archiveNotes(archiveWorkspaces(ctx.launcher, {repo: primary, paths: [primary, wtPath], title: t.name, leave: [wtPath]}), t.name); removed.push(...w.removed); kept.push(...w.kept); }
    const drafts = join(wtPath, '.govkit', 'drafts', `plan-${t.name}`);
    if (existsSync(drafts)) { rmSync(drafts, {recursive: true, force: true}); removed.push(drafts); }
    if (cl.removed.includes(wtPath) && !existsSync(wtPath)) { mkdirSync(wtPath, {recursive: true}); emptied = wtPath; }
    // Folders kept empty for earlier planners go after a week, unless drafts show a change still waiting for approval; rmdirSync leaves any folder that is not empty, so live worktrees stay.
    for (const d of (() => { try { return readdirSync(dirname(wtPath)).map(n => join(dirname(wtPath), n)); } catch { return []; } })()) try { if (d !== wtPath && !existsSync(join(primary, '.govkit', 'drafts', `plan-${basename(d)}`)) && statSync(d).mtimeMs < Date.now() - 7 * 86_400_000) rmdirSync(d); } catch { /* not empty, or gone */ }
  } catch (e) { kept.push(`${branch} (${firstLine(e)})`); }
  return {removed, kept, primary, emptied};
}

function isPlannerOf(repo, t, id) {
  const wt = worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`) ?? join(primaryTop(repo), worktreeDir(t.name));
  if (within(process.cwd(), wt)) return true;
  for (const dir of [wt, primaryTop(repo)]) {
    let names = []; try { names = readdirSync(join(dir, '.govkit', 'hand')); } catch { continue; }
    for (const n of names) { try { const h = JSON.parse(readFileSync(join(dir, '.govkit', 'hand', n, 'hand.json'), 'utf8')); if (h?.unit === 'planning' && h.plan === t.name && h.ref === id) return true; } catch { /* skip */ } }
  }
  return false;
}

function finish(ctx, t, info) {
  const {repo} = ctx, primary = primaryTop(repo), def = defaultName(repo), defTip = commitOf(repo, `refs/heads/${def}`) ?? defaultOrHead(repo), branch = `${CHANGE_PREFIX}${t.name}`;
  const L = [info.already ? `merged: ${short(repo, info.merge)} into ${def} (by an earlier call)` : `merged: ${short(repo, info.merge)} into ${def} (${info.how})`];
  let changed = false;
  if (!info.already) L.push(`project check: ${info.check}`, ...deliveredLines(info.delivered));
  try {
    const cfg = readConfig(repo, defTip), policy = info.policy ?? policyOf(repo, `${info.merge}^1`);
    const recRemote = recordsRemoteOf(cfg.records), recTip = commitOf(repo, `refs/heads/${RECORDS_BRANCH}`);
    const recPrivate = cfg.records.remote !== undefined || (recTip !== null && readAt(repo, recTip, RECORDS_PRIVATE) !== null);
    const hasOrigin = git(repo, ['remote', 'get-url', 'origin'], {soft: true}) !== null;
    const pub = publish({repo, policy, branches: [def], deleteRemote: [branch]});
    if (pub.deleted.length) changed = true;
    L.push(...pushLines(pub, {def, change: branch, hasRemote: pub.skipped === MANUAL && hasOrigin, recordsRemote: recRemote, recordsPrivate: recPrivate}));
    if (recTip) {
      if (recRemote === null) L.push(...pushLines({pushed: [], failed: [], deleted: [], skipped: `${RECORDS_BRANCH} stay on this machine (records.remote is none)`}, {recordsOnly: true, recordsRemote: null, recordsPrivate: true}));
      else if (recRemote === 'origin' && recPrivate) L.push(...pushLines({pushed: [], failed: [], deleted: [], skipped: `${RECORDS_BRANCH} stay on this machine (${RECORDS_PRIVATE} is on the branch; never pushed to origin)`}, {recordsOnly: true, recordsRemote: 'origin', recordsPrivate: true}));
      else {
        const pubRec = publish({repo, policy, branches: [RECORDS_BRANCH], remote: recRemote});
        L.push(...pushLines(pubRec, {recordsOnly: true, recordsRemote: recRemote, recordsPrivate: recPrivate, hasRemote: pubRec.skipped === MANUAL && (recRemote !== 'origin' || hasOrigin)}));
      }
    }
  } catch (e) { L.push(`not pushed: ${firstLine(e)}`); }
  const costed = info.cost ?? (() => { try { return planCostLine({...ctx, repo: primary}, t); } catch (e) { return `cost so far: unknown (${firstLine(e)})`; } })();
  const own = (() => { try { const id = ownSession(ctx.launcher, ctx.env)?.id ?? null; return id && isPlannerOf(repo, t, id) ? id : null; } catch { return null; } })();
  const {removed, kept, emptied} = removeChange(ctx, t);
  if (removed.length) changed = true;
  L.push(`removed: ${removed.length ? removed.join(', ') : 'nothing'}`, ...kept.map(k => `kept: ${k}`), ...(info.warnings ?? []));
  if (own) { try { const r = renameSession(ctx.launcher, own, `done · ${t.name}`); if (!r.ok) L.push(`session: not renamed (${r.why ?? 'failed'})`); else if (!r.same) L.push(`session: renamed to done · ${t.name}`); } catch (e) { L.push(`session: not renamed (${firstLine(e)})`); } }
  if (info.already && !changed) L.push('Nothing was changed: the completion was already finished.');
  if (info.said) { L.push(...simpleReportLines(info.said, info.delivered, costed)); if (info.said.gate) L.push('', info.said.gate); if (info.said.diff?.length) L.push('', 'The change:', ...info.said.diff); }
  L.push('', '## Now ready', '');
  try { const ready = itemLines(queuedItems(primary, defTip), {ready: true}); L.push(...(ready.length ? ready : ['none'])); } catch (e) { L.push(`unknown (${firstLine(e)})`); }
  L.push('', costed, `next: integrated for ${t.label}`);
  let intake = null;
  if (own && emptied && ctx.cwd === emptied) { try { intake = checkIntakeCaller({...ctx, repo: primary, intake: null}); } catch { /* none */ } }
  L.push('', ...endLines(t, primary, emptied, intake));
  return {output: L.join('\n') + '\n', to: 'integrated', merge: info.merge};
}

const diffLines = (repo, a, b, files, max = 120) => {
  const L = (git(repo, ['diff', '--no-color', a, b, '--', ...files], {soft: true}) ?? '').replace(/\n+$/, '').split('\n');
  return (L.length > max ? [...L.slice(0, max), `… (${L.length - max} more lines: git show ${short(repo, b)})`] : L).map(l => `    ${l}`);
};
