// Builds .openspec-kit/bin/check-map.json from the sources: which product file each checker group reads.
// A product file is a .mjs/.js under .openspec-kit/bin outside check-*.mjs and check-lib/. A checker covers a file when its
// text names the file (its name, or the `osgk` command that runs it, from the command table of osgk.mjs) or names a file that
// imports it (`from './x'` and `import('./x')`). A name inside a group's callback (from its `group(N,` or `section(N,` line to the next
// line that is `});` at column 0) covers the file for that group only; a name anywhere else, such as an import at the top,
// covers it for the whole checker. A file no checker names is left out of the map, and check-all runs every checker for it.
// Usage: node make-check-map.mjs <repo root> > check-map.json
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join, dirname, relative, resolve, basename} from 'node:path';
const root = resolve(process.argv[2] ?? '.'), bin = join(root, '.openspec-kit/bin');
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n), s = statSync(p); return s.isDirectory() ? (n === 'check-lib' || n === 'node_modules' ? [] : walk(p)) : [p]; });
const all = walk(bin);
const product = all.filter(p => /\.(mjs|js)$/.test(p) && !/\/check-[^/]+\.mjs$/.test(p)).map(p => relative(root, p)).sort();
const checkers = all.filter(p => /\/check-[^/]+\.mjs$/.test(p) && !p.endsWith('check-all.mjs')).sort();
const imports = new Map();
for (const f of product) {
  const text = readFileSync(join(root, f), 'utf8'), deps = new Set();
  for (const m of text.matchAll(/(?:from\s+|import\(\s*)['"](\.{1,2}\/[^'"]+)['"]/g)) {
    const t = relative(root, resolve(root, dirname(f), m[1]));
    if (product.includes(t)) deps.add(t);
  }
  imports.set(f, deps);
}
const closure = f => { const seen = new Set([f]), q = [f]; while (q.length) for (const d of imports.get(q.pop()) ?? []) if (!seen.has(d)) { seen.add(d); q.push(d); } return seen; };
const aliases = new Map();   // product file -> the osgk command names that run it
for (const m of readFileSync(join(bin, 'osgk.mjs'), 'utf8').matchAll(/^\s*'([\w-]+)': \['([\w-]+\.mjs)'/gm)) { const t = `.openspec-kit/bin/${m[2]}`; aliases.set(t, [...(aliases.get(t) ?? []), m[1]]); }
const nameRe = f => new RegExp(`(^|[^\\w.-])(${[basename(f), ...(aliases.get(f) ?? [])].map(x => x.replace(/[.]/g, '\\.')).join('|')})(?![\\w-])`);
const cover = new Map();   // file -> Map(checker -> 'whole' | Set(groups))
const add = (f, c, g) => { const m = cover.get(f) ?? new Map(); cover.set(f, m); if (g === null || m.get(c) === 'whole') { m.set(c, 'whole'); return; } const s = m.get(c) ?? new Set(); s.add(g); m.set(c, s); };
for (const cf of checkers) {
  const c = basename(cf).slice(6, -4), lines = readFileSync(cf, 'utf8').split('\n');
  const owner = new Array(lines.length).fill(null); let cur = null;
  lines.forEach((l, i) => { const m = /^[ \t]*(?:await[ \t]+)?(?:group|section)\((\d+)\b/.exec(l); if (m && cur === null) cur = Number(m[1]); owner[i] = cur; if (cur !== null && /^\}\);/.test(l)) cur = null; });
  for (const f of product) {
    const re = nameRe(f);
    lines.forEach((l, i) => { if (re.test(l)) for (const g of closure(f).size ? [owner[i]] : []) for (const dep of closure(f)) add(dep, c, g); });
  }
}
// the importers' reach: a file is covered when a file that imports it is named, so walk closure from the named file (done above)
const out = {};
for (const f of product) {
  const m = cover.get(f); if (!m) continue;
  out[relative('.openspec-kit', f)] = [...m].sort(([a], [b]) => a.localeCompare(b)).map(([c, g]) => g === 'whole' ? c : `${c}:${[...g].sort((a, b) => a - b).join(',')}`);
}
console.log(JSON.stringify(out, null, 1));
