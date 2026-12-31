// Pure completion decisions and text composition from complete.mjs. No I/O imports.
import {join} from 'node:path';
import {RECORDS_BRANCH} from './paths.mjs';
import {scenariosOf, applyRequirements, FACTORS, RATINGS} from './plan.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {hv} from './target-core.mjs';
import {standingReviews} from './deliver-core.mjs';
import {findingsOf, joinFindings, ownerAccepted} from './finding-core.mjs';
import {parseLedger, serializeLedger} from './records-core.mjs';
import {LABEL} from './level-core.mjs';
export {LABEL};

export const stripOwnerAnnotation = w => String(w ?? '').replace(/\s+/g, ' ').trim().replace(/\s*\[to:[^\]]*\]/gi, '').trim();

// ---- the requirement changes of a change (records R1)
// For each `### Capability:` block of the change's Capability deltas, in order: its ops applied to the requirements file as
// `textOf(c)` gives it. A block that changes no requirement is left out. [{capability, text, added, changed, removed, problems}]
export const requirementChanges = (caps, textOf, plan) => (caps ?? []).filter(c => c.ops.length)
  .map(c => ({capability: c.name, ...applyRequirements(textOf(c.name), c.ops, {capability: c.name, plan})}));
export const changeLines = r => [...r.added.map(a => `added R${a.n} · ${a.name}`), ...r.changed.map(c => `changed R${c.n} · ${c.name}`), ...r.removed.map(x => `removed R${x.n} · ${x.name}`)];
export const deliveredText = changes => changes.flatMap(r => changeLines(r).map(l => `${r.capability}: ${l}`));
// The output lines of a merge's requirement changes.
export const deliveredLines = d => [...(deliveredText(d?.changes ?? []).map(l => `requirement: ${l}`)), ...(d?.changes?.some(r => changeLines(r).length) ? [] : ['requirements: no change'])];

// ---- who confirms each scenario: [owner] items in Tests, and scenarios of the change's capability deltas
export const ownerItems = plan => plannedProofs(plan?.tests?.text).items.filter(x => x.kind === 'owner');
export const confirmRows = (plan, name) => scenariosOf(plan.capabilities, name).map(s => ({
  key: `${s.item} · ${s.requirement} · ${s.name}`,
  also: `${s.item} · ${s.requirement} · ${s.scenario} (${s.name})`,
  requirement: s.requirement, name: s.name, by: '', text: s.text || '',
}));
// ---- waivers recorded in the ledger: owner-answer entries whose route is `waived`
export const waiversOf = (ledger = []) => ledger.filter(e => hv(e, 'kind') === 'owner-answer' && hv(e, 'route') === 'waived')
  .flatMap(e => [...(e.body ?? e.raw ?? '').matchAll(/^- waived:\s*(\S.*?)\s*$/gm)].map(m => ({name: m[1], owner: hv(e, 'authority')})));
export const waivedMatch = (r, waivers) => waivers.find(w => w.name === r.name || w.name === r.requirement || w.name === r.key) ?? null;
export const validWaiverNames = (plan, name, existingReqs = []) => [...new Set([
  ...(plan?.capabilities ?? []).flatMap(c => c.ops.map(o => o.name)),
  ...scenariosOf(plan?.capabilities, name).map(s => s.name),
  ...existingReqs,
].filter(Boolean))];
// ---- one shared acceptance decision for `--check` and real acceptance
export function acceptanceProblems(f = {}) {
  const problems = [], notes = [];
  if (f.reviewMissing) problems.push(`completion follows delivery-review: passed, and the last route on ${f.branch} is ${f.last ? `${f.last.action}: ${f.last.route}` : 'none'}`);
  if (f.dirty?.length) problems.push(`the worktree has uncommitted changes: ${f.dirty.slice(0, 5).join(', ')}${f.dirty.length > 5 ? ', …' : ''}`);
  if (f.openFinding) problems.push(`open finding: ${f.openFinding.text}`);
  if (f.diverged) problems.push(f.diverged);
  if (f.remoteError) { if (f.preview) notes.push(`offline: origin could not be reached (${f.remoteError}); acceptance will fetch and refuse if offline`); else problems.push(`the policy publishes at completion and origin cannot be reached`); }
  if (f.defaultBehind && !f.diverged) problems.push(`origin/${f.def} has commits the local ${f.def} does not; bring local ${f.def} up to date (git pull --ff-only in ${f.primary})`);
  if (!f.merged) {
    if (!f.reviewed) problems.push(`no review of this plan has passed on its branch; review the plan again: govkit advance ${f.name}`);
    if (f.staleProof) problems.push(`stale proof: run the delivery check again: govkit deliver-check ${f.name}`);
    if (f.partialCheck) problems.push(`a full check is still due after a partial one; run: govkit deliver-check ${f.name}`);
    if (f.edits?.length) problems.push(`the change's branch edits ${f.edits.join(', ')} directly; requirements change only through the change's Capability blocks`);
    if (f.drift?.length) problems.push(`the change is stale: ${f.drift.join('; ')}; revise its Capability blocks and have the owner approve the Intent again`);
    if (f.conflict) problems.push(`the merge conflicts with ${f.def}${f.conflictFiles?.length ? `: ${f.conflictFiles.join(', ')}` : ''}`);
    for (const m of f.missed ?? []) {
      const msg = `\`${m.path}\` was expected to end at about ${m.expected} lines and has ${m.actual} (${m.actual - m.expected} over). Ask the owner whether to accept that length or go on with the work. To accept, first run: govkit advance ${f.name} --waive "${m.waiver}" --owner "<their words>"`;
      (f.preview ? notes : problems).push(msg);
    }
    for (const o of f.unjustifiedOverruns ?? []) {
      const slow = o.slowest ? ` Slowest: ${o.slowest}.` : '';
      problems.push(`\`${o.set}\` took ${o.took} s, budget ${o.budget} s (over budget without justification).${slow} Run \`govkit deliver-check ${f.name} --fresh\` when the machine is quiet, trim the slowest tests automatically, or—only if unavoidable—justify why in \`# Delivery > ## Over-budget sets\` (\`- \`${o.set}\`: <why>\`).`);
    }
    for (const t of f.tighten ?? []) notes.push(`${t.setting} is ${t.current} s, but tests took ${t.took} s; consider lowering \`${t.setting}\` to ${t.suggested} s`);
    if (f.mainMoved) notes.push(`${f.def} moved since the check; the check will run again at merge`);
  }
  return {problems, notes};
}

// ---- the ratings and any raise since the approval (the plan's rating lines as they are at `ref`, against the plan as it was written)
export function ratingLinesFrom(now, then) {
  if (!now?.present) return [];
  const out = FACTORS.filter(f => now[f].line).map(f => {
    const was = then?.present ? then[f].rating : '', up = was && RATINGS.indexOf(now[f].rating) > RATINGS.indexOf(was);
    return `${LABEL[f]}: ${now[f].rating}${up ? ` (raised from ${was} since the approval)` : ''}${now[f].reason ? `: ${now[f].reason}` : ''}`;
  });
  if (now.path.line) out.push(`Path: ${now.path.line}`);
  return out;
}

export const section = (raw, head, body) => raw.replace(new RegExp(`(^## ${head}\\n)([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm'), (all, h) => `${h}${String(body ?? '').replace(/\n+$/, '')}\n`);
export function setHeaderLine(raw, key, value) {
  const re = new RegExp(`^(${key}:)[ \\t]*.*$`, 'm');
  if (re.test(raw)) return raw.replace(re, `$1 ${value}`);
  const i = raw.indexOf('\n\n');
  return i < 0 ? `${raw}\n${key}: ${value}` : `${raw.slice(0, i)}\n${key}: ${value}${raw.slice(i)}`;
}
export const overbudgetSection = (justified = []) => justified.length
  ? ['### Over-budget test sets', '', ...justified.map(o => `- \`${o.set}\`: ${o.took} s, budget ${o.budget} s — ${o.reason}`)].join('\n')
  : '';
export const followUpsRaisedBody = (raised = []) => raised.length
  ? raised.map(f => `- ${f.id} · ${f.status} · for ${f.for} · ${f.summary}`).join('\n')
  : 'none';
export function deliverySpec({plan, rows = [], diffFiles = [], evidence = [], deliveryCheck = null, followUps = [], waivers = [], branch = '', def = '', sizes = null} = {}) {
  const d = plan?.delivery ?? null, owners = ownerItems(plan);
  const diffSummary = String(d?.diffSummary || (diffFiles.length ? diffFiles.map(f => `- \`${f}\``).join('\n') : '- none')).trim();
  const provedLines = [
    ...evidence.map(e => `- task ${hv(e, 'task')}: ${hv(e, 'outcome') || 'done'}${hv(e, 'summary') ? ` — ${hv(e, 'summary')}` : ''}`),
    ...(deliveryCheck?.state ? [`- delivery check: ${deliveryCheck.state}`] : []),
    ...waivers.map(w => `- waived: ${w.name} — ${w.owner}`),
  ];
  const proved = String(d?.proved || (provedLines.length ? provedLines.join('\n') : '- none')).trim();
  const humanAcceptance = d?.humanAcceptance
    ? String(d.humanAcceptance).trim()
    : (owners.length ? owners.map(x => x.text) : rows.filter(r => !waivedMatch(r, waivers)).map(r => `${r.key}: ${r.text}`)).map(text => ({confirmedBy: 'owner', text}));
  const followUpsRaised = followUps.map(f => ({id: f.id, status: f.status, for: f.for, summary: f.summary, unrelated: Boolean(f.unrelated)}));
  const offered = followUps.filter(f => f.status === 'offered');
  const note = offered.length ? `\nA yes keeps ${offered.length === 1 ? 'this offered follow-up' : 'these offered follow-ups'} open (${offered.map(f => f.id).join(', ')}).` : '';
  const whatAcceptanceDoes = String(d?.whatAcceptanceDoes || `- Merge ${branch} into ${def}, apply the capability deltas, publish as policy says, and remove the change branch/worktree.${note}`).trim();
  return {diffSummary, proved, humanAcceptance, followUpsRaised, whatAcceptanceDoes, ...(sizes ? {sizes} : {})};
}
// What the owner is told when auto-merged work is merged: what was done, what the check found, the ratings and any raise (the cost and the requirement text are added after the merge).
export function simpleReport(ledger, {ratings, check, offered, yes, where}) {
  const done = ledger.filter(e => hv(e, 'kind') === 'evidence').map(e => `- task ${hv(e, 'task') || '?'}: ${hv(e, 'summary').replace(new RegExp(`^task ${hv(e, 'task') || '$^'}:\\s*`), '')}${hv(e, 'worker') ? ` (worker ${hv(e, 'worker')})` : ''}`);
  const actions = ledger.filter(e => hv(e, 'kind') === 'evidence').flatMap(e => {
    const m = /^## Actions that needed a yes\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e.body ?? e.raw ?? '');
    return (m ? m[1].split('\n') : []).map(l => l.trim()).filter(l => /^- /.test(l) && !/^- (none|not applicable)\b/i.test(l)).map(l => `- task ${hv(e, 'task') || '?'}: ${l.slice(2)}`);
  });
  const rev = standingReviews(ledger).at(-1), found = standingReviews(ledger).flatMap(outsideShape);
  const dropped = found.filter(f => f.status === 'dropped').map(f => f.line), notes = found.filter(f => f.status === 'note').map(f => f.line);
  return {
    done: done.length ? done : ['- no evidence entry'],
    actions: actions.length ? actions : ['- none was taken'],
    found: [`- delivery review: ${rev ? `${hv(rev, 'route')}${hv(rev, 'summary') ? ` · ${hv(rev, 'summary')}` : ''}` : 'none'}`, ...dropped.map(d => `  ${d.replace(/^- /, '')}`), ...notes.map(n => `  ${n.replace(/^- /, '')}`), `- project check: ${check}`],
    ratings: ratings.length ? ratings.map(l => `- ${l}`) : ['- none'],
    offered: offered.length ? offered.map(f => `- ${f.id} · for ${f.for} · ${f.summary} (offered; keep: govkit follow-up set ${f.id} open --owner "<words>"; drop: govkit follow-up set ${f.id} dropped --owner "<words>")`) : ['- none'],
    yes, where,
  };
}
// The text of each requirement a merge added or changed, as it reads in the capability.
const appliedText = changes => changes.flatMap(r => [...r.added, ...r.changed].map(x => {
  const m = new RegExp(`^### Requirement: .*\\(R${x.n}\\)\\n[\\s\\S]*?(?=\\n### Requirement: |\\n## |(?![\\s\\S]))`, 'm').exec(r.text);
  return `- ${r.capability} R${x.n} · ${x.name}${m ? `\n${m[0].replace(/\n+$/, '').split('\n').map(l => `    ${l}`).join('\n')}` : ''}`;
}));

// ---- the completion entry: its Integrated section is the command's
const INTEGRATED = '## Integrated';
export function setIntegrated(raw, body) {
  const lines = raw.replace(/\n+$/, '').split('\n'), i = lines.indexOf(INTEGRATED);
  if (i < 0) return raw;
  const j = lines.findIndex((l, k) => k > i && /^## /.test(l));
  return [...lines.slice(0, i + 1), body.replace(/\n+$/, ''), ...(j < 0 ? [] : ['', ...lines.slice(j)])].join('\n') + '\n';
}
// The last lines of a route that ends a change: what stays, and where later commands run.
export function endLines(t, primary, emptied, intake = null) {
  const lines = emptied ? [`kept: the folder ${emptied}, empty: a session or workspace still on it stays for the owner to read, talk to and close; close nothing yourself`] : [];
  if (emptied && intake?.allowed && intake.mode === 'retired' && intake.retiredChange === t.name) {
    lines.push(`To take another request from this folder, use \`${join(primary, 'bin/govkit')}\` with \`start planning <new-name> --request "<what the owner asks>"\`.`,
      `For general use, run govkit from the main folder: ${primary}.`);
  } else lines.push(`Run later commands from the main folder: ${primary}.`);
  return lines;
}

// The one reason for not pushing after which a push may be suggested; compared whole, since other reasons can hold a remote's name.
export const MANUAL = 'the policy is manual';
export function pushLines(pub, {def, change, hasRemote = false, recordsRemote = 'origin', recordsPrivate = false, recordsOnly = false} = {}) {
  const out = [], target = recordsOnly ? recordsRemote : 'origin';
  if (pub.skipped) {
    out.push(`not pushed: ${pub.skipped}`);
    if (pub.skipped === MANUAL && hasRemote && target) {
      if (recordsOnly) {
        if (target !== 'origin' || !recordsPrivate) out.push(`  to publish: git push ${target} ${RECORDS_BRANCH}`);
      } else if (def) {
        const rec = recordsRemote === 'origin' && !recordsPrivate ? ` ${RECORDS_BRANCH}` : '';
        out.push(`  to publish: git push origin ${def}${rec}${change ? ` && git push origin --delete ${change}` : ''}`);
      }
    }
    return out;
  }
  const dest = target && target !== 'origin' ? ` to ${target}` : '';
  if (pub.pushed.length) out.push(`pushed${dest}: ${pub.pushed.join(', ')}${pub.deleted.length ? `; deleted on ${target}: ${pub.deleted.join(', ')}` : ''}`);
  else if (pub.deleted.length) out.push(`deleted on ${target}: ${pub.deleted.join(', ')}`);
  for (const f of pub.failed) {
    if (/^not deleted/.test(f.why)) { out.push(`kept on ${target}: ${f.branch} (${f.why.replace(/^not deleted: /, '')})`); continue; }
    const del = /^delete failed/.test(f.why);
    const noHint = !target || (f.branch === RECORDS_BRANCH && target === 'origin' && recordsPrivate) || /private\.md|same address|push addresses/.test(f.why);
    out.push(`not pushed: ${f.branch ?? '?'}: ${f.why}${f.branch && !noHint ? `; run: ${del ? `git push ${target} --delete ${f.branch}` : `git push ${target} ${f.branch}`}` : ''}`);
  }
  return out;
}

// Owner-accepted known limits, dropped findings, and [note] lines under ## Findings, across all standing delivery reviews.
const outsideShape = e => {
  const lines = joinFindings(/^## Findings\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e.body)?.[1]).split('\n').map(l => l.trim());
  return findingsOf(parseLedger, serializeLedger({title: '', entries: [e]})).filter(f => lines.includes(f.line.trim()));
};
export function deliveryReviewNotes(ledger) {
  const found = standingReviews(ledger).flatMap(outsideShape), notes = found.filter(f => f.status === 'note').map(f => `${f.entry}.${f.n}: ${f.text}`);
  const dropped = found.filter(f => f.status === 'dropped').map(f => `${f.entry}.${f.n}: ${f.text}`);
  const accepted = found.filter(ownerAccepted).map(f => `${f.entry}.${f.n}: ${f.text}`);
  return [...(accepted.length ? [['Known limits the owner accepted:', ...accepted].join('\n')] : []), ...(dropped.length ? [['Blocking findings turned down:', ...dropped].join('\n')] : []), ...(notes.length ? [['Notes from the delivery reviews, which stop nothing:', ...notes].join('\n')] : [])];
}
export function simpleReportLines(s, delivered, costed) {
  return ['', '## Report', '', 'Show the owner this report.', '', `Merged ${s.where} (${s.yes}); nobody was asked again.`, '', 'What was done:', ...s.done, '', 'Actions that needed a yes, taken:', ...s.actions, '', 'What the check found:', ...s.found, '',
    'The ratings and any raise since the approval:', ...s.ratings, '', 'The requirement text applied:', ...(appliedText(delivered?.changes ?? []).length ? appliedText(delivered.changes) : ['- none: the change changes no requirement']), '',
    'Cost:', `- ${costed}`, '', 'Follow-ups the work offered:', ...s.offered, ...(s.shape ? ['', s.shape] : [])];
}
