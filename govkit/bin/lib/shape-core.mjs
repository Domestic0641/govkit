// The shape of restructured code: reads an Intent's `## Target shape` and a plan's `## Purity rules`, says what is wrong, and judges a review's answers on it. No I/O imports.
import {parsePlan, pathIn} from './plan.mjs';
import {hv} from './target-core.mjs';

const SHAPE_LINE = '- `<path>` · <pure | I/O | both: why it stays so> · <what it decides or does>';
const RULE_LINE = '- `<module>` · `<file of the check>` · <the rule that stops I/O imports>';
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
  const rules = purityRules(plan);
  const first = plan.tasks?.[0], written = first && (first.write ?? first.steps.map(s => s.file).filter(Boolean)).map(p => p.path ?? p);
  const out = pure.flatMap(({path}) => {
    const rule = rules.find(r => cleanPath(r[0]) === path), who = `Purity rules: \`${path}\``;
    if (!rule) return [`${who} is pure and has no rule`];
    const file = cleanPath(rule[1]), said = rule.slice(2).join(' · '), held = HELD.test(said), words = said.replace(HELD, '').trim();
    if (!filled(file)) return [`${who}: its rule names no file of the check`];
    if (!filled(words)) return [`${who}: its rule has no words${held ? ' after "already holds:"' : ''}`];
    return held || !written || pathIn(file, written) ? [] : [`${who}: ${file} is not in the Write of the first task; add it there, or write "already holds:" before the rule`];
  });
  return out.length ? [...out, `put this under "## Purity rules" in # Plan:\n${RULE_LINE}`] : [];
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
// {status, path, rule, verdict, place: {path, from, to} | 'missing' | null, why, owner}, or null for a line of another form.
export function parseAnswer(line) {
  const m = /^- (?:\[(\w+)\] )?`([^`]+)`\s*·(.*)$/.exec(String(line).trim());
  if (!m) return null;
  const [judged = '', said = '', ...rest] = m[3].split('·').map(x => x.trim()), j = /^(.*?):\s*(.*)$/.exec(judged), at = /^`([^`<>]+):(\d+)(?:-(\d+))?`$/.exec(said);
  return {status: m[1] ?? '', path: cleanPath(m[2]), rule: j?.[1] ?? judged, verdict: j?.[2] ?? '',
    place: said.replace(/^`|`$/g, '') === 'missing' ? 'missing' : at ? {path: at[1].replace(/^\.\//, ''), from: Number(at[2]), to: Number(at[3] ?? at[2])} : null,
    why: rest.join(' · ').split(/(?:^| · )(?:evidence|touches|why|owner):/)[0].trim(), owner: /.*(?:^| )· owner: "(.*)"$/.exec(m[3])?.[1] ?? ''};
}
const answersIn = body => shapeLines(body).map(parseAnswer).filter(Boolean);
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
  if (a.verdict === 'met') return a.status ? `"[${a.status}]" never stands before "met"` : '';
  const agreed = left.some(x => x.path === module.path && x.rule === a.rule) || (!gone && module.kind === 'both' && a.rule === RULES[1]);
  if (a.status === 'note') return agreed ? '' : '"[note]" stands only where the owner agreed to leave it: write "[open]"';
  return a.status === 'open' ? '' : '"not met" needs "[open]" before it';
}
// The refusals of a review's `## Shape`. `lines`: the length of each named file at the reviewed commit, or nothing when it is not there.
export function answerProblems({shape, body, lines, left = [], name = '', pure = null}) {
  const out = [], seen = new Set(), refused = (a, why) => out.push(`Shape: \`${a.path}\` · ${a.rule}: ${why}`);
  for (const line of shapeLines(body)) {
    const a = parseAnswer(line), module = shape.modules.find(m => m.path === a?.path);
    if (!a) out.push(`Shape: "${line.slice(0, 80)}" is not an answer`);
    else if (!module) refused(a, 'the target shape does not hold this module');
    else if (!RULES.includes(a.rule)) refused(a, `not one of the rules (${RULES.join('; ')})`);
    else {
      const key = keyOf(a.path, a.rule), why = seen.has(key) ? 'answered twice' : oneProblem(a, module, {lines, left, name});
      seen.add(key);
      if (why) refused(a, why);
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
// What the owner is shown of the last delivery review's answers, or '' when no shape was agreed. No line starts as a finding does.
export function shapeShown(shape, ledger) {
  if (!shape.modules.length) return '';
  const review = ledger.findLast(e => hv(e, 'kind') === 'delivery-review'), answers = answersIn(review?.body), left = leftAnswers(ledger);
  if (!answers.length) return 'Shape: nobody judged the shape of the restructured code; no delivery review answered for it.';
  const out = [`Shape, as the last delivery review judged it (entry ${review.number}):`];
  for (const {path, kind} of shape.modules) {
    const mine = answers.filter(a => a.path === path), met = mine.filter(a => a.verdict === 'met');
    if (!mine.length) { out.push(`- \`${path}\`: nobody judged it`); continue; }
    out.push(`- \`${path}\`: ${met.length} of ${RULES.length} rules met${met.length ? ` (${met.map(a => `${a.rule} at ${placeText(a.place)}`).join('; ')})` : ''}`);
    for (const a of mine.filter(x => x.verdict !== 'met')) {
      const owner = a.owner || left.find(x => x.path === path && x.rule === a.rule)?.owner;
      const state = owner ? `left with the owner's yes: "${owner}"` : a.status === 'note' && kind === 'both' ? 'agreed in the Intent as doing both' : a.status === 'open' ? 'open' : `marked ${a.status}`;
      out.push(`  - not met: ${a.rule} · ${placeText(a.place)} · ${a.why} · ${state}`);
    }
  }
  const pure = pureListOf(review?.body);
  if (pure) out.push(`- ${pure}`);
  return out.join('\n');
}
