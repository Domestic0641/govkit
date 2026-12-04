#!/usr/bin/env node
// The kit's action command.
//   govkit next <capability> | --plan <name>
//   govkit start <action> <capability> [--plan <name>] [--request "<words>" | --request-file <file>] [--fresh]
//   govkit route <action> <capability> [--plan <name>] <route name> [--owner "<words>"]
//   govkit open <capability> <plan> --item <id>
//   govkit hand <capability> [--plan <name>] --unit <unit> [--questions <n,…>] [--tasks <n,…>] | govkit hand wait <id> [--timeout <seconds>]
//   govkit follow-up add --for <capability|new> --summary "<one line>" --why "<…>" --seen "<…>" [--approach "<…>"] [--not-checked "<…>"] [--seen-in <plan>] [--owner "<their words>"]
//   govkit follow-up set <id> open|dropped|taken [--owner "<their words>"] [--item <id>] [--for <capability>]
//   govkit follow-up list [--for <capability|new>] [--status <status>] [--plan <name>] | govkit follow-up show <id>
//   govkit status
//   govkit help
import {writeSync} from 'node:fs';
import {join} from 'node:path';
import {outputTarget, outputCutLine, samePlace} from './lib/output-check.mjs';
import {didYouMean} from './lib/suggest.mjs';
import {git} from './lib/git-store.mjs';
import {Refusal, next, start, route, open} from './lib/action.mjs';
import {hand, handWait, status} from './lib/hand.mjs';
import {launcherFor} from './lib/launch.mjs';
import {add as addFollowUp, set as setFollowUp, list as listFollowUps, show as showFollowUp} from './lib/follow-up.mjs';

const kitRoot = join(import.meta.dirname, '..');
const USAGE = 'usage: govkit next <capability> | --plan <name> | govkit start <action> <capability> [--plan <name>] [--request "<words>" | --request-file <file>] [--fresh] | govkit route <action> <capability> [--plan <name>] <route name> [--owner "<words>"] [--check] | govkit open <capability> <plan> --item <id> | govkit hand <capability> [--plan <name>] --unit research|tasks|plan-review|delivery-review [--questions <n,…>] [--tasks <n,…>] | govkit hand wait <id> [--timeout <seconds>] | govkit follow-up add|set|list|show … | govkit status | govkit help';
const VALUE = ['--plan', '--request', '--request-file', '--owner', '--item', '--unit', '--questions', '--tasks', '--timeout', '--for', '--summary', '--why', '--seen', '--approach', '--not-checked', '--seen-in', '--status'], SWITCH = ['--fresh', '--check'];
// The options of each `govkit follow-up` subcommand, and its positional words after `follow-up` (sub-command first).
const FOLLOW = {add: {opts: ['for', 'summary', 'why', 'seen', 'approach', 'not-checked', 'seen-in', 'owner'], pos: 1}, set: {opts: ['owner', 'item', 'for'], pos: 3}, list: {opts: ['for', 'status', 'plan'], pos: 1}, show: {opts: [], pos: 2}};
const usage = extra => { process.stderr.write((extra ? `${extra}. ` : '') + USAGE + '\n'); process.exit(2); };

const argv = process.argv.slice(2), [verb, ...rest] = argv;

// Step 0 of every call: where the output goes.
const t = outputTarget();
if (!t.ok) {
  const line = outputCutLine(t.where, argv).replace('./osgk ', 'govkit ') + '\n';
  try { writeSync(1, line); } catch { /* the reader is gone */ }
  if (!samePlace(1, 2)) try { writeSync(2, line); } catch { /* ignore */ }
  process.exit(1);
}

if (verb === 'help' || verb === '--help' || verb === '-h') { process.stdout.write(USAGE + '\n'); process.exit(0); }
const VERBS = ['next', 'start', 'route', 'open', 'hand', 'follow-up', 'status'];
if (!VERBS.includes(verb)) usage(verb ? `unknown command "${verb}"${didYouMean(verb, [...VERBS, 'help'])}` : '');

const flags = {}, pos = [];
for (let i = 0; i < rest.length; i++) {
  const x = rest[i];
  if (VALUE.includes(x)) { if (rest[i + 1] === undefined) usage(`${x} needs a value`); flags[x.slice(2)] = rest[++i]; }
  else if (SWITCH.includes(x)) flags[x.slice(2)] = true;
  else if (x.startsWith('--')) usage(`unknown option ${x}${didYouMean(x, [...VALUE, ...SWITCH])}`);
  else pos.push(x);
}
const waiting = verb === 'hand' && pos[0] === 'wait';
if (verb === 'follow-up' && !FOLLOW[pos[0]]) usage(`follow-up takes add, set, list or show${pos[0] ? `, not ${pos[0]}` : ''}`);
const allowed = verb === 'follow-up' ? FOLLOW[pos[0]].opts : {next: ['plan'], start: ['plan', 'request', 'request-file', 'fresh'], route: ['plan', 'owner', 'check'], open: ['item'], hand: waiting ? ['timeout'] : ['plan', 'unit', 'questions', 'tasks'], status: []}[verb];
for (const k of Object.keys(flags)) if (!allowed.includes(k)) usage(`--${k} is not an option of ${verb}`);
if (flags.request !== undefined && flags['request-file'] !== undefined) usage('give --request or --request-file, not both');
const need = verb === 'follow-up' ? [FOLLOW[pos[0]].pos, FOLLOW[pos[0]].pos] : {next: [0, 1], start: [2, 2], route: [3, Infinity], open: [2, 2], hand: [waiting ? 2 : 1, waiting ? 2 : 1], status: [0, 0]}[verb];
if (verb === 'hand' && !waiting && flags.unit === undefined) usage('hand needs --unit <unit>');
if (waiting && flags.timeout !== undefined && !/^\d+$/.test(flags.timeout)) usage('--timeout takes a number of seconds');
if (verb === 'open' && flags.item === undefined) usage('open needs --item <id>');
if (pos.length < need[0] || pos.length > need[1] || (verb === 'next' && !pos.length && flags.plan === undefined)) usage();

try {
  const cwd = process.cwd(), top = git(cwd, ['rev-parse', '--show-toplevel'], {soft: true})?.trim();
  if (!top) throw new Refusal('not-a-checkout (stop): this folder is not inside a git checkout. Nothing was written or committed.');
  const ctx = {repo: top, cwd, env: process.env, kitRoot, launcher: launcherFor(process.env)};
  let r;
  if (verb === 'next') r = next(ctx, {capability: pos[0], plan: flags.plan});
  else if (verb === 'start') r = start(ctx, {action: pos[0], capability: pos[1], plan: flags.plan, request: flags.request, requestFile: flags['request-file'], fresh: flags.fresh === true});
  else if (verb === 'hand' && waiting) r = handWait(ctx, {id: pos[1], ...(flags.timeout !== undefined ? {timeout: Number(flags.timeout)} : {})});
  else if (verb === 'hand') r = hand(ctx, {capability: pos[0], plan: flags.plan, unit: flags.unit, questions: flags.questions, tasks: flags.tasks});
  else if (verb === 'status') r = status(ctx);
  else if (verb === 'open') r = open(ctx, {capability: pos[0], plan: pos[1], item: flags.item});
  else if (verb === 'follow-up' && pos[0] === 'add') r = addFollowUp(ctx, {for: flags.for, summary: flags.summary, why: flags.why, seen: flags.seen, approach: flags.approach, notChecked: flags['not-checked'], seenIn: flags['seen-in'], owner: flags.owner});
  else if (verb === 'follow-up' && pos[0] === 'set') r = setFollowUp(ctx, {id: pos[1], status: pos[2], owner: flags.owner, item: flags.item, for: flags.for});
  else if (verb === 'follow-up' && pos[0] === 'list') r = listFollowUps(ctx, {for: flags.for, status: flags.status, plan: flags.plan});
  else if (verb === 'follow-up') r = showFollowUp(ctx, {id: pos[1]});
  else r = route(ctx, {action: pos[0], capability: pos[1], plan: flags.plan, route: pos.slice(2).join(' '), owner: flags.owner, check: flags.check === true});
  process.stdout.write(r.output);
} catch (e) {
  if (e instanceof Refusal) { process.stderr.write(e.message + '\n'); process.exitCode = e.exit; }
  else { process.stderr.write(`failed (stop): ${String(e?.message ?? e).split('\n')[0]}\n`); process.exitCode = 1; }
}
