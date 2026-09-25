import { validateFrame, validateJudgment, validateResult } from './contracts.mjs';
import { parseReadableYaml } from './yaml.mjs';
import { renderConfirmationHeader, renderControlReturnFooter, renderUnresolvedHeader } from './render.mjs';

export function finiteRegistry(entries, label) {
  const values = [...entries];
  const registry = entries instanceof Map || values.every((entry) => Array.isArray(entry)) ? new Map(values) : new Map(values.map((entry) => [entry.id, entry]));
  if ([...registry.keys()].some((id) => typeof id !== 'string' || !id)) throw new Error(`${label}-identity-invalid`);
  return registry;
}

export const frameActionContract = Object.freeze({
  id: 'governance.confirm-frame',
  inputSchema: 'osgk-governed-frame-record/v2',
  resultSchema: 'osgk-frame-confirmation-result/v2',
  failureRoute: 'governance-requalification',
  permittedEffects: ['session-read', 'session-compare-and-swap'],
  requiredRules: ['governance.frame-definition', 'governance.frame-and-route', 'governance.owner-overrides', 'governance.clear-communication'],
  requireBaseSelection: true,
  automaticConditions: ['accepted-observation-baseline-unavailable','observation-definition-baseline-unverifiable','accepted-record-unusable','session-binding-mismatch','qualification-identity-mismatch','mechanical-target-identity-conflict'],
  schemaPaths: [
    '.openspec-kit/config/agent-actions/schemas/record.schema.json',
    '.openspec-kit/config/agent-actions/schemas/confirmation-result.schema.json',
    '.openspec-kit/config/agent-actions/schemas/inheritance-decision.schema.json',
    '.openspec-kit/config/agent-actions/schemas/inheritance-check.schema.json',
    '.openspec-kit/config/agent-actions/schemas/judgment.schema.json',
  ],
  definitionKeys: ['schema','id','purpose','inputSchema','resultSchema','consumer','facts','rules','permittedEffects','failureRoute','stage1Procedure','stage2Procedure','automaticConditions','stage1Facts'],
  listDefinitionKeys: ['facts','rules','permittedEffects','automaticConditions','stage1Facts'],
  buildSubmission: (action, schemas) => ({ interface: 'Submit the applicable complete-frame, inheritance, operation, or unresolved payload with the issued request reference', schemas }),
  validateRules: (rules) => {
    const required = new Map([
      ['governance.frame-definition', ['# Governed frame','## Target','## Authority','## Continued applicability','## Persistence and display']],
      ['governance.frame-and-route', ['# Governed routing','## Begin with the human request','## Confirm, then route','## Continue through workflow-owned handoffs','## Invocation limits']],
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

export async function dispatchAction(argv, registry, handlers, root = process.cwd()) {
  const [id, ...args] = argv;
  const contract = registry.get(id);
  if (!contract) throw Object.assign(new Error('unknown-agent-action'), { code: 'unknown-agent-action' });
  if (id === 'governance.confirm-frame') {
    const operation = args[0];
    const operationOptions = {
      retrieve: ['--change','--owner-override','--substantial-communication'],
      decide: ['--change','--decision','--owner-override','--substantial-communication'],
      submit: ['--change','--judgment','--owner-override','--substantial-communication'],
      inspect: ['--request'], recover: ['--revision'],
      'render-header': ['--result'], 'render-footer': ['--frame','--disposition'],
    };
    const flagOptions = new Set(['--json']);
    if (!Object.hasOwn(operationOptions, operation)) throw Object.assign(new Error('unsupported-confirm-frame-operation'), { code: 'unsupported-confirm-frame-operation' });
    const valueOptions = new Set(operationOptions[operation]);
    const seen = new Set();
    for (let index = 1; index < args.length; index += 1) {
      const option = args[index];
      if (seen.has(option)) throw Object.assign(new Error('duplicate-confirm-frame-option'), { code: 'duplicate-confirm-frame-option' });
      seen.add(option);
      if (flagOptions.has(option)) continue;
      if (!valueOptions.has(option) || !args[index + 1] || args[index + 1].startsWith('--')) throw Object.assign(new Error('unknown-or-invalid-confirm-frame-option'), { code: 'unknown-or-invalid-confirm-frame-option' });
      index += 1;
    }
  }
  if (args.includes('--safety')) throw Object.assign(new Error('obsolete-confirm-frame-option'), { code: 'obsolete-confirm-frame-option' });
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
  if (value.schema === 'osgk-frame-confirmation-submission/v2' && value.rendered) return `${value.rendered}\n\n${value.acceptedRevision !== undefined ? `Accepted revision: ${value.acceptedRevision}. ` : ''}${value.recovery ?? ''}\n`;
  if (value.historical && value.renderedHistorical) return `Historical recovery — fresh qualification required.\n\n${value.renderedHistorical}\n\nAccepted revision: ${value.acceptedRevision}. ${value.recovery ?? ''}\n`;
  if (value.stage === 2 && value.delivery) return `# Governed-frame Stage 2 required\n\nReason: ${value.reason}\n\nRead the complete Markdown instructions at:\n\n\`${value.delivery.path}\`\n\n- Request: \`${value.delivery.request}\`\n- Diagnostics: \`${value.delivery.diagnosticPath}\`\n- Bytes: ${value.delivery.bytes}\n- SHA-256: \`${value.delivery.sha256}\`\n- Accepted revision: ${value.session.revision}\n\nAfter reading the file, submit the applicable complete-frame, operation, or unresolved result with \`osgk governance.confirm-frame submit\`.\n`;
  if (value.schema === 'osgk-frame-inheritance-result/v2') return `${value.rendered}\n\nAccepted revision: ${value.acceptedRevision}. ${value.recovery ?? 'Exact retry returned the existing accepted revision.'}\n`;
  return `${JSON.stringify(value, null, 2)}\n`;
}
export function writeAgentCliSuccess(value, stream = process.stdout) { stream.write(renderAgentCliResult(value)); }
