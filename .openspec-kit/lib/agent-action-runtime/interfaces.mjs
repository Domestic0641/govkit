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
  governedRecord: { schema: 'osgk-governed-frame-snapshot/v1', path: '.osgk/governed-frame.yaml', errorCode: 'unsafe-snapshot-path' },
});

export const actionRegistry = finiteRegistry([frameActionContract], 'action');

export async function dispatchAction(argv, handlers) {
  const [id, ...args] = argv;
  const handler = handlers.get(id);
  if (!handler) throw Object.assign(new Error('unknown-agent-action'), { code: 'unknown-agent-action' });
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
