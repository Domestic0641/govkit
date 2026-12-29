// Pure parsers and checks for requirements, a change's capability deltas, and plans. No I/O imports.
import {NAME, isUnwritable} from './paths.mjs';
import {collapse} from './target-core.mjs';
import {TASK_SLOTS, RATINGS, tierRank, pickTier} from './profiles.mjs';
import {taskCeilingProblem} from './models-core.mjs';
import {parseChangeSections, hashSections} from './section-hash.mjs';
import {evaluateTaskExecution, isAllLowUnprotected, parseWarmAnchor, planScope, instructionTask, mixedTask, isPlannerSlot} from './gates-core.mjs';
import {isChangeFormat, plannedProofs} from './change-artifact.mjs';
import {codeSizeOf} from './change-report-core.mjs';
import {planReasons, placementHighlight} from './reasons-core.mjs';
import {PATH, commandsFor} from './proof-results.mjs'; export {PATH};
export const ACTIONS_LABEL = 'Actions that need a yes', FACTORS = ['risk', 'openness', 'reach'], PLAN_FORMAT = 'unified-1', PLAN_FORMATS = [PLAN_FORMAT];
export {RATINGS};
export const isPlanFormat = f => PLAN_FORMATS.includes(f);
const MEANING_LABELS = ['Executive summary', 'Simpler alternatives considered', 'Decisions', 'Risks and assumptions', 'Not included', 'Research relied on'];
const REALIZABLE = ['Executive summary', 'What changes where', 'Decisions'], FACTOR_LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'}, VERIFY_MODES = ['command', 'structural', 'observation'];
const startsNone = s => /^["“‘']?none\b/i.test(String(s ?? '').trim()), quote = s => (s.length > 50 ? `${s.slice(0, 47)}...` : s);
const partOf = (meaning, label) => meaning?.[Object.keys(meaning ?? {}).find(k => k.toLowerCase() === label.toLowerCase())] ?? '', dupes = list => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];

export const planLevel = text => follows(parsePlan(text)).planReview.level ?? 'review';
export const dropInstructionLines = text => String(text ?? '').split('\n').filter(l => l !== '>' && !l.startsWith('> ')).join('\n');
export const placeholdersOf = templateText => [...new Set(collapse(templateText).match(/<[^<>]+>/g) ?? [])];
export function placeholderIn(text, list) {
  if (!list?.length) return null;
  const full = collapse(text), outside = full.replace(/`[^`]*`/g, ' ');
  return list.find(span => (span.length < 12 ? outside : full).includes(span)) ?? null;
}
const hasPlaceholder = (where, s, out, list) => { const p = placeholderIn(s, list); if (p) out.push(`${where} still holds the placeholder "${quote(p)}"`); };

function bullets(lines) {
  const out = []; let cur = null;
  for (const l of lines) {
    const m = /^- \*\*(.+?):\*\*[ \t]*(.*)$/.exec(l);
    if (m) { cur = {label: m[1].trim(), lines: [m[2]]}; out.push(cur); }
    else if (/^- /.test(l) || /^#{1,6} /.test(l)) cur = null;
    else if (cur) cur.lines.push(l);
  }
  return out.map(b => ({label: b.label, value: b.lines.join('\n').trim()}));
}
const byLabel = (list, label) => list.find(b => b.label.toLowerCase() === label.toLowerCase())?.value ?? '';
function subItems(value) {
  const head = [], items = [];
  for (const l of String(value ?? '').split('\n')) {
    const m = /^\s*-\s+(.*)$/.exec(l);
    if (m) items.push(m[1]); else if (items.length) { if (l.trim()) items[items.length - 1] += ` ${l.trim()}`; } else head.push(l);
  }
  return {head: collapse(head.join(' ')), items: items.map(collapse)};
}
function dependsTokens(value) {
  const {head, items} = subItems(value), lead = t => /^`([^`]+)`/.exec(t)?.[1].trim() ?? /^([^\s:`]+):(?:\s|$)/.exec(t)?.[1];
  return (items.length ? items.map(lead) : [lead(head)]).filter(t => t && NAME.test(t));
}
const dependsLoose = value => subItems(value).items.map(t => /^`?([^\s:`]+)`?:?$/.exec(t)?.[1]).filter(t => t && t !== 'none' && NAME.test(t));   // items with no reason: `- b`, `- b:`, `- \`b\``

// ---- requirements & scenarios
const REQ_HEAD = /^### Requirement:[ \t]*(.*?)[ \t]+\(R(\d+)\)(?:[ \t]+\((removed)\))?[ \t]*$/;
const SCEN_HEAD = /^#{4,6} Scenario:[ \t]*(.*?)\s*$/;
export const scenarioText = s => [...s.when.map(w => `WHEN ${w}`), ...s.then.map(t => `THEN ${t}`)].join('; ');
const normScenario = s => ({name: collapse(s.name), when: (s.when ?? []).map(collapse), then: (s.then ?? []).map(collapse)});

function blockParts(lines) {
  const scenarios = [], prose = []; let cur = null, part = null, plan = null;
  for (const l of lines) {
    const pm = /^\(plan `([^`]*)`\)\s*$/.exec(l.trim()); if (pm) { plan = pm[1]; cur = part = null; continue; }
    const sm = SCEN_HEAD.exec(l); if (sm) { cur = {name: collapse(sm[1]), when: [], then: []}; scenarios.push(cur); part = null; continue; }
    const bm = /^- (WHEN|THEN)\b[ \t]*(.*)$/.exec(l);
    if (cur && bm) { part = [bm[2]]; cur[bm[1] === 'WHEN' ? 'when' : 'then'].push(part); continue; }
    if (/^- /.test(l) || !l.trim()) { part = null; continue; }
    if (part && /^\s+\S/.test(l)) part.push(l.trim());
    else if (!cur) prose.push(l.trim());
  }
  return {sentence: collapse(prose.join(' ')), scenarios: scenarios.map(s => { const o = {name: s.name, when: s.when.map(p => collapse(p.join(' '))), then: s.then.map(p => collapse(p.join(' ')))}; return {...o, text: scenarioText(o)}; }), plan};
}
function scanRequirements(text) {
  const lines = String(text ?? '').split('\n'), blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const m = REQ_HEAD.exec(lines[i]); if (!m) continue;
    let end = i + 1; while (end < lines.length && !/^#{1,3} /.test(lines[end])) end++;
    while (end > i + 1 && !lines[end - 1].trim()) end--;
    blocks.push({n: Number(m[2]), name: m[1].trim(), removed: !!m[3], start: i, end, ...blockParts(lines.slice(i + 1, end))});
    i = end - 1;
  }
  return {lines, blocks};
}
export function parseRequirements(text) {
  try { return {title: /^# (.+?)\s*$/m.exec(String(text ?? ''))?.[1] ?? '', requirements: scanRequirements(text).blocks.map(({n, name, removed, sentence, scenarios, plan}) => ({n, name, removed, sentence, scenarios, plan}))}; }
  catch { return {title: '', requirements: []}; }
}
function finalNames(live, ops) {
  const out = new Map(live.map(r => [r.n, collapse(r.name).toLowerCase()]));
  for (const op of ops) if (out.has(op.n)) { if (op.op === 'remove') out.delete(op.n); else if (op.op === 'change') out.set(op.n, collapse(op.name).toLowerCase()); }
  return out;
}
const clashes = (names, n) => [...names].some(([m, k]) => m !== n && k === names.get(n));
const renderBlock = (n, name, sentence, scenarios, plan) => [`### Requirement: ${name} (R${n})`, sentence, ...(scenarios ?? []).map(normScenario).flatMap(s => ['', `#### Scenario: ${s.name}`, ...s.when.map(w => `- WHEN ${w}`), ...s.then.map(t => `- THEN ${t}`)]), '', `(plan \`${plan}\`)`];

export function applyRequirements(text, ops, {capability, plan} = {}) {
  const input = text ?? '', {lines: orig, blocks} = scanRequirements(input), base = input ? orig : [`# ${capability}`, '', '## Requirements'];
  const problems = [], seen = new Set(), live = blocks.filter(b => !b.removed);
  let top = blocks.reduce((m, b) => Math.max(m, b.n), 0);
  const replace = [], adds = [], added = [], changed = [], removed = [];
  for (const op of ops ?? []) {
    if (op?.op === 'add') adds.push(op);
    else if (op?.op === 'change' || op?.op === 'remove') {
      if (seen.has(op.n)) { problems.push(`R${op.n} is changed or removed twice`); continue; }
      seen.add(op.n);
      const b = blocks.find(x => x.n === op.n);
      if (!b) problems.push(`${op.op} R${op.n}: no such requirement in ${capability}`);
      else if (b.removed) problems.push(`${op.op} R${op.n}: it was removed`);
      else replace.push({b, op});
    } else problems.push(`not a requirement change: ${JSON.stringify(op)}`);
  }
  const after = finalNames(live, replace.map(x => x.op));
  for (const {b, op} of replace) if (op.op === 'change' && clashes(after, b.n)) problems.push(`change R${b.n} "${op.name}": a requirement of that name already exists in ${capability}`);
  const names = new Set(after.values());
  for (const op of adds) { const key = collapse(op.name).toLowerCase(); if (names.has(key)) problems.push(`add "${op.name}": a requirement of that name already exists in ${capability}`); else names.add(key); }
  if (problems.length) return {text: input, added: [], changed: [], removed: [], problems};
  const lines = [...base];
  if (input) {
    for (const {b, op} of replace.sort((x, y) => y.b.start - x.b.start)) {
      if (op.op === 'change') { lines.splice(b.start, b.end - b.start, ...renderBlock(b.n, op.name, collapse(op.sentence), op.scenarios, plan)); changed.push({n: b.n, name: op.name}); }
      else { lines.splice(b.start, b.end - b.start, `### Requirement: ${b.name} (R${b.n}) (removed)`, `(plan \`${plan}\`)`); removed.push({n: b.n, name: b.name}); }
    }
    changed.reverse(); removed.reverse();
  }
  for (const op of adds) { const n = ++top; while (lines.length && !lines.at(-1).trim()) lines.pop(); lines.push('', ...renderBlock(n, op.name, collapse(op.sentence), op.scenarios, plan)); added.push({n, name: op.name}); }
  return {text: `${lines.join('\n').replace(/\n+$/, '')}\n`, added, changed, removed, problems};
}

// ---- capability deltas: the `### Capability: <name>` blocks under `## Capability deltas` in a change's # Intent
function splitSections(body, level) {
  const out = [], re = new RegExp(`^${level} (.*?)\\s*$`); let cur = null;
  for (const l of String(body ?? '').split('\n')) {
    const m = re.exec(l);
    if (m) { cur = {heading: m[1], lines: []}; out.push(cur); }
    else if (cur && !(level === '##' && /^## /.test(l))) cur.lines.push(l);
  }
  return out;
}
const textOf = s => (s ? s.lines.join('\n').trim() : '');
const GROUPS = {added: 'add', changed: 'change', removed: 'remove'};

function parseOps(sec) {
  const ops = [], bad = [], groups = splitSections(sec.lines.join('\n'), '####');
  const none = /^No requirement changes\b[ \t]*[:.\-—–]?[ \t]*([\s\S]*)$/i.exec(textOf(sec));
  if (none && !groups.length) return {ops, bad, noChange: true, why: collapse(none[1])};
  if (none) bad.push('it says "No requirement changes" and also holds requirement groups; keep one of them');
  for (const g of groups) {
    const kind = /^(Added|Changed|Removed) requirements$/i.exec(g.heading.trim())?.[1].toLowerCase();
    if (!kind) { bad.push(`"${quote(g.heading)}" is not Added requirements, Changed requirements or Removed requirements`); continue; }
    const blocks = splitSections(g.lines.join('\n'), '#####');
    if (!blocks.length) bad.push(`${g.heading} holds no "##### Requirement: <name>" block`);
    for (const b of blocks) {
      const body = b.lines.join('\n').trim(), h = b.heading, m = /^Requirement:[ \t]*(.*?)(?:[ \t]+\(R(\d+)\))?$/.exec(h.trim()), opName = GROUPS[kind];
      if (!m || !m[1]) { bad.push(`"${quote(h)}" is not "Requirement: <name>"`); continue; }
      const op = {op: opName, name: m[1].trim()};
      if (opName === 'add' && m[2]) { bad.push(`add "${op.name}": an added requirement takes no number, so write "##### Requirement: ${op.name}"`); continue; }
      if (opName !== 'add') { if (!m[2]) { bad.push(`${opName} "${op.name}" has no number: write "(R<n>)" after its name`); continue; } op.n = Number(m[2]); }
      if (opName === 'remove') op.reason = /^Because\b/i.test(collapse(body)) ? collapse(body).replace(/^Because\b[\s,:]*/i, '').replace(/\.$/, '').trim() : '';
      else { const parts = blockParts(b.lines); op.sentence = parts.sentence; op.scenarios = parts.scenarios; if (!op.sentence) { bad.push(`${op.op} "${op.name}" has no sentence`); continue; } }
      ops.push(op);
    }
  }
  return {ops, bad, noChange: false, why: ''};
}
// [{name, ops, bad, noChange, why}] for each `### Capability: <name>` block of the Capability deltas text.
export const parseCapabilities = text => splitSections(text, '###').filter(s => /^Capability:/i.test(s.heading)).map(s => ({name: s.heading.replace(/^Capability:\s*/i, '').trim(), ...parseOps(s)}));

// What is wrong with the shape of a change's capability blocks (whether they apply is applyRequirements' to say).
export function deltaProblems(caps) {
  const out = [];
  for (const n of dupes(caps.map(c => c.name))) out.push(`Capability deltas: capability "${n}" has two blocks`);
  for (const c of caps) {
    const w = `Capability deltas, capability "${c.name}"`;
    if (!NAME.test(c.name)) out.push(`${w}: not a capability name (lower-case letters, digits and hyphens)`);
    if (!c.ops.length && !c.bad.length && !c.noChange) out.push(`${w}: the block is empty; add the requirements it changes, or write "No requirement changes: <why>"`);
    if (c.noChange && !c.why) out.push(`${w}: "No requirement changes" has no reason; say why in the same line`);
    for (const b of c.bad) out.push(`${w}: ${b}`);
    for (const op of c.ops) {
      if (op.op === 'remove') { if (!op.reason) out.push(`${w}: remove R${op.n} has no reason ("Because …")`); continue; }
      if (!op.scenarios.length) out.push(`${w}: ${op.op} "${op.name}" has no scenario`);
      op.scenarios.forEach((s, i) => {
        const sw = `${w}: ${op.op} "${op.name}", scenario ${i + 1}`;
        if (!s.name) out.push(`${sw} has no name ("###### Scenario: <name>")`);
        if (s.when.length !== 1) out.push(`${sw} needs exactly one "- WHEN" line`);
        if (!s.then.length) out.push(`${sw} needs a "- THEN" line`);
      });
    }
  }
  return out;
}

// The scenarios of a change's added and changed requirements, numbered from 1 within each requirement.
export function scenariosOf(caps, item) {
  const out = [];
  for (const c of caps ?? []) for (const op of c.ops) {
    if (op.op !== 'remove') op.scenarios.forEach((s, i) => out.push({item, capability: c.name, requirement: op.name, scenario: i + 1, name: s.name, text: s.text}));
  }
  return out;
}

// ---- plan parsing
function firstBullet(lines) {
  const i = lines.findIndex(l => /^- /.test(l)); if (i < 0) return '';
  const out = [lines[i].slice(2)]; for (const l of lines.slice(i + 1)) { if (/^- /.test(l)) break; out.push(l); }
  return collapse(out.join(' '));
}
function parseNoneSection(text) {
  const lines = text.split('\n'), first = firstBullet(lines), none = startsNone(first);
  return {none, reason: none ? first.replace(/^["“‘']?none["”’']?/i, '').replace(/^[\s,;:.\-—–]*(because\b[\s,:]*)?/i, '').trim() : '', text, filled: lines.some(l => /^- /.test(l))};
}
export const requirementNames = caps => [...new Set((caps ?? []).flatMap(c => c.ops.map(o => o.name)))];
export const realizesOf = text => String(text ?? '').split(';').map(x => x.trim()).filter(Boolean);
const topBullets = text => { const out = []; for (const l of String(text ?? '').split('\n')) { if (/^- /.test(l)) out.push(l.slice(2)); else if (out.length && l.trim() && !/^#{1,6} /.test(l)) out[out.length - 1] += ` ${l.trim()}`; } return out.map(collapse); };
function parseRisks(text) {
  const none = parseNoneSection(text), assumptions = [], risks = [], bad = [];
  if (!none.none) for (const b of topBullets(text)) {
    const a = /^Assumes:\s*(.*)$/i.exec(b), r = /^Risk:\s*(.*)$/i.exec(b);
    if (a) { const c = /^(.*?)\s*\((not checked|checked:\s*(.+?))\)\s*\.?$/i.exec(a[1]); if (c && c[1]) assumptions.push({text: c[1], checked: !/^not checked$/i.test(c[2]), how: c[3] ?? ''}); else bad.push(`"${quote(b)}" does not end with "(checked: <how>)" or "(not checked)"`); }
    else if (r) { const at = r[1].search(/→|->/), cause = at < 0 ? '' : r[1].slice(0, at).trim(), limit = at < 0 ? '' : r[1].slice(at).replace(/^(→|->)\s*/, '').trim(); if (cause && limit) risks.push({text: cause, limit}); else bad.push(`"${quote(b)}" has no "→ <what limits the damage>"`); }
    else bad.push(`"${quote(b)}" starts with neither "Assumes:" nor "Risk:"`);
  }
  return {none: none.none, reason: none.reason, assumptions, risks, bad, filled: none.filled};
}
const parseDecisions = text => splitSections(text, '###').map(d => { const b = bullets(d.lines); return {title: d.heading.trim(), choice: byLabel(b, 'Choice'), why: byLabel(b, 'Why'), rejected: byLabel(b, 'Rejected'), ask: byLabel(b, 'Ask'), hasAsk: b.some(x => x.label.toLowerCase() === 'ask')}; });

const STEP = /^- (\d+)\.(\d+)[ \t]+(.*)$/, FILE_PART = /^(new:[ \t]*)?`?(new:[ \t]*)?([^\s`:()]+)`?(?:[ \t]*\([^)]*\))?[ \t]*:[ \t]*(.*)$/s;
function parseStep(line) {
  const m = STEP.exec(line), rest = m[3].trim();
  if (/^\(no file\)/i.test(rest)) return {n: Number(m[1]), m: Number(m[2]), file: null, isNew: false, noFile: true, text: rest.replace(/^\(no file\)[ \t]*:?[ \t]*/i, '')};
  const f = FILE_PART.exec(rest);
  return {n: Number(m[1]), m: Number(m[2]), file: f && PATH.test(f[3]) ? f[3].replace(/^\.\//, '') : null, isNew: !!(f && (f[1] || f[2])), noFile: false, text: f ? f[4].trim() : rest};
}
const TASK_LABEL = /^(Realizes|Write|Read|Actions|Proof|Verify|Where|Profile):[ \t]*(.*)$/;
const pathEntries = text => [...String(text ?? '').matchAll(/`([^`]+)`/g)].map(m => { const raw = m[1].trim(), isNew = /^new:\s*/i.test(raw); return {path: raw.replace(/^new:\s*/i, '').trim().replace(/^\.\//, ''), isNew, raw}; });
const parseVerify = text => { const m = /^`?([a-z]+)`?$/i.exec(collapse(text)); return m && VERIFY_MODES.includes(m[1].toLowerCase()) ? m[1].toLowerCase() : null; };
function parseProof(text) {
  const t = String(text ?? '').trim(), spans = [...t.matchAll(/`([^`]+)`/g)];
  if (!spans.length) return {command: '', expected: collapse(t), spans: 0};
  const first = spans[0], cmdSpans = spans.filter((m, i) => i === 0 || !/\b(?:prints?|outputs?|returns?|shows?|produces?)\s*$/i.test(t.slice(0, m.index)));
  return {command: first[1].trim(), expected: collapse(`${t.slice(0, first.index)} ${t.slice(first.index + first[0].length)}`), spans: cmdSpans.length};
}
export function assignmentOf(task, {actions = []} = {}) {
  const t = task ?? {}, paths = v => (Array.isArray(v) ? v.map(x => (x && typeof x === 'object' ? x.path : x)) : []);
  return {task: t.n, warmAnchor: parseWarmAnchor(t.where), title: t.title ?? '', write: paths(t.write), read: paths(t.readPaths ?? t.read), verify: t.verify || (t.proofCommand ? 'command' : null), proof: {command: t.proofCommand || null, expected: t.proofExpected || null}, actions: [...(actions ?? [])]};
}
const parseProfileLine = text => { const t = String(text ?? '').trim(); if (!t) return null; const m = /^([^:\s]+)\s*(?::\s*(.*))?$/.exec(t); return m ? {name: m[1], reason: (m[2] ?? '').trim()} : {name: t, reason: ''}; };
const actionsOfTask = text => startsNone(text) ? [] : String(text ?? '').split(/;|\n/).map(collapse).filter(Boolean);
const actionsOfMeaning = text => parseNoneSection(text).none ? [] : topBullets(text);

function parseTask(b) {
  const m = /^(\S+?)\.\s*(.*)$/.exec(b.title), labels = {}, steps = []; let cur = null;
  for (const l of b.lines) {
    const lm = TASK_LABEL.exec(l);
    if (lm) cur = labels[lm[1].toLowerCase()] = [lm[2].trim()];
    else if (STEP.test(l)) cur = steps[steps.push([l.trim()]) - 1];
    else if (!l.trim() || /^[-*] /.test(l)) cur = null;
    else if (cur) cur.push(l.trim());
  }
  const lines = steps.map(s => s.join(' ')), actionsText = (labels.actions ?? []).join('\n'), readText = (labels.read ?? []).join('\n'), writeText = (labels.write ?? []).join('\n'), verifyText = (labels.verify ?? []).join(' '), fresh = 'write' in labels || 'verify' in labels, proof = parseProof((labels.proof ?? []).join('\n'));
  return {n: /^\d+$/.test(m[1]) ? Number(m[1]) : null, title: m[2].trim(), realizes: (labels.realizes ?? []).join('\n'), read: readText, readText, readPaths: fresh ? pathEntries(readText) : null, write: fresh ? pathEntries(writeText) : undefined, writeText, verify: parseVerify(verifyText), verifyText, hasVerify: 'verify' in labels, fresh, actionsText, actions: actionsOfTask(actionsText), proof: (labels.proof ?? []).join('\n'), proofCommand: proof.command, proofExpected: proof.expected, proofSpans: proof.spans, where: (labels.where ?? []).join('\n'), profile: parseProfileLine((labels.profile ?? []).join(' ')), steps: lines.map(parseStep), stepsText: lines.join('\n')};
}

const partWord = w => { const p = w.replace(/^\.\//, ''); return p.endsWith('/') ? /^[\w.@-]+(?:\/[\w.@-]+)*\/$/.test(p) : PATH.test(p); };
function parseParts(text) {
  const bs = topBullets(text), parts = [];
  for (const b of bs) if (!/^(?:\*\*)?(?:Evidence read|Existing-Surface Check|Saved result):/i.test(b)) for (const m of b.matchAll(/`([^`]+)`/g)) {
    const fresh = /^\s*new:/i.test(m[1]) || /\bnew:\s*$/i.test(b.slice(0, m.index));
    const words = m[1].replace(/^\s*new:/i, '').trim().split(/\s+/).filter(Boolean);
    if (words.length > 1 && !words.every(partWord)) continue;
    for (const w of words) { const p = w.replace(/^\.\//, ''); if (/^[\w.@-]+(?:\/[\w.@-]*)*$/.test(p)) parts.push({path: p.replace(/\/+$/, ''), folder: p.endsWith('/'), isNew: fresh}); }
  }
  return {parts, bullets: bs};
}

function parseRating(head, label) {
  const m = new RegExp(`^${label}:[ \\t]*([^\\n]*(?:\\n[ \\t]+\\S[^\\n]*)*)`, 'm').exec(head);
  if (!m) return {line: '', rating: '', reason: '', guess: false};
  const line = collapse(m[1]), r = /^([^\s:·;,()]*)[ \t]*(\(first guess\))?[ \t]*(?:[:·;,—–-][ \t]*)?(.*)$/i.exec(line);
  return {line, rating: r[1].toLowerCase(), reason: r[3].trim(), guess: Boolean(r[2])};
}
// A Path line is only shown again with the ratings; the path itself follows from the ratings (workflow R2).
function parseRatings(head) {
  const path = {line: collapse(/^Path:[ \t]*([^\n]*(?:\n[ \t]+\S[^\n]*)*)/m.exec(head)?.[1] ?? '')};
  const out = {risk: parseRating(head, 'Risk'), openness: parseRating(head, 'Openness'), reach: parseRating(head, 'Reach'), path};
  return {...out, present: FACTORS.some(f => out[f].line !== '')};
}
export const isDue = (when, holds) => !when || !holds || String(when).split(/\s+or\s+/).some(w => holds[w.trim()] === true);

function parseExecutionExceptions(text) {
  const raw = String(text ?? '').trim(); if (!raw) return {present: false, none: true, text: '', bullets: []};
  const body = raw.replace(/^## Execution exceptions[ \t]*\n?/i, '').trim(), list = topBullets(body), none = !body || startsNone(list[0] ?? body);
  return {present: true, none, text: body, bullets: none ? [] : list};
}
function parseDeliverySection(text) {
  const raw = String(text ?? '').trim(); if (!raw) return null;
  const secs = splitSections(raw, '##'), find = re => textOf(secs.find(s => re.test(s.heading)));
  return {present: true, diffSummary: find(/^Diff summary$/i), proved: find(/^What the agent proved$/i), loosened: find(/^Loosened tests and rules$/i), fixProofs: find(/^Proof of fixes$/i), humanAcceptance: find(/^Human acceptance$/i), followUpsRaised: find(/^Follow-ups raised$/i), whatAcceptanceDoes: find(/^What acceptance does$/i)};
}

function assemblePlan({sections, blocks, intent = null, intentActionsRaw = '', intentHash = null, barePlanHeading = false, exceptionsText = null, delivery = null, ratings, capabilities = []}) {
  const meaning = {...(ratings.present ? {Risk: ratings.risk.line, Openness: ratings.openness.line, Reach: ratings.reach.line, ...(ratings.path.line ? {Path: ratings.path.line} : {})} : {})};
  for (const s of sections) meaning[s.heading] = s.lines.join('\n').trim();
  const M = label => partOf(meaning, label);
  const researchSection = M('Research relied on'), research = firstBullet(researchSection.split('\n')) || researchSection;
  const body = b => b.lines.join('\n').trim(), find = re => blocks.find(b => re.test(b.title)), tests = find(/^tests$/i), docs = find(/^documentation$/i);
  return {
    barePlanHeading, intentHash, capabilities, intent, meaning,
    alternatives: topBullets(M('Simpler alternatives considered')), risks: parseRisks(M('Risks and assumptions')), decisions: parseDecisions(M('Decisions')),
    affected: parseParts(M('Parts affected')),
    actions: actionsOfMeaning(M(ACTIONS_LABEL) || intentActionsRaw), executionExceptions: parseExecutionExceptions(exceptionsText ?? M('Execution exceptions')),
    ratings, research: {none: startsNone(research), cited: [...new Set([...researchSection.matchAll(/#(\d+)/g)].map(m => Number(m[1])))]},
    tests: parseNoneSection(tests ? body(tests) : ''), documentation: parseNoneSection(docs ? body(docs) : ''),
    tasks: blocks.filter(b => b !== tests && b !== docs && /^(\S+?)\.\s*/.test(b.title)).map(parseTask), delivery,
  };
}

const EMPTY_PLAN = () => ({barePlanHeading: false, intentHash: null, capabilities: [], intent: null, meaning: {}, alternatives: [], risks: parseRisks(''), decisions: [], affected: {parts: [], bullets: []}, actions: [], executionExceptions: parseExecutionExceptions(''), ratings: parseRatings(''), research: {none: false, cited: []}, tests: parseNoneSection(''), documentation: parseNoneSection(''), tasks: [], delivery: null});

// A plan is the `# Plan` part of a change.md; any other text parses as an empty plan.
export function parsePlan(text) {
  try {
    text = dropInstructionLines(String(text ?? '').replace(/\r\n/g, '\n'));
    if (!isChangeFormat(text)) return EMPTY_PLAN();
    const s = parseChangeSections(text), intentSecs = splitSections(s.intent, '##'), fi = re => textOf(intentSecs.find(x => re.test(x.heading)));
    const ratingsText = fi(/^Ratings & models$/i) || s.intent, capabilities = parseCapabilities(fi(/^Capability deltas$/i));
    const intentActionsRaw = fi(new RegExp(`^${ACTIONS_LABEL}$`, 'i'));
    const intent = {status: /^Status:[ \t]*(\S+)/m.exec(s.intent)?.[1] ?? '', purpose: fi(/^Purpose$/i), ratingsAndModels: fi(/^Ratings & models$/i), models: collapse(/^Models:[ \t]*(.*)$/m.exec(ratingsText)?.[1] ?? ''), whatChanges: fi(/^What changes$/i), definitionOfDone: fi(/^Definition of Done$/i), notIncluded: fi(/^Not included$/i), dependsOn: dependsTokens(fi(/^Depends on$/i)), dependsNone: startsNone(fi(/^Depends on$/i)), dependsLoose: dependsLoose(fi(/^Depends on$/i)), capabilityDeltas: fi(/^Capability deltas$/i), actions: actionsOfMeaning(intentActionsRaw), followUps: fi(/^Follow-ups taken up$/i), strategy: fi(/^Strategy check$/i), design: fi(/^Design$/i), removals: intentSecs.filter(x => /^Removals$/i.test(x.heading)).map(textOf).join('\n'), removalsLate: ((r, t) => t >= 0 && r > t)(intentSecs.findLastIndex(x => /^Removals$/i.test(x.heading)), intentSecs.findIndex(x => /^Target shape$/i.test(x.heading))), targetShape: fi(/^Target shape$/i), tests: fi(/^Tests$/i)};
    return assemblePlan({sections: splitSections(s.plan.meaning, '##'), blocks: splitSections(s.plan.tasks, '###').map(x => ({title: x.heading.trim(), lines: x.lines})), intent, intentActionsRaw, intentHash: s.intent.trim() ? hashSections(text).intent : null, barePlanHeading: /^# Plan[ \t]*$/m.test(s.plan.meaning), exceptionsText: s.plan.exceptions, delivery: parseDeliverySection(s.delivery), ratings: parseRatings(ratingsText), capabilities});
  } catch {
    return EMPTY_PLAN();
  }
}

const safePath = p => typeof p === 'string' && /^[\w.@-]+(?:\/[\w.@-]+)*\/?$/.test(p) && !/(?:^|\/)\.{1,2}(?:\/|$)/.test(p);
export const pathIn = (path, grants) => safePath(path) && !isUnwritable(path) && (grants ?? []).some(g => safePath(g) && (path === g || (g.endsWith('/') && path.startsWith(g))));

// Write and Read are advisory (workflow R3): a task stops only for a Proof with no command or review description; other format gaps are notes.
function taskProofGaps(t) {
  const stop = [], note = [], vt = String(t.verifyText ?? '').trim(), mode = t.verify || 'command', proof = String(t.proof ?? '').trim();
  if (!t.verify) note.push(`${vt ? `Verify is "${quote(vt)}"; it is one of` : 'Verify is missing or empty; write one of'} ${VERIFY_MODES.join(', ')}; read as command`);
  if (mode === 'observation') { if (!proof) stop.push('Proof of an observation task gives no review description; say what the reviewer checks'); }
  else if (!(mode === 'structural' && startsNone(proof))) {
    if (!commandsFor(proof).length) stop.push(`Proof of a ${mode} task gives no command the kit can run: start it with the command in backticks, with at least one argument (a single word such as \`make\`, or a file path alone, is read as text), then the expected result`);
    else if ((t.proofSpans ?? 0) > 1) note.push(`Proof of a ${mode} task holds more than one command; write one command and its expected result`);
    else if (!String(t.proofExpected ?? '').trim()) note.push(`Proof of a ${mode} task gives no expected result; say what the command should show`);
  }
  return {stop, note};
}

export function planWarnings(plan, gatesConfig = null) {
  const out = [], p = plan ?? {}, known = [...requirementNames(p.capabilities), ...REALIZABLE], alternatives = (p.alternatives ?? []).length;  out.push(...(p.decisions ?? []).filter(d => !d.rejected.trim()).map(d => `Decisions: "${d.title}" has no Rejected`));
  if (alternatives > 3) out.push(`Simpler alternatives considered: holds ${alternatives} bullets; one to three`); out.push(...(p.risks?.bad ?? []).map(b => `Risks and assumptions: ${b}`));
  if (gatesConfig && p.ratings?.present && !isAllLowUnprotected(planScope(p), gatesConfig) && !codeSizeOf(p.meaning?.['Executive summary'])) out.push('Executive summary: no "- Code size:" bullet; give the expected growth of code and tests');
  if (p.documentation && !p.documentation.filled && !(gatesConfig && isAllLowUnprotected(planScope(p), gatesConfig))) out.push('Documentation: not filled (the section holds no bullet)');
  for (const t of p.tasks ?? []) {
    const who = `task ${t.n ?? '?'}`, files = (t.write ?? []).map(x => typeof x === 'string' ? x : x.path), writes = files.length, steps = (t.steps ?? []).length;
    if (writes > 4) out.push(`${who}: Write lists ${writes} files (more than 4); consider splitting into smaller tasks`);
    if (steps > 5) out.push(`${who}: ${steps} steps (more than 5); consider splitting into smaller tasks`);
    const dirs = new Set(files.map(x => String(x).split('/').slice(0, -1).join('/')));
    if (t.profile?.name === 'executor' && writes >= 4 && dirs.size >= 2) out.push(`${who}: Write lists ${writes} files across ${dirs.size} directories on executor; consider strong-executor or splitting`);
    // A search that finds nothing exits 1, so an empty result passes only when the Proof says so.
    const cmd = String(t.proofCommand ?? '').trim(), proofText = String(t.proof ?? '');
    if (/^(?:rg|grep)\b/.test(cmd) && /\b(?:finds?\s+nothing|no\s+match(?:es)?|matches?\s+nothing)\b/i.test(proofText) && !/\bexits?\s+1\b/i.test(proofText)) out.push(`${who}: Proof runs \`${cmd}\` and expects no match; add "exits 1" so an empty result is a stated pass`);
    out.push(...taskProofGaps(t).note.map(x => `${who}: ${x}`));
    const miss = realizesOf(t.realizes).filter(n => !known.includes(n));
    if (miss.length) out.push(`${who}: Realizes names ${miss.map(n => `"${quote(n)}"`).join(', ')}, which ${miss.length === 1 ? 'is' : 'are'} not a requirement of the change; copy exactly, separated by semicolons: ${known.join('; ')}`);
    (t.steps ?? []).forEach((s, i) => {
      if (s.n !== t.n || s.m !== i + 1) out.push(`${who}: step ${s.n}.${s.m} should be numbered ${t.n ?? '?'}.${i + 1}`);
      if (!s.file && !s.noFile) out.push(`${who}: step ${s.n}.${s.m} names no file; give the file's path, or write "(no file)" when the step has none`);
    });
    if (mixedTask(files, gatesConfig)) out.push(`${who}: Write mixes agent instructions and other files; consider a task of their own for the instructions, on a planner tier`);
  }
  return out;
}

const writePathsOf = task => (task?.write ?? []).map(x => typeof x === 'string' ? x : x.path);
const isHereTask = task => /^here\b/i.test(String(task?.where ?? '').trim());
export function effectiveTaskProfile(task, {ratings = null, gatesConfig = null} = {}) {
  if (task?.profile) return task.profile;
  return !isHereTask(task) && gatesConfig && instructionTask(writePathsOf(task), gatesConfig)
    ? {name: `${pickTier(ratings).tier}.planner`, reason: 'default for instruction-only task', defaulted: true} : null;
}
function floorReasons({tasks, verify, ratings, execution, gatesConfig}) {
  const risk = RATINGS.includes(ratings?.risk) ? ratings.risk : 'high', ex = gatesConfig.thresholds.execution;
  return [risk === 'high' && 'risk is high', ex.inContextRequireUnprotected && execution.protected && 'touches a protected surface',
    tasks.length >= ex.loopMinTasks && `plan has ${tasks.length} tasks (loop floor is ${ex.loopMinTasks})`,
    verify !== ex.inContextVerify && `verify mode is ${verify} (requires ${ex.inContextVerify})`].filter(Boolean);
}
export function checkPlan(plan, {research = null, placeholders = [], forAsk = false, due = null, format = undefined, gatesConfig = null, ceiling = null, kitSource = false} = {}) {
  const out = [], p = plan ?? {}, rated = Boolean(p.ratings?.present);
  const fmt = isPlanFormat(format) ? format : format === undefined ? ((p.tasks ?? []).some(t => t.hasVerify || t.fresh) ? PLAN_FORMAT : null) : null;
  if (!p.barePlanHeading) out.push('the change has no # Plan section'); out.push(...deltaProblems(p.capabilities ?? []));
  const meaning = p.meaning ?? {}, M = label => partOf(meaning, label);
  const {files, ratings, capabilityDeltas} = planScope(p), ultraLight = gatesConfig && isAllLowUnprotected({files, ratings, capabilityDeltas}, gatesConfig);
  if (ultraLight && !p.intentHash) out.push('Plan: # Intent hash is missing');
  const present = new Set();
  for (const label of (ultraLight ? ['Executive summary', 'Parts affected'] : due ?? [...MEANING_LABELS, 'Parts affected']).filter(l => l !== ACTIONS_LABEL).concat(forAsk ? [ACTIONS_LABEL] : [])) {
    if (!M(label).trim()) out.push(`Meaning: "${label}" is missing or empty`); else present.add(label);
  }
  for (const [label, v] of Object.entries(meaning)) hasPlaceholder(`Meaning: "${label}"`, v, out, placeholders);
  hasPlaceholder('Tests', p.tests?.text, out, placeholders);
  hasPlaceholder('Documentation', p.documentation?.text, out, placeholders);
  if (present.has('Decisions')) for (const d of p.decisions ?? []) {
    for (const [k, v] of [['Choice', d.choice], ['Why', d.why]]) if (!v.trim()) out.push(`Decisions: "${d.title}" has no ${k}`);
    if (d.hasAsk && !d.ask.trim()) out.push(`Decisions: "${d.title}" has an empty Ask; write the question in the owner's words, or leave the line out`);
  }
  {
    const k = p.ratings ?? parseRatings('');
    for (const f of FACTORS) {
      const L = FACTOR_LABEL[f], r = k[f];
      if (!r.line) { out.push(`${L}: the line is missing; write "${L}: <${RATINGS.join(' | ')}>: <the reason>"`); continue; }
      if (!RATINGS.includes(r.rating)) out.push(`${L}: the rating is ${r.rating ? `"${quote(r.rating)}"` : 'missing'}; it is one of ${RATINGS.join(', ')}`);
      if (!r.reason) out.push(`${L}: the reason is missing; say in one line why it is rated so`);
      if (forAsk && r.guess) out.push(`${L}: still marked as a first guess; make it firm before the ask`);
    }
  }
  if (present.has('Simpler alternatives considered')) {
    if (!(p.alternatives ?? []).length) out.push('Simpler alternatives considered: holds no bullet; give one to three simpler options, or one bullet saying this is the simplest way, and why');
  }
  if (present.has('Risks and assumptions')) {
    const k = p.risks ?? {none: false, assumptions: [], risks: [], bad: []};
    if (k.none) { if (!k.reason) out.push('Risks and assumptions: "none" has no reason'); }
    else if (!k.assumptions.length && !k.risks.length && !k.bad.length) out.push('Risks and assumptions: holds no bullet; write "Assumes:" and "Risk:" bullets, or "none" with the reason');
  }
  if (present.has('Research relied on')) {
    const r = p.research ?? {none: false, cited: []};
    if (!r.none && !r.cited.length) out.push('Research relied on: neither "none" nor any #<n> entry');
    if (rated && !r.cited.length && follows(p).research !== 'repository') out.push('Research relied on: the ratings take research beyond the repository, so it must cite a research entry (#<n>); "none" is not enough');
    for (const n of r.cited) { const e = (research ?? []).find(x => x.entry === n); if (!e) out.push(`Research relied on: #${n} is not an entry of the research folder`); else if (e.kind === 'question') out.push(`Research relied on: #${n} is a question; cite the report or note that holds the finding`); }
  }
  for (const [label, s] of [['Tests', p.tests], ['Documentation', p.documentation]].filter(() => !ultraLight)) {
    if (!s || !s.filled) { if (label === 'Tests') out.push(`${label}: not filled (the section holds no bullet)`); }
    else if (s.none && !s.reason) out.push(`${label}: "none" has no reason`);
  }
  const tasks = p.tasks ?? [], nums = tasks.map(t => t.n);
  if (!tasks.length) out.push('the plan has no task');
  for (const n of new Set(nums.filter((x, i) => x !== null && nums.indexOf(x) !== i))) out.push(`Tasks: number ${n} is used twice`);
  if (tasks.length && nums.some((n, i) => n !== i + 1)) out.push(`Tasks: numbers must run 1, 2, 3… (found ${nums.map(n => n ?? '?').join(', ')})`);
  if (p.tests?.filled && !p.tests.none && !ultraLight) {
    const {items, bad} = plannedProofs(p.tests.text);
    out.push(...bad.map(b => `Tests: ${quote(b)} — each bullet reads "- V<n> [suite everyday | suite feature | suite live | one-off | inspect | owner] <behaviour> · <risk> · <proof and expected result> · task <n>", each id once`), ...items.filter(y => !nums.includes(y.task)).map(x => `Tests: V${x.id} names task ${x.task}, which the plan does not have`));
  }
  for (const t of tasks) {
    const who = `task ${t.n ?? '?'}`;
    for (const [k, v] of [['Realizes', t.realizes], ['Proof', t.proof], ['Where', t.where]]) if (!String(v ?? '').trim()) out.push(`${who}: ${k} is empty`);
    const writes = writePathsOf(t), here = isHereTask(t), instructions = !here && instructionTask(writes, gatesConfig), profile = effectiveTaskProfile(t, {ratings, gatesConfig});
    if (instructions && !isPlannerSlot(profile?.name)) out.push(`${who}: it writes only agent instructions, so name a planner tier: "Profile: <low|medium|high>.planner: <reason>"`);
    if (t.profile) {
      if (!TASK_SLOTS.includes(t.profile.name)) out.push(`${who}: the Profile line names "${t.profile.name}", which is not a slot; write "Profile: <slot>: <reason>" with one of ${TASK_SLOTS.join(', ')}`);
      else if (!t.profile.reason) out.push(`${who}: the Profile line gives no reason; write "Profile: ${t.profile.name}: <why this task is on it>"`);
      else if (ceiling && !here && !instructions) { const why = taskCeilingProblem({task: t.n, profile: t.profile.name, slots: ceiling.slots, exceptions: {...ceiling.exceptions, text: ceiling.exceptions?.text ?? p.executionExceptions?.text ?? ''}}); if (why) out.push(`${who}: ${why}`); }
    }
    if (!(t.steps ?? []).length) out.push(`${who}: no step; write each as "- ${t.n ?? '<n>'}.1 <file>: <what becomes true>"`);
    for (const s of t.steps ?? []) if (!s.text) out.push(`${who}: step ${s.n}.${s.m} does not say what becomes true`);
    const anchor = parseWarmAnchor(t.where);
    if (gatesConfig && here && !anchor) out.push(`${who}: Where: here needs a non-placeholder boundary`);
    const verify = t.verify || 'command', execution = gatesConfig ? evaluateTaskExecution({files: writes, taskCount: tasks.length, pendingCount: tasks.length, where: t.where ?? '', ratings, capabilityDeltas, verify}, gatesConfig) : null;
    if (execution && here && anchor && execution.mode !== 'in-context') out.push(`${who}: Where: here with a warm anchor cannot bypass the execution floor (${floorReasons({tasks, verify, ratings, execution, gatesConfig}).join('; ')}); write "Where: a worker"`);
    if (fmt && (format !== undefined || t.fresh)) out.push(...taskProofGaps(t).stop.map(x => `${who}: ${x}`));
    hasPlaceholder(who, [t.title, t.realizes, t.stepsText, t.actionsText, t.proof, t.where].join(' '), out, placeholders);
  }
  out.push(...planReasons(p, {gatesConfig, kitSource}));
  return out;
}

export const dueHeadings = (headings, whens, holds) => headings.filter(h => isDue(whens?.[h], holds));
export function pathsIn(line, slash) {
  const out = [];
  for (const m of String(line).matchAll(/`([^`]+)`/g)) {
    const fresh = /^\s*new:/i.test(m[1]) || /\bnew:\s*$/i.test(line.slice(0, m.index));
    for (const w of m[1].replace(/^\s*new:/i, '').split(/\s+/)) {
      const path = w.replace(/:\d+(-\d+)?$/, '');
      if (PATH.test(path) && (!slash || path.includes('/'))) out.push({path: path.replace(/^\.\//, ''), isNew: fresh});
    }
  }
  return out;
}

// ---- owner asks: the plan and the completion stop
const LOWER = (a, b) => RATINGS[Math.min(RATINGS.indexOf(a), RATINGS.indexOf(b))];

export const PLAN_YES = 'The plan is built and checked, and you are asked to accept it.', NO_ACTIONS = "None are needed beyond this change's own branch and the project's publishing setting.", ACTIONS_ONLY = 'Only the actions listed above are taken; any other stops the work and is asked about alone.', DECISIONS_HEAD = '### Decisions for you';

// The path the ratings give (workflow R2): the fast path for all-low unprotected work; isolation and plan review otherwise.
// `way` repeats `path` for callers that compare it before and after a rating change.
export function follows(input, gatesConfig) {
  const x = input ?? {}, snap = x.gateSnapshot ?? x, isPlan = x.ratings !== undefined, src = isPlan ? (x.ratings ?? {}) : x;
  const word = v => String(typeof v === 'object' && v !== null ? v.rating : v ?? '').toLowerCase();
  const rated = isPlan ? Boolean(src.present) : FACTORS.some(f => src[f] != null && src[f] !== '');
  const [risk, openness, reach] = FACTORS.map(f => RATINGS.includes(word(src[f])) ? word(src[f]) : 'high');
  const simple = rated && isAllLowUnprotected({...snap, ratings: {risk, openness, reach}}, gatesConfig), path = simple ? 'simple' : 'beyond';
  const research = rated ? {low: 'repository', middle: 'practice', high: 'alternatives'}[LOWER(openness, risk)] : 'as-today';
  const planReview = simple ? {due: false, level: null} : {due: true, level: rated && openness !== 'low' ? 'challenge' : 'review'};
  return {rated, path, way: path, planReview, research, freshDelivery: rated && risk === 'high', holds: {simple, beyond: !simple}};
}

const ratingLines = r => FACTORS.map(f => `- ${f[0].toUpperCase() + f.slice(1)}: ${r?.[f]?.rating || 'missing'}${r?.[f]?.reason ? `: ${r[f].reason}` : ''}`);
const afterYes = (plan, gatesConfig) => { const f = follows(plan, gatesConfig); return `After your yes: the plan is built and checked${f.freshDelivery ? ' by a fresh reviewer' : ''}, and you are asked to accept it.`; };

function workerMixLines(plan, slots = null, gatesConfig = null) {
  const tasks = (plan?.tasks ?? []).map(t => ({t, p: effectiveTaskProfile(t, {ratings: plan?.ratings, gatesConfig})})), execCount = tasks.filter(({p}) => p?.name === 'executor').length;
  const strongTasks = tasks.filter(({p}) => p?.name === 'strong-executor'), exceptions = tasks.filter(({p}) => p?.name && tierRank(p.name) >= 0);
  if (!execCount && !strongTasks.length && !exceptions.length) return [];
  return [...(execCount || strongTasks.length ? [`Workers: ${execCount} executor, ${strongTasks.length} strong-executor`] : []),
    ...strongTasks.map(({t, p}) => `- task ${t.n}: strong-executor — ${p.reason}`),
    ...exceptions.map(({t, p}) => { const s = slots?.[p.name]; return `- Exception: task ${t.n} on ${p.name}${s ? ` (${s.provider ?? 'unknown'}, ${s.model ?? 'unknown'}, ${s.thinking ?? 'default'})` : ''} — ${p.reason}`; })];
}

export function decisionsShown(plan) {
  const mine = (plan?.decisions ?? []).filter(d => String(d.ask ?? '').trim()), one = s => collapse(String(s ?? '').replace(/`/g, ''));
  const smaller = (plan?.alternatives ?? []).map(a => `- Smaller way weighed: ${one(a)}`), items = [...(smaller.length ? [['Build this plan, or a smaller one?', '- Recommended: this plan', ...smaller]] : []), ...mine.map(d => [one(d.ask), `- Recommended: ${one(d.choice)}`, `- Other options, not recommended: ${one(d.rejected)}`, `- Why: ${one(d.why)}`])];
  return items.length ? [[DECISIONS_HEAD, '', 'A yes to the plan takes the recommended choice of each; say which you want otherwise.', ...items.flatMap(([ask, ...lines], i) => ['', `**${i + 1}. ${ask}**`, '', ...lines])].join('\n')] : [];
}

// The Plan ask (workflow R1): what will be built, the ratings, the actions that need a yes, and the owner's choice.
export function planShown(plan, {slots = null, intentChanged = false, gatesConfig = null} = {}) {
  const part = label => { const t = partOf(plan?.meaning, label); return t ? ['', `### ${label}`, '', t] : []; }, rules = placementHighlight(plan);
  const mix = workerMixLines(plan, slots, gatesConfig), ex = plan?.executionExceptions;
  const how = ['### How it will be built', '', partOf(plan.meaning, 'Executive summary'), ...part('Expected lengths'), ...part('Not included'), ...part('Risks and assumptions'), ...(rules.length ? ['', '### Rules to notice', '', ...rules.map(r => r.raw)] : []),
    ...(!ex || ex.none || !ex.text?.trim() ? [] : ['', '### Execution exceptions', '', ex.text.trim()]), ...(mix.length ? ['', ...mix] : []), '',
    '### The ratings', '', ...ratingLines(plan.ratings), '', afterYes(plan, gatesConfig)].join('\n');
  const actions = (plan?.actions ?? []).map(a => collapse(String(a).replace(/`/g, ''))).filter(Boolean);
  return [...decisionsShown(plan), how,
    ['### Actions that need your yes', '', ...(actions.length ? actions.map((a, i) => `${i + 1}. ${a}`) : [NO_ACTIONS])].join('\n'),
    ['### If you say yes', '', `- ${PLAN_YES}`, ...(intentChanged ? ['- Your yes covers both the revised Intent and the Plan. Add --intent-only to approve the Intent alone.'] : []), `- ${ACTIONS_ONLY}`].join('\n'),
    ['### Your choice', '', '1. Approve and begin (recommended): the plan is built and checked, and you are asked to accept it.', '2. Revise: nothing is recorded; tell me what to change.', '3. Withdraw: the change is dropped and nothing is recorded.', '', 'Say yes to approve and begin.'].join('\n')].join('\n\n');
}

export const researchLine = look => `Research goes ${{repository: "as far as the repository and the project's own evidence", practice: "to the repository, the project's own evidence and the established practice outside it", alternatives: "to the repository, the project's own evidence, the options found outside it, and a look for a better way"}[follows({risk: look?.risk?.rating, openness: look?.openness?.rating, reach: look?.reach?.rating}).research]}.`;
export const phaseOneRatingsOf = record => record?.phaseOneRatings;
export const phaseOneRatingsLine = ratings => ['### Ratings for what starts now', '', ...ratingLines(ratings)].join('\n');
export function completionShown(spec = {}) {
  const delivery = spec.delivery ?? spec.plan?.delivery ?? {}, blocks = [];
  const diffSummary = String(spec.diffSummary ?? delivery.diffSummary ?? '').trim(), proved = String(spec.proved ?? delivery.proved ?? '').trim();
  if (diffSummary) blocks.push(`### Diff summary\n\n${diffSummary}`);
  if (proved) blocks.push(`### What the agent proved\n\n${proved}`);
  const rawAcceptance = spec.humanAcceptance ?? delivery.humanAcceptance ?? '';
  if (Array.isArray(rawAcceptance)) {
    const ownerOnly = rawAcceptance.filter(r => !r?.confirmedBy || String(r.confirmedBy).toLowerCase() === 'owner');
    if (ownerOnly.length) blocks.push(['### Human acceptance', '', ...ownerOnly.map((r, i) => typeof r === 'string' ? `${i + 1}. ${r}` : `${i + 1}. ${r.check ?? r.scenario ?? r.text}${r.expected ? ` — ${r.expected}` : ''}`)].join('\n'));
  } else if (String(rawAcceptance).trim()) blocks.push(`### Human acceptance\n\n${String(rawAcceptance).trim()}`);
  const followUps = spec.followUpsRaised ?? delivery.followUpsRaised ?? [];
  if (Array.isArray(followUps)) {
    const raised = followUps.filter(f => !f?.unrelated);
    if (raised.length) blocks.push(['### Follow-ups raised', '', ...raised.map(f => typeof f === 'string' ? `- ${f}` : `- ${f.id}${f.summary ? ` · ${collapse(f.summary)}` : ''}`)].join('\n'));
  } else if (String(followUps).trim() && !/^none$/i.test(String(followUps).trim())) blocks.push(`### Follow-ups raised\n\n${String(followUps).trim()}`);
  const acceptanceDoes = String(spec.whatAcceptanceDoes ?? delivery.whatAcceptanceDoes ?? '').trim();
  if (acceptanceDoes) blocks.push(`### What acceptance does\n\n${acceptanceDoes}`);
  return blocks.join('\n\n');
}
