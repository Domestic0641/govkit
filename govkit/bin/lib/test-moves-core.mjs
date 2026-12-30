// Compares the tests of files that are gone with the tests of new files, so that a move needs no reason and hides no loss. Pure: texts in, names out.
// Whatever cannot be read or matched with certainty is named, never guessed.
export const CASE = /^\s*(?:(?:test|it)(?:\.\w+)?\s*\(|(?:async\s+)?def\s+test_|func\s+Test)/;
export const ASSERT = /^\s*assert\s|\b(?:assert(?:\.\w+)*|self\.assert\w+|expect|pytest\.(?:raises|warns))\s*\(/;
export const SKIP = /\b(?:test|it|describe|suite|t)\.(?:skip|todo|only|fixme)\b|[{,]\s*(?:skip|todo|only)\s*:|\bpytest\.(?:mark\.)?(?:skip|skipif|xfail)\b|@(?:unittest\.)?(?:skip|expectedFailure)|\bx(?:it|describe|test)\s*\(|\bt\.Skip\w*\(/;
export const SILENCE = /(?:#|\/\/|\/\*)\s*(?:noqa\b|(?:type|pyright|mypy):\s*ignore|ruff:\s*noqa|pylint:\s*disable|eslint-disable|@ts-(?:ignore|expect-error|nocheck)|biome-ignore|(?:istanbul|c8|v8)\s+ignore|nolint|nosec\b|NOSONAR|jscpd:ignore)/;
// The mark of a real comment: quoted text before the comment sign is stepped over, so sample text in a string is no mark.
export const UNTIL_RE = /^(?:\s*\*|(?:[^"'`#/]|\/(?![/*])|(["'`])(?:\\.|(?!\1)[^\\])*\1)*(?:\/\/|#|\/\*)).*?\buntil:\s*(\d{4}-\d{2}-\d{2}|[a-z0-9][a-z0-9-]*)\b/i;
export const bare = l => l.replace(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g, '$1$1');   // so text inside a string is not read as code

const PY_CHECK = /\bassert\b|\bassert_\w+\s*\(/;
const JS_CHECK = /(?<![\w$])(?:(?:await|return)\s+)*(?:[\w$]+\.)*(?:assert|expect)(?:\.\w+)*\s*\(/g;
const JS_CHAIN = /\s*(?:!?\.\s*#?[\w$]+|\?\.(?:\s*[\w$]+)?)/y;
const JS_BLOCK = /(?<![\w$.])(x?(?:test|it|describe|suite|context)(?:\s*\.\s*\w+)*)\s*(?=[(`])/g;
const JS_HOOK = /\.\s*(?:before|after|beforeEach|afterEach|beforeAll|afterAll|use|step|extend|mock|info|setTimeout)\b/;
const BEFORE_PATTERN = /^(?:return|typeof|case|in|delete|void|throw|new|else|instanceof)$/, HEAD_WORD = /^(?:if|while|for|with)$/;
const NO_CALL = /^(?:in|is|not|and|or|if|elif|else|return|assert|yield|await|lambda|from|import|del|while|for|with|raise|except|case)$/;
const UNREADABLE = new Error('a test file that cannot be read with certainty');
const stop = () => { throw UNREADABLE; };
const blank = c => c === ' ' || c === '\n' || c === '\t' || c === '\r' || c === '\f';
const all = re => new RegExp(re, 'gm');

// Masks strings, comments and JavaScript patterns with spaces (`mask`) and pairs the brackets; `text` gives a stretch of code without its layout.
function scan(src, js) {
  const n = src.length, out = src.split(''), kind = new Uint8Array(n), close = new Map(), open = new Map(), comments = [];   // kind: 1 inside a string or pattern, 2 comment
  let last = -1;   // the last character of code so far
  const hide = (a, b, k) => { for (let i = a; i < b && i < n; i++) { kind[i] = k; if (out[i] !== '\n') out[i] = ' '; } return b; };
  const near = (i, step) => { while (blank(out[i])) i += step; return i; };
  const wordAt = i => /\.?[\w$]*$/.exec(out.slice(Math.max(0, i - 30), i + 1).join(''))[0];
  // The text of a string from `i` to `end`; code inside its holes (`${…}`, or `{…}` of an f-string) is read as code.
  function literal(i, end, hole, lines) {
    while (i < n) {
      if (src.startsWith(end, i)) return i + end.length;
      if (hole === '{' && src.startsWith('{{', i)) i = hide(i, i + 2, 1);
      else if (hole && src.startsWith(hole, i)) i = code(i + hole.length, true);
      else if (src[i] === '\\' && !(hole === '{' && src[i + 1] === '{')) i = hide(i, i + 2, 1);
      else if (src[i] === '\n' && !lines) stop();
      else i = hide(i, i + 1, 1);
    }
    stop();
  }
  // Whether the `/` at `i` starts a pattern; where it could be either, or could be JSX, the file is not readable.
  function startsPattern(i) {
    const c = out[last], word = last < 0 ? '' : wordAt(last);
    if (last < 0) return true;
    if (src[i + 1] === '>' || (c === '<' && last === i - 1) || c === '}' || c === '.' || c.charCodeAt(0) > 127 || /^(?:of|yield|await)$/.test(word)) stop();
    if (c === '"' || c === "'" || c === '`' || c === ']') return false;
    if (c === ')') return HEAD_WORD.test(wordAt(near(open.get(last) - 1, -1)));
    if (word) return BEFORE_PATTERN.test(word);
    if (((c === '+' || c === '-') && out[last - 1] === c) || (c === '!' && /[\w$)\]]/.test(out[last - 1] ?? ''))) stop();
    return '(,=:[!&|?{;+-*%~^<>'.includes(c) || stop();
  }
  const isComment = (i, c) => js ? (c === '/' && (src[i + 1] === '/' || src[i + 1] === '*')) || (i === 0 && src.startsWith('#!')) : c === '#';
  const skipComment = i => {
    const block = src[i] === '/' && src[i + 1] === '*', e = src.indexOf(block ? '*/' : '\n', i + 2 * block);
    if (block && e < 0) stop();
    const end = hide(i, block ? e + 2 : e < 0 ? n : e, 2);
    comments.push({at: i, text: src.slice(i, end).trim()});
    return end;
  };
  const skipString = i => {
    const c = src[i], quote = !js && src.startsWith(c.repeat(3), i) ? c.repeat(3) : c;
    const holes = js ? (c === '`' ? '${' : '') : /(?<!\w)(?:[ft]r?|r[ft])$/i.test(src.slice(Math.max(0, i - 3), i)) ? '{' : '';
    const end = literal(i + quote.length, quote, holes, quote.length > 1 || c === '`');
    last = end - 1;
    if (c === '`') close.set(i, last);
    return end;
  };
  const skipPattern = i => {
    const start = i;
    let set = false;
    for (i++; src[i] !== '/' || set; i++) {
      if (i >= n || src[i] === '\n') stop();
      if (src[i] === '\\') i++;
      else if (src[i] === '[') set = true;
      else if (src[i] === ']') set = false;
    }
    hide(start + 1, i, 1); out[start] = out[i] = '"'; last = i;
    return i + 1;
  };
  const stepBracket = (i, c, stack, from, hole) => {
    if ('([{'.includes(c)) { stack.push(i); return false; }
    if (!')]}'.includes(c)) return false;
    if (!stack.length && hole && c === '}') { close.set(from, i); return true; }
    const o = stack.pop();
    if (o === undefined || '([{'.indexOf(src[o]) !== ')]}'.indexOf(c)) stop();
    close.set(o, i); open.set(i, o);
    return false;
  };
  function code(i, hole) {
    const from = i - 1, stack = [];
    while (i < n) {
      const c = src[i];
      if (c === ' ' || (c >= 'a' && c <= 'z')) { if (c !== ' ') last = i; i++; continue; }   // most of a file, for speed
      if (isComment(i, c)) i = skipComment(i);
      else if (c === '"' || c === "'" || (js && c === '`')) i = skipString(i);
      else if (js && c === '/' && startsPattern(i)) i = skipPattern(i);
      else if (hole && !js && c === ':' && !stack.length) {   // the format of an f-string's hole is text again
        i = literal(i + 1, '}', '{', true); close.set(from, i - 1); return i;
      } else {
        if (stepBracket(i, c, stack, from, hole)) return i + 1;
        if (!blank(c)) last = i;
        i++;
      }
    }
    return hole || stack.length ? stop() : i;
  }
  code(0, false);
  const isCall = o => { const p = near(o - 1, -1); return /[\w$)\]]/.test(out[p] ?? '') && !NO_CALL.test(wordAt(p)); };
  const text = (a, b) => {
    let s = '', gap = false;
    for (let i = a; i < b; i++) {
      if (kind[i] === 1) { s += src[i]; continue; }
      if (kind[i] === 2 || blank(src[i]) || (!js && src[i] === '\\')) { gap = true; continue; }
      if (src[i] === ',') { const e = near(i + 1, 1); if (out[e] === ')' && isCall(open.get(e))) continue; }   // a trailing comma of a call
      if (gap && /\w/.test(src[i]) && /\w/.test(s.at(-1) ?? '')) s += ' ';
      s += src[i]; gap = false;
    }
    return s;
  };
  const args = o => {   // the stretches between the commas of a bracket
    const list = [], end = close.get(o);
    for (let i = o + 1, a = i; i <= end; i++) { if (i === end || out[i] === ',') { if (near(a, 1) < i) list.push([near(a, 1), i]); a = i + 1; } else if (close.has(i)) i = close.get(i); }
    return list;
  };
  return {src, mask: out.join(''), kind, close, open, comments, near, wordAt, text, args};
}

const pyScopeKind = m => !m ? 'block' : m[1] === 'class' ? 'group' : m[2].startsWith('test') ? 'test' : 'def';
function pyChecksOf(s, parts, checks) {
  for (let k = 0; k + 1 < parts.length; k++) {
    const part = s.mask.slice(parts[k], parts[k + 1]).replace(/^\s*(?:async\s+)?def\s+\w+/, '');
    if (PY_CHECK.test(part) || ASSERT.test(part)) checks.push({at: s.near(parts[k], 1), text: s.text(parts[k], parts[k + 1])});
  }
}
function pyRecordAlias(head, start, i, marks, named) {
  const alias = /^(\w+)\s*(?::[^=]*)?=(?!=)/.exec(head)?.[1];
  if (alias === 'pytestmark') marks.push([start, i]);
  else if (alias && SKIP.test(head)) named.set(alias, [start, i]);
}
function pyNamedUses(s, marks, named) {
  if (!named.size) return [];
  const re = new RegExp(`(?<![\\w.])(?:${[...named.keys()].join('|')})\\b`, 'g');
  return marks.flatMap(([a, b]) => [...s.mask.slice(a, b).matchAll(re)].map(m => ({at: a + m.index, text: m[0], byName: true})));
}
// Scopes are {kind: 'test'|'group'|'def'|'block', name, start, end, home}. `home` is what surrounds a test and may keep it from running; '' when nothing does.
function readPython(s) {
  const scopes = [], checks = [], stack = [], marks = [], named = new Map();   // named: skips kept under a name, `needs_x = pytest.mark.skipif(…)`
  let decorator = -1, indents = '';
  for (let i = 0, a = 0, cuts = []; i <= s.mask.length; i++) {
    const c = s.mask[i];
    if ('([{'.includes(c) && s.close.has(i)) { i = s.close.get(i); continue; }
    if (c === ';') cuts.push(i);
    if (i < s.mask.length && (c !== '\n' || s.kind[i] || s.mask[i - 1] === '\\')) continue;
    const raw = s.mask.slice(a, i), head = raw.trim(), indent = raw.search(/\S/), start = a + indent, parts = [start, ...cuts.map(x => x + 1), i];
    a = i + 1; cuts = [];
    if (!head) continue;
    indents += /^[ \t]*/.exec(raw)[0].replace(/(.)\1+/g, '$1');
    while (stack.length && stack.at(-1).indent >= indent) stack.pop();
    if (head[0] === '@') { marks.push([start, i]); if (decorator < 0) decorator = start; continue; }
    const m = /^(?:async\s+)?(def|class)\s+(\w+)/.exec(head);
    if (m || head.endsWith(':')) {
      const home = stack.filter(x => x.kind !== 'group' || !x.name.startsWith('Test')).map(x => x.head).join(' > ');
      stack.push({kind: pyScopeKind(m), name: m?.[2] ?? '', start: decorator < 0 ? start : decorator, indent, head: s.text(start, i), home});
      scopes.push(stack.at(-1));
    }
    decorator = -1;
    for (const x of stack) x.end = i;
    pyRecordAlias(head, start, i, marks, named);
    pyChecksOf(s, parts, checks);
  }
  if (indents.includes(' ') && indents.includes('\t')) stop();
  return {scopes, checks, uses: pyNamedUses(s, marks, named), apart: [...named.values()]};
}
function readScript(s) {
  const scopes = [], checks = [], bodies = new Set(), braces = [...s.close.keys()].filter(o => s.mask[o] === '{');
  for (const m of s.mask.matchAll(JS_BLOCK)) {
    let o = m.index + m[0].length;
    for (let next; s.mask[next = s.near(s.close.get(o) + 1, 1)] === '(';) o = next;   // `test.each(…)(name, …)`
    const end = s.close.get(o) + 1, list = s.mask[o] === '(' ? s.args(o) : [];
    if (JS_HOOK.test(m[1]) || !list.length || s.mask[s.near(end, 1)] === '{') continue;   // a hook, or a function of that name
    const kind = /describe|suite|context/.test(m[1]) ? 'group' : 'test', name = s.text(...list[0]);
    if (kind === 'group') bodies.add(s.open.get(s.near(list.at(-1)[1] - 1, -1)));
    scopes.push({kind, name: /=>|\bfunction\b/.test(s.mask.slice(...list[0])) ? '(no name)' : /^(["'`])([\s\S]*)\1$/.exec(name)?.[2] ?? name, start: m.index, end});
  }
  const header = p => s.text(Math.max(...[...';{}\n'].map(c => s.mask.lastIndexOf(c, p - 1))) + 1, p).replace(/^(?:await|return|void)$/, '');
  for (const t of scopes) t.home = [...braces.filter(o => o < t.start && s.close.get(o) > t.start && !bodies.has(o)), t.start].map(header).filter(Boolean).join(' > ');
  JS_CHECK.lastIndex = 0;
  for (let m; m = JS_CHECK.exec(s.mask);) {   // with its whole chain: `expect(x).not.toBe(…)`
    let end = s.close.get(JS_CHECK.lastIndex - 1) + 1;
    for (;;) {
      const next = s.near(end, 1);
      JS_CHAIN.lastIndex = end;
      if ('([`'.includes(s.mask[next] ?? ' ')) end = s.close.get(next) + 1;
      else if (JS_CHAIN.test(s.mask)) end = JS_CHAIN.lastIndex;
      else break;
    }
    checks.push({at: m.index, text: s.text(m.index, end)});
    JS_CHECK.lastIndex = end;
  }
  return {scopes, checks, uses: [], apart: []};
}
// Every skip by its own text: the call with its condition and reason, or the option with its value.
function skipsOf(s, js) {
  return [...s.mask.matchAll(all(SKIP))].map(m => {
    const at = m.index + /^[{,@]?\s*/.exec(m[0])[0].length;
    let end = m.index + m[0].replace(/\s*\($/, '').length;
    const option = m[0].endsWith(':');
    if (option) while (end < s.mask.length && !',)]}'.includes(s.mask[end])) end = (s.close.get(end) ?? end) + 1;
    else {
      while (/[\w.]/.test(s.mask[end] ?? '')) end++;
      const o = s.near(end, 1);
      if (s.mask[o] === '(') {
        const list = s.args(o), body = js ? list.findIndex(([a, b]) => /=>|\bfunction\b/.test(s.mask.slice(a, b))) : -1;
        end = body < 0 ? s.close.get(o) + 1 : list[body][0];   // the body of a skipped test is no part of its skip
      }
    }
    return {at, text: s.text(at, end), only: /\bonly\s*:?$/.test(m[0])};
  });
}
// A file as its tests and what stands outside them, each with its assertions, skips and silencing comments; null when it cannot be read.
function read(path, src) {
  const js = /\.[cm]?[jt]s$/.test(path);
  if (!js && !path.endsWith('.py')) return null;
  try {
    const s = scan(src, js), {scopes, checks, uses, apart} = (js ? readScript : readPython)(s);
    const inner = (p, kind) => scopes.filter(x => x.kind === kind && x.start <= p && p < x.end).reduce((a, b) => a && a.start > b.start ? a : b, null);
    const tests = scopes.filter(x => x.kind === 'test').map(x => Object.assign(x, {checks: [], own: [], covers: [], quiet: []}));
    const outside = {checks: [], own: [], quiet: []}, put = (list, item) => (inner(item.at, 'test') ?? outside)[list].push(item);
    for (const c of checks) put('checks', c);
    for (const c of s.comments) if (SILENCE.test(c.text)) put('quiet', c);
    const skips = skipsOf(s, js), seen = new Set(skips.map(k => k.at));
    for (const k of [...skips, ...uses.filter(u => !seen.has(u.at))]) {
      put('own', k);
      const whole = {start: 0, end: src.length}, helper = !inner(k.at, 'test') && inner(k.at, 'def'), aside = apart.some(([a, b]) => a <= k.at && k.at < b);
      const over = k.only ? whole : inner(k.at, 'test') ?? (helper || aside ? null : inner(k.at, 'group') ?? (js ? null : whole));
      if (over) for (const t of tests) if (t.start >= over.start && t.end <= over.end) t.covers.push(k);
    }
    return {tests, outside};
  } catch (e) { if (e !== UNREADABLE) throw e; return null; }
}

// What makes a file's own name that of a test file, folder aside; `conftest.py` is none.
function markOf(path) {
  const name = path.split('/').pop();
  if (name.endsWith('.py')) return /^test_|_test\.py$/.test(name) ? 'py' : '';
  return /\.(?:test|spec)\.\w+$/.test(name) ? 'dot' : /[-_.](?:test|spec)s?(?=\.)|^test(?=[-_.])|(?:Tests?|Spec)(?=\.)|^Test(?=[A-Z])/.exec(name)?.[0] ?? '';
}
const familyOf = path => /\.[cm]?[jt]s$/.test(path) ? 'js' : path.slice(path.lastIndexOf('.'));
const mayRun = (o, n) => familyOf(o.path) === familyOf(n.path) && (!markOf(o.path) || markOf(n.path) === 'dot' || markOf(n.path) === markOf(o.path));
const poolOf = items => { const pool = new Map(); for (const {text} of items) pool.set(text, (pool.get(text) ?? 0) + 1); return pool; };
// The items that no pool holds; each one found is used up, so that one old item excuses no second.
const beyond = (items, pools) => items.filter(({text}) => { const pool = pools.find(p => p.get(text) > 0); if (pool) pool.set(text, pool.get(text) - 1); return !pool; });
const lacking = (items, others) => items.length ? beyond(items, [poolOf(others)]) : [];
const untilAt = (lines, i) => UNTIL_RE.test(lines[i] ?? '') || UNTIL_RE.test(lines[i - 1] ?? '');
// The tests of a file by its lines alone, for one that cannot be read with certainty.
export const lineCases = text => { const lines = String(text ?? '').split('\n'); return lines.flatMap((l, i) => CASE.test(bare(l)) ? [{name: /(?:def|func)\s+(\w+)/.exec(l)?.[1] ?? /(["'`])(.*?)\1/.exec(l)?.[2] ?? l.trim(), until: untilAt(lines, i), skipped: SKIP.test(bare(l))}] : []); };
const markUntil = (text, tests) => { const lines = text.split('\n'), ln = at => text.slice(0, at).split('\n').length - 1; for (const t of tests) t.until = untilAt(lines, ln(t.start)) || t.covers.some(k => untilAt(lines, ln(k.at))); return tests; };
// The tests in a file (repeats kept), each with whether it is skipped and whether it carries an `until:` mark; null when unreadable.
export function testCases(path, raw) {
  const text = String(raw ?? '').replace(/\r\n?/g, '\n'), r = read(path, text);
  return r ? markUntil(text, r.tests).map(t => ({name: t.name, skipped: t.covers.length > 0, until: t.until})) : null;
}
const unixLines = raw => String(raw ?? '').replace(/\r\n?/g, '\n');
const sameChecks = (x, y) => !lacking(x.checks, y.checks).length && !lacking(y.checks, x.checks).length;
const noNewSkip = (old, now) => old.covers.length > 0 || now.covers.length === 0;
// Gives each old test its one namesake (`to`, `from`), the most alike first.
function pairNamesakes(before, after) {
  const byName = new Map();
  for (const t of after) byName.set(t.name, [...byName.get(t.name) ?? [], t]);
  for (const like of [sameChecks, (x, y) => !lacking(x.checks, y.checks).length, () => true]) for (const t of before) {
    if (t.to) continue;
    const u = byName.get(t.name)?.find(x => !x.from && like(t, x));
    if (u) { t.to = u; u.from = t; }
  }
}
// The names of the old tests with no namesake that were neither renamed in the file nor moved to a peer; `peers` is called only when needed.
function lostTests(before, after, peers) {
  const spare = after.filter(x => !x.from);
  const isRenamed = t => {
    const u = t.checks.length > 0 && spare.find(x => !x.from && noNewSkip(t, x) && sameChecks(t, x));
    if (u) u.from = t;
    return !!u;
  };
  const isMoved = t => {
    const u = peers().find(x => !x.used && x.name === t.name && noNewSkip(t, x) && sameChecks(t, x));
    if (u) u.used = true;
    return !!u;
  };
  return before.filter(t => !t.to && !t.until && !isRenamed(t) && !isMoved(t)).map(t => t.name);
}
// Compares a file that stays, old text against new, against `others` ({path: text}); null when either side cannot be read.
export function compareStays(path, beforeRaw, afterRaw, others = {}) {
  const old = unixLines(beforeRaw), b = read(path, old), a = read(path, unixLines(afterRaw));
  if (!b || !a) return null;
  markUntil(old, b.tests);
  pairNamesakes(b.tests, a.tests);
  let peer = null;
  const peers = () => (peer ??= Object.entries(others).filter(([p]) => mayRun({path}, {path: p})).flatMap(([p, raw]) => read(p, unixLines(raw))?.tests ?? []));
  const lost = lostTests(b.tests, a.tests, peers), changed = b.tests.filter(t => t.to && t.checks.length > t.to.checks.length).map(t => t.name);
  const drop = Math.max(0, b.outside.checks.length - a.outside.checks.length);
  return {lost, changed, checks: lacking(b.outside.checks, a.outside.checks).slice(0, drop).map(c => c.text)};
}

const MOVED_ALIKE = [
  (a, b) => !lacking(a.checks, b.checks).length && !lacking(b.checks, a.checks).length && !lacking(b.covers, a.covers).length && !lacking(b.quiet, a.quiet).length,
  (a, b) => !lacking(a.checks, b.checks).length && !lacking(b.checks, a.checks).length,
  (a, b) => !lacking(a.checks, b.checks).length,
  () => true,
];
const sameMoveSide = texts => Object.entries(texts).map(([path, raw]) => {
  const text = unixLines(raw), r = read(path, text);
  if (r) markUntil(text, r.tests);
  return {path, text, ...(r ?? {tests: [], unread: true})};
});
function matchOtherLang(olds, news, paired, moved) {
  for (const first of [true, false]) for (const o of olds) {
    if (!o.unread || o.same || /^(?:js|\.py)$/.test(familyOf(o.path))) continue;
    const n = news.find(x => !x.same && x.text === o.text && mayRun(o, x) && (!first || paired(o, x)));
    if (!n) continue;
    o.same = n.same = true;
    for (const {name} of lineCases(o.text)) moved.push({name, from: o.path, to: n.path});
  }
}
const fitsMoved = (o, t, x, first, paired, like) => !x.from && (!first || paired(o, x.file)) && mayRun(o, x.file) && (!x.home || x.home === t.home) && like(t, x);
function indexNewTests(news) {
  const byName = new Map();
  for (const n of news) for (const t of n.tests) { t.file = n; byName.set(t.name, [...byName.get(t.name) ?? [], t]); }
  return byName;
}
function pairMovedTests(olds, news, paired) {
  const byName = indexNewTests(news);
  for (const first of [true, false]) for (const like of MOVED_ALIKE) for (const o of olds) for (const t of o.tests) {
    if (t.to) continue;
    const u = byName.get(t.name)?.find(x => fitsMoved(o, t, x, first, paired, like));
    if (u) { t.to = u; u.from = t; u.source = o; }
  }
}
function oldMoveReport(o, news, ends, paired) {
  const lost = o.unread ? lineCases(o.text).filter(t => !t.until).map(t => t.name) : o.tests.filter(t => !t.to && !t.until).map(t => t.name);
  const changed = o.tests.filter(t => t.to && lacking(t.checks, t.to.checks).length).map(t => t.name);
  const reached = news.filter(n => paired(o, n) || o.tests.some(t => t.to?.file === n)).sort((a, b) => paired(o, b) - paired(o, a));
  const checks = o.unread ? o.text.split('\n').filter(l => ASSERT.test(bare(l))).map(l => l.trim()) : beyond(o.outside.checks, reached.map(n => ends.get(n))).map(c => c.text);
  const left = o.tests.filter(t => !t.to);   // a renamed test may still bring the skip of a lost one
  o.spare = {covers: poolOf(left.flatMap(t => t.covers)), quiet: poolOf(left.flatMap(t => t.quiet))};
  return lost.length || changed.length || checks.length ? {lost, changed, checks, unreadable: !!o.unread} : null;
}
function fresherLines(n, sources, own, over) {
  const lines = n.text.split('\n');
  const items = n.tests.flatMap(t => t.from ? lacking(t[over], t.from[over]) : beyond(t[own].filter(k => !k.byName), sources.map(o => o.spare[over])));
  items.push(...lacking(n.outside[own].filter(k => !k.byName), sources.flatMap(o => o.outside[own])));
  return [...new Set(items.map(k => n.text.slice(0, k.at).split('\n').length))].sort((a, b) => a - b).map(line => ({line, text: lines[line - 1]}));
}
function newMoveReport(n, olds, paired, moved) {
  const lines = n.text.split('\n'), sources = olds.filter(o => !o.unread && (paired(o, n) || n.tests.some(t => t.source === o)));
  const fromLines = re => lines.flatMap((l, i) => re.test(bare(l)) ? [{line: i + 1, text: l}] : []);
  const skips = n.unread ? fromLines(SKIP) : fresherLines(n, sources, 'own', 'covers');
  const silences = n.unread ? fromLines(SILENCE) : fresherLines(n, sources, 'quiet', 'quiet');
  for (const t of n.tests) if (t.from && ![[t.from.checks, t.checks], [t.covers, t.from.covers], [t.quiet, t.from.quiet]].some(([a, b]) => lacking(a, b).length)) moved.push({name: t.name, from: t.source.path, to: n.path});
  return skips.length || silences.length ? {skips, silences, unreadable: !!n.unread} : null;
}

// `gone` and `fresh`: {path: text} of the test files that are gone and new; `pairs`: Git's [old path, new path].
// Returns `files`, by path, only where there is something to name: under an old path `lost` and `changed` (test names, repeats kept) and `checks` (assertions lost outside tests);
// under a new path `skips` and `silences` ({line, text}); `unreadable` is true when the file was judged by its lines alone. `moved`: the tests that moved whole, {name, from, to}.
export function compareMoves({gone = {}, fresh = {}, pairs = []} = {}) {
  const olds = sameMoveSide(gone), news = sameMoveSide(fresh), pairOf = new Map(pairs), files = {}, moved = [];
  const paired = (o, n) => pairOf.get(o.path) === n.path;
  matchOtherLang(olds, news, paired, moved);
  pairMovedTests(olds, news, paired);
  const ends = new Map(news.map(n => [n, poolOf(n.outside?.checks ?? [])]));
  for (const o of olds) if (!o.same) { const r = oldMoveReport(o, news, ends, paired); if (r) files[o.path] = r; }
  for (const n of news) if (!n.same) { const r = newMoveReport(n, olds, paired, moved); if (r) files[n.path] = r; }
  return {files, moved};
}
