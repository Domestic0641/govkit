// Host memory admission for `osgk session start` (framework.md, command session, "What `start` checks first"; design D1),
// carried from v1's lib/session-handoff/admission.mjs with its thresholds. Measures memory only; sets no limit on the
// number of sessions. Linux only; the readings are injectable. An unreadable reading refuses.
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseReadableYaml} from './yaml.mjs';

export const CONFIG = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'config', 'session-admission.yaml');
const SETTINGS = [
  {key: 'session-cost-mib', env: 'OSGK_SESSION_COST_MIB', name: 'sessionCostMib'},
  {key: 'reserve-mib', env: 'OSGK_SESSION_RESERVE_MIB', name: 'reserveMib'},
  {key: 'pressure-limit-percent', env: 'OSGK_SESSION_PRESSURE_LIMIT', name: 'pressureLimitPercent'},
];
// {status: 'admitted'|'skipped'|'refused', reason?, detail?, measured?, thresholds?}
export function checkAdmission({platform = process.platform, env = process.env, config = CONFIG, read = p => readFileSync(p, 'utf8')} = {}) {
  if (platform !== 'linux') return {status: 'skipped', reason: 'admission-linux-only'};
  let file;
  try { file = parseReadableYaml(read(config)); } catch (e) { return {status: 'refused', reason: 'config-invalid', detail: `${config}: ${e.code ?? e.message}`}; }
  const thresholds = {};
  for (const {key, env: v, name} of SETTINGS) {
    const value = env[v] === undefined ? file?.[key] : (/^\d+$/.test(env[v]) ? Number(env[v]) : NaN);
    if (!Number.isSafeInteger(value) || value < 0) return {status: 'refused', reason: 'config-invalid', detail: env[v] === undefined ? key : v};
    thresholds[name] = value;
  }
  const measured = {};
  try { const kb = /^MemAvailable:\s+(\d+) kB$/m.exec(read('/proc/meminfo')); measured.memAvailableMib = kb ? Math.floor(Number(kb[1]) / 1024) : 'unreadable'; }
  catch { measured.memAvailableMib = 'unreadable'; }
  try { const avg = /^some .*\bavg10=(\d+(?:\.\d+)?)/m.exec(read('/proc/pressure/memory')); measured.pressure = avg ? Number(avg[1]) : 'unreadable'; }
  catch (e) { measured.pressure = e.code === 'ENOENT' ? 'unavailable' : 'unreadable'; }
  const failed = [], {memAvailableMib: m, pressure: pr} = measured;
  if (m === 'unreadable' || m - thresholds.sessionCostMib < thresholds.reserveMib) failed.push('memory');
  if (pr === 'unreadable' || (pr !== 'unavailable' && pr > thresholds.pressureLimitPercent)) failed.push('pressure');
  return failed.length ? {status: 'refused', reason: 'host-memory', failed, measured, thresholds} : {status: 'admitted', measured, thresholds};
}
