#!/usr/bin/env node
// One-time migration check for bootstrap-openspec-kit2 (design D4).
// Run from the repository root: node <this file>. Needs the tag osgk-design-final.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TAG = 'osgk-design-final';
const ROOTS = ['openspec-kit2/', 'roadmaps/action-framework-conversion/workspace/', 'openspec/changes/bootstrap-openspec-kit2/imported/'];
const CLASSES = new Set(['canonical', 'working', 'history', 'generated']);
const STATUSES = new Set(['identical', 'modified', 'generated-not-copied']);
const MODIFIED_ALLOWED = new Set([
  'openspec-kit2/bin/framework-server.mjs', 'openspec-kit2/bin/check-server.mjs', 'openspec-kit2/bin/lib/kit.mjs',
  'roadmaps/action-framework-conversion/workspace/bin/check-mapping.mjs',
  'roadmaps/action-framework-conversion/workspace/bin/skeleton.mjs',
  'roadmaps/action-framework-conversion/workspace/bin/check-ledger.mjs',
]);

const here = dirname(fileURLToPath(import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd: here, maxBuffer: 1 << 28 });
const root = git('rev-parse', '--show-toplevel').toString().trim();
const problems = [];
const fail = m => problems.push(m);

const tagged = git('ls-tree', '-r', '--full-tree', '--name-only', TAG).toString().trim().split('\n');
const lines = readFileSync(join(here, 'migration-manifest.tsv'), 'utf8').split('\n').filter(Boolean);
const rows = lines.slice(1).map(l => {
  const [source, destination, cls, status, note = '-'] = l.split('\t');
  return { source, destination, cls, status, note: note === '-' ? '' : note };
});

const bySource = new Map();
for (const r of rows) bySource.set(r.source, (bySource.get(r.source) || 0) + 1);
for (const p of tagged) if (bySource.get(p) !== 1) fail(`tracked path has ${bySource.get(p) || 0} rows: ${p}`);
for (const s of bySource.keys()) if (!tagged.includes(s)) fail(`row for a path not at the tag: ${s}`);

const dests = new Set();
const counts = {};
for (const r of rows) {
  counts[r.cls] = (counts[r.cls] || 0) + 1;
  if (!CLASSES.has(r.cls)) fail(`bad class ${r.cls}: ${r.source}`);
  if (!STATUSES.has(r.status)) fail(`bad status ${r.status}: ${r.source}`);
  if (r.status === 'generated-not-copied') {
    if (r.cls !== 'generated' || r.destination !== '-') fail(`generated row malformed: ${r.source}`);
    continue;
  }
  if (r.cls === 'generated') fail(`generated class with status ${r.status}: ${r.source}`);
  if (dests.has(r.destination)) fail(`shared destination: ${r.destination}`);
  dests.add(r.destination);
  if (!ROOTS.some(x => r.destination.startsWith(x))) fail(`destination outside the three roots: ${r.destination}`);
  const file = join(root, r.destination);
  if (!existsSync(file)) { fail(`missing destination: ${r.destination}`); continue; }
  const same = Buffer.compare(readFileSync(file), git('show', `${TAG}:${r.source}`)) === 0;
  if (r.status === 'identical' && !same) fail(`not byte-equal: ${r.source} -> ${r.destination}`);
  if (r.status === 'modified') {
    if (!r.note) fail(`modified row has no note: ${r.source}`);
    if (!MODIFIED_ALLOWED.has(r.destination)) fail(`modified row is not a D2 file: ${r.destination}`);
    if (same) fail(`modified row is byte-equal to the source: ${r.source}`);
  }
}
console.log(`rows ${rows.length} of ${tagged.length} tracked paths; per class: ${JSON.stringify(counts)}`);
console.log(`per status: ${JSON.stringify(rows.reduce((a, r) => (a[r.status] = (a[r.status] || 0) + 1, a), {}))}`);
if (problems.length) { console.error(`${problems.length} problem(s):`); for (const p of problems) console.error(`  ${p}`); process.exit(1); }
console.log('migration check: 0 problems');
