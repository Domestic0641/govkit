import { readFile as readText } from 'node:fs/promises';
import { join } from 'node:path';
import { parseReadableYaml } from '../agent-action-runtime/yaml.mjs';

export const CONFIG_PATH = '.openspec-kit/config/session-admission.yaml';

const SETTINGS = [
  { key: 'session-cost-mib', env: 'OSGK_SESSION_COST_MIB', name: 'sessionCostMib', min: 0 },
  { key: 'reserve-mib', env: 'OSGK_SESSION_RESERVE_MIB', name: 'reserveMib', min: 0 },
  { key: 'pressure-limit-percent', env: 'OSGK_SESSION_PRESSURE_LIMIT', name: 'pressureLimitPercent', min: 0 },
  { key: 'session-cap', env: 'OSGK_SESSION_CAP', name: 'sessionCap', min: 1 },
];

/** YAML values and environment overrides alike must be whole numbers at or above the setting's minimum. */
function readThresholds(file, env) {
  const thresholds = {};
  for (const { key, env: variable, name, min } of SETTINGS) {
    const fromEnv = env[variable];
    const value = fromEnv === undefined ? file[key] : (/^\d+$/.test(fromEnv) ? Number(fromEnv) : NaN);
    if (!Number.isSafeInteger(value) || value < min) {
      return { detail: fromEnv === undefined ? `${key} in ${CONFIG_PATH}` : variable };
    }
    thresholds[name] = value;
  }
  return { thresholds };
}

const refusal = (reason, details) => ({ status: 'refused', reason, ...details });

/**
 * Refuse a launch before it starts when the host cannot afford one more session. Linux only; readings are injectable.
 * Admission is never assumed: an unreadable reading refuses.
 */
export async function checkAdmission({ platform = process.platform, env = process.env, root, readFile = readText, run }) {
  if (platform !== 'linux') return { status: 'skipped', reason: 'admission-linux-only' };
  let file;
  try { file = parseReadableYaml(await readFile(join(root, CONFIG_PATH), 'utf8')); }
  catch (error) { return refusal('session-admission-config-invalid', { detail: `${CONFIG_PATH}: ${error.code ?? error.message}` }); }
  const { thresholds, detail } = readThresholds(file, env);
  if (!thresholds) return refusal('session-admission-config-invalid', { detail });

  const measured = {};
  try {
    const kb = /^MemAvailable:\s+(\d+) kB$/m.exec(await readFile('/proc/meminfo', 'utf8'));
    measured.memAvailableMib = kb ? Math.floor(Number(kb[1]) / 1024) : 'unreadable';
  } catch { measured.memAvailableMib = 'unreadable'; }
  try {
    const avg = /^some .*\bavg10=(\d+(?:\.\d+)?)/m.exec(await readFile('/proc/pressure/memory', 'utf8'));
    measured.pressure = avg ? Number(avg[1]) : 'unreadable';
  } catch (error) { measured.pressure = error.code === 'ENOENT' ? 'unavailable' : 'unreadable'; }
  try {
    const agents = JSON.parse(await run(['ls', '--json']));
    measured.openAgents = Array.isArray(agents) ? agents.length : 'unreadable';
  } catch { measured.openAgents = 'unreadable'; }

  const failed = [];
  const { memAvailableMib, pressure, openAgents } = measured;
  if (memAvailableMib === 'unreadable' || memAvailableMib - thresholds.sessionCostMib < thresholds.reserveMib) failed.push('memory');
  if (pressure === 'unreadable' || (pressure !== 'unavailable' && pressure > thresholds.pressureLimitPercent)) failed.push('pressure');
  if (openAgents === 'unreadable' || openAgents >= thresholds.sessionCap) failed.push('open-agents');
  return failed.length
    ? refusal('host-memory-insufficient', { failed, measured, thresholds })
    : { status: 'admitted', measured, thresholds };
}
