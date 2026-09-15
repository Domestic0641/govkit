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
  inputSchema: 'osgk-governed-frame-record/v1',
  resultSchema: 'osgk-frame-confirmation-result/v1',
  failureRoute: 'governance-requalification',
  permittedEffects: ['session-read', 'session-compare-and-swap'],
  requiredRules: ['governance.frame-definition', 'governance.frame-and-route', 'governance.owner-overrides', 'governance.clear-communication'],
  requireBaseSelection: true,
  schemaPaths: [
    '.openspec-kit/config/agent-actions/schemas/record.schema.json',
    '.openspec-kit/config/agent-actions/schemas/confirmation-result.schema.json',
    '.openspec-kit/config/agent-actions/schemas/judgment.schema.json',
  ],
  definitionKeys: ['schema','id','purpose','inputSchema','resultSchema','consumer','facts','rules','contextOrder','permittedEffects','failureRoute','procedure','frameSections','decisionModes'],
  listDefinitionKeys: ['facts','rules','contextOrder','permittedEffects','procedure','frameSections','decisionModes'],
  buildSubmission: (action, schemas) => ({ interface: 'one structured BUILD/CHANGE judgment on standard input or one file; ordinary operations and no-action input exit before retrieval', classification: ['build-change'], sections: action.frameSections, decisions: action.decisionModes, schemas }),
  validateRules: (rules) => {
    const route = rules.find(({ id }) => id === 'governance.frame-and-route');
    if (!route || Array.from({ length: 10 }, (_, index) => `### ${index + 1}.`).some((unit) => route.text.split(unit).length !== 2)) throw new Error('canonical-rule-inventory-invalid');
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
      if (!Array.isArray(snapshot.contributionRecords) || snapshot.contributionRecords.some((item) => !item.path || !item.action || item.path.startsWith('/') || item.path.includes('\\') || item.path.split('/').includes('..'))) throw new Error('checkpoint-attribution-required');
      if ('sessionStatus' in snapshot || 'containingCommit' in snapshot) throw new Error('transient-or-unknown-snapshot-field');
      return snapshot;
    },
  },
});

export const actionRegistry = finiteRegistry([frameActionContract], 'action');

export async function dispatchAction(argv, registry, handlers) {
  const [id, ...args] = argv;
  if (!registry.get(id)) throw Object.assign(new Error('unknown-agent-action'), { code: 'unknown-agent-action' });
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
