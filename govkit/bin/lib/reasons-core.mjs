// Pure checks requiring reasons at plan and delivery: placement, new code, suite cheaper:, loosening, dependencies, and until: marks.
import {CODE} from './change-report-core.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {hv} from './target-core.mjs';

export const PLACE_KINDS = ['command', 'record', 'card', 'standard', 'rule', 'guide', 'always-on', 'cut'];
const PLACE_FMT = '- `<file>`: <rule> · <command | record | card | standard | rule | guide | always-on | cut> · <why no stronger or narrower place can hold it>';
// The mark of a real comment: quoted text before the comment sign is stepped over, so sample text in a string is no mark.
const UNTIL_RE = /^(?:\s*\*|(?:[^"'`#/]|\/(?![/*])|(["'`])(?:\\.|(?!\1)[^\\])*\1)*(?:\/\/|#|\/\*)).*?\buntil:\s*(\d{4}-\d{2}-\d{2}|[a-z0-9][a-z0-9-]*)\b/i;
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
  return out;
}

function loosenedReasons(plan) {
  const map = new Map();
  for (const line of String(plan?.delivery?.loosened ?? '').split('\n').filter(l => /^- /.test(l))) {
    const m = /^- `([^`]+)`:\s*(\S.*?)\s*$/.exec(line);
    if (m) map.set(norm(m[1].trim()), m[2].trim());
  }
  return map;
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
export function deliveryReasons({plan = null, planText = '', facts = null, testFiles = {}, today = '', changeName = '', gatesConfig = null, kitSource = false, evidence = []} = {}) {
  const out = [], f = facts ?? {changed: [], newDeps: [], loosened: [], ruleFiles: [], skips: []};
  // What `check.covers` refuses, as change-report.mjs read it.
  out.push(...(f.coverProblems ?? []));
  // 1. Loosened tests and changed/silenced rule files need a reason under # Delivery / ## Loosened tests and rules.
  const answered = loosenedReasons(plan);
  for (const file of new Set([...(f.loosened ?? []), ...(f.ruleFiles ?? [])])) {
    if (!answered.has(norm(file))) out.push(`Loosened tests and rules: \`${file}\` needs a reason under # Delivery, in ## Loosened tests and rules: - \`${file}\`: <what makes it right>`);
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
    const lines = String(testFiles?.[s.path] ?? '').split('\n');
    const here = lines[s.line - 1] ?? s.text ?? '', above = s.line >= 2 ? (lines[s.line - 2] ?? '') : '';
    if (!s.permanent && !UNTIL_RE.test(here) && !UNTIL_RE.test(above)) out.push(`Unmarked skip: \`${s.path}:${s.line}\` adds a skip with neither mark on its line or the line above: \`until: <change name or YYYY-MM-DD>\` for a skip to be removed then, or \`permanent: <reason>\` for one that is right for good, such as a platform it can never run on (in a comment on its line, or alone on the line above; never on an \`.only\`)`);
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
