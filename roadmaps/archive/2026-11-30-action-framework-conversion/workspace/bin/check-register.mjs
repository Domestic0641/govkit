// Checks the K1 drift-register section against the commits it must cover (design D1, D2, D8).
// Usage: node bin/check-register.mjs [--pending]
//   Lists the range 03d40b79..26f6c0f43 with D1's command, finds the section
//   "Drift register: 03d40b79 → 26f6c0f43" in conversion/drift/register.md,
//   and fails, naming each commit, when the section lacks a row for it, has
//   more than one row or disposition for it, or has no ledger rows and no
//   `no ledger source` for it. With --pending a `pending 2.x` ledger-row
//   cell is accepted (group 1 of the change, before the ledgers move).
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pending = process.argv.includes('--pending');
const FROM = '03d40b79', TO = '26f6c0f43';
const HEADING = `# Drift register: ${FROM} → ${TO}`;
const DISPOSITIONS = ['carried, adapted by owner decision', 'already covered', 'carried by reuse', 'not carried', 'carried'];

const repo = execFileSync('git', ['rev-parse', '--show-toplevel'], {cwd: root, encoding: 'utf8'}).trim();
const range = execFileSync('git', ['log', '--no-merges', '--format=%h', `${FROM}..${TO}`, '--',
  '.agents/skills', '.openspec-kit', 'openspec/specs', 'AGENTS.md', 'osgk', 'osgk.cmd'], {cwd: repo, encoding: 'utf8'})
  .split('\n').filter(Boolean);

const text = readFileSync(join(root, 'conversion/drift/register.md'), 'utf8');
const start = text.split('\n').findIndex(l => l.startsWith(HEADING));
const problems = [];
let rows = [];
if (start < 0) {
  for (const c of range) problems.push(`${c}: the register has no section "${HEADING.slice(2)}"`);
} else {
  const lines = text.split('\n').slice(start + 1);
  const end = lines.findIndex(l => /^# /.test(l));
  rows = (end < 0 ? lines : lines.slice(0, end))
    .filter(l => /^\|/.test(l)).map(l => l.split('|').slice(1, -1).map(c => c.trim()))
    .filter(cells => cells.length >= 5 && /`[0-9a-f]{7,}`/.test(cells[0]));
  for (const c of range) {
    const mine = rows.filter(cells => (cells[0].match(/`([0-9a-f]{7,})`/g) ?? []).some(h => { const x = h.replace(/`/g, ''); return x.startsWith(c) || c.startsWith(x); }));
    if (!mine.length) { problems.push(`${c}: no row in the register section`); continue; }
    if (mine.length > 1) problems.push(`${c}: ${mine.length} rows in the register section (one expected)`);
    const [, , disposition, , ledger] = mine[0];
    // Remove longer dispositions before counting, so "carried" inside "carried by reuse" is not a second one.
    let rest = disposition.replace(/`/g, ''), found = [];
    for (const d of DISPOSITIONS) { const re = new RegExp(`(^|[^a-z])${d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z])`, 'i'); if (re.test(rest)) { found.push(d); rest = rest.replace(re, ' '); } }
    if (found.length === 0) problems.push(`${c}: no disposition (found "${disposition}")`);
    else if (found.length > 1) problems.push(`${c}: more than one disposition (${found.join('; ')})`);
    else if (rest.replace(/[\s.,;:()]/g, '')) problems.push(`${c}: the disposition cell holds more than the disposition ("${disposition}")`);
    const hasRows = /\b(R\d+[a-z]?)\b/.test(ledger) || /no ledger source/.test(ledger) || (pending && /pending 2\.x/.test(ledger));
    if (!hasRows) problems.push(`${c}: no ledger rows and no "no ledger source" (found "${ledger}")`);
  }
  const known = new Set(range);
  for (const cells of rows) {
    const hs = (cells[0].match(/`([0-9a-f]{7,})`/g) ?? []).map(h => h.replace(/`/g, ''));
    if (hs.length && !hs.some(h => [...known].some(c => h.startsWith(c) || c.startsWith(h)))) problems.push(`${hs[0]}: a row for a commit that is not in the range`);
  }
}
console.log(`register: ${range.length} commits in the range, ${rows.length} rows${pending ? ' (--pending)' : ''}`);
for (const p of problems) console.log(`  ${p}`);
console.log(`${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
