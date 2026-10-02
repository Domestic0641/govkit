import { createHash } from 'node:crypto';
import { tmpdir, userInfo } from 'node:os';
import { join, resolve } from 'node:path';
import process from 'node:process';

function digest(value) { return createHash('sha256').update(value).digest('hex'); }
export function bindingKey(binding) { return digest([binding.user, binding.repository, binding.worktree, binding.codexThread, binding.paseoAgent].join('\0')); }
export function runtimeRoot(env = process.env) {
  const base = env.XDG_RUNTIME_DIR || tmpdir();
  return resolve(base, `osgk-${process.getuid?.() ?? userInfo().uid}`, 'sessions');
}
export function sessionPath(binding, env = process.env) { return join(runtimeRoot(env), `${bindingKey(binding)}.json`); }
