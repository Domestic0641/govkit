// The action commands' skeleton (C3b design D1, D2): `osgk <action> [<idea slug>]` starts or re-enters one of the four planning
// actions in the calling session; `osgk <action> --part <n>` prints one part of the card last made for this session. Everything
// specific to an action comes from framework.md. Names no harness: the session adapter does that.
// Usage: node bin/action.mjs <action> [<idea slug>] [--full] | <action> --part <n>
// Exit codes: 0 done; 1 refused (one line: code (recovery class): what and how to fix); 2 bad usage.
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {load} from './lib/framework.mjs';
import {renderCard} from './lib/render.mjs';
import {caller, currentState, isReady, store} from './lib/session-adapter.mjs';
import {labelText, sessionName} from './lib/label.mjs';
import {givenFromFile} from './lib/given.mjs';
import {deliver, partOf} from './lib/delivery.mjs';
import {ACTIONS, labelCheck, admit, plannerLookup} from './lib/admission.mjs';
import {runBlock, decidedOptions, openItems, factSlots, fillSlots, baseOf, qualifiedDefault} from './lib/action-start.mjs';
import {findSessions} from './session.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
const USAGE = 'usage: osgk <action> [<idea slug>] [--full] | <action> --part <n> | <action> --route "<route name>" [--decided <step>=<answer> …] [--change <name>]';
export class Refusal extends Error { constructor(line, code = 1) { super(line); this.exit = code; } }
const today = () => new Date().toISOString().slice(0, 10);

// The routes of an action as the card lists them: F's routes, and the two preamble routes when the action has none of its own.
export function routesOf(a) {
  const rs = [...a.routes];
  if (!rs.some(r => r.kind === 'blocked')) rs.push({name: 'blocked', kind: 'blocked', to: 'review.dispose', decided: []});
  if (!rs.some(r => r.name === 'findings')) rs.push({name: 'findings', kind: 're-route', to: 'review.dispose', decided: []});
  return rs;
}

// A start (D2). opts: {action, slug, full, cwd, env, me, find}. Returns {output, delivery, label, replaced}.
export function start({action, slug, full = false, cwd = process.cwd(), env = process.env, me = caller(env), find = t => findSessions(t, cwd, me)}) {
  // 1. the caller
  if (!me.reference) throw new Refusal(`no-session (stop): ${action} runs inside an agent session, because an action needs a label and a label needs a session. To print a card outside a session use node bin/render.mjs ${action}.`);
  const doc = load(KIT), a = doc.actions.find(x => x.id === action), target = `idea ${slug}`;
  const {state} = currentState(me, env), label = state?.label ?? null;
  // 2. the label check
  const lc = labelCheck(label, {action, target});
  if (!lc.ok) throw new Refusal(lc.message);
  // 3. admission
  const worked = label?.mode === 'GOVERNED' && label.target === target;
  const ad = admit({cwd, action, slug, contextField: a.fields.Context, worked});
  if (!ad.ok) throw new Refusal(ad.message);
  // 4. the planner-session lookup
  const pl = plannerLookup(target, me.reference, find);
  if (!pl.ok) throw new Refusal(pl.message);
  // 5. the label
  if (!isReady(me.reference, env)) throw new Refusal('session-store-missing (stop): the session has no label store loaded (no ready file); start the session in a project where the kit is installed');
  const next = {mode: 'GOVERNED', target, action}, profile = state?.profile ?? (String(a.fields.Profile ?? '').trim() || 'planner');
  const name = sessionName(next, profile);
  const {warning} = store(me, {label: next, profile, startedBy: state?.startedBy ?? null, name}, {name, env});
  // 6. the helpers
  const repo = ad.place.primary, def = qualifiedDefault(repo), base = baseOf(repo, def.ref);
  const held = givenFromFile(me.file);
  const heldIds = full ? [] : Object.keys(held.rules).filter(id => held.rules[id] === 'held' && doc.rules.some(r => r.id === id));
  const oi = openItems(repo, {action, slug, defaultRef: def.ref});
  const facts = factSlots(repo, {action, slug, env, defaultRef: def.ref});
  // 7. the card
  const card = fillSlots(renderCard(doc, action, join(KIT, 'templates'), {given: heldIds, full}), {openItemsText: oi.text, facts});
  const routes = routesOf(a), dec = decidedOptions(routes);
  const make = line => card.replace('<!-- slot: run block -->', runBlock({action, slug, label: next, replaced: label ? labelText(label).replace(/\n/g, ' · ') : 'no label', reference: me.reference, date: today(), base, primary: repo, routes, decidedOptions: dec, deliveryLine: line}));
  const d = deliver({reference: me.reference, action, make, env});
  const pre = [`label replaced: ${label ? labelText(label).replace(/\n/g, ' · ') : 'no label'}`, ...(warning ? [warning] : []), ...(def.note ? [def.note] : []), ...(held.note && !full ? [held.note] : [])];
  return {output: `${pre.join('\n')}\n${d.output}`, delivery: d, label: next, replaced: label, held: heldIds, openItems: oi, facts};
}

export function main(argv, env = process.env) {
  const [action, ...rest] = argv;
  if (!action || action === 'help' || action === '--help') return {out: USAGE};
  if (!ACTIONS.includes(action)) throw new Refusal(`not-built (stop): osgk ${action} is not built yet.`);
  const pi = rest.indexOf('--part');
  if (pi >= 0) {
    const n = Number(rest[pi + 1]);
    if (!Number.isInteger(n) || n < 1) throw new Refusal(`--part needs a part number\n${USAGE}`, 2);
    const me = caller(env);
    if (!me.reference) throw new Refusal('no-session (stop): a card\'s parts belong to the session that made it; run this inside that session.');
    try { return {out: partOf(me.reference, n, action, env)}; } catch (e) { throw new Refusal(`no-part (stop): ${e.message}`); }
  }
  if (rest.includes('--route')) throw new Refusal(`not-built (stop): a route of ${action} is not built yet.`);
  const unknown = rest.find(x => x.startsWith('--') && x !== '--full');
  if (unknown) throw new Refusal(`unknown option "${unknown}"\n${USAGE}`, 2);
  const slugs = rest.filter(x => !x.startsWith('--'));
  if (slugs.length !== 1) throw new Refusal(`${action} needs one idea slug\n${USAGE}`, 2);
  return {out: start({action, slug: slugs[0], full: rest.includes('--full'), env}).output};
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  try { process.stdout.write(main(process.argv.slice(2)).out.replace(/\n?$/, '\n')); }
  catch (e) { if (e instanceof Refusal) { console.error(e.message); process.exit(e.exit); } console.error(`failed (stop): ${e.message.split('\n')[0]}`); process.exit(1); }
}
