// Trailing whitespace of the change's Markdown (C7a D9): the classes `git diff --check` reports are removed when the plan or the
// tasks are written. Trailing spaces and tabs at line ends go, and blank lines at the end of a file reduce to one final newline.
// Nothing else in a file changes. Node built-ins only.
export function stripTrailing(text) {
  const s = String(text), out = s.split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n{2,}$/, '\n');
  if (out === s) return {text: s, lines: 0};
  const lines = t => t.replace(/\n$/, '').split('\n'), a = lines(s), b = lines(out);
  return {text: out, lines: b.filter((l, i) => l !== a[i]).length + Math.max(0, a.length - b.length)};
}
// For the files a route commits ({path, after}): strips each Markdown file under the change's folder, and returns one line per file corrected.
export function stripFiles(files, name) {
  const folder = `openspec/changes/${name}/`, report = [];
  for (const f of files) {
    if (f.deleted || typeof f.after !== 'string' || !f.path.startsWith(folder) || !f.path.endsWith('.md')) continue;
    const r = stripTrailing(f.after);
    if (r.lines) { f.after = r.text; report.push(`trailing whitespace removed: ${f.path} (${r.lines} line${r.lines === 1 ? '' : 's'})`); }
  }
  return report;
}
