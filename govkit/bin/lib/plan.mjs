// Parsers and checks for requirements files, wanted items and the plan. Pure: they take text and return values; no file or git.
import {NAME} from './paths.mjs';
import {TASK_SLOTS, TASK_WORKERS, tierRank} from './profiles.mjs';
import {taskCeilingProblem} from './models-core.mjs';
import {parseChangeSections, hashSections, protectedPlanMeaning} from './section-hash.mjs';
import {evaluateTaskExecution, isAllLowUnprotected, parseWarmAnchor} from './gates-core.mjs';
export {parseWarmAnchor} from './gates-core.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {
  growthShown, PLAN_YES, SIMPLE_YES, yesOf, reviewedAfterYes, planHow, NO_ACTIONS, ACTIONS_ONLY, REVIEWED_YES,
  DECISIONS_HEAD, decisionsShown, planShown, reviewShown, reviewedShown as composeReviewedShown, FOLLOW_UPS_HEAD, followUpsShown,
  intentParts, firstLookLine, researchLine, phaseOneRatingsOf, phaseOneRatingsLine, startingItems, inPlaceEligible,
  wayOfLook, WAY_SAID, wayLine, NO_ACTIONS_KNOWN, intentShown, askShown, composeRevisedShown, completionShown, follows,
} from './ask-composer.mjs';
export {
  growthShown, PLAN_YES, SIMPLE_YES, yesOf, reviewedAfterYes, planHow, NO_ACTIONS, ACTIONS_ONLY, REVIEWED_YES,
  DECISIONS_HEAD, decisionsShown, planShown, reviewShown, FOLLOW_UPS_HEAD, followUpsShown,
  intentParts, firstLookLine, researchLine, phaseOneRatingsOf, phaseOneRatingsLine, startingItems, inPlaceEligible,
  wayOfLook, WAY_SAID, wayLine, NO_ACTIONS_KNOWN, intentShown, askShown, completionShown, follows,
};

export function reviewedShown(plan, review, options = {}) {
  const shown = composeReviewedShown(plan, review, options);
  return options.recheck ? `${shown}\n\nre-check: ${options.recheck}` : shown;
}

// An angle-bracket placeholder of a template, left unfilled.
export const PLACEHOLDER = /<[^<>\n]+>/;

// The parts of the Meaning a plan must hold (What changes where is optional); a task may also realize the first of them.
const MEANING_LABELS = ['Review', 'Executive summary', 'Simpler alternatives considered', 'Decisions', 'Risks and assumptions', 'How each scenario is shown', 'Not included', 'Research relied on'];
export const ACTIONS_LABEL = 'Actions that need a yes';
const REALIZABLE = ['Executive summary', 'What changes where', 'Decisions'];
// The levels of the plan review of a plan with a Review line (govkit/rules/ratings.md, "A plan from before the ratings"), lightest first; each adds to the one below.
export const LEVELS = ['check', 'review', 'challenge'];
// What the four depths of the first version of the rule read as: Verification is a check, Focused a review, Deep and Adversarial a challenge.
const OLD_LEVEL = {verification: 'check', focused: 'review', deep: 'challenge', adversarial: 'challenge'};
// A step of the plan-review card belongs to the level its label begins with (`check-…`, `review-…`, `challenge-…`); any other step belongs to every level.
export const inLevel = (label, level) => { const at = LEVELS.findIndex(l => String(label).startsWith(`${l}-`)); return at < 0 || at <= LEVELS.indexOf(level); };
// The level a plan sets, '' when it sets none.
export const levelOf = plan => plan?.review?.level ?? '';
// The level of a plan's text: check, review or challenge. A plan that sets none is read as review: the safer of the two that are not the lightest.
// A plan with ratings has the level its ratings give (`follows`: challenge for an open problem, review otherwise); the simple path, which has no plan review, reads as review.
export const planLevel = text => { const p = parsePlan(text); return p.ratings?.present ? follows(p).planReview.level ?? 'review' : levelOf(p) || 'review'; };
// The plan text without its Review, Why, Risk, Openness, Reach and Path lines (with indented continuations); rating changes are not Meaning changes.
export function withoutLevel(text) {
  const lines = String(text ?? '').split('\n'), end = lines.findIndex(l => /^## /.test(l)), out = [];
  let why = false, rating = false;
  lines.forEach((l, i) => {
    const top = end < 0 || i < end;
    if (top && /^(Review|Independent review):/.test(l)) { why = false; rating = false; return; }
    if (top && /^Why:/.test(l)) { why = true; rating = false; return; }
    if (top && /^(Risk|Openness|Reach|Path):/.test(l)) { rating = true; why = false; return; }
    if (why && top && l.trim()) return;
    if (rating && top && /^[ \t]+\S/.test(l)) return;
    why = false; rating = false; out.push(l);
  });
  return out.join('\n');
}
// Drop `## <heading>` sections whose heading is one of `labels` (case-insensitively); doubled blank lines are collapsed.
const withoutSections = (text, labels) => {
  const lines = String(text ?? '').split('\n'), out = [];
  let skip = false;
  for (const l of lines) {
    const h = /^## (.+?)\s*$/.exec(l);
    if (h) skip = labels.some(re => re.test(h[1].trim()));
    if (!skip) out.push(l);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd();
};
const LISTING_SECTIONS = [/^parts affected$/i, /^kit text proof$/i];
// The Meaning as it is compared with its approval: without the Review and Why lines, the rating lines and the implementation listings.
export const approvedOf = text => { if (isChangeFormat(text)) return protectedPlanMeaning(parseChangeSections(dropInstructionLines(text)).plan.meaning); const m = meaningOf(text); return m === null ? null : withoutSections(withoutLevel(m), LISTING_SECTIONS); };
// A line diff of two texts (blank lines left out): - and + lines in order, and changed against the longer length.
export function lineDiff(a, b) {
  const x = String(a ?? '').split('\n').filter(l => l.trim()), y = String(b ?? '').split('\n').filter(l => l.trim()), m = x.length, n = y.length;
  const L = Array.from({length: m + 1}, () => new Array(n + 1).fill(0)), out = [];
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, del = 0, add = 0;
  while (i < m || j < n) {
    if (i < m && j < n && x[i] === y[j]) { i++; j++; }
    else if (j >= n || (i < m && L[i + 1][j] >= L[i][j + 1])) { out.push('-' + x[i++]); del++; }
    else { out.push('+' + y[j++]); add++; }
  }
  return {text: out.join('\n'), changed: Math.max(del, add), length: Math.max(m, n)};
}

// ---- small helpers
const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const startsNone = s => /^["“‘']?none\b/i.test(String(s ?? '').trim());
// Strips one pair of backticks round a whole text; inside a part it strips only a pair with no backtick between.
function unquote(s, whole = false) {
  s = String(s ?? '').trim();
  if (s.length >= 2 && s.startsWith('`') && s.endsWith('`')) {
    const inner = s.slice(1, -1);
    if (whole || !inner.includes('`')) return inner.trim();
  }
  return s;
}
// The placeholders of a template: every innermost `<…>` span, whitespace collapsed, unique; only the template's own spans count.
// A template's instruction lines (`> `) are for the writer and are never part of what is written.
export const dropInstructionLines = text => String(text ?? '').split('\n').filter(l => l !== '>' && !l.startsWith('> ')).join('\n');
// The summary a task's evidence entry starts with: its number and title, with any angle brackets of the title left out (they would read as a placeholder).
export const taskSummary = (n, title) => `task ${n}: ${String(title ?? '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim()}`;
export const placeholdersOf = templateText => [...new Set(collapse(templateText).match(/<[^<>]+>/g) ?? [])];
// The first span of `list` found in a text: short spans count only outside backtick code, long ones anywhere; no list checks nothing.
export function placeholderIn(text, list) {
  if (!list?.length) return null;
  const full = collapse(text), outside = full.replace(/`[^`]*`/g, ' ');
  return list.find(span => (span.length < 12 ? outside : full).includes(span)) ?? null;
}
const quote = s => (s.length > 50 ? `${s.slice(0, 47)}...` : s);
const hasPlaceholder = (where, s, out, list) => { const p = placeholderIn(s, list); if (p) out.push(`${where} still holds the placeholder "${quote(p)}"`); };

// Bullets `- **Label:** value` at column 0. A value runs on over later lines until the next bullet at column 0 or a heading.
function bullets(lines) {
  const out = [];
  let cur = null;
  for (const l of lines) {
    const m = /^- \*\*(.+?):\*\*[ \t]*(.*)$/.exec(l);
    if (m) { cur = {label: m[1].trim(), lines: [m[2]]}; out.push(cur); }
    else if (/^- /.test(l) || /^#{1,6} /.test(l)) cur = null;
    else if (cur) cur.lines.push(l);
  }
  return out.map(b => ({label: b.label, value: b.lines.join('\n').trim()}));
}
const byLabel = (list, label) => list.find(b => b.label.toLowerCase() === label.toLowerCase())?.value ?? '';
// A value's text before its first sub-bullet, and each sub-bullet (its continuation lines joined on).
function subItems(value) {
  const head = [], items = [];
  for (const l of String(value ?? '').split('\n')) {
    const m = /^\s*-\s+(.*)$/.exec(l);
    if (m) items.push(m[1]);
    else if (items.length) { if (l.trim()) items[items.length - 1] += ` ${l.trim()}`; }
    else head.push(l);
  }
  return {head: collapse(head.join(' ')), items: items.map(collapse)};
}

// A dependency is the id leading each sub-line (or the value with none), as `<id>: reason`; backticked words are not dependencies.
function dependsTokens(value) {
  const {head, items} = subItems(value), lead = t => /^`([^`]+)`/.exec(t)?.[1].trim() ?? /^([^\s:`]+):(?:\s|$)/.exec(t)?.[1];
  return (items.length ? items.map(lead) : [lead(head)]).filter(t => t && NAME.test(t));
}

// ---- requirements files and requirement blocks
// A requirements file is `# <capability>`, `## Requirements`, then `### Requirement: <name> (R<n>)` blocks (a removed one adds
// `(removed)`) with one sentence, `#### Scenario:` parts and the `(plan)` mark; in an item the level shifts one deeper.
const REQ_HEAD = /^### Requirement:[ \t]*(.*?)[ \t]+\(R(\d+)\)(?:[ \t]+\((removed)\))?[ \t]*$/;
const SCEN_HEAD = /^#{4,5} Scenario:[ \t]*(.*?)\s*$/;
// A scenario is {name, when: [...], then: [...], text}: the lines `- WHEN …` and `- THEN …` under its heading.
export const scenarioText = s => [...s.when.map(w => `WHEN ${w}`), ...s.then.map(t => `THEN ${t}`)].join('; ');
const normScenario = s => ({name: collapse(s.name), when: (s.when ?? []).map(collapse), then: (s.then ?? []).map(collapse)});
const normName = s => collapse(String(s ?? '')).toLowerCase();
const normLines = list => (list ?? []).map(collapse);
const scenEqual = (a, b) => normName(a.name) === normName(b.name) && JSON.stringify([normLines(a.when), normLines(a.then)]) === JSON.stringify([normLines(b.when), normLines(b.then)]);
// The pure scenario difference for one requirement: scenarios matched by normalized name; an unchanged scenario is
// omitted, changed and removed scenarios keep the deleted text, and added scenarios are all new.
export function scenarioDiff(before = [], after = []) {
  const queues = new Map();
  for (const s of (before ?? []).map(normScenario)) { const k = normName(s.name); if (!queues.has(k)) queues.set(k, []); queues.get(k).push(s); }
  const unchanged = [], changed = [], added = [], removed = [];
  for (const now of (after ?? []).map(normScenario)) {
    const queue = queues.get(normName(now.name));
    if (!queue?.length) { added.push(now); continue; }
    const was = queue.shift();
    if (scenEqual(was, now)) unchanged.push(now); else changed.push({was, now});
  }
  for (const queue of queues.values()) removed.push(...queue);
  return {unchanged, added, changed, removed};
}
// The pure requirement difference for an item's operations, by requirement identity (number, or an added name) and
// scenario identity (normalized name plus WHEN/THEN). `before` is the trusted pre-change requirements of the capability.
export function requirementDelta(capability, ops = [], before = null) {
  return (ops ?? []).map(op => {
    const old = op.op === 'add' ? null : (before ?? []).find(r => r.n === op.n) ?? null;
    const base = {capability, op: op.op, n: op.n ?? null, name: op.name, sentence: op.sentence ?? '', oldName: old?.name ?? '', oldSentence: old?.sentence ?? '', reason: op.reason ?? '', raw: op.raw ?? '', before: old, beforeKnown: op.op === 'add' ? true : !!old && !old.removed};
    if (op.op === 'add') return {...base, ...scenarioDiff([], op.scenarios), beforeKnown: true};
    if (op.op === 'remove') return {...base, unchanged: [], added: [], changed: [], removed: (old?.scenarios ?? []).map(normScenario)};
    return {...base, ...scenarioDiff(old?.scenarios ?? [], op.scenarios ?? [])};
  });
}
// The full criteria for a plan's items against their pinned pre-change requirements: each scenario keeps its original
// identity and text. `status` is unchanged, added, changed or removed; `authored` marks the rows a new plan must supply.
// A change/remove whose baseline is missing stays unclassified (status unknown, beforeKnown false) so callers refuse it.
export function criteriaOf(items, ids, baseline = {}) {
  const out = [];
  for (const id of ids ?? []) for (const c of items?.[id]?.capabilities ?? []) {
    const beforeItem = baseline && Object.prototype.hasOwnProperty.call(baseline, id) ? baseline[id] : undefined;
    const beforeKnownCap = beforeItem !== null && beforeItem !== undefined;
    for (const op of c.ops) {
      const before = beforeKnownCap ? beforeItem[c.name] ?? [] : null;
      const d = requirementDelta(c.name, [op], before)[0];
      const current = op.op === 'remove' ? [] : (op.scenarios ?? []).map(s => ({name: collapse(s.name), when: normLines(s.when), then: normLines(s.then), text: s.text ?? scenarioText(s)}));
      const known = op.op === 'add' || (beforeKnownCap && !!before && d.beforeKnown);
      if (!known) {
        current.forEach((s, i) => out.push({item: id, capability: c.name, requirement: op.name, scenario: i + 1, name: s.name, text: s.text,
          status: 'unknown', authored: false, beforeKnown: false, operation: op.op, was: null, now: {name: s.name, text: s.text}}));
        continue;
      }
      const changedWas = new Map(d.changed.map(x => [JSON.stringify([normName(x.now.name), normLines(x.now.when), normLines(x.now.then)]), x.was]));
      const addedKeys = new Set(d.added.map(s => JSON.stringify([normName(s.name), normLines(s.when), normLines(s.then)])));
      const unchangedKeys = new Set(d.unchanged.map(s => JSON.stringify([normName(s.name), normLines(s.when), normLines(s.then)])));
      let number = 0;
      for (const s of current) {
        const key = JSON.stringify([normName(s.name), s.when, s.then]);
        const status = op.op === 'add' || addedKeys.has(key) ? 'added' : changedWas.has(key) ? 'changed' : unchangedKeys.has(key) ? 'unchanged' : 'unchanged';
        const was = status === 'added' ? null : status === 'changed' ? changedWas.get(key) : {name: s.name, when: s.when, then: s.then};
        out.push({item: id, capability: c.name, requirement: op.name, scenario: ++number, name: s.name, text: s.text,
          status, authored: status !== 'unchanged', beforeKnown: true, operation: op.op,
          was: was ? {name: was.name, text: scenarioText(was)} : null,
          now: {name: s.name, text: s.text}});
      }
      for (const s of d.removed) {
        const text = scenarioText(s), row = {name: s.name, when: s.when, then: s.then, text};
        out.push({item: id, capability: c.name, requirement: op.name, scenario: ++number, name: s.name, text,
          status: 'removed', authored: true, beforeKnown: true, operation: op.op,
          was: {name: s.name, text}, now: null});
      }
    }
  }
  return out;
}
// Why a pinned baseline cannot classify the scenario delta, one line each: a change/remove item with no resolved base,
// or a changed/removed requirement missing at its base. Empty when every scenario can be classified.
export function baselineProblems(items, ids, baseline) {
  const out = [];
  if (baseline === undefined) return out;
  for (const id of new Set(ids ?? [])) {
    const it = items?.[id]; if (!it) continue;
    const ops = (it.capabilities ?? []).flatMap(c => c.ops.filter(o => o.op !== 'add').map(o => ({c, o})));
    if (!ops.length) continue;
    const beforeItem = baseline?.[id];
    if (beforeItem === null || beforeItem === undefined) {
      out.push(`How each scenario is shown: the pre-change baseline for item ${id} at its recorded base is missing or is not a commit of this repository; its changed or removed scenarios cannot be classified`);
      continue;
    }
    for (const {c, o} of ops) {
      const before = beforeItem[c.name];
      const d = requirementDelta(c.name, [o], before ?? null)[0];
      if (before === undefined || !d.beforeKnown)
        out.push(`How each scenario is shown: item ${id} · ${c.name} · requirement "${o.name}" (R${o.n}) has no pre-change requirement at the item's base; its changed or removed scenarios cannot be classified`);
    }
  }
  return out;
}
// The sentence, the scenarios and the plan tail of a block's body lines.
function blockParts(lines) {
  const scenarios = [], prose = [];
  let cur = null, part = null, plan = null;
  for (const l of lines) {
    const pm = /^\(plan `([^`]*)`\)\s*$/.exec(l.trim());
    if (pm) { plan = pm[1]; cur = part = null; continue; }
    const sm = SCEN_HEAD.exec(l);
    if (sm) { cur = {name: collapse(sm[1]), when: [], then: []}; scenarios.push(cur); part = null; continue; }
    const bm = /^- (WHEN|THEN)\b[ \t]*(.*)$/.exec(l);
    if (cur && bm) { part = [bm[2]]; cur[bm[1] === 'WHEN' ? 'when' : 'then'].push(part); continue; }
    if (/^- /.test(l)) { part = null; continue; }
    if (part && /^\s+\S/.test(l)) { part.push(l.trim()); continue; }
    if (!l.trim()) { part = null; continue; }
    if (!cur) prose.push(l.trim());
  }
  const done = scenarios.map(s => { const o = {name: s.name, when: s.when.map(p => collapse(p.join(' '))), then: s.then.map(p => collapse(p.join(' ')))}; return {...o, text: scenarioText(o)}; });
  return {sentence: collapse(prose.join(' ')), scenarios: done, plan};
}
// The blocks of a requirements file, with their line ranges [start, end) in `lines`.
function scanRequirements(text) {
  const lines = String(text ?? '').split('\n'), blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const m = REQ_HEAD.exec(lines[i]);
    if (!m) continue;
    let end = i + 1;
    while (end < lines.length && !/^#{1,3} /.test(lines[end])) end++;
    while (end > i + 1 && !lines[end - 1].trim()) end--;
    blocks.push({n: Number(m[2]), name: m[1].trim(), removed: !!m[3], start: i, end, ...blockParts(lines.slice(i + 1, end))});
    i = end - 1;
  }
  return {lines, blocks};
}
export function parseRequirements(text) {
  try {
    const {blocks} = scanRequirements(text);
    const title = /^# (.+?)\s*$/m.exec(String(text ?? ''))?.[1] ?? '';
    return {title, requirements: blocks.map(({n, name, removed, sentence, scenarios, plan}) => ({n, name, removed, sentence, scenarios, plan}))};
  } catch { return {title: '', requirements: []}; }
}
// n → lower-case name of each live requirement once `ops` (valid change and remove ops on them) are made.
function finalNames(live, ops) {
  const out = new Map(live.map(r => [r.n, collapse(r.name).toLowerCase()]));
  for (const op of ops) {
    if (!out.has(op.n)) continue;
    if (op.op === 'remove') out.delete(op.n); else if (op.op === 'change') out.set(op.n, collapse(op.name).toLowerCase());
  }
  return out;
}
const clashes = (names, n) => [...names].some(([m, k]) => m !== n && k === names.get(n));
const renderScenarios = (scenarios, level) => (scenarios ?? []).map(normScenario).flatMap(s => ['', `${level} Scenario: ${s.name}`, ...s.when.map(w => `- WHEN ${w}`), ...s.then.map(t => `- THEN ${t}`)]);
const renderBlock = (n, name, sentence, scenarios, plan) =>
  [`### Requirement: ${name} (R${n})`, sentence, ...renderScenarios(scenarios, '####'), '', `(plan \`${plan}\`)`];
export function applyRequirements(text, ops, {capability, plan} = {}) {
  const input = text ?? '';
  const {lines: orig, blocks} = scanRequirements(input);
  const base = input ? orig : [`# ${capability}`, '', '## Requirements'];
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
  // The live names once the changes and removes are made: a change may not take a name another requirement has, and an add
  // may take a name a change or remove has freed.
  const after = finalNames(live, replace.map(x => x.op));
  for (const {b, op} of replace) if (op.op === 'change' && clashes(after, b.n)) problems.push(`change R${b.n} "${op.name}": a requirement of that name already exists in ${capability}`);
  const names = new Set(after.values());
  for (const op of adds) {
    const key = collapse(op.name).toLowerCase();
    if (names.has(key)) problems.push(`add "${op.name}": a requirement of that name already exists in ${capability}`);
    else names.add(key);
  }
  if (problems.length) return {text: input, added: [], changed: [], removed: [], problems};
  const lines = [...base];
  if (input) {
    for (const {b, op} of replace.sort((x, y) => y.b.start - x.b.start)) {
      if (op.op === 'change') {
        lines.splice(b.start, b.end - b.start, ...renderBlock(b.n, op.name, collapse(op.sentence), op.scenarios, plan));
        changed.push({n: b.n, name: op.name});
      } else {
        lines.splice(b.start, b.end - b.start, `### Requirement: ${b.name} (R${b.n}) (removed)`, `(plan \`${plan}\`)`);
        removed.push({n: b.n, name: b.name});
      }
    }
    changed.reverse(); removed.reverse();
  }
  for (const op of adds) {
    const n = ++top;
    while (lines.length && !lines.at(-1).trim()) lines.pop();
    lines.push('', ...renderBlock(n, op.name, collapse(op.sentence), op.scenarios, plan));
    added.push({n, name: op.name});
  }
  let out = lines.join('\n').replace(/\n+$/, '');
  return {text: `${out}\n`, added, changed, removed, problems};
}

// ---- wanted items
function splitSections(body, level) {
  const out = [], re = new RegExp(`^${level} (.*?)\\s*$`);
  let cur = null;
  for (const l of String(body ?? '').split('\n')) {
    const m = re.exec(l);
    if (m) { cur = {heading: m[1], lines: []}; out.push(cur); }
    else if (cur && !(level === '##' && /^## /.test(l))) cur.lines.push(l);
  }
  return out;
}
const textOf = s => (s ? s.lines.join('\n').trim() : '');
const GROUPS = {added: 'add', changed: 'change', removed: 'remove'};
// The requirement changes of one `## Capability:` section: `### Added|Changed|Removed requirements`, each holding `#### Requirement:` blocks.
function parseOps(sec) {
  const ops = [], bad = [], groups = splitSections(sec.lines.join('\n'), '###');
  // `No requirement changes: <why>` and no group: the item serves the capability and changes none of its requirements.
  const none = /^No requirement changes\b[ \t]*[:.\-—–]?[ \t]*([\s\S]*)$/i.exec(textOf(sec));
  if (none && !groups.length) return {ops, bad, noChange: true, why: collapse(none[1])};
  if (none) bad.push('it says "No requirement changes" and also holds requirement groups; keep one of them');
  for (const g of groups) {
    const kind = /^(Added|Changed|Removed) requirements$/i.exec(g.heading.trim())?.[1].toLowerCase();
    if (!kind) { bad.push(`"${quote(g.heading)}" is not Added requirements, Changed requirements or Removed requirements`); continue; }
    const blocks = splitSections(g.lines.join('\n'), '####');
    if (!blocks.length) bad.push(`${g.heading} holds no "#### Requirement: <name>" block`);
    for (const b of blocks) {
      const body = b.lines.join('\n').trim(), h = b.heading, m = /^Requirement:[ \t]*(.*?)(?:[ \t]+\(R(\d+)\))?$/.exec(h.trim()), opName = GROUPS[kind];
      if (!m || !m[1]) { bad.push(`"${quote(h)}" is not "Requirement: <name>"`); continue; }
      const op = {op: opName, name: m[1].trim()};
      if (opName === 'add' && m[2]) { bad.push(`add "${op.name}": the line "#### ${quote(h.trim())}" has a number; an added requirement takes no number, so write "#### Requirement: ${op.name}"`); continue; }
      if (opName !== 'add') {
        if (!m[2]) { bad.push(`${opName} "${op.name}" has no number: write "(R<n>)" after its name`); continue; }
        op.n = Number(m[2]);
      }
      if (opName === 'remove') {
        op.reason = /^Because\b/i.test(collapse(body)) ? collapse(body).replace(/^Because\b[\s,:]*/i, '').replace(/\.$/, '').trim() : '';
      } else {
        const parts = blockParts(b.lines);
        op.sentence = parts.sentence; op.scenarios = parts.scenarios;
        if (!op.sentence) { bad.push(`${op.op} "${op.name}" has no sentence`); continue; }
      }
      op.raw = `#### ${h}\n${body}`;
      ops.push(op);
    }
  }
  return {ops, bad, noChange: false, why: ''};
}
// An item: `# <title>`, then the sections; the foot (`## Record`) is not part of what is given here.
export function parseItem(body) {
  try {
    body = dropInstructionLines(body);
    const secs = splitSections(body, '##'), find = re => secs.find(s => re.test(s.heading));
    const depends = textOf(find(/^Depends on$/i)), sections = secs.map(s => s.heading);
    const capabilities = secs.filter(s => /^Capability:/i.test(s.heading)).map(s => ({name: s.heading.replace(/^Capability:\s*/i, '').trim(), ...parseOps(s)}));
    return {
      title: /^# (.+?)\s*$/m.exec(String(body ?? ''))?.[1] ?? '', why: textOf(find(/^Why$/i)), whatChanges: textOf(find(/^What changes$/i)), notIncluded: textOf(find(/^Not included$/i)),
      see: textOf(find(/^You will see$/i)),
      dependsOn: dependsTokens(depends), dependsNone: startsNone(depends), dependsText: depends,
      priority: textOf(find(/^Priority$/i)),
      capabilities, followUps: textOf(find(/^Follow-ups taken up$/i)), sections,
    };
  } catch { return {title: '', why: '', whatChanges: '', notIncluded: '', see: '', dependsOn: [], dependsNone: false, dependsText: '', priority: '', capabilities: [], followUps: '', sections: []}; }
}

const WHY_SENTENCES = 2, WHY_WORDS = 60, TITLE_WORDS = 12;
const sentencesOf = s => collapse(s).split(/(?<=[.!?])\s+(?=\S)/).filter(Boolean);
const wordsOf = s => collapse(s).split(' ').filter(Boolean).length;
// Notes about a drafted item that do not refuse it: a title of more than twelve words, a Why longer than two sentences or sixty words.
export const itemNotes = (item, id = '?') => [
  ...(wordsOf(item?.title) > TITLE_WORDS ? [`item "${id}": the title has ${wordsOf(item.title)} words; a plain outcome fits in ${TITLE_WORDS} or fewer`] : []),
  ...(sentencesOf(item?.why).length > WHY_SENTENCES || wordsOf(item?.why) > WHY_WORDS ? [`item "${id}": the Why has ${sentencesOf(item.why).length} sentences and ${wordsOf(item.why)} words; ${WHY_SENTENCES} short sentences (about ${WHY_WORDS} words) say what is wrong today, in the owner's terms`] : [])];
const dupes = list => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))];
export function checkItem(item, {id = '?', requirementsOf = () => [], capabilities = [], placeholders = []} = {}) {
  const out = [], it = item ?? {}, who = `item "${id}"`, caps = it.capabilities ?? [];
  if (!String(it.title ?? '').trim()) out.push(`${who} has no title ("# <title>" on the first line)`);
  for (const [k, v] of [['Why', it.why], ['What changes', it.whatChanges], ['Not included', it.notIncluded]]) if (!String(v ?? '').trim()) out.push(`${who}: ${k} is empty`);
  if (!it.dependsNone && !(it.dependsOn ?? []).length) out.push(`${who}: Depends on is neither "none" nor names an id`);
  if ((it.dependsOn ?? []).includes(id)) out.push(`${who} depends on itself`);
  if (!String(it.see ?? '').trim()) out.push(`${who}: "## You will see" is missing or empty; say what the owner can look at or do to know it works`);
  if (!caps.length) out.push(`${who} has no "## Capability:" section`);
  for (const n of dupes(caps.map(c => c.name))) out.push(`${who}: capability "${n}" has two sections`);
  const where = (k, v) => hasPlaceholder(`${who}: ${k}`, v, out, placeholders);
  where('Title', it.title); where('Why', it.why); where('What changes', it.whatChanges); where('Not included', it.notIncluded); where('You will see', it.see); where('Depends on', it.dependsText); where('Follow-ups taken up', it.followUps);
  for (const c of caps) {
    const w = `${who}, capability "${c.name}"`;
    where(`capability "${c.name}"`, c.name);
    if (!capabilities.includes(c.name)) out.push(`${w}: no such capability`);
    if (!c.ops.length && !c.bad.length && !c.noChange) out.push(`${w}: the section has no block; add the requirements it changes, or write "No requirement changes: <why>"`);
    if (c.noChange && !c.why) out.push(`${w}: "No requirement changes" has no reason; say why in the same line`);
    for (const b of c.bad) out.push(`${w}: ${b}`);
    for (const op of c.ops) where(`${op.op} "${op.name}"`, op.raw);
    if (c.noChange) where(`capability "${c.name}", No requirement changes`, c.why);
    if (!capabilities.includes(c.name)) continue;
    const reqs = requirementsOf(c.name) ?? [], after = finalNames(reqs.filter(r => !r.removed), c.ops.filter(o => o.op !== 'add'));
    const liveNames = new Set(after.values()), seenN = new Set(), seenAdd = new Set();
    for (const op of c.ops) {
      if (op.op !== 'remove') {
        if (!op.scenarios.length) out.push(`${w}: ${op.op} "${op.name}" has no scenario`);
        const names = new Set();
        op.scenarios.forEach((s, i) => {
          const sw = `${w}: ${op.op} "${op.name}", scenario ${i + 1}`, key = s.name.toLowerCase();
          if (!s.name) out.push(`${sw} has no name ("##### Scenario: <name>")`);
          else if (s.name.includes(':')) out.push(`${sw} "${s.name}": a name may not hold a colon`);
          else if (names.has(key)) out.push(`${sw}: the name "${s.name}" is used twice in this requirement`);
          names.add(key);
          if (s.when.length !== 1) out.push(`${sw} needs exactly one "- WHEN" line`);
          if (!s.then.length) out.push(`${sw} needs a "- THEN" line`);
        });
      }
      if (op.op === 'remove' && !op.reason) out.push(`${w}: remove R${op.n} has no reason ("Because …")`);
      if (op.op === 'add') {
        const k = op.name.toLowerCase();
        if (liveNames.has(k)) out.push(`${w}: add "${op.name}": a requirement of that name already exists`);
        else if (seenAdd.has(k)) out.push(`${w}: add "${op.name}" appears twice`);
        seenAdd.add(k);
      } else {
        const r = reqs.find(x => x.n === op.n);
        if (!r) out.push(`${w}: ${op.op} R${op.n}: no such requirement`);
        else if (r.removed) out.push(`${w}: ${op.op} R${op.n}: it was removed`);
        else if (op.op === 'change' && !seenN.has(op.n) && clashes(after, op.n)) out.push(`${w}: change R${op.n} "${op.name}": a requirement of that name already exists`);
        if (seenN.has(op.n)) out.push(`${w}: R${op.n} is changed or removed twice`);
        seenN.add(op.n);
      }
    }
  }
  return out;
}

// Ids of each cycle among the edges {id: [ids]}.
function cyclesOf(edges) {
  const reach = id => {
    const seen = new Set(), stack = [...(edges.get(id) ?? [])];
    while (stack.length) { const x = stack.pop(); if (!seen.has(x)) { seen.add(x); stack.push(...(edges.get(x) ?? [])); } }
    return seen;
  };
  const reaches = new Map([...edges.keys()].map(id => [id, reach(id)])), grouped = new Set(), out = [];
  for (const [a, r] of reaches) {
    if (!r.has(a) || grouped.has(a)) continue;
    const group = [...reaches.keys()].filter(b => b === a || (r.has(b) && reaches.get(b).has(a)));
    group.forEach(g => grouped.add(g));
    out.push(group.sort());
  }
  return out;
}
const depsIn = (items, id) => (items[id]?.dependsOn ?? []).filter(d => d !== id);
export function checkItems(items, delivered = []) {
  const out = [], done = new Set(delivered), ids = Object.keys(items ?? {}).sort();
  for (const id of ids) for (const d of depsIn(items, id)) {
    if (!(d in items) && !done.has(d)) out.push(`item "${id}" depends on "${d}", which is neither wanted nor delivered`);
  }
  const edges = new Map(ids.map(id => [id, depsIn(items, id).filter(d => d in items)]));
  for (const g of cyclesOf(edges)) out.push(`the items depend on each other in a cycle: ${g.join(', ')}`);
  return out;
}
export function itemStates(items, delivered = [], inProgress = {}) {
  const done = new Set(delivered), out = {};
  for (const id of Object.keys(items ?? {})) {
    const waiting = depsIn(items, id).filter(d => !done.has(d));
    out[id] = done.has(id) ? 'delivered' : id in (inProgress ?? {}) ? `in progress: plan ${inProgress[id]}`
      : waiting.length ? `waiting on ${waiting.join(', ')}` : 'ready';
  }
  return out;
}
export function priorityRank(priority) {
  const t = collapse(String(priority ?? '')).toLowerCase();
  if (!t) return Infinity;
  const num = /^(?:p|priority\s*)?(\d+)\b/.exec(t);
  if (num) return Number(num[1]);
  if (/^(?:urgent|critical)\b/.test(t)) return 0;
  if (/^high\b/.test(t)) return 1;
  if (/^(?:medium|normal)\b/.test(t)) return 2;
  if (/^low\b/.test(t)) return 3;
  return Infinity;
}
export function orderOf(items, delivered = []) {
  const allIds = Object.keys(items ?? {});
  const cmp = (a, b) => {
    const ra = priorityRank(items[a]?.priority), rb = priorityRank(items[b]?.priority);
    if (ra !== rb) return ra - rb;
    return a < b ? -1 : a > b ? 1 : 0;
  };
  const remaining = new Set(allIds), out = [];
  while (remaining.size) {
    const ready = [...remaining].filter(id => depsIn(items, id).filter(d => d in items).every(d => !remaining.has(d))).sort(cmp);
    const next = ready.length ? ready[0] : [...remaining].sort(cmp)[0];
    remaining.delete(next);
    out.push(next);
  }
  return out;
}
export function scenariosOf(items, ids, baseline) {
  if (baseline !== undefined) return criteriaOf(items, ids, baseline).filter(c => c.authored);
  // Items loaded by the plan-state helpers carry their baseline criteria (non-enumerable, so parsed items still compare cleanly).
  const carried = (ids ?? []).some(id => items?.[id] && Object.prototype.hasOwnProperty.call(items[id], '__criteria'));
  if (carried) return (ids ?? []).flatMap(id => items?.[id]?.__criteria ?? []).filter(c => c.authored);
  const out = [];
  for (const id of ids ?? []) for (const c of items?.[id]?.capabilities ?? []) for (const op of c.ops) {
    if (op.op === 'remove') continue;
    op.scenarios.forEach((s, i) => out.push({item: id, capability: c.name, requirement: op.name, scenario: i + 1, name: s.name, text: s.text}));
  }
  return out;
}

// ---- plan
// The first bullet of a section, with its continuation lines joined.
function firstBullet(lines) {
  const i = lines.findIndex(l => /^- /.test(l));
  if (i < 0) return '';
  const out = [lines[i].slice(2)];
  for (const l of lines.slice(i + 1)) { if (/^- /.test(l)) break; out.push(l); }
  return collapse(out.join(' '));
}
function parseNoneSection(text) {
  const lines = text.split('\n'), first = firstBullet(lines), none = startsNone(first);
  const reason = none ? first.replace(/^["“‘']?none["”’']?/i, '').replace(/^[\s,;:.\-—–]*(because\b[\s,:]*)?/i, '').trim() : '';
  return {none, reason, text, filled: lines.some(l => /^- /.test(l))};   // the lead-in sentences alone are not filled
}
// The scenarios of items as lines "- <item> · <requirement> · <number> (<name>)": what a row of the plan's scenario table may name, by name or by number.
// With a pinned baseline, only the authored delta (added, changed, removed) is listed.
export const scenarioLines = (items, ids, baseline) => scenariosOf(items, ids, baseline).map(c => `- ${c.item} · ${c.requirement} · ${c.scenario} (${c.name})`);
// A row names its scenario by its name (or number). `s` is a scenario of scenariosOf.
// A row of the scenario table names its scenario exactly: the item, the requirement and the scenario by its name or number, as the command wrote them.
const exactRef = (m, s) => m.item === s.item && m.requirement === s.requirement && (typeof m.scenario === 'number' ? m.scenario === s.scenario : m.scenario === s.name);
export const shownFor = (rows, s) => (rows ?? []).find(m => exactRef(m, s));
// The names of the requirements the plan's items add, change or remove, in order, each once: what a task's Realizes line copies.
export const requirementNames = (items, ids) => [...new Set([...new Set(ids ?? [])].flatMap(id => (items?.[id]?.capabilities ?? []).flatMap(c => c.ops.map(o => o.name))))];
// What a task's Realizes may name: those requirement names, and the id of an item that changes no requirement (it has none to name).
export const realizableNames = (items, ids) => [...requirementNames(items, ids), ...[...new Set(ids ?? [])].filter(id => items?.[id] && !requirementNames(items, [id]).length)];
// What a Realizes line holds: names separated by semicolons.
export const realizesOf = text => String(text ?? '').split(';').map(x => x.trim()).filter(Boolean);
// The Meaning, the part the owner approves: from the Items line to where the Tasks begin (the end of Research relied on); null with no Items line.
export function meaningOf(text) {
  const lines = dropInstructionLines(text).split('\n'), i = lines.findIndex(l => /^Items:/.test(l));
  if (i < 0) return null;
  const j = lines.findIndex((l, k) => k > i && /^## Tasks\s*$/.test(l));
  return lines.slice(i, j < 0 ? lines.length : j).join('\n').trimEnd();
}
// One `## <heading>` part of the plan: from its heading up to the next `## ` heading; null when there is none.
export function planPart(text, heading) {
  const lines = dropInstructionLines(text).split('\n'), i = lines.findIndex(l => l === `## ${heading}`);
  if (i < 0) return null;
  const j = lines.findIndex((l, k) => k > i && /^## /.test(l));
  return lines.slice(i, j < 0 ? lines.length : j).join('\n').trimEnd();
}
// "How each scenario is shown": `head`, `rows` {item, requirement, scenario, text, confirmedBy, raw}, `bad` non-five-cell rows.
// "Kit text proof": rows of File, Change, Sentence, Place, Why (backticks stripped from the file), or "not applicable: <why>".
function parseKitProof(text) {
  const t = String(text ?? '').trim(), rows = [], bad = [];
  for (const l of t.split('\n')) {
    const raw = l.trim();
    if (!raw.startsWith('|')) continue;
    const cells = raw.replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/).map(c => c.trim());
    if (cells.every(c => /^:?-+:?$/.test(c)) || /^file$/i.test(cells[0])) continue;
    if (cells.length !== 5) bad.push(raw);
    else rows.push({file: cells[0].replace(/^`+|`+$/g, '').trim(), change: cells[1].toLowerCase(), sentence: cells[2], place: cells[3], why: cells[4], raw});
  }
  return {present: Boolean(t), notApplicable: /^["“‘']?not applicable\b/i.test(t), rows, bad};
}
function parseShown(text) {
  const head = [], rows = [], bad = [];
  for (const l of String(text ?? '').split('\n')) {
    if (!/^\s*\|/.test(l)) continue;
    const raw = l.trim(), cells = raw.replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
    if (!head.length || cells.every(c => /^:?-+:?$/.test(c))) head.push(raw);
    else if (cells.length !== 4 && cells.length !== 5) bad.push(raw);
    else rows.push({item: unquote(cells[0]), requirement: unquote(cells[1]), scenario: /^\d+$/.test(cells[2]) ? Number(cells[2]) : unquote(cells[2]), text: cells[3], confirmedBy: unquote(cells[4] ?? '').toLowerCase(), raw});
  }
  return {head, rows, bad};
}
// The bullets at column 0 of a section, each with its continuation lines joined on.
const topBullets = text => { const out = []; for (const l of String(text ?? '').split('\n')) { if (/^- /.test(l)) out.push(l.slice(2)); else if (out.length && l.trim() && !/^#{1,6} /.test(l)) out[out.length - 1] += ` ${l.trim()}`; } return out.map(collapse); };
// "Risks and assumptions": Assumes/Risk bullets or "none" with a reason; `bad` holds each bullet that is neither.
function parseRisks(text) {
  const none = parseNoneSection(text), assumptions = [], risks = [], bad = [];
  if (!none.none) for (const b of topBullets(text)) {
    const a = /^Assumes:\s*(.*)$/i.exec(b), r = /^Risk:\s*(.*)$/i.exec(b);
    if (a) {
      const c = /^(.*?)\s*\((not checked|checked:\s*(.+?))\)\s*\.?$/i.exec(a[1]);
      if (c && c[1]) assumptions.push({text: c[1], checked: !/^not checked$/i.test(c[2]), how: c[3] ?? ''});
      else bad.push(`"${quote(b)}" does not end with "(checked: <how>)" or "(not checked)"`);
    } else if (r) {
      const at = r[1].search(/→|->/), cause = at < 0 ? '' : r[1].slice(0, at).trim(), limit = at < 0 ? '' : r[1].slice(at).replace(/^(→|->)\s*/, '').trim();
      if (cause && limit) risks.push({text: cause, limit}); else bad.push(`"${quote(b)}" has no "→ <what limits the damage>"`);
    } else bad.push(`"${quote(b)}" starts with neither "Assumes:" nor "Risk:"`);
  }
  return {none: none.none, reason: none.reason, assumptions, risks, bad, filled: none.filled};
}
// A decision may carry an "Ask" line, the question in the owner's words: the decisions that carry one are the owner's, and the ask on the plan opens with them.
const parseDecisions = text => splitSections(text, '###').map(d => { const b = bullets(d.lines); return {title: d.heading.trim(), choice: byLabel(b, 'Choice'), why: byLabel(b, 'Why'), rejected: byLabel(b, 'Rejected'), ask: byLabel(b, 'Ask'), hasAsk: b.some(x => x.label.toLowerCase() === 'ask')}; });
// A path in backticks that looks like a repository path: no space or glob, and a `/` or a file extension (a name with a `/` needs no extension). On the Read line a bare file name counts too.
export const PATH = /^(?:\.\/)?(?:[\w.@-]+(?:\/[\w.@-]+)*\.[A-Za-z][A-Za-z0-9]*|[\w.@-]+(?:\/[\w.@-]+)+)$/;
// A step: `- <n>.<m> <file>: <what becomes true>`; the file may stand in backticks, be marked `new:`, or be `(no file)`. `file` is null when none is named.
const STEP = /^- (\d+)\.(\d+)[ \t]+(.*)$/, FILE_PART = /^(new:[ \t]*)?`?(new:[ \t]*)?([^\s`:()]+)`?(?:[ \t]*\([^)]*\))?[ \t]*:[ \t]*(.*)$/s;
function parseStep(line) {
  const m = STEP.exec(line), rest = m[3].trim();
  if (/^\(no file\)/i.test(rest)) return {n: Number(m[1]), m: Number(m[2]), file: null, isNew: false, noFile: true, text: rest.replace(/^\(no file\)[ \t]*:?[ \t]*/i, '')};
  const f = FILE_PART.exec(rest);
  return {n: Number(m[1]), m: Number(m[2]), file: f && PATH.test(f[3]) ? f[3].replace(/^\.\//, '') : null, isNew: !!(f && (f[1] || f[2])), noFile: false, text: f ? f[4].trim() : rest};
}
const TASK_LABEL = /^(Realizes|Write|Read|Actions|Proof|Mechanical|Verify|Where|Profile):[ \t]*(.*)$/;
// The task format new plans use, and the mark a start records; atomic-1 stays readable as legacy.
export const PLAN_FORMAT = 'unified-1';
export const PLAN_FORMATS = [PLAN_FORMAT, 'atomic-1'];
export const isPlanFormat = f => PLAN_FORMATS.includes(f);
// Write/Read entries: a backticked path, `new:` marking a new one, or "none"; an inexact path is kept as written so the check refuses it.
const pathEntries = text => [...String(text ?? '').matchAll(/`([^`]+)`/g)].map(m => {
  const raw = m[1].trim(), isNew = /^new:\s*/i.test(raw);
  return {path: raw.replace(/^new:\s*/i, '').trim(), isNew, raw};
});
// The eligibility a task states before it is handed: `eligible`, or `ineligible: <why>`.
function parseMechanical(text) {
  const t = collapse(text);
  if (!t) return null;
  if (/^eligible\b/i.test(t)) return {eligible: true};
  const m = /^ineligible\b[ \t]*[:;,—–-]?[ \t]*(.*)$/i.exec(t);
  if (m) return {eligible: false, reason: m[1].trim()};
  return null;
}
const VERIFY_MODES = ['command', 'structural', 'observation'];
function parseVerify(text) {
  const m = /^`?([a-z]+)`?$/i.exec(collapse(text));
  return m && VERIFY_MODES.includes(m[1].toLowerCase()) ? m[1].toLowerCase() : null;
}
// A task's Proof line as the one command it runs and what that command should show: the first span in backticks and the rest.
function parseProof(text) {
  const t = String(text ?? '').trim(), spans = [...t.matchAll(/`([^`]+)`/g)];
  if (!spans.length) return {command: '', expected: collapse(t), spans: 0};
  const first = spans[0];
  return {command: first[1].trim(), expected: collapse(`${t.slice(0, first.index)} ${t.slice(first.index + first[0].length)}`), spans: spans.length};
}
// The fixed fields of a task's assignment: pinned and compared as one projection. `actions` are its approved actions that need a yes.
export function assignmentOf(task, {actions = []} = {}) {
  const t = task ?? {}, paths = v => (Array.isArray(v) ? v.map(x => (x && typeof x === 'object' ? x.path : x)) : []);
  const m = t.mechanical, v = t.verify || (m ? (m.eligible || t.proofCommand ? 'command' : 'observation') : null);
  return {
    task: t.n,
    warmAnchor: parseWarmAnchor(t.where),
    title: t.title ?? '',
    write: paths(t.write),
    read: paths(t.readPaths ?? t.read),
    mechanical: m ? (m.eligible ? 'eligible' : `ineligible: ${m.reason}`) : null,
    verify: v,
    proof: {command: t.proofCommand || null, expected: t.proofExpected || null},
    actions: [...(actions ?? [])],
  };
}
// A task's `Profile: <name>: <reason>` line as {name, reason}, or null; names are checked against TASK_SLOTS (profiles.mjs).
function parseProfileLine(text) {
  const t = String(text ?? '').trim();
  if (!t) return null;
  const m = /^([^:\s]+)\s*(?::\s*(.*))?$/.exec(t);
  return m ? {name: m[1], reason: (m[2] ?? '').trim()} : {name: t, reason: ''};
}
function parseTask(b) {
  const m = /^(\S+?)\.\s*(.*)$/.exec(b.title), labels = {}, steps = [];
  let cur = null;
  for (const l of b.lines) {
    const lm = TASK_LABEL.exec(l);
    if (lm) cur = labels[lm[1].toLowerCase()] = [lm[2].trim()];
    else if (STEP.test(l)) cur = steps[steps.push([l.trim()]) - 1];
    else if (!l.trim() || /^[-*] /.test(l)) cur = null;
    else if (cur) cur.push(l.trim());
  }
  const lines = steps.map(s => s.join(' ')), actionsText = (labels.actions ?? []).join('\n'), readText = (labels.read ?? []).join('\n');
  const writeText = (labels.write ?? []).join('\n'), mechanicalText = (labels.mechanical ?? []).join(' '), verifyText = (labels.verify ?? []).join(' '), verify = parseVerify(verifyText);
  const fresh = 'write' in labels || 'mechanical' in labels || 'verify' in labels, proof = parseProof((labels.proof ?? []).join('\n'));
  // Read keeps its text for prose consumers; the exact paths live beside it for the new format's checks and assignment.
  return {n: /^\d+$/.test(m[1]) ? Number(m[1]) : null, title: m[2].trim(), realizes: (labels.realizes ?? []).join('\n'),
    read: readText, readText, readPaths: fresh ? pathEntries(readText) : null, write: fresh ? pathEntries(writeText) : undefined, writeText,
    mechanical: parseMechanical(mechanicalText), mechanicalText, verify, verifyText, hasVerify: 'verify' in labels, fresh,
    actionsText, actions: actionsOfTask(actionsText), proof: (labels.proof ?? []).join('\n'), proofCommand: proof.command, proofExpected: proof.expected, proofSpans: proof.spans,
    where: (labels.where ?? []).join('\n'), profile: parseProfileLine((labels.profile ?? []).join(' ')), steps: lines.map(parseStep), stepsText: lines.join('\n')};
}
// The actions a task takes: the text of its "Actions:" line split at semicolons; "none", or no line at all, is no action.
const actionsOfTask = text => startsNone(text) ? [] : String(text ?? '').split(/;|\n/).map(collapse).filter(Boolean);
// The actions of the Meaning's section "Actions that need a yes": one for each bullet; "none" (with its reason), or no section, is no action.
const actionsOfMeaning = text => parseNoneSection(text).none ? [] : topBullets(text);
const NO_SHOWN = {head: [], rows: [], bad: []};
// "Parts affected": a bullet per part with its path(s) in backticks (folder ends in `/`, `new:` marks a new part); last bullet is evidence.
// {parts: [{path, folder, isNew}], bullets}; a path word is PATH-shaped, or a folder ending in `/`.
const partWord = w => {
  const path = w.replace(/^\.\//, '');
  if (path.endsWith('/')) return /^[\w.@-]+(?:\/[\w.@-]+)*\/$/.test(path);
  return PATH.test(path);
};
function parseParts(text) {
  const bullets = topBullets(text), parts = [];
  for (const b of bullets.slice(0, -1)) for (const m of b.matchAll(/`([^`]+)`/g)) {
    const fresh = /^\s*new:/i.test(m[1]) || /\bnew:\s*$/i.test(b.slice(0, m.index));
    const words = m[1].replace(/^\s*new:/i, '').trim().split(/\s+/).filter(Boolean);
    // A multi-word span (often a command) contributes only when every word is a path; otherwise none of it is a part.
    if (words.length > 1 && !words.every(partWord)) continue;
    for (const w of words) {
      const path = w.replace(/^\.\//, '');
      if (/^[\w.@-]+(?:\/[\w.@-]*)*$/.test(path)) parts.push({path: path.replace(/\/+$/, ''), folder: path.endsWith('/'), isNew: fresh});
    }
  }
  return {parts, bullets};
}
// A file lies inside a listed part when it is that path or below it.
export const inParts = (file, parts) => (parts ?? []).some(p => file === p.path || file.startsWith(`${p.path}/`));
// The Review line and its Why: {level, why, line, legacy}. Older forms: four-depth plan/delivery, and yes/no (yes review, no check).
function parseReview(head) {
  const at = re => re.exec(head)?.[1], line = collapse(at(/^Review:[ \t]*(.*?)[ \t]*$/m) ?? '');
  const why = collapse((/^Why:[ \t]*([^\n]*(?:\n(?![ \t]*\n)[^\n]*)*)/m.exec(head)?.[1] ?? ''));
  if (line) {
    const m = /^plan[ \t]+([a-z]+)[ \t]*[·,;][ \t]*delivery[ \t]+[a-z]+\s*$/i.exec(line), word = line.toLowerCase();
    if (m) return {level: OLD_LEVEL[m[1].toLowerCase()] ?? '', why, line, legacy: 'depths'};
    return {level: LEVELS.includes(word) ? word : '', why, line, legacy: ''};
  }
  const old = collapse(at(/^Independent review:[ \t]*(.*?)[ \t]*$/m) ?? ''), word = /^[a-z]+/i.exec(old)?.[0].toLowerCase();
  if (word === 'yes' || word === 'no') return {level: word === 'yes' ? 'review' : 'check', why: word === 'no' && old.includes(':') ? old.slice(old.indexOf(':') + 1).trim() : '', line: old, legacy: word};
  return {level: '', why, line: old, legacy: old ? 'bad' : ''};
}
// ---- the three ratings (rule ratings): `Risk: <low | middle | high> [(first guess)]: <reason>`, likewise Openness and Reach, and the owner's `Path: simple: <their words>`.
export const RATINGS = ['low', 'middle', 'high'];
export const FACTORS = ['risk', 'openness', 'reach'];
const FACTOR_LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'};
// One rating line with the indented lines that run on from it: {line, rating, reason, guess}; line is '' when there is none.
function parseRating(head, label) {
  const m = new RegExp(`^${label}:[ \\t]*([^\\n]*(?:\\n[ \\t]+\\S[^\\n]*)*)`, 'm').exec(head);
  if (!m) return {line: '', rating: '', reason: '', guess: false};
  const line = collapse(m[1]), r = /^([^\s:·;,()]*)[ \t]*(\(first guess\))?[ \t]*(?:[:·;,—–-][ \t]*)?(.*)$/i.exec(line);
  return {line, rating: r[1].toLowerCase(), reason: r[3].trim(), guess: Boolean(r[2])};
}
// The Path line: {line, simple, words, inPlace, check}; simple records the owner's word, in place records the look that shows it right.
function parsePath(head) {
  const line = collapse(/^Path:[ \t]*([^\n]*(?:\n[ \t]+\S[^\n]*)*)/m.exec(head)?.[1] ?? '');
  const place = /^in[ \t-]+place\b[ \t]*(?:[:·;,—–-][ \t]*)?(.*)$/i.exec(line);
  if (place) return {line, simple: false, words: '', inPlace: true, check: place[1].trim()};
  const m = /^([a-z]+)\b[ \t]*(?:[:·;,—–-][ \t]*)?(.*)$/i.exec(line);
  return {line, simple: m?.[1].toLowerCase() === 'simple', words: m ? m[2].trim() : '', inPlace: false, check: ''};
}
// The ratings of a plan, from the lines above the Meaning's first heading; `present` when any of the three lines is there.
function parseRatings(head) {
  const out = {risk: parseRating(head, 'Risk'), openness: parseRating(head, 'Openness'), reach: parseRating(head, 'Reach'), path: parsePath(head)};
  return {...out, present: FACTORS.some(f => out[f].line !== '')};
}
// Ways: in-place, simple, ask-first (asked before plan review), review-first (reviewed before the owner is asked).
export const CONDITIONS = ['simple', 'beyond', 'open', 'requirement-text', 'kit-text', 'in-place', 'ask-first', 'review-first', 'findings'];
// Whether a `When:` condition is due: no condition, no ratings (holds is null), or the condition holds; `or` names two alternatives.
export const isDue = (when, holds) => !when || !holds || String(when).split(/\s+or\s+/).some(w => holds[w.trim()] === true);
export const conditionOk = when => String(when ?? '').split(/\s+or\s+/).every(w => CONDITIONS.includes(w.trim()));
// The conditions that hold for a plan text with ratings (the `holds` of `follows`); null for a plan with none, so that every step and section is due.
export const holdsOf = (text, kitText = false) => { const p = parsePlan(text ?? ''); return p.ratings?.present ? follows({...p, kitText}).holds : null; };
// The `## Smoke` declaration: a bound smoke proof (a backticked command and the task whose Proof holds it, "(Task N)") or `not applicable: <reason>`.
// kind: none (no section) | not-applicable | proof | invalid. The gates, not this parser, judge it against the changed paths.
function parseSmoke(text) {
  const raw = String(text ?? '').replace(/^## Smoke[ \t]*\n?/i, '').trim();
  if (!raw) return {present: false, kind: 'none', text: ''};
  const na = /^not applicable\s*:\s*(\S[\s\S]*)$/i.exec(raw);
  if (na) return {present: true, kind: 'not-applicable', reason: na[1].trim(), text: raw};
  const command = /`([^`\n]+)`/.exec(raw)?.[1].trim() ?? null, task = /\btask\s+(\d+)\b/i.exec(raw)?.[1] ?? null;
  if (command && task) return {present: true, kind: 'proof', command, task: Number(task), text: raw};
  return {present: true, kind: 'invalid', text: raw};
}
function parseExecutionExceptions(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return {present: false, none: true, text: '', bullets: []};
  const body = raw.replace(/^## Execution exceptions[ \t]*\n?/i, '').trim();
  const list = topBullets(body);
  const none = !body || startsNone(list[0] ?? body);
  return {present: true, none, text: body, bullets: none ? [] : list};
}
function parseDeliverySection(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return null;
  const secs = splitSections(raw, '##'), find = re => textOf(secs.find(s => re.test(s.heading)));
  return {
    present: true,
    diffSummary: find(/^Diff summary$/i),
    proved: find(/^What the agent proved$/i),
    humanAcceptance: find(/^Human acceptance$/i),
    followUpsRaised: find(/^Follow-ups raised$/i),
    whatAcceptanceDoes: find(/^What acceptance does$/i),
  };
}
function parseChangePlan(text) {
  const sections = parseChangeSections(text);
  const intentSecs = splitSections(sections.intent, '##'), findIntent = re => textOf(intentSecs.find(s => re.test(s.heading)));
  const ratingsText = findIntent(/^Ratings & models$/i) || sections.intent;
  const ratings = parseRatings(ratingsText), review = parseReview(sections.plan.meaning || sections.intent);
  const models = collapse(/^Models:[ \t]*(.*)$/m.exec(ratingsText)?.[1] ?? '');
  const items = (/^Items:[ \t]*(.*?)[ \t]*$/m.exec(sections.intent)?.[1] ?? '').split(',').map(s => unquote(s.trim())).filter(Boolean);
  const intent = {
    items,
    purpose: findIntent(/^Purpose$/i),
    ratingsAndModels: findIntent(/^Ratings & models$/i),
    models,
    whatChanges: findIntent(/^What changes$/i),
    definitionOfDone: findIntent(/^Definition of Done$/i),
    notIncluded: findIntent(/^Not included$/i),
    dependsOn: dependsTokens(findIntent(/^Depends on$/i)),
    dependsNone: startsNone(findIntent(/^Depends on$/i)),
    capabilityDeltas: findIntent(/^Capability deltas$/i),
    actions: actionsOfMeaning(findIntent(new RegExp(`^${ACTIONS_LABEL}$`, 'i'))),
    followUps: findIntent(/^Follow-ups taken up$/i),
  };
  const planSecs = splitSections(sections.plan.meaning, '##');
  const meaning = {
    Review: review.line,
    ...(['yes', 'no', 'bad'].includes(review.legacy) ? {} : {Why: review.why}),
    ...(ratings.present ? {Risk: ratings.risk.line, Openness: ratings.openness.line, Reach: ratings.reach.line, ...(ratings.path.line ? {Path: ratings.path.line} : {})} : {}),
  };
  for (const s of planSecs) meaning[s.heading] = s.lines.join('\n').trim();
  const M = label => meaning[Object.keys(meaning).find(k => k.toLowerCase() === label.toLowerCase())] ?? '';
  const researchSection = M('Research relied on');
  const research = firstBullet(researchSection.split('\n')) || researchSection;
  const taskBlocks = splitSections(sections.plan.tasks, '###').map(s => ({title: s.heading.trim(), lines: s.lines}));
  const body = b => b.lines.join('\n').trim(), find = re => taskBlocks.find(b => re.test(b.title)), tests = find(/^tests$/i), docs = find(/^documentation$/i);
  const executionExceptions = parseExecutionExceptions(sections.plan.exceptions);
  return {
    format: 'change',
    barePlanHeading: /^# Plan[ \t]*$/m.test(sections.plan.meaning),
    intentHash: sections.intent.trim() ? hashSections(text).intent : null,
    name: /^# Plan:[ \t]*(.+?)\s*$/m.exec(sections.plan.meaning)?.[1] ?? '',
    items,
    intent,
    meaning,
    alternatives: topBullets(M('Simpler alternatives considered')),
    risks: parseRisks(M('Risks and assumptions')),
    decisions: parseDecisions(M('Decisions')),
    shown: parseShown(M('How each scenario is shown')),
    kitProof: parseKitProof(M('Kit text proof')),
    smoke: parseSmoke(M('Smoke')),
    affected: parseParts(M('Parts affected')),
    actions: actionsOfMeaning(M(ACTIONS_LABEL) || findIntent(new RegExp(`^${ACTIONS_LABEL}$`, 'i'))),
    executionExceptions,
    review,
    ratings,
    research: {none: startsNone(research), cited: [...new Set([...researchSection.matchAll(/#(\d+)/g)].map(m => Number(m[1])))]},
    tests: parseNoneSection(tests ? body(tests) : ''),
    documentation: parseNoneSection(docs ? body(docs) : ''),
    tasks: taskBlocks.filter(b => b !== tests && b !== docs && /^(\S+?)\.\s*/.test(b.title)).map(parseTask),
    delivery: parseDeliverySection(sections.delivery),
  };
}
export function parsePlan(text) {
  try {
    text = dropInstructionLines(String(text ?? '').replace(/\r\n/g, '\n'));
    if (isChangeFormat(text)) return parseChangePlan(text);
    const top = [], sections = [], blocks = [];
    let mode = 'top', cur = null;
    for (const l of text.split('\n')) {
      const h = /^## (.+?)\s*$/.exec(l);
      if (h) {
        if (mode !== 'after' && /^tasks$/i.test(h[1])) mode = 'tasks';
        else if (mode === 'tasks' || mode === 'after') mode = 'after';
        else { mode = 'meaning'; sections.push(cur = {heading: h[1], lines: []}); }
      } else if (mode === 'top') top.push(l);
      else if (mode === 'meaning') cur.lines.push(l);
      else if (mode === 'tasks') { const b = /^### (.*)$/.exec(l); if (b) blocks.push({title: b[1].trim(), lines: []}); else if (blocks.length) blocks.at(-1).lines.push(l); }
    }
    const head = top.join('\n'), review = parseReview(head), ratings = parseRatings(head);
    const meaning = {Review: review.line, ...(['yes', 'no', 'bad'].includes(review.legacy) ? {} : {Why: review.why}),
      ...(ratings.present ? {Risk: ratings.risk.line, Openness: ratings.openness.line, Reach: ratings.reach.line, ...(ratings.path.line ? {Path: ratings.path.line} : {})} : {})};
    for (const s of sections) meaning[s.heading] = s.lines.join('\n').trim();
    const M = label => meaning[Object.keys(meaning).find(k => k.toLowerCase() === label.toLowerCase())] ?? '';
    const researchSection = M('Research relied on');
    const research = firstBullet(researchSection.split('\n')) || researchSection;
    const body = b => b.lines.join('\n').trim(), find = re => blocks.find(b => re.test(b.title)), tests = find(/^tests$/i), docs = find(/^documentation$/i);
    return {
      format: 'legacy',
      name: /^# Plan:[ \t]*(.+?)\s*$/m.exec(head)?.[1] ?? '',
      items: (/^Items:[ \t]*(.*?)[ \t]*$/m.exec(head)?.[1] ?? '').split(',').map(s => unquote(s.trim())).filter(Boolean),
      intent: null,
      meaning,
      alternatives: topBullets(M('Simpler alternatives considered')),
      risks: parseRisks(M('Risks and assumptions')),
      decisions: parseDecisions(M('Decisions')),
      shown: parseShown(M('How each scenario is shown')),
      kitProof: parseKitProof(M('Kit text proof')),
      smoke: parseSmoke(M('Smoke')),
      affected: parseParts(M('Parts affected')),
      actions: actionsOfMeaning(M(ACTIONS_LABEL)),
      executionExceptions: parseExecutionExceptions(M('Execution exceptions')),
      review,
      ratings,
      // Every citation of the whole section, in order and once each: later bullets and continuation lines count.
      research: {none: startsNone(research), cited: [...new Set([...researchSection.matchAll(/#(\d+)/g)].map(m => Number(m[1])))]},
      tests: parseNoneSection(tests ? body(tests) : ''),
      documentation: parseNoneSection(docs ? body(docs) : ''),
      tasks: blocks.filter(b => b !== tests && b !== docs && /^(\S+?)\.\s*/.test(b.title)).map(parseTask),
      delivery: null,
    };
  } catch {
    return {format: 'legacy', name: '', items: [], intent: null, meaning: {}, alternatives: [], risks: parseRisks(''), decisions: [], shown: NO_SHOWN, kitProof: parseKitProof(''), affected: {parts: [], bullets: []}, actions: [], executionExceptions: parseExecutionExceptions(''), review: parseReview(''), ratings: parseRatings(''), research: {none: false, cited: []},
      tests: parseNoneSection(''), documentation: parseNoneSection(''), tasks: [], delivery: null};
  }
}

// The steps of each task numbered in order, `<task>.1`, `<task>.2`…: {text, notes}, a note for each task whose steps were out of order.
export function renumberSteps(text) {
  const notes = [], out = []; let task = null, m = 0, was = [], now = [], tasks = false;
  const flush = () => { if (task !== null && was.join() !== now.join()) notes.push(`task ${task}: steps ${was.join(', ')} renumbered ${now.join(', ')}`); was = []; now = []; m = 0; };
  for (const l of String(text ?? '').split('\n')) {
    if (/^## /.test(l)) { flush(); task = null; tasks = /^## Tasks\s*$/.test(l); }
    const h = tasks && /^### (\d+)\./.exec(l), st = task !== null && /^- (\d+\.\d+)([ \t].*)$/.exec(l);
    if (tasks && /^### /.test(l)) { flush(); task = h ? Number(h[1]) : null; }
    if (st) { was.push(st[1]); now.push(`${task}.${++m}`); out.push(`- ${task}.${m}${st[2]}`); } else out.push(l);
  }
  flush();
  return {text: out.join('\n'), notes};
}
// A problem checkPlan reports about the Tests, the Documentation or the tasks: the part written after the Meaning is approved.
export const tasksPartProblem = s => /^(Tests\b|Documentation\b|Tasks:|task \S+?:|task \S+ still|the plan has no task)/.test(s);

// Never normalize a grant or a candidate into a different repository path. Only a literal final slash grants descendants.
const safePath = p => typeof p === 'string' && /^[\w.@-]+(?:\/[\w.@-]+)*\/?$/.test(p) && !/(?:^|\/)\.{1,2}(?:\/|$)/.test(p);
const protectedPath = p => /(?:^|\/)\.(?:git|govkit)(?:\/|$)|^(?:plans|items)(?:\/|$)/i.test(p);
export const pathIn = (path, grants) => safePath(path) && !protectedPath(path) && (grants ?? []).some(g =>
  safePath(g) && (path === g || (g.endsWith('/') && path.startsWith(g))));

function pathProblem(path, write) {
  if (!path) return 'is empty';
  if (/^\.\//.test(path)) return 'is written with a leading dot-slash; give the exact path without it, as the repository names it';
  if (/[*?\[\]{}]/.test(path)) return 'is a glob; list the exact files, never a pattern';
  if (path.startsWith('/') || path.startsWith('\\') || path.split('/').includes('..')) return 'points outside the repository; give a path relative to its top folder';
  if (write && (protectedPath(path) || /^capabilities(?:\/|$)/i.test(path))) return 'is protected and cannot be a write target';
  if (!write && path.endsWith('/')) return 'is a folder; list the exact files inside it';
  if (/\s/.test(path)) return 'holds a space; give one repository path at a time';
  if (!safePath(path) || (!path.endsWith('/') && !PATH.test(path))) return 'is not an exact repository path, relative to the top folder';
  return '';
}
// Exact Write/Read lists and the step edit boundary of a task in a new format. A list entry is never normalized away.
function taskBoundaryProblems(t, who) {
  const out = [], list = (label, raw, entries) => {
    if (!String(raw ?? '').trim()) { out.push(`${who}: ${label} is missing or empty; list each exact file in backticks, or write "none"`); return []; }
    // "none" empties the list only as the word alone: a path or any other text after it is refused, never read as an empty list.
    if (/^none$/i.test(String(raw).trim())) return [];
    if (startsNone(raw)) { out.push(`${who}: ${label} holds text after "none"; write "none" alone for no path, or list each exact path in backticks`); return []; }
    const outside = String(raw).replace(/`[^`]*`/g, ' ').replace(/\bnew:\s*/gi, ' ').replace(/[\s,;]/g, '');
    if (outside) out.push(`${who}: ${label} holds "${quote(outside)}" outside backticks; write each exact path in backticks, or write "none"`);
    const seen = new Set();
    for (const e of (Array.isArray(entries) ? entries : [])) {
      const problem = pathProblem(e.path, label === 'Write');
      if (problem) { out.push(`${who}: ${label} lists "${quote(e.raw)}", which ${problem}`); continue; }
      if (seen.has(e.path)) { out.push(`${who}: ${label} lists "${e.path}" twice; remove the copy`); continue; }
      seen.add(e.path);
    }
    return [...seen];
  };
  const write = list('Write', t.writeText, t.write), read = list('Read', t.readText, t.readPaths);
  for (const p of read) if (pathIn(p, write)) out.push(`${who}: Write and Read both list "${p}"; a file is edited or read, not both`);
  for (const p of write.filter(p => p.endsWith('/'))) {
    const root = p.slice(0, -1);
    if (write.includes(root) || read.includes(root) || write.some(q => q !== p && pathIn(q, [p])))
      out.push(`${who}: Write folder "${p}" overlaps another Write or Read entry`);
  }
  for (const s of t.steps ?? []) if (s.file && !pathIn(s.file, write)) out.push(`${who}: step ${s.n}.${s.m} edits ${s.file}, which is not on its Write list`);
  return out;
}
// The legacy atomic-1 eligibility gate: Mechanical, cheap-executor and a worker when eligible, and one proof command.
function atomicTaskProblems(t, who) {
  const out = taskBoundaryProblems(t, who), m = t.mechanical, command = String(t.proofCommand ?? '').trim(), expected = String(t.proofExpected ?? '').trim();
  if (!String(t.mechanicalText ?? '').trim()) out.push(`${who}: Mechanical is missing or empty; write "eligible", or "ineligible: <why>"`);
  else if (!m) out.push(`${who}: Mechanical is neither "eligible" nor "ineligible: <why>"`);
  else if (!m.eligible && !m.reason) out.push(`${who}: Mechanical is ineligible with no reason; write "ineligible: <why it needs judgment or final wording>"`);
  if (m?.eligible) {
    if (!TASK_WORKERS.includes(t.profile?.name)) out.push(`${who}: an eligible task is handed to a worker profile; write "Profile: executor: <why>" or "Profile: strong-executor: <why>"`);
    if (!String(t.where ?? '').trim() || /^here\b/i.test(String(t.where ?? '').trim())) out.push(`${who}: an eligible task is handed to a worker; write "Where: a worker"`);
    if (!command) out.push(`${who}: Proof of an eligible task gives no command; write \`<one command>\` <what it should show>`);
    else if ((t.proofSpans ?? 0) > 1) out.push(`${who}: Proof of an eligible task holds more than one command; write one command and its expected result`);
    else if (!expected) out.push(`${who}: Proof of an eligible task gives no expected result; say what the command should show`);
  }
  return out;
}
// A unified-1 task: Verify chooses how Proof is checked; command needs a backticked command and result, structural accepts one or "none", observation takes a description.
function unifiedTaskProblems(t, who) {
  const out = taskBoundaryProblems(t, who), vt = String(t.verifyText ?? '').trim(), mode = t.verify, command = String(t.proofCommand ?? '').trim(), expected = String(t.proofExpected ?? '').trim(), proof = String(t.proof ?? '').trim();
  if (!vt) { out.push(`${who}: Verify is missing or empty; write one of ${VERIFY_MODES.join(', ')}`); return out; }
  if (!mode) { out.push(`${who}: Verify is "${quote(vt)}"; it is one of ${VERIFY_MODES.join(', ')}`); return out; }
  if (mode === 'observation') {
    if (!proof) out.push(`${who}: Proof of an observation task gives no review description; say what the reviewer checks`);
  } else if (mode === 'structural' && startsNone(proof)) {
    // "none" is a valid structural proof: the boundary and evidence check is the verification.
  } else {
    if (!command) out.push(`${who}: Proof of a ${mode} task gives no backticked ${mode === 'structural' ? 'structural/limit command or "none"' : 'command'}`);
    else if ((t.proofSpans ?? 0) > 1) out.push(`${who}: Proof of a ${mode} task holds more than one command; write one command and its expected result`);
    else if (!expected) out.push(`${who}: Proof of a ${mode} task gives no expected result; say what the command should show`);
  }
  return out;
}
// Non-blocking warnings for tasks that may be oversized (>4 Write: files or >5 steps).
export function planWarnings(plan) {
  const out = [];
  for (const t of plan?.tasks ?? []) {
    const who = `task ${t.n ?? '?'}`;
    const writes = (t.write ?? []).length, steps = (t.steps ?? []).length;
    if (writes > 4) out.push(`${who}: Write lists ${writes} files (more than 4); consider splitting into smaller tasks`);
    if (steps > 5) out.push(`${who}: ${steps} steps (more than 5); consider splitting into smaller tasks`);
    // Heuristic coupling: four or more files across two or more directories on the executor are likely to need more than a mechanical worker.
    const dirs = new Set((t.write ?? []).map(x => String(typeof x === 'string' ? x : x.path).split('/').slice(0, -1).join('/')));
    if ((t.profile?.name === 'executor' || (t.profile == null && !/^here\b/i.test(String(t.where ?? '').trim()))) && writes >= 4 && dirs.size >= 2) out.push(`${who}: Write lists ${writes} files across ${dirs.size} directories on executor; consider strong-executor or splitting`);
  }
  return out;
}
// `due`: for a plan with ratings, the headings of the Meaning's sections that the template makes due and required (records.mjs `dueSections`); the plan check requires those and no others.
// Without it a plan with ratings is asked for every section. `blocks`: likewise for the `### ` blocks of the tasks part (records.mjs `dueBlocksOf`).
// `kit`: for a project that keeps a size list for its kit text, `{isText(path), isFolder(path), sizes}` (text-size.mjs `isKitText`, `isKitTextFolder` and `proofSizes` of the plan's rows),
// given by the caller so that this file does not read the kit's text; without it the proof of kit text is not checked.
export function checkPlan(plan, {items = {}, baseline = undefined, researchCount = 0, research = null, placeholders = [], forAsk = false, raised = false, due = null, blocks = null, kit = null, format = undefined, gatesConfig = null, reopenedTasks = [], freshWarmTasks = [], ceiling = null} = {}) {
  const out = [], p = plan ?? {}, ids = p.items ?? [], rated = Boolean(p.ratings?.present);
  // The format a plan's tasks are held to: the one its start recorded (`format`), else the label its tasks carry. Pre-format plans keep old checks.
  const fmt = isPlanFormat(format) ? format : format === undefined ? ((p.tasks ?? []).some(t => t.hasVerify) ? PLAN_FORMAT : (p.tasks ?? []).some(t => t.fresh) ? 'atomic-1' : null) : null;
  if (!p.name && !p.barePlanHeading) out.push('the plan has no name in its title');
  if (!ids.length) out.push('the plan names no item');
  hasPlaceholder("the plan's name", p.name, out, placeholders);
  ids.forEach(id => hasPlaceholder('the plan\'s Items line', id, out, placeholders));
  for (const id of dupes(ids)) out.push(`the plan names item "${id}" twice`);
  for (const id of new Set(ids)) if (!items?.[id]) out.push(`the item "${id}" is not found; the items are ${Object.keys(items ?? {}).join(', ') || 'none'}`);

  const meaning = p.meaning ?? {}, M = label => meaning[Object.keys(meaning).find(k => k.toLowerCase() === label.toLowerCase())] ?? '';
  const files = (p.tasks ?? []).flatMap(t => (t.write ?? []).map(x => typeof x === 'string' ? x : x.path));
  const ratings = Object.fromEntries(FACTORS.map(f => [f, p.ratings?.[f]?.rating]));
  const capabilityDeltas = p.intent?.capabilityDeltas && !/^none\b/i.test(p.intent.capabilityDeltas.trim()) ? [p.intent.capabilityDeltas] : [];
  const ultraLight = gatesConfig && p.format === 'change' && isAllLowUnprotected({files, ratings, capabilityDeltas}, gatesConfig);
  if (ultraLight && !p.intentHash) out.push('Plan: # Intent hash is missing');
  const present = new Set();
  // The section of the actions that need a yes is required only for the ask (a plan opened before it was added is read as "none" and not refused).
  for (const label of (ultraLight ? ['Executive summary', 'How each scenario is shown', 'Parts affected'] : rated ? (due ? due : [...MEANING_LABELS.filter(l => l !== 'Review'), 'Parts affected']) : MEANING_LABELS).filter(l => l !== ACTIONS_LABEL).concat(rated && forAsk ? [ACTIONS_LABEL] : [])) {
    if (!M(label).trim()) out.push(`Meaning: "${label}" is missing or empty`); else present.add(label);
  }
  for (const [label, v] of Object.entries(meaning)) hasPlaceholder(`Meaning: "${label}"`, v, out, placeholders);
  hasPlaceholder('Tests', p.tests?.text, out, placeholders);
  hasPlaceholder('Documentation', p.documentation?.text, out, placeholders);

  if (present.has('Decisions')) for (const d of p.decisions ?? []) for (const [k, v] of [['Choice', d.choice], ['Why', d.why], ['Rejected', d.rejected]]) {
    if (!v.trim()) out.push(`Decisions: "${d.title}" has no ${k}`);
  }
  if (present.has('Decisions')) for (const d of p.decisions ?? []) if (d.hasAsk && !d.ask.trim()) out.push(`Decisions: "${d.title}" has an empty Ask; write the question in the owner's words, or leave the line out`);
  if (present.has('How each scenario is shown')) {
    const shown = p.shown ?? NO_SHOWN, rows = shown.rows, unique = [...new Set(ids)], hasBaseline = baseline !== undefined;
    const full = hasBaseline ? criteriaOf(items, unique, baseline) : null, scen = hasBaseline ? full.filter(s => s.status !== 'unknown') : scenariosOf(items, unique);
    const required = hasBaseline ? scen.filter(s => s.authored) : scen;
    if (hasBaseline) out.push(...baselineProblems(items, unique, baseline));
    for (const b of shown.bad) out.push(`How each scenario is shown: the row "${quote(b)}" has not five cells (Item, Requirement, Scenario, What the owner will see, Confirmed by)`);
    for (const m of rows) {
      if (!m.text) out.push(`How each scenario is shown: the row for ${m.item} · ${m.requirement} · ${m.scenario} says nothing in "What the owner will see"`);
      if (!['owner', 'proof'].includes(m.confirmedBy)) out.push(`How each scenario is shown: the row for ${m.item} · ${m.requirement} · ${m.scenario} needs "owner" or "proof" in Confirmed by${m.confirmedBy ? ` (it says "${m.confirmedBy}")` : ''}`);
    }
    const list = scen.map(s => `- ${s.item} · ${s.requirement} · ${s.scenario} (${s.name})`).join('; ');
    // Omitted unchanged scenarios are explicitly allowed; changed, added and removed scenarios are each required.
    for (const s of required) {
      if (!rows.some(m => exactRef(m, s))) out.push(hasBaseline
        ? `How each scenario is shown: ${s.item} · ${s.requirement} · scenario ${s.scenario} "${s.name}" (${s.status}) has no row`
        : `How each scenario is shown: ${s.item} · ${s.requirement} · scenario ${s.scenario} "${s.name}" has no row`);
    }
    for (const m of rows) {
      if (scen.some(s => exactRef(m, s))) continue;
      out.push(`How each scenario is shown: "${m.item} · ${m.requirement} · ${m.scenario}" matches no scenario of the items; the scenarios are: ${list || 'none'}`);
    }
  }
  if (kit) out.push(...kitProofProblems(p, kit));
  if (rated) {
    const k = p.ratings;
    for (const f of FACTORS) {
      const L = FACTOR_LABEL[f], r = k[f];
      if (!r.line) { out.push(`${L}: the line is missing; write "${L}: <${RATINGS.join(' | ')}>: <the reason>"`); continue; }
      if (!RATINGS.includes(r.rating)) out.push(`${L}: the rating is ${r.rating ? `"${quote(r.rating)}"` : 'missing'}; it is one of ${RATINGS.join(', ')}`);
      if (!r.reason) out.push(`${L}: the reason is missing; say in one line why it is rated so`);
      if (forAsk && r.guess) out.push(`${L}: still marked as a first guess; make it firm before the ask`);
    }
    if (p.review?.line) out.push('Review: the plan holds both ratings and a "Review:" line; keep the ratings, or the Review line');
    if (k.path.inPlace) { if (!k.path.check) out.push('Path: the look or command that will show the edit right is missing; write "Path: in place: <the look or command>"'); }
    else if (k.path.line && !k.path.simple) out.push(`Path: "${quote(k.path.line)}" is not "simple" or "in place"; write "Path: simple: <the owner's words>" or "Path: in place: <the look or command>"`);
    else if (k.path.simple && !k.path.words) out.push('Path: the owner\'s words are missing; write "Path: simple: <the owner\'s words>"');
  } else if (present.has('Review')) {
    const r = p.review ?? {};
    if (r.legacy === 'bad') out.push(`Review: the old "Independent review" line is neither "yes" nor "no"; write "Review: ${LEVELS.join(' | ')}"`);
    else if (r.legacy === 'no' && !r.why) out.push('Review: "no" needs the reason the change is a small, bounded, low-risk edit');
    else if (r.legacy !== 'yes' && r.legacy !== 'no') {
      if (!LEVELS.includes(r.level)) out.push(`Review: the level is ${r.line ? `"${quote(r.line)}"` : 'missing'}; it is one of ${LEVELS.join(', ')} (write "Review: <level>")`);
      if (!r.why) out.push('Review: the Why line is missing; say in one or two lines which factors decided the level');
    }
  }
  if (present.has('Simpler alternatives considered')) {
    const n = (p.alternatives ?? []).length;
    if (!n) out.push('Simpler alternatives considered: holds no bullet; give one to three simpler options, or one bullet saying this is the simplest way, and why');
    else if (n > 3) out.push(`Simpler alternatives considered: holds ${n} bullets; one to three`);
  }
  if (present.has('Risks and assumptions')) {
    const k = p.risks ?? {none: false, assumptions: [], risks: [], bad: []};
    if (k.none) { if (!k.reason) out.push('Risks and assumptions: "none" has no reason'); }
    else {
      if (!k.assumptions.length && !k.risks.length && !k.bad.length) out.push('Risks and assumptions: holds no bullet; write "Assumes:" and "Risk:" bullets, or "none" with the reason');
      for (const b of k.bad) out.push(`Risks and assumptions: ${b}`);
    }
  }
  if (present.has('Research relied on')) {
    const r = p.research ?? {none: false, cited: []};
    if (!r.none && !r.cited.length) out.push('Research relied on: neither "none" nor any #<n> entry');
    if (rated && !r.cited.length && follows(p).research !== 'repository') out.push('Research relied on: the ratings take research beyond the repository, so it must cite a research entry (#<n>); "none" is not enough');
    for (const n of r.cited) if (n < 1 || n > researchCount) out.push(`Research relied on: #${n} is not an entry of the research ledger (it holds ${researchCount})`);
    if (research) for (const n of r.cited) {
      const e = research.find(x => x.entry === n);
      if (e?.kind === 'question') out.push(`Research relied on: #${n} is a question${e.answered ? ' that a report answers' : ' no report answers yet'}; cite the report or note that holds the finding`);
    }
  }
  // The blocks of the tasks part that the template makes due are required; a block it leaves out is not.
  const simplePath = rated && follows(p).path === 'simple';
  for (const [label, s] of [['Tests', p.tests], ['Documentation', p.documentation]].filter(([l]) => !ultraLight && (!blocks || blocks.includes(l)))) {
    if (!s || !s.filled) out.push(`${label}: not filled (the section holds no bullet)`);
    else if (s.none && !s.reason) out.push(`${label}: "none" has no reason`);
  }

  const tasks = p.tasks ?? [];
  if (!tasks.length) out.push('the plan has no task');
  const nums = tasks.map(t => t.n);
  for (const n of new Set(nums.filter((x, i) => x !== null && nums.indexOf(x) !== i))) out.push(`Tasks: number ${n} is used twice`);
  if (tasks.length && nums.some((n, i) => n !== i + 1)) out.push(`Tasks: numbers must run 1, 2, 3… (found ${nums.map(n => n ?? '?').join(', ')})`);
  const reqNames = realizableNames(items, ids);
  for (const t of tasks) {
    const who = `task ${t.n ?? '?'}`;
    for (const [k, v] of [['Realizes', t.realizes], ['Proof', t.proof], ['Where', t.where]]) {
      if (!String(v ?? '').trim()) out.push(`${who}: ${k} is empty`);
    }
    const known = [...reqNames, ...REALIZABLE], miss = realizesOf(t.realizes).filter(n => !known.includes(n));
    if (miss.length) out.push(`${who}: Realizes names ${miss.map(n => `"${quote(n)}"`).join(', ')}, which ${miss.length === 1 ? 'is' : 'are'} not a requirement of the items; copy exactly, separated by semicolons: ${known.join('; ')}`);
    if (t.profile) {
      if (!TASK_SLOTS.includes(t.profile.name)) out.push(`${who}: the Profile line names "${t.profile.name}", which is not a slot; write "Profile: <slot>: <reason>" with one of ${TASK_SLOTS.join(', ')}`);
      else if (!t.profile.reason) out.push(`${who}: the Profile line gives no reason; write "Profile: ${t.profile.name}: <why this task is on it>"`);
      // A handed task whose Profile resolves above the worker ceiling needs its exact exception (`ceiling`: {slots, exceptions}, models-core.mjs `taskCeilingProblem`).
      else if (ceiling && !/^here\b/i.test(String(t.where ?? '').trim())) {
        const why = taskCeilingProblem({task: t.n, profile: t.profile.name, slots: ceiling.slots, exceptions: {...ceiling.exceptions, text: ceiling.exceptions?.text ?? p.executionExceptions?.text ?? ''}});
        if (why) out.push(`${who}: ${why}`);
      }
    }
    if (!(t.steps ?? []).length) out.push(`${who}: no step; write each as "- ${t.n ?? '<n>'}.1 <file>: <what becomes true>"`);
    (t.steps ?? []).forEach((s, i) => {
      const at = `${who}: step ${s.n}.${s.m}`;
      if (s.n !== t.n || s.m !== i + 1) out.push(`${at} should be numbered ${t.n ?? '?'}.${i + 1}`);
      if (!s.file && !s.noFile) out.push(`${at} names no file; give the file's path, or write "(no file)" when the step has none`);
      if (!s.text) out.push(`${at} does not say what becomes true`);
    });
    const here = /^here\b/i.test(String(t.where ?? '').trim()), anchor = parseWarmAnchor(t.where);
    const hasTask = (list, n) => list instanceof Set ? list.has(n) : Array.isArray(list) && list.includes(n);
    if (gatesConfig && here && !anchor) out.push(`${who}: Where: here needs a non-placeholder boundary`);
    if (anchor && hasTask(reopenedTasks, t.n) && !hasTask(freshWarmTasks, t.n)) out.push(`${who}: warm anchor is stale for a reopened task`);
    const execution = gatesConfig ? evaluateTaskExecution({
      files: (t.write ?? []).map(x => typeof x === 'string' ? x : x.path),
      taskCount: tasks.length,
      pendingCount: tasks.length,
      where: t.where ?? '',
      reopened: hasTask(reopenedTasks, t.n),
      freshWarmAnchor: hasTask(freshWarmTasks, t.n),
      ratings,
      capabilityDeltas,
      verify: t.verify,
    }, gatesConfig) : null;
    if (execution && here && anchor && execution.mode !== 'in-context') out.push(`${who}: warm anchor cannot bypass the execution floor`);
    // Simple work is built by a worker the owner can see; a plan raised off the simple path since it was written is not refused for it.
    if (simplePath && !raised && /^here\b/i.test(String(t.where ?? '').trim()) && !(gatesConfig && anchor && execution.mode === 'in-context')) out.push(`${who}: Where is "here"; simple work is built by a worker the owner can see, so write "Where: a worker"`);
    if (fmt && (format !== undefined || t.fresh)) out.push(...(fmt === PLAN_FORMAT && (t.hasVerify || !t.mechanical) ? unifiedTaskProblems(t, who) : atomicTaskProblems(t, who)));
    hasPlaceholder(who, [t.title, t.realizes, t.stepsText, t.actionsText, t.proof, t.where].join(' '), out, placeholders);
  }
  return out;
}
// The problems of a plan's Kit text proof, one line each, naming the file. A plan names kit text in its parts (a file, or a folder that holds some) and in its task steps.
function kitProofProblems(p, kit) {
  const out = [], proof = p.kitProof ?? {rows: [], bad: []}, rows = proof.rows ?? [], files = new Set(), folders = new Set();
  for (const part of p.affected?.parts ?? []) { if (kit.isText(part.path)) files.add(part.path); else if (part.folder && kit.isFolder(`${part.path}/`)) folders.add(part.path); }
  for (const t of p.tasks ?? []) for (const s of t.steps ?? []) if (s.file && kit.isText(s.file)) files.add(s.file);
  const named = [...files, ...[...folders].map(f => `${f}/`)];
  if (named.length && (!proof.present || proof.notApplicable)) out.push(`Kit text proof: the plan names kit text (${named.join(', ')}) but its proof is ${proof.notApplicable ? '"not applicable"' : 'missing'}; give one row for each sentence added or removed`);
  else if (named.length) {
    for (const f of files) if (!rows.some(r => r.file === f)) out.push(`Kit text proof: ${f} is named and has no row`);
    for (const d of folders) if (![...files].some(f => f.startsWith(`${d}/`)) && !rows.some(r => r.file.startsWith(`${d}/`) && kit.isText(r.file))) out.push(`Kit text proof: the part ${d}/ names kit text, so a row is needed on a file inside it`);
  }
  for (const b of proof.bad ?? []) out.push(`Kit text proof: the row "${quote(b)}" has not five cells (File, Change, Sentence, Place, Why)`);
  for (const r of rows) {
    if (!kit.isText(r.file)) out.push(`Kit text proof: the row for ${r.file} names a file that is not kit text`);
    if (!['add', 'remove'].includes(r.change)) out.push(`Kit text proof: the row for ${r.file} says "${quote(r.change)}" in Change; it is add or remove`);
  }
  for (const n of kit.sizes?.notFound ?? []) out.push(`Kit text proof: the remove row for ${n.file} ("${quote(collapse(n.sentence))}") is not found in the file on the default branch`);
  return out;
}
export const dueHeadings = (headings, whens, holds) => headings.filter(h => isDue(whens?.[h], holds));
// Notes about a plan that do not refuse it: a task of more than eight steps, a task kept here (its delivery then needs a fresh reviewer, or the owner's word), and an assumption not checked under the level check.
export const planNotes = plan => [...(plan?.tasks ?? []).filter(t => t.steps.length > 8).map(t => `task ${t.n} has ${t.steps.length} steps; consider splitting it into two tasks`),
  ...((plan?.tasks ?? []).some(t => /^here\b/i.test(String(t.where ?? '').trim())) ? ['a task is done here: a fresh session reviews the delivery, or the owner says the planner may review it'] : []),
  ...(plan?.review?.level === 'check' && (plan.risks?.assumptions ?? []).some(a => !a.checked) ? ['an unchecked assumption with level check: consider review'] : [])];

// ---- what `plan written` checks of a plan against the repository and its ledger (the checks that need no judgment)
// [{path, isNew}] for the paths a line names in backticks. A path is new when `new:` stands before it, inside the backticks or just outside.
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
// The mechanical checks that a simple plan stays inside the items the owner approved: the same item ids, every requirement
// named by a task's Realizes line, and every Write path inside Parts affected. Pure: it takes startedItems, a parsed plan and the
// items map ({id: parsed item}) and returns problem lines.
export function itemCoverageProblems({startedItems = [], plan, items = {}} = {}) {
  const out = [], p = typeof plan === 'string' ? parsePlan(plan) : (plan ?? {}), planned = p.items ?? [];
  const key = list => [...new Set(list ?? [])].sort().join(', ');
  if (key(planned) !== key(startedItems)) out.push(`the plan's items are ${planned.join(', ') || 'none'}; the change was opened for ${(startedItems ?? []).join(', ') || 'none'}`);
  const realized = new Set((p.tasks ?? []).flatMap(t => realizesOf(t.realizes)));
  for (const id of planned) for (const name of requirementNames(items, [id])) if (!realized.has(name)) out.push(`Tasks: no task's Realizes line names the requirement "${name}" (item ${id})`);
  const parts = p.affected?.parts ?? [];
  for (const t of p.tasks ?? []) for (const e of (Array.isArray(t.write) ? t.write : [])) {
    const path = typeof e === 'string' ? e : e?.path;
    if (path && !inParts(path, parts)) out.push(`task ${t.n ?? '?'}: Write lists ${path}, which lies outside every part listed in Parts affected; list its part, or its folder ending in "/"`);
  }
  return out;
}
// Problems, one line each, in the plan's tasks: a requirement no task names, a path that is not in the repository, a ledger entry
// that does not exist, a missing or empty Read line. `has(path)`: the file is in the repository at HEAD; `wasThere(path)`: the path was
// deleted or moved since the branch began; `entries`: the numbers of the plan ledger's entries.
export function checkPlanRefs(plan, {items = {}, has = () => true, wasThere = () => false, isFile = null, entries = [], format = undefined} = {}) {
  const out = [], tasks = plan?.tasks ?? [];
  if (!tasks.length) return out;
  // The command supplies the repository type observations. A task that reads nothing says "none". A plan from before the format keeps the rules it always had, below.
  const fmt = isPlanFormat(format) ? format : format === undefined ? (tasks.some(t => t.hasVerify) ? PLAN_FORMAT : tasks.some(t => t.fresh) ? 'atomic-1' : null) : null, atomic = Boolean(fmt);
  const named = new Set(), realized = new Set(tasks.flatMap(t => realizesOf(t.realizes)));
  for (const s of scenariosOf(items, [...new Set(plan.items ?? [])])) {
    const key = `${s.item} · ${s.requirement}`;
    if (named.has(key)) continue;
    named.add(key);
    if (!realized.has(s.requirement)) out.push(`Tasks: no task's Realizes line names the requirement "${s.requirement}" (item ${s.item})`);
  }
  if (plan.ratings?.present) {
    const parts = plan.affected?.parts ?? [], real = parts.filter(p => !p.isNew && (has(p.path) || wasThere(p.path)));
    if (!parts.length) out.push('Parts affected: lists no path; write one bullet for each part, its path in backticks, then a last bullet naming the evidence read');
    else if (!real.length) out.push(`Parts affected: no listed path exists at HEAD (${parts.map(p => p.path).join(', ')}); list at least one part that exists`);
    for (const t of tasks) for (const s of t.steps) if (s.file && !inParts(s.file, parts)) out.push(`task ${t.n ?? '?'}: step ${s.n}.${s.m} names ${s.file}, which lies outside every part listed in Parts affected; list its part, or its folder ending in "/"`);
    // Every file a task may edit lies inside the plan's parts too, not only the files its steps happen to name.
    for (const t of tasks) for (const e of (Array.isArray(t.write) ? t.write : [])) if (!inParts(e.path, parts)) out.push(`task ${t.n ?? '?'}: Write lists ${e.path}, which lies outside every part listed in Parts affected; list its part, or its folder ending in "/"`);
  }
  const missing = (who, label, p) => `${who}: ${label} names ${p}, which is not in the repository at HEAD; write the path in backticks, relative to the top folder (\`new: ${p}\` if the task makes it)`;
  const made = new Set();   // a path any step or line of a task marks `new:` is known for that whole task and for the tasks after it
  for (const t of tasks) {
    const who = `task ${t.n ?? '?'}`;
    for (const s of t.steps) if (s.file && s.isNew) made.add(s.file);
    for (const text of [t.proof, t.readText]) for (const line of String(text ?? '').split('\n')) for (const p of pathsIn(line, false)) if (p.isNew) made.add(p.path);
    for (const s of t.steps) if (s.file && !made.has(s.file) && !has(s.file) && !wasThere(s.file)) out.push(missing(who, `step ${s.n}.${s.m}`, s.file));
    if (atomic) {
      // A list says "none" alone or names exact paths; text after "none" is refused here too, so that a route that has not yet
      // written the rest of the plan cannot let a malformed list through as "tasks not yet written".
      for (const [label, raw] of [['Write', t.writeText], ['Read', t.readText]]) {
        const text = String(raw ?? '').trim();
        if (text && !/^none$/i.test(text) && startsNone(text)) out.push(`${who}: ${label} holds text after "none"; write "none" alone for no path, or list each exact path in backticks`);
      }
      // A folder can be new, but neither it nor an ancestor can be a blob (including a symlink).
      const folders = [];
      for (const [label, list] of [['Write', t.write], ['Read', t.readPaths]])
        for (const e of Array.isArray(list) ? list : []) {
          if (pathProblem(e.path, label === 'Write')) continue;   // checkPlan refuses a path that is not exact; this checks what only Git knows
          if (label === 'Write' && e.path.endsWith('/')) { folders.push(e.path); continue; }
          if (label === 'Read' && !e.isNew && !made.has(e.path) && !has(e.path) && !wasThere(e.path)) out.push(missing(who, label, e.path));
          else if (isFile && has(e.path) && !isFile(e.path)) out.push(`${who}: ${label} lists ${e.path}, which is not a file; a folder or a tree is no file, so list the exact files`);
        }
      if (isFile && folders.length) {
        const parents = new Set();
        for (const path of [...folders, ...t.steps.map(s => s.file).filter(f => pathIn(f, folders))]) {
          const parts = path.split('/');
          for (let i = 1; i < parts.length; i++) parents.add(parts.slice(0, i).join('/'));
        }
        for (const dir of parents) if (isFile(dir)) out.push(`${who}: Write lists a folder at or below ${dir}, which is a file at HEAD`);
      }
    } else {
      for (const [label, text] of [['Proof', t.proof], ['Read', t.readText]]) {
        for (const line of String(text ?? '').split('\n'))
          for (const p of pathsIn(line, label !== 'Read')) if (!p.isNew && !made.has(p.path) && !has(p.path) && !wasThere(p.path)) out.push(missing(who, label, p.path));
      }
      if (!String(t.readText ?? '').trim()) out.push(`${who}: Read is empty; name the code, tests and texts read to write the task, each path in backticks, relative to the top folder`);
      else if (!String(t.readText).split('\n').some(l => pathsIn(l, false).some(p => !p.isNew && (has(p.path) || wasThere(p.path))))) out.push(`${who}: Read names no file that exists at HEAD; write each path in backticks, relative to the top folder, as \`dir/file.ext\` (or \`new: dir/file.ext\` for a file the task makes)`);
    }
    const text = [t.title, t.realizes, t.stepsText, t.proof, t.readText, t.where].join('\n'), cited = new Set();
    for (const m of text.matchAll(/(?<!records |research |governance )\bentry (\d+)/gi)) cited.add(Number(m[1]));
    for (const m of text.matchAll(/(?<!records |research |governance )\bentries (\d+(?:(?:,| and| to|-)\s*\d+)*)/gi)) for (const n of m[1].match(/\d+/g)) cited.add(Number(n));
    for (const n of [...cited].sort((a, b) => a - b)) if (Array.isArray(entries) && !entries.includes(n)) out.push(`${who}: cites entry ${n}, and the plan's ledger holds no such entry`);
  }
  return out;
}

// The parts a wording change (`plan written --unchanged`) may not touch: the Items line and every part of the Meaning but Research relied on and the decisions that carry no "Ask" line.
// The Review and Why lines are not among them: the owner changes the level with `govkit level`, at any stop.
export const ASKED_LABEL = 'Decisions (one put to the owner, with its Ask line)';
const PROTECTED = ['Executive summary', 'What changes where', ACTIONS_LABEL, 'Simpler alternatives considered', 'Risks and assumptions', 'How each scenario is shown', 'Not included'];
export function protectedChanges(then, now) {
  const a = parsePlan(then), b = parsePlan(now), at = (p, label) => collapse(p.meaning[Object.keys(p.meaning).find(k => k.toLowerCase() === label.toLowerCase())] ?? '');
  // A decision that carries an "Ask" line was put to the owner, so it is protected too: its question, choice, reason and what was rejected.
  const asked = p => JSON.stringify(p.decisions.filter(d => d.ask.trim()).map(d => [d.title, d.ask, d.choice, d.why, d.rejected].map(collapse)));
  return [...([...a.items].sort().join() === [...b.items].sort().join() ? [] : ['Items']), ...PROTECTED.filter(l => at(a, l) !== at(b, l)), ...(asked(a) === asked(b) ? [] : [ASKED_LABEL])];
}
export function revisedShown(was, now, opts = {}) {
  return composeRevisedShown(parsePlan(was), parsePlan(now), new Set(protectedChanges(was, now)), opts);
}

// The Meaning of a new plan, from its template: the Items line is written and the scenario table holds a row for each authored scenario
// (`scenarios`, as scenariosOf gives them), its last two cells left as the template has them (a placeholder, and empty). `locator` adds
// an instruction line pointing to the complete criteria; it is a template instruction and is stripped on submission.
export function meaningDraft(template, ids, scenarios, {locator = ''} = {}) {
  const row = /^\|.*<scenario name>.*\|[ \t]*$/m, cell = s => `| ${s.item} | ${s.requirement} | ${s.name} | <what the owner will see> |  |`;
  const rows = scenarios.map(cell).join('\n') + (locator ? `${scenarios.length ? '\n' : ''}> ${locator}` : '');
  return String(template).replace(/^Items:.*$/m, `Items: ${ids.join(', ')}`).replace(row, rows).replace(/\n\n\n+/g, '\n\n');
}
// The three rating lines and the Path line of a plan, as they stand: what a check fingerprints beside the Meaning, which leaves them out.
export const ratingLinesOf = text => { const k = parsePlan(text ?? '').ratings; return k?.present ? [k.risk.line, k.openness.line, k.reach.line, k.path.line].join('\n') : ''; };
