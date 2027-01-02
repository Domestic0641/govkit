// Pure parsers and checks for requirements, a change's capability deltas, and plans. No I/O imports.
import {NAME, isUnwritable} from './paths.mjs';
import {collapse} from './target-core.mjs';
import {RATINGS, tierRank, pickTier} from './profiles.mjs';
import {parseChangeSections, hashSections} from './section-hash.mjs';
import {isAllLowUnprotected, parseWarmAnchor, instructionTask} from './gates-core.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {placementHighlight} from './reasons-core.mjs';
import {notWorthKeepingShown} from './refactor-tests-core.mjs';
import {PATH} from './proof-results.mjs'; export {PATH};
export const ACTIONS_LABEL = 'Actions that need a yes', FACTORS = ['risk', 'openness', 'reach'], PLAN_FORMAT = 'unified-1'; const PLAN_FORMATS = [PLAN_FORMAT];
export {RATINGS};
export const isPlanFormat = f => PLAN_FORMATS.includes(f);
export const VERIFY_MODES = ['command', 'structural', 'observation'];
export const startsNone = s => /^["“‘']?none\b/i.test(String(s ?? '').trim()), quote = s => (s.length > 50 ? `${s.slice(0, 47)}...` : s);
export const partOf = (meaning, label) => meaning?.[Object.keys(meaning ?? {}).find(k => k.toLowerCase() === label.toLowerCase())] ?? '';
const dupes = list => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];

export const planLevel = text => follows(parsePlan(text)).planReview.level ?? 'review';
const dropInstructionLines = text => String(text ?? '').split('\n').filter(l => l !== '>' && !l.startsWith('> ')).join('\n');
export const placeholdersOf = templateText => [...new Set(collapse(templateText).match(/<[^<>]+>/g) ?? [])];
export function placeholderIn(text, list) {
  if (!list?.length) return null;
  const full = collapse(text), outside = full.replace(/`[^`]*`/g, ' ');
  return list.find(span => (span.length < 12 ? outside : full).includes(span)) ?? null;
}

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
const scenarioText = s => [...s.when.map(w => `WHEN ${w}`), ...s.then.map(t => `THEN ${t}`)].join('; ');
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
const ASSUMES_RE = /^(.*?)\s*\((not checked|checked:\s*(.+?)|tried:\s*(.+?)|not checked:\s*(.+?))\)\s*\.?$/i;
const splitIfWrong = s => { const m = /^([\s\S]*?);\s*if wrong:\s*([\s\S]*)$/i.exec(s); return m ? [m[1].trim(), m[2].trim(), true] : [s, '', false]; };
const flag = (k, on) => on ? {[k]: true} : {};
function parseAssumption(body) {
  const c = ASSUMES_RE.exec(body), [text, ifWrong, has] = splitIfWrong(c ? c[1] : body);
  if (!c) return body.trim() ? {text, checked: false, how: '', ...(has ? {ifWrong} : {}), noEnding: true} : null;
  if (!c[1]) return null;
  return {text, checked: !/^not checked/i.test(c[2]), how: c[3] ?? c[4] ?? c[5] ?? '', ...flag('tried', c[4] !== undefined), ...flag('deferred', c[5] !== undefined), ...(has ? {ifWrong} : {})};
}
function parseRisks(text) {
  const none = parseNoneSection(text), assumptions = [], risks = [], bad = [];
  if (!none.none) for (const b of topBullets(text)) {
    const a = /^Assumes:\s*(.*)$/i.exec(b), r = /^Risk:\s*(.*)$/i.exec(b);
    if (a) { const parsed = parseAssumption(a[1]); if (parsed) assumptions.push(parsed); if (!parsed || (parsed.noEnding && !Object.hasOwn(parsed, 'ifWrong'))) bad.push(`"${quote(b)}" does not end with "(checked: <how>)" or "(not checked)"`); }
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
export function parseRatings(head) {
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

function parseIntentSection(intentRaw) {
  const intentSecs = splitSections(intentRaw, '##'), fi = re => textOf(intentSecs.find(x => re.test(x.heading)));
  const ratingsText = fi(/^Ratings & models$/i) || intentRaw, capabilities = parseCapabilities(fi(/^Capability deltas$/i));
  const intentActionsRaw = fi(new RegExp(`^${ACTIONS_LABEL}$`, 'i'));
  const removalsLate = ((r, t) => t >= 0 && r > t)(intentSecs.findLastIndex(x => /^Removals$/i.test(x.heading)), intentSecs.findIndex(x => /^Target shape$/i.test(x.heading)));
  const intent = {status: /^Status:[ \t]*(\S+)/m.exec(intentRaw)?.[1] ?? '', purpose: fi(/^Purpose$/i), ratingsAndModels: fi(/^Ratings & models$/i), models: collapse(/^Models:[ \t]*(.*)$/m.exec(ratingsText)?.[1] ?? ''), whatChanges: fi(/^What changes$/i), definitionOfDone: fi(/^Definition of Done$/i), notIncluded: fi(/^Not included$/i), dependsOn: dependsTokens(fi(/^Depends on$/i)), dependsNone: startsNone(fi(/^Depends on$/i)), dependsLoose: dependsLoose(fi(/^Depends on$/i)), capabilityDeltas: fi(/^Capability deltas$/i), actions: actionsOfMeaning(intentActionsRaw), followUps: fi(/^Follow-ups taken up$/i), strategy: fi(/^Strategy check$/i), design: fi(/^Design$/i), removals: intentSecs.filter(x => /^Removals$/i.test(x.heading)).map(textOf).join('\n'), removalsLate, targetShape: fi(/^Target shape$/i), tests: fi(/^Tests$/i)};
  return {intent, intentActionsRaw, ratings: parseRatings(ratingsText), capabilities};
}
function parsePlanUncached(text) {
  const norm = dropInstructionLines(String(text ?? '').replace(/\r\n/g, '\n'));
  if (!isChangeFormat(norm)) return EMPTY_PLAN();
  const s = parseChangeSections(norm), parsed = parseIntentSection(s.intent);
  return assemblePlan({sections: splitSections(s.plan.meaning, '##'), blocks: splitSections(s.plan.tasks, '###').map(x => ({title: x.heading.trim(), lines: x.lines})), ...parsed, intentHash: s.intent.trim() ? hashSections(norm).intent : null, barePlanHeading: /^# Plan[ \t]*$/m.test(s.plan.meaning), exceptionsText: s.plan.exceptions, delivery: parseDeliverySection(s.delivery)});
}
// A plan is the `# Plan` part of a change.md; any other text parses as an empty plan.
// Small read-only memo cache for recent plan texts; callers must treat cached plan objects as read-only.
const PLAN_CACHE = new Map();
export function parsePlan(text) {
  if (typeof text === 'string' && PLAN_CACHE.has(text)) return PLAN_CACHE.get(text);
  try {
    const value = parsePlanUncached(text);
    if (typeof text === 'string' && value.intent) { if (PLAN_CACHE.size >= 8) PLAN_CACHE.delete(PLAN_CACHE.keys().next().value); PLAN_CACHE.set(text, value); }
    return value;
  } catch { return EMPTY_PLAN(); }
}

const hasControl = p => [...p].some(c => { const n = c.charCodeAt(0); return n < 0x20 || n === 0x7f; });
const safePath = p => typeof p === 'string' && p.length > 0 && !p.startsWith('/') && !/^[A-Za-z]:/.test(p) && !p.includes('\\') && !hasControl(p) && !p.includes('//') && !/(?:^|\/)\.{1,2}(?:\/|$)/.test(p);
export const pathIn = (path, grants) => safePath(path) && !isUnwritable(path) && (grants ?? []).some(g => safePath(g) && (path === g || (g.endsWith('/') && path.startsWith(g))));

export const writePathsOf = task => (task?.write ?? []).map(x => typeof x === 'string' ? x : x.path);
export const isHereTask = task => /^here\b/i.test(String(task?.where ?? '').trim());
export function effectiveTaskProfile(task, {ratings = null, gatesConfig = null} = {}) {
  if (task?.profile) return task.profile;
  return !isHereTask(task) && gatesConfig && instructionTask(writePathsOf(task), gatesConfig)
    ? {name: `${pickTier(ratings).tier}.planner`, reason: 'default for instruction-only task', defaulted: true} : null;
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

export const NO_ACTIONS = "None are needed beyond this change's own branch and the project's publishing setting.", ACTIONS_ONLY = 'Only the actions listed above are taken; any other stops the work and is asked about alone.'; const PLAN_YES = 'The plan is built and checked, and you are asked to accept it.', DECISIONS_HEAD = '### Decisions for you';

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

export const decisionLines = d => { const o = s => collapse(String(s ?? '').replace(/`/g, '')); return [o(d.ask), `- Recommended: ${o(d.choice)}`, `- Other options, not recommended: ${o(d.rejected)}`, `- Why: ${o(d.why)}`]; };
export function decisionsShown(plan) {
  const mine = (plan?.decisions ?? []).filter(d => String(d.ask ?? '').trim()), smaller = (plan?.alternatives ?? []).map(a => `- Smaller way weighed: ${collapse(String(a ?? '').replace(/`/g, ''))}`), items = [...(smaller.length ? [['Build this plan, or a smaller one?', '- Recommended: this plan', ...smaller]] : []), ...mine.map(decisionLines)];
  return items.length ? [[DECISIONS_HEAD, '', 'A yes to the plan takes the recommended choice of each; say which you want otherwise.', ...items.flatMap(([ask, ...lines], i) => ['', `**${i + 1}. ${ask}**`, '', ...lines])].join('\n')] : [];
}

// The Plan ask (workflow R1): what will be built, the ratings, the actions that need a yes, and the owner's choice.
export function planShown(plan, {slots = null, intentChanged = false, gatesConfig = null} = {}) {
  const part = label => { const t = partOf(plan?.meaning, label); return t ? ['', `### ${label}`, '', t] : []; }, rules = placementHighlight(plan);
  const mix = workerMixLines(plan, slots, gatesConfig), ex = plan?.executionExceptions, nwk = notWorthKeepingShown(plan);
  const how = ['### How it will be built', '', partOf(plan.meaning, 'Executive summary'), ...part('Expected lengths'), ...part('Not included'), ...part('Risks and assumptions'), ...(rules.length ? ['', '### Rules to notice', '', ...rules.map(r => r.raw)] : []),
    ...(nwk.length ? ['', ...nwk] : []),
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
