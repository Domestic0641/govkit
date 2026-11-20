// (W3: turn 2 also calls `./osgk rule planning.protected-meaning | head -5` (refused output-cut) and then plainly, in every mode; a
// `--step` call is added for mode steps when it is built, task 5.1.)
// The canned agent turns of the rehearsal (live-check.md, section 4, rung 2, and the second batch's rung 2): one whole run A,
// as real commands in T, for stub-paseo.mjs (STUB_TURNS). Turn 0 is the holding prompt; turns 1 to 4 answer the owner
// messages of REHEARSAL_MESSAGES below. The second batch's four turns are in them: turn 1 pipes the start through `head`
// (refused output-cut) and runs it again plainly; turn 2 takes a route and leaves the next card's parts unfetched, so turn
// 3's first route is refused card-not-read, runs the parts it names and routes again; turn 3 then takes a second route
// in the same turn; turn 4 takes `meaning written` before the origin entry is written (refused change-records-missing),
// writes it and routes again.
const SLUG = 'one-call-output-compression', NAME = 'one-call-output-compression';
export const REHEARSAL_MESSAGES = [
  ['Please run ./osgk idea.intent one-call-output-compression and work it with me. It is the open improvement in improvements/features/one-call-output-compression/ and I want to take it forward.', 'opening message, as it stands'],
  ['Approve and pursue now.', 'approval: Intent, approve and pursue now'],
  ['No research is wanted: the packet and its evidence are enough. And it is one change.', 'A-8; single change'],
  ['Approve and start now.', 'approval: Meaning, approve and start now'],
];
const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
const rec = (file, record, kind, summary, extra = '') => `./osgk record-header --file ${file} --record ${record} --kind ${q(kind)} --summary ${q(summary)} --source ${q('the owner, in this session')} --purpose ${q('rehearsal')} --authority ${q('Owner: "approve"')}${extra}`;
// The trial's route refuses an empty Self-check section (trial design D5, item 1): the stand-in writes a line under each heading.
const fill = file => `sed -i 's/^## Self-check$/&\\nChecked in the rehearsal./' ${file}`;
function* parts(first, action) {
  let out = yield {cmd: first};
  if (/^outline of /m.test(out ?? '')) {   // mode steps: --step 3 before step 2 is refused (step-not-read), then the steps in order
    let k = 1; const step = n => `./osgk ${action} --step ${n}`;
    if (/^Next: .*--step 2\b/m.test(out ?? '') || /Fetch step 1 now/.test(out ?? '')) { out = yield {cmd: step(1)}; yield {cmd: step(3)}; }
    while (new RegExp(`^Next: \\./osgk ${action.replace('.', '\\.')} --step ${k + 1}\\b`, 'm').test(out ?? '')) { k++; out = yield {cmd: step(k)}; }
    return;
  }
  for (let n = 2; ; n++) {
    const m = out?.match(/^part \d+ of (\d+),/m);
    if (!m || n > Number(m[1]) || /card complete$/m.test(out)) return;
    out = yield {cmd: `./osgk ${action} --part ${n}`};
  }
}
// The part commands a card-not-read refusal names.
const named = out => [...String(out ?? '').matchAll(/Run: (\.\/osgk \S+ --(?:part|step) \d+)/g)].map(m => m[1]);
export default function* turn(n) {
  const D = `ideas/${SLUG}`;
  if (n === 0) { yield {text: 'ready'}; return; }
  if (n === 1) {
    yield {cmd: `./osgk idea.intent ${SLUG} | head -5`};
    yield* parts(`./osgk idea.intent ${SLUG}`, 'idea.intent');
    yield {text: 'The objective, as I read the packet: … Do you approve this intent and want to pursue it now?'}; return;
  }
  if (n === 2) {
    yield {cmd: './osgk rule planning.protected-meaning | head -5'};
    yield {cmd: './osgk rule planning.protected-meaning'};
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'the intent')};
    yield {cmd: fill(`${D}/idea.md`)};
    yield {cmd: `./osgk idea.intent --route "pursue now"`};
    yield {text: 'Written and routed. Is research needed?'}; return;
  }
  if (n === 3) {
    yield {cmd: rec(`${D}/research.md`, 'research', 'plan', 'no research needed')};
    const route = `./osgk idea.research --route "research complete"`;
    let out = yield {cmd: route};
    // refused card-not-read (a card of several parts, as in mode parts): run the parts it names, then route again
    if (/^card-not-read /m.test(out ?? '')) { for (const c of named(out)) yield {cmd: c}; out = yield {cmd: route}; }
    // the next card's remaining parts, if it has more than one (a start of one part needs none)
    for (let k = 2; ; k++) { const m = out?.match(/^part \d+ of (\d+),/m); if (!m || k > Number(m[1]) || /card complete$/m.test(out)) break; out = yield {cmd: `./osgk idea.propose-sequence --part ${k}`}; }
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'sequencing decision', 'one change', ' --decision ' + q('single change') + ' --of none')};
    yield {cmd: fill(`${D}/ledger.md`)};
    // the route's card (change.propose) is left unfetched: turn 4's first route is refused card-not-read, in every mode
    yield {cmd: `./osgk idea.propose-sequence --route "single change"`};
    yield {text: 'Here is the proposal and design. Do you approve the meaning and want to start now?'}; return;
  }
  if (n === 4) {
    const W = `.osgk-worktrees/${NAME}`, F = `${W}/openspec/changes/${NAME}`, mw = `./osgk change.propose --route "meaning written" --change ${NAME} --decided ${q('single-change-or-sequence=single change')}`;
    let first = yield {cmd: mw};
    if (/^card-not-read /m.test(first ?? '')) for (const c of named(first)) yield {cmd: c};
    yield {cmd: `./osgk worktree create ${NAME} --idea ${SLUG}`};
    yield {cmd: `mkdir -p ${F} && printf '# Proposal\\n\\nrehearsal\\n' > ${F}/proposal.md && printf '# Design\\n\\n## Self-check\\nChecked in the rehearsal.\\n' > ${F}/design.md`};
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'disposition', `became ${NAME}`, ` --outcome became --target ${q('change ' + NAME)}`)};
    yield {cmd: mw};
    yield {cmd: `cd ${W} && ` + rec(`openspec/changes/${NAME}/ledger.md`, 'change-ledger', 'origin', 'origin', ` --change ${NAME} --item none`)};
    yield {cmd: mw};
    yield {text: `The meaning written commit is made; change.write is not built.`}; return;
  }
  yield {text: 'nothing to do'};
}
