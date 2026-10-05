#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { parseReadableYaml } from '../lib/agent-action-runtime/yaml.mjs';
import { factExecutionTrace } from '../lib/agent-action-runtime/facts.mjs';

export function render(catalog) {
  const ownerRows = catalog.facts.map((fact) => `| \`${fact.id}\` | ${fact.label} | \`${fact.presenter}\` | ${fact.valueContract} | ${fact.source} | ${fact.freshness}; ${fact.applicability} | ${fact.failure} | ${fact.limitation} |`).join('\n');
  const sections = catalog.facts.map((fact) => { const trace = factExecutionTrace(fact); return `### \`${fact.id}\`\n\n- Label: ${fact.label}\n- Presenter: \`${fact.presenter}\`\n- Value contract: ${fact.valueContract}\n- Supplier: \`${fact.supplier}\`\n- Implementation: \`${trace.implementation}\`\n- Collector: \`${trace.collector}\`\n- Selector: \`${trace.selector}\`\n- Projector: \`${trace.projector}\`\n- Validator: \`${trace.validator}\`\n- Provenance: \`${trace.provenance}\`\n- Source: ${fact.source}\n- Freshness: \`${trace.freshness}\`\n- Failure: \`${trace.failure}\`\n- Applicability: \`${trace.applicability}\`\n- Limitation: ${fact.limitation}`; }).join('\n\n');
  return `<!-- Generated from .openspec-kit/config/agent-actions/facts.yaml; do not edit. -->\n# Agent-action fact catalog\n\nThis catalog supplies observations, not authority or readiness. The action definition selects facts by operation. Confirmation selects instructions using optional native session context. Fresh acquisition and preparation add the target catalog; continuation uses only its declared facts. Lifecycle diagnostics remain with their workflow owners.\n\n## Owner view\n\nUse this table to understand what the agent can observe. A fact can inform qualification, but its value cannot decide authority or readiness.\n\n| Fact | Label | Presenter | What it tells the agent | How obtained | When refreshed and included | If unavailable | What it cannot decide |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${ownerRows}\n\n## Available base facts\n\nThe catalog makes these facts available. Each procedure declares its selection; availability does not require every supplier to run:\n\n${catalog.baseSelection.map((fact) => `- \`${fact}\``).join('\n')}\n\n## Maintainer details\n\nThe fields below connect each owner-visible fact to its implementation and validation contract.\n\n${sections}\n`;
}
const root = process.cwd(); const source = resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'); const target = resolve(root, '.openspec-kit/docs/generated/agent-action-facts.md');
const expected = render(parseReadableYaml(await readFile(source, 'utf8')));
if (process.argv.includes('--check')) { const actual = await readFile(target, 'utf8').catch(() => ''); if (actual !== expected) { process.stderr.write('agent-action fact catalog drift\n'); process.exitCode = 1; } }
else await writeFile(target, expected);
