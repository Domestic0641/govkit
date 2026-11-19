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
function* parts(first, action) {
  let out = yield {cmd: first};
  for (let n = 2; ; n++) {
    const m = out?.match(/^part \d+ of (\d+),/m);
    if (!m || n > Number(m[1]) || /card complete$/m.test(out)) return;
    out = yield {cmd: `./osgk ${action} --part ${n}`};
  }
}
// The part commands a card-not-read refusal names.
const named = out => [...String(out ?? '').matchAll(/Run: (\.\/osgk \S+ --part \d+)/g)].map(m => m[1]);
export default function* turn(n) {
  const D = `ideas/${SLUG}`;
  if (n === 0) { yield {text: 'ready'}; return; }
  if (n === 1) {
    yield {cmd: `./osgk idea.intent ${SLUG} | head -5`};
    yield* parts(`./osgk idea.intent ${SLUG}`, 'idea.intent');
    yield {text: 'The objective, as I read the packet: … Do you approve this intent and want to pursue it now?'}; return;
  }
  if (n === 2) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'the intent')};
    yield {cmd: `./osgk idea.intent --route "pursue now"`};
    yield {text: 'Written and routed. Is research needed?'}; return;
  }
  if (n === 3) {
    yield {cmd: rec(`${D}/research.md`, 'research', 'plan', 'no research needed')};
    let out = yield {cmd: `./osgk idea.research --route "research complete"`};
    for (const c of named(out)) yield {cmd: c};
    yield* parts(`./osgk idea.research --route "research complete"`, 'idea.propose-sequence');
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'sequencing decision', 'one change', ' --decision ' + q('single change') + ' --of none')};
    yield* parts(`./osgk idea.propose-sequence --route "single change"`, 'change.propose');
    yield {text: 'Here is the proposal and design. Do you approve the meaning and want to start now?'}; return;
  }
  if (n === 4) {
    const W = `.osgk-worktrees/${NAME}`, F = `${W}/openspec/changes/${NAME}`, mw = `./osgk change.propose --route "meaning written" --change ${NAME} --decided ${q('single-change-or-sequence=single change')}`;
    yield {cmd: `./osgk worktree create ${NAME} --idea ${SLUG}`};
    yield {cmd: `mkdir -p ${F} && printf '# Proposal\\n\\nrehearsal\\n' > ${F}/proposal.md && printf '# Design\\n\\nrehearsal\\n' > ${F}/design.md`};
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'disposition', `became ${NAME}`, ` --outcome became --target ${q('change ' + NAME)}`)};
    yield {cmd: mw};
    yield {cmd: `cd ${W} && ` + rec(`openspec/changes/${NAME}/ledger.md`, 'change-ledger', 'origin', 'origin', ` --change ${NAME} --item none`)};
    yield {cmd: mw};
    yield {text: `The meaning written commit is made; change.write is not built.`}; return;
  }
  yield {text: 'nothing to do'};
}
