// Checks the reference copy that apply.mjs wrote against the kit folder at the base commit.
// Usage: node check-reference.mjs <openspec-kit2 dir after apply.mjs> <the same folder at the base commit>
// For every preamble topic and every rule of the base framework.md, the reference file must hold a section with the same
// title and the same text in every field. Reports each difference. Exit 0 with "0 problems", 1 otherwise.
import {readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const [kit, base] = process.argv.slice(2).map(p => resolve(p));
if (!kit || !base) { console.error('usage: node check-reference.mjs <openspec-kit2 dir> <base openspec-kit2 dir>'); process.exit(2); }
const {load} = await import(pathToFileURL(join(base, 'bin/lib/framework.mjs')).href), d = load(base);
const ref = readFileSync(join(kit, 'reference/rules-before-m1.md'), 'utf8'), problems = [];
// The reference file's sections: "## id · Title", then "**Field:**" blocks. Field text may itself hold "## " lines inside a code
// fence (routing.close-with-a-trace does), so a section starts only at a heading that names a base item, in the base order.
const all = [...d.topics, ...d.rules]; let pos = 0;
all.forEach((x, i) => { const head = `## ${x.id} · ${x.title}\n`, at = ref.indexOf('\n' + head, pos);
  if (at < 0) { problems.push(`${x.id}: no section, or out of order`); return; }
  const next = all[i + 1], end = next ? ref.indexOf(`\n## ${next.id} · ${next.title}\n`, at + 1) : ref.length, body = ref.slice(at + 1 + head.length, end < 0 ? ref.length : end);
  for (const [k, v] of Object.entries(x.fields)) { const t = String(v ?? '').trim(); if (!t) continue;
    if (!body.includes(`**${k}:**\n${t}\n`)) problems.push(`${x.id}: field ${k} is not in the reference copy as it is at the base`); }
  pos = at + 1; });
for (const p of problems) console.log('problem: ' + p);
console.log(`${all.length} items compared; ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
