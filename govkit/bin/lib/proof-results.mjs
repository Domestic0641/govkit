// What a Proof line asks for (a clear command, or an observation), and how a failed run's output is shortened for the
// record. Imports nothing.
//
// A Proof line is read under a small contract. A clause starts at the beginning of the line or after a `;` outside
// backticks. A clause whose first piece is a backticked command is a clear command and runs; a backticked piece further
// in a clause is a command only when that clause states an explicit expectation (`exits <n>` or `prints \`<text>\``).
// Everything else is an observation: it is never run, and it can never be a verified result. A command passes only on
// exit 0, and, when the Proof line states the output it expects, on that output too.
// A word that names a file or folder.
export const PATH = /^(?:\.\/)?(?:[\w.@-]+(?:\/[\w.@-]+)*\.[A-Za-z][A-Za-z0-9]*|[\w.@-]+(?:\/[\w.@-]+)+)$/;

// The last lines of a run's output, and what is kept of a failed run's.
export const tail = (s, n = 15) => String(s ?? '').replace(/\s+$/, '').split('\n').slice(-n).join('\n');
export function kept(text, stopped) {
  const L = String(text ?? '').replace(/\s+$/, '').split('\n'), last = tail(text), from = L.length - last.split('\n').length, out = []; let size = 0;
  L.forEach((l, i) => {
    if (i >= from || !/^\s*(not ok\b|✖ )/.test(l)) return;
    for (const x of [l, ...L.slice(i + 1, i + 4).filter(y => /^\s+\S/.test(y) && !/^\s*(not ok\b|✖ )/.test(y))]) {
      if (out.length >= 40 || size + x.length > 4000) return;
      out.push(x); size += x.length + 1;
    }
  });
  return [...(out.length ? [...out, '…'] : []), ...(last ? [last] : []), ...(stopped ? ['(output cut where the run was stopped)'] : [])].join('\n');
}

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

// A failed run's output, shortened for the record: its exit, each failing test line with the lines under it, and the last
// lines. The whole output stays in the run's own log.
export function formatFailureInventory(output, {exit = null, truncated = false} = {}) {
  return [...(exit !== null ? [`Exit: ${exit}`] : []), kept(output, false), ...(truncated ? ['Truncated output: only its first part was kept'] : [])].filter(Boolean).join('\n');
}
