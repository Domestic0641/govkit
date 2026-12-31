// Pure checks requiring reasons at plan and delivery: placement, new code, suite cheaper:, loosening, dependencies, and until: marks.
import {CODE, TEST, parseTestsAdded} from './change-report-core.mjs';
import {UNTIL_RE, testCases, lineCases} from './test-moves-core.mjs';
import {isUnwritable, isPlansPath} from './paths.mjs';
import {commandsFor} from './proof-results.mjs';
import {plannedProofs} from './change-artifact.mjs';
import {hv} from './target-core.mjs';
import {parseFixProofs, fixProofProblems} from './finding-core.mjs';
import {parseTestsThatGo, hasListedTest, filled, approvedGroups, shownGroupLine} from './refactor-tests-core.mjs';

const PLACE_KINDS = ['command', 'record', 'card', 'standard', 'rule', 'guide', 'always-on', 'cut'];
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
function isInstructionPath(file, list = []) {
  const p = norm(file), parts = p.split('/');
  return !parts.includes('..') && list.some(e => e.includes('/') ? (e.endsWith('/') ? p.startsWith(e) : p === e || p.startsWith(`${e}/`)) : parts.at(-1) === e);
}
function parsePlacement(text) {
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

function newCodeReasons(p) {
  const newCode = (p.affected?.parts ?? []).filter(x => x.isNew && !x.folder && CODE.test(x.path)).map(x => x.path);
  if (!newCode.length || /(?:^|-\s*)Existing-Surface Check:[ \t]*\S/mi.test(String(p.meaning?.['Parts affected'] ?? ''))) return [];
  return [`Parts affected: new code file(s) (${newCode.join(', ')}) need a filled "Existing-Surface Check: <outcome, terms searched, closest owner, why not extended>" line`];
}
function suiteCheaperReasons(p) {
  if (!p.tests?.filled || p.tests.none) return [];
  return plannedProofs(p.tests.text).items
    .filter(item => item.kind.startsWith('suite ') && !item.cheaper?.trim())
    .map(item => `Tests: V${item.id} (${item.kind}) needs "· cheaper: <why nothing cheaper catches it>" before "· task ${item.task}"`);
}
function placementRowReason(r) {
  if (!PLACE_KINDS.includes(r.place)) return `Where each rule sits: \`${r.file}\` has unknown place "${r.place}"; write one of ${PLACE_KINDS.join(' | ')}: ${PLACE_FMT}`;
  if (!r.reason) return `Where each rule sits: \`${r.file}\` has no reason; write: ${PLACE_FMT}`;
  if (r.place !== 'command' && r.place !== 'cut' && r.place !== expectedPlace(r.file)) return `Where each rule sits: \`${r.file}\` is placed as "${r.place}", expected "${expectedPlace(r.file)}" (or command / cut); write: ${PLACE_FMT}`;
  return null;
}
function planPlacementReasons(p, gatesConfig) {
  const surfaces = gatesConfig.instructionSurfaces ?? [];
  const written = [...new Set((p.tasks ?? []).flatMap(t => (t.write ?? []).map(x => norm(typeof x === 'string' ? x : x.path))).filter(f => isInstructionPath(f, surfaces)))];
  const {rows, bad} = parsePlacement(p.meaning?.['Where each rule sits']);
  const covered = new Set(rows.map(r => r.file));
  return [
    ...bad.map(line => `Where each rule sits: malformed bullet "${line}"; write: ${PLACE_FMT}`),
    ...rows.map(placementRowReason).filter(Boolean),
    ...written.filter(f => !covered.has(f)).map(f => `Where each rule sits: instruction file \`${f}\` has no bullet; write: ${PLACE_FMT}`),
  ];
}
function unwritableWriteReasons(p) {
  const out = [];
  for (const t of p.tasks ?? []) {
    if (/^\s*here\b/i.test(t.where ?? '')) continue;
    for (const w of t.write ?? []) {
      const f = norm(typeof w === 'string' ? w : w.path);
      if (isUnwritable(f)) out.push(`task ${t.n}: a worker cannot write \`${f}\` (nothing under .git, .govkit, items/ or plans/); leave it out. A worker reports its results under ## Proof observed, which the command files`);
    }
  }
  return out;
}
export function planReasons(plan, {gatesConfig = null, kitSource = false} = {}) {
  const p = plan ?? {};
  return [
    ...newCodeReasons(p),
    ...suiteCheaperReasons(p),
    ...(kitSource && gatesConfig ? planPlacementReasons(p, gatesConfig) : []),
    ...unwritableWriteReasons(p),
  ];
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
function parseLoosenedEntry(line) {
  const m = /^- `([^`]+)`:\s*(\S.*?)\s*$/.exec(line);
  if (!m) return null;
  const k = norm(m[1].trim()), v = m[2].trim(), g = /^gone:\s*(\S[\s\S]*)$/i.exec(v), gone = g ? g[1].trim() : null;
  return (gone !== null ? filled(gone) : filled(v)) ? {k, v, gone} : null;
}
function loosenedReasons(plan, toGo = []) {
  const text = String(plan?.delivery?.loosened ?? ''), map = new Map(), fileGone = new Map();
  for (const line of text.split('\n')) {
    if (!line.startsWith('- ')) continue;
    const e = parseLoosenedEntry(line);
    if (e) { map.set(e.k, e.v); if (e.gone !== null) fileGone.set(e.k, e.gone); }
  }
  const planned = toGo.map(x => `- \`${norm(x.file)}\` › ${x.name}: ${x.group ? `not worth keeping: group \`${x.group}\`` : x.replacedBy ? `replaced by \`${norm(x.replacedBy.file)}\` › ${x.replacedBy.name}` : `gone: ${x.gone}`}`).join('\n');
  const groupByTest = new Map(toGo.filter(x => x.group).map(x => [`${norm(x.file)}\0${x.name}`, x.group]));
  return {map, fileGone, groupByTest, text: `\n${text}${planned ? `\n${planned}` : ''}`};
}
function testAnswer(raw, file, name) {
  const needle = `\n- \`${file}\` › ${name}: `;
  let first = null, from = 0;
  for (;;) {
    const i = raw.indexOf(needle, from);
    if (i < 0) return first;
    const start = i + needle.length, next = raw.indexOf('\n- ', start);
    const ans = (next < 0 ? raw.slice(start) : raw.slice(start, next)).trim();
    const g = /^gone:\s*(\S[\s\S]*)$/i.exec(ans);
    if ((g && filled(g[1].trim())) || /^replaced by `[^`<>]+` › \S/i.test(ans) || /^not worth keeping:\s*group\s*`[^`<>]+`/i.test(ans)) return ans;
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
const isGroupApproved = (plan, approved, name) => { const line = shownGroupLine(plan, name); return Boolean(line && approved?.get?.(name) === line); };
function judgeAnswer(d, {fileGone, groupByTest, text}, {lookup}, groupOk) {
  const own = r => r.ok ? {ok: true, shown: `\`${d.file}\` › ${d.name}: ${r.shown}`} : r;
  const plannedGroup = groupByTest?.get(`${d.file}\0${d.name}`);
  if (plannedGroup) return own(groupOk(plannedGroup) ? {ok: true, shown: `not worth keeping: group \`${plannedGroup}\``} : {ok: false, why: `is in group \`${plannedGroup}\`, which the owner has not approved`});
  if (fileGone.has(d.file)) return own({ok: true, shown: `gone: ${fileGone.get(d.file)}`});
  const ans = testAnswer(text, d.file, d.name);
  if (ans === null) return {ok: false, why: 'is gone with no answer'};
  const nwk = /^not worth keeping:\s*group\s*`([^`<>]+)`$/i.exec(ans);
  if (nwk) return {ok: false, why: `names not worth keeping: group \`${nwk[1]}\`, but is not listed under that group in ## Tests that go`};
  const gone = /^gone:\s*(\S[\s\S]*)$/i.exec(ans);
  return own(gone ? (filled(gone[1].trim()) ? {ok: true, shown: `gone: ${gone[1].trim()}`} : {ok: false, why: 'needs `replaced by `<file>` › <test>` or `gone: <reason>`'}) : judgeReplacement(ans, lookup));
}
const reviewLineFromGaps = gaps => gaps.replaced.length ? `- Tests replaced or gone: ${gaps.replaced.join('; ')}` : '';
const missingFromGaps = gaps => [
  ...gaps.files.map(file => `- \`${file}\`: <what makes it right>`),
  ...gaps.tests.map(({d}) => `- \`${d.file}\` › ${d.name}: gone: <why what it protected is gone>`),
];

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
const onlyLostTests = (nf, lossBy, rules, skips, testFiles) => {
  const l = lossBy.get(nf);
  return Boolean(l && !l.changed?.length && !l.checks?.length && !rules.has(nf) && !skips.some(s => norm(s.path) === nf && !s.permanent && !isUntilSkip(s, testFiles)));
};
const NO_FACTS = {changed: [], newDeps: [], loosened: [], ruleFiles: [], skips: [], losses: []};
function loosenedGaps({plan = null, facts = null, testFiles = {}, evidence = [], approved = new Map()} = {}) {
  const f = {...NO_FACTS, ...facts}, toGo = wholeToGo(plan), answers = loosenedReasons(plan, toGo);
  const lossBy = new Map(f.losses.map(l => [norm(l.path), l])), rules = new Set(f.ruleFiles.map(norm));
  const files = [...new Set([...f.loosened, ...f.ruleFiles])].filter(file => !onlyLostTests(norm(file), lossBy, rules, f.skips, testFiles) && !answers.map.has(norm(file)));
  const found = droppedTests({facts: f, testFiles, evidence, toGo}), groupOk = name => isGroupApproved(plan, approved, name);
  const tests = [], replaced = [];
  for (const d of found.dropped) {
    const r = judgeAnswer(d, answers, found, groupOk);
    if (r.ok) replaced.push(r.shown);
    else tests.push({d, why: r.why});
  }
  return {toGo, files, tests, replaced};
}
const loosenedKey = line => {
  const m = /^(- `[^`]+`(?: › .*?)): (?:gone:|replaced by\b|<)/.exec(line) ?? /^(- `[^`]+`): /.exec(line);
  return m ? `${m[1]}: ` : null;
};
// Fence-aware scan matching section-hash.mjs (including CRLF) so fenced `# Delivery` examples inside Intent/Plan are ignored.
function nextFence(line, fence) {
  const s = line.replace(/\r$/, '');
  if (fence) {
    const c = /^ {0,3}(`+|~+)[ \t]*$/.exec(s);
    return c && c[1][0] === fence.char && c[1].length >= fence.length ? null : fence;
  }
  const o = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(s);
  return o && (o[1][0] !== '`' || !o[2].includes('`')) ? {char: o[1][0], length: o[1].length} : null;
}
function headingOf(line) {
  const h = /^ {0,3}(#{1,2})(?:[ \t]+(.*)|[ \t]*)$/.exec(line.replace(/\r$/, ''));
  return h ? {level: h[1].length, title: (h[2] ?? '').replace(/[ \t]+#+[ \t]*$/, '').trim()} : null;
}
function unfencedHeadings(lines) {
  const out = [];
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const was = fence; fence = nextFence(lines[i], fence);
    const h = was || fence ? null : headingOf(lines[i]);
    if (h) out.push({...h, i});
  }
  return out;
}
function deliveryBounds(text) {
  const lines = text.split('\n'), hs = unfencedHeadings(lines);
  const del = hs.find(h => h.level === 1 && h.title === 'Delivery');
  if (!del) return {lines, delStart: -1, delEnd: lines.length, secStart: -1, secEnd: -1};
  const delEnd = hs.find(h => h.level === 1 && h.i > del.i)?.i ?? lines.length;
  const sub = hs.filter(h => h.level === 2 && h.i > del.i && h.i < delEnd);
  const sec = sub.find(h => h.title === 'Loosened tests and rules');
  const secEnd = sec ? (sub.find(h => h.i > sec.i)?.i ?? delEnd) : -1;
  return {lines, delStart: del.i, delEnd, secStart: sec?.i ?? -1, secEnd};
}
function insertLoosenedLines(text, added) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n', block = added.replace(/\r?\n/g, eol);
  const {lines, delStart, delEnd, secStart, secEnd} = deliveryBounds(text);
  if (delStart < 0) return `${text.trimEnd()}${eol}${eol}# Delivery${eol}${eol}## Loosened tests and rules${eol}${eol}${block}${eol}`;
  if (secStart < 0) {
    const before = lines.slice(0, delEnd).join('\n').trimEnd(), after = lines.slice(delEnd).join('\n');
    return `${before}${eol}${eol}## Loosened tests and rules${eol}${eol}${block}${eol}${after ? `${eol}${after}` : ''}`;
  }
  const before = lines.slice(0, secEnd).join('\n').trimEnd(), after = lines.slice(secEnd).join('\n');
  return `${before}${eol}${block}${eol}${after ? `${eol}${after}` : ''}`;
}
export function scaffoldDeliveryReasons(planText, missing = []) {
  const text = String(planText ?? ''), list = (missing ?? []).filter(Boolean);
  if (!list.length) return {text, added: []};
  const {lines, secStart, secEnd} = deliveryBounds(text);
  const existing = new Set((secStart >= 0 ? lines.slice(secStart + 1, secEnd) : []).map(l => loosenedKey(l.trim())).filter(Boolean)), added = [];
  for (const line of list) {
    const key = loosenedKey(line);
    if (key && !existing.has(key)) { existing.add(key); added.push(line); }
  }
  return added.length ? {text: insertLoosenedLines(text, added.join('\n')), added} : {text, added: []};
}
const isChangedTestFile = p => { const np = norm(p); return !isPlansPath(np) && CODE.test(np) && TEST.test(np); };
function fixProofDeliveryReasons(fixIds, plan, changedSinceReview) {
  if (!fixIds.length) return [];
  const hasChangedTest = changedSinceReview === null ? null : changedSinceReview.some(isChangedTestFile);
  return fixProofProblems(fixIds, parseFixProofs(plan?.delivery?.fixProofs ?? ''), {hasChangedTest});
}
function loosenedDeliveryReasons(gaps, testFiles) {
  return [
    ...gaps.files.map(file => `Loosened tests and rules: \`${file}\` needs a reason under # Delivery, in ## Loosened tests and rules: - \`${file}\`: <what makes it right>`),
    ...gaps.toGo.filter(x => listedIn(testFiles, x)).map(x => `Tests that go: \`${norm(x.file)}\` › ${x.name} is still in \`${norm(x.file)}\`; remove it, or change the plan with the owner's yes`),
    ...gaps.tests.map(({d, why}) => `\`${d.file}\` › ${d.name}${d.task ? ` (recorded by task ${d.task})` : ''} ${why}; fill in ## Loosened tests and rules: - \`${d.file}\` › ${d.name}: replaced by \`<file>\` › <test> (or, after the name, gone: <why what it protected is gone>)`),
  ];
}
function newDepReasons(newDeps, planText) {
  const lower = String(planText ?? '').toLowerCase(), out = [];
  for (const d of newDeps ?? []) {
    if (d.names?.length) {
      for (const name of d.names) if (!lower.includes(name.toLowerCase())) out.push(`New dependency "${name}" (${d.path}) is not named in the plan; name it in the plan with why it is needed`);
    } else if (d.changed && !lower.includes(d.path.toLowerCase())) {
      out.push(`New dependency manifest \`${d.path}\` changed and is not named in the plan; name it in the plan`);
    }
  }
  return out;
}
function untilMarkReasons(testFiles, today, changeName) {
  const out = [];
  for (const [path, text] of Object.entries(testFiles ?? {})) {
    String(text ?? '').split('\n').forEach((line, i) => {
      const m = UNTIL_RE.exec(line);
      if (!m) return;
      const mark = m[2];
      if (/^\d{4}-\d{2}-\d{2}$/.test(mark)) {
        if (today && mark < today) out.push(`Temporary mark expired: \`${path}:${i + 1}\` has \`until: ${mark}\` (today is ${today}); remove it or update its mark`);
      } else if (changeName && mark === changeName) {
        out.push(`Temporary mark due: \`${path}:${i + 1}\` has \`until: ${changeName}\` (this change); remove the temporary test or skip`);
      }
    });
  }
  return out;
}
function unmarkedSkipReasons(skips, testFiles) {
  return (skips ?? [])
    .filter(s => !s.permanent && !isUntilSkip(s, testFiles))
    .map(s => `Unmarked skip: \`${s.path}:${s.line}\` adds a skip with neither mark on its line or the line above: \`until: <change name or YYYY-MM-DD>\` for a skip to be removed then, or \`permanent: <reason>\` for one that is right for good, such as a platform it can never run on (in a comment on its line, or alone on the line above; never on an \`.only\`)`);
}
function deliveryPlacementReasons(changed, plan, gatesConfig, kitSource) {
  if (!kitSource || !gatesConfig) return [];
  const surfaces = gatesConfig.instructionSurfaces ?? [];
  const covered = new Set(parsePlacement(plan?.meaning?.['Where each rule sits']).rows.map(r => r.file));
  return (changed ?? []).map(norm)
    .filter(p => isInstructionPath(p, surfaces) && !covered.has(p))
    .map(p => `Where each rule sits: changed instruction file \`${p}\` has no bullet in ## Where each rule sits: ${PLACE_FMT}`);
}
function unlistedActionReasons(plan, evidence) {
  const planActs = (plan?.actions ?? []).map(normAct).filter(Boolean);
  const taskByN = new Map((plan?.tasks ?? []).map(t => [t.n, t]));
  return (evidence ?? []).flatMap(e => {
    const tn = Number(hv(e, 'task'));
    const allowed = new Set([...planActs, ...(taskByN.get(tn)?.actions ?? []).map(normAct).filter(Boolean)]);
    const label = Number.isInteger(tn) ? tn : '?';
    return actionLines(e)
      .filter(raw => !allowed.has(normAct(raw.split(/\s+·\s+where:/i)[0])))
      .map(raw => `Actions that needed a yes: task ${label} took unlisted action "${raw}"`);
  });
}
function unapprovedGroupReasons(plan, approved) {
  const {groups, items} = parseTestsThatGo(plan);
  const names = new Set([...groups.map(g => g.name), ...items.map(x => x.group).filter(Boolean)]);
  return [...names].filter(name => !isGroupApproved(plan, approved, name)).map(name => `Tests that go: group \`${name}\` has not been approved by the owner in \`plan approved\``);
}
const EMPTY_DELIVERY_OPTS = {plan: null, planText: '', facts: null, testFiles: {}, today: '', changeName: '', gatesConfig: null, kitSource: false, evidence: [], fixIds: [], changedSinceReview: null, ledger: []};
export function evaluateDelivery(opts = {}) {
  const o = {...EMPTY_DELIVERY_OPTS, ...opts};
  const f = o.facts ?? NO_FACTS, approved = approvedGroups(o.ledger);
  const gaps = loosenedGaps({plan: o.plan, facts: f, testFiles: o.testFiles, evidence: o.evidence, approved});
  const reasons = [
    ...fixProofDeliveryReasons(o.fixIds, o.plan, o.changedSinceReview),
    ...unapprovedGroupReasons(o.plan, approved),
    ...loosenedDeliveryReasons(gaps, o.testFiles),
    ...newDepReasons(f.newDeps, o.planText),
    ...untilMarkReasons(o.testFiles, o.today, o.changeName),
    ...unmarkedSkipReasons(f.skips, o.testFiles),
    ...deliveryPlacementReasons(f.changed, o.plan, o.gatesConfig, o.kitSource),
    ...unlistedActionReasons(o.plan, o.evidence),
  ];
  return {reasons, reviewLine: reviewLineFromGaps(gaps), missingLoosened: missingFromGaps(gaps)};
}
