import { validateFrame, validateJudgment, validateResult } from './contracts.mjs';
import { parseReadableYaml } from './yaml.mjs';
import { renderConfirmationHeader, renderControlReturnFooter, renderUnresolvedHeader } from './render.mjs';
import { lstat, readFile, realpath } from 'node:fs/promises';
import { extname, relative, resolve } from 'node:path';

export function finiteRegistry(entries, label) {
  const values = [...entries];
  const registry = entries instanceof Map || values.every((entry) => Array.isArray(entry)) ? new Map(values) : new Map(values.map((entry) => [entry.id, entry]));
  if ([...registry.keys()].some((id) => typeof id !== 'string' || !id)) throw new Error(`${label}-identity-invalid`);
  return registry;
}

export const frameActionContract = Object.freeze({
  id: 'governance.confirm-frame',
  inputSchema: 'osgk-governed-frame-record/v1',
  resultSchema: 'osgk-frame-confirmation-result/v1',
  failureRoute: 'governance-requalification',
  permittedEffects: ['session-read', 'session-compare-and-swap'],
  safetyFallback: '.openspec-kit/GOVERNANCE.md',
  requiredRules: ['governance.frame-definition', 'governance.frame-and-route', 'governance.owner-overrides', 'governance.clear-communication'],
  requireBaseSelection: true,
  automaticConditions: ['accepted-observation-baseline-unavailable','observation-definition-baseline-unverifiable','accepted-record-unusable','session-binding-mismatch','qualification-identity-mismatch','mechanical-target-identity-conflict'],
  schemaPaths: [
    '.openspec-kit/config/agent-actions/schemas/record.schema.json',
    '.openspec-kit/config/agent-actions/schemas/confirmation-result.schema.json',
    '.openspec-kit/config/agent-actions/schemas/judgment.schema.json',
  ],
  definitionKeys: ['schema','id','purpose','safetyFallback','inputSchema','resultSchema','consumer','facts','rules','permittedEffects','failureRoute','stage1Procedure','stage2Procedure','automaticConditions','stage1Facts','frameSections','decisionModes'],
  listDefinitionKeys: ['facts','rules','permittedEffects','automaticConditions','stage1Facts','frameSections','decisionModes'],
  buildSubmission: (action, schemas) => ({ interface: 'Submit one section judgment, or an OPERATE outcome without sections, using the issued request reference', classification: ['build-change'], sections: action.frameSections, decisions: action.decisionModes, schemas }),
  validateRules: (rules) => {
    const required = new Map([
      ['governance.frame-definition', ['# Governed frame','## Target','## Current action','## Authority','## Qualified absence, evidence, and projections','## Assignment and review']],
      ['governance.frame-and-route', ['# Governed routing','## Five-step algorithm','## Examples and boundaries']],
      ['governance.owner-overrides', ['## Apply exact owner overrides']],
      ['governance.clear-communication', ['## Clear communication']],
    ]);
    for (const [id, units] of required) {
      const rule = rules.find((candidate) => candidate.id === id);
      if (!rule || units.some((unit) => rule.text.split(unit).length !== 2)) throw new Error(`canonical-rule-inventory-invalid:${id}`);
    }
  },
  contextSchema: 'osgk-agent-context/v1',
  completionMarker: 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE',
  validateInput: validateJudgment,
  validateResult,
  render: Object.freeze({
    confirmation: renderConfirmationHeader,
    controlReturn: renderControlReturnFooter,
    unresolved: renderUnresolvedHeader,
  }),
  governedRecord: {
    schema: 'osgk-governed-frame-snapshot/v1',
    path: '.osgk/governed-frame.yaml',
    errorCode: 'unsafe-snapshot-path',
    validate(content) {
      const snapshot = parseReadableYaml(Buffer.isBuffer(content) ? content.toString('utf8') : content);
      if (!snapshot || snapshot.schema !== 'osgk-governed-frame-snapshot/v1') throw new Error('snapshot-invalid');
      validateFrame(snapshot.frame);
      if ('sessionStatus' in snapshot || 'containingCommit' in snapshot) throw new Error('transient-or-unknown-snapshot-field');
      return snapshot;
    },
  },
});

export const actionRegistry = finiteRegistry([frameActionContract], 'action');

async function safetyResult(id, contract, root) {
  const unavailable = (diagnostic) => ({ status: 'safety-fallback-unavailable', action: id, diagnostic, instruction: 'Consult the qualified root or last-reliable Markdown source directly, or stop.' });
  if (!contract.safetyFallback || extname(contract.safetyFallback).toLowerCase() !== '.md') return unavailable('no-qualified-markdown-fallback-declared');
  try {
    const repository = await realpath(root); const candidate = resolve(repository, contract.safetyFallback); const actual = await realpath(candidate); const rel = relative(repository, actual);
    if (rel === '..' || rel.startsWith('../')) return unavailable('fallback-outside-repository');
    const info = await lstat(candidate); if (!info.isFile() || info.isSymbolicLink()) return unavailable('fallback-not-ordinary-file');
    await readFile(candidate, 'utf8');
    return { status: 'safety-fallback', action: id, fallback: contract.safetyFallback, instruction: `Read ${contract.safetyFallback} directly. This mechanical result grants no authority and uses no candidate frame, result, or renderer.` };
  } catch (error) { return unavailable(error.code ?? error.message); }
}

export async function dispatchAction(argv, registry, handlers, root = process.cwd()) {
  const [id, ...args] = argv;
  const contract = registry.get(id);
  if (!contract) throw Object.assign(new Error('unknown-agent-action'), { code: 'unknown-agent-action' });
  if (args.includes('--safety')) return safetyResult(id, contract, root);
  const handler = handlers.get(id);
  if (!handler) throw Object.assign(new Error('agent-action-handler-missing'), { code: 'agent-action-handler-missing' });
  return handler(args);
}

export async function readStructuredInput({ args, name, stdin = process.stdin, readFile, onConsumed = null }) {
  const index = args.indexOf(name);
  let raw; let source;
  if (index >= 0 && args[index + 1]) { source = args[index + 1]; raw = await readFile(source, 'utf8'); }
  else { source = 'stdin'; raw = ''; for await (const chunk of stdin) raw += chunk; }
  if (!raw.trim()) throw Object.assign(new Error(`missing-${name.slice(2)}`), { code: `missing-${name.slice(2)}` });
  if (onConsumed) await onConsumed({ source, raw });
  return { source, raw, value: JSON.parse(raw) };
}

export function writeCliSuccess(value, stream = process.stdout) { stream.write(`${JSON.stringify(value, null, 2)}\n`); }
export function writeCliFailure(error, stream = process.stderr) { stream.write(`${JSON.stringify({ status: 'failed', code: error.code ?? error.message })}\n`); }
export function renderAgentCliResult(value) {
  if (value.renderedAgent) return value.renderedAgent;
  if (value.schema === 'osgk-frame-confirmation-submission/v1' && value.rendered) return `${value.rendered}\n\nAccepted revision: ${value.acceptedRevision}. ${value.recovery ?? value.permittedContinuation}\n`;
  if (value.historical && value.schema === 'osgk-frame-inheritance-result/v1') return `Historical retry — ${value.presentReliance}\n\n${value.rendered}\n\nAccepted revision: ${value.acceptedRevision}. Exact retry returned the existing accepted revision.\n`;
  if (value.historical && value.renderedHistorical) return `Historical recovery — fresh qualification required.\n\n${value.renderedHistorical}\n\nAccepted revision: ${value.acceptedRevision}. ${value.recovery ?? ''}\n`;
  if (value.stage === 2 && value.delivery) return `# Governed-frame Stage 2 required\n\nReason: ${value.reason}\n\nRead the complete Markdown instructions at:\n\n\`${value.delivery.path}\`\n\n- Request: \`${value.delivery.request}\`\n- Diagnostics: \`${value.delivery.diagnosticPath}\`\n- Bytes: ${value.delivery.bytes}\n- SHA-256: \`${value.delivery.sha256}\`\n- Accepted revision: ${value.session.revision}\n\nAfter reading the file, submit the section judgment with \`osgk governance.confirm-frame submit\`.\n`;
  if (value.schema === 'osgk-frame-inheritance-result/v1') return `${value.rendered}\n\nAccepted revision: ${value.acceptedRevision}. ${value.recovery ?? 'Exact retry returned the existing accepted revision.'}\n`;
  return `${JSON.stringify(value, null, 2)}\n`;
}
export function writeAgentCliSuccess(value, stream = process.stdout) { stream.write(renderAgentCliResult(value)); }
