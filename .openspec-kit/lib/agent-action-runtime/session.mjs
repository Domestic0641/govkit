import { realpath } from 'node:fs/promises';
import { isSupportedPiVersion } from '../pi-version.mjs';
import { isAbsoluteIdentity } from './paths.mjs';

export const CONTEXT_LIMIT = 64 * 1024;
export { MINIMUM_PI_VERSION } from '../pi-version.mjs';
const text = value => typeof value === 'string' && value.length > 0;
export async function nativeContext(root, env = process.env) {
  const unavailable = reason => ({ verified: false, reason, forceFreshContext: true, history: null });
  const raw = env.OSGK_PI_ACTION_CONTEXT;
  if (!raw) {
    const fallback = 'Use the project-trusted Pi/Paseo bash wrapper; native correlation is unavailable.';
    if (!env.PI_SESSION_ID) return unavailable(fallback);
    const { piTrustCoverage } = await import('../pi-trust.mjs');
    const trust = await piTrustCoverage(root, { env });
    if (trust.status === 'declined') return unavailable(`Pi's saved trust decision declines ${JSON.stringify(trust.decisionPath)}, so the OSGK extension did not load. Ask the owner whether to trust it with Pi's /trust, then start a new session. Do not edit trust.json.`);
    if (trust.status === 'no-saved-decision') return unavailable(`No saved Pi trust decision covers ${JSON.stringify(trust.path)}, so the OSGK extension probably did not load. Ask the owner to run Pi's /trust in this session and choose this folder or ${JSON.stringify(trust.suggestedFolder)}, then start a new session. Do not edit trust.json.`);
    if (trust.status === 'trusted' || trust.status === 'default-trusted') return unavailable(`Pi trust covers ${JSON.stringify(trust.path)} but the OSGK extension did not load or bind. Restart the session.`);
    return unavailable(`${fallback} Pi trust could not be checked.`);
  }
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
