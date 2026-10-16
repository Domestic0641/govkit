import { realpath } from 'node:fs/promises';
import { isSupportedPiVersion } from '../pi-version.mjs';
import { isAbsoluteIdentity } from './paths.mjs';

export const CONTEXT_LIMIT = 64 * 1024;
export { MINIMUM_PI_VERSION } from '../pi-version.mjs';
const text = value => typeof value === 'string' && value.length > 0;
export async function nativeContext(root, env = process.env) {
  const unavailable = reason => ({ verified: false, reason, forceFreshContext: true, history: null });
  const raw = env.OSGK_PI_ACTION_CONTEXT;
  if (!raw) return unavailable('Use the project-trusted Pi/Paseo bash wrapper; native correlation is unavailable.');
  if (Buffer.byteLength(raw) > CONTEXT_LIMIT) return unavailable('Native adapter envelope exceeds 64 KiB.');
  try {
    const context = JSON.parse(raw);
    const preModel = context.origin === 'pre-model';
    const correlation = preModel ? ['origin','deliveryId'] : ['toolCallId'];
    const required = [...correlation, 'schema','piVersion','sessionId','sessionFile','headerId','cwd','leafId','ancestors','eventReason','forceFreshContext','history','paseoAgent'];
    if (Object.keys(context).some(k => !required.includes(k)) || required.some(k => !Object.hasOwn(context,k))
      || context.schema !== 'osgk-pi-action-context/v1' || !isSupportedPiVersion(context.piVersion)
      || ['sessionId','headerId','cwd','eventReason',preModel?'deliveryId':'toolCallId'].some(k => !text(context[k]))
      || context.headerId !== context.sessionId || context.sessionFile !== null && !isAbsoluteIdentity(context.sessionFile)
      || context.leafId !== null && !text(context.leafId) || !Array.isArray(context.ancestors)
      || context.ancestors.some(id => !text(id)) || new Set(context.ancestors).size !== context.ancestors.length
      || context.leafId !== null && context.ancestors.at(-1) !== context.leafId
      || typeof context.forceFreshContext !== 'boolean' || context.paseoAgent !== null && !text(context.paseoAgent)) return unavailable('Unverified native identity or worktree; establish fresh.');
    const sessionCwd = await realpath(context.cwd);
    const commandRoot = await realpath(root);
    if (sessionCwd !== commandRoot) return {
      ...unavailable(`Checkout mismatch: this session is bound to ${sessionCwd}, but this command ran in ${commandRoot}. Re-run governance commands from ${sessionCwd}; keep worktree work in the worktree by command working directory.`),
      checkoutMismatch: { sessionCwd, root: commandRoot }
    };
    return { ...context, verified: true, reason: context.sessionFile ? null : 'Ephemeral native session; reuse is disabled.', forceFreshContext: context.forceFreshContext || !context.sessionFile };
  } catch { return unavailable('Malformed or unavailable native context; establish fresh.'); }
}
