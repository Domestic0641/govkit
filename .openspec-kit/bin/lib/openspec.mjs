// K's own calls to the OpenSpec CLI (change change-write-and-planning-review, design D3 and D4): the pinned version, and the
// `status`, `list` and `instructions apply` wrappers. Each returns its data or the exact failure, with OpenSpec's own lines
// kept. Read-only: nothing here writes. Node built-ins only. The CLI is OSGK_OPENSPEC_CLI, else `openspec` on the path.
import {spawnSync} from 'node:child_process';

// The value of the fact project.openspec-version: the one version K's helpers accept.
export const OPENSPEC_VERSION = '1.14.1';
export const cliOf = (env = process.env) => env.OSGK_OPENSPEC_CLI || 'openspec';

// Runs the CLI. Returns {ok, status, stdout, stderr, lines, call}. `lines` is OpenSpec's output, kept exactly.
export function run(args, {cwd, env = process.env, timeout = 120000} = {}) {
  const r = spawnSync(cliOf(env), args, {cwd, env, encoding: 'utf8', timeout});
  const stdout = r.stdout ?? '', stderr = r.stderr ?? '', call = `openspec ${args.join(' ')}`;
  const lines = [stderr.trimEnd(), r.error ? r.error.message : ''].filter(Boolean).join('\n') || stdout.trimEnd();
  return {ok: r.status === 0 && !r.error, status: r.status, stdout, stderr, lines, call};
}
const fail = (r, what) => ({ok: false, call: r.call, failure: `${r.call} ${what}${r.lines ? `:\n${r.lines}` : ''}`});
function json(r) {
  if (!r.ok) return fail(r, `exited ${r.status ?? 'without a status'}`);
  try { return {ok: true, call: r.call, data: JSON.parse(r.stdout)}; } catch { return fail(r, 'printed no JSON'); }
}

// The version check of both preflight modes.
export function version({cwd, env} = {}) {
  const r = run(['--version'], {cwd, env, timeout: 60000});
  if (!r.ok) return fail(r, `exited ${r.status ?? 'without a status'}`);
  const v = r.stdout.trim();
  return v === OPENSPEC_VERSION ? {ok: true, version: v} : {ok: false, version: v, failure: `OpenSpec ${v || '(no version printed)'} answered, and K is pinned to ${OPENSPEC_VERSION} (project.openspec-version). Do not install, upgrade or change any software to fix this; ask the owner.`};
}
export const status = (name, {cwd, env} = {}) => json(run(['status', '--change', name, '--json'], {cwd, env}));
export const list = ({cwd, env} = {}) => json(run(['list', '--json'], {cwd, env}));
// openspec-apply-instructions: the call it wraps, its result unchanged.
export const applyInstructions = (name, {cwd, env} = {}) => json(run(['instructions', 'apply', '--change', name, '--json'], {cwd, env}));
