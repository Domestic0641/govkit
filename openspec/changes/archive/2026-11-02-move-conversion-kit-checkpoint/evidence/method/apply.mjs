// Applies spec/<w>.spec to conversion/<w>/ledger.md per design D2. Dry run unless --write.
import {readFileSync, writeFileSync} from 'node:fs';
import {readSources, splitRow, cell} from '/home/ubuntu/.paseo/worktrees/2zzjpg1o/move-conversion-kit-checkpoint/openspec-kit2/bin/lib/sources.mjs';
const [w, write] = [process.argv[2], process.argv.includes('--write')];
const WS = '/home/ubuntu/.paseo/worktrees/2zzjpg1o/move-conversion-kit-checkpoint/roadmaps/action-framework-conversion/workspace';
const EV = '/home/ubuntu/.paseo/worktrees/2zzjpg1o/move-conversion-kit-checkpoint/openspec/changes/move-conversion-kit-checkpoint/evidence';
const T = '64424a6f', dir = `${WS}/conversion/${w}`;
const alias = {HW: '.openspec-kit/standards/harness-workspaces.md', OH: '.openspec-kit/standards/operations-and-handoffs.md', GR: 'openspec/specs/governed-review/spec.md', GW: 'openspec/specs/governed-work/spec.md', TE: '.openspec-kit/standards/testing-and-evidence.md'};
const exp = l => l.replace(/^([A-Z]{2})#/, (_, a) => alias[a] + '#');
const stmt = new Map(readSources(dir, '/tmp/ckpt-move/new').map(i => [i.source, i.statement ?? '']));
const align = readFileSync(`/tmp/ckpt-move/align-${w}.tsv`, 'utf8').trim().split('\n').filter(Boolean).map(l => l.split('\t'));
// hunks per locator
const hunks = new Map(), range = new Map();
for (const l of readFileSync(`${EV}/hunks-${w}.tsv`, 'utf8').trim().split('\n')) { const [id, , r] = l.split('\t'); range.set(id, r); }
for (const l of readFileSync(`/tmp/ckpt-move/hunkloc-${w}.tsv`, 'utf8').trim().split('\n')) {
  const [id, file, , locs] = l.split('\t');
  const ls = locs === '(code/yaml)' ? [file] : locs.split(' ; ').filter(Boolean).map(x => file + '#' + x.replace(/^\S+ /, ''));
  for (const x of ls) { if (!hunks.has(x)) hunks.set(x, []); hunks.get(x).push(id); }
}
const cite = loc => { const hs = hunks.get(loc) ?? []; if (!hs.length) throw new Error('no hunk for ' + loc); return `T=${T} ` + hs.map(h => `${h} (L${range.get(h)})`).join(', '); };
const lines = readFileSync(`${dir}/ledger.md`, 'utf8').split('\n');
const rowLine = new Map(); lines.forEach((l, i) => { const m = l.match(/^\|\s*(R\d+[a-z]?)\s*\|/); if (m) rowLine.set(m[1], i); });
const destOf = r => splitRow(lines[rowLine.get(r)])[3].replace(/`/g, '').trim();
let next = Math.max(...[...rowLine.keys()].map(r => parseInt(r.slice(1)))) + 1;
const spec = readFileSync(`/tmp/ckpt-move/spec/${w}.spec`, 'utf8').trim().split('\n');
const out = [], sup = new Map(), done = new Set(), issues = [];
const supAdd = (old, nw) => { if (!rowLine.has(old)) issues.push('unknown superseded row ' + old); if (!sup.has(old)) sup.set(old, []); sup.get(old).push(nw); };
const row = (id, src, st, dest, note) => `| ${id} | \`${src}\` | ${st} | \`${dest}\` | ${note} |`;
let parent = null;
const flushSubs = () => { if (!parent || !parent.subs.length) return; const st = parent.st; let pos = 0; const idx = [];
  for (const sb of parent.subs) { const i = st.indexOf(sb.mk, pos); if (i < 0 || (idx.length === 0 && i !== 0)) { issues.push(`${parent.id}: piece "${sb.mk.slice(0, 50)}" not found in order`); return; } idx.push(i); pos = i + 1; }
  parent.subs.forEach((sb, k) => out.push(row(parent.id + String.fromCharCode(97 + k), parent.src, st.slice(idx[k], k + 1 < idx.length ? idx[k + 1] : st.length).trim(), sb.dest, `${parent.cite}; ${sb.note}`))); };
for (const l of spec) {
  if (l.startsWith('> ')) { const [mk, dest, note] = l.slice(2).split('\t'); parent.subs.push({mk: cell(mk), dest, note}); continue; }
  flushSubs();
  const [l0, dest, note, sups] = l.split('\t'); const src = exp(l0);
  if (!stmt.has(src)) { issues.push('locator not at T: ' + src); continue; }
  const st = stmt.get(src) || '§ ' + src.split('#')[1];
  const id = 'R' + next++; parent = {id, src, st, cite: cite(src), subs: []}; done.add(src);
  const supList = (sups ?? '').split(',').filter(Boolean); supList.forEach(o => supAdd(o, id));
  out.push(row(id, src, st, dest, [parent.cite, note, supList.length ? 'supersedes ' + supList.join(', ') : ''].filter(Boolean).join('; ')));
}
flushSubs();
// moved, unchanged text: new row at the T locator, destination carried
for (const [c, o, n, rs] of align) if (c === 'moved') {
  const olds = rs.split(',').filter(Boolean); if (olds.length !== 1) { issues.push('moved with rows ' + rs); continue; }
  const id = 'R' + next++; done.add(n); supAdd(olds[0], id);
  const b = n.replace(/ ¶\d+$/, ''), hs = [...new Set([...hunks].filter(([k]) => k.startsWith(b + ' ¶') || k === b).flatMap(([, v]) => v))].sort((x, y) => parseInt(x.slice(1)) - parseInt(y.slice(1)));
  if (!hs.length) issues.push('no hunk under heading of ' + n);
  out.push(row(id, n, stmt.get(n), destOf(olds[0]), `T=${T} renumbered by ${hs.map(h => `${h} (L${range.get(h)})`).join(', ')}; moved unchanged from ${o.split('#')[1]}; destination as ${olds[0]}; supersedes ${olds[0]}`));
}
for (const [c, , n] of align) if (c !== 'removed' && !done.has(n)) issues.push(`aligned ${c} item without a row: ${n}`);
// mark superseded rows
const edited = [...lines];
for (const [old, news] of sup) { const i = rowLine.get(old); const tag = `superseded by ${news.join(', ')} (T=${T})`;
  const base = edited[i].replace(/\s*\|\s*$/, ''); edited[i] = (base.endsWith('|') ? base + ' ' + tag : base + '; ' + tag) + ' |'; }
let end = edited.length; while (end > 0 && edited[end - 1] === '') end--;
const result = [...edited.slice(0, end), ...out, ...edited.slice(end)].join('\n');
console.log(`${w}: ${out.length} new rows (R${next - out.filter(r => /^\| R\d+ /.test(r)).length}–R${next - 1}), ${sup.size} rows marked superseded`);
if (issues.length) { console.log(issues.join('\n')); process.exitCode = 1; }
if (write && !issues.length) writeFileSync(`${dir}/ledger.md`, result);
