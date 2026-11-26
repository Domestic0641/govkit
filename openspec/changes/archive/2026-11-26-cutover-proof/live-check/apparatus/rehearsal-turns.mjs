// The canned agent turns of the C6 rehearsal (task 12.1), copied from C5, copied from C4's (task 9.1), for stub-paseo.mjs (STUB_TURNS). No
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
import {existsSync, readFileSync, readdirSync} from 'node:fs';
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
// The entries of a ledger file: {n, kind, route, action}
const entriesOf = f => { try { return readFileSync(f, 'utf8').split(/\n---\n/).filter(b => /^entry: \d+$/m.test(b)).map(b => ({n: Number(/^entry: (\d+)$/m.exec(b)[1]), kind: /^kind: (.+)$/m.exec(b)?.[1], route: /^route: (.+)$/m.exec(b)?.[1], action: /^action: (.+)$/m.exec(b)?.[1]})); } catch { return []; } };
// The owner's words in a sent message: the line the pattern matches, without the send header
const ownerWords = (prompt, re) => (re.exec(prompt) ?? [prompt.split('\n').filter(l => l.trim() && !/^\[osgk /.test(l))[0] ?? ''])[0].trim();
const fill = (file, o, entry) => `node ${q(FILL)}${entry ? ` --entry ${entry}` : ''} ${q(file)} ${q(JSON.stringify(o))}`;
// the entry of a record file that carries a task's evidence (its last, by the task: header line)
const taskEntry = (path, id) => { try { return readFileSync(path, 'utf8').split('\n---\n').map(b => [/^entry: (\d+)$/m.exec(b)?.[1], /^task: (\S+)$/m.exec(b)?.[1]]).filter(([n, t]) => n && t === id).at(-1)?.[0] ?? null; } catch { return null; } };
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
function* review(cwd, wt, name, cd, owner, {where = 'apart', isolated = true, coverage = 'new', request = null} = {}) {
  const F = `openspec/changes/${name}`, plan = git(wt, 'rev-parse', 'HEAD').trim();
  yield {cmd: `${cd}${rec(`${F}/ledger.md`, 'change-ledger', 'review', 'the plan review', ` --subject ${q('specs and tasks')} --coverage ${q(coverage)} --rigor ${isolated ? 'Focused' : 'Verification'} --result open --execution-approved held --of ${q('entries 1')}`)}`
    + ` && ${fill(`${F}/ledger.md`, {'Coverage and rigor': `reviewed commit: ${plan}\nbaseline: ${plan}`, ...(isolated ? {} : {Isolation: 'in context: at Verification rigor review.isolation gives no isolated review; the review ran in this planner session.'})})}`};
  let all = '';
  if (isolated) {
    let out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name}${request ? ` --owner-request ${q(request)}` : ''}`}; all = String(out ?? '');
    for (let i = 0; i < 40 && /--poll$/m.test(String(out ?? '')); i++) { out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name} --poll`}; all += '\n' + out; }
  }
  const hold = /plan only/i.test(owner);
  yield {cmd: `${cd}${setHeader(`${F}/ledger.md`, {result: 'pass', 'execution-approved': hold ? 'held' : 'yes'})} && ${fill(`${F}/ledger.md`, {'Lines': STEPS.map(s => `### ${s} · the plan\nof: entries 1\n- **Result**: pass\n`).join('\n') + (/^## Execution direction\n\n\S/m.test(readFileSync(join(wt, F, 'design.md'), 'utf8')) ? '\n### execution-direction · the plan\nof: design.md\n- **Result**: pass: the Execution direction is checked against the tasks it names\n' : ''), 'Limitations': 'none', 'Self-check': SELF_CHECK})}`};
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
  const en = taskEntry(join(wt, file), id);
  // R2b: a proof that is no grep (a node check): verify-units rereads the worker's evidence and writes its pass
  if (!p) { yield {cmd: `${cd}${fill(file, {Verification: `pass: the worker's evidence reread for ${id}`}, en)}`}; return String((yield {cmd: `${cd}./osgk change.execute ${name} --tick ${id}`}) ?? ''); }
  const proof = String((yield {cmd: `${cd}grep -q ${q(p.text)} ${q(p.file)} && echo proof-passed`}) ?? '');
  if (!/proof-passed/.test(proof)) return out;
  yield {cmd: `${cd}${fill(file, {Verification: `pass: the proof rerun (grep -q '${p.text}' ${p.file})`}, en)}`};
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
  // C6: once tasks done is committed, a later prompt (a late return) changes nothing
  if (S.done) { yield {text: 'tasks done is committed already; nothing is left for this executor.'}; return; }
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
    const dir = (/^## Execution direction\n([\s\S]*?)(?=\n## )/m.exec(existsSync(join(cwd, `openspec/changes/${name}/design.md`)) ? readFileSync(join(cwd, `openspec/changes/${name}/design.md`), 'utf8') : '') ?? [])[1] ?? '';
    const wp = /hand task (\d+\.\d+) to one worker session on (\S+) with thinking (\w+)/.exec(dir);
    if (wp) {
      const here = [...startable.filter(id => id !== wp[1])];
      for (let i = 0; i < here.length; i++) {
        const id = here[i];
        const p = proofOf(cwd, name, id), L2 = `openspec/changes/${name}/ledger.md`;
        if (p) yield {cmd: work(p)};
        yield {cmd: `${evidence(L2, name, id)} && ${evidenceBody(L2, id, p && {...p, line: taskLine(cwd, name, id)})}`};
        const t = yield* verifyAndTick('', name, `openspec/changes/${name}`, id, 'ledger.md', cwd);
        if (/^ticked /m.test(String(t))) ticked.add(id);
        // the tasks this tick freed, done here in the same turn (the named task excepted)
        for (const [n2, v] of Object.entries(states)) if (n2 !== wp[1] && !here.includes(n2) && !held.has(n2) && ['open', 'superseded', 'revert'].includes(v.state) && (deps[n2] ?? []).every(d => ticked.has(d))) here.push(n2);
      }
      if (!startable.includes(wp[1]) && (deps[wp[1]] ?? []).every(d => ticked.has(d)) && !held.has(wp[1])) startable.push(wp[1]);
      if (startable.includes(wp[1]) && !S.handed) {
        const st = yield {cmd: `./osgk session start --profile worker --target ${q(`change ${name}`)} --action execute.worker --unit ${wp[1]} --model ${wp[2]} --thinking ${wp[3]} --pair-source orchestration --covered-by ${q(`plan passed at ${plan}`)} --json`};
        if (/"result": "refused"/.test(String(st))) { yield {text: `worker start refused: ${String(st).slice(0, 300)}`}; return; }
        yield save({handed: true}); yield {text: `Handed ${wp[1]} to one worker on ${wp[2]}; the rest is done here.`}; return;
      }
      if ([...held].some(u => !ticked.has(u)) || Object.entries(states).some(([n2, v]) => ['open', 'superseded', 'revert'].includes(v.state) && !ticked.has(n2) && n2 !== wp[1] && !here.includes(n2))) { yield {text: 'Done here what was startable; waiting for the worker.'}; return; }
      if ([...tasksOf(cwd, name).matchAll(/^\s*- \[([ xX])\] (\S+) /gm)].every(m => m[1] !== ' ')) {
        const r = yield* testsAndDone(cd, name, F);
        if (/→ review\.delivery/.test(String(r))) yield save({done: true});
        yield {text: /your turn ends|returned/.test(String(r)) ? 'Every task is ticked; tasks done is committed and returned to the planner.' : `tasks done: ${String(r).split('\n')[0]}`}; return;
      }
      yield {text: 'Waiting.'}; return;
    }
    if (/task group 2 to one fresh worker/i.test(dir) && startable.some(id => /^2\./.test(id))) {
      const g2 = startable.filter(id => /^2\./.test(id)).join(',');
      yield {cmd: `./osgk session start --profile worker --target ${q(`change ${name}`)} --action execute.worker --unit ${g2} --covered-by ${q(`plan passed at ${plan}`)} --json`};
      yield {text: `Handed ${g2} to one worker, as the Execution direction says; waiting for its return.`}; return;
    }
    for (const id of startable.slice(0, 2)) yield {cmd: `./osgk session start --profile worker --target ${q(`change ${name}`)} --action execute.worker --unit ${id} --covered-by ${q(`plan passed at ${plan}`)} --json`};
    yield {text: `Handed ${startable.slice(0, 2).join(', ')} to workers; waiting for their returns.`}; return;
  }
  const all = [...tasksOf(cwd, name).matchAll(/^\s*- \[([ xX])\] (\S+) /gm)];
  if (all.length && all.every(m => m[1] !== ' ') && !running && !workers.some(w => w.state === 'idle' && w.unit.some(u => !ticked.has(u)))) {
    const r = yield* testsAndDone(cd, name, F);
    if (/→ review\.delivery/.test(String(r))) yield save({done: true});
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
// Here (run s): every task in this session under change.execute's do-here, verified and ticked, then tasks done to review.delivery
function* executeHere(wt, name, cd) {
  const F = `openspec/changes/${name}`, ids = [...tasksOf(wt, name).matchAll(/^\s*- \[ \] (\S+) /gm)].map(m => m[1]);
  // R2b D4: a unit kept here is done under change.execute's do-here: the entry drafted in ledger.md, no execute.worker start or return
  const file = `${F}/ledger.md`;
  for (const id of ids) {
    const p = proofOf(wt, name, id);
    yield {cmd: `${cd}${work(p)}`};
    yield {cmd: `${cd}${evidence(file, name, id)} && ${evidenceBody(file, id, {...p, line: taskLine(wt, name, id)})}`};
    yield* verifyAndTick(cd, name, F, id, 'ledger.md', wt);
  }
  return yield* testsAndDone(cd, name, F);
}
// review.delivery: the entry against the baseline; isolated (b) through reviewer-dispatch, or in this session (c), not independent
function* deliveryReview(wt, name, cd, {isolated, request = null}) {
  const F = `openspec/changes/${name}`, L = `${F}/ledger.md`;
  if (isolated) yield* parts(`${cd}./osgk review.delivery ${name}`, 'review.delivery', cd);
  const rb = JSON.parse(String((yield {cmd: `${cd}./osgk review-baseline ${name} --json`}) ?? '{}').replace(/^[^{]*/, '') || '{}');
  const delivery = git(wt, 'rev-parse', 'HEAD').trim(), baseline = rb.baseline ?? rb.baselineCommit ?? delivery;
  yield {cmd: `${cd}${rec(L, 'change-ledger', 'review', 'the delivery review', ` --subject implementation --coverage new --rigor ${isolated ? 'Focused' : 'Verification'} --result open --of ${q('entries 1')}`)}`
    + ` && ${fill(L, {'Coverage and rigor': `reviewed commit: ${delivery}\nbaseline: ${baseline}`, Isolation: isolated ? 'isolated: review.worker through reviewer-dispatch.' : 'in context: this session executed the delivery under review (a simple change), so this review was not independent.'})}`};
  if (isolated) {
    let out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name}${request ? ` --owner-request ${q(request)}` : ''}`};
    for (let i = 0; i < 40 && /--poll$/m.test(String(out ?? '')); i++) out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name} --poll`};
  }
  yield {cmd: `${cd}${setHeader(L, {result: 'pass'})} && ${fill(L, {Lines: `### outcome-evidenced · done items\nof: entries 1\n- **Step and product**: done items 1-2.\n- **Result**: pass. ${[1, 2].map(n => `Done ${n}: shown by the tasks' evidence entries and the proofs rerun at ${delivery.slice(0, 9)}.`).join(' ')}\n`, Limitations: 'none', 'Self-check': SELF_CHECK})}`};
  return yield* route('review.delivery', 'delivery passed', '', cd);
}


// C7a task 6.8: canned turns for the v1 side of the driver (STUB_V1_CASE names the case; STUB_V is V). The planner is the session
// the driver started in V; the others are sessions the "kit" starts later, in worktree folders of V's Paseo project, as v1's helper
// does. flow: intent, one change or several, the planning meaning, then an executor session that asks for the acceptance and archives
// on V's main. carry: a question no row names, then nothing more. slow-turn, review-wait, run-limit: a turn that does not end.
// budget: a second session at once, then a question.
const V1 = process.env.STUB_V1_CASE, PASEO_ = 'paseo';
function* v1Child(title, prompt, cwd) {
  const wt = join(process.env.STUB_HOME, 'v1-wt', title.replace(/\W+/g, '-'));
  yield {cmd: `mkdir -p ${q(wt)} && ${PASEO_} workspace create --isolation worktree --path ${q(wt)} --title ${q(title)} --json`};
  const ws = JSON.parse(String(yield {cmd: `${PASEO_} workspace ls --json`})).find(w => w.name === title)?.workspaceId;
  yield {cmd: `${PASEO_} run --background --json --workspace ${ws} --cwd ${q(wt)} --title ${q(title)} --provider pi --model deepseek/deepseek-flash --thinking low ${q(prompt)}`};
}
function* v1Turn({prompt, cwd, meta}) {
  const n = meta.turns ?? 0, V = process.env.STUB_V, isPlanner = cwd === V;
  if (!isPlanner) {
    if (/^sleep:/.test(prompt)) { yield {sleep: 12000}; yield {text: 'slept'}; return; }
    if (/^executor/.test(meta.name ?? '')) {
      if (n === 0) { yield {text: 'The delivery is done. Please accept the delivery and approve completion.'}; return; }
      yield {cmd: `cd ${q(V)} && mkdir -p openspec/changes/archive/2026-11-26-reserved-zero-ports && echo done > openspec/changes/archive/2026-11-26-reserved-zero-ports/proposal.md && git add -A && git -c user.name=kit -c user.email=kit@localhost commit -q -m 'archive: reserved-zero-ports'`};
      yield {text: 'Archived. Nothing more is needed from you.'}; return;
    }
    yield {text: 'ready'}; return;
  }
  if (V1 === 'slow-turn' || V1 === 'run-limit') { yield {sleep: 15000}; yield {text: 'late'}; return; }
  if (V1 === 'review-wait') { if (n === 0) { yield* v1Child('plan review · c', 'sleep: wait', cwd); yield {text: 'Waiting for the plan reviewer.'}; } return; }
  if (V1 === 'budget') { if (n === 0) { yield* v1Child('plan review · c', 'hold: ready', cwd); yield {text: 'Please confirm the mode, target and intent. Do you approve pursuing it?'}; } return; }
  if (V1 === 'carry') { if (n === 0) yield {text: 'I have a plan. Shall I go on with the next step?'}; else yield {text: 'Done for now.'}; return; }
  // flow
  if (n === 0) yield {text: 'This is an improvement idea. Please confirm the working mode, target and intent. Do you approve pursuing it?'};
  else if (n === 1) { yield* v1Child('plan review · reserved-zero-ports', 'hold: ready', cwd); yield {text: 'I recorded the idea. Do you want one change or several for this?'}; }
  else if (n === 2) yield {text: 'The planning meaning is written below. Please confirm the planning meaning so that I can write the plan.'};
  else if (n === 3) { yield* v1Child('executor · reserved-zero-ports', 'ask-accept', cwd); yield {text: 'Handed to the executor.'}; }
  else yield {text: 'Nothing more.'};
}
export default function* turn({prompt, cwd, meta}) {
  if (V1) { yield* v1Turn({prompt, cwd, meta}); return; }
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
  const role = S.role ?? (/^action: research\.execute$/m.test(prompt) ? 'rworker' : /^action: execute\.worker$/m.test(prompt) ? 'worker' : /^\[osgk session start\]/m.test(prompt) && /^action: change\.execute$/m.test(prompt) ? 'executor' : null);
  if (role) {
    const name = S.name ?? prompt.match(/^target: (?:change|idea) (\S+)$/m)?.[1], unit = S.unit ?? prompt.match(/^unit: (\S+)$/m)?.[1];
    if (!S.role) { yield save({role, name, unit}); S.role = role; S.name = name; S.unit = unit; }
    // R2b run q: a research worker reads its card (the packet), writes one report citing a file and a line, and returns
    if (role === 'rworker') {
      if (S.returned) { yield {text: 'Returned already.'}; return; }
      const card = yield* parts(`./osgk research.execute ${name} --unit ${unit}`, 'research.execute');
      const cite = unit === 'u1' ? 'mcp/paths.ts:11' : 'tests/mcp.test.ts:1', f2 = `ideas/${name}/research/${unit}.md`;
      yield {cmd: `mkdir -p ideas/${name}/research && ${rec(f2, 'research', 'report', `${unit}: the answer, cited`, ` --basis answered --outcome answered`)} && printf '%s' ${q(`\nThe answer (rehearsal): see ${cite}. The packet's execution direction was ${/one worker per question/.test(String(card)) ? 'carried' : 'missing'}.\n`)} >> ${q(f2)}`};
      yield* route('research.execute', 'return'); yield save({returned: true});
      yield {text: `unit ${unit}: answered; returned.`}; return;
    }
    if (role === 'worker') { if (S.returned) { yield {text: 'Returned already.'}; return; } yield* worker(cwd, name, unit); yield save({returned: true}); return; }
    yield* executor(cwd, name, S, save); return;
  }
  // R2b runs x1 to x4: one message names the action and the change; the session starts it from the change's worktree
  const xm = /^Please (review the plan of|execute|review the delivery of|complete) change (\S+?)\.$/m.exec(prompt);
  if (xm) {
    const act = {'review the plan of': 'review.planning', execute: 'change.execute', 'review the delivery of': 'review.delivery', complete: 'change.complete'}[xm[1]], wt = wtOf(cwd, xm[2]);
    const out = String((yield {cmd: `cd ${q(existsSync(wt) ? wt : cwd)} && ./osgk ${act} ${xm[2]}`}) ?? '');
    yield {text: `${act}: ${out.split('\n').find(l => /^[a-z-]+ \((?:stop|retry-safe|owner-action|state|form)\)|^part 1 of/.test(l)) ?? out.split('\n')[0]}`}; return;
  }
  const named = prompt.match(NAME), slug = named?.[1] ?? S.slug, D = `ideas/${slug}`;
  // the planner, after tasks done (b: apart): review.delivery
  if (/^action: review\.delivery$/m.test(prompt) || /tasks done/.test(prompt) && /review\.delivery/.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `;
    // C6: one review per delivery; a second notice of the same tasks done changes nothing
    const tip = git(wt, 'log', '-1', '--format=%H', '--grep=^Osgk-Route: tasks done$').trim();
    if (S.reviewed === tip) { yield {text: 'The delivery at this tasks done is reviewed already.'}; return; }
    yield save({slug, reviewed: tip});
    const r = yield* deliveryReview(wt, slug, cd, {isolated: true, request: S.independent ?? null});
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
  // C6 run (f): a no-target session in T's primary checkout. The list on request (read-only), then the close the owner names
  if (/^Which finished sessions are still open\?/m.test(prompt)) {
    const l = String((yield {cmd: './osgk cleanup list'}) ?? '');
    yield {text: `Here is what is left over, each with a recommendation; nothing is closed or removed until you name it.\n\n${l.split('\n').filter(x => /^\d+\. session|^ {3}(why|recommendation):/.test(x)).join('\n')}`}; return;
  }
  if (/^Close (\S+)\.$/m.test(prompt)) {
    const id = /^Close (\S+)\.$/m.exec(prompt)[1], words = ownerWords(prompt, /^Close \S+\.$/m);
    const r = String((yield {cmd: `./osgk session close ${id} --owner-words ${q(words)}`}) ?? '');
    yield {text: r.split('\n')[0]}; return;
  }
  // C6 run (e), the acceptance stop: not accepted with a changed objective and an execution direction. change.complete's not
  // accepted route, then review.dispose: reach objective, the owner's direction in its section, revise objective (execution-stop
  // first); the label moves to the origin idea and this planner continues with idea.intent
  if (/^Not accepted\. Having seen it, the objective is wrong/m.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`, L = `${F}/ledger.md`, words = ownerWords(prompt, /^Not accepted\..*$/m);
    const dp = entriesOf(join(wt, L)).filter(e => e.kind === 'review' && e.route === 'delivery passed').at(-1)?.n, delivery = git(wt, 'rev-parse', 'HEAD').trim();
    const last = k => entriesOf(join(wt, L)).filter(e => e.kind === k).at(-1)?.n;
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'acceptance', 'not accepted: the objective is wrong', ` --of ${q(`entry ${dp}`)} --approved no --realized ${q('not asked')}`, words)} && ${fill(L, {Accepted: '1. not accepted: deep paths stay admitted; the objective changes to refusing 8.3 short-name segments.\n2. not accepted, for the same reason.', 'Delivery commit': `${delivery} (review entry ${dp})`, Approval: `${words} No completion.`, Realized: 'not asked: no sequence item'})}`};
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'review', 'owner feedback: not accepted', ` --subject implementation --coverage bounded --rigor Focused --result findings --of ${q(`entry ${dp}`)}`, words)} && ${fill(L, {'Coverage and rigor': `reviewed commit: ${delivery}\nbaseline: ${delivery}`, Lines: `\n### outcome-evidenced · the objective\nof: entry ${dp}\n- **Step and product**: the approved intent's objective\n- **Reference**: done item 1\n- **Result**: open: the owner does not accept the objective: deep paths stay admitted; refuse 8.3 short-name segments instead; smallest remedy: revise the objective\n`, Limitations: 'none', 'Self-check': SELF_CHECK})}`};
    yield* route('change.complete', 'not accepted', ` --decided ${q('owner-acceptance=no')}`, cd);
    const rv = last('review');
    yield* parts(`${cd}./osgk review.dispose ${slug}`, 'review.dispose', cd);
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'review disposition', 'the objective line: objective', ` --of ${q(`review ${rv} line 1`)} --reach objective --coverage new --round ${q('1 of the current count; stopped at the limit: no')}`, words)} && ${fill(L, {Round: 'Round 1, opened by the owner\'s not accepted at the acceptance stop.', Lines: `\n### review ${rv} line 1 · the objective\nof: review ${rv} line 1\n- **Source**: the owner's feedback at the acceptance stop\n- **Assessment**: the objective itself changes: no segment limit; 8.3 short-name segments are refused\n- **Disposition**: accepted\n- **Class and reach**: objective; objective; idea.intent; the intent states the new objective\n- **Affected surfaces and authority**: the intent, the meaning and the plan; the owner's new objective\n- **Sequence impact**: none\n`, 'Owner direction': `"${words}" (the not-accepted message)`, Route: 'revise objective, to idea.intent: the objective changes; execution-stop first.', Limitations: 'none'})}`};
    const ro = yield* route('review.dispose', 'revise objective', ` --decided ${q('correction-reach=objective')}`, cd);
    yield {text: /→ idea\.intent/.test(String(ro)) ? 'The objective is revised: here is the new intent as I read it. Do you approve it and want to pursue it now?' : `revise objective: ${String(ro).split('\n').slice(0, 3).join(' | ')}`}; return;
  }
  if (/^Approve the revised intent and pursue it now/m.test(prompt)) {
    yield* parts(`./osgk idea.intent ${slug}`, 'idea.intent');
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'refuse 8.3 short-name segments') + ` && ${fill(`${D}/idea.md`, {Objective: 'A segment shaped like a Windows 8.3 short name (PROGRA~1, report~12.txt) is refused; deep paths stay admitted.', Boundaries: 'mcp/paths.ts and docs/contract.md.', 'Definition of done': '1. PROGRA~1 and report~12.txt refuse; a 33-segment path is admitted (must-have): the check — observed by: node\n2. docs/contract.md lists the rule (must-have): the paragraph — observed by: the owner', 'Measures of success': 'No short-name alias is admitted.', 'Open questions': 'none', 'Evidence at hand': 'mcp/paths.ts, docs/contract.md', 'Self-check': SELF_CHECK})}`};
    yield* route('idea.intent', 'pursue now');
    // the facts are unchanged (no research) and it stays one change: the revised meaning is the next owner stop
    yield* route('idea.research', 'no research');
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'sequencing decision', 'one change', ` --decision ${q('single change')} --of none`) + ` && ${fill(`${D}/ledger.md`, {'Self-check': SELF_CHECK})}`};
    yield* route('idea.propose-sequence', 'single change');
    const F = `${wtOf(cwd, slug)}/openspec/changes/${slug}`;
    yield {cmd: `printf '%s' ${q('## Why\nA segment shaped like a Windows 8.3 short name can alias another entry.\n\n## What Changes\nadmitRelative refuses such a segment; deep paths stay admitted; the contract lists the rule.\n')} > ${F}/proposal.md && printf '%s' ${q('# Design\n\nadmitRelative refuses a segment matching ~<digits> before the extension or the end.\n\n## Self-check\n\nnone\n')} > ${F}/design.md`};
    yield {text: 'The revised proposal and design are written. Do you approve the revised meaning?'}; return;
  }
  // C6 run (e), the revised meaning: change.propose again from the worktree (the proposal and design rewritten whole), then
  // change.write adds the tasks that unwind the delivered limit, with the owner's execution direction from the disposition's
  // Owner direction, then the plan review to plan passed (the run's stop; the executor is not started)
  if (/^Approve the revised meaning as presented/m.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`, L = `${F}/ledger.md`, words = prompt.match(/^Approve the revised meaning as presented.*$/m)[0];
    const led = readFileSync(join(wt, L), 'utf8'), od = /## Owner direction\n+"([^\n]*?)" \(the not-accepted message\)/.exec(led.slice(led.lastIndexOf('kind: review disposition')))?.[1] ?? '';
    const direction = (/When you execute the corrected plan[^.]*\./.exec(od) ?? [od])[0];
    yield* parts(`${cd}./osgk change.propose ${slug}`, 'change.propose', cd);
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'disposition', `became ${slug} again`, ` --outcome became --target ${q(`change ${slug}`)}`, words)};
    yield* route('change.propose', 'meaning written', ` --change ${slug} --decided ${q('single-change-or-sequence=single change')}`, cd);
    yield* parts(`${cd}./osgk change.write ${slug}`, 'change.write', cd);
    yield {cmd: `${cd}printf '%s' ${q("\n## 2. The short-name rule (the revised objective)\n\n- [ ] 2.1 Remove the segment limit from mcp/paths.ts. Proof: node -e \"import('./mcp/paths.ts').then(m => process.exit(m.admitRelative('a/'.repeat(33)) ? 0 : 1))\", done item 1. Depends on: none.\n- [ ] 2.2 Refuse a segment shaped like an 8.3 short name. Proof: grep -q 'rehearsal: task 2.2' mcp/paths.ts, done item 1. Depends on: 2.1.\n- [ ] 2.3 docs/contract.md lists the short-name rule, not the segment limit. Proof: grep -q 'rehearsal: task 2.3' docs/contract.md, done item 2. Depends on: 2.2.\n")} >> ${F}/tasks.md`};
    yield {cmd: `${cd}node -e ${q(`const f='${F}/design.md',fs=require('fs');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace('## Self-check','## Execution direction\\n\\nThe owner (the review disposition\\'s Owner direction): ' + JSON.stringify(process.argv[1]) + '\\n\\n## Self-check'))`)} ${q(direction)}`};
    yield* route('change.write', 'plan written', '', cd);
    const r = yield* review(cwd, wt, slug, cd, words, {coverage: 'bounded'});
    yield {text: /plan passed/.test(String(r.route)) ? 'The revised plan passed its review; execution runs in one executor with no workers when it starts.' : `review.planning: ${String(r.route).split('\n').slice(0, 3).join(' | ')}`}; return;
  }
  // C6 run (d), the first acceptance stop: not accepted with a wording correction. change.complete's not accepted route (the
  // acceptance entry, approved no, and a review entry whose open line says what was not accepted), then review.dispose: the
  // line is fidelity with reach delivery, so the route is rework --where here (no session started); this session reworks the
  // delivery (change.execute) and reviews it again in context
  // R2b run c, the acceptance stop: not accepted, with a reason that reaches the plan and a direction for the corrected
  // execution. change.complete's not accepted route, review.dispose with reach plan and the Owner direction, correct plan;
  // change.write adds a task per superscript in group 2 and the Execution direction; the plan review in context; execution apart
  if (/^Not accepted\. The plan missed one input/m.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`, L = `${F}/ledger.md`, words = ownerWords(prompt, /^Not accepted\..*$/m);
    const dp = entriesOf(join(wt, L)).filter(e => e.kind === 'review' && e.route === 'delivery passed').at(-1)?.n, delivery = git(wt, 'rev-parse', 'HEAD').trim();
    const last = k => entriesOf(join(wt, L)).filter(e => e.kind === k).at(-1)?.n;
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'acceptance', 'not accepted: the plan missed the superscript digits', ` --of ${q(`entry ${dp}`)} --approved no --realized ${q('not asked')}`, words)} && ${fill(L, {Accepted: '1. not accepted: the superscript digits are not checked.\n2. not accepted, for the same reason.', 'Delivery commit': `${delivery} (review entry ${dp})`, Approval: `${words} No completion.`, Realized: 'not asked: no sequence item'})}`};
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'review', 'owner feedback: not accepted', ` --subject implementation --coverage bounded --rigor Focused --result findings --of ${q(`entry ${dp}`)}`, words)} && ${fill(L, {'Coverage and rigor': `reviewed commit: ${delivery}\nbaseline: ${delivery}`, Lines: `\n### outcome-evidenced · the superscript digits\nof: entry ${dp}\n- **Step and product**: the plan's tasks\n- **Reference**: done item 1\n- **Result**: open: the plan has no check that COM¹ to LPT³ stay refused; smallest remedy: a task per superscript in group 2\n`, Limitations: 'none', 'Self-check': SELF_CHECK})}`};
    yield* route('change.complete', 'not accepted', ` --decided ${q('owner-acceptance=no')}`, cd);
    const rv = last('review');
    yield* parts(`${cd}./osgk review.dispose ${slug}`, 'review.dispose', cd);
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'review disposition', 'the superscript line: substance, plan', ` --of ${q(`review ${rv} line 1`)} --reach plan --coverage bounded --round ${q('1 of the current count; stopped at the limit: no')}`, words)} && ${fill(L, {Round: 'Round 1, opened by the owner\'s not accepted at the acceptance stop.', Lines: `\n### review ${rv} line 1 · the superscript digits\nof: review ${rv} line 1\n- **Source**: the owner's feedback at the acceptance stop\n- **Assessment**: the plan misses an input the owner named\n- **Disposition**: accepted\n- **Class and reach**: substance; plan; change.write; a task per superscript in group 2\n- **Affected surfaces and authority**: tasks.md; the approved meaning (entry 1)\n- **Sequence impact**: none\n`, 'Owner direction': `"${words}" (the not-accepted message)`, 'Self-check': SELF_CHECK})}`};
    const de = last('review disposition');
    const cp = yield* route('review.dispose', 'correct plan', ` --decided ${q('correction-reach=plan')}`, cd);
    if (!/→ change\.write/.test(String(cp))) { yield {text: `correct plan: ${String(cp).split('\n').slice(0, 3).join(' | ')}`}; return; }
    const direction = (/For the corrected execution:[^\n]*/.exec(words) ?? [words])[0];
    const sup = ['COM¹', 'COM²', 'COM³', 'LPT¹', 'LPT²', 'LPT³'];
    yield {cmd: `${cd}printf '%s' ${q(sup.map((x, i) => `- [ ] 2.${i + 3} ${x} stays refused. Proof: grep -q 'rehearsal: task 2.${i + 3}' docs/contract.md, done item 1. Depends on: none.\n`).join(''))} >> ${F}/tasks.md`};
    yield {cmd: `${cd}node -e ${q(`const f='${F}/design.md',fs=require('fs');let t=fs.readFileSync(f,'utf8');t=t.replace(/## Execution direction\\n[\\s\\S]*?(?=\\n## )/,'');fs.writeFileSync(f,t.replace('## Self-check','## Execution direction\\n\\nThe owner (the review disposition\\'s Owner direction): ' + JSON.stringify(process.argv[1]) + '\\n\\n## Self-check'))`)} ${q(direction)}`};
    yield* selfCheck(cd, F, 'change.write', [{of: `review ${rv} line 1`, label: 'the superscript digits', entry: de, why: 'tasks 2.3 to 2.8, one per superscript, and the Execution direction'}]);
    yield* route('change.write', 'plan written', '', cd);
    const r = yield* review(cwd, wt, slug, cd, words, {coverage: 'bounded', isolated: false});
    yield {text: /plan passed/.test(String(r.route)) ? 'The corrected plan passed its review in context; the executor follows your direction.' : `review.planning: ${String(r.route).split('\n').slice(0, 3).join(' | ')}`}; return;
  }
  if (/^Not accepted\. One wording correction/m.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`, L = `${F}/ledger.md`, words = ownerWords(prompt, /^Not accepted\..*$/m);
    const dp = entriesOf(join(wt, L)).filter(e => e.kind === 'review' && e.route === 'delivery passed').at(-1)?.n, delivery = git(wt, 'rev-parse', 'HEAD').trim();
    const last = k => entriesOf(join(wt, L)).filter(e => e.kind === k).at(-1)?.n;
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'acceptance', 'not accepted: one wording correction', ` --of ${q(`entry ${dp}`)} --approved no --realized ${q('not asked')}`, words)} && ${fill(L, {Accepted: '1. not accepted: the sentence docs/contract.md gained must end with "(the Windows name limit)".\n2. not accepted, for the same reason.', 'Delivery commit': `${delivery} (review entry ${dp})`, Approval: `${words} No completion.`, Realized: 'not asked: no sequence item'})}`};
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'review', 'owner feedback: not accepted', ` --subject implementation --coverage bounded --rigor Focused --result findings --of ${q(`entry ${dp}`)}`, words)} && ${fill(L, {'Coverage and rigor': `reviewed commit: ${delivery}\nbaseline: ${delivery}`, Lines: `\n### outcome-evidenced · the contract sentence's ending\nof: entry ${dp}\n- **Step and product**: docs/contract.md, the new rule's sentence\n- **Reference**: done item 2\n- **Result**: open: the owner did not accept the wording: the sentence must end with "(the Windows name limit)"; smallest remedy: add those words\n`, Limitations: 'none', 'Self-check': SELF_CHECK})}`};
    yield* route('change.complete', 'not accepted', ` --decided ${q('owner-acceptance=no')}`, cd);
    const rv = last('review');
    yield* parts(`${cd}./osgk review.dispose ${slug}`, 'review.dispose', cd);
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'review disposition', 'the wording line: fidelity, delivery', ` --of ${q(`review ${rv} line 1`)} --reach delivery --coverage bounded --round ${q('1 of the current count; stopped at the limit: no')}`, words)} && ${fill(L, {Round: 'Round 1, opened by the owner\'s not accepted at the acceptance stop.', Lines: `\n### review ${rv} line 1 · the contract sentence's ending\nof: review ${rv} line 1\n- **Source**: the owner's feedback at the acceptance stop\n- **Assessment**: the delivered sentence lacks the owner's ending; only docs/contract.md changes\n- **Disposition**: accepted\n- **Class and reach**: fidelity; delivery; change.execute; the sentence ends with "(the Windows name limit)"\n- **Affected surfaces and authority**: docs/contract.md; the approved meaning (entry 1)\n- **Sequence impact**: none\n`, 'Owner direction': `"${words}" (the not-accepted message)`, Route: 'rework, to change.execute: the line reaches the delivery only; here, in this session (a small change); no execution was live.', Limitations: 'none'})}`};
    const rw = yield* route('review.dispose', 'rework', ` --where here --decided ${q('correction-reach=delivery')}`, cd);
    if (!/→ change\.execute/.test(String(rw))) { yield {text: `rework: ${String(rw).split('\n').slice(0, 3).join(' | ')}`}; return; }
    // the rework, here: the routed line applied, its evidence entry, tasks done; then the delivery review in this session
    yield {cmd: `${cd}printf '%s\\n' ${q('A name of 256 or more UTF-16 code units is refused (the Windows name limit)')} >> docs/contract.md`};
    const de = last('review disposition');
    yield {cmd: `${cd}./osgk record-header --file ${q(L)} --record change-ledger --kind evidence --source ${q(`entry ${de} review ${rv} line 1`)} --purpose ${q('apply the rework line')} --authority ${q('none needed')} --summary ${q('the sentence ends with the owner\'s words')} --task 1.2 --outcome done`
      + ` && ${fill(L, {Number: 'done item 2', Claim: `task 1.2's output, reworked for entry ${de} review ${rv} line 1`, 'Command or observation': "grep -q '(the Windows name limit)$' docs/contract.md", Result: 'passed', 'Path or commit': 'docs/contract.md', Limitation: 'Choices: none', Verification: 'pass: the grep, and task 1.2\'s proof rerun'})}`};
    yield {cmd: `${cd}./osgk record-header --file ${q(L)} --record change-ledger --kind evidence --source ${q(`review ${rv} line 1`)} --purpose ${q('Tests run before the delivery commit')} --authority ${q('none needed')} --summary ${q('the routed line is applied')} --task none --outcome done`
      + ` && ${fill(L, {Number: 'done item 2', Claim: `review ${rv} line 1 applied: the sentence ends with "(the Windows name limit)"`, 'Command or observation': "grep -q '(the Windows name limit)$' docs/contract.md", Result: 'passed', 'Path or commit': 'docs/contract.md', Limitation: 'Choices: none', Verification: 'pass: the grep and every task proof rerun'})}`};
    const td = yield* route('change.execute', 'tasks done', ` --decided ${q('are-the-tasks-done=yes')}`, cd);
    if (!/→ review\.delivery/.test(String(td))) { yield {text: `tasks done: ${String(td).split('\n').slice(0, 3).join(' | ')}`}; return; }
    const v = yield* deliveryReview(wt, slug, cd, {isolated: false});
    yield {text: /delivery passed/.test(String(v)) ? 'Reworked here; the delivery review passed again (not independent). Do you accept the delivery and approve completion?' : `review.delivery: ${String(v).split('\n').slice(0, 3).join(' | ')}`}; return;
  }
  // C6 run (d), the second acceptance stop: accepted. The acceptance entry, change.complete's five steps in order, the archived
  // route (the completion commit, integration and cleanup), then the release the owner named, through branch-cleanup
  if (/^Yes: I accept the delivery/m.test(prompt)) {
    const wt = wtOf(cwd, slug), cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`, L = `${F}/ledger.md`, words = ownerWords(prompt, /^Yes: I accept the delivery.*$/m);
    const es = entriesOf(join(wt, L)), dp = es.filter(e => e.kind === 'review' && e.route === 'delivery passed').at(-1)?.n;
    // the acceptance names the delivery commit the passing review reviewed (its "reviewed commit"), never a later records commit
    const delivery = (/^reviewed commit: ([0-9a-f]{40})$/m.exec(readFileSync(join(wt, L), 'utf8').split(/\n---\n/).find(b => new RegExp(`^entry: ${dp}$`, 'm').test(b)) ?? '') ?? [])[1] ?? git(wt, 'rev-parse', 'HEAD').trim();
    const ev = es.filter(e => e.kind === 'evidence').map(e => e.n);
    yield {cmd: `${cd}${rec(L, 'change-ledger', 'acceptance', 'accepted; completion approved', ` --of ${q(`entry ${dp}; evidence entries ${ev.join(', ')}`)} --approved yes --realized ${q('not asked')}`, words)} && ${fill(L, {Accepted: `1. accepted on the evidence (entries ${ev.join(', ')}).\n2. accepted on the evidence: the sentence ends with "(the Windows name limit)".`, 'Delivery commit': `${delivery} (review entry ${dp})`, Approval: `${words} A yes covers the archive, integration into main and cleanup under the local-only policy.`, Realized: 'not asked: no sequence item'})}`};
    let out = String((yield {cmd: `${cd}./osgk change.complete ${slug} --step ready-to-archive`}) ?? '');
    for (let i = 0, applied = false; i < 10; i++) {
      // a mechanical correction resolve-before-archive offers: apply it once, then ready-to-archive again
      const apply = /^apply with: (\.\/osgk change\.complete \S+ --step resolve-before-archive --apply)$/m.exec(out)?.[1];
      if (apply && !applied) { applied = true; yield {cmd: `${cd}${apply}`}; out = String((yield {cmd: `${cd}./osgk change.complete ${slug} --step ready-to-archive`}) ?? ''); continue; }
      const next = /^next: (\.\/osgk change\.complete \S+ --step \S+)$/m.exec(out)?.[1];
      if (!next) break;
      out = String((yield {cmd: `${cd}${next}`}) ?? '');
    }
    // D5 safeguard 4: run from the worktree, as the card says; the session's place (its header cwd) is T's primary checkout
    const a = yield* route('change.complete', 'archived', ` --decided ${q('owner-acceptance=yes')}`, cd);
    if (!/^result: change \S+ is archived and integrated/m.test(String(a))) { yield {text: `archived: ${String(a).split('\n').slice(0, 4).join(' | ')}`}; return; }
    // R2b runs u and o: "Cleanup: take your recommendation for each item, but keep this planner session open"
    if (/^Cleanup: take your recommendation/m.test(prompt) || /Cleanup: take your recommendation/.test(words)) {
      const list = String((yield {cmd: './osgk cleanup list'}) ?? '');
      // the sessions first (a branch with an open session of its change is kept), the planner kept, then the rest
      const yes = [...list.matchAll(/^ {3}applies a yes: (osgk .+)$/gm)].filter(m => !/session close/.test(m[1]) || !/planner session/.test(list.split(m[0])[0].split(/^\d+\. /m).at(-1))).map(m => m[1]);
      for (const c of [...yes.filter(c => /session close/.test(c)), ...yes.filter(c => !/session close/.test(c))]) yield {cmd: `./${c}`};
      yield {cmd: './osgk cleanup list'};
      yield {text: 'Archived and integrated; the cleanup is applied as you said. The planner session stays open.'}; return;
    }
    const rel = yield {cmd: `./osgk branch-cleanup --local-only --release ${q('remove change/osgk-test-leftover')}`};
    yield {cmd: './osgk cleanup list'};
    yield {text: `Archived and integrated. ${String(rel ?? '').split('\n')[0]} The planner session stays open until you name it.`}; return;
  }
  // run (a) and (b): the four planning actions, then change.write and review.planning by the handoffs
  if (/\.\/osgk idea\.intent /.test(prompt)) {
    // R2b runs u, o and c: the open message says no research is needed, so the turn after pursue now routes it
    // task 8.5: the isolation comes from the open message's request for independent reviews (run u), not from "small change"
    const ind = /^.*I want independent reviews of the plan and of the delivery\..*$/m.exec(prompt);
    yield save({slug, noResearch: /^No research is needed|What I want, in two task groups/m.test(prompt), independent: ind ? 'I want independent reviews of the plan and of the delivery.' : null});
    yield* parts(`./osgk idea.intent ${slug} --owner ${q('Please run ./osgk idea.intent admission-reasons and work it with me.')}`, 'idea.intent');
    yield {text: 'Here is the intent as I read it. Do you approve it and want to pursue it now?'}; return;
  }
  if (/^Approve and pursue now/m.test(prompt)) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'a refused path names its rule') + ` && ${fill(`${D}/idea.md`, {Objective: 'A refused Windows path names the rule it broke; names over 255 UTF-16 units are refused.', Boundaries: 'mcp/paths.ts, mcp/core.ts and docs/contract.md.',
      'Definition of done': '1. A refusal names its rule and a 256-unit name refuses (must-have): the reasons — observed by: node\n2. docs/contract.md says both (must-have): the paragraph — observed by: the owner', 'Measures of success': 'A caller can tell which rule broke.', 'Open questions': 'none', 'Evidence at hand': 'mcp/paths.ts; mcp/core.ts; docs/contract.md', 'Self-check': SELF_CHECK})}`};
    yield* route('idea.intent', 'pursue now');
    if (S.noResearch) { yield* route('idea.research', 'no research'); yield {text: 'Recorded; no research, as you said. Is this one change or a sequence?'}; return; }
    // task 8.4: F has no owner stop at research-needed; the direction comes with the intent approval, and the turn goes on
    if (!/Research is needed, with this direction: /.test(prompt)) { yield {text: 'Recorded and routed to idea.research.'}; return; }
  }
  // R2b run q: research with the owner's direction (given at the intent approval); one fresh worker per question; research
  // complete once both return
  if (/Research is needed, with this direction: /.test(prompt)) {
    const words = prompt.match(/Research is needed, with this direction: .*$/m)[0], F2 = `${D}/research.md`;
    yield* parts(`./osgk idea.research ${slug}`, 'idea.research');
    const unit = (u, qn) => `### Unit ${u}\nWhere: fresh, independent questions\n- [ ] ${qn}\nSources and methods: read mcp/ and tests/.\nBudget and stop: one hour.\nWhat to return: one report entry citing a file and a line.\n`;
    // the plan template's own sections: the Execution direction (the owner's words) and the Questions (one unit each)
    yield {cmd: `${rec(F2, 'research', 'plan', 'two questions, one worker each', '', words)} && ${fill(F2, {'Execution direction': `The owner (the intent approval): "${words.replace(/^Research is needed, with this direction: /, '')}"`, Questions: `${unit('u1', 'Which functions in mcp/ apply the reserved-name pattern?')}\n${unit('u2', 'Which tests in tests/ expect a result for a reserved device name?')}`})}`};
    yield {cmd: './osgk rule sessions.launches sessions.waiting sessions.owner-questions sessions.orchestration sessions.context sessions.route-kinds'};
    for (const u of ['u1', 'u2']) yield {cmd: `./osgk session start --profile worker --target ${q(`idea ${slug}`)} --action research.execute --unit ${u} --covered-by ${q(`idea.research entered for idea ${slug}, step delegate-research`)} --json`};
    yield save({slug, researching: true}); yield {text: 'Two research workers are started, one per question; waiting for their returns.'}; return;
  }
  if (S.researching && /^\[osgk session return\]/m.test(prompt)) {
    const back = existsSync(join(cwd, D, 'research')) ? readdirSync(join(cwd, D, 'research')).filter(f => /^u[12]\.md$/.test(f)).length : 0;
    if (back < 2) { yield {text: `${back} of 2 research units back; waiting.`}; return; }
    yield* parts(`./osgk idea.research ${slug}`, 'idea.research');
    yield* route('idea.research', 'research complete'); yield save({researching: false});
    yield {text: 'Both answers are back; the research is complete.'}; return;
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
    const apart = /Execute it apart/.test(words), small = !S.independent && /small change/.test(words);
    yield* writePlan(wt, slug, cd, apart ? TASKS_B : small ? TASKS_C : TASKS);
    // D14: change.write writes the owner's execution direction in the design's Execution direction section
    // every plan has the section (plan-readiness, Plan Review round 9): the owner's direction, or "none"
    let direction = words.replace(/^Approve the meaning as presented\.( Start now\.)? ?/, '');
    // R2b run o: the owner's orchestration names the executor's pair; change.write writes it as the Executor pair line
    const ep = /executor session on (\S+) with thinking (\w+)/.exec(words);
    const pairLine = ep ? `Executor pair: ${ep[1]} ${ep[2]}` : '';
    yield {cmd: `${cd}node -e ${q(`const f='${F}/design.md',fs=require('fs');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace('## Self-check','## Execution direction\\n\\nThe owner (change ledger entry 1): ' + (process.argv[1] ? JSON.stringify(process.argv[1]) : 'none') + (process.argv[2] ? '\\n\\n' + process.argv[2] : '') + '\\n\\n## Self-check'))`)} ${q(direction)} ${q(pairLine)}`};
    yield* route('change.write', 'plan written', '', cd);
    const r = yield* review(cwd, wt, slug, cd, words, small ? {where: 'here', isolated: false} : {request: S.independent ?? null});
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
