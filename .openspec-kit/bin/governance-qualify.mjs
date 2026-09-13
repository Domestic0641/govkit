#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { observeProduction } from '../lib/governance-qualification/suppliers.mjs';

export async function qualifyPlanReview(change, root = process.cwd()) {
  const catalog = JSON.parse(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.json'), 'utf8'));
  const definitions = new Map(catalog.facts.map((definition) => [definition.id, definition]));
  const observed = observeProduction(change, root);
  const values = {
    'openspec.runtime': observed.preflight.value ? { executable: observed.preflight.value.executable, version: observed.preflight.value.version } : null,
    'openspec.health': observed.preflight.value?.doctor ?? null,
    'openspec.schema': { preflight: observed.preflight.value?.schema?.name, status: observed.status.value?.schemaName, apply: observed.apply.value?.schemaName },
    'change.identity': { requested: change, status: observed.status.value?.changeName, apply: observed.apply.value?.changeName },
    'plan.artifacts': observed.status.value?.artifacts,
    'plan.progress': observed.apply.value?.progress,
  };
  const results = catalog.consumers['plan-review.preflight'].map((id) => {
    const definition = definitions.get(id); const value = values[id];
    if (!definition) throw new Error('unknown-plan-review-fact');
    let classification = value == null ? (definition.failure === 'blocker' ? 'blocker' : 'unknown') : 'fact';
    if (value && ['openspec.schema','change.identity'].includes(id) && new Set(Object.values(value)).size !== 1) classification = 'conflict';
    return { definition: id, classification, value: value ?? null, source: definition.source, freshness: definition.freshness, limitation: definition.limitation };
  });
  return { schema: 'osgk-fact-consumer-result/v1', consumer: 'plan-review.preflight', observedAt: new Date().toISOString(), results, summary: { attentionRequired: results.some(({ classification }) => classification !== 'fact'), semanticAuthority: false } };
}

function parse(values) { const out = {}; const allowed = new Set(['change','action','operation','frame-ref','root']); for (let index = 0; index < values.length; index += 1) { const token = values[index]; const key = token.slice(2); if (!token.startsWith('--') || index + 1 >= values.length || !allowed.has(key) || key in out) throw new Error(`Unsupported or duplicate input: ${token}`); out[key] = values[++index]; } return out; }
if (process.argv[1]?.endsWith('governance-qualify.mjs')) {
  const args = parse(process.argv.slice(2));
  if (!args.change || args.action !== 'plan-review' || args.operation !== 'preflight') { process.stderr.write('{"status":"failed","code":"unsupported-consumer"}\n'); process.exitCode = 1; }
  else qualifyPlanReview(args.change, resolve(args.root ?? process.cwd())).then((report) => { process.stdout.write(`${JSON.stringify(report, null, 2)}\n`); if (report.summary.attentionRequired) process.exitCode = 1; }).catch((error) => { process.stderr.write(`${JSON.stringify({ status: 'failed', code: error.code ?? error.message })}\n`); process.exitCode = 1; });
}
