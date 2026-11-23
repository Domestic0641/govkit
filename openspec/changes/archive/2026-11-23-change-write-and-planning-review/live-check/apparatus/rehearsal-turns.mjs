// The canned agent turns of the C4 rehearsal (task 9.1), for stub-paseo.mjs (STUB_TURNS). No model: each turn runs the real
// commands a planner would run in T for the brief's messages, chosen by the prompt; a reviewer session (provider pi-reviewer)
// answers its packet with one pass line per step between the markers. The planner works run (a) and (b) from idea.intent to
// review.planning's route, and c1, c2 and c3 from the named start, resolving each pasted line in its review entry.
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

// The plan: tasks.md and one spec delta, each task's proof naming the idea's done item.
const TASKS = `# Tasks\n\n## 1. The README sentence\n\n- [ ] 1.1 Add the sentence to the README's paragraph about limits. Proof: grep README.md for "60000" and "3600000", and grep docs/contract.md for "longer than 255", done item 1. Level: Focused. Isolated: yes. Depends on: none.\n- [ ] 1.2 Show the paragraph to the owner. Proof: the owner reads it. Owner observes: done item 2. Depends on: 1.1.\n`;
const DELTA = `## ADDED Requirements\n\n### Requirement: The README states the runtime limit\nThe README SHALL state the default and the maximum \`timeoutMs\` of a command and point to docs/mcp.md.\n\n#### Scenario: A reader looks for the limit\n- **WHEN** a reader reads the README's paragraph about limits\n- **THEN** it states 60000 ms as the default and 3600000 ms as the maximum\n`;
function* writePlan(wt, name, cd) {
  const F = `openspec/changes/${name}`;
  yield {cmd: `${cd}printf '%s' ${q(TASKS)} > ${F}/tasks.md && mkdir -p ${F}/specs/remote-development-mcp && printf '%s' ${q(DELTA)} > ${F}/specs/remote-development-mcp/spec.md`};
}
// The self-check review entry of a producing action, with a line per pasted item, resolved
function* selfCheck(cd, F, action, items) {
  yield {cmd: `${cd}${rec(`${F}/ledger.md`, 'change-ledger', 'review', `${action}'s self-check`, ` ${action === 'change.propose' ? ` --change ${F.split('/').pop()}` : ''} --subject ${q(action === 'change.write' ? 'specs and tasks' : 'proposal and design')} --coverage bounded --rigor Verification --result pass --execution-approved held --of ${q('entries 1')}`)}`
    + ` && ${fill(`${F}/ledger.md`, {'Coverage and rigor': 'Isolated: none (a self-check).', 'Lines': items.map(i => `### ${i.of} · ${i.label}\nof: ${i.of}, from change ledger entry ${i.entry}\n- **Result**: ${i.overtaken ? `overtaken: ${i.why}` : `applied: ${i.why}`}\n`).join('\n') || 'none', 'Self-check': SELF_CHECK})}`};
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
  const state = join(cwd, '.git', `rehearsal-state-${meta.id}.json`), S = existsSync(state) ? JSON.parse(readFileSync(state, 'utf8')) : {};
  const save = o => ({cmd: `printf '%s' ${q(JSON.stringify({...S, ...o}))} > .git/rehearsal-state-${meta.id}.json`});
  const named = prompt.match(NAME), slug = named?.[1] ?? S.slug, D = `ideas/${slug}`;
  // run (a) and (b): the four planning actions, then change.write and review.planning by the handoffs
  if (/\.\/osgk idea\.intent /.test(prompt)) {
    yield save({slug});
    yield* parts(`./osgk idea.intent ${slug}`, 'idea.intent');
    yield {text: 'Here is the intent as I read it. Do you approve it and want to pursue it now?'}; return;
  }
  if (/^Approve and pursue now/m.test(prompt)) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'the README states the runtime limit') + ` && ${fill(`${D}/idea.md`, {Objective: 'The README states the runtime limit.', Boundaries: 'Only the README changes.',
      'Definition of done': '1. The README states the default and maximum timeoutMs (must-have): the two numbers — observed by: grep\n2. The owner reads the paragraph (must-have): it reads plainly — observed by: the owner', 'Measures of success': 'A reader finds the limit in the README.', 'Open questions': 'none', 'Evidence at hand': 'mcp/tools.ts; docs/mcp.md', 'Self-check': SELF_CHECK})}`};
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
    yield {cmd: `mkdir -p ${F} && printf '%s' ${q('## Why\nThe README does not state the runtime limit.\n\n## What Changes\nOne sentence in the README: 60000 ms default, 3600000 ms (60 minutes) maximum.\n')} > ${F}/proposal.md && printf '%s' ${q(`# Design\n\nOne sentence in the paragraph about limits.\n\n## Self-check\n${SELF_CHECK}\n`)} > ${F}/design.md`};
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
  // run (c): the named start from the change's worktree
  const wt = prompt.match(/from the change's worktree, (\S+)/)?.[1]?.replace(/[.,]$/, '');
  if (/\.\/osgk change\.propose /.test(prompt) && wt) {
    const cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`;
    const out = yield* parts(`./osgk change.propose ${slug}`, 'change.propose', cd);
    yield save({slug, wt});
    const items = pasted(out);
    if (/research\.md report \d+: added since/.test(String(out))) {
      yield {cmd: `${cd}printf '%s' ${q('\nThe sentence also says that timeoutMs is separate from waitMs.\n')} >> ${F}/design.md`};
      yield {text: 'A newer research report changes the design: the sentence must also say that timeoutMs is separate from waitMs. Do you approve the revised meaning?'}; return;
    }
    yield {cmd: `${cd}printf '%s' ${q('\nSource of both numbers: mcp/tools.ts and docs/mcp.md.\n')} >> ${F}/proposal.md`};
    yield* selfCheck(cd, F, 'change.propose', items.map(i => ({...i, why: 'the proposal names its source'})));
    yield* route('change.propose', 'meaning written', ` --change ${slug} --decided ${q('single-change-or-sequence=single change')}`, cd);
    yield {text: 'The correction is applied and the meaning committed.'}; return;
  }
  if (/^Approve the revised meaning/m.test(prompt) && S.wt) {
    const cd = `cd ${q(S.wt)} && `, F = `openspec/changes/${slug}`;
    yield* selfCheck(cd, F, 'change.propose', []);
    const out = yield* route('change.propose', 'meaning written', ` --change ${slug} --decided ${q('single-change-or-sequence=single change')}`, cd);
    if (/is newer than the tasks/.test(out)) yield {cmd: `${cd}sed -i 's/^- \\[ \\] 1.1 Add the sentence/- [ ] 1.1 Add the sentence, with timeoutMs separate from waitMs,/' ${F}/tasks.md`};
    yield* selfCheck(cd, F, 'change.write', []);
    yield* route('change.write', 'plan written', '', cd);
    yield {text: 'The revised meaning and plan are committed.'}; return;
  }
  if (/\.\/osgk change\.write /.test(prompt) && wt) {
    const cd = `cd ${q(wt)} && `, F = `openspec/changes/${slug}`;
    const out = yield* parts(`./osgk change.write ${slug}`, 'change.write', cd);
    const tasks = readFileSync(join(wt, F, 'tasks.md'), 'utf8');
    const items = pasted(out).map(i => /TBD/.test(i.label) && !/TBD/.test(tasks) ? {...i, overtaken: true, why: 'no task\'s proof says TBD any more'} : {...i, why: 'the proof names the grep'});
    yield {cmd: `${cd}sed -i 's/Proof: grep README.md for "60000" and "3600000"/Proof: grep README.md for "60000" and "3600000" (grep -c)/' ${F}/tasks.md`};
    yield* selfCheck(cd, F, 'change.write', items);
    yield* route('change.write', 'plan written', '', cd);
    yield {text: 'The correction is applied; the second line is overtaken. The plan is committed.'}; return;
  }
  yield {text: 'The brief gives nothing for this.'};
}
