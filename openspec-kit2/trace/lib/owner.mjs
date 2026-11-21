// What a session no longer receives as it did, for the owner to read (Markdown): every removed sentence with its text, reason and trace;
// every rule that is fetched, with the line that names it; every fetched fact; and every mark, by roadmap item. Reads only.
import {run} from './check.mjs';

const cell = t => String(t).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
export const printOwner = (opts = {}, log = console.log) => { const r = run(opts);
  log(`## Counts by placement\n\n| Placement | Sentences |\n|---|---|`);
  for (const [k, v] of Object.entries(r.counts).sort()) log(`| \`${k}\` | ${v} |`);
  log(`\n## Removed sentences (${r.removed.reduce((n, x) => n + x.text.length, 0)})\n\n| Where | The original | Why, and what holds it now | Trace |\n|---|---|---|---|`);
  for (const x of r.removed) log(`| \`${x.id}\` ${x.units} (${x.place.replace('removed · ', '')}) | ${cell(x.text.join(' '))} | ${cell(x.why)} | ${cell(x.trace)} |`);
  log(`\n## Rules the agent fetches (${r.fetchedRules.length})\n\n| Rule | Named by | The line that names it |\n|---|---|---|`);
  for (const x of r.fetchedRules) log(`| \`${x.id}\` · ${cell(x.title)} | ${x.namedBy.map(y => '`' + y + '`').join(', ') || 'nothing'} | ${cell(x.line)} |`);
  log(`\n## Facts the agent fetches (${r.fetchedFacts.length})\n\n| Fact | Observed by | Cited by |\n|---|---|---|`);
  for (const x of r.fetchedFacts) log(`| \`${x.id}\` | ${cell(x.by)} | ${x.citedBy.map(y => '`' + y + '`').join(', ') || 'no step'} |`);
  const items = [...new Set(r.marks.map(m => m.item))].sort();
  log(`\n## Marked mechanics (${r.marks.length})`);
  for (const it of items) { log(`\n### ${it}\n\n| Where | Command | What the command would do |\n|---|---|---|`);
    for (const m of r.marks.filter(m => m.item === it)) log(`| \`${m.id}\` ${m.units} | \`${m.command}\` | ${cell(m.text.replace(/^Mark:[^:]*:\s*/, ''))} |`); }
  if (r.problems.length) log(`\nThe table check reports ${r.problems.length} problems; run \`trace.mjs check\`.`);
  return r.problems.length ? 1 : 0; };
