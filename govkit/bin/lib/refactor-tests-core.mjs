// Refactor test obligations: shared line helpers, Intent `## Tests`, Plan `## Tests that go`, and test time line. No I/O imports.
import {hv} from './target-core.mjs';

export const filled = s => Boolean(s) && !/^<[^<>]*>$/.test(s);
export const cleanPath = s => String(s ?? '').trim().replace(/^`|`$/g, '').replace(/^new:\s*/i, '').replace(/^\.\//, '');
export const lacks = pairs => pairs.filter(([ok]) => !ok).map(([, name]) => name).join(', ');
// The lines of a section, each indented continuation joined to the bullet before it.
export function bulletsOf(text) {
  const out = [];
  for (const raw of String(text ?? '').split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('>')) continue;
    if (/^\s/.test(raw) && out.length && !line.startsWith('- ')) out[out.length - 1] += ` ${line}`;
    else out.push(line);
  }
  return out;
}

const TESTS_LINES = [
  '- `<test set or file>` · <first: the change that does it | with the code | leave: why> · <what it covers>',
  '- Time: `<test set>` · <seconds now> s → <seconds at most> s · <how it was measured, and how busy the computer was>',
];
const TO_GO_LINES = [
  '- `<file>` › <test name> · checks: <everything it checks, and by which path> · replaced by `<file>` › <test name> · broken once: <what is broken to see that test fail>',
  '- `<file>` › <test name> · checks: <everything it checks, and by which path> · gone: <why nothing has to protect it>',
  '- `<file>` › <test name> · case: <which case inside it> · checks: <…> · <replaced by … · broken once: … | gone: …>',
  '- Group `<group>` · checks: <what> · not worth keeping (no-contract | no-regression): <why> · unnoticed: <what would go unnoticed>',
  '- `<file>` › <test name> · checks: <everything it checks, and by which path> · not worth keeping: group `<group>`',
];
const NWK_CONDS = new Set(['no-contract', 'no-regression']);
const formMsg = (h, ls, why) => `put this under "## ${h}" in # ${h === 'Tests' ? 'Intent' : 'Plan'}:\n${ls.join('\n')}\nor: - none: <${why}>`;
const TIME_RE = /^- Time:\s*`([^`<>]+)`\s*·\s*(\d+)\s*s\s*→\s*(\d+)\s*s\s*·\s*(.+)$/i;
const SET_RE = /^- `([^`<>]+)`\s*·\s*(?:(with the code)|(first|leave):\s*([^·]+?))\s*·\s*(.+)$/i;
const GROUP_RE = /^- Group\s*`([^`<>]+)`\s*·\s*checks:\s*([\s\S]+?)\s*·\s*not worth keeping\s*\(([^)<>]+)\):\s*([\s\S]+?)\s*·\s*unnoticed:\s*([\s\S]+)$/i;
const TO_GO_RE = /^- `([^`<>]+)`\s*›\s*([\s\S]+?)(?:\s*·\s*case:\s*([\s\S]+?))?\s*·\s*checks:\s*([\s\S]+?)\s*·\s*(?:replaced by\s*`([^`<>]+)`\s*›\s*([\s\S]+?)\s*·\s*broken once:\s*([\s\S]+)|gone:\s*([\s\S]+)|not worth keeping:\s*group\s*`([^`<>]+)`)$/;
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const trim = s => String(s ?? '').trim();
const isOk = (...xs) => xs.every(x => filled(trim(x)));
const noneErrors = (r, label, other, why) => [
  ...(r.none && !r.reason ? [`${label}: "none" needs ${why}`] : []),
  ...(r.none && other ? [`${label}: it says "none" and also names lines; keep one of them`] : []),
];
function readLines(text, skip) {
  const lines = bulletsOf(text).filter(l => !skip.includes(l)), out = {empty: !lines.length, none: false, reason: '', items: [], bad: []}, rest = [];
  for (const line of lines) {
    const none = /^(?:- )?none\b[\s:]*(.*)$/i.exec(line);
    if (none) { out.none = true; out.reason = filled(trim(none[1])) ? trim(none[1]) : ''; } else rest.push(line);
  }
  return {out, rest};
}
const addUnique = (list, item, bad, msg) => (list.some(x => x.set === item.set) ? bad.push(msg) : list.push(item));

// Parses Intent `## Tests`: {empty, none, reason, items, times, withCode, bad}. Template lines are ignored.
export function parseRefactorTests(text) {
  const {out, rest} = readLines(text, TESTS_LINES); out.times = [];
  for (const line of rest) {
    const t = TIME_RE.exec(line), s = !t && SET_RE.exec(line);
    if (t && isOk(t[1], t[4])) addUnique(out.times, {set: cleanPath(t[1]), now: Number(t[2]), max: Number(t[3]), how: trim(t[4])}, out.bad, `Tests: Time for \`${cleanPath(t[1])}\` is named twice`);
    else if (s && isOk(s[1], s[5]) && (s[2] || isOk(s[4]))) addUnique(out.items, {set: cleanPath(s[1]), action: s[2] ? 'with the code' : s[3].toLowerCase(), detail: trim(s[4]), withCode: Boolean(s[2]), covers: trim(s[5])}, out.bad, `Tests: \`${cleanPath(s[1])}\` is named twice`);
    else out.bad.push(`Tests: "${line}" does not match the form`);
  }
  return {...out, withCode: out.items.some(x => x.withCode)};
}
const intentErrors = r => r.empty ? ['Kind is simplify, so the Intent needs `## Tests`'] : [
  ...r.bad, ...noneErrors(r, 'Tests', r.items.length || r.times.length, 'why no tests cover this code'),
  ...(!r.items.length && !r.none && !r.bad.length ? ['Tests: name each test set or file, or "none" and why'] : []),
  ...(r.items.length && !r.times.length ? ['Tests: answers need a `Time` line with whole seconds'] : []),
];
const isSilent = (open, bound) => bound || open?.intentChanged === false;
const isSimplify = i => (/^Kind:[ \t]*(\S*)/im.exec(i?.strategy ?? '')?.[1] ?? '').toLowerCase() === 'simplify';
// What is wrong with Intent `## Tests`; silent for open (unchanged Intent) or bound approval, and for non-simplify unless filled.
export function refactorTestProblems(intent, {open = null, bound = false} = {}) {
  if (isSilent(open, bound)) return [];
  const r = parseRefactorTests(intent?.tests);
  const out = !isSimplify(intent) && r.empty ? [] : intentErrors(r);
  return out.length ? [...out, formMsg('Tests', TESTS_LINES, 'why no tests cover this code')] : [];
}
// What the owner is shown for `## Tests` when an Intent is revised or asked beside a plan.
export const refactorTestsShown = intent => trim(intent?.tests) ? [`### Tests\n\n${intent.tests}`] : [];

const toGoText = x => typeof x === 'string' ? x : Object.entries(x?.meaning ?? {}).find(([k]) => k.toLowerCase() === 'tests that go')?.[1] ?? '';
function parseGroupLine(line, out) {
  const g = GROUP_RE.exec(line);
  if (!g) return false;
  const name = trim(g[1]), cond = trim(g[3]).toLowerCase();
  if (!isOk(g[1], g[2], g[4], g[5])) out.bad.push(`Tests that go: "${line}" does not match the form`);
  else if (!NWK_CONDS.has(cond)) out.bad.push(`Tests that go: group \`${name}\` has invalid condition "${trim(g[3])}" (use no-contract or no-regression)`);
  else if (out.groups.some(x => x.name === name)) out.bad.push(`Tests that go: group \`${name}\` is declared twice`);
  else out.groups.push({name, checks: trim(g[2]), condition: cond, why: trim(g[4]), unnoticed: trim(g[5])});
  return true;
}
function parseToGoItem(line, out) {
  const m = TO_GO_RE.exec(line);
  const ok = m && isOk(m[1], m[2], m[4]) && (!m[3] || isOk(m[3])) && (m[5] ? isOk(m[5], m[6], m[7]) : isOk(m[8] || m[9]));
  if (!ok) { out.bad.push(`Tests that go: "${line}" does not match the form`); return; }
  out.items.push({file: cleanPath(m[1]), name: trim(m[2]), caseName: trim(m[3]), checks: trim(m[4]), replacedBy: m[5] ? {file: cleanPath(m[5]), name: trim(m[6])} : null, brokenOnce: trim(m[7]), gone: trim(m[8]), group: trim(m[9])});
}
// Parses Plan `## Tests that go` (takes a plan or raw section text): {empty, none, reason, items, groups, bad}.
export function parseTestsThatGo(input) {
  const {out, rest} = readLines(toGoText(input), TO_GO_LINES); out.groups = [];
  for (const line of rest) if (!parseGroupLine(line, out)) parseToGoItem(line, out);
  return out;
}
const baseMiss = (found, x) => { const c = found && Object.hasOwn(found, x.file) ? found[x.file] : null; return !c ? ' (file not found)' : (typeof c === 'function' ? c(x.name) : c.includes(x.name)) ? null : ''; };
const sameTest = (a, b) => Boolean(b && b.file === a.file && (b.name === a.name || (b.name.startsWith(`${a.name} (`) && b.name.endsWith(')'))));
function toGoItemErr(x, found, seen) {
  const out = [], key = `${x.file}\0${x.name}`, who = `Tests that go: \`${x.file}\` › ${x.name}`, miss = baseMiss(found, x);
  if (!x.caseName) {
    if (seen.has(key)) out.push(`${who} is listed twice without \`case:\``);
    seen.add(key);
    if (sameTest(x, x.replacedBy)) out.push(`${who} cannot be replaced by itself without \`case:\` (add \`· case:\` or choose another name)`);
  }
  return miss === null ? out : [...out, `${who} is not in \`${x.file}\` at the merge base${miss}`];
}
// What is wrong with Plan `## Tests that go`, given `{[file]: testNames[] | (name => boolean)}` at the merge base.
export function testsThatGoProblems(plan, found = {}) {
  const r = parseTestsThatGo(plan), seen = new Set();
  if (r.empty) return parseRefactorTests(plan?.intent?.tests).withCode ? ['Tests that go: `## Tests` marks a set or file `with the code`, so `# Plan` needs `## Tests that go` (or `- none: <why>`)', formMsg('Tests that go', TO_GO_LINES, 'why no test goes')] : [];
  const declared = new Set(r.groups.map(g => g.name));
  const groupErrs = [
    ...r.items.filter(x => x.group && !declared.has(x.group)).map(x => `Tests that go: \`${x.file}\` › ${x.name} names undeclared group \`${x.group}\``),
    ...r.groups.filter(g => !r.items.some(x => x.group === g.name)).map(g => `Tests that go: group \`${g.name}\` is empty (no test names it)`),
  ];
  const out = [...r.bad, ...noneErrors(r, 'Tests that go', r.items.length || r.groups.length, 'why no test goes'), ...r.items.flatMap(x => toGoItemErr(x, found, seen)), ...groupErrs];
  return out.length ? [...out, formMsg('Tests that go', TO_GO_LINES, 'why no test goes')] : [];
}
const groupLine = (g, n) => `- Group \`${g.name}\` (${n} test${n === 1 ? '' : 's'}): ${g.condition} — checks: ${g.checks} · why: ${g.why} · unnoticed: ${g.unnoticed}`;
// Exact shown line for a declared group (including its test count), or null if undeclared.
export function shownGroupLine(plan, name) {
  const {groups, items} = parseTestsThatGo(plan), g = groups.find(x => x.name === name);
  return g ? groupLine(g, items.filter(x => x.group === name).length) : null;
}
// What the owner is shown in the Plan ask for `not worth keeping` groups.
export function notWorthKeepingShown(plan) {
  const {groups, items} = parseTestsThatGo(plan);
  if (!groups.length) return [];
  return ['### Tests not worth keeping', '', 'Tests guarding publishing, loss of data or access never go this way.', '', ...groups.map(g => groupLine(g, items.filter(x => x.group === g.name).length))];
}
// Group lines shown to and approved by the owner in the last non-auto-approved `plan approved` entry: Map<name, wholeLine>.
export function approvedGroups(entries) {
  const own = (entries ?? []).findLast(e => hv(e, 'kind') === 'approval' && hv(e, 'route') === 'plan approved' && !hv(e, 'authority').startsWith('auto-approved'));
  if (!own) return new Map();
  const shown = /^## Shown to the owner\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(own.body ?? own.raw ?? '')?.[1] ?? '';
  const out = new Map();
  for (const m of shown.matchAll(/^\s*(- Group `([^`]+)` \(\d+ tests?\): [^\n]+)$/gm)) out.set(m[2], m[1].trim());
  return out;
}
// True when `name` is a test in `text`: by `cases` when read, else as a whole word on a non-comment line.
export function hasListedTest(text, name, cases) {
  if (cases) return cases.some(t => t.name === name);
  const word = new RegExp(`(?<![\\w$])${escRe(name)}(?![\\w$])`);
  return String(text ?? '').split('\n').some(l => !/^\s*(?:\/\/|#|\/\*|\*)/.test(l) && word.test(l));
}
// Report line comparing Intent `Time` lines against the project check's measured seconds; '' when none.
export function testTimeLine(intentTests, projectText) {
  const {times} = parseRefactorTests(intentTests), text = String(projectText ?? '');
  if (!times.length) return '';
  return `- Test time: ${times.map(t => {
    const re = t.set === 'everyday'
      ? /^(?:- Project check: )?`[^`]+` (?:passed|failed \([^)]*\)) · (\d+(?:\.\d+)?) s/m
      : new RegExp(`^\\s*Feature set \`[^\`]* ${escRe(t.set)}\` (?:passed|failed \\([^)]*\\)) · (\\d+(?:\\.\\d+)?) s`, 'm');
    const m = re.exec(text), got = m ? Number(m[1]) : null;
    return `\`${t.set}\` ${t.now} s → ${t.max} s, ${got === null ? 'not run by this check' : `now ${got} s${got > t.max ? ' (over the limit)' : ''}`}`;
  }).join('; ')}`;
}
