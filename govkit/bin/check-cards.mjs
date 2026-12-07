#!/usr/bin/env node
// Loads the kit's files as one framework document and runs the schema checks on it. Prints each message; exits 1 if there is any.
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load, check} from './lib/framework.mjs';
import {templateOf} from './lib/render.mjs';
import {sectionsOf, isInstruction, questionHeading, templateConditionProblems} from './lib/records.mjs';
const root = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..');
const doc = load(root), out = check(doc);
// Every template section carries its instruction: `> ` lines under the heading, in every kind.
for (const r of doc.information) for (const e of r.entries ?? []) {
  let t; try { t = templateOf(root, r.id, e.name); } catch { continue; }
  for (const s of sectionsOf(t.split('\n## Record\n')[0].replace(/^[\s\S]*?(?=^## )/m, ''))) if (!s.lines.some(isInstruction)) out.push(`${r.id} › ${e.name}: the section "${s.heading}" has no instruction (a "> " line)`);
}
// A template section's `When:` condition is one of the list a card step uses.
out.push(...templateConditionProblems(root));
// A review card's question (its Ask line) has its section in the record the step produces.
for (const a of doc.actions) for (const s of a.steps) {
  if (!s.ask) continue;
  for (const p of s.produces ?? []) {
    const [id, entry] = [p.id ?? p.record, p.entry]; if (!id || !entry) continue;
    let t; try { t = templateOf(root, id, entry); } catch { continue; }
    if (!t.split('\n').includes(questionHeading(s.ask))) out.push(`${a.id} › ${s.label}: the template ${id} › ${entry} has no section "${questionHeading(s.ask)}"`);
  }
}
for (const m of out) console.log(m);
console.log(`${doc.actions.length} actions, ${doc.rules.length} rules, ${doc.information.length} records, ${doc.topics.length} topics, ${doc.profiles.length} profiles: ${out.length ? out.length + ' problems' : 'no problems'}`);
process.exit(out.length ? 1 : 0);
