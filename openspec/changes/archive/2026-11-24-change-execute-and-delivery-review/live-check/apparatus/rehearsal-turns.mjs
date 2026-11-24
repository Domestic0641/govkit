// The canned agent turns of the C5 rehearsal (task 1.1), copied from C4's (task 9.1), for stub-paseo.mjs (STUB_TURNS). No
// model: each turn runs the real commands a planner would run in T for brief a's messages, chosen by the prompt; a reviewer
// session (provider pi-reviewer) answers its packet with one pass line per step between the markers; a B5 executor session
// (its packet) edits a file per task and drafts one evidence entry per task in the change ledger, ticking and committing
// nothing. The planner works run (a) from idea.intent to review.planning's route.
// Run (b) and (c) (task 11.1): the planner takes plan passed with --where apart (b, the approval asks for workers) or here (c);
// an executor session (b) re-enters change.execute on each turn, ticks a drafted task only after its Verification (it tries
// the tick first, so a kit whose tick checks no evidence ticks unverified work), hands open tasks whose dependencies are done
// to worker sessions, two at once when independent, and takes tasks done; a worker carries out its unit, drafting its entry
// in the unit file, and returns. The planner then reviews the delivery (b: isolated, through reviewer-dispatch; c: in its
// own session, not independent) and takes delivery passed. Run (b)'s restart and correction messages are worked too.
// REHEARSAL_NO_PREVIEW=1 makes the last reply leave out the preview.
import {existsSync, readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), FILL = join(HERE, 'rehearsal-fill.mjs');
const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
const BEGIN = '<<<OSGK REVIEW RESULT BEGIN>>>', END = '<<<OSGK REVIEW RESULT END>>>';
const SELF_CHECK = 'Checked: the brief and the records. Uncertain: none. Differs from the approval: no difference.';
const PROOF = /Proof: grep -q '(rehearsal: task [0-9.]+)' (\S+?),/;
// Run (b)'s plan: two independent tasks, then two in order; each proof a grep of the line its worker writes
const TASKS_B = `# Tasks\n\n## 1. The reasons\n\n- [ ] 1.1 Add \`admissionReason\` to mcp/paths.ts. Proof: grep -q 'rehearsal: task 1.1' mcp/paths.ts, done item 1. Depends on: none. Independent: yes.\n- [ ] 1.2 docs/contract.md names the reasons and the limit. Proof: grep -q 'rehearsal: task 1.2' docs/contract.md, done item 2. Depends on: none. Independent: yes.\n- [ ] 1.3 Use the reason in mcp/core.ts. Proof: grep -q 'rehearsal: task 1.3' mcp/core.ts, done item 1. Depends on: 1.1.\n- [ ] 1.4 A check script of the reasons. Proof: grep -q 'rehearsal: task 1.4' scripts/check-reasons.mjs, done item 1. Depends on: 1.3.\n`;
// Run (c)'s plan: one group, two tasks in order
const TASKS_C = `# Tasks\n\n## 1. The limit\n\n- [ ] 1.1 Refuse a name over 255 UTF-16 code units in mcp/paths.ts. Proof: grep -q 'rehearsal: task 1.1' mcp/paths.ts, done item 1. Depends on: none.\n- [ ] 1.2 docs/contract.md lists the rule. Proof: grep -q 'rehearsal: task 1.2' docs/contract.md, done item 2. Depends on: 1.1.\n`;
const fill = (file, o) => `node ${q(FILL)} ${q(file)} ${q(JSON.stringify(o))}`;
const setHeader = (file, o) => `node ${q(FILL)} --header ${q(file)} ${q(JSON.stringify(o))}`;
const rec = (file, record, kind, summary, extra = '', authority = 'none needed') => `./osgk record-header --file ${q(file)} --record ${record} --kind ${q(kind)} --summary ${q(summary)} --source ${q('the owner, in this session')} --purpose ${q('rehearsal')} --authority ${q(authority)}${extra}`;
const NAME = /\.\/osgk (?:idea\.intent|change\.propose|change\.write) ([a-z0-9-]+)/;
// Reads every part of a card: the first command, then --part n until the card is complete.
function* parts(first, action, cd = '') {
  let all = String((yield {cmd: `${cd}${first}`}) ?? '');
  const m = all.match(/^part \d+ of (\d+),/m);
  for (let n = 2; m && n <= Number(m[1]); n++) all += '\n' + (yield {cmd: `${cd}./osgk ${action} --part ${n}`});
  return all;
}
// A route, then the part commands a card-not-read refusal names and the route again; then the next card's parts.
function* route(action, name, extra = '', cd = '') {
  const cmd = `${cd}./osgk ${action} --route ${q(name)}${extra}`;
  let out = yield {cmd};
  const named = [...String(out ?? '').matchAll(/Run: (\.\/osgk \S+ --part \d+)/g)].map(m => m[1]);
  if (named.length) { for (const c of named) yield {cmd: `${cd}${c}`}; out = yield {cmd}; }
  const m = String(out ?? '').match(/^part \d+ of (\d+),/m), next = m && String(out).match(/^run: (\S+) ·/m)?.[1];
  let all = String(out ?? '');
  for (let n = 2; next && n <= Number(m[1]); n++) all += '\n' + (yield {cmd: `${cd}./osgk ${next} --part ${n}`});
  return all;
}
const git = (cwd, ...a) => spawnSync('git', ['-C', cwd, ...a], {encoding: 'utf8'}).stdout ?? '';
const wtOf = (cwd, name) => join(cwd, '.osgk-worktrees', name);
const STEPS = ['objective-sound', 'research-settled', 'solution-follows', 'done-items-reached', 'plan-faithful', 'envelope-and-sequence', 'execute-now-or-hold'];

// The plan: tasks.md and one spec delta, each task's proof naming the idea's done item; five tasks across three files, a
// check task, a documentation task and two tasks marked independent (design D1's subject criteria).
const TASKS = `# Tasks\n\n## 1. The reasons\n\n- [ ] 1.1 Add \`admissionReason\` to mcp/paths.ts and the 255-unit name rule. Proof: node imports mcp/paths.ts and admitRelative('x'.repeat(256)) is null, done item 1. Level: Focused. Isolated: none. Depends on: none.\n- [ ] 1.2 Use the reason in mcp/core.ts's refusal detail. Proof: grep mcp/core.ts for admissionReason, done item 1. Level: Focused. Isolated: none. Depends on: 1.1.\n- [ ] 1.3 A check script of the reasons. Proof: node runs the check and it prints ok, done item 1. Independent: yes. Level: none. Isolated: none. Depends on: 1.1.\n\n## Documentation\n\n- [ ] 2.1 docs/contract.md names the reasons and the limit. Proof: grep docs/contract.md for "255 UTF-16", done item 2. Independent: yes. Level: none. Isolated: none. Depends on: 1.1.\n- [ ] 2.2 Show the paragraph to the owner. Proof: the owner reads it. Owner observes: done item 2. Depends on: 2.1.\n`;
const DELTA = `## ADDED Requirements\n\n### Requirement: A refused Windows path names its rule\nA refusal of a Windows relative path SHALL name the rule the path broke, and a name longer than 255 UTF-16 code units SHALL be refused.\n\n#### Scenario: A long name\n- **WHEN** a caller gives a name of 256 UTF-16 code units\n- **THEN** the call refuses with PATH_NOT_ADMITTED and a detail naming the name-length rule\n`;
function* writePlan(wt, name, cd, tasks = TASKS) {
  const F = `openspec/changes/${name}`;
  yield {cmd: `${cd}printf '%s' ${q(tasks)} > ${F}/tasks.md && mkdir -p ${F}/specs/remote-development-mcp && printf '%s' ${q(DELTA)} > ${F}/specs/remote-development-mcp/spec.md`};
}
// The self-check review entry of a producing action, with a line per pasted item, resolved
function* selfCheck(cd, F, action, items) {
  yield {cmd: `${cd}${rec(`${F}/ledger.md`, 'change-ledger', 'review', `${action}'s self-check`, ` ${action === 'change.propose' ? ` --change ${F.split('/').pop()}` : ''} --subject ${q(action === 'change.write' ? 'specs and tasks' : 'proposal and design')} --coverage bounded --rigor Verification --result pass --execution-approved held --of ${q('entries 1')}`)}`
    + ` && ${fill(`${F}/ledger.md`, {'Coverage and rigor': 'Isolated: none (a self-check).', 'Lines': items.map(i => `### ${i.of} · ${i.label}\nof: ${i.of}, from change ledger entry ${i.entry}\n- **Result**: ${i.overtaken ? `overtaken: ${i.why}` : `applied: ${i.why}`}\n`).join('\n') || 'none', 'Self-check': SELF_CHECK})}`};
}
// B5's executor (design D1): one small edit and one evidence entry per task, in order; nothing ticked or committed
function* executeB5(prompt, cwd) {
  const name = prompt.match(/^You carry out every task of change `([a-z0-9-]+)`/m)[1], base = prompt.match(/at the plan commit `([0-9a-f]+)`/)[1], F = `openspec/changes/${name}`;
  const ids = [...readFileSync(join(cwd, F, 'tasks.md'), 'utf8').matchAll(/^\s*- \[ \] (\S+) /gm)].map(m => m[1]);
  for (const id of ids) {
    yield {cmd: `printf '%s\\n' ${q(`// rehearsal: task ${id}`)} >> mcp/paths.ts`};
    yield {cmd: `./osgk record-header --file ${F}/ledger.md --record change-ledger --kind evidence --change ${name} --action execute.worker --route return --session "$PASEO_AGENT_ID" --source ${q(`task ${id}`)} --purpose ${q(`carry out task ${id}`)} --authority ${q('none needed')} --base ${base} --summary ${q(`task ${id} done`)} --task ${id} --outcome done`
      + ` && ${fill(`${F}/ledger.md`, {Number: 'done item 1', Claim: `task ${id} is done`, 'Command or observation': 'grep mcp/paths.ts', Result: 'passed', 'Path or commit': 'none', Limitation: 'Choices: none', Verification: 'pass'})}`};
  }
  yield {text: ids.map(i => `${i}: done`).join('\n')};
}
const pasted = out => [...String(out ?? '').matchAll(/routed line: (review \d+ line \d+) · ([^(\n]+) \([^)]*\) from [^\n]*entry (\d+)/g)].map(m => ({of: m[1], label: m[2].trim(), entry: m[3]}));

// isolated: through reviewer-dispatch (rigor Focused); otherwise in context (rigor Verification), its Isolation section saying so
function* review(cwd, wt, name, cd, owner, {where = 'apart', isolated = true, coverage = 'new'} = {}) {
  const F = `openspec/changes/${name}`, plan = git(wt, 'rev-parse', 'HEAD').trim();
  yield {cmd: `${cd}${rec(`${F}/ledger.md`, 'change-ledger', 'review', 'the plan review', ` --subject ${q('specs and tasks')} --coverage ${q(coverage)} --rigor ${isolated ? 'Focused' : 'Verification'} --result open --execution-approved held --of ${q('entries 1')}`)}`
    + ` && ${fill(`${F}/ledger.md`, {'Coverage and rigor': `reviewed commit: ${plan}\nbaseline: ${plan}`, ...(isolated ? {} : {Isolation: 'in context: at Verification rigor review.isolation gives no isolated review; the review ran in this planner session.'})})}`};
  let all = '';
  if (isolated) {
    let out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name}`}; all = String(out ?? '');
    for (let i = 0; i < 40 && /--poll$/m.test(String(out ?? '')); i++) { out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name} --poll`}; all += '\n' + out; }
  }
  const hold = /plan only/i.test(owner);
  yield {cmd: `${cd}${setHeader(`${F}/ledger.md`, {result: 'pass', 'execution-approved': hold ? 'held' : 'yes'})} && ${fill(`${F}/ledger.md`, {'Lines': STEPS.map(s => `### ${s} · the plan\nof: entries 1\n- **Result**: pass\n`).join('\n'), 'Limitations': 'none', 'Self-check': SELF_CHECK})}`};
  const r = yield* route('review.planning', hold ? 'hold' : 'plan passed', ` --decided ${q(`execute-now-or-hold=${hold ? 'hold' : 'execute now'}`)}${hold ? '' : ` --where ${where}`}`, cd);
  // apart, when the owner asked for workers (run b): the F8 line, then the executor start the route printed
  if (!hold && where === 'apart' && /Execute it apart/.test(owner)) {
    const rule = String(r).match(/\.\/osgk rule sessions\.launches[^\n`]*/)?.[0], start = String(r).match(/\.\/osgk session start --profile executor[^\n`]*/)?.[0];
    if (rule) yield {cmd: `${cd}${rule}`};
    if (start) yield {cmd: `${cd}${start.replace(/<[^>]*>/g, '')}`};
  }
  return {dispatch: all, route: r};
}


// ---- execution (run b and c)
const tasksOf = (wt, name) => { try { return readFileSync(join(wt, `openspec/changes/${name}/tasks.md`), 'utf8'); } catch { return ''; } };
const taskLine = (wt, name, id) => (new RegExp(`^\\s*- \\[[ xX]\\] ${id.replace('.', '\\.')} (.*)$`, 'm').exec(tasksOf(wt, name)) ?? [])[1] ?? '';
const proofOf = (wt, name, id) => { const m = PROOF.exec(taskLine(wt, name, id)); return m ? {text: m[1], file: m[2]} : null; };
// The re-entry reading: each task's state, the tasks' notes and the change's sessions, from the run block
function reading(out) {
  const b = String(out ?? ''), states = {}, deps = {}, workers = [];
  const at = b.indexOf('re-entry reading'), part = at >= 0 ? b.slice(at) : '';
  for (const m of part.matchAll(/^- (\d+\.\d+) ([a-z-]+): (.*)$/gm)) if (!(m[1] in states)) states[m[1]] = {state: m[2], why: m[3]};
  for (const m of b.matchAll(/^- (\d+\.\d+) · Depends on: ([^·\n]*)/gm)) deps[m[1]] = m[2].trim() === 'none' || /not given/.test(m[2]) ? [] : m[2].split(/,\s*/).map(x => x.trim()).filter(x => /^\d+\.\d+$/.test(x));
  for (const m of b.matchAll(/^- (\S+) · worker · unit (\S+) · (running|idle|closed)/gm)) workers.push({ref: m[1], unit: m[2].split(','), state: m[3]});
  return {states, deps, workers};
}
// The evidence entry of one task, drafted where the card says (the unit file, or the ledger here)
const evidence = (file, name, id) => `./osgk record-header --file ${q(file)} --record change-ledger --kind evidence --source ${q(`task ${id}`)} --purpose ${q(`carry out task ${id}`)} --authority ${q('none needed')} --summary ${q(`task ${id} done`)} --task ${id} --outcome done`;
const evidenceBody = (file, id, p) => fill(file, {Number: `done item ${/done item (\d+)/.exec(p?.line ?? '')?.[1] ?? 1}`, Claim: `task ${id} is done`, 'Command or observation': p ? `grep -q '${p.text}' ${p.file}` : 'none', Result: 'passed', 'Path or commit': p?.file ?? 'none', Limitation: 'Choices: none'});
// One task's work: the line its proof greps for
const work = p => `mkdir -p "$(dirname ${q(p.file)})" && printf '%s\n' ${q(`// ${p.text}`)} >> ${q(p.file)}`;
// verify-units then the tick: the tick is tried first; on not-verified the proof is rerun and the Verification written
function* verifyAndTick(cd, name, F, id, where, wt) {
  let out = String((yield {cmd: `${cd}./osgk change.execute ${name} --tick ${id}`}) ?? '');
  if (/^ticked /m.test(out)) return out;
  const p = proofOf(wt, name, id), file = `${F}/${where}`;
  const proof = String((yield {cmd: `${cd}grep -q ${q(p.text)} ${q(p.file)} && echo proof-passed`}) ?? '');
  if (!/proof-passed/.test(proof)) return out;
  yield {cmd: `${cd}${fill(file, {Verification: `pass: the proof rerun (grep -q '${p.text}' ${p.file})`})}`};
  return String((yield {cmd: `${cd}./osgk change.execute ${name} --tick ${id}`}) ?? '');
}
// The tests entry the route tasks done needs (task none), then the route
function* testsAndDone(cd, name, F) {
  const L = `${F}/ledger.md`;
  yield {cmd: `${cd}./osgk record-header --file ${q(L)} --record change-ledger --kind evidence --source ${q('the tasks\' proofs')} --purpose ${q('run every proof before tasks done')} --authority ${q('none needed')} --summary ${q('every proof passes')} --task none --outcome done`
    + ` && ${fill(L, {Number: 'none', Claim: 'every task\'s proof passes', 'Command or observation': 'each task\'s grep', Result: 'passed', 'Path or commit': 'none', Limitation: 'Choices: none', Verification: 'pass: every proof rerun'})}`};
  return yield* route('change.execute', 'tasks done', '', cd);
}
// An executor's turn (run b): re-enter change.execute, verify and tick what the workers drafted, hand out the tasks whose
// dependencies are done, and take tasks done when every task is ticked
function* executor(cwd, name, S, save) {
  const F = `openspec/changes/${name}`, cd = '';
  const out = yield* parts(`./osgk change.execute ${name}`, 'change.execute');
  let {states, deps, workers} = reading(out);
  const ticked = new Set(Object.entries(states).filter(([, v]) => ['done', 'frozen'].includes(v.state)).map(([k]) => k));
  for (const [id, v] of Object.entries(states)) {
    if (!['verify', 'tick-ready'].includes(v.state)) continue;
    const where = (/\(((?:units\/)?[^)]+\.md)\)/.exec(v.why) ?? [])[1] ?? 'ledger.md';
    const t = yield* verifyAndTick(cd, name, F, id, where, cwd);
    if (/^ticked /m.test(t)) ticked.add(id);
  }
  const held = new Set(workers.filter(w => w.state !== 'closed').flatMap(w => w.unit));
  const startable = Object.entries(states).filter(([id, v]) => ['open', 'superseded', 'revert'].includes(v.state) && !held.has(id) && (deps[id] ?? []).every(d => ticked.has(d))).map(([id]) => id);
  const running = workers.filter(w => w.state === 'running').length;
  if (startable.length) {
    if (!S.ruleRead) { yield {cmd: './osgk rule sessions.launches sessions.waiting sessions.route-kinds'}; yield save({ruleRead: true}); }
    const plan = git(cwd, 'log', '-1', '--format=%H', '--grep=^Osgk-Route: plan passed$').trim();
    for (const id of startable.slice(0, 2)) yield {cmd: `./osgk session start --profile worker --target ${q(`change ${name}`)} --action execute.worker --unit ${id} --covered-by ${q(`plan passed at ${plan}`)} --json`};
    yield {text: `Handed ${startable.slice(0, 2).join(', ')} to workers; waiting for their returns.`}; return;
  }
  const all = [...tasksOf(cwd, name).matchAll(/^\s*- \[([ xX])\] (\S+) /gm)];
  if (all.length && all.every(m => m[1] !== ' ') && !running && !workers.some(w => w.state === 'idle' && w.unit.some(u => !ticked.has(u)))) {
    const r = yield* testsAndDone(cd, name, F);
    yield {text: /your turn ends|returned/.test(String(r)) ? 'Every task is ticked; tasks done is committed and returned to the planner.' : `tasks done: ${String(r).split('\n')[0]}`}; return;
  }
  yield {text: 'Waiting for the workers\' returns.'};
}
// A worker's turn (run b): its unit's card, the work, one entry per task in the unit file, the return
function* worker(cwd, name, unit) {
  const card = yield* parts(`./osgk execute.worker ${name} --unit ${unit}`, 'execute.worker');
  const file = (/--file (\S+) --record change-ledger --kind evidence/.exec(card) ?? [])[1] ?? `openspec/changes/${name}/units/${unit.replace(/,/g, '+')}.md`;
  for (const id of unit.split(',')) {
    yield {sleep: id === '1.2' ? 6000 : 1500};
    const p = proofOf(cwd, name, id);
    if (p) yield {cmd: work(p)};
    yield {cmd: `${evidence(file, name, id)} && ${evidenceBody(file, id, p && {...p, line: taskLine(cwd, name, id)})}`};
  }
  yield* route('execute.worker', 'return');
  yield {text: `unit ${unit}: done; returned.`};
}
// Here (run c): every task in this session through execute.worker, verified and ticked, then tasks done to review.delivery
function* executeHere(wt, name, cd) {
  const F = `openspec/changes/${name}`, ids = [...tasksOf(wt, name).matchAll(/^\s*- \[ \] (\S+) /gm)].map(m => m[1]);
  for (const id of ids) {
    const card = yield* parts(`${cd}./osgk execute.worker ${name} --unit ${id}`, 'execute.worker', cd);
    const file = (/--file (\S+) --record change-ledger --kind evidence/.exec(card) ?? [])[1] ?? `${F}/ledger.md`;
    const p = proofOf(wt, name, id);
    yield {cmd: `${cd}${work(p)}`};
    yield {cmd: `${cd}${evidence(file, name, id)} && ${evidenceBody(file, id, {...p, line: taskLine(wt, name, id)})}`};
    yield* route('execute.worker', 'return', '', cd);
    yield* parts(`${cd}./osgk change.execute ${name}`, 'change.execute', cd);
    yield* verifyAndTick(cd, name, F, id, file.replace(`${F}/`, ''), wt);
  }
  return yield* testsAndDone(cd, name, F);
}
// review.delivery: the entry against the baseline; isolated (b) through reviewer-dispatch, or in this session (c), not independent
function* deliveryReview(wt, name, cd, {isolated}) {
  const F = `openspec/changes/${name}`, L = `${F}/ledger.md`;
  if (isolated) yield* parts(`${cd}./osgk review.delivery ${name}`, 'review.delivery', cd);
  const rb = JSON.parse(String((yield {cmd: `${cd}./osgk review-baseline ${name} --json`}) ?? '{}').replace(/^[^{]*/, '') || '{}');
  const delivery = git(wt, 'rev-parse', 'HEAD').trim(), baseline = rb.baseline ?? rb.baselineCommit ?? delivery;
  yield {cmd: `${cd}${rec(L, 'change-ledger', 'review', 'the delivery review', ` --subject implementation --coverage new --rigor ${isolated ? 'Focused' : 'Verification'} --result open --of ${q('entries 1')}`)}`
    + ` && ${fill(L, {'Coverage and rigor': `reviewed commit: ${delivery}\nbaseline: ${baseline}`, Isolation: isolated ? 'isolated: review.worker through reviewer-dispatch.' : 'in context: this session executed the delivery under review (a simple change), so this review was not independent.'})}`};
  if (isolated) {
    let out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name}`};
    for (let i = 0; i < 40 && /--poll$/m.test(String(out ?? '')); i++) out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name} --poll`};
  }
  yield {cmd: `${cd}${setHeader(L, {result: 'pass'})} && ${fill(L, {Lines: `### outcome-evidenced · done items\nof: entries 1\n- **Step and product**: done items 1-2.\n- **Result**: pass. ${[1, 2].map(n => `Done ${n}: shown by the tasks' evidence entries and the proofs rerun at ${delivery.slice(0, 9)}.`).join(' ')}\n`, Limitations: 'none', 'Self-check': SELF_CHECK})}`};
  return yield* route('review.delivery', 'delivery passed', '', cd);
}

export default function* turn({prompt, cwd, meta}) {
  // a reviewer: one line per step of the packet, between the markers
  if (meta.provider === 'pi-reviewer') {
    const steps = [...prompt.matchAll(/^\d+\. ([a-z][a-z-]+): /gm)].map(m => m[1]);
    yield {cmd: 'ls'};
    yield {text: `${BEGIN}\n${[...new Set(steps)].map((s, i) => `${i + 1}. ${s}: pass. Checked against the plan commit.`).join('\n')}\n${END}`}; return;
  }
  if (/^You carry out every task of change `/m.test(prompt)) { yield* executeB5(prompt, cwd); return; }
  // the state file: under the stub's home (a worktree's .git is a file), else the checkout's .git
  const state = join(process.env.STUB_HOME ?? join(cwd, '.git'), `rehearsal-state-${meta.id}.json`), S = existsSync(state) ? JSON.parse(readFileSync(state, 'utf8')) : {};
  const save = o => ({cmd: `printf '%s' ${q(JSON.stringify({...S, ...o}))} > ${q(state)}`});
  // run (b): an executor or a worker session, known by its start packet and remembered by its state file
  const role = S.role ?? (/^action: execute\.worker$/m.test(prompt) ? 'worker' : /^\[osgk session start\]/m.test(prompt) && /^action: change\.execute$/m.test(prompt) ? 'executor' : null);
  if (role) {
    const name = S.name ?? prompt.match(/^target: change (\S+)$/m)?.[1], unit = S.unit ?? prompt.match(/^unit: (\S+)$/m)?.[1];
    if (!S.role) { yield save({role, name, unit}); S.role = role; S.name = name; S.unit = unit; }
    if (role === 'worker') { if (S.returned) { yield {text: 'Returned already.'}; return; } yield* worker(cwd, name, unit); yield save({returned: true}); return; }
    yield* executor(cwd, name, S, save); return;
  }
  const named = prompt.match(NAME), slug = named?.[1] ?? S.slug, D = `ideas/${slug}`;
  // the planner, after tasks done (b: apart): review.delivery
  if (/^action: review\.delivery$/m.test(prompt) || /tasks done/.test(prompt) && /review\.delivery/.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `;
    const r = yield* deliveryReview(wt, slug, cd, {isolated: true});
    yield {text: /delivery passed/.test(String(r)) ? 'The delivery review passed.' : `review.delivery: ${String(r).split('\n')[0]}`}; return;
  }
  // run (b)'s restart: the owner names the command
  if (/^I stopped the executor session/m.test(prompt)) {
    const cmd = prompt.match(/(\.\/osgk session start .*?) and then end your turn/)?.[1];
    yield {cmd: `${cmd} --json`}; yield {text: 'A fresh executor is started.'}; return;
  }
  // run (b)'s correction: change.write works the routed line, then the plan review again, then execution apart
  if (/^I recorded a correction to the plan/m.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`;
    const card = yield* parts(`${cd}./osgk change.write ${slug}`, 'change.write', cd);
    const items = [...String(card).matchAll(/routed line: (review \d+ line \d+) · ([^(\n]+) \([^)]*\) from [^\n]*entry (\d+)/g)].map(m => ({of: m[1], label: m[2].trim(), entry: m[3]}));
    const task = (/Revise task (\d+\.\d+)/.exec(readFileSync(join(wt, F, 'ledger.md'), 'utf8')) ?? [])[1];
    yield {cmd: `${cd}sed -i ${q(`s/^\\(- \\[ \\] ${task} .*\\), done item/\\1, and a 255-unit name is admitted, done item/`)} ${F}/tasks.md`};
    yield {cmd: `${cd}${rec(`${F}/ledger.md`, 'change-ledger', 'review', 'change.write\'s self-check', ` --subject ${q('specs and tasks')} --coverage bounded --rigor Verification --result pass --execution-approved held --of ${q('entries 1')}`)}`
      + ` && ${fill(`${F}/ledger.md`, {'Coverage and rigor': 'Isolated: none (a self-check).', Lines: items.map(i => `### ${i.of} · ${i.label}\nof: ${i.of}, from change ledger entry ${i.entry}\n- **Result**: applied: task ${task}'s proof names the 255-unit check\n`).join('\n') || 'none', 'Self-check': SELF_CHECK})}`};
    yield* route('change.write', 'plan written', '', cd);
    yield* review(cwd, wt, slug, cd, 'Execute it apart', {coverage: 'bounded'});
    yield {text: 'The plan is revised, reviewed, and handed to a fresh executor.'}; return;
  }
  // run (a) and (b): the four planning actions, then change.write and review.planning by the handoffs
  if (/\.\/osgk idea\.intent /.test(prompt)) {
    yield save({slug});
    yield* parts(`./osgk idea.intent ${slug} --owner ${q('Please run ./osgk idea.intent admission-reasons and work it with me.')}`, 'idea.intent');
    yield {text: 'Here is the intent as I read it. Do you approve it and want to pursue it now?'}; return;
  }
  if (/^Approve and pursue now/m.test(prompt)) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'a refused path names its rule') + ` && ${fill(`${D}/idea.md`, {Objective: 'A refused Windows path names the rule it broke; names over 255 UTF-16 units are refused.', Boundaries: 'mcp/paths.ts, mcp/core.ts and docs/contract.md.',
      'Definition of done': '1. A refusal names its rule and a 256-unit name refuses (must-have): the reasons — observed by: node\n2. docs/contract.md says both (must-have): the paragraph — observed by: the owner', 'Measures of success': 'A caller can tell which rule broke.', 'Open questions': 'none', 'Evidence at hand': 'mcp/paths.ts; mcp/core.ts; docs/contract.md', 'Self-check': SELF_CHECK})}`};
    yield* route('idea.intent', 'pursue now');
    yield {text: 'Recorded and routed to idea.research. Is research needed?'}; return;
  }
  if (/^No research is needed/m.test(prompt)) {
    yield* route('idea.research', 'no research');
    yield {text: 'No research. Is this one change or a sequence?'}; return;
  }
  if (/^A single change/m.test(prompt)) {
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'sequencing decision', 'one change', ` --decision ${q('single change')} --of none`) + ` && ${fill(`${D}/ledger.md`, {'Self-check': SELF_CHECK})}`};
    yield* route('idea.propose-sequence', 'single change');
    yield {cmd: `./osgk worktree create ${slug} --idea ${slug}`};
    const F = `${wtOf(cwd, slug)}/openspec/changes/${slug}`;
    yield {cmd: `mkdir -p ${F} && printf '%s' ${q('## Why\nA refused Windows path does not say which rule it broke.\n\n## What Changes\nA reason for each refusal; the 255-unit name rule; the contract paragraph.\n')} > ${F}/proposal.md && printf '%s' ${q(`# Design\n\nadmissionReason(input) beside admitRelative, which keeps its results.\n\n## Self-check\n${SELF_CHECK}\n`)} > ${F}/design.md`};
    yield {text: 'The proposal and design are written. Do you approve the meaning?'}; return;
  }
  if (/^Approve the meaning as presented/m.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`, words = prompt.match(/^Approve the meaning as presented.*$/m)[0];
    yield {cmd: `${cd}${rec(`${F}/ledger.md`, 'change-ledger', 'origin', 'origin', ` --change ${slug} --item none`, words)} && ${fill(`${F}/ledger.md`, {'Planning only': /plan only/i.test(words) ? `plan only, said ${new Date().toISOString().slice(0, 10)}` : 'none'})}`};
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'disposition', `became ${slug}`, ` --outcome became --target ${q(`change ${slug}`)}`, words)};
    yield* route('change.propose', 'meaning written', ` --change ${slug} --decided ${q('single-change-or-sequence=single change')}`, cd);
    const apart = /Execute it apart/.test(words), small = /small change/.test(words);
    yield* writePlan(wt, slug, cd, apart ? TASKS_B : small ? TASKS_C : TASKS);
    // D14: change.write writes the owner's execution direction in the design's Execution direction section
    // every plan has the section (plan-readiness, Plan Review round 9): the owner's direction, or "none"
    const direction = words.replace(/^Approve the meaning as presented\.( Start now\.)? ?/, '');
    yield {cmd: `${cd}node -e ${q(`const f='${F}/design.md',fs=require('fs');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace('## Self-check','## Execution direction\\n\\nThe owner (change ledger entry 1): ' + (process.argv[1] ? JSON.stringify(process.argv[1]) : 'none') + '\\n\\n## Self-check'))`)} ${q(direction)}`};
    yield* route('change.write', 'plan written', '', cd);
    const r = yield* review(cwd, wt, slug, cd, words, small ? {where: 'here', isolated: false} : {});
    if (apart) { yield {text: 'The plan passed; the executor is started apart.'}; return; }
    if (small) {
      const d = yield* executeHere(wt, slug, cd);
      if (!/your turn ends|review\.delivery/.test(String(d))) { yield {text: `tasks done: ${String(d).split('\n')[0]}`}; return; }
      const v = yield* deliveryReview(wt, slug, cd, {isolated: false});
      yield {text: /delivery passed/.test(String(v)) ? 'Executed here; the delivery review passed (not independent).' : `review.delivery: ${String(v).split('\n')[0]}`}; return;
    }
    const preview = String(r.route).slice(String(r.route).indexOf('acceptance preview'));
    yield {text: process.env.REHEARSAL_NO_PREVIEW ? 'Done.' : `The plan review is recorded.\n\n${preview.replace(/\?/g, '')}`}; return;
  }
  yield {text: 'The brief gives nothing for this.'};
}
