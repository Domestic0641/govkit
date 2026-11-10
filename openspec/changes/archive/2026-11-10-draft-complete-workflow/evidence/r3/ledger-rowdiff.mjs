// Row-by-row ledger comparison (task 9.2). // usage: node rowdiff.mjs <base> <head> <ledger path>  (run from repo root)
import { execFileSync } from 'node:child_process';
const [base, head, p] = process.argv.slice(2);
const show = (r) => execFileSync('git', ['show', `${r}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
const parse = (t) => {
  const rows = new Map(), other = [];
  for (const l of t.split('\n')) {
    const m = l.match(/^\| (R[0-9]+[a-z]*) \|/);
    if (m) {
      // split cells on unescaped pipes outside backticks
      const cells = []; let cur = '', bt = false;
      for (let i = 1; i < l.length; i++) { const c = l[i];
        if (c === '`') bt = !bt;
        if (c === '|' && !bt && l[i - 1] !== '\\') { cells.push(cur.trim()); cur = ''; } else cur += c; }
      rows.set(m[1], cells);
    } else other.push(l);
  }
  return { rows, other };
};
const a = parse(show(base)), b = parse(show(head));
const names = ['Row', 'Source', 'Statement', 'Destination', 'Note'];
console.log(`rows: ${a.rows.size} -> ${b.rows.size}`);
const added = [...b.rows.keys()].filter((k) => !a.rows.has(k)), gone = [...a.rows.keys()].filter((k) => !b.rows.has(k));
console.log(`added: ${added.join(',') || 'none'}; removed: ${gone.join(',') || 'none'}`);
const order = [...a.rows.keys()].join(',') === [...b.rows.keys()].join(',');
console.log(`row order unchanged: ${order}`);
const byCell = {};
for (const [k, ca] of a.rows) { const cb = b.rows.get(k); if (!cb) continue;
  const d = names.filter((_, i) => ca[i] !== cb[i]);
  if (d.length) { console.log(`${k}: ${d.join('+')}`); for (const n of d) (byCell[n] ||= []).push(k); } }
console.log('changed by cell:', JSON.stringify(Object.fromEntries(Object.entries(byCell).map(([k, v]) => [k, v.length]))));
console.log(`non-row lines equal: ${a.other.join('\n') === b.other.join('\n')}`);
