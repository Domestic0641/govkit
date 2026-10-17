import { readFile as readFileDefault, realpath as realpathDefault } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join, parse, resolve } from 'node:path';

const missing = error => error?.code === 'ENOENT';

export async function piTrustCoverage(path, { env = process.env, readFile = readFileDefault, realpath = realpathDefault } = {}) {
  let canonical;
  try { canonical = await realpath(path); }
  catch { return { status: 'unknown', path: resolve(path), decisionPath: null, suggestedFolder: dirname(resolve(path)) }; }
  const suggestedFolder = dirname(canonical);
  const agentDir = env.PI_CODING_AGENT_DIR || join(env.HOME || env.USERPROFILE || homedir(), '.pi', 'agent');
  let trust = {};
  try {
    trust = JSON.parse(await readFile(join(agentDir, 'trust.json'), 'utf8'));
    if (!trust || typeof trust !== 'object' || Array.isArray(trust)) throw new Error('invalid-trust');
  } catch (error) {
    if (!missing(error)) return { status: 'unknown', path: canonical, decisionPath: null, suggestedFolder };
  }
  for (let current = canonical; ; current = dirname(current)) {
    if (Object.hasOwn(trust, current) && trust[current] !== null) {
      if (typeof trust[current] !== 'boolean') return { status: 'unknown', path: canonical, decisionPath: current, suggestedFolder };
      return { status: trust[current] ? 'trusted' : 'declined', path: canonical, decisionPath: current, suggestedFolder };
    }
    if (current === parse(current).root) break;
  }
  let settings = {};
  try {
    settings = JSON.parse(await readFile(join(agentDir, 'settings.json'), 'utf8'));
    if (!settings || typeof settings !== 'object' || Array.isArray(settings)) throw new Error('invalid-settings');
  } catch (error) {
    if (!missing(error)) return { status: 'unknown', path: canonical, decisionPath: null, suggestedFolder };
  }
  return { status: settings.defaultProjectTrust === 'always' ? 'default-trusted' : 'no-saved-decision', path: canonical, decisionPath: null, suggestedFolder };
}
