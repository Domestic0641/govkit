// What a session has been given, so that nothing is printed twice, and the commands that print one rule or one standard whole.
// The memory is one small file per session, `.govkit/sessions/<session>.json` in the primary checkout (ignored by git like the rest of
// `.govkit/`): {procedures: {"<action>:<stage>": hash}, rules: {name: hash}, standards: {name: hash}}. A session with no id
// (`unknown`) remembers nothing, so everything prints as on a first start.
import {readFileSync, writeFileSync, mkdirSync, renameSync, statSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join, delimiter} from 'node:path';
import {load} from './framework.mjs';
import {ruleText, standardNames, standardText} from './render.mjs';
import {sessionOf, primaryTop} from './inputs.mjs';
import {sha1, ensureExcluded} from './target.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {didYouMean} from './suggest.mjs';
import {readsChanged} from './git-store.mjs';
import {firstLine} from './target-core.mjs';

const SAFE = /^[A-Za-z0-9][\w.-]{0,99}$/;
const fileOf = ctx => { const id = sessionOf(ctx.env ?? {}); return id === 'unknown' || !ctx.repo ? null : join(primaryTop(ctx.repo), '.govkit', 'sessions', `${SAFE.test(id) ? id : sha1(id)}.json`); };
// What the session holds: {procedures, rules, standards} (each may be missing), or {} when nothing is remembered.
export function heldBy(ctx) {
  const file = fileOf(ctx);
  try { return file ? JSON.parse(readFileSync(file, 'utf8')) ?? {} : {}; } catch { return {}; }
}
export function remember(ctx, kind, key, hash) {
  const file = fileOf(ctx);
  if (!file) return;
  const now = heldBy(ctx), tmp = `${file}.${process.pid}.tmp`;
  ensureExcluded(ctx.repo);
  mkdirSync(join(file, '..'), {recursive: true});
  writeFileSync(tmp, JSON.stringify({...now, [kind]: {...now[kind], [key]: hash}}, null, 2) + '\n');
  renameSync(tmp, file);
}


export const LIMIT_MS = 60_000;
// A command found on PATH, as its full path, or null.
export function onPath(name, env) {
  for (const dir of String(env.PATH ?? '').split(delimiter).filter(Boolean)) {
    const p = join(dir, name);
    try { if (statSync(p).isFile()) return p; } catch { /* not here */ }
  }
  return null;
}

// Paseo's command for reading what is running: `GOVKIT_PASEO_CLI`, else `paseo` on PATH, whatever GOVKIT_LAUNCHER says; null when there is none.
export function paseoFor(env = process.env) {
  const cli = env.GOVKIT_PASEO_CLI || onPath('paseo', env);
  return cli ? {kind: 'paseo', cli} : null;
}

// A reason without the 'Error: ' the host puts on it, so the message the caller throws does not carry two of them.
const withoutErrorPrefix = x => String(x).replace(/^Error:\s*/, '');
// The reason in a JSON message of several lines: its last line starting 'Error:', else its first line that is not a 'Warning:'; a
// one-line message is given as it is. The prefix the host adds is stripped, since the caller adds its own.
function messageReason(msg) {
  const lines = msg.split('\n').map(x => x.trim()).filter(Boolean);
  if (lines.length <= 1) return withoutErrorPrefix(firstLine(msg));
  const picked = [...lines].reverse().find(x => x.startsWith('Error:')) ?? lines.find(x => !x.startsWith('Warning:')) ?? lines[0];
  return withoutErrorPrefix(picked) || picked;
}

// Paseo's own reason for a refused command: the JSON error.message in its stdout or stderr (the JSON may follow its warnings), else the
// first stderr line that is not a warning or a workspace note. '' when it gave none.
function paseoReason(r) {
  for (const text of [r.stdout, r.stderr]) {
    const s = String(text ?? '').trim(), from = s.indexOf('{'), to = s.lastIndexOf('}');
    if (from < 0 || to < from) continue;
    try {
      const msg = JSON.parse(s.slice(from, to + 1))?.error?.message;
      if (typeof msg === 'string' && msg.trim()) return messageReason(msg);
    } catch { /* not JSON: try the next */ }
  }
  return String(r.stderr ?? '').split('\n').map(x => x.trim()).find(x => x && !/^(Warning:|Using workspace)/.test(x)) ?? '';
}

// Runs the launcher's command. {ok, out, why}: never throws, so each caller decides whether a failure is fatal.
export function run(l, args, env) {
  const r = spawnSync(l.cli, args, {encoding: 'utf8', timeout: LIMIT_MS, ...(env ? {env} : {}), stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26});
  readsChanged();
  if (r.error) return {ok: false, timedOut: r.error.code === 'ETIMEDOUT', why: firstLine(r.error.code === 'ETIMEDOUT' ? `${l.cli} ${args[0]} timed out` : r.error.message)};
  if (r.status !== 0) return {ok: false, out: r.stdout, why: paseoReason(r) || firstLine(r.stderr) || firstLine(r.stdout) || `${l.cli} ${args[0]} exited ${r.status}`};
  return {ok: true, out: r.stdout};
}
// Runs a command whose answer is JSON. {ok, json, why}.
export function runJson(l, args, env) {
  const r = run(l, args, env);
  if (!r.ok) return r;
  try { return {ok: true, json: JSON.parse(r.out)}; } catch { return {ok: false, exitedZero: true, why: `${l.cli} ${args[0]} gave no JSON: ${firstLine(r.out)}`}; }
}
// The provider, model and effort of the session the command runs in, as {provider, model, thinking} (thinking may be null), or null when model cannot be read. Read each time, so a
// change of model made inside the session shows: from the launcher's record of the session (Paseo: its Provider defaulting to 'pi', Model and Thinking), else from pi's environment
// (PI_PROVIDER and PI_MODEL, which holds the model without its provider, and PI_REASONING_LEVEL, with provider 'pi'), else not at all. Never throws.
export function sessionNow(l, env = process.env) {
  const paseo = l?.kind === 'paseo' ? l : paseoFor(env), id = env.PASEO_AGENT_ID;
  if (paseo && id) {
    try {
      const r = runJson(paseo, ['inspect', id, '--json']), o = r.ok ? r.json ?? {} : {};
      if (o.Model) return {provider: o.Provider ? String(o.Provider) : 'pi', model: String(o.Model), thinking: o.Thinking ? String(o.Thinking) : null};
    } catch { /* fall through to the environment */ }
  }
  if (env.PI_MODEL) return {provider: 'pi', model: env.PI_PROVIDER && !String(env.PI_MODEL).includes('/') ? `${env.PI_PROVIDER}/${env.PI_MODEL}` : String(env.PI_MODEL), thinking: env.PI_REASONING_LEVEL || null};
  return null;
}

// `govkit rule <name>` and `govkit standard <name>`: the text whole, every time it is asked for (asking is the signal), and noted as given.
function print(ctx, kind, name, names, textOf) {
  if (!names.includes(name)) throw refuse(`no-such-${kind}`, 'retry-safe', `"${name}" is not a ${kind}; the ${kind}s are ${names.join(', ')}${didYouMean(name, names)}.`, NOTHING_WRITTEN);
  const text = textOf(name);
  remember(ctx, `${kind}s`, name, sha1(text));
  return {output: text};
}
export function rule(ctx, {name}) {
  const doc = load(ctx.kitRoot), rules = doc.rules.filter(r => String(r.fields.Applies).trim() !== 'always');
  return print(ctx, 'rule', name, rules.map(r => r.id), id => ruleText(rules.find(r => r.id === id)));
}
export const standard = (ctx, {name}) => print(ctx, 'standard', name, standardNames(ctx.kitRoot), id => standardText(ctx.kitRoot, id));
