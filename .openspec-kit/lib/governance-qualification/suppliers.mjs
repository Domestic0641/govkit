import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { resolveRuntime, readJson, SHARED_CONTRACT } from '../openspec-runtime/index.mjs';
import { join } from 'node:path';

import { completePreflight } from '../../bin/openspec-preflight.mjs';

export function invokeJson(command, args, { cwd = process.cwd(), supplier } = {}) {
  let runtime;
  try { if (command === 'openspec') runtime = resolveRuntime({ root: cwd }); }
  catch (error) { return { supplier, command: [command, ...args].join(' '), status: 1, value: null, raw: error.message }; }
  const result = spawnSync(runtime?.node || command, runtime ? [runtime.cli, ...args] : args, { cwd, encoding: 'utf8', env: runtime ? { ...process.env, OPENSPEC_TELEMETRY: '0', DO_NOT_TRACK: '1', NO_UPDATE_NOTIFIER: '1' } : process.env });
  let status = result.error ? 1 : result.status ?? 1;
  let raw = String(status === 0 ? result.stdout ?? '' : result.stderr || result.stdout || result.error?.message || 'supplier launch failed');
  let value = null;
  try { value = JSON.parse(raw); } catch {}
  if (supplier === 'osgk-preflight' && status === 0) {
    let shared = false;
    try { shared = readJson(join(cwd, '.openspec-kit/config/openspec-compatibility.json')).contractRevision === SHARED_CONTRACT; }
    catch (error) { status = 1; value = null; raw = error.message; }
    if (status === 0 && !completePreflight(value, shared)) { status = 1; value = null; raw = `preflight_report_incomplete: complete structured admission required; ${raw}`; }
  }
  if (supplier === 'osgk-preflight' && status !== 0 && value?.ok === true) { value = null; raw = `preflight_failed: successful-looking report had a failed exit; ${raw}`; }
  return { supplier, command: [command, ...args].join(' '), status, value, raw: raw.trim() };
}

export function observeProduction(change, root = process.cwd(), operations = ['preflight','status','apply']) {
  const selected = new Set(operations); const observed = { fixture: false };
  if (selected.has('preflight')) observed.preflight = invokeJson(process.execPath, ['.openspec-kit/bin/openspec-preflight.mjs','--change',change], {cwd:root,supplier:'osgk-preflight'});
  if (selected.has('status')) observed.status = invokeJson('openspec', ['status','--change',change,'--json'], {cwd:root,supplier:'openspec-status'});
  if (selected.has('apply')) observed.apply = invokeJson('openspec', ['instructions','apply','--change',change,'--json'], {cwd:root,supplier:'openspec-apply-instructions'});
  return observed;
}
