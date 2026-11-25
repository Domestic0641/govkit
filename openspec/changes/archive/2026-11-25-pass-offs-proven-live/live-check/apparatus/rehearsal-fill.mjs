#!/usr/bin/env node
// The rehearsal's stand-in for an agent's edit (task 9.1): fills sections of the last entry of a record file.
//   node rehearsal-fill.mjs <file> <json: {"<section heading>": "<text>", ...}>   an empty section gets the text; a section
//                                                                                that is not there is added at the end
//   node rehearsal-fill.mjs --header <file> <json: {"<key>": "<value>"}>         sets header lines of the last entry
import {readFileSync, writeFileSync} from 'node:fs';
//   node rehearsal-fill.mjs --entry <n> <file> <json>                             the same, in the entry whose header says entry: <n>
const a0 = process.argv.slice(2), en = a0[0] === '--entry' ? a0[1] : null, a = en ? a0.slice(2) : a0;
const header = a[0] === '--header', [file, spec] = header ? a.slice(1) : a, want = JSON.parse(spec);
let t = readFileSync(file, 'utf8');
// the cut: the last entry, or with --entry the entry <n> (from its separator to the next one)
const at = en ? t.search(new RegExp(`\\n---\\n(?:(?!\\n---\\n)[\\s\\S])*?^entry: ${en}$`, 'm')) : -1;
const cut = en && at >= 0 ? at : Math.max(t.lastIndexOf('\n---\n'), 0), end = en && at >= 0 ? (t.indexOf('\n---\n', cut + 5) < 0 ? t.length : t.indexOf('\n---\n', cut + 5)) : t.length;
const head = t.slice(0, cut), last = t.slice(cut, end), tail = t.slice(end);
let e = last;
if (header) for (const [k, v] of Object.entries(want)) e = new RegExp(`^${k}: .*$`, 'm').test(e) ? e.replace(new RegExp(`^${k}: .*$`, 'm'), `${k}: ${v}`) : e.replace(/^(summary: .*)$/m, `$1\n${k}: ${v}`);
else for (const [s, v] of Object.entries(want)) {
  const re = new RegExp(`^## ${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n(?=\\n## |\\n*$)`, 'm');
  e = re.test(e) ? e.replace(re, `## ${s}\n${v}\n`) : `${e.trimEnd()}\n\n## ${s}\n${v}\n`;
}
writeFileSync(file, head + e + tail);
