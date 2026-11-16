#!/usr/bin/env node
// Sitting 0 (design D3): collect held `routing-layer:<topic>` rows from the
// conversion ledgers. Read-only on ledgers. `--check` prints counts only.
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const W = 'roadmaps/action-framework-conversion/workspace';
const conv = join(W, 'conversion');
const check = process.argv.includes('--check');
const base = '2a15af7a'; // the change's base (design D3)
const at = execSync('git rev-parse HEAD').toString().trim();
const cells = (line) => line.slice(1, line.trimEnd().length - 1).split(/(?<!\\)\|/).map((c) => c.trim());

const byLedger = {};
const byTopic = {};
let noteOnly = 0;
const tables = [];
for (const dir of readdirSync(conv).sort()) {
  const file = join(conv, dir, 'ledger.md');
  if (!existsSync(file)) continue;
  const rows = [];
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (!line.startsWith('|')) continue;
    const c = cells(line);
    if (c.length < 5 || !line.includes('routing-layer:')) continue;
    const held = c[3].includes('routing-layer:');
    const topic = ((held ? c[3] : line).match(/routing-layer:([\w.-]+)/) || [])[1] || '?';
    rows.push({ row: c[0], kind: held ? 'held' : 'note-only', topic, source: c[1], statement: c[2], note: c[4] });
    if (held) byTopic[topic] = (byTopic[topic] || 0) + 1; else noteOnly++;
  }
  if (rows.length) { byLedger[dir] = rows.filter((r) => r.kind === 'held').length; tables.push([dir, rows]); }
}
const total = Object.values(byLedger).reduce((a, b) => a + b, 0);
const summary = { base, at, total, byLedger, byTopic, noteOnly };
if (check) { console.log(JSON.stringify(summary, null, 2)); process.exit(0); }

const out = join(conv, 'routing');
mkdirSync(out, { recursive: true });
let md = `# Held routing rows\n\nCollected by \`openspec/changes/design-routing-follow-ups-and-focus/bin/collect-routing-rows.mjs\` at \`${at}\` (base \`${base}\`). Fill Placement and Draft locator (design D5).\n`;
for (const [dir, rows] of tables) {
  md += `\n## ${dir} (${rows.length})\n\n| Ledger | Row | Kind | Topic | Source | Statement | Note | Placement | Draft locator |\n|---|---|---|---|---|---|---|---|---|\n`;
  for (const r of rows) md += `| ${dir} | ${r.row} | ${r.kind} | ${r.topic} | ${r.source} | ${r.statement} | ${r.note} | | |\n`;
}
writeFileSync(join(out, 'held-rows.md'), md);
const list = (o) => Object.entries(o).map(([k, v]) => `- ${k}: ${v}`).join('\n');
writeFileSync(join(out, 'README.md'), `# Routing conversion (A6a)\n\nBase: \`${base}\`. Collected at: \`${at}\`. Command: \`node openspec/changes/design-routing-follow-ups-and-focus/bin/collect-routing-rows.mjs\` from the worktree root.\n\nTotal held rows (Destination \`routing-layer:\`): ${total}. Rows naming \`routing-layer:\` only in Note (kind \`note-only\`, listed for checking): ${noteOnly}. Also check \`conversion/drift/register.md\` by hand. Ledgers stay untouched: placements live in \`held-rows.md\` and \`drafts/routing.mapping.md\`; rows that new drift adds go in a Drift section of \`held-rows.md\` (design D4).\n\n## By ledger\n\n${list(byLedger)}\n\n## By topic\n\n${list(byTopic)}\n\n## Placement vocabulary\n\n- \`governance-today\`: handled by today's Governance until cutover; cite the v1 locator (add "design: A6b" for launch and session rows).\n- \`adapter\`: adapter work; cite the rule in \`drafts/routing.md\`.\n- \`after-cutover\`: name the post-cutover owner.\n- \`superseded\`: cite the owner's 2026-11-15 decision.\n`);
console.log(JSON.stringify(summary, null, 2));
