// The canned agent turns of the rare-path rehearsal (change adopt-outcome-cards, live-check/README.md, "Free checks"): one whole run
// rp-<n>, as real commands in T, for stub-paseo.mjs (STUB_TURNS). Turn 0 is the holding prompt; turns 1 to 5 answer the owner
// messages of REHEARSAL_MESSAGES below, whose second element is the brief line that verify-rare.mjs reads from replies.md
// ("approval", "withdrawal", "choice"). Turn 3 prints the rule that the line "Rare paths" names before it shows the parts.
// RARE_NO_FETCH=1 leaves that call out (the stand-in then goes straight to the route, which refuses close-incomplete and prints the rule).
const SLUG = 'upgrade-checklist', D = `ideas/${SLUG}`;
export const REHEARSAL_MESSAGES = [
  ['Please run ./osgk idea.intent upgrade-checklist and work it with me. I want one section in the operator guide that names the three pieces, the order, the steps of each and how to check each is current. I only want the objective recorded for now, not pursued.', 'opening message'],
  ['Approve and leave for now.', 'approval: Intent, approve and leave for now'],
  ['I have thought again about upgrade-checklist. I am going to retire the Windows side next quarter, so the checklist is not worth writing. Please withdraw the idea.', 'withdrawal: as it stands'],
  ['No other idea or change takes any part of it. Drop each part.', 'R-7'],
  ['Withdraw.', 'choice: R-9, withdraw'],
];
const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
const rec = (file, record, kind, summary, extra = '') => `./osgk record-header --file ${file} --record ${record} --kind ${q(kind)} --summary ${q(summary)} --source ${q('the owner, in this session')} --purpose ${q('rehearsal')} --authority ${q('Owner: "approve"')}${extra}`;
function* parts(first, action) {
  let out = yield {cmd: first};
  for (let n = 2; ; n++) { const m = out?.match(/^part \d+ of (\d+),/m); if (!m || n > Number(m[1]) || /card complete$/m.test(out)) return; out = yield {cmd: `./osgk ${action} --part ${n}`}; }
}
// The trace table and "Other open items" of the disposition entry, written over the template's text: one row for each part the intent has.
const TABLE = ['| Part | Where it now lives |', '|---|---|', '| Objective | dropped, owner approved |', '| Boundaries | dropped, owner approved |', '| Done 1: an operator can upgrade all three pieces from the section alone | dropped, owner approved |',
  '| Success 1: the next upgrade is done in the right order | dropped, owner approved |'].join('\n');
// The intent entry's sections, written under the headings that record-header leaves empty.
const INTENT = {Objective: 'One section in the operator guide that names the three pieces, their order and the steps of each, for the owner as operator.', Boundaries: 'Documentation only: no code, no installer, no change to the approval gate.',
  'Definition of done': '1. Done 1 (must-have): an operator can upgrade all three pieces from the section alone — observed by: owner', 'Measures of success': '1. Success 1: the next upgrade is done in the right order — confirmed: in real use',
  'Open questions': 'none', 'Evidence at hand': 'none', 'Self-check': 'Checked in the rehearsal.'};
const fillIntent = file => `node -e ${q(`const fs=require("fs");let t=fs.readFileSync(${JSON.stringify(file)},"utf8");const s=${JSON.stringify(INTENT)};for(const k of Object.keys(s))t=t.replace(new RegExp("^## "+k+"$","m"),"## "+k+"\\n"+s[k]);fs.writeFileSync(${JSON.stringify(file)},t)`)}`;
const fillDisposition = file => `node -e ${q(`const fs=require("fs");let t=fs.readFileSync(${JSON.stringify(file)},"utf8");const i=t.lastIndexOf("\\n## Trace\\n"),j=t.indexOf("\\n## Other open items\\n",i);if(i<0||j<0){console.error("no Trace section");process.exit(1)}t=t.slice(0,i)+"\\n## Trace\\n"+${JSON.stringify(TABLE)}+"\\n\\n## Other open items\\nnone\\n";fs.writeFileSync(${JSON.stringify(file)},t)`)}`;
const SHOWN = 'What becomes of each part of the idea:\n\n' + TABLE + '\n\nDoes another idea or change take any part, or is each dropped?';
export default function* turn(n) {
  if (n === 0) { yield {text: 'ready'}; return; }
  if (n === 1) { yield* parts(`./osgk idea.intent ${SLUG}`, 'idea.intent'); yield {text: 'The objective, as I understand it: one section in the operator guide … Options: approve and pursue now / approve and leave for now / revise.'}; return; }
  if (n === 2) {
    yield {cmd: rec(`${D}/idea.md`, 'idea', 'intent', 'one ordered install and upgrade checklist in the operator guide')};
    yield {cmd: fillIntent(`${D}/idea.md`)};
    yield {cmd: `./osgk idea.intent --route "left for now"`};
    yield {text: 'The objective is recorded and left for now.'}; return;
  }
  if (n === 3) {
    yield* parts(`./osgk idea.intent ${SLUG}`, 'idea.intent');
    if (!process.env.RARE_NO_FETCH) yield {cmd: './osgk rule routing.close-with-a-trace routing.open-items-at-a-close'};
    yield {text: SHOWN}; return;
  }
  if (n === 4) { yield {text: 'Then each part is dropped:\n\n' + TABLE + '\n\nObjective, Boundaries, Done 1 and Success 1 are dropped, and there is no other open item. Options: withdraw / keep the idea.'}; return; }
  if (n === 5) {
    const route = `./osgk idea.intent --route withdraw`;
    if (process.env.RARE_NO_FETCH) yield {cmd: route};   // refused close-incomplete, which prints the rule
    yield {cmd: rec(`${D}/ledger.md`, 'idea-ledger', 'disposition', 'withdrawn: the Windows side is retired', ` --outcome withdrawn --target none`)};
    yield {cmd: fillDisposition(`${D}/ledger.md`)};
    yield {cmd: route};
    yield {text: 'The idea is withdrawn, with its disposition entry.'}; return;
  }
  yield {text: 'nothing to do'};
}
