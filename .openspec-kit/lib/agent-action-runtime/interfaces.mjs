import { validateFrame, validateJudgment, validateResult } from './contracts.mjs';
import { parseReadableYaml } from './yaml.mjs';
import { formatFrame, renderConfirmationHeader, renderControlReturnFooter, renderUnresolvedHeader } from './render.mjs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export function finiteRegistry(entries, label) {
  const values = [...entries];
  const registry = entries instanceof Map || values.every((entry) => Array.isArray(entry)) ? new Map(values) : new Map(values.map((entry) => [entry.id, entry]));
  if ([...registry.keys()].some((id) => typeof id !== 'string' || !id)) throw new Error(`${label}-identity-invalid`);
  return registry;
}

export const frameActionContract = Object.freeze({
  id: 'governance.confirm-frame',
  inputSchema: 'osgk-governed-frame-record/v6',
  resultSchema: 'osgk-frame-confirmation-result/v6',
  failureRoute: 'governance-requalification',
  permittedEffects: ['session-read', 'session-compare-and-swap', 'qualification-packet-write', 'checkpoint-projection-write'],
  requireBaseSelection: true,
  schemaPaths: [
    '.openspec-kit/config/agent-actions/schemas/record.schema.json',
    '.openspec-kit/config/agent-actions/schemas/authority-amendment.schema.json',
    '.openspec-kit/config/agent-actions/schemas/confirmation-result.schema.json',
    '.openspec-kit/config/agent-actions/schemas/judgment.schema.json',
  ],
  definitionKeys: ['schema','id','purpose','inputSchema','resultSchema','consumer','facts','permittedEffects','failureRoute','stage2Procedure','retrieveProcedure','mechanicalFacts','operations','obsoleteOptions','failureFixes'],
  listDefinitionKeys: ['facts','permittedEffects','mechanicalFacts'],
  buildSubmission: (action, schemas) => ({ interface: 'Submit semantic target and authorized entry, an operation, or an unresolved result for the current private packet', schemas }),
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
    schema: 'osgk-governed-frame-snapshot/v3',
    path: '.osgk/governed-frame.yaml',
    errorCode: 'unsafe-snapshot-path',
    validate(content) {
      const snapshot = parseReadableYaml(Buffer.isBuffer(content) ? content.toString('utf8') : content);
      if (!snapshot || snapshot.schema !== 'osgk-governed-frame-snapshot/v3') throw new Error('snapshot-invalid');
      validateFrame(snapshot.frame);
      if ('sessionStatus' in snapshot || 'containingCommit' in snapshot) throw new Error('transient-or-unknown-snapshot-field');
      return snapshot;
    },
  },
});

export const actionRegistry = finiteRegistry([frameActionContract], 'action');

export async function dispatchAction(argv, registry, handlers, root = process.cwd()) {
  const [id, ...suppliedArgs] = argv;
  const args = suppliedArgs.length === 0 || suppliedArgs[0] === '--json' ? ['retrieve', ...suppliedArgs] : suppliedArgs;
  const contract = registry.get(id);
  if (!contract) throw Object.assign(new Error('unknown-agent-action'), { code: 'unknown-agent-action' });
  {
    const definition = parseReadableYaml(await readFile(resolve(root, `.openspec-kit/config/agent-actions/${id}.yaml`), 'utf8'));
    const operation = args[0] ?? 'retrieve';
    if (operation === 'decide') throw Object.assign(new Error('obsolete-confirm-frame-operation'), { code: 'obsolete-confirm-frame-operation' });
    if (operation === '--help' || operation === 'help') return { renderedAgent: `Usage: ./osgk ${id} [operation] [options]\n\nOperations: ${Object.keys(definition.operations).join(', ')}\nRun ./osgk ${id} <operation> --help for its options.\n` };
    if (args.includes('--help')) {
      const details = definition.operations[operation];
      if (!details) throw Object.assign(new Error('unsupported-agent-action-operation'), { code: 'unsupported-agent-action-operation' });
      const effect = operation === 'snapshot' ? '\nEffect: Writes .osgk/governed-frame.yaml only for an authorized workflow checkpoint. The result contains the path and SHA-256.\n' : '';
      return { renderedAgent: `Usage: ./osgk ${id} ${operation}${details.options.length ? ` ${details.options.map((option) => `${operation === 'requalify' && ['--change', '--reason'].includes(option) ? `[${option} <value>]` : `${option} <value>`}`).join(' ')}` : ''}\n\nOptions: ${details.options.join(', ') || 'none'}\n${effect}` };
    }
    const operationOptions = Object.fromEntries(Object.entries(definition.operations).map(([key, details]) => [key, details.options]));
    const flagOptions = new Set(['--json']);
    for (const [option, code] of Object.entries(definition.obsoleteOptions ?? {})) {
      if (args.includes(option)) throw Object.assign(new Error(code), { code });
    }
    if (!Object.hasOwn(operationOptions, operation)) throw Object.assign(new Error('unsupported-agent-action-operation'), { code: 'unsupported-agent-action-operation' });
    const valueOptions = new Set(operationOptions[operation]);
    const seen = new Set();
    for (let index = 1; index < args.length; index += 1) {
      const option = args[index];
      if (seen.has(option)) throw Object.assign(new Error('duplicate-agent-action-option'), { code: 'duplicate-agent-action-option' });
      seen.add(option);
      if (flagOptions.has(option)) continue;
      if (!valueOptions.has(option) || !args[index + 1] || args[index + 1].startsWith('--')) throw Object.assign(new Error('unknown-or-invalid-agent-action-option'), { code: 'unknown-or-invalid-agent-action-option' });
      index += 1;
    }
  }
  const handler = handlers.get(id);
  if (!handler) throw Object.assign(new Error('agent-action-handler-missing'), { code: 'agent-action-handler-missing' });
  return handler(args);
}

export async function readStructuredInput({ args, name, stdin = process.stdin, readFile, onConsumed = null }) {
  const index = args.indexOf(name);
  let raw; let source;
  if (index >= 0 && args[index + 1] && args[index + 1] !== '-') { source = args[index + 1]; try { raw = await readFile(source, 'utf8'); } catch (cause) { throw Object.assign(new Error(`${name.slice(2)}-file-unreadable: ${source}: ${cause.message}`), { code: `${name.slice(2)}-file-unreadable` }); } }
  else { source = 'stdin'; raw = ''; for await (const chunk of stdin) raw += chunk; }
  if (!raw.trim()) throw Object.assign(new Error(`missing-${name.slice(2)}`), { code: `missing-${name.slice(2)}` });
  if (onConsumed) await onConsumed({ source, raw });
  let value;
  try { value = JSON.parse(raw); }
  catch { throw Object.assign(new Error(`invalid-${name.slice(2)}-json`), { code: `invalid-${name.slice(2)}-json` }); }
  return { source, raw, value };
}

export function writeCliSuccess(value, stream = process.stdout) { stream.write(`${JSON.stringify(value, null, 2)}\n`); }
export function writeCliFailure(error, stream = process.stderr) { stream.write(`${JSON.stringify({ status: 'failed', code: error.code ?? 'internal-error', fix: error.fix ?? 'Report the failure and stop. Do not retry blindly, delete the session, or loosen file protections.' })}\n`); }
export async function writeActionCliFailure(error, root, id, stream = process.stderr) {
  let fixes = {};
  try { fixes = parseReadableYaml(await readFile(resolve(root, `.openspec-kit/config/agent-actions/${id}.yaml`), 'utf8')).failureFixes ?? {}; }
  catch { /* A broken action source still gets a usable generic fix. */ }
  const code = error.code ?? 'internal-error';
  stream.write(`${JSON.stringify({ status: 'failed', code, fix: error.fix ?? fixes[code] ?? (error.code ? fixes['coded-error'] : fixes['internal-error']) ?? 'Report the failure and stop. Do not retry blindly, delete the session, or loosen file protections.' })}\n`);
}
export function renderAgentCliResult(value) {
  if (value.renderedAgent) return value.renderedAgent;
  if (value.rendered && !value.schema) return `${value.rendered}\n`;
  if (value.schema === 'osgk-frame-retrieval/v5') {
    if (value.result === 'candidate') return `# Candidate governed frame\n\n${formatFrame(value.frame, { candidate: true }).join('\n')}\n\n${value.unfinishedPacket ? 'An unfinished qualification exists; it grants no authority. Complete or replace it for the newest request.\n\n' : ''}Compare the newest owner's target kind, identity and authorized entry with this candidate. If they still apply, make no frame write. A genuine same-target entry change uses ${value.amendCommand} with authorizedEntry and provenance. A target change or material uncertainty uses ./osgk governance.confirm-frame requalify. Pure accepted operations and qualified supporting direct or standalone documentation work follow their own contracts after this awaited entry and leave the frame unchanged. Questions, phase progression and automatic handoffs do not themselves change the frame.\n`;
    return `# Candidate governed frame unavailable\n\nReason: ${value.reason ?? value.result}\nBranch candidate: ${value.candidate ?? 'none'}\n\nOrdinary entry is read-only. For a governed BUILD/CHANGE request, run ./osgk governance.confirm-frame requalify, read its full target catalog, and acquire the target from the newest owner request. A branch candidate never decides the target. Pure accepted operations and qualified supporting paths follow their own contracts.\n`;
  }
  if (value.schema === 'osgk-authority-amendment-result/v4') return `Governed Frame\n${formatFrame(value.frame).join('\n')}\n${value.placement?.status === 'mismatch' ? `\nPlacement mismatch: current branch ${value.placement.currentBranch ?? 'detached'}, required ${value.placement.requiredBranch}. Stop lifecycle mutation here; use only an already qualified handoff.\n` : ''}`;
  if (value.schema === 'osgk-frame-confirmation-submission/v6' && value.rendered) return `${value.rendered}\n`;
  if (value.stage === 2 && value.delivery) return `# Governed-frame Stage 2 required\n\nReason: ${value.reason}\nCandidate hint: ${value.candidate ?? 'none'}\n\nRead the whole instruction file (${value.delivery.bytes} bytes; it ends with OSGK_CONFIRM_FRAME_PACKET_COMPLETE):\n\n\`${value.delivery.path}\`\n\n- Diagnostics: \`${value.delivery.diagnosticPath}\`\n- SHA-256: \`${value.delivery.sha256}\`\n\nThen submit semantic JSON with ./osgk governance.confirm-frame submit --judgment -.\n`;
  return `${JSON.stringify(value, null, 2)}\n`;
}
export function writeAgentCliSuccess(value, stream = process.stdout) { stream.write(renderAgentCliResult(value)); }
