#!/usr/bin/env node
// Loads the kit's files as one framework document and runs the schema checks on it. Prints each message; exits 1 if there is any.
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load, check} from './lib/framework.mjs';
import {templateOf} from './lib/render.mjs';
import {sectionsOf, isInstruction} from './lib/records.mjs';
const root = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..');
const doc = load(root), out = check(doc);
// Every template section carries its instruction: `> ` lines under the heading in the ledger kinds, the `<...>` guidance in the item, plan, purpose and follow-up files, whose placeholders the check refuses while they remain.
for (const r of doc.information) for (const e of r.entries ?? []) {
  let t; try { t = templateOf(root, r.id, e.name); } catch { continue; }
  for (const s of sectionsOf(t.split('\n## Record\n')[0].replace(/^[\s\S]*?(?=^## )/m, ''))) if (!s.lines.some(l => isInstruction(l) || /^\s*(?:- |\*\*[^*]+\*\* )?[^\n]*<[^>\n]+/.test(l))) out.push(`${r.id} › ${e.name}: the section "${s.heading}" has no instruction (a "> " line, or <guidance> in the file kinds)`);
}
for (const m of out) console.log(m);
console.log(`${doc.actions.length} actions, ${doc.rules.length} rules, ${doc.information.length} records, ${doc.topics.length} topics, ${doc.profiles.length} profiles: ${out.length ? out.length + ' problems' : 'no problems'}`);
process.exit(out.length ? 1 : 0);
