#!/usr/bin/env node
// Prints every tracked file under tests/ and scripts/ that swap/test-sort.md does not list exactly once, and every listed file
// that is not tracked. Exit 0 when nothing is printed. Run from the repository root.
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
const here = new URL('.', import.meta.url).pathname;
const tracked = execFileSync('git', ['ls-files', 'tests', 'scripts'], {encoding: 'utf8'}).trim().split('\n');
const listed = [...readFileSync(here + 'test-sort.md', 'utf8').matchAll(/^\| `([^`]+)` \| (removed|kept)/gm)].map(m => m[1]);
const count = new Map(); for (const f of listed) count.set(f, (count.get(f) ?? 0) + 1);
const problems = [];
for (const f of tracked) if ((count.get(f) ?? 0) !== 1) problems.push(`${f}: listed ${count.get(f) ?? 0} times`);
for (const f of count.keys()) if (!tracked.includes(f)) problems.push(`${f}: listed but not tracked`);
const removed = readFileSync(here + 'removed-paths.txt', 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
for (const f of removed) { if (!/^(tests|scripts)\//.test(f)) { if (!tracked.includes(f) && !execFileSync('git', ['ls-files', f], {encoding: 'utf8'}).trim()) problems.push(`${f}: in removed-paths.txt but not tracked`); continue; }
  if (!listed.includes(f)) problems.push(`${f}: in removed-paths.txt but not sorted`); }
for (const p of problems) console.log(p);
console.log(problems.length ? `${problems.length} problem(s)` : `ok: ${tracked.length} files covered exactly once`);
process.exit(problems.length ? 1 : 0);
