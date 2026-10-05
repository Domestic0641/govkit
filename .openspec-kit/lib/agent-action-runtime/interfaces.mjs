import { validateWorkingStateInput, validateWorkingResult } from './contracts.mjs';
import { parseReadableYaml } from './yaml.mjs';
import { formatFrame, renderConfirmationHeader, renderControlReturnFooter } from './render.mjs';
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
  inputSchema: 'osgk-working-state-input/v1',
  resultSchema: 'osgk-working-confirmation-result/v2',
  failureRoute: 'governance-requalification',
  permittedEffects: ['session-history-read', 'native-action-entry-append'],
  requireBaseSelection: true,
  schemaPaths: ['.openspec-kit/config/agent-actions/schemas/action-invocation.schema.json','.openspec-kit/config/agent-actions/schemas/action-history-context.schema.json','.openspec-kit/config/agent-actions/schemas/working-state-input.schema.json','.openspec-kit/config/agent-actions/schemas/working-confirmation-result.schema.json'],
  definitionKeys: ['schema','id','purpose','inputSchema','resultSchema','consumer','facts','permittedEffects','failureRoute','mechanicalFacts','operationSource','actions','routes','predicates'],
  listDefinitionKeys: ['facts','permittedEffects','mechanicalFacts'],
  buildSubmission: (action, schemas) => ({ interface: 'Establish or replace a complete semantic working state from the current establishment observation', schemas }),
  contextSchema: 'osgk-agent-context/v1',
  validateInput: validateWorkingStateInput,
  validateResult: validateWorkingResult,
  render: Object.freeze({
    confirmation: renderConfirmationHeader,
    controlReturn: renderControlReturnFooter,
  }),

});

export const actionRegistry = finiteRegistry([frameActionContract], 'action');

export async function dispatchAction(argv, registry, handlers, root = process.cwd()) {
  const [id, ...suppliedArgs] = argv;
  const args = suppliedArgs.length === 0 || suppliedArgs[0] === '--json' ? ['retrieve', ...suppliedArgs] : suppliedArgs;
  const contract = registry.get(id);
  if (!contract) throw Object.assign(new Error('unknown-agent-action'), { code: 'unknown-agent-action' });
  {
    const { loadAction } = await import('./action.mjs');
    const { action: definition } = await loadAction(root, id, { actionRegistry: registry });
    const operation = args[0] ?? 'retrieve';
    if (['decide','reset','snapshot','verify-snapshot'].includes(operation)) throw Object.assign(new Error('obsolete-confirm-frame-operation'), { code: 'obsolete-confirm-frame-operation' });
    if (operation === '--help' || operation === 'help') return { renderedAgent: `Usage: ./osgk ${id} [operation] [options]\n\nOperations: ${Object.keys(definition.operations).join(', ')}\nRun ./osgk ${id} <operation> --help for its options.\n` };
    if (args.includes('--help')) {
      const details = definition.operations[operation];
      if (!details) throw Object.assign(new Error('unsupported-agent-action-operation'), { code: 'unsupported-agent-action-operation' });
      const effect = '';
      return { renderedAgent: `Usage: ./osgk ${id} ${operation}${details.options.length ? ` ${details.options.map((option) => `${operation === 'establish' && option === '--state' ? `[${option} <value>]` : `${option} <value>`}`).join(' ')}` : ''}\n\nOptions: ${details.options.join(', ') || 'none'}\n${effect}` };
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

export function writeCliSuccess(value, stream = process.stdout) {
  if (value.kind && process.env.OSGK_PI_ACTION_CONTEXT) return writeAgentCliSuccess(value, stream);
  stream.write(`${JSON.stringify(value, null, 2)}\n`);
}
export function writeCliFailure(error, stream = process.stderr) { stream.write(`${JSON.stringify({ status: 'failed', code: error.code ?? 'internal-error', fix: error.fix ?? 'Report the failure and stop. Do not retry blindly, delete the session, or loosen file protections.' })}\n`); }
export async function writeActionCliFailure(error, root, id, stream = process.stderr) {
  const code = error.code ?? 'internal-error';
  let fix = error.fix;
  if (!fix) {
    try {
      const { loadAction } = await import('./action.mjs');
      const { renderFamilyAction } = await import('./governance-family.mjs');
      const { action } = await loadAction(root);
      if (id !== action.id) throw new Error('action-identity-mismatch');
      // Dispatcher/catalog/pure-render failures precede semantic determination.
      const instructions = await renderFamilyAction(root, action, 'failure-unchanged');
      const specific = action.failureFixes[code];
      fix = `Diagnostic: ${code}. Known outcome: unchanged.\n${specific ? specific + '\n\n' : ''}${instructions}`;
    } catch {
      fix = 'Declared action sources are invalid or unavailable. No semantic determination was made. Stop dependent work.';
    }
  }
  if (error.invocation && process.env.OSGK_PI_ACTION_CONTEXT) {
    stream.write(JSON.stringify({schema:'osgk-action-transport/v1',invocation:error.invocation,renderedAgent:fix})+'\n');
  } else stream.write(`${JSON.stringify({ status: 'failed', code, fix })}\n`);
}
export function renderAgentCliResult(value) {
  if (value.renderedAgent) return value.renderedAgent;
  if (value.rendered && !value.schema) return `${value.rendered}\n`;
  return `${JSON.stringify(value, null, 2)}\n`;
}
export function writeAgentCliSuccess(value, stream = process.stdout) {
  if (value.kind && process.env.OSGK_PI_ACTION_CONTEXT) {
    // Typed transport through the existing stdout channel, decoded by the native
    // wrapper before presenting instructions. No prose scraping or second call.
    stream.write(JSON.stringify({ schema: 'osgk-action-transport/v1', invocation: value.invocation??null, ...(value.invocation?{}:{result: Object.fromEntries(Object.entries(value).filter(([key])=>!['renderedAgent','invocation'].includes(key)))}), renderedAgent: renderAgentCliResult(value) }) + '\n');
  } else stream.write(renderAgentCliResult(value));
}
