// The shape of restructured code: reads an Intent's `## Target shape` and a plan's `## Purity rules`, says what is wrong, and judges a review's answers on it. No I/O imports.
import {parsePlan, pathIn} from './plan.mjs';
import {hv} from './target-core.mjs';
import {ownerWordsOf} from './finding-core.mjs';

const SHAPE_LINE = '- `<path>` · <pure | I/O | both: why it stays so> · <what it decides or does>';
const RULE_LINE = '- `<module>` · `<file of the check>` · <the rule that stops I/O imports>';
const REMOVAL_LINES = [
  '- Searched: `<command>` · <folders it covered> · <how many it named, how many nothing uses, and why the rest are in use>',
  '- By name: <how use through settings, names in text or a scheduler was looked for, and what was found>',
  '- Unused: `<path>` · <what can go> · <evidence that nothing uses it> · <remove | keep: why>',
  '- Used: `<path>` · <feature, option or setting> · <who uses it, and why it may not be worth keeping> · <remove | keep: why>',
];
const HELD = /^already holds:/i;
const filled = s => Boolean(s) && !/^<[^<>]*>$/.test(s);
const cleanPath = s => String(s ?? '').trim().replace(/^`|`$/g, '').replace(/^new:\s*/i, '').replace(/^\.\//, '');

// The lines of a section, each indented continuation joined to the bullet before it.
function bulletsOf(text) {
  const out = [];
  for (const raw of String(text ?? '').split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('>')) continue;
    if (/^\s/.test(raw) && out.length && !line.startsWith('- ')) out[out.length - 1] += ` ${line}`;
    else out.push(line);
  }
  return out;
}
// {none, reason, modules: [{path, kind, why, does}], bad}. A line left as the template writes it is not filled.
export function parseShape(text) {
  const shape = {none: false, reason: '', modules: [], bad: []};
  for (const line of bulletsOf(text)) {
    if (line === SHAPE_LINE) continue;
    const none = /^(?:- )?none\b[\s:]*(.*)$/i.exec(line);
    if (none) { shape.none = true; shape.reason = filled(none[1].trim()) ? none[1].trim() : ''; continue; }
    const m = /^- `([^`<>]+)`\s*·(.*)$/.exec(line), [said = '', ...rest] = (m?.[2] ?? '').split('·').map(x => x.trim()), does = rest.join(' · ');
    const kind = /^(pure|I\/O|both)\s*(?::\s*(.*))?$/i.exec(said);
    if (!m || !kind || !filled(does)) { shape.bad.push(`Target shape: "${line}" does not give a module, its kind (pure, I/O or both) and what it decides or does`); continue; }
    const path = cleanPath(m[1]), name = kind[1].toLowerCase() === 'i/o' ? 'I/O' : kind[1].toLowerCase(), why = kind[2]?.trim() ?? '';
    if (shape.modules.some(x => x.path === path)) shape.bad.push(`Target shape: \`${path}\` is named twice`);
    else if (name === 'both' && !filled(why)) shape.bad.push(`Target shape: \`${path}\` is "both", so write why it stays so: "both: <why>"`);
    else shape.modules.push({path, kind: name, why, does});
  }
  if (shape.none && shape.modules.length) shape.bad.push('Target shape: it says "none" and also names modules; keep one of them');
  return shape;
}

const kindOf = intent => /^Kind:[ \t]*(\S*)/im.exec(intent?.strategy ?? '')?.[1]?.toLowerCase() ?? '';
export const restructures = plan => kindOf(plan.intent) === 'simplify' || parseShape(plan.intent?.targetShape).modules.length > 0;
// Whether the Intent of this change.md holds modules: the condition of the review's `## Shape`.
export const shapeAgreed = text => parseShape(parsePlan(text).intent?.targetShape).modules.length > 0;
// `open`, on an open change only: it is asked when its Intent was edited.
export function shapeProblems(intent, {open = null} = {}) {
  if (kindOf(intent) !== 'simplify' || (open && !open.intentChanged)) return [];
  const {none, reason, modules, bad} = parseShape(intent?.targetShape), out = [...bad];
  if (none && !reason) out.push('Target shape: "none" needs why no code is restructured');
  if (!none && !modules.length && !bad.length) out.push('Kind is simplify, so the Intent needs `## Target shape`: each module the work ends with, or "none" and why. Agree it with the owner');
  return out.length ? [...out, `put this under "## Target shape" in # Intent:\n${SHAPE_LINE}\nor: - none: <why no code is restructured>`] : [];
}
const ticked = said => filled(/^`([^`]+)`$/.exec(said)?.[1].trim());
const lacks = pairs => pairs.filter(([ok]) => !ok).map(([, name]) => name).join(', ');
const fieldsOf = said => said.split('·').map(x => x.trim());
const isDecision = said => said === 'remove' || (said.startsWith('keep:') && filled(said.slice(5).trim()));
function readPiece(out, said, line) {
  const [path, what = '', evidence = '', ...rest] = fieldsOf(said), decision = rest.join(' · ');
  const miss = lacks([[ticked(path), 'path'], [filled(what), 'what can go'], [filled(evidence), 'evidence'], [isDecision(decision), '`remove` or `keep: <why>`']]);
  out.pieces += 1;
  if (miss) out.bad.push(`Removals: "${line}" does not give ${miss}`);
  else if (decision === 'remove') out.remove.push(cleanPath(path));
}
// How each kind of line is read into the result of `parseRemovals`.
const REMOVAL_KINDS = {
  searched(out, said) {
    const [command, folders = '', ...result] = fieldsOf(said), miss = lacks([[ticked(command),'a command in backticks'], [filled(folders), 'folders'], [filled(result.join(' · ')), 'a result']]);
    out.searched = true;
    if (miss) out.bad.push(`Removals: Searched line lacks ${miss}`);
  },
  'by name'(out, said) {
    out.byName = true;
    if (!filled(said)) out.bad.push('Removals: By name line lacks what was looked for and found');
  },
  unused: readPiece,
  used: readPiece,
  none(out, said) { out.none = true; if (!filled(said)) out.bad.push('Removals: "none" needs why nothing can go'); },
};
// {empty, searched, byName, none, pieces: how many are named, remove: the paths that go, bad}. A line left as the template writes it is not filled.
export function parseRemovals(text) {
  const lines = bulletsOf(text).filter(line => !REMOVAL_LINES.includes(line)), out = {empty: !lines.length, searched: false, byName: false, none: false, pieces: 0, remove: [], bad: []};
  for (const line of lines) {
    const m = /^- (Searched|By name|Unused|Used|none)(?::\s*(.*))?$/i.exec(line);
    if (m) REMOVAL_KINDS[m[1].toLowerCase()](out, (m[2] ?? '').trim(), line);
    else out.bad.push(`Removals: "${line}" is none of the four kinds`);
  }
  return out;
}
const removalsDue = (intent, {open, bound}) => !bound && kindOf(intent) === 'simplify' && (!open || open.intentChanged) && parseShape(intent.targetShape).modules.length > 0;
// `bound`: an item queued with a yes that still holds. `open`, on an open change only: it is asked when its Intent was edited.
export function removalProblems(intent, {open = null, bound = false} = {}) {
  if (!removalsDue(intent, {open, bound})) return [];
  const r = parseRemovals(intent.removals), out = r.empty ? ['Kind is simplify, so the Intent needs `## Removals` before its shape'] : [...r.bad, ...[
    [!intent.removalsLate, 'put `## Removals` before `## Target shape`'], [r.searched, 'lacks a `Searched` line'], [r.byName, 'lacks a `By name` line'],
    [r.none || r.pieces, 'name each piece that could go, or "none" and why'], [!r.none || !r.pieces, 'it says "none" and also names pieces; keep one of them'],
  ].filter(([ok]) => !ok).map(([, why]) => `Removals: ${why}`)];
  return out.length ? [...out, `put this under "## Removals" in # Intent:\n${REMOVAL_LINES.join('\n')}\nor, in place of the last two: - none: <why nothing can go>`] : [];
}
// What a yes to a revised Intent decides, removals before the shape: for an ask that does not print the Intent itself.
export const removalsShown = intent => intent?.removals && parseShape(intent.targetShape).modules.length ? [`### Removals to decide first\n\n${intent.removals}\n\n### Target shape\n\n${intent.targetShape}`] : [];
// The paths that the first task of a plan writes, or null with no task.
const firstWrites = plan => { const f = plan.tasks?.[0]; return f ? (f.write ?? f.steps.map(s => s.file).filter(Boolean)).map(p => p.path ?? p) : null; };
const writesPath = (file, written) => !written || written.includes(file) || pathIn(file, written);
// Every piece marked `remove` goes in the first task.
export function removalTaskProblems(plan) {
  if (!parseShape(plan.intent?.targetShape).modules.length) return [];
  const written = firstWrites(plan);
  return [...new Set(parseRemovals(plan.intent.removals).remove)].filter(path => !writesPath(path, written)).map(path => `Removals: \`${path}\` is marked remove, so add it to the Write of the first task`);
}
const purityRules = plan => bulletsOf(Object.entries(plan?.meaning ?? {}).find(([k]) => k.toLowerCase() === 'purity rules')?.[1]).map(line => line.replace(/^- /, '').split('·').map(x => x.trim()));
export function pureFilesOf(plan) {
  const pure = parseShape(plan?.intent?.targetShape).modules.filter(m => m.kind === 'pure');
  if (!pure.length) return [];
  const rules = purityRules(plan);
  return [...new Set(pure.map(({path}) => cleanPath(rules.find(r => cleanPath(r[0]) === path)?.[1])).filter(filled))];
}
// Every module agreed as pure has a rule in the project's own check: in a file task 1 writes, or one that already holds it.
export function ruleProblems(plan) {
  const pure = parseShape(plan.intent?.targetShape).modules.filter(m => m.kind === 'pure');
  if (!pure.length) return [];
  const rules = purityRules(plan), written = firstWrites(plan);
  const out = pure.flatMap(({path}) => {
    const rule = rules.find(r => cleanPath(r[0]) === path), who = `Purity rules: \`${path}\``;
    if (!rule) return [`${who} is pure and has no rule`];
    const file = cleanPath(rule[1]), said = rule.slice(2).join(' · '), held = HELD.test(said), words = said.replace(HELD, '').trim();
    if (!filled(file)) return [`${who}: its rule names no file of the check`];
    if (!filled(words)) return [`${who}: its rule has no words${held ? ' after "already holds:"' : ''}`];
    return held || writesPath(file, written) ? [] : [`${who}: ${file} is not in the Write of the first task; add it there, or write "already holds:" before the rule`];
  });
  return out.length ? [...out, `put this under "## Purity rules" in # Plan:\n${RULE_LINE}`] : [];
}
const LENGTH_LINE = '- `<module>` · <lines today> → <lines expected>';
const isMiss = (e, a) => a - e > 50 && (a - e) * 10 > e;
export function expectedLengths(plan) {
  if (!parseShape(plan?.intent?.targetShape).modules.length) return {items: [], bad: []};
  const items = [], bad = [], seen = new Set(), num = s => Number(s.replace(/,/g, ''));
  for (const line of bulletsOf(Object.entries(plan?.meaning ?? {}).find(([k]) => k.toLowerCase() === 'expected lengths')?.[1])) {
    if (line === LENGTH_LINE) continue;
    const m = /^- `([^`<>]+)`\s*·\s*(\d{1,3}(?:,\d{3})*|\d+)\s*→\s*(\d{1,3}(?:,\d{3})*|\d+)$/.exec(line);
    if (!m) { bad.push(`Expected lengths: "${line}" does not give a module, lines today and lines expected`); continue; }
    const path = cleanPath(m[1]);
    if (seen.has(path)) bad.push(`Expected lengths: \`${path}\` is named twice`);
    else { seen.add(path); items.push({path, today: num(m[2]), expected: num(m[3])}); }
  }
  return {items, bad};
}
// Every module of the target shape has an expected length, with no malformed, repeated or unknown line.
export function lengthProblems(plan) {
  const mods = parseShape(plan?.intent?.targetShape).modules;
  if (!mods.length) return [];
  const {items, bad} = expectedLengths(plan), names = new Set(mods.map(m => m.path));
  const out = [...bad, ...items.filter(x => !names.has(x.path)).map(x => `Expected lengths: \`${x.path}\` is not in Target shape`), ...mods.filter(m => !items.some(x => x.path === m.path)).map(m => `Expected lengths: \`${m.path}\` has no expected length`)];
  return out.length ? [...out, `put this under "## Expected lengths" in # Plan:\n${LENGTH_LINE}`] : [];
}
export const missedLengths = (plan, actual = {}) => expectedLengths(plan).items.flatMap(({path, expected}) => typeof actual?.[path] === 'number' && isMiss(expected, actual[path]) ? [{path, expected, actual: actual[path], waiver: `${path} at ${actual[path]} lines`}] : []);
export function lengthsLine(plan, actual = {}) {
  const {items} = expectedLengths(plan);
  return items.length ? `- Expected lengths: ${items.map(({path, today, expected}) => typeof actual?.[path] !== 'number' ? `\`${path}\` ${today} → ${expected} (missing)` : `\`${path}\` ${today} → ${expected}, now ${actual[path]}${isMiss(expected, actual[path]) ? ' (miss)' : ''}`).join('; ')}` : '';
}
export const RULES = ['one owner', 'pure decisions, thin I/O', 'deep modules', 'share what must change together'];
const keyOf = (path, rule) => `${path} · ${rule}`;
const shapeSection = body => /^## Shape\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(String(body ?? ''))?.[1] ?? '';
const isPureLine = l => /^(?:- )?(?:Pure list|Extra pure):/.test(l);
// The lines of a review's `## Shape` section, continuations joined, without Pure list / Extra pure lines.
export const shapeLines = body => bulletsOf(shapeSection(body)).filter(l => !isPureLine(l));
export const pureListOf = body => bulletsOf(shapeSection(body)).find(l => /^(?:- )?Pure list:/.test(l))?.replace(/^(?:- )?/, '') ?? '';
export const extraPureOf = body => bulletsOf(shapeSection(body)).filter(l => /^(?:- )?Extra pure:/.test(l));
const openFindingsOf = body => bulletsOf(/^## Findings\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(String(body ?? ''))?.[1] ?? '').filter(l => /^- \[open\]\s+\S/.test(l));
// Parses `For review: pure modules (<source>): <items>` from stored deliver-check output or `## Mechanical check`.
export function reportedPureOf(text) {
  return [...String(text ?? '').matchAll(/^[ \t]*For review: pure modules \(([^)]*)\):[ \t]*(.*)$/gm)].map(m => ({
    source: cleanPath(m[1]),
    items: m[2].split(',').map(x => x.trim().replace(/^`|`$/g, '')).filter(x => x && x.toLowerCase() !== 'none'),
  }));
}
function normSegs(s) {
  const c = cleanPath(s).replace(/::/g, '/').replace(/:/g, '/').replace(/\.(?:py|[cm]?[jt]sx?|go|rs|java|kt|rb)(?=\/|$)/ig, '');
  const segs = (c.includes('/') ? c.split('/') : c.split('.')).filter(Boolean);
  return segs[0] === 'src' ? segs.slice(1) : segs;
}
const sourceMatches = (s, pureFiles) => pureFiles.some(f => s === f || s.startsWith(`${f} `));
const selectorCovers = (sel, mod) => { const a = normSegs(sel), b = normSegs(mod); return a.length > 0 && a.length <= b.length && a.every((x, i) => x === b[i]); };
// Reconciles agreed pure modules & check files with the check's reported pure-module lines.
export function reconcilePure({shape, pureFiles = [], missingFiles = [], reported = []} = {}) {
  const pureModules = (shape?.modules ?? []).filter(m => m.kind === 'pure').map(m => m.path);
  const items = [...new Set(reported.flatMap(r => r.items ?? []))];
  const sourceMismatch = [...new Set(reported.map(r => r.source).filter(s => s && !sourceMatches(s, pureFiles)))];
  const uncovered = pureModules.filter(p => !items.some(sel => selectorCovers(sel, p)));
  const extra = items.filter(sel => !pureModules.some(p => selectorCovers(sel, p)));
  const line = reported.length ? `Pure list: ${reported.map(r => `${r.source}: ${r.items.length ? r.items.join(', ') : 'none'}`).join('; ')}`
    : missingFiles.length ? `Pure list: missing (${missingFiles.join(', ')})` : 'Pure list: none reported';
  return {pureModules, missing: missingFiles, sourceMismatch, uncovered, extra, line, needsFinding: missingFiles.length > 0 || sourceMismatch.length > 0 || uncovered.length > 0};
}
// Each (module, rule) pair of a line: {status, path, rule, verdict, place, why, owner, joined, first, ruleText}, or [] for another form.
export function parseAnswer(line) {
  const m = /^- (?:\[(\w+)\] )?(`[^`]+`(?:\s*,\s*`[^`]+`)*)\s*·(.*)$/.exec(String(line).trim());
  if (!m) return [];
  const paths = [...m[2].matchAll(/`([^`]+)`/g)].map(x => cleanPath(x[1]));
  const [judged = '', said = '', ...rest] = m[3].split('·').map(x => x.trim()), j = /^(.*?):\s*(.*)$/.exec(judged), at = /^`([^`<>]+):(\d+)(?:-(\d+))?`$/.exec(said);
  const rules = (j?.[1] ?? judged).split(';').map(x => x.trim());
  const base = {status: m[1] ?? '', verdict: j?.[2] ?? '',
    place: said.replace(/^`|`$/g, '') === 'missing' ? 'missing' : at ? {path: at[1].replace(/^\.\//, ''), from: Number(at[2]), to: Number(at[3] ?? at[2])} : null,
    why: rest.join(' · ').split(/(?:^| · )(?:evidence|touches|why|owner):/)[0].trim(), owner: ownerWordsOf(m[3]),
    joined: paths.length > 1 || rules.length > 1, first: paths[0], ruleText: rules.join('; ')};
  return paths.flatMap(path => rules.map(rule => ({...base, path, rule})));
}
const answersIn = body => shapeLines(body).flatMap(parseAnswer);
// The answers the owner agreed to leave: those of `## Shape` in a delivery review, settled as accepted with the owner's words.
export function leftAnswers(ledger) {
  const left = new Map();
  for (const e of ledger.filter(x => hv(x, 'kind') === 'delivery-review'))
    for (const a of answersIn(e.body)) if (a.status === 'accepted' && a.owner) left.set(keyOf(a.path, a.rule), {path: a.path, rule: a.rule, entry: e.number, owner: a.owner});
  return [...left.values()];
}
// The lines a reviewer fills; `absent` names the agreed modules that are not in the code.
export function answerForm(shape, left = [], absent = [], pure = null) {
  const head = [];
  if (pure?.pureFiles?.length) {
    const rec = reconcilePure({shape, ...pure});
    head.push('> Check the reported pure list against ## Target shape and ## Purity rules; fill each Extra pure disposition or add an [open] finding.', rec.line);
    for (const sel of rec.extra) head.push(`- Extra pure: \`${sel}\` · <disposition>`);
  }
  return [...head, ...shape.modules.flatMap(({path}) => RULES.map(rule => {
    const was = left.find(x => x.path === path && x.rule === rule), gone = absent.includes(path);
    const mark = was ? '[note] ' : gone ? '[open] ' : '', verdict = was || gone ? 'not met' : '<met | not met>', place = gone ? '`missing`' : '`<path>:<line>`', why = `<why this place comes closest>${was ? ` (left by the owner in entry ${was.entry})` : ''}`;
    return `- ${mark}\`${path}\` · ${rule}: ${verdict} · ${place} · ${why}`;
  }))];
}
// Why a place does not point into the reviewed code, or ''.
function placeProblem(place, lines, name) {
  const {path, from, to} = place;
  if (path.startsWith('/') || path.split('/').includes('..')) return `\`${path}\` is not a path inside the project`;
  if (name && path.startsWith(`plans/${name}/`)) return `\`${path}\` is the change's own record, not its code`;
  if (!lines[path]) return `\`${path}\` is not a file with lines in the reviewed code`;
  return from >= 1 && from <= to && to <= lines[path] ? '' : `\`${path}\` has ${lines[path]} lines, so there is no line ${from === to ? from : `${from}-${to}`}`;
}
// What is wrong with one answer on a module of the shape.
function oneProblem(a, module, {lines, left, name}) {
  if (a.verdict !== 'met' && a.verdict !== 'not met') return `say "met" or "not met", not "${a.verdict}"`;
  if (!a.place) return 'it names no place: `<path>:<line>`';
  if (!filled(a.why.replace(/\(left by the owner in entry \d+\)$/, '').trim())) return 'say why this place comes closest'; // the form's own suffix is no reason
  const gone = lines[module.path] === undefined;
  if (gone && (a.verdict !== 'not met' || a.place !== 'missing')) return 'the module is not in the code: answer "not met" with `missing`';
  if (!gone && a.place === 'missing') return 'the module is in the code, so name a place, not `missing`';
  const bad = a.place === 'missing' ? '' : placeProblem(a.place, lines, name);
  if (bad) return bad;
  if (a.status && a.status !== 'open' && a.status !== 'note') return `a review writes "[open]" or "[note]", not "[${a.status}]"`;
  if (a.verdict === 'met') return a.joined ? 'a joined line is only for "not met"' : a.status ? `"[${a.status}]" never stands before "met"` : '';
  const agreed = left.some(x => x.path === module.path && x.rule === a.rule) || (!gone && module.kind === 'both' && a.rule === RULES[1]);
  if (a.status === 'note') return agreed ? '' : '"[note]" stands only where the owner agreed to leave it: write "[open]"';
  return a.status === 'open' ? '' : '"not met" needs "[open]" before it';
}
// The refusals of a review's `## Shape`. `lines`: the length of each named file at the reviewed commit, or nothing when it is not there.
export function answerProblems({shape, body, lines, left = [], name = '', pure = null}) {
  const out = [], seen = new Set(), refused = (a, why) => out.push(`Shape: \`${a.path}\` · ${a.rule}: ${why}`);
  for (const line of shapeLines(body)) {
    const pairs = parseAnswer(line);
    if (!pairs.length) { out.push(`Shape: "${line.slice(0, 80)}" is not an answer`); continue; }
    for (const a of pairs) {
      const module = shape.modules.find(m => m.path === a.path);
      if (!module) refused(a, 'the target shape does not hold this module');
      else if (!RULES.includes(a.rule)) refused(a, `not one of the rules (${RULES.join('; ')})`);
      else {
        const key = keyOf(a.path, a.rule), why = seen.has(key) ? 'answered twice' : oneProblem(a, module, {lines, left, name});
        seen.add(key);
        if (why) refused(a, why);
      }
    }
  }
  for (const {path} of shape.modules) for (const rule of RULES) if (!seen.has(keyOf(path, rule))) refused({path, rule}, 'no answer');
  if (pure?.pureFiles?.length) {
    const rec = reconcilePure({shape, ...pure}), opens = openFindingsOf(body);
    if (pureListOf(body) !== rec.line) out.push(`Shape: Pure list: must match the stored delivery check ("${rec.line}")`);
    const extras = new Map(extraPureOf(body).map(l => { const m = /^(?:- )?Extra pure:\s*`?([^`·]+?)`?\s*·\s*(.*)$/.exec(l); return m ? [m[1].trim(), m[2].trim()] : ['', '']; }));
    for (const sel of rec.extra) if (!filled(extras.get(sel) ?? '') && !opens.some(f => f.includes(sel))) out.push(`Shape: Extra pure \`${sel}\`: fill its disposition or add an [open] finding`);
    if (rec.needsFinding && !opens.length) {
      const why = [rec.missing.length && `missing check file (${rec.missing.join(', ')})`, rec.sourceMismatch.length && `source mismatch (${rec.sourceMismatch.join(', ')})`, rec.uncovered.length && `uncovered pure module (${rec.uncovered.join(', ')})`].filter(Boolean).join('; ');
      out.push(`Shape: ${why}: add an [open] finding under ## Findings`);
    }
  }
  return out;
}
const placeText = p => p === 'missing' || !p ? 'missing' : `\`${p.path}:${p.from}${p.to > p.from ? `-${p.to}` : ''}\``;
function stateOf(a, shape, left) {
  const owner = a.owner || left.find(x => x.path === a.path && x.rule === a.rule)?.owner;
  if (owner) return `left with the owner's yes: "${owner}"`;
  if (a.status === 'note' && shape.modules.find(m => m.path === a.path)?.kind === 'both') return 'agreed in the Intent as doing both';
  return a.status === 'open' ? 'open' : `marked ${a.status}`;
}
// How the pairs of one answer stand: said once when it is the same for all, else each state with the pairs it covers.
function statesText(pairs, shape, left) {
  const by = new Map();   // Map.groupBy needs Node 21
  for (const a of pairs) { const state = stateOf(a, shape, left); by.set(state, [...(by.get(state) ?? []), a]); }
  return by.size === 1 ? [...by.keys()][0] : [...by].map(([state, as]) => `${state} (${as.map(a => `\`${a.path}\` ${a.rule}`).join(', ')})`).join('; ');
}
// What the owner is shown of the last delivery review's answers, or '' when no shape was agreed. No line starts as a finding does.
export function shapeShown(shape, ledger) {
  if (!shape.modules.length) return '';
  const review = ledger.findLast(e => hv(e, 'kind') === 'delivery-review'), answers = answersIn(review?.body), left = leftAnswers(ledger);
  if (!answers.length) return 'Shape: nobody judged the shape of the restructured code; no delivery review answered for it.';
  const out = [`Shape, as the last delivery review judged it (entry ${review.number}):`];
  for (const {path} of shape.modules) {
    const mine = answers.filter(a => a.path === path), met = mine.filter(a => a.verdict === 'met'), shown = new Set();
    if (!mine.length) { out.push(`- \`${path}\`: nobody judged it`); continue; }
    out.push(`- \`${path}\`: ${met.length} of ${RULES.length} rules met${met.length ? ` (${met.map(a => `${a.rule} at ${placeText(a.place)}`).join('; ')})` : ''}`);
    for (const a of mine.filter(x => x.verdict !== 'met')) {
      const tag = a.joined ? `${a.first}\0${a.ruleText}` : '';
      if (tag && shown.has(tag)) continue;
      if (tag) shown.add(tag);
      if (a.joined && a.first !== path) { out.push(`  - not met: ${a.ruleText} · see \`${a.first}\``); continue; }
      const group = a.joined ? answers.filter(x => x.joined && x.first === a.first && x.ruleText === a.ruleText) : [a];
      out.push(`  - not met: ${a.ruleText} · ${placeText(a.place)} · ${a.why} · ${statesText(group, shape, left)}`);
    }
  }
  const pure = pureListOf(review?.body);
  if (pure) out.push(`- ${pure}`);
  return out.join('\n');
}
