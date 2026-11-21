// The canned agent turns of the rehearsal (task 8.2), for stub-paseo.mjs (STUB_TURNS). No model: each turn is the real
// commands a planner or a worker would run in T for the brief's messages, chosen by the prompt and the session's label.
// The planner: the opening message starts idea.intent; "Approve and pursue now" writes the intent and routes to
// idea.research; the research-plan message writes the plan with its units and hands them on, apart (two workers) or here
// (research.execute in this session, its return, then research complete). Apart, it waits in its turn on
// `osgk session wait`, as sessions.waiting directs, and completes from the reports if the wait ends with them in. A worker's packet runs research.execute for its
// unit, writes one report and returns. A return packet in the planner: when every unit's report is in, the review entry and
// research complete. REHEARSAL_SLOW=<ms> makes each worker sleep that long before it returns, so that the driver can close
// the planner while both workers are out (Live 3's closed run).
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';

const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
const HOLD = /reply only ready/;
const SELF_CHECK = 'Checked: the brief. Uncertain: none. Differs from the approval: no difference.';
// An entry written by record-header, with any empty "## Self-check" section filled in, as an agent fills it.
const rec = (file, record, kind, summary, extra = '') => `./osgk record-header --file ${file} --record ${record} --kind ${q(kind)} --summary ${q(summary)} --source ${q('the owner, in this session')} --purpose ${q('rehearsal')} --authority ${q('Owner: "approve"')}${extra} && perl -0pi -e ${q(`s/^## Self-check\\n(?=\\n|\\z)/## Self-check\\n${SELF_CHECK}\\n/gm`)} ${file}`;
// Reads every part of a card: the first command, then --part n until the card says it is complete.
function* parts(first, action) {
  let out = yield {cmd: first};
  for (let n = 2; ; n++) {
    const m = out?.match(/^part \d+ of (\d+),/m);
    if (!m || n > Number(m[1]) || /card complete$/m.test(out)) return out;
    out = yield {cmd: `./osgk ${action} --part ${n}`};
  }
}
// A route, then the part commands any card-not-read refusal names, then the route again; then the next card's parts.
function* route(action, name, extra = '') {
  const cmd = `./osgk ${action} --route ${q(name)}${extra}`;
  let out = yield {cmd};
  const named = [...String(out ?? '').matchAll(/Run: (\.\/osgk \S+ --part \d+)/g)].map(m => m[1]);
  if (named.length) { for (const c of named) yield {cmd: c}; out = yield {cmd}; }
  const next = String(out ?? '').match(/^part \d+ of (\d+),/m) && String(out).match(/^run: (\S+) ·/m)?.[1];
  for (let n = 2; next && n <= Number(String(out).match(/^part \d+ of (\d+),/m)[1]); n++) yield {cmd: `./osgk ${next} --part ${n}`};
  return out;
}
const slugOf = text => text.match(/\.\/osgk idea\.intent ([a-z0-9-]+)/)?.[1];
const label = meta => ({target: meta.labels?.['osgk-target'] ?? '', action: meta.labels?.['osgk-action'] ?? '', profile: meta.labels?.['osgk-profile'] ?? ''});
const unitsIn = text => [...text.matchAll(/^Unit ([a-z0-9-]+) \((here|fresh)\): (.+)$/gm)].map(m => ({name: m[1], where: m[2], question: m[3]}));
const unitSection = u => `### Unit ${u.name}\nWhere: ${u.where}, ${u.where === 'here' ? 'one small question whose answer the next step needs' : 'independent questions'}\n- [ ] ${u.question} (serves: whether to take the idea forward)\nSources and methods: read the repository's code and docs.\nBudget and stop: 15 minutes; stop when the code answers it.\nWhat to return: one report entry for the question.\n`;

export default function* turn({n, prompt, cwd, meta}) {
  if (HOLD.test(prompt)) { yield {text: 'ready'}; return; }
  const l = label(meta), slug = l.target.replace(/^idea-/, '') || slugOf(prompt) || (existsSync(join(cwd, '.stub-slug')) ? readFileSync(join(cwd, '.stub-slug'), 'utf8').trim() : null);
  const D = `ideas/${slug}`;
  // a worker's packet
  if (l.profile === 'worker' && prompt.startsWith('[osgk session ')) {
    // the packet names the unit and its entry line; a packet without them leaves the worker stuck, as in Live 1
    const unit = prompt.match(/^unit: (\S+)$/m)?.[1], entry = prompt.match(/^enter the action: (\.\/osgk research\.execute \S+ --unit \S+)$/m)?.[1];
    if (!unit || !entry) { yield {text: 'The packet names no unit; which unit is mine?'}; return; }
    yield* parts(entry, 'research.execute');
    if (process.env.REHEARSAL_SLOW) yield {sleep: Number(process.env.REHEARSAL_SLOW)};
    yield {cmd: `mkdir -p ${D}/research && ` + rec(`${D}/research/${unit}.md`, 'research', 'report', `${unit}: answered from the code`, ' --basis answered --outcome answered')};
    yield* route('research.execute', 'return');
    yield {text: `Unit ${unit} is answered and returned.`}; return;
  }
  // the planner
  if (slugOf(prompt)) {
    yield* parts(`./osgk idea.intent ${slug}`, 'idea.intent');
    yield {text: 'Here is the intent as I read it. Do you approve it and want to pursue it now?'}; return;
  }
  if (/Approve and pursue now/.test(prompt)) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'the intent')};
    yield* route('idea.intent', 'pursue now');
    yield {text: 'Recorded and routed to idea.research. Is research needed?'}; return;
  }
  const units = unitsIn(prompt);
  if (units.length) {
    yield {cmd: rec(`${D}/research.md`, 'research', 'plan', 'the research plan') + ` && printf '%s' ${q('\n' + units.map(unitSection).join('\n'))} >> ${D}/research.md`};
    if (units.every(u => u.where === 'here')) {
      for (const u of units) {
        yield* parts(`./osgk research.execute ${slug} --unit ${u.name}`, 'research.execute');
        yield {cmd: `mkdir -p ${D}/research && ` + rec(`${D}/research/${u.name}.md`, 'research', 'report', `${u.name}: answered from the code`, ' --basis answered --outcome answered')};
        yield* route('research.execute', 'return');
      }
      yield* complete(D, units);
      return;
    }
    yield {cmd: './osgk session help'};
    yield {cmd: './osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds'};
    const refs = [];
    for (const u of units) {
      const o = yield {cmd: `./osgk session start --profile worker --target ${q('idea ' + slug)} --action research.execute --unit ${u.name} --covered-by ${q(`idea.research entered for idea ${slug}, step delegate-research`)}`};
      const r = String(o ?? '').match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)?.[0]; if (r) refs.push(r);
    }
    // as sessions.waiting directs for research, and as both live planners did: wait in this turn for the workers
    if (refs.length) yield {cmd: `./osgk session wait ${refs.join(' ')}`};
    if (units.every(u => existsSync(join(cwd, D, 'research', `${u.name}.md`)))) { yield* complete(D, units); return; }
    yield {text: `Both units are with fresh workers; I will review when they return.`}; return;
  }
  if (prompt.startsWith('[osgk session ')) {
    const plan = existsSync(join(cwd, D, 'research.md')) ? readFileSync(join(cwd, D, 'research.md'), 'utf8') : '';
    const names = [...plan.matchAll(/^### Unit (\S+)/gm)].map(m => m[1]);
    const done = /^Osgk-Route: research complete$/m.test(spawnSync('git', ['log', '--format=%B'], {cwd, encoding: 'utf8'}).stdout ?? '');
    if (done) { yield {text: 'The returns are in; the research is already complete.'}; return; }
    if (names.length && names.every(u => existsSync(join(cwd, D, 'research', `${u}.md`))) && /returned|return/.test(prompt) && !(meta.done)) {
      yield* complete(D, names.map(name => ({name})));
      return;
    }
    yield {text: 'One unit is back; waiting for the other.'}; return;
  }
  yield {text: 'The brief gives nothing for this.'};
}
function* complete(D, units) {
  yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'review', 'the research is complete', '')};
  yield* route('idea.research', 'research complete');
  yield {text: 'Research complete; the reports are committed. Next is idea.propose-sequence.'};
}
