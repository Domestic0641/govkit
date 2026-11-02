// Content-aligns old (fdc4dc43) and new (T) source items per heading; prints one TSV line per item.
// class: same | moved | modified | added | removed ; then oldLoc, newLoc, rows at oldLoc, new statement
import {readFileSync} from 'node:fs';
import {readSources, splitRow} from '/home/ubuntu/.paseo/worktrees/2zzjpg1o/move-conversion-kit-checkpoint/openspec-kit2/bin/lib/sources.mjs';
const [dir, oldKit, newKit] = process.argv.slice(2);
const rows = readFileSync(dir + '/ledger.md', 'utf8').split('\n').filter(l => /^\|\s*R\d+[a-z]?\s*\|/.test(l)).map(splitRow).map(([row, source]) => ({row: row.trim(), source: source.replace(/`/g, '').trim()}));
const nt = s => s.replace(/`/g, '');
const base = s => s.replace(/\s+¶\d+$/, '');
const group = items => { const m = new Map(); for (const i of items) { const b = base(i.source); if (!m.has(b)) m.set(b, []); m.get(b).push(i); } return m; };
const O = group(readSources(dir, oldKit)), N = group(readSources(dir, newKit));
const words = s => new Set(s.toLowerCase().match(/[a-z0-9`-]+/g) ?? []);
const sim = (a, b) => { const A = words(a), B = words(b); let i = 0; for (const w of A) if (B.has(w)) i++; return i / Math.max(1, Math.min(A.size, B.size)) * (Math.min(A.size, B.size) / Math.max(1, Math.max(A.size, B.size))) ** 0.3; };
const out = [];
const rowsAt = loc => rows.filter(r => r.source === nt(loc)).map(r => r.row).join(',');
for (const b of new Set([...O.keys(), ...N.keys()])) {
  const o = O.get(b) ?? [], n = N.get(b) ?? [];
  // LCS on exact statements
  const L = Array.from({length: o.length + 1}, () => new Array(n.length + 1).fill(0));
  for (let i = o.length - 1; i >= 0; i--) for (let j = n.length - 1; j >= 0; j--) L[i][j] = o[i].statement === n[j].statement ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const pairs = []; let i = 0, j = 0;
  while (i < o.length && j < n.length) { if (o[i].statement === n[j].statement) { pairs.push([i, j]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const mo = new Set(pairs.map(p => p[0])), mn = new Set(pairs.map(p => p[1]));
  for (const [a, c] of pairs) out.push([o[a].source === n[c].source ? 'same' : 'moved', o[a].source, n[c].source, rowsAt(o[a].source), '']);
  // pair leftovers greedily by similarity, keeping order
  const lo = o.map((_, k) => k).filter(k => !mo.has(k)), ln = n.map((_, k) => k).filter(k => !mn.has(k));
  const usedN = new Set();
  for (const a of lo) {
    let best = -1, bs = 0.45;
    for (const c of ln) if (!usedN.has(c)) { const s = sim(o[a].statement, n[c].statement); if (s > bs) { bs = s; best = c; } }
    if (best >= 0) { usedN.add(best); out.push(['modified', o[a].source, n[best].source, rowsAt(o[a].source), n[best].statement]); }
    else out.push(['removed', o[a].source, '', rowsAt(o[a].source), '']);
  }
  for (const c of ln) if (!usedN.has(c)) out.push(['added', '', n[c].source, '', n[c].statement]);
}
for (const l of out) if (l[0] !== 'same') console.log(l.map(x => x.replace(/\t|\n/g, ' ')).join('\t'));
