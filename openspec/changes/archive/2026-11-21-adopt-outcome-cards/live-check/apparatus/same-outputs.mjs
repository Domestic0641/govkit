// Renders, with fixed slots, the start, part and route outputs of the four planning actions in one delivery mode, and writes
// them to a folder ("make") or compares them with a folder made earlier ("check"). Live-check §4, check 6.
// Usage: node same-outputs.mjs make  --kit <K> --mode <mode> --out <dir>
//        node same-outputs.mjs check --kit <K> --mode <mode> --against <dir>
// The route output is the refusal a route gives when the session has read nothing (`card-not-read`). No model, no session, no git.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';

const args = process.argv.slice(2), cmd = args[0];
const opt = n => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : null; };
const kit = resolve(opt('kit') ?? ''), mode = opt('mode') ?? 'parts', dir = opt(cmd === 'make' ? 'out' : 'against');
if (!['make', 'check'].includes(cmd) || !opt('kit') || !dir) { console.error('usage: same-outputs.mjs make --kit <K> --mode <mode> --out <dir> | check --kit <K> --mode <mode> --against <dir>'); process.exit(2); }
const imp = f => import(pathToFileURL(join(kit, f)).href);
const {load} = await imp('bin/lib/framework.mjs'), {renderCard, renderSteps} = await imp('bin/lib/render.mjs');
const {deliver, partOf, cardCheck, writeRulesRequest, deliverSteps, stepsText, stepOf, unitList, renderUnitPart} = await imp('bin/lib/delivery.mjs');
const {runBlock, decidedOptions, fillSlots} = await imp('bin/lib/action-start.mjs');
const {routesOf} = await imp('bin/action.mjs');
const {requestDir} = await imp('bin/lib/session-adapter.mjs');

const ACTIONS = ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose'];
const doc = load(kit), tmp = mkdtempSync(join(tmpdir(), 'same-outputs-')), env = {...process.env, TMPDIR: tmp};
const out = {};
try {
  for (const action of ACTIONS) {
    const a = doc.actions.find(x => x.id === action), ref = `fixed-${action}`, slug = 'fixed-idea';
    const facts = Object.fromEntries(doc.facts.map(f => [f.id, `FIXED SLOT ${f.id}`]));
    const routes = routesOf(a), dec = decidedOptions(routes), fill = t => fillSlots(t, {openItemsText: 'FIXED SLOT open items', facts});
    const rb = line => runBlock({action, slug, label: {mode: 'GOVERNED', target: `idea ${slug}`, action}, replaced: 'no label', reference: ref, date: '2000-01-01', base: 'fixedbase', primary: '/fixed/primary', routes, decidedOptions: dec, deliveryLine: line});
    if (mode === 'steps') {
      const r = renderSteps(doc, action, join(kit, 'templates'), {given: [], full: false});
      const d = deliverSteps({reference: ref, action, steps: r.steps.length, env, make: line => stepsText(fill(r.outline).replace('<!-- slot: run block -->', () => rb(line)), r.steps.map(fill))});
      out[`${action}/start.txt`] = d.output;
      const list = unitList(d.text);
      for (const u of list.slice(1)) for (let k = 1; k <= u.bodies.length; k++) out[`${action}/step-${u.step}${u.bodies.length > 1 ? `-part-${k}` : ''}.txt`] = renderUnitPart(u, u.bodies, k, action);
      if (list.length > 2) { const x = stepOf({reference: ref, action, n: 2, entries: [], env}); out[`${action}/step-2-refused.txt`] = x.refused ?? 'accepted'; }
    } else {
      const cited = [], card = fill(renderCard(doc, action, join(kit, 'templates'), {given: [], full: false, mode, cited}));
      const d = deliver({reference: ref, action, make: line => card.replace('<!-- slot: run block -->', () => rb(line)), env});
      if (mode === 'harness') {   // the request the start leaves (mode harness): its ids and its text
        const name = writeRulesRequest(ref, d.name, doc, cited, env), dirR = requestDir(ref, env);
        out[`${action}/rules-request.txt`] = name ? `${name}\n` + readFileSync(join(dirR, name), 'utf8') : 'none';
      }
      out[`${action}/start.txt`] = d.output;
      for (let n = 1; n <= d.parts; n++) out[`${action}/part-${n}.txt`] = partOf(ref, n, action, env);
    }
    const cc = cardCheck({reference: ref, action, slug, entries: [], env});
    out[`${action}/route.txt`] = cc.ok ? 'ok' : cc.message;
  }
} finally { rmSync(tmp, {recursive: true, force: true}); }

if (cmd === 'make') {
  for (const [f, t] of Object.entries(out)) { mkdirSync(join(dir, f, '..'), {recursive: true}); writeFileSync(join(dir, f), t); }
  console.log(`made ${Object.keys(out).length} files in ${dir} (mode ${mode})`);
} else {
  const have = []; for (const a of ACTIONS) { try { for (const f of readdirSync(join(dir, a))) have.push(`${a}/${f}`); } catch {} }
  const names = [...new Set([...Object.keys(out), ...have])].sort(), bad = [];
  for (const f of names) {
    let was = null; try { was = readFileSync(join(dir, f), 'utf8'); } catch {}
    if (was !== out[f]) bad.push(`${f}: ${was === null ? 'not in the baseline' : out[f] === undefined ? 'not rendered now' : 'differs'}`);
  }
  if (bad.length) { console.log(bad.join('\n')); console.log(`${bad.length} of ${names.length} differ (mode ${mode})`); process.exit(1); }
  console.log(`same: ${names.length} files (mode ${mode})`);
}
