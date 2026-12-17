// Pure completion decisions and text composition from complete.mjs. No I/O imports.
import {join, sep} from 'node:path';
import {CHANGE_PREFIX, RECORDS_BRANCH} from './paths.mjs';
import {parseLedger} from './records-core.mjs';
import {criteriaOf, scenariosOf, shownFor, applyRequirements, FACTORS, RATINGS} from './plan.mjs';
import {hv} from './target-core.mjs';
import {refuse} from './refusal.mjs';
import {ITEM_YES} from './action-core.mjs';
import {passOfEntries, recordedCheck, projectCoverage} from './deliver-core.mjs';
import {costOf, costLine} from './usage-core.mjs';
import {findingsOf as coreFindingsOf} from './finding-core.mjs';
import {sumTests, totalsLine, pickBaseline, costAgainst, costLines, recommendMove, moveLine, permissionOf} from './test-times.mjs';

export const collapseWords = w => String(w ?? '').replace(/\s+/g, ' ').trim();
export const stripOwnerAnnotation = w => collapseWords(w).replace(/\s*\[to:[^\]]*\]/gi, '').trim();
export const firstLine = e => String(e?.message ?? e).split('\n')[0];
export const within = (path, dir) => !!path && !!dir && (path === dir || path.startsWith(dir.endsWith(sep) ? dir : dir + sep));

// ---- cost
export const planCostLineFrom = (usages, prices) => costLine(costOf(usages, prices), prices);
export const costBlockText = line => ['## Cost', '', line, ''].join('\n');
// Pure test-cost composition: the change's recorded check time against its level's figure, the tests and how many it added or removed, a move up when three runs
// in a row ran over, the test files it touched before and now with the net seconds, and the accepted findings the owner's yes allows.
export function testsLinesFrom({mine, level, figure, history = [], kinds = {added: [], changed: [], removed: []}, ledgerText = '', name, today}) {
  const base = pickBaseline(history), L = [];
  const tests = sumTests(mine.files), delta = base ? tests - sumTests(base.times.files) : null;
  L.push(`Check time: ${mine.total ?? 'not timed'} s in the run${figure === null ? '' : `, against ${figure} s at ${level}`}`);
  L.push(`Tests: ${totalsLine({tests, delta})}${base ? ` (against ${base.name})` : ''}`);
  const earlier = history.map(h => h.times.total).filter(x => typeof x === 'number');
  if (figure !== null && recommendMove({level, total: mine.total, earlier, figure})) L.push(`Recommendation: ${moveLine({level, total: mine.total, earlier, figure})}`);
  L.push(...(base ? costLines(costAgainst({before: base.times.files, now: mine.files, ...kinds})) : ['Test files this change touched, before and now: no baseline (no earlier change recorded its times)']));
  // An allowance is shown only while it still covers a measurement in front of the owner: an older free-text acceptance, an
  // expired one or one scoped to another change is history, and is not repeated as a question or waived in the report.
  const accepted = coreFindingsOf(parseLedger, ledgerText ?? '').filter(f => f.status === 'accepted' && Object.entries(mine.files).some(([file, v]) => permissionOf(f.text, {file, seconds: v.seconds, name, today})));
  if (accepted.length) L.push(`Test files over the limit that your yes allows: ${[...new Set(accepted.map(f => /the test file `([^`]+)`/.exec(f.text)?.[1]).filter(Boolean))].join(', ')}`);
  return L;
}

// ---- the requirement changes of a plan's items (docs/completion.md)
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

export const changeLines = r => [...r.added.map(a => `added R${a.n} · ${a.name}`), ...r.changed.map(c => `changed R${c.n} · ${c.name}`), ...r.removed.map(x => `removed R${x.n} · ${x.name}`)];
export const deliveredText = changes => changes.flatMap(r => changeLines(r).map(l => `${r.capability}: ${l}`));
// The output lines of a merge's requirement changes and items.
export const deliveredLines = d => [...(deliveredText(d?.changes ?? []).map(l => `requirement: ${l}`)), ...(d?.changes?.some(r => changeLines(r).length) ? [] : ['requirements: no change']), `items delivered: ${(d?.items ?? []).join(', ') || 'none'}`];

const criteriaFor = (items, ids, baseline) => {
  const parsed = Object.fromEntries(Object.entries(items).map(([id, it]) => [id, it.parsed]));
  return baseline === undefined ? scenariosOf(parsed, ids) : criteriaOf(parsed, ids, baseline);
};

// ---- who confirms each scenario (the plan's Confirmed by column)
// [{key, also, by, text}] for each scenario of the plan's items: `key` is "<item> · <requirement> · <scenario name>" (`also`: with the number, as start completion prints it), `by` the row's Confirmed by ('' for a plan from before the column).
export const confirmRows = (items, plan, baseline) => criteriaFor(items, plan.items, baseline).map(s => {
  const row = shownFor(plan.shown.rows, s);
  return {
    key: `${s.item} · ${s.requirement} · ${s.name}`,
    also: `${s.item} · ${s.requirement} · ${s.scenario} (${s.name})`,
    by: row?.confirmedBy ?? '',
    text: row?.text ?? 'no row in the plan',
    ...(s.status ? {status: s.status} : {}),
    ...(s.was?.text ? {was: s.was.text} : {}),
    ...(s.text ? {scenarioText: s.text} : {}),
  };
});
const confirmRowText = r => {
  const base = r.text === 'no row in the plan' && r.scenarioText ? `${r.text} (${r.scenarioText})` : r.text;
  if (r.status === 'changed' && r.was) return `${base} (was: ${r.was})`;
  if (r.status === 'removed' && r.scenarioText && r.text !== 'no row in the plan') return `${base} [removed: ${r.scenarioText}]`;
  return base;
};
// The check's lines: the rows by who confirms them, and how the completion entry's Scenarios should read.
export const confirmLines = rows => {
  const by = who => rows.filter(r => r.by === who), list = rs => rs.map(r => `- ${r.key}: ${confirmRowText(r)}`), L = [];
  if (by('owner').length) L.push('Rows the owner confirms (the Scenarios line holds "observed: <what the owner said they saw, in their words>" or "observed: not observed: <their words accepting without looking>"):', ...list(by('owner')));
  if (by('proof').length) L.push('Rows a test or check confirms (the Scenarios line says "accepted on the proof: <which>"):', ...list(by('proof')));
  if (rows.some(r => !['owner', 'proof'].includes(r.by))) L.push('Rows the plan does not mark:', ...list(rows.filter(r => !['owner', 'proof'].includes(r.by))));
  return L.length ? L : ['no scenarios'];
};

// ---- the ratings and any raise since the approval (the plan's rating lines as they are at `ref`, against the plan as it was written)
export const LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'};
export function ratingLinesFrom(now, then) {
  if (!now?.present) return [];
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
export const yesOf = ledger => { const e = yesEntry(ledger); return e ? hv(e, 'authority') : ''; };
export const yesWhere = ledger => { const e = yesEntry(ledger); return e && hv(e, 'approved') === ITEM_YES ? 'to what is wanted' : 'given at the plan'; };
export const section = (raw, head, body) => raw.replace(new RegExp(`(^## ${head}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm'), (all, h) => `${h}${String(body ?? '').replace(/\n+$/, '')}\n`);
export function setHeaderLine(raw, key, value) {
  const re = new RegExp(`^(${key}:)[ \\t]*.*$`, 'm');
  if (re.test(raw)) return raw.replace(re, `$1 ${value}`);
  const i = raw.indexOf('\n\n');
  return i < 0 ? `${raw}\n${key}: ${value}` : `${raw.slice(0, i)}\n${key}: ${value}${raw.slice(i)}`;
}
export const followUpsRaisedBody = (raised = []) => raised.length
  ? raised.map(f => `- ${f.id} · ${f.status} · for ${f.for} · ${f.summary}`).join('\n')
  : 'none';
export function deliverySpec({plan, rows = [], diffFiles = [], evidence = [], deliveryCheck = null, followUps = [], branch = '', def = '', sizes = null} = {}) {
  const d = plan?.delivery ?? null;
  const ownerRows = rows.filter(r => !r.by || r.by === 'owner');
  const proofRows = rows.filter(r => r.by === 'proof');
  const diffSummary = String(d?.diffSummary || (diffFiles.length ? diffFiles.map(f => `- \`${f}\``).join('\n') : '- none')).trim();
  const provedLines = [
    ...evidence.map(e => `- task ${hv(e, 'task')}: ${hv(e, 'outcome') || 'done'}${hv(e, 'summary') ? ` — ${hv(e, 'summary')}` : ''}`),
    ...(deliveryCheck?.state ? [`- delivery check: ${deliveryCheck.state}`] : []),
    ...proofRows.map(r => `- proof-confirmed: ${r.key} — ${confirmRowText(r)}`),
  ];
  const proved = String(d?.proved || (provedLines.length ? provedLines.join('\n') : '- none')).trim();
  const humanAcceptance = d?.humanAcceptance
    ? String(d.humanAcceptance).trim()
    : ownerRows.map(r => ({confirmedBy: 'owner', text: `${r.key}: ${confirmRowText(r)}`}));
  const followUpsRaised = followUps.map(f => ({id: f.id, status: f.status, for: f.for, summary: f.summary, unrelated: Boolean(f.unrelated)}));
  const whatAcceptanceDoes = String(d?.whatAcceptanceDoes || `- Merge ${branch} into ${def}, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.`).trim();
  return {diffSummary, proved, humanAcceptance, followUpsRaised, whatAcceptanceDoes, ...(sizes ? {sizes} : {})};
}
export function formatDeliveryMarkdown(spec = {}) {
  const human = Array.isArray(spec.humanAcceptance)
    ? (spec.humanAcceptance.length ? spec.humanAcceptance.map((r, i) => `${i + 1}. ${typeof r === 'string' ? r : r.text}`) : ['1. none'])
    : [String(spec.humanAcceptance || '1. none').trim()];
  const raised = Array.isArray(spec.followUpsRaised)
    ? (spec.followUpsRaised.length ? spec.followUpsRaised.map(f => `- ${f.id} (${f.status}): ${f.summary}`) : ['- none'])
    : [String(spec.followUpsRaised || '- none').trim()];
  return [
    '# Delivery', '',
    '## Diff summary', String(spec.diffSummary || '- none').trim(), '',
    '## What the agent proved', String(spec.proved || '- none').trim(), '',
    '## Human acceptance', ...human, '',
    '## Follow-ups raised', ...raised, '',
    '## What acceptance does', String(spec.whatAcceptanceDoes || '- none').trim(),
  ].join('\n') + '\n';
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

// ---- completion-block composition from plain plan, item and entry facts
export const completionScenarios = (plan, items, baseline) => {
  const L = ['## Scenarios', ''];
  const scen = criteriaFor(items, plan.items, baseline);
  for (const c of scen) {
    const label = c.status === 'removed' ? ` (${c.name}) [removed]` : ` (${c.name})`;
    const text = c.status === 'changed' && c.was?.text ? `${c.text} (was: ${c.was.text})` : c.text;
    L.push(`- ${c.item} · ${c.requirement} · ${c.scenario}${label}: ${text}`, `  - What the owner will see: ${shownFor(plan.shown.rows, c)?.text ?? 'no row in the plan'}`, `  - Confirmed by: ${shownFor(plan.shown.rows, c)?.confirmedBy || 'not marked'}`);
  }
  if (!scen.length) L.push('none');
  return L;
};
export const completionReviewLines = entries => {
  const L = ['## Reviews', ''];
  for (const kind of ['plan-review', 'delivery-review']) {
    const e = entries.filter(x => hv(x, 'kind') === kind).at(-1);
    L.push(e ? `- ${kind}: route ${hv(e, 'route')} · reviewer ${hv(e, 'reviewer') || '—'} · ${hv(e, 'summary')}` : `- ${kind}: none`);
  }
  return L;
};
export const testsBlockLines = l => l.length ? ['## What the tests cost', '', ...l.map(x => `- ${x}`), ''] : [];

// ---- the completion entry: its Integrated section is the command's
const INTEGRATED = '## Integrated';
export function setIntegrated(raw, body) {
  const lines = raw.replace(/\n+$/, '').split('\n'), i = lines.indexOf(INTEGRATED);
  if (i < 0) return raw;
  const j = lines.findIndex((l, k) => k > i && /^## /.test(l));
  return [...lines.slice(0, i + 1), body.replace(/\n+$/, ''), ...(j < 0 ? [] : ['', ...lines.slice(j)])].join('\n') + '\n';
}
export function completionEntry(raw, name) {
  const e = parseLedger(raw).entries[0], outcome = hv(e, 'outcome');
  if (outcome && ['accepted', 'not accepted'].includes(outcome) && outcome !== name && ['accepted', 'not accepted'].includes(name))
    throw refuse('draft-invalid', 'retry-safe', `plan-ledger.completion.md: its outcome is "${outcome}" but this call takes "${name}".`);
  const auth = hv(e, 'authority'), cleanAuth = stripOwnerAnnotation(auth);
  if (auth && cleanAuth !== auth) raw = setHeaderLine(raw, 'authority', cleanAuth);
  const isEmptyOrNote = head => {
    const m = new RegExp(`^## ${head}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(raw);
    if (!m) return false;
    return !m[1].split('\n').some(l => l.trim() && !/^>/.test(l.trim()));
  };
  const placeholder = name === 'accepted' ? 'Written by the command when the merge is built.' : 'none: not accepted.';
  if (isEmptyOrNote('Approved')) raw = section(raw, 'Approved', placeholder);
  if (isEmptyOrNote('Shown to the owner')) raw = section(raw, 'Shown to the owner', placeholder);
  if (isEmptyOrNote('Follow-ups raised')) raw = section(raw, 'Follow-ups raised', name === 'accepted' ? placeholder : 'none');
  return setIntegrated(raw, name === 'accepted' ? 'Written by the command when the merge is built.' : 'none: not integrated.');
}

export const reportHeading = () => ['## Report', '', 'Show the owner this report.'];
// The last lines of a route that ends a change: what stays, and where later commands run.
export function endLines(t, primary, emptied, intake = null) {
  const lines = emptied ? [`kept: the folder ${emptied}, empty, and the workspace ${t.name}: the planner stays there for the owner to read, talk to and close; close nothing yourself`] : [];
  if (emptied && intake?.allowed && intake.mode === 'retired' && intake.retiredChange === t.name) {
    lines.push(`To take another request from this folder, use \`${join(primary, 'bin/govkit')}\` with \`start planning <new-name> --request "<what the owner asks>"\`.`,
      `For general use, run govkit from the main folder: ${primary}.`);
  } else lines.push(`Run later commands from the main folder: ${primary}.`);
  return lines;
}

export function pushLines(pub, {def, change, hasRemote = false} = {}) {
  const out = [];
  if (pub.skipped) {
    out.push(`not pushed: ${pub.skipped}`);
    if (/manual/.test(pub.skipped) && hasRemote && def)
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

export function simpleReportLines(s, delivered, costed) {
  return ['', ...reportHeading(), '', `Merged on the owner's yes ${s.where ?? 'given at the plan'} (${s.yes}); nobody was asked again.`, '', 'What was done:', ...s.done, '', 'Actions that needed a yes, taken:', ...s.actions, '', 'What the check found:', ...s.found, '',
    `The ratings${s.where === 'to what is wanted' ? ', as its planner set them firm,' : ''} and any raise since the approval:`, ...s.ratings, '', 'The requirement text applied:', ...(appliedText(delivered?.changes ?? []).length ? appliedText(delivered.changes) : ['- none: the item changes no requirement']), '',
    ...(s.limits?.length ? ['Kit text limits changed:', ...s.limits, ''] : []),
    ...(s.tests?.length ? ['What the tests cost:', ...s.tests.map(x => `- ${x}`), ''] : []),
    'Cost:', `- ${costed}`, '', 'Follow-ups the work offered:', ...s.offered];
}
export function inPlaceReportLines(p, check, costed) {
  return ['', ...reportHeading(), '', `Done in place by this session on the owner's yes to what is wanted (${p.yes}); no planner and no reviewer was started.`, '', `Files changed: ${p.files.join(', ')}`, '',
    'What the checks showed:', `- the recorded look: ${p.look}`, `- the kit's check of the files against the list: passed (${p.files.length} of at most 2, each in the list, no requirement)`, `- project check: ${check}`, '',
    'The change:', ...p.diff, '', 'Cost:', `- ${costed}`];
}
