#!/usr/bin/env node
// The kit's action command.
//   kit next <capability> | --plan <name>
//   kit start <action> <capability> [--plan <name>] [--request "<words>" | --request-file <file>] [--fresh]
//   kit route <action> <capability> [--plan <name>] <route name> [--owner "<words>"]
//   kit open <capability> <plan> --item <id>
//   kit help
import {writeSync} from 'node:fs';
import {join} from 'node:path';
import {outputTarget, outputCutLine, samePlace} from './lib/output-check.mjs';
import {didYouMean} from './lib/suggest.mjs';
import {git} from './lib/git-store.mjs';
import {Refusal, next, start, route, open} from './lib/action.mjs';

const kitRoot = join(import.meta.dirname, '..');
const USAGE = 'usage: kit next <capability> | --plan <name> | kit start <action> <capability> [--plan <name>] [--request "<words>" | --request-file <file>] [--fresh] | kit route <action> <capability> [--plan <name>] <route name> [--owner "<words>"] | kit open <capability> <plan> --item <id> | kit help';
const VALUE = ['--plan', '--request', '--request-file', '--owner', '--item'], SWITCH = ['--fresh'];
const usage = extra => { process.stderr.write((extra ? `${extra}. ` : '') + USAGE + '\n'); process.exit(2); };

const argv = process.argv.slice(2), [verb, ...rest] = argv;

// Step 0 of every call: where the output goes.
const t = outputTarget();
if (!t.ok) {
  const line = outputCutLine(t.where, argv).replace('./osgk ', 'kit ') + '\n';
  try { writeSync(1, line); } catch { /* the reader is gone */ }
  if (!samePlace(1, 2)) try { writeSync(2, line); } catch { /* ignore */ }
  process.exit(1);
}

if (verb === 'help' || verb === '--help' || verb === '-h') { process.stdout.write(USAGE + '\n'); process.exit(0); }
if (!['next', 'start', 'route', 'open'].includes(verb)) usage(verb ? `unknown command "${verb}"${didYouMean(verb, ['next', 'start', 'route', 'open', 'help'])}` : '');

const flags = {}, pos = [];
for (let i = 0; i < rest.length; i++) {
  const x = rest[i];
  if (VALUE.includes(x)) { if (rest[i + 1] === undefined) usage(`${x} needs a value`); flags[x.slice(2)] = rest[++i]; }
  else if (SWITCH.includes(x)) flags[x.slice(2)] = true;
  else if (x.startsWith('--')) usage(`unknown option ${x}${didYouMean(x, [...VALUE, ...SWITCH])}`);
  else pos.push(x);
}
const allowed = {next: ['plan'], start: ['plan', 'request', 'request-file', 'fresh'], route: ['plan', 'owner'], open: ['item']}[verb];
for (const k of Object.keys(flags)) if (!allowed.includes(k)) usage(`--${k} is not an option of ${verb}`);
if (flags.request !== undefined && flags['request-file'] !== undefined) usage('give --request or --request-file, not both');
const need = {next: [0, 1], start: [2, 2], route: [3, Infinity], open: [2, 2]}[verb];
if (verb === 'open' && flags.item === undefined) usage('open needs --item <id>');
if (pos.length < need[0] || pos.length > need[1] || (verb === 'next' && !pos.length && flags.plan === undefined)) usage();

try {
  const cwd = process.cwd(), top = git(cwd, ['rev-parse', '--show-toplevel'], {soft: true})?.trim();
  if (!top) throw new Refusal('not-a-checkout (stop): this folder is not inside a git checkout. Nothing was written or committed.');
  const ctx = {repo: top, cwd, env: process.env, kitRoot};
  let r;
  if (verb === 'next') r = next(ctx, {capability: pos[0], plan: flags.plan});
  else if (verb === 'start') r = start(ctx, {action: pos[0], capability: pos[1], plan: flags.plan, request: flags.request, requestFile: flags['request-file'], fresh: flags.fresh === true});
  else if (verb === 'open') r = open(ctx, {capability: pos[0], plan: pos[1], item: flags.item});
  else r = route(ctx, {action: pos[0], capability: pos[1], plan: flags.plan, route: pos.slice(2).join(' '), owner: flags.owner});
  process.stdout.write(r.output);
} catch (e) {
  if (e instanceof Refusal) { process.stderr.write(e.message + '\n'); process.exitCode = e.exit; }
  else { process.stderr.write(`failed (stop): ${String(e?.message ?? e).split('\n')[0]}\n`); process.exitCode = 1; }
}
