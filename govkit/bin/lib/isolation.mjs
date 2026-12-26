// Runs the isolation probe child with a 20 second limit, formats `govkit isolation`, and gates hand-overs.
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
import {verdictsOf, reportText, placeWarningLine, placeRefusalText} from './isolation-core.mjs';
import {containedPlaceOf, hostFile} from './models.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';

const PROBE_PATH = join(import.meta.dirname, 'isolation-probe.mjs');
const CHILD_LIMIT_MS = 20_000;

function childErrorOf(r) {
  if (!r.error && r.status === 0 && r.stdout) return null;
  return r.error?.code === 'ETIMEDOUT' ? 'timeout' : 'probe-failed';
}

function tryRoutes({repo = process.cwd(), env = process.env, localFirst = false, timeoutMs = CHILD_LIMIT_MS} = {}) {
  const args = [PROBE_PATH, ...(localFirst ? ['--local-first'] : [])];
  const r = spawnSync(process.execPath, args, {
    cwd: repo,
    env,
    encoding: 'utf8',
    timeout: timeoutMs,
    stdio: ['ignore', 'pipe', 'pipe'],
    maxBuffer: 1 << 22,
  });
  const err = childErrorOf(r);
  if (err) return verdictsOf({error: err});
  let raw;
  try { raw = JSON.parse(r.stdout); } catch { return verdictsOf({error: 'invalid-json'}); }
  return verdictsOf(raw);
}

export function isolation(ctx, {tryRoutes: runTry = tryRoutes} = {}) {
  const verdicts = runTry({repo: ctx.repo, env: ctx.env ?? process.env, localFirst: false});
  return {output: reportText(verdicts), exit: verdicts.ok ? 0 : 1};
}

export function placeGate(ctx, repo = ctx.repo) {
  const env = ctx.env ?? process.env;
  let mode;
  try { mode = containedPlaceOf(env, ctx.kitRoot); } catch (e) {
    throw refuse('bad-model-choice', 'stop', `a model choice cannot be used: ${String(e.message).split('\n')[0]}.`, NOTHING_WRITTEN);
  }
  const runTry = ctx.tryRoutes ?? tryRoutes;
  const verdicts = runTry({repo, env, localFirst: true});
  if (verdicts?.ok) return null;
  if (mode === 'required') {
    throw refuse('place-open', 'stop', placeRefusalText(verdicts, hostFile(env)), NOTHING_WRITTEN);
  }
  return placeWarningLine(verdicts);
}
