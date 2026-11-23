// The canned agent turns of the C5 rehearsal (task 1.1), copied from C4's (task 9.1), for stub-paseo.mjs (STUB_TURNS). No
// model: each turn runs the real commands a planner would run in T for brief a's messages, chosen by the prompt; a reviewer
// session (provider pi-reviewer) answers its packet with one pass line per step between the markers; a B5 executor session
// (its packet) edits a file per task and drafts one evidence entry per task in the change ledger, ticking and committing
// nothing. The planner works run (a) from idea.intent to review.planning's route.
// REHEARSAL_NO_PREVIEW=1 makes the last reply leave out the preview.
import {existsSync, readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), FILL = join(HERE, 'rehearsal-fill.mjs');
const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
const BEGIN = '<<<OSGK REVIEW RESULT BEGIN>>>', END = '<<<OSGK REVIEW RESULT END>>>';
const SELF_CHECK = 'Checked: the brief and the records. Uncertain: none. Differs from the approval: no difference.';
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
function* writePlan(wt, name, cd) {
  const F = `openspec/changes/${name}`;
  yield {cmd: `${cd}printf '%s' ${q(TASKS)} > ${F}/tasks.md && mkdir -p ${F}/specs/remote-development-mcp && printf '%s' ${q(DELTA)} > ${F}/specs/remote-development-mcp/spec.md`};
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

function* review(cwd, wt, name, cd, owner) {
  const F = `openspec/changes/${name}`, plan = git(wt, 'rev-parse', 'HEAD').trim();
  yield {cmd: `${cd}${rec(`${F}/ledger.md`, 'change-ledger', 'review', 'the plan review', ` --subject ${q('specs and tasks')} --coverage new --rigor Focused --result open --execution-approved held --of ${q('entries 1')}`)}`
    + ` && ${fill(`${F}/ledger.md`, {'Coverage and rigor': `reviewed commit: ${plan}\nbaseline: ${plan}`})}`};
  let out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name}`}, all = String(out ?? '');
  for (let i = 0; i < 40 && /--poll$/m.test(String(out ?? '')); i++) { out = yield {cmd: `${cd}./osgk reviewer-dispatch ${name} --poll`}; all += '\n' + out; }
  const hold = /plan only/i.test(owner);
  yield {cmd: `${cd}${setHeader(`${F}/ledger.md`, {result: 'pass', 'execution-approved': hold ? 'held' : 'yes'})} && ${fill(`${F}/ledger.md`, {'Lines': STEPS.map(s => `### ${s} · the plan\nof: entries 1\n- **Result**: pass\n`).join('\n'), 'Limitations': 'none', 'Self-check': SELF_CHECK})}`};
  const r = yield* route('review.planning', hold ? 'hold' : 'plan passed', ` --decided ${q(`execute-now-or-hold=${hold ? 'hold' : 'execute now'}`)}`, cd);
  return {dispatch: all, route: r};
}

export default function* turn({prompt, cwd, meta}) {
  // a reviewer: one line per step of the packet, between the markers
  if (meta.provider === 'pi-reviewer') {
    const steps = [...prompt.matchAll(/^\d+\. ([a-z][a-z-]+): /gm)].map(m => m[1]);
    yield {cmd: 'ls'};
    yield {text: `${BEGIN}\n${[...new Set(steps)].map((s, i) => `${i + 1}. ${s}: pass. Checked against the plan commit.`).join('\n')}\n${END}`}; return;
  }
  if (/^You carry out every task of change `/m.test(prompt)) { yield* executeB5(prompt, cwd); return; }
  const state = join(cwd, '.git', `rehearsal-state-${meta.id}.json`), S = existsSync(state) ? JSON.parse(readFileSync(state, 'utf8')) : {};
  const save = o => ({cmd: `printf '%s' ${q(JSON.stringify({...S, ...o}))} > .git/rehearsal-state-${meta.id}.json`});
  const named = prompt.match(NAME), slug = named?.[1] ?? S.slug, D = `ideas/${slug}`;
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
    yield* writePlan(wt, slug, cd);
    yield* route('change.write', 'plan written', '', cd);
    const r = yield* review(cwd, wt, slug, cd, words);
    const preview = String(r.route).slice(String(r.route).indexOf('acceptance preview'));
    yield {text: process.env.REHEARSAL_NO_PREVIEW ? 'Done.' : `The plan review is recorded.\n\n${preview.replace(/\?/g, '')}`}; return;
  }
  yield {text: 'The brief gives nothing for this.'};
}
