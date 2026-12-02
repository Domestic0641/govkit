// The drafted sentence replacements of a change (framework.md, helper `apply-edits`; change fewer-mechanical-steps, decision 5).
// Reads `openspec/changes/<change>/drafts/framework-edits.md`: each `## Edit` section holds pairs of `Before` and `After` quotes.
// Pure functions except `applyEdits`, which reads the files and writes them only when every edit passes. Node built-ins only.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join, resolve} from 'node:path';

export const DEFAULT_FILE = '.openspec-kit/framework.md';

// The quoted block that follows line i: skips blank lines, then takes the `>` lines. A `>` line alone is an empty line.
function quoteAfter(ls, i) {
  let j = i + 1; while (j < ls.length && !ls[j].trim()) j++;
  const out = []; while (j < ls.length && /^>/.test(ls[j])) { out.push(ls[j].replace(/^> ?/, '')); j++; }
  // a quoted line that is wholly one code span stands for the text inside it (a one-line or a several-line quote alike)
  const text = out.map(l => /^`[^`]+`$/.test(l) ? l.slice(1, -1) : l).join('\n');
  return {text, next: j, found: out.length > 0};
}

// The file a heading names: a backticked path ending in .md, from the repository root, else under .openspec-kit/. null: the default.
export function headingFile(heading, root) {
  for (const m of heading.matchAll(/`([^`]+\.md)`/g)) {
    const p = m[1].replace(/^\.\//, '');
    if (existsSync(join(root, p))) return p;
    if (existsSync(join(root, '.openspec-kit', p))) return `.openspec-kit/${p}`;
    return p;
  }
  return null;
}

// Parses the draft: [{id, heading, file, pairs: [{label, old, new}], problems: [text]}]. `file` is null for the default.
export function parseEdits(text, root) {
  const ls = text.replace(/\r\n/g, '\n').split('\n'), edits = [];
  let cur = null;
  for (let i = 0; i < ls.length; i++) {
    const h = /^## (Edit \d+)\b(.*)$/.exec(ls[i]);
    if (h) { cur = {id: h[1], heading: ls[i].slice(3), file: headingFile(ls[i], root), pairs: [], problems: []}; edits.push(cur); continue; }
    if (/^## /.test(ls[i])) { cur = null; continue; }
    if (!cur) continue;
    const b = /^(?:\(([a-z])\) )?Before\b/.exec(ls[i]);
    if (!b) continue;
    const label = b[1] ?? null, old = quoteAfter(ls, i);
    let k = old.next; while (k < ls.length && !/^(?:\([a-z]\) )?After\b/.test(ls[k]) && !/^(?:\([a-z]\) )?Before\b/.test(ls[k]) && !/^## /.test(ls[k])) k++;
    const name = `${cur.id}${label ? ` (${label})` : ''}`;
    if (!old.found || !old.text) { cur.problems.push(`${name}: the Before quote is empty`); continue; }
    if (k >= ls.length || !/^(?:\([a-z]\) )?After\b/.test(ls[k])) {
      if (/removed, with nothing in its place/.test(ls[i])) { cur.pairs.push({label, old: old.text, new: null, remove: true}); i = old.next - 1; continue; }   // a removal: no After follows
      cur.problems.push(`${name}: no After follows the Before`); continue;
    }
    const neu = quoteAfter(ls, k);
    if (!neu.found) { cur.problems.push(`${name}: the After quote is empty`); continue; }
    cur.pairs.push({label, old: old.text, new: neu.text});
    i = neu.next - 1;
  }
  return edits;
}

const count = (text, s) => { let n = 0, at = 0; while ((at = text.indexOf(s, at)) >= 0) { n++; at += s.length; } return n; };
// One pair against a file's text: 'applied-already', 'apply' (with the text after), or {error}.
export function planPair(text, pair) {
  if (pair.remove) {   // a removal is never already applied; its old text must occur once, and a whole line goes with its line break
    const oldN = count(text, pair.old);
    if (oldN !== 1) return {error: oldN === 0 ? 'the old text is not in the file' : `the old text occurs ${oldN} times; it must occur once`};
    const i = text.indexOf(pair.old), end = i + pair.old.length, whole = (i === 0 || text[i - 1] === '\n') && text[end] === '\n';
    return {state: 'apply', removed: true, text: text.slice(0, i) + text.slice(whole ? end + 1 : end)};
  }
  // the new text, or the new text as a later edit of the same file has since changed it (an earlier edit's After that a later edit rewrote)
  for (const nw of [pair.new, ...(pair.later ?? [])]) {
    if (count(text, nw) !== 1) continue;
    const i = text.indexOf(nw), outside = text.slice(0, i) + '\u0000' + text.slice(i + nw.length);
    if (count(outside, pair.old) === 0) return {state: 'already applied'};
  }
  const oldN = count(text, pair.old);
  if (oldN === 1) { const i = text.indexOf(pair.old); return {state: 'apply', text: text.slice(0, i) + pair.new + text.slice(i + pair.old.length)}; }
  return {error: oldN === 0 ? 'the old text is not in the file' : `the old text occurs ${oldN} times; it must occur once`};
}

// Applies every edit of the change's draft. Returns {ok, lines, problems, written}. Writes every file, or none.
export function applyEdits({root, change, file = null, check = false, draft = null}) {
  const path = draft ?? join(root, 'openspec', 'changes', change, 'drafts', 'framework-edits.md');
  if (!existsSync(path)) return {ok: false, problems: [`no draft at ${path}`], lines: [], written: []};
  const edits = parseEdits(readFileSync(path, 'utf8'), root), texts = new Map(), lines = [], problems = [];
  // for each pair, the forms its new text takes once the later pairs of the same file are applied to it, one after another
  const flat = edits.flatMap(e => e.pairs.map(pair => ({pair, rel: e.file ?? file ?? DEFAULT_FILE})));
  flat.forEach((x, k) => { let cur = x.pair.new; x.pair.later = []; if (cur === null) return;
    for (const y of flat.slice(k + 1)) { if (y.rel !== x.rel || y.pair.remove || count(cur, y.pair.old) !== 1) continue; cur = cur.replace(y.pair.old, () => y.pair.new); x.pair.later.push(cur); } });
  const read = rel => { if (!texts.has(rel)) { const abs = resolve(root, rel); texts.set(rel, existsSync(abs) ? readFileSync(abs, 'utf8') : null); } return texts.get(rel); };
  for (const e of edits) {
    for (const pr of e.problems) problems.push(pr);
    if (!e.pairs.length) { if (!e.problems.length) lines.push(`${e.id}: no pair; left alone`); continue; }
    const rel = e.file ?? file ?? DEFAULT_FILE;
    for (const pair of e.pairs) {
      const name = `${e.id}${pair.label ? ` (${pair.label})` : ''}`, text = read(rel);
      if (text === null) { problems.push(`${name}: ${rel} does not exist`); continue; }
      const r = planPair(text, pair);
      if (r.error) { problems.push(`${name} in ${rel}: ${r.error}`); continue; }
      if (r.state === 'apply') texts.set(rel, r.text);
      lines.push(`${name}: ${r.state === 'apply' ? (r.removed ? (check ? 'would remove' : 'removed') : (check ? 'would apply' : 'applied')) : 'already applied'} in ${rel}`);
    }
  }
  if (problems.length) return {ok: false, problems, lines, written: []};
  const written = [];
  if (!check) for (const [rel, text] of texts) { const abs = resolve(root, rel), before = existsSync(abs) ? readFileSync(abs, 'utf8') : null; if (before !== text) { writeFileSync(abs, text); written.push(rel); } }
  return {ok: true, problems, lines, written};
}
