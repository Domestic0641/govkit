// Pure checks requiring reasons at plan and delivery: placement, new code, suite cheaper:, loosening, dependencies, and until: marks.
import {CODE, parseTestsAdded} from './change-report-core.mjs';
import {UNTIL_RE, testCases, lineCases} from './test-moves-core.mjs';
import {isUnwritable} from './paths.mjs';
import {commandsFor} from './proof-results.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {hv} from './target-core.mjs';
import {parseFixProofs, fixProofProblems} from './finding-core.mjs';
import {parseTestsThatGo, hasListedTest} from './refactor-tests-core.mjs';

export const PLACE_KINDS = ['command', 'record', 'card', 'standard', 'rule', 'guide', 'always-on', 'cut'];
const PLACE_FMT = '- `<file>`: <rule> · <command | record | card | standard | rule | guide | always-on | cut> · <why no stronger or narrower place can hold it>';
const norm = p => String(p ?? '').replace(/\\/g, '/').replace(/^\.\//, '');

export function expectedPlace(file) {
  const p = norm(file);
  if (p.startsWith('govkit/cards/')) return 'card';
  if (p.startsWith('govkit/standards/')) return 'standard';
  if (p.startsWith('govkit/rules/')) return p === 'govkit/rules/always.md' ? 'always-on' : 'rule';
  if (p.startsWith('govkit/preamble/') || !p.includes('/')) return 'always-on';
  if (p.startsWith('govkit/records/')) return 'record';
  return 'guide';
}
export function isInstructionPath(file, list = []) {
  const p = norm(file), parts = p.split('/');
  return !parts.includes('..') && list.some(e => e.includes('/') ? (e.endsWith('/') ? p.startsWith(e) : p === e || p.startsWith(`${e}/`)) : parts.at(-1) === e);
}
export function parsePlacement(text) {
  const rows = [], bad = [];
  for (const line of String(text ?? '').split('\n').filter(l => /^- /.test(l))) {
    const m = /^- `([^`]+)`:\s*(.+?)\s*·\s*([^·]*?)\s*·\s*(.*?)\s*$/.exec(line);
    if (!m) bad.push(line);
    else rows.push({file: norm(m[1].trim()), rule: m[2].trim(), place: m[3].trim(), reason: m[4].trim(), raw: line});
  }
  return {rows, bad};
}
export function placementHighlight(plan) {
  return parsePlacement(plan?.meaning?.['Where each rule sits']).rows.filter(r => r.place === 'always-on' || /^could be stronger:/i.test(r.reason));
}
export function projectRulesLines(actionConfig) {
  return [...(actionConfig?.rules ?? []), ...(actionConfig?.read ?? [])].filter(Boolean);
}
export function projectRulesSection(actionConfig) {
  const lines = projectRulesLines(actionConfig);
  return lines.length ? ["## This project's own rules", '', ...lines.map(l => `- ${l}`)].join('\n') : '';
}

export function planReasons(plan, {gatesConfig = null, kitSource = false} = {}) {
  const out = [], p = plan ?? {};
  // New code files in Parts affected need a filled Existing-Surface Check line.
  const newCode = (p.affected?.parts ?? []).filter(x => x.isNew && !x.folder && CODE.test(x.path)).map(x => x.path);
  if (newCode.length && !/(?:^|-\s*)Existing-Surface Check:[ \t]*\S/mi.test(String(p.meaning?.['Parts affected'] ?? '')))
    out.push(`Parts affected: new code file(s) (${newCode.join(', ')}) need a filled "Existing-Surface Check: <outcome, terms searched, closest owner, why not extended>" line`);
  // Permanent suite tests need cheaper: before task <n>.
  if (p.tests?.filled && !p.tests.none) for (const item of plannedProofs(p.tests.text).items) {
    if (item.kind.startsWith('suite ') && !item.cheaper?.trim())
      out.push(`Tests: V${item.id} (${item.kind}) needs "· cheaper: <why nothing cheaper catches it>" before "· task ${item.task}"`);
  }
  // Placement (kit source repository only).
  if (kitSource && gatesConfig) {
    const surfaces = gatesConfig.instructionSurfaces ?? [];
    const written = [...new Set((p.tasks ?? []).flatMap(t => (t.write ?? []).map(x => norm(typeof x === 'string' ? x : x.path))).filter(f => isInstructionPath(f, surfaces)))];
    const {rows, bad} = parsePlacement(p.meaning?.['Where each rule sits']);
    for (const line of bad) out.push(`Where each rule sits: malformed bullet "${line}"; write: ${PLACE_FMT}`);
    for (const r of rows) {
      if (!PLACE_KINDS.includes(r.place)) out.push(`Where each rule sits: \`${r.file}\` has unknown place "${r.place}"; write one of ${PLACE_KINDS.join(' | ')}: ${PLACE_FMT}`);
      else if (!r.reason) out.push(`Where each rule sits: \`${r.file}\` has no reason; write: ${PLACE_FMT}`);
      else if (r.place !== 'command' && r.place !== 'cut' && r.place !== expectedPlace(r.file)) out.push(`Where each rule sits: \`${r.file}\` is placed as "${r.place}", expected "${expectedPlace(r.file)}" (or command / cut); write: ${PLACE_FMT}`);
    }
    const covered = new Set(rows.map(r => r.file));
    for (const f of written) if (!covered.has(f)) out.push(`Where each rule sits: instruction file \`${f}\` has no bullet; write: ${PLACE_FMT}`);
  }
  for (const t of p.tasks ?? []) {
    if (/^\s*here\b/i.test(t.where ?? '')) continue;
    for (const w of t.write ?? []) {
      const f = norm(typeof w === 'string' ? w : w.path);
      if (isUnwritable(f)) out.push(`task ${t.n}: a worker cannot write \`${f}\` (nothing under .git, .govkit, items/ or plans/); leave it out. A worker reports its results under ## Proof observed, which the command files`);
    }
  }
  return out;
}

const PROOF_PATH = /^[\w.@-]+(?:\/[\w.@-]+)+\.[A-Za-z][A-Za-z0-9]*$/;
const markedNew = (f, created) => created.has(f) || [...created].some(c => f.startsWith(c.endsWith('/') ? c : `${c}/`));
const proofWords = t => t.verify === 'observation' ? [] : [...new Set(commandsFor(t.proof).flatMap(c => c.command.split(/\s+/).map(norm)).filter(w => PROOF_PATH.test(w)))];
export function missingProofFiles(plan, isThere) {
  const created = new Set((plan?.tasks ?? []).flatMap(t => (t.write ?? []).filter(w => w?.isNew).map(w => norm(w.path))));
  return (plan?.tasks ?? []).flatMap(t => proofWords(t).filter(f => !markedNew(f, created) && !isThere(f))
    .map(f => `task ${t.n}: Proof names \`${f}\`, which does not exist and which no task marks \`new:\`; name the right file, or mark it \`new:\` in the Write list of the task that creates it`));
}

const isUntilSkip = (s, testFiles) => { const ls = String(testFiles?.[s.path] ?? '').split('\n'); return UNTIL_RE.test(ls[s.line - 1] ?? s.text ?? '') || (s.line >= 2 && UNTIL_RE.test(ls[s.line - 2] ?? '')); };
const wholeToGo = plan => parseTestsThatGo(plan).items.filter(x => !x.caseName);
function loosenedReasons(plan, toGo = []) {
  const text = String(plan?.delivery?.loosened ?? ''), map = new Map(), fileGone = new Map();
  for (const line of text.split('\n').filter(l => /^- /.test(l))) {
    const m = /^- `([^`]+)`:\s*(\S.*?)\s*$/.exec(line);
    if (m) { const k = norm(m[1].trim()), v = m[2].trim(); map.set(k, v); const g = /^gone:\s*(\S[\s\S]*)$/i.exec(v); if (g) fileGone.set(k, g[1].trim()); }
  }
  const planned = toGo.map(x => `- \`${norm(x.file)}\` › ${x.name}: ${x.replacedBy ? `replaced by \`${norm(x.replacedBy.file)}\` › ${x.replacedBy.name}` : `gone: ${x.gone}`}`).join('\n');
  return {map, fileGone, text: `\n${text}${planned ? `\n${planned}` : ''}`};
}
function testAnswer(raw, file, name) {
  const needle = `\n- \`${file}\` › ${name}: `;
  let first = null, from = 0;
  for (;;) {
    const i = raw.indexOf(needle, from);
    if (i < 0) return first;
    const start = i + needle.length, next = raw.indexOf('\n- ', start);
    const ans = (next < 0 ? raw.slice(start) : raw.slice(start, next)).trim();
    if (/^(?:gone:\s*\S|replaced by `[^`]+` › \S)/i.test(ans)) return ans;
    if (first === null) first = ans;
    from = start;
  }
}
// Looks tests up by file and name; `casesOf` gives undefined for a file that is not there and null for one that cannot be read.
function testLookup(testFiles) {
  const files = testFiles ?? {}, cases = new Map();
  const casesOf = p => (cases.has(p) || cases.set(p, Object.hasOwn(files, p) ? testCases(p, files[p]) : undefined), cases.get(p));
  const hasTest = (p, name) => {
    const c = casesOf(p);
    if (c === undefined) return false;
    return c === null ? String(files[p] ?? '').includes(name) : c.some(t => t.name === name);
  };
  // Whether every test of that name is skipped; false when none can be told.
  const allSkipped = (p, name) => {
    const same = (casesOf(p) ?? lineCases(files[p] ?? '')).filter(t => t.name === name);
    return same.length > 0 && same.every(t => t.skipped);
  };
  return {hasTest, allSkipped};
}
const isDone = e => hv(e, 'kind') === 'evidence' && /^done\b/i.test(hv(e, 'outcome'));
function recordedTests(e) {
  const body = /^## Proof observed\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e?.body ?? e?.raw ?? '')?.[1] ?? '', task = hv(e, 'task') || '?';
  return parseTestsAdded(body).flatMap(rec => rec.names.map(name => ({file: norm(rec.file), name, task})));
}
const lostOnBranch = facts => (facts?.losses ?? []).flatMap(l => (l.lost ?? []).map(name => ({file: norm(l.path), name, task: null})));
const listedIn = (testFiles, x) => { const nf = norm(x.file); return Object.hasOwn(testFiles ?? {}, nf) && hasListedTest(testFiles[nf], x.name, testCases(nf, testFiles[nf])); };
// The tests of the default branch that are lost, gone planned ones, then the recorded ones that are in no place; each once.
function droppedTests({facts, testFiles, evidence, toGo = []}) {
  const changed = [...new Set((facts?.changed ?? []).map(norm))], lookup = testLookup(testFiles), byKey = new Map();
  const add = d => { const key = `${d.file}\0${d.name}`; if (!byKey.has(key)) byKey.set(key, d); };
  const isThere = d => [d.file, ...changed].some(p => lookup.hasTest(p, d.name));
  lostOnBranch(facts).forEach(add);
  for (const x of toGo) if (!listedIn(testFiles, x)) add({file: norm(x.file), name: x.name, task: null});
  for (const d of (evidence ?? []).filter(isDone).flatMap(recordedTests)) if (!isThere(d)) add(d);
  return {dropped: [...byKey.values()], lookup};
}
function judgeReplacement(ans, {hasTest, allSkipped}) {
  const rep = /^replaced by `([^`]+)` › ([\s\S]+)$/i.exec(ans);
  if (!rep) return {ok: false, why: 'needs `replaced by `<file>` › <test>` or `gone: <reason>`'};
  const file = norm(rep[1]), name = rep[2].trim(), shown = `\`${file}\` › ${name}`;
  if (!hasTest(file, name)) return {ok: false, why: `names replacement ${shown}, which is not there`};
  if (allSkipped(file, name)) return {ok: false, why: `names replacement ${shown}, which is skipped`};
  return {ok: true, shown: `replaced by ${shown}`};
}
function judgeAnswer(d, {fileGone, text}, {lookup}) {
  const own = r => r.ok ? {ok: true, shown: `\`${d.file}\` › ${d.name}: ${r.shown}`} : r;
  if (fileGone.has(d.file)) return own({ok: true, shown: `gone: ${fileGone.get(d.file)}`});
  const ans = testAnswer(text, d.file, d.name);
  if (ans === null) return {ok: false, why: 'is gone with no answer'};
  const gone = /^gone:\s*(\S[\s\S]*)$/i.exec(ans);
  return own(gone ? {ok: true, shown: `gone: ${gone[1].trim()}`} : judgeReplacement(ans, lookup));
}
export function replacedOrGoneLine({plan = null, facts = null, testFiles = {}, evidence = []} = {}) {
  const toGo = wholeToGo(plan), found = droppedTests({facts, testFiles, evidence, toGo}), answers = loosenedReasons(plan, toGo);
  const items = found.dropped.map(d => judgeAnswer(d, answers, found)).filter(r => r.ok).map(r => r.shown);
  return items.length ? `- Tests replaced or gone: ${items.join('; ')}` : '';
}

const normAct = s => String(s ?? '').replace(/`/g, '').replace(/\s+/g, ' ').trim().replace(/\.$/, '').toLowerCase();
// Each action written, bulleted, numbered or plain; an indented line with no marker goes on with the item above it.
function actionLines(e) {
  const out = [], body = /^## Actions that needed a yes\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(e?.body ?? e?.raw ?? '')?.[1] ?? '';
  let began = false;
  for (const l of body.split('\n').filter(x => x.trim() && !/^\s*>/.test(x))) {
    const marker = /^\s*(?:[-*+]|\d+[.)])\s+/.exec(l)?.[0] ?? '';
    if (began && !marker && /^\s/.test(l)) continue;
    began = true; out.push(l.slice(marker.length).trim());
  }
  return out.filter(l => !/^(?:none|not applicable)\b|^no\.?$/i.test(l));
}
export function deliveryReasons({plan = null, planText = '', facts = null, testFiles = {}, today = '', changeName = '', gatesConfig = null, kitSource = false, evidence = [], fixIds = []} = {}) {
  const out = [], f = facts ?? {changed: [], newDeps: [], loosened: [], ruleFiles: [], skips: []};
  if (fixIds.length) out.push(...fixProofProblems(fixIds, parseFixProofs(plan?.delivery?.fixProofs ?? '')));
  // 1. Loosened tests and changed/silenced rule files need a reason under # Delivery / ## Loosened tests and rules.
  const toGo = wholeToGo(plan), answers = loosenedReasons(plan, toGo), lossBy = new Map((f.losses ?? []).map(l => [norm(l.path), l])), rules = new Set((f.ruleFiles ?? []).map(norm));
  for (const file of new Set([...(f.loosened ?? []), ...(f.ruleFiles ?? [])])) {
    const nf = norm(file), l = lossBy.get(nf);
    if (l && !l.changed?.length && !l.checks?.length && !rules.has(nf) && !(f.skips ?? []).some(s => norm(s.path) === nf && !s.permanent && !isUntilSkip(s, testFiles))) continue;
    if (!answers.map.has(nf)) out.push(`Loosened tests and rules: \`${file}\` needs a reason under # Delivery, in ## Loosened tests and rules: - \`${file}\`: <what makes it right>`);
  }
  // 1b. Every lost or dropped recorded test needs a valid replacement or gone: reason.
  const found = droppedTests({facts: f, testFiles, evidence, toGo});
  for (const x of toGo) if (listedIn(testFiles, x)) out.push(`Tests that go: \`${norm(x.file)}\` › ${x.name} is still in \`${norm(x.file)}\`; remove it, or change the plan with the owner's yes`);
  for (const d of found.dropped) {
    const r = judgeAnswer(d, answers, found);
    if (!r.ok) out.push(`\`${d.file}\` › ${d.name}${d.task ? ` (recorded by task ${d.task})` : ''} ${r.why}; fill in ## Loosened tests and rules: - \`${d.file}\` › ${d.name}: replaced by \`<file>\` › <test> (or, after the name, gone: <why what it protected is gone>)`);
  }
  // 2. Added dependencies must be named in the plan.
  const lower = String(planText ?? '').toLowerCase();
  for (const d of f.newDeps ?? []) {
    if (d.names?.length) for (const name of d.names) { if (!lower.includes(name.toLowerCase())) out.push(`New dependency "${name}" (${d.path}) is not named in the plan; name it in the plan with why it is needed`); }
    else if (d.changed && !lower.includes(d.path.toLowerCase())) out.push(`New dependency manifest \`${d.path}\` changed and is not named in the plan; name it in the plan`);
  }
  // 3. End points: expired or due until: marks across all tracked test files.
  for (const [path, text] of Object.entries(testFiles ?? {})) {
    const lines = String(text ?? '').split('\n');
    lines.forEach((line, i) => {
      const m = UNTIL_RE.exec(line); if (!m) return;
      const mark = m[2];
      if (/^\d{4}-\d{2}-\d{2}$/.test(mark)) { if (today && mark < today) out.push(`Temporary mark expired: \`${path}:${i + 1}\` has \`until: ${mark}\` (today is ${today}); remove it or update its mark`); }
      else if (changeName && mark === changeName) out.push(`Temporary mark due: \`${path}:${i + 1}\` has \`until: ${changeName}\` (this change); remove the temporary test or skip`);
    });
  }
  // 4. Added skips must have until: on their line or the line above, or a permanent mark as change-report-core.mjs read it.
  for (const s of f.skips ?? []) {
    if (!s.permanent && !isUntilSkip(s, testFiles)) out.push(`Unmarked skip: \`${s.path}:${s.line}\` adds a skip with neither mark on its line or the line above: \`until: <change name or YYYY-MM-DD>\` for a skip to be removed then, or \`permanent: <reason>\` for one that is right for good, such as a platform it can never run on (in a comment on its line, or alone on the line above; never on an \`.only\`)`);
  }
  // 5. Placement at delivery (kit source repository only).
  if (kitSource && gatesConfig) {
    const surfaces = gatesConfig.instructionSurfaces ?? [];
    const covered = new Set(parsePlacement(plan?.meaning?.['Where each rule sits']).rows.map(r => r.file));
    for (const file of f.changed ?? []) {
      const p = norm(file);
      if (isInstructionPath(p, surfaces) && !covered.has(p)) out.push(`Where each rule sits: changed instruction file \`${p}\` has no bullet in ## Where each rule sits: ${PLACE_FMT}`);
    }
  }
  // 6. Actions taken in evidence must be approved by the task or the plan.
  const planActs = (plan?.actions ?? []).map(normAct).filter(Boolean);
  for (const e of evidence ?? []) {
    const tn = Number(hv(e, 'task')), task = (plan?.tasks ?? []).find(t => t.n === tn);
    const allowed = new Set([...planActs, ...(task?.actions ?? []).map(normAct).filter(Boolean)]);
    for (const raw of actionLines(e)) {
      const act = normAct(raw.split(/\s+·\s+where:/i)[0]);
      if (!allowed.has(act)) out.push(`Actions that needed a yes: task ${Number.isInteger(tn) ? tn : '?'} took unlisted action "${raw}"`);
    }
  }
  return out;
}
