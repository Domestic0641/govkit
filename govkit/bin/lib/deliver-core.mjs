// Pure delivery decisions and mechanical check formatting. No I/O imports.
import {parseLedger} from './records-core.mjs';
import {hv, setHeader} from './target-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {assignmentOf} from './plan.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {hashSections} from './section-hash.mjs';
import {groupWarnings, warningLine, parseSetTimes} from './test-times.mjs';
import {codeSizeOf} from './change-report-core.mjs';
export {tail, kept} from './proof-results.mjs';

// ---- the verification run: its record version (also the input version) and states
export const VERSION = 1;
export const TERMINAL = new Set(['passed', 'failed', 'timed out']);
// States from which nothing may be replaced: the work may still be running, or its stop is not proved.
export const BLOCKING = new Set(['starting', 'running', 'uncertain']);

export const KNOWN_VERDICTS = new Set(['passed', 'failed', 'timed out', 'observation', 'unknown']);
const PROJECT_STATES = new Set([...KNOWN_VERDICTS, 'none declared', 'not run']);

export const indent = s => String(s).split('\n').map(l => `    ${l}`).join('\n');
export const seconds = ms => Math.round(ms / 100) / 10;
export const how = (r, ceiling) => r.timedOut ? `hang: stopped at ${ceiling} s` : r.signal ? `killed by ${r.signal}` : r.code === null ? 'did not run' : `exit ${r.code}`;
export const section = (e, title) => new RegExp(`^## ${title}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(e.body)?.[1].trim() ?? '';
const list = a => a.length ? a.join(', ') : 'none';

export const expectedMatches = (output, expected) => { const g = String(output ?? '').trim(), w = String(expected ?? '').trim(); return g === w || g.split('\n').pop().trim() === w; };
function proofCoveredByCheck(spec, command) {
  if (!spec || !Array.isArray(command) || !command.length) return false;
  if ((spec.exit ?? null) !== null && spec.exit !== 0) return false;
  if (spec.expected != null) return false;
  const text = String(spec.command ?? '').trim();
  if (!text) return false;
  if (command.length === 3 && (command[0] === 'sh' || command[0] === '/bin/sh') && command[1] === '-c') return String(command[2]).trim() === text;
  return command.join(' ') === text && command.every(a => typeof a === 'string' && a !== '' && !/[\s'"\\$`;&|<>()*?[\]{}~#!]/.test(a));
}
const proofAction = {passed: 'covered', pending: 'defer'};
const proofChoice = (spec, checkCommand, setCommands, act, single) => {
  if (single && proofCoveredByCheck(spec, checkCommand)) return {spec, action: act};
  const set = act === 'defer' && single ? setCommands.find(cmd => proofCoveredByCheck(spec, cmd)) : null;
  return set ? {spec, action: 'defer', set: set.join(' ')} : {spec, action: 'run'};
};
export function chooseProof({commands, prior = null, checkCommand = null, setCommands = [], projectState = 'none'} = {}) {
  if (prior) return {kind: 'reuse', prior};
  if (!(commands ?? []).length) return {kind: 'observation'};
  const act = proofAction[projectState] ?? 'run';
  return {kind: 'commands', commands: commands.map(spec => proofChoice(spec, checkCommand, setCommands, act, commands.length === 1))};
}

export const CHECKED = /^- Checked on: code ([0-9a-f]{40,64}) · default branch (\S+) · project check (.+)$/m;
export const PROJECT_LINE = /^- Project check: .*(?:\n {4}.*)*/m;
const TIME_LINE = /^ {4}(Set |Over budget: |Slowest: )/;
export const keysOf = mech => new Map([...(/^- Proof lines: (.*)$/m.exec(mech ?? '')?.[1] ?? '').matchAll(/task (\d+) ([0-9a-f]{12})/g)].map(m => [Number(m[1]), m[2]]));
export function proofsByTask(text, keys) {
  const by = new Map();
  for (const chunk of String(text ?? '').split(/\n(?=- task \d+ · )/)) {
    const m = /^- task (\d+) · (.*)/.exec(chunk); if (!m) continue;
    const n = Number(m[1]), line = chunk.split('\n')[0], x = by.get(n) ?? {key: keys.get(n), text: '', results: []};
    x.text += `${x.text ? '\n' : ''}${chunk}`;
    if (m[2].startsWith('observation:')) x.results.push({kind: 'observation', command: null, exit: null, expected: null, verdict: 'observation'});
    else {
      const command = /^`([^`]+)`/.exec(m[2])?.[1] ?? null, expected = / · expected `([^`]+)`$/.exec(line)?.[1] ?? null;
      const stopped = / · (hang: stopped at|timed out after) /.test(line), killed = / · (killed by|did not run) /.test(line);
      const stated = / · exit (\d+) · /.exec(line), expExit = / · expected exit (\d+)(?= · |$)/.exec(line), expectedExit = expExit ? Number(expExit[1]) : 0;
      const exit = stated ? Number(stated[1]) : / · passed · /.test(line) ? expectedExit : null;
      const output = chunk.split('\n').slice(1).map(l => l.startsWith('    ') ? l.slice(4) : l).join('\n');
      const outputMismatch = expected !== null && !expectedMatches(output, expected);
      x.results.push({kind: 'command', command, exit, expected, expectedExit: expExit ? expectedExit : null, verdict: stopped ? 'timed out' : killed ? 'failed' : exit === null ? 'unknown' : exit === expectedExit && !outputMismatch ? 'passed' : 'failed'});
    }
    by.set(n, x);
  }
  return by;
}
const flagsOf = mech => /^flags: (.*)$/m.exec(mech)?.[1].split('; ').filter(f => f && f !== 'none') ?? [];

function inputsOfMech(mech) {
  const m = /^- Inputs: version (\d+) · project ([0-9a-f]{64})(.*)$/m.exec(mech ?? '');
  if (!m) return null;
  const policy = /· policy (sha256:[0-9a-f]{64})/.exec(m[3])?.[1] ?? null, fixes = /· fixes ([0-9a-f]{64})/.exec(m[3])?.[1] ?? null, proofs = {};
  for (const x of m[3].matchAll(/· proof (\d+) ([0-9a-f]{64})/g)) proofs[Number(x[1])] = x[2];
  return {version: Number(m[1]), project: m[2], ...(policy ? {policyDigest: policy} : {}), ...(fixes ? {fixes} : {}), proofs};
}
function verdictsOfMech(mech) {
  const m = /^- Verdicts: (.*)$/m.exec(mech ?? ''); if (!m) return null;
  const p = /(?:^|; )project ([^;]+)/.exec(m[1]), project = p ? p[1].trim() : null;
  if (!PROJECT_STATES.has(project)) return null;
  const tasks = {};
  for (const x of m[1].matchAll(/(?:^|; )task (\d+) ([a-z ]+)/g)) { const v = x[2].trim(); if (KNOWN_VERDICTS.has(v)) tasks[Number(x[1])] = v; }
  return {project, tasks};
}
export const fixProofLines = (proofs, tried = []) => {
  const by = new Map(tried.map(x => [x.id, x]));
  return (proofs ?? []).map(p => 'reason' in p ? `- Fix with no test: ${p.id} · ${p.reason}` : by.get(p.id)?.text).filter(Boolean);
};
export function fixLinesOf(mech) {
  const out = []; let keep = false;
  for (const l of String(mech ?? '').split('\n')) {
    if (/^- Fix (?:proof|with no test): /.test(l)) { out.push(l); keep = true; }
    else if (keep && l.startsWith('    ')) out[out.length - 1] += `\n${l}`;
    else keep = false;
  }
  return out;
}
export function recordedCheck(e) {
  const mech = section(e, 'Mechanical check'), m = CHECKED.exec(mech);
  if (!m) return null;
  const verdicts = verdictsOfMech(mech);
  const proofResults = [...proofsByTask(section(e, 'Proofs run'), keysOf(mech)).entries()].flatMap(([n, x]) => {
    const rv = verdicts?.tasks?.[n];
    const lostFailure = ['failed', 'timed out', 'unknown'].includes(rv) && x.results.every(r => r.verdict === 'passed'); // a recorded failure is never read back as a pass
    return x.results.map(r => ({...r, ...(lostFailure ? {verdict: rv} : {}), task: n}));
  });
  return {head: hv(e, 'base'), code: m[1], onto: m[2], state: m[3], tasks: null, mech, proofs: section(e, 'Proofs run'), project: PROJECT_LINE.exec(mech)?.[0] ?? '', flags: flagsOf(mech), inputs: inputsOfMech(mech), verdicts, proofResults, fixLines: fixLinesOf(mech)};
}
export function passOfEntries(es) {
  for (const e of [...es].reverse()) if (hv(e, 'kind') === 'delivery-review') {
    const r = recordedCheck(e); if (!r) return null;
    return r.inputs?.version === VERSION && typeof r.inputs.project === 'string' && r.verdicts?.project === 'passed' && r.state === 'passed'
      ? {code: r.code, onto: r.onto, at: 'the delivery review', inputs: r.inputs, verdicts: r.verdicts, state: r.state} : null;
  }
  return null;
}

export const termsOf = t => t.fresh
  ? JSON.stringify({...assignmentOf(t, {actions: t.actions}), proofText: t.proof, realizes: t.realizes, steps: t.stepsText, where: t.where, profile: t.profile, verify: assignmentOf(t, {actions: t.actions}).verify})
  : [t.title, t.realizes, t.stepsText, t.proof, t.read, t.where].join('\n');

export function draftEvidenceEntries(text) {
  try { return parseLedger(text).entries.filter(e => hv(e, 'kind') === 'evidence' && hv(e, 'summary') !== ''); } catch { return []; }
}
export function draftOutcomes(extra = []) {
  const latest = new Map();
  for (const e of extra ?? []) { const n = Number(hv(e, 'task')); if (hv(e, 'kind') === 'evidence' && Number.isInteger(n)) latest.set(n, e); }
  return {latest, done: new Set([...latest].filter(([, e]) => /^done\b/i.test(hv(e, 'outcome'))).map(([n]) => n))};
}
export function pendingSelection({tasks = [], delivered = new Map(), entries = [], extra = []} = {}) {
  const done = new Map(delivered), drafted = draftOutcomes(extra);
  for (const n of [...done.keys()]) { const e = entries.findLast(x => Number(hv(x, 'task')) === n); if (!e || !/^done\b/i.test(hv(e, 'outcome'))) done.delete(n); }
  for (const n of drafted.latest.keys()) { if (drafted.done.has(n)) done.set(n, 0); else done.delete(n); }
  return tasks.filter(x => x.n !== null && !done.has(x.n));
}
// The planned items (not `owner`) no `done` evidence entry proves: a `- V<n>: <what> → <result>` line under `## Proof observed` with a real result.
export function unprovenProofs(planned, entries) {
  const lines = (entries ?? []).filter(e => hv(e, 'kind') === 'evidence' && /^done\b/i.test(hv(e, 'outcome'))).flatMap(e => section(e, 'Proof observed').split('\n'));
  const proven = n => lines.some(l => { const r = new RegExp(`^- V${n}:\\s*(.*)$`).exec(l.trim())?.[1].split('→').pop().trim(); return r && !/^(skipped|not run|not verified)\b/i.test(r); });
  return (planned ?? []).filter(x => x.kind !== 'owner' && !proven(x.id));
}
// The reworded tasks (task -> {entry, keep}) said as those that can be kept and those that can only be reopened.
export function rewordedList(reworded) {
  const of = keep => [...reworded].filter(([, x]) => x.keep === keep).map(([n]) => n).join(', ') || 'none';
  return `can be kept (code unchanged): ${of(true)}; can only be reopened (code changed too): ${of(false)}`;
}
export const rewordedRefusal = (name, reworded) => refuse('reworded-tasks', 'retry-safe', `task(s) ${[...reworded.keys()].join(', ')} were delivered and then reworded; ${rewordedList(reworded)}. Name those still done under the new wording: govkit advance ${name} --unchanged "<n,…|none>: <why>".`, NOTHING_WRITTEN);
// The `--unchanged` answer and the reworded tasks as new entries, `done` for those named and reopened for the rest; null if invalid.
export function unchangedEntries(answer, last, stamp) {
  const m = /^\s*(none|\d+(?:\s*,\s*\d+)*)\s*:\s*(\S.*?)\s*$/.exec(answer ?? ''), named = !m || m[1] === 'none' ? [] : m[1].split(',').map(Number);
  if (!m || !last.size || named.some(n => !last.get(n)?.keep)) return null;
  return [...last].map(([n, {entry: e}]) => Object.entries({...stamp, summary: `reworded task ${n}, ${named.includes(n) ? 'unchanged' : 'to do again'}: ${m[2]}`, outcome: named.includes(n) ? 'done' : 'partly done'}).reduce((t, [k, v]) => setHeader(t, k, v), e.raw));
}
export const isManualTask = t => ['observation', 'structural'].includes(assignmentOf(t, {actions: t.actions}).verify);
export const staleTaskChoice = rows => ({prove: rows.filter(r => r.same && !r.stands && !isManualTask(r.cur)), ask: rows.filter(r => r.same && !r.stands && isManualTask(r.cur))});
const isRefreshable = (task, delivered, draftedDone, code) => {
  const rec = delivered.get(task.n);
  return (Boolean(rec) || draftedDone.has(task.n)) && !isManualTask(task) && !(rec?.at && rec.was === code);
};
const refreshItem = task => {
  const assignment = assignmentOf(task, {actions: task.actions});
  const proof = String(task.proof ?? '').trim() || (assignment.proof?.command ? `\`${String(assignment.proof.command).trim()}\`` : '');
  return {task, assignment, verify: assignment.verify ?? 'command', proof};
};
export const staleRefreshTasks = ({tasks, delivered, draftedDone, code}) =>
  tasks.filter(t => isRefreshable(t, delivered, draftedDone, code)).map(refreshItem);
export function recheckEntry({entry, task, result, stamp}) {
  const ok = result.ok === true, [raw] = unchangedEntries(`${ok ? task.n : 'none'}: proof ${ok ? 'still passes' : 'failed'} after code moved (entry ${entry.number})`, new Map([[task.n, {entry, keep: true}]]), stamp);
  const note = `Re-check (entry ${entry.number}): ${result.command ? `\`${result.command}\` → ` : ''}${result.verdict}${result.boundedOutput ? `\n${result.boundedOutput}` : ''}`;
  return /(^## Proof observed\n)/m.test(raw) ? raw.replace(/(^## Proof observed\n)/m, m => `${m}${note}\n`) : `${raw.trimEnd()}\n\n## Proof observed\n${note}\n`;
}
export const usableSnapshot = s => !!s && typeof s === 'object' && !Array.isArray(s) && ['index', 'worktree'].every(side => {
  const m = s[side]; return !!m && typeof m === 'object' && !Array.isArray(m) && Object.entries(m).every(([k, v]) => typeof v === 'string' && k !== '');
});
export const changedPaths = (was, now, side) => { const a = was?.[side] ?? {}, b = now?.[side] ?? {}; return [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(p => a[p] !== b[p]).sort(); };
export const reuseSentence = ({since, notRun}) => `Reused: the code is unchanged since the check at ${String(since).slice(0, 9)}; not run again: ${notRun} (--fresh runs everything again).`;

// The allowance in the summary's "Code size" line: `govkit/bin/ +<n> lines` or `-<n> lines`, then its reason.
export function binAllowance(summary) {
  const m = /^govkit\/bin\/\s*([+-]\d+)\s+lines\b[\s:·—-]*(.*)$/.exec((codeSizeOf(summary) ?? '').trim());
  return m && {figure: Number(m[1]), reason: m[2]};
}
const realApproval = (entries, route) => entries.findLast(e => hv(e, 'kind') === 'approval' && hv(e, 'route') === route && ((a = hv(e, 'authority').trim()) => a && a !== 'none needed' && !/^auto-/i.test(a))());
export function allowanceToApprove(summary, entries, intentText = '') {
  const allow = binAllowance(summary);
  if (!allow || realApproval(entries, 'plan approved')?.body.includes(`Code size: ${codeSizeOf(summary).trim()}\n`)) return false;
  const m = intentText && realApproval(entries, 'intent approved') ? /`?govkit\/bin\/`?\s+(?:([+-]\d+)|grows\s+by\s+(?:at\s+most|up\s+to|<=|≤)\s*([+-]?\d+))\s+lines\b/i.exec(String(intentText)) : null;
  return !m || allow.figure > Number(m[1] ?? m[2]);
}
// More than 100 lines and more than 25% over the allowance (+0 without a figure) is a miss, waived like a missed length.
export function binMiss({base, head, summary = ''}) {
  const figure = binAllowance(summary)?.figure ?? 0, over = head - base - figure;
  return over > 100 && over * 4 > Math.abs(figure) ? {path: 'govkit/bin/', expected: base + figure, actual: head, waiver: `govkit/bin/ at ${head} lines`} : null;
}
const signed = n => `${n < 0 ? '' : '+'}${n}`;
export function sizeLine({base, head, summary = ''}) {
  const {figure, reason} = binAllowance(summary) ?? {figure: 0, reason: 'no figure in the plan'};
  return `- Code size: govkit/bin/ has ${head} lines; growth ${signed(head - base)}, allowance ${signed(figure)} lines (${reason || 'no reason given'})${binMiss({base, head, summary}) ? ' (miss)' : ''}`;
}
const checkedCode = text => CHECKED.exec(text)?.[1] ?? null;
const currentMatchesTip = (curCode, tipCode) => Boolean(curCode && (!tipCode || curCode === tipCode));
// Timing texts to judge for both stop and ask: current full run (matching tipCode when given), plus review only on the same code; else review alone.
export function timingTexts(revMech, current = '', tipCode = null) {
  const rev = revMech || '', cur = current || '', revCode = checkedCode(rev), curCode = checkedCode(cur);
  if (currentMatchesTip(curCode, tipCode)) return rev && revCode === curCode ? [rev, cur] : [cur];
  return [rev || cur].filter(Boolean);
}
const hasLowerSetTime = (curText, revText) => {
  const revMap = new Map(parseSetTimes(revText).map(x => [x.set, x.took]));
  return parseSetTimes(curText).some(x => revMap.has(x.set) && x.took < revMap.get(x.set));
};
const timeSource = (rev, cur, tipCode) => {
  const texts = timingTexts(rev, cur, tipCode);
  return texts.length === 2 ? (hasLowerSetTime(texts[1], texts[0]) ? texts[1] : texts[0]) : (texts[0] ?? '');
};
const timeLinesOf = text => (PROJECT_LINE.exec(text)?.[0] ?? '').split('\n').filter(l => TIME_LINE.test(l)).map(l => `- ${l.trim()}`);
// The lines acceptance repeats (the report, the size budget and set/overrun lines), using the same timingTexts choice as acceptance's stop.
export function recordedLines(entries, current = '', tipCode = null) {
  const review = entries.findLast(e => hv(e, 'kind') === 'delivery-review'), revMech = review ? recordedCheck(review)?.mech ?? '' : '', text = review ? revMech : (current ?? '');
  const times = timeLinesOf(timeSource(revMech, current, tipCode));
  return [...(text.match(/^- (?:(?:Size|New dependencies|Tests removed or loosened|Rules loosened or changed|Tests moved whole|Permanent skips added|Expected lengths|Test time): |Code size: govkit\/bin\/ ).*$/gm) ?? []), ...times].join('\n');
}
export function mechanicalCheck({report = [], codeSize = '', reuse = null, unplanned = [], untouched = [], differs = [], found = [], fixLines = [], project = '', ran = [], keys = [], inputs = {version: 0, project: '', proofs: {}}, chosen = [], verdicts = {project: 'not run', tasks: {}}, state = 'not run', code = '', onto = '', flags = []} = {}) {
  return [...(reuse ? [`- ${reuse}`] : []), ...report, ...(codeSize ? [codeSize] : []),
    `- Changed outside all task write scopes: ${list(unplanned)}`, `- Named by a step, and not changed: ${list(untouched)}`, `- Evidence that differs from the task: ${list(differs)}`, `- Open or note findings in the evidence: ${list(found)}`, ...fixLines, `- Project check: ${project}`,
    ...(ran.length ? [`- Ran long: ${groupWarnings(ran).map(warningLine).join('; ')}; it passed`] : []),
    ...(keys.length ? [`- Proof lines: ${keys.join('; ')}`] : []),
    `- Inputs: version ${inputs.version} · project ${inputs.project}${inputs.policyDigest ? ` · policy ${inputs.policyDigest}` : ''}${inputs.fixes ? ` · fixes ${inputs.fixes}` : ''}${keys.length ? ` · proof ${chosen.map(t => `${t.n} ${inputs.proofs[t.n]}`).join(' · proof ')}` : ''}`,
    `- Verdicts: project ${state}${Object.entries(verdicts.tasks).map(([n, v]) => `; task ${n} ${v}`).join('')}`,
    `- Checked on: code ${code} · default branch ${onto} · project check ${state}`, `flags: ${flags.length ? [...new Set(flags)].join('; ') : 'none'}`].join('\n');
}
export const mechanicalCheckDocument = ({name, tasks = null, chosen = [], base = '', head = '', reuse = null, proofs = '', mech = ''}) =>
  [`# Mechanical delivery check: plan ${name}`, '', `Tasks: ${tasks ? chosen.map(t => t.n).join(', ') || 'none' : 'all'}. Since the plan review passed (${base.slice(0, 9)}), at ${head.slice(0, 9)}.`, '', ...(reuse ? [reuse, ''] : []), '## Proofs run', '', proofs, '', '## Mechanical check', '', mech, ''].join('\n');

const verdictFlag = (task, verdict) => verdict === 'timed out' ? (task === 'project' ? 'project check timed out' : `proof timed out, task ${task}`)
  : verdict === 'failed' ? (task === 'project' ? 'project check failed' : `proof failed, task ${task}`)
  : verdict === 'unknown' ? `proof result unknown, task ${task}`
  : verdict === 'observation' ? `proof is an observation only, task ${task}` : null;
export const flagFor = (task, verdict, flags) => { const f = verdictFlag(task, verdict); if (f) flags.push(f); };
export const fillDelivery = (raw, dc) => !dc ? raw : raw.replace(/(^## Proofs run\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (a, h) => `${h}${dc.proofs}\n`).replace(/(^## Mechanical check\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (a, h) => `${h}${dc.mech}\n`);
// Fills a session-written delivery-review draft whose check sections hold no recorded check; a reviewer's returned entry is never changed.
export function fillDeliveryDraft(text, dc, {inDrafts = false} = {}) {
  if (!inDrafts || !dc) return text;
  let e = null; try { e = parseLedger(text).entries[0] ?? null; } catch { return text; }
  if (!e || /^independent\b/.test(hv(e, 'reviewer')) || recordedCheck(e)) return text;
  return fillDelivery(text, dc);
}
const inputsKey = x => JSON.stringify([x.version, x.project, x.policyDigest ?? null, x.fixes ?? null, x.proofs ?? {}]);
export const sameInputs = (was, now) => !!was && !!now && inputsKey(was) === inputsKey(now);

const PASSING_PROJECT_STATES = ['passed', 'none declared'];
export function projectCoverage(pass, expected, {allowNone = false} = {}) {
  const got = pass?.inputs, want = expected;
  if (!pass || typeof pass !== 'object' || !got || typeof got !== 'object' || !want || typeof want !== 'object') return null;
  if (got.version !== VERSION || want.version !== VERSION || typeof got.project !== 'string' || typeof want.id !== 'string' || got.project !== want.id) return null;
  if (want.policyDigest && (got.policyDigest ?? null) !== want.policyDigest) return null;
  const verdict = pass.verdicts?.project;
  if (!(allowNone ? PASSING_PROJECT_STATES : ['passed']).includes(verdict) || pass.state !== verdict) return null;
  if ((pass.code !== undefined && pass.code !== want.code) || (pass.onto !== undefined && pass.onto !== want.onto)) return null;
  return pass;
}
// The delivery reviews a later one may build on: those filed after the first independent plan review, or all when there is none.
export function standingReviews(entries) {
  const first = entries.findIndex(e => hv(e, 'kind') === 'plan-review' && /^independent\b/.test(hv(e, 'reviewer')));
  return entries.slice(first + 1).filter(e => hv(e, 'kind') === 'delivery-review');
}
export function correctedTasks(es) {
  const review = standingReviews(es).at(-1), at = review ? es.lastIndexOf(review) : -1;
  if (at < 0) return null;
  const n = [...new Set(es.slice(at + 1).filter(e => hv(e, 'kind') === 'evidence').map(e => Number(hv(e, 'task'))).filter(Number.isInteger))].sort((a, b) => a - b);
  return n.length ? n : null;
}

export const scopeOf = (project, tasks, chosen, limit) => ({project, tasks: tasks ? chosen.map(t => t.n).sort((a, b) => a - b) : null, limit: limit ?? 120});
const sameScope = (was, now) => !!was && !!now && was.project === now.project && was.limit === now.limit && JSON.stringify(was.tasks ?? null) === JSON.stringify(now.tasks ?? null);
function checkSections(text) {
  const s = String(text ?? ''), at = s.indexOf('\n## Mechanical check\n'), pt = s.indexOf('\n## Proofs run\n');
  return at < 0 || pt < 0 ? {proofs: '', mech: ''} : {proofs: s.slice(pt + '\n## Proofs run\n'.length, at).replace(/^\n+|\n+$/g, ''), mech: s.slice(at + '\n## Mechanical check\n'.length).replace(/^\n+|\n+$/g, '')};
}
export function stateOfVerdicts(verdicts, project) {
  const vs = Object.values(verdicts.tasks ?? {}), projectOk = PASSING_PROJECT_STATES.includes(verdicts.project) || (verdicts.project === 'not run' && !project);
  if (projectOk && vs.every(v => v === 'passed' || v === 'observation')) return 'passed';
  return verdicts.project === 'timed out' || vs.includes('timed out') ? 'timed out' : 'failed';
}
const VERDICT_RANK = ['timed out', 'failed', 'unknown', 'passed', 'observation'];
export function taskVerdicts(results) {
  const by = new Map();
  for (const r of results ?? []) {
    const v = VERDICT_RANK.includes(r.verdict) ? r.verdict : 'unknown', cur = by.get(r.task);
    if (!cur || VERDICT_RANK.indexOf(v) < VERDICT_RANK.indexOf(cur)) by.set(r.task, v);
  }
  return Object.fromEntries(by);
}
export function currentResult(rec, {inputs, request = null} = {}, {keyOf, digest} = {}) {
  if (!rec || !TERMINAL.has(rec.state) || !request || rec.inputs !== keyOf(inputs) || !sameScope(rec.request, request)) return null;
  const text = typeof rec.output === 'string' ? rec.output : '';
  if (!text || rec.digest !== digest(text) || !/^# Mechanical delivery check: plan /m.test(text)) return null;
  const {proofs, mech} = checkSections(text), verdicts = verdictsOfMech(mech);
  if (!verdicts || stateOfVerdicts(verdicts, request.project) !== rec.state) return null;
  const expected = Object.keys(inputs.proofs ?? {});
  if (!expected.every(n => n in verdicts.tasks) || Object.keys(verdicts.tasks).some(n => !expected.includes(n))) return null;
  return {state: rec.state, text, verdicts, proofs, mech};
}
export function sameReviewBaseArtifact(a, b) {
  if (a == null || b == null) return false;
  if (isChangeFormat(a) && isChangeFormat(b)) { try { const ha = hashSections(a), hb = hashSections(b); return ha.intent === hb.intent && ha.plan.meaning === hb.plan.meaning && ha.plan.tasks === hb.plan.tasks; } catch { return false; } }
  return a === b;
}
