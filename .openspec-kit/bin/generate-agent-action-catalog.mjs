#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';

export function render(catalog) {
  const sections = catalog.facts.map((fact) => `### \`${fact.id}\`\n\n- Value contract: ${fact.valueContract}\n- Supplier: \`${fact.supplier}\`\n- Source: ${fact.source}\n- Freshness: \`${fact.freshness}\`\n- Failure: \`${fact.failure}\`\n- Limitation: ${fact.limitation}`).join('\n\n');
  return `<!-- Generated from .openspec-kit/config/agent-actions/facts.json; do not edit. -->\n# Agent-action fact catalog\n\nThis is an observation catalog, not an authority or readiness source. Consumers select only the facts they admit.\n\n## Consumer selections\n\n${Object.entries(catalog.consumers).map(([id, facts]) => `- \`${id}\`: ${facts.map((fact) => `\`${fact}\``).join(', ')}`).join('\n')}\n\n## Facts\n\n${sections}\n`;
}
const root = process.cwd(); const source = resolve(root, '.openspec-kit/config/agent-actions/facts.json'); const target = resolve(root, '.openspec-kit/docs/generated/agent-action-facts.md');
const expected = render(JSON.parse(await readFile(source, 'utf8')));
if (process.argv.includes('--check')) { const actual = await readFile(target, 'utf8').catch(() => ''); if (actual !== expected) { process.stderr.write('agent-action fact catalog drift\n'); process.exitCode = 1; } }
else await writeFile(target, expected);
