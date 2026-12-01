// Writes .openspec-kit/bin/check-limits.json: each unit of check-all (a group, or a whole checker) gets its latest measured
// seconds from ~/.cache/osgk-check-all/timings.json rounded up to the next 5 s, and the full run gets the given seconds.
// Usage: node make-check-limits.mjs <repo root> <full-run seconds> > check-limits.json
import {readFileSync, readdirSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {homedir} from 'node:os';
const root = resolve(process.argv[2]), run = Number(process.argv[3]), bin = join(root, '.openspec-kit/bin');
const timings = JSON.parse(readFileSync(join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'osgk-check-all/timings.json'), 'utf8'));
const NO_SPLIT = new Set(['interface', 'execute']), NO_GROUPS = new Set(['framework', 'server', 'trace']);
const keys = [];
for (const f of readdirSync(bin).filter(f => /^check-.+\.mjs$/.test(f) && f !== 'check-all.mjs').sort()) {
  const name = f.slice(6, -4);
  if (NO_SPLIT.has(name) || NO_GROUPS.has(name)) { keys.push(name); continue; }
  const found = new Set();
  for (const m of readFileSync(join(bin, f), 'utf8').matchAll(/^[ \t]*(?:await[ \t]+)?(?:group|section)\((\d+)\b/gm)) found.add(Number(m[1]));
  if (!found.size) keys.push(name); else for (const g of [...found].sort((a, b) => a - b)) keys.push(`${name}:${g}`);
}
keys.push('trace');
const groups = {}, missing = [];
for (const k of keys) { if (timings[k] === undefined) { missing.push(k); continue; } groups[k] = Math.max(5, Math.ceil(timings[k] / 5) * 5); }
if (missing.length) { console.error(`no measured time for: ${missing.join(', ')}`); process.exit(1); }
console.log(JSON.stringify({run, groups}, null, 1));
