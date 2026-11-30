// Writes the inventory skeleton for a mapping workflow (docs/mapping-brief.md, pass 1).
// Usage: node bin/skeleton.mjs <workflow> [--kit <kit>] [--force]
//   reads  conversion/<workflow>/sources.txt
//   writes conversion/<workflow>/ledger.md (one row per heading, paragraph, bullet, yaml id or helper file;
//          statements prefilled verbatim for the converter to cut) and progress.md, unless they exist.
// Carry-forward: when an earlier ledger (conversion/*/ledger.md, provenance/rules-ledger.md) has a row for
// the same source, the Note column points at it.
import {readFileSync, writeFileSync, existsSync, readdirSync} from 'node:fs';
import {execSync} from 'node:child_process';
import {join, dirname, basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readSources, splitRow, cell} from '../../../../openspec-kit2/bin/lib/sources.mjs';
import {kitRoot} from '../../../../openspec-kit2/bin/lib/kit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const workflow = args.find(a => !a.startsWith('--'));
const kit = kitRoot(root);
if (!workflow) { console.error('usage: node bin/skeleton.mjs <workflow> [--kit path] [--force]'); process.exit(2); }
const dir = join(root, 'conversion', workflow);
const ledgerPath = join(dir, 'ledger.md'), progressPath = join(dir, 'progress.md');
if (existsSync(ledgerPath) && !args.includes('--force')) { console.error(`${ledgerPath} exists; use --force to overwrite`); process.exit(1); }

// ---- earlier rows, indexed by source
const earlier = new Map();
const add = (k, v) => { if (!earlier.has(k)) earlier.set(k, []); earlier.get(k).push(v); };
for (const wf of readdirSync(join(root, 'conversion'))) {
  if (wf === workflow) continue;
  const f = join(root, 'conversion', wf, 'ledger.md'); if (!existsSync(f)) continue;
  for (const l of readFileSync(f, 'utf8').split('\n')) if (/^\|\s*R\d+\s*\|/.test(l)) {
    const c = splitRow(l); const src = c[1].replace(/`/g, '').replace(/\s+¶.*$/, '').trim();
    add(src, `${wf} ${c[0]} → ${c[3].replace(/`/g, '')}`);
  }
}
const prov = join(root, 'provenance', 'rules-ledger.md');
if (existsSync(prov)) for (const l of readFileSync(prov, 'utf8').split('\n')) if (/^\|\s*L\d+\s*\|/.test(l)) {
  const c = splitRow(l); const src = c[1].replace(/`/g, '').replace(/[↳\s]+/g, ' ').trim();
  add(src, `provenance ${c[0]} → ${c[2]}${c[3] ? ': ' + c[3].replace(/`/g, '') : ''}`);
}
const carry = source => {
  const bare = source.replace(/\s+¶.*$/, '');
  const hits = [...(earlier.get(bare) ?? []), ...(earlier.get(`${basename(bare.split('#')[0])}#${bare.split('#')[1] ?? ''}`) ?? [])];
  return hits.length ? 'carry: ' + hits.join('; ') : '';
};

// ---- rows
const items = readSources(dir, kit);
const missing = items.filter(i => i.missing);
if (missing.length) { console.error('missing in kit:\n' + missing.map(i => ' - ' + i.source).join('\n')); process.exit(1); }
const kitSha = (() => { try { return execSync('git rev-parse HEAD', {cwd: kit}).toString().trim(); } catch { return '?'; } })();
let n = 0;
const rows = items.map(i => {
  n++;
  const note = i.para ? '' : [i.requirement ? 'requirement' : i.yaml ? 'yaml item' : i.file ? 'helper' : 'section heading', carry(i.source)].filter(Boolean).join('; ');
  return `| R${n} | \`${i.source}\` | ${i.statement || (i.para ? '' : '§ ' + i.title)} | | ${cell(note)} |`;
});
const head = `# Ledger: ${workflow} sources → action schema

Kit at the commit named in \`STATUS.md\` (skeleton generated against \`${kitSha.slice(0, 8)}\`). Source set: \`conversion/${workflow}/sources.txt\`. Method and destination vocabulary: \`docs/mapping-brief.md\`. Rows are in source order and are never deleted or renumbered: a prefilled row that carries no duty is marked \`out-of-scope:no duty\`, a row merged into a neighbour is marked with the neighbour in its Note, and new rows are appended. Statements are near-verbatim, shortened by cutting only.

| Row | Source | Statement | Destination | Note |
|---|---|---|---|---|
`;
writeFileSync(ledgerPath, head + rows.join('\n') + '\n');
if (!existsSync(progressPath)) writeFileSync(progressPath, `# Progress: ${workflow}

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from \`node bin/check-mapping.mjs ${workflow}\`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 1 inventory | converter | not started | skeleton: ${rows.length} rows (${items.filter(i => !i.para).length} headings/items, ${items.filter(i => i.para).length} prefilled paragraphs) |
| 2a classify (plain) | converter | not started | |
| 2b classify (rest) | distiller | not started | |
| 3 distill | distiller | not started | |
| 4a catalogue drafts | converter | not started | |
| 4b action drafts | distiller | not started | |
| 5a audit | converter (fresh) | not started | |
| 5b for-owner | distiller | not started | |
| owner review | owner | not started | |

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)
`);
console.log(`${rows.length} rows → ${ledgerPath}`);
const bySrc = {}; for (const i of items) { const k = i.source.split('#')[0]; bySrc[k] = (bySrc[k] ?? 0) + 1; }
for (const [k, v] of Object.entries(bySrc)) console.log(`  ${v}\t${k}`);
