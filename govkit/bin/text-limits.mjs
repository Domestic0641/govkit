// Prints the size and the limit of each entry of the kit's text, and with `--lower` lowers the list to the sizes.
// Usage: node govkit/bin/text-limits.mjs [--lower] [--check]
// It never raises a limit and never adds a line: an entry over its limit, or with no line, is left for the owner's yes (the plain output
// prints the line of each entry with none, in the list's own form, to copy).
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {measure, readList, writeList, compare, isWithinLimits, hasShrinkWarnings, describe, lower, formatList, LIST_FILE} from './lib/text-size.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
try {
  const sizes = measure(root), limits = readList(root);
  let r = compare(sizes, limits);
  if (process.argv.includes('--lower')) {
    const l = lower(sizes, limits);
    if (!limits) { console.error(`no ${LIST_FILE}: nothing to lower`); process.exit(1); }
    writeList(root, l.list);
    r = {over: l.left.over, under: [], missing: l.left.missing, stale: []};
    console.log(`${LIST_FILE}: ${l.lowered.length} limit(s) lowered, ${l.removed.length} line(s) removed.`);
    for (const x of l.lowered) console.log(`  lowered ${x.name}: ${x.limit} -> ${x.size}`);
    for (const x of l.removed) console.log(`  removed ${x.name}`);
    for (const x of l.left.over) console.log(`  left for the owner's yes (over its limit): ${x.name}: ${x.size} bytes, limit ${x.limit}`);
    for (const x of l.left.missing) console.log(`  left for the owner's yes (no line): ${x.name}: ${x.size} bytes`);
  } else {
    for (const [name, size] of sizes) console.log(`${name}: ${size} bytes${limits?.has(name) ? `, limit ${limits.get(name)}` : ', no limit'}`);
    for (const x of r.stale) console.log(`${x.name}: no such entry, limit ${x.limit}`);
    if (r.missing.length) console.log(`\nEntries with no line, in the list's own form:\n${formatList(new Map(r.missing.map(x => [x.name, x.size])))}`.trimEnd());
  }
  if (process.argv.includes('--check')) {
    if (!isWithinLimits(r)) process.exitCode = 1;
    else if (hasShrinkWarnings(r)) console.log(`\nWarning (not blocking):\n${describe(r)}`);
  }
} catch (e) { console.error(e.message); process.exit(1); }
