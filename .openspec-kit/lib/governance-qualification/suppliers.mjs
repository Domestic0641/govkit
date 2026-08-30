import { spawnSync } from 'node:child_process';
import process from 'node:process';

export function invokeJson(command, args, { cwd = process.cwd(), supplier } = {}) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', env: process.env });
  const raw = result.status === 0 ? result.stdout : result.stderr || result.stdout;
  let value = null;
  try { value = JSON.parse(raw); } catch {}
  return { supplier, command: [command, ...args].join(' '), status: result.status, value, raw: raw.trim() };
}

export function observeProduction(change, root = process.cwd()) {
  return {
    fixture: false,
    preflight: invokeJson(process.execPath, ['.openspec-kit/bin/openspec-preflight.mjs','--change',change], {cwd:root,supplier:'osgk-preflight'}),
    status: invokeJson('openspec', ['status','--change',change,'--json'], {cwd:root,supplier:'openspec-status'}),
    apply: invokeJson('openspec', ['instructions','apply','--change',change,'--json'], {cwd:root,supplier:'openspec-apply-instructions'})
  };
}
