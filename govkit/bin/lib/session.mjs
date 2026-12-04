// What a session has been given, so that nothing is printed twice, and the commands that print one rule or one standard whole.
// The memory is one small file per session, `.govkit/sessions/<session>.json` in the primary checkout (ignored by git like the rest of
// `.govkit/`): {procedures: {"<action>:<stage>": hash}, rules: {name: hash}, standards: {name: hash}}. A session with no id
// (`unknown`) remembers nothing, so everything prints as on a first start.
import {readFileSync, writeFileSync, mkdirSync, renameSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {ruleText, standardNames, standardText} from './render.mjs';
import {sessionOf, primaryTop} from './inputs.mjs';
import {sha1, ensureExcluded} from './target.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {didYouMean} from './suggest.mjs';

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
