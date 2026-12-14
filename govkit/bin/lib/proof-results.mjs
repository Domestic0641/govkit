// The delivery check's two evidence contracts: what a Proof line asks for (a clear command, or an observation), and
// what a run's output reports of its failures. Node built-ins only.
//
// A Proof line is read under a small contract. A clause starts at the beginning of the line or after a `;` outside
// backticks. A clause whose first piece is a backticked command is a clear command and runs; a backticked piece further
// in a clause is a command only when that clause states an explicit expectation (`exits <n>` or `prints \`<text>\``).
// Everything else is an observation: it is never run, and it can never be a verified result. A command passes only on
// exit 0, and, when the Proof line states the output it expects, on that output too.
//
// The failure inventory reads the TAP and spec reporters. It is `complete` only when the summary accounts for every
// test and every reported failure, every failure was read with its file and diagnostic, and the output was neither cut
// nor in an unknown format; otherwise `why` says what is missing. It never fills a gap with a guess.
import {PATH} from './plan.mjs';

// The backticked pieces that are shaped like commands: they hold a space, and they are neither a `new:` path nor only
// file names. It says what a Proof line quotes, not what may run (`commandsFor` decides that).
export const commandsOf = proof => [...String(proof ?? '').matchAll(/`([^`]+)`/g)].map(m => m[1].trim())
  .filter(c => /\s/.test(c) && !/^new:/i.test(c) && !c.split(/\s+/).every(w => PATH.test(w.replace(/:\d+(-\d+)?$/, ''))));

// A clause at the start of the line or after a `;` outside backticks.
function clausesOf(text) {
  const out = []; let cur = '', quoted = false;
  for (const ch of String(text ?? '')) {
    if (ch === '`') quoted = !quoted;
    if (ch === ';' && !quoted) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
}
const exitOf = after => { const m = /\bexits?\s+(\d+)\b/i.exec(after); return m ? Number(m[1]) : null; };
const outputOf = after => { const m = /\bprints?\s+`([^`]+)`/i.exec(after); return m ? m[1] : null; };

// What a Proof line asks the check to run, in order: [{command, expected, exit}], where `expected` is the output the
// line states (or null) and `exit` the exit status it states (or null). No entry means the line is an observation.
export function commandsFor(proof) {
  const out = [];
  for (const clause of clausesOf(proof)) {
    const pieces = [...clause.matchAll(/`([^`]+)`/g)];
    if (!pieces.length) continue;
    for (const m of pieces) {
      const command = m[1].trim(), after = clause.slice(m.index + m[0].length);
      const expected = outputOf(after), exit = exitOf(after), atStart = clause.slice(0, m.index).trim() === '';
      const clear = /\s/.test(command) && !/^new:/i.test(command) && !command.split(/\s+/).every(w => PATH.test(w.replace(/:\d+(-\d+)?$/, '')))
        && (atStart || expected !== null || exit !== null);
      if (clear) out.push({command, expected, exit});
    }
  }
  return out;
}

// A run's output made relative to the root it ran in. Without a known root an absolute location gives up its first
// folder, the run folder the reporter printed, so a location is never reported as the whole disk path.
export function relativeTo(value, root = null) {
  const p = String(value ?? '').replace(/\\/g, '/');
  if (!p) return null;
  if (root) {
    const r = String(root).replace(/\\/g, '/').replace(/\/+$/, '');
    if (p === r) return '.';
    if (p.startsWith(`${r}/`)) return p.slice(r.length + 1);
  }
  if (p.startsWith('/')) return p.split('/').filter(Boolean).slice(1).join('/');
  return p.replace(/^\.\//, '');
}
const unquote = v => String(v ?? '').trim().replace(/^(['"])(.*)\1$/, '$2');
const withLine = (item, loc, root = null) => {
  const m = /^(.*?):(\d+):(\d+)$/.exec(String(loc ?? ''));
  if (!m) return {...item, file: relativeTo(loc, root), line: null};
  return {...item, file: relativeTo(m[1], root), line: Number(m[2])};
};
const numberIn = (text, re) => { const m = re.exec(text); return m ? Number(m[1]) : null; };
const finished = (problems) => ({complete: problems.length === 0, why: problems.length ? problems.join('; ') : null});

// TAP: `not ok N - name` with an indented yaml block; `1..N` and the `# …` summary account for the run.
function tapInventory(text, {root, truncated}) {
  const items = [];
  text.split('\n').forEach((line, i, all) => {
    const m = /^not ok (\d+) - (.*)$/.exec(line);
    if (!m || /#\s*(SKIP|TODO)\b/i.test(line)) return;
    const block = [];
    if (all[i + 1] === '  ---') for (let j = i + 2; j < all.length && all[j] !== '  ...'; j++) block.push(all[j]);
    const field = name => { const x = block.find(l => l.trimStart().startsWith(`${name}: `)); return x ? x.trimStart().slice(name.length + 2).trim() : null; };
    const item = {id: Number(m[1]), text: m[2].trim(), diagnostic: null};
    const error = field('error'), code = field('code'), name = field('name'), operator = field('operator');
    item.diagnostic = [error && `error: ${error}`, code && `code: ${code}`, name && `name: ${name}`, operator && `operator: ${operator}`].filter(Boolean).join('\n') || null;
    items.push(withLine(item, unquote(field('location')), root));
  });
  const tests = numberIn(text, /^# tests (\d+)$/m), fail = numberIn(text, /^# fail (\d+)$/m), pass = numberIn(text, /^# pass (\d+)$/m);
  const cancelled = numberIn(text, /^# cancelled (\d+)$/m), skipped = numberIn(text, /^# skipped (\d+)$/m), todo = numberIn(text, /^# todo (\d+)$/m), planned = numberIn(text, /^1\.\.(\d+)$/m);
  const problems = [];
  if (truncated) problems.push('the output kept only its first part');
  if (tests === null || fail === null || planned === null) problems.push('the run did not finish: its summary was not printed, so the output is cut or unknown');
  else {
    if (fail !== items.length) problems.push(`the summary reports ${fail} failures and ${items.length} were read`);
    if (tests !== items.length + (pass ?? 0) + (cancelled ?? 0) + (skipped ?? 0) + (todo ?? 0)) problems.push('the summary does not account for every test');
    if (planned !== tests) problems.push(`the run planned ${planned} tests and reported ${tests}`);
  }
  return {format: 'tap', items, ...finished(problems)};
}

// Spec: the `ℹ …` summary, then `✖ failing tests:` with one `test at file:line:col` block each.
function specInventory(text, {root, truncated}) {
  const at = text.indexOf('✖ failing tests:'), items = [];
  if (at >= 0) {
    for (const block of text.slice(at + '✖ failing tests:'.length).split(/^test at /m).slice(1)) {
      const lines = block.split('\n'), loc = lines[0]?.trim() ?? '';
      const named = lines.find(l => /^\s*✖ /.test(l)) ?? '';
      const nm = /^\s*✖\s+(.*?)(?:\s+\([\d.]+m?s\))?\s*$/.exec(named);
      const diagnostic = lines.filter(l => /^\s{2,}\S/.test(l) && !/✖/.test(l)).map(l => l.trim()).filter(Boolean).join('\n') || null;
      const item = {id: items.length + 1, text: nm ? nm[1] : named.trim(), diagnostic};
      items.push(withLine(item, loc, root));
    }
  }
  const tests = numberIn(text, /^ℹ tests (\d+)$/m), fail = numberIn(text, /^ℹ fail (\d+)$/m), pass = numberIn(text, /^ℹ pass (\d+)$/m);
  const cancelled = numberIn(text, /^ℹ cancelled (\d+)$/m), skipped = numberIn(text, /^ℹ skipped (\d+)$/m), todo = numberIn(text, /^ℹ todo (\d+)$/m);
  const problems = [];
  if (truncated) problems.push('the output kept only its first part');
  if (at < 0 || tests === null || fail === null) problems.push('the run did not finish: its summary was not printed, so the output is cut or unknown');
  else {
    if (fail !== items.length) problems.push(`the summary reports ${fail} failures and ${items.length} were read`);
    if (tests !== items.length + (pass ?? 0) + (cancelled ?? 0) + (skipped ?? 0) + (todo ?? 0)) problems.push('the summary does not account for every test');
  }
  return {format: 'spec', items, ...finished(problems)};
}

// The failure inventory of a run's output: {format, complete, items: [{id, text, file, line, diagnostic}], why}.
// `format` is null when the output is in neither supported format; no inventory is then fabricated.
export function inventoryFailures(output, {exit = null, root = null, truncated = false} = {}) {
  const text = String(output ?? '');
  if (/^TAP version \d+$/m.test(text) || /^not ok \d+ - /m.test(text)) return {exit, ...tapInventory(text, {root, truncated})};
  if (/^ℹ tests \d+$/m.test(text) || /^✖ failing tests:/m.test(text)) return {exit, ...specInventory(text, {root, truncated})};
  return {format: null, exit, complete: false, items: [],
    why: text.trim() ? 'the output is in neither supported reporter format (TAP or spec), so no failure inventory was made' : 'the output was empty, so no failure inventory was made'};
}

// A short fallback tail of an output that named no failing tests, so the text still shows what happened.
function shortTail(text, maxLines = 12, maxChars = 1500) {
  const trimmed = String(text ?? '').trimEnd();
  if (!trimmed) return '';
  let tail = trimmed.split('\n').slice(-maxLines).join('\n');
  if (tail.length > maxChars) tail = tail.slice(-maxChars);
  return tail;
}

// A human-readable failure inventory of a run's output: every failing test name with its file and first diagnostic
// lines, plus explicit flags for incomplete, truncated or unrecognised output. A short fallback tail is included when
// no failing test names were extracted, so there is always something to read.
export function formatFailureInventory(output, {exit = null, root = null, truncated = false} = {}) {
  const inv = inventoryFailures(output, {exit, root, truncated});
  const lines = [];
  if (exit !== null) lines.push(`Exit: ${exit}`);
  if (!inv.format) {
    lines.push(`Unrecognised output: ${inv.why}`);
    const tail = shortTail(output);
    if (tail) lines.push('Tail:', ...tail.split('\n').map(l => `  ${l}`));
    return lines.join('\n');
  }
  if (inv.complete) lines.push(`Complete failure inventory (${inv.format}): ${inv.items.length} failing test${inv.items.length === 1 ? '' : 's'}`);
  else lines.push(`Incomplete failure inventory (${inv.format}): ${inv.why}`);
  if (truncated) lines.push('Truncated output: only its first part was kept');
  for (const item of inv.items) {
    const at = item.file ? ` · ${item.file}${item.line !== null ? `:${item.line}` : ''}` : '';
    lines.push(`- ${item.text}${at}`);
    for (const d of String(item.diagnostic ?? '').split('\n').filter(Boolean).slice(0, 3)) {
      lines.push(`  ${d.length > 200 ? `${d.slice(0, 199)}…` : d}`);
    }
  }
  if (!inv.items.length) {
    const tail = shortTail(output);
    lines.push('No failing test names were extracted' + (tail ? '; tail:' : '.'));
    if (tail) lines.push(...tail.split('\n').map(l => `  ${l}`));
  }
  return lines.join('\n');
}
