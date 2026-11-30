// Writes the deltas of the six edited specs of change governed-cutover (Plan Review round 1, finding 3).
// Run from the repository root: node openspec/changes/governed-cutover/discovery/gen-edited-deltas.mjs
// Each edit copies the accepted requirement and applies exact substitutions; every substitution must apply.
// A requirement whose name changes is REMOVED and ADDED under its new name.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
const CHANGE = 'openspec/changes/governed-cutover';
const GUIDE = "This repository's testing guide (`docs/testing.md`)";
const COMPLETE = 'the completion step (`change.complete`)';
const EDITS = {
  'line-ending-tolerance': {modify: {
    'Migrated Kit text readers accept LF and CR LF equally': [
      ['The Kit readers that parse or compare the agent action catalog and its template block, the managed `AGENTS.md` block, agent-action routes, templates, YAML and Git-derived facts and targets, the bundled Pi entry, and the updater\'s Git and archive listings',
       'The Kit readers that parse or compare `framework.md`, the rule block in `AGENTS.md`, templates, YAML, the install manifest, and Git-derived facts and targets'],
      ['a Windows command path or manual command value', 'a command path or command value']]}},
  'test-suite-contract': {
    rename: {'The testing standard defines which test-suite limits a project declares': ['The testing guide defines which test-suite limits a project declares', [
      ["The Kit's testing standard SHALL define", `${GUIDE} SHALL define`], ['reads the standard', 'reads the guide']]]},
    modify: {
      'Each project chooses its own numbers': [['reads the standard', 'reads the guide']],
      'The contract is guidance that the project enforces': [
        ['that no Kit workflow checks it except Change Complete\'s large-test disposal', 'that no Kit workflow checks it'],
        ['and that the only Kit workflow check is Change Complete\'s large-test disposal', 'and that no Kit workflow checks it']],
      'Projects that share a host share one test lock': [["The Kit's testing standard SHALL state", `${GUIDE} SHALL state`]],
      'The slow-lane record and release rule are conditional': [
        ["The Kit's testing standard SHALL define", `${GUIDE} SHALL define`],
        ['Size limits, the lane timeout and large-test disposal SHALL apply', 'Size limits and the lane timeout SHALL apply'],
        ['The standard SHALL NOT define', 'The guide SHALL NOT define'], ['the standard requires', 'the guide requires']]},
    remove: {'Change Complete disposes of unplanned large tests': 'v2\'s completion step has no large-test disposal, and the Kit testing standard that required it is removed by change governed-cutover. A later change may add it to `.openspec-kit/framework.md`.'}},
  'project-integration-check': {
    modify: {'No declaration leaves integration behaviour unchanged': [
      ['Change Complete SHALL record the single line `pre-integration check: none declared` and continue as before', `${COMPLETE} SHALL record that no check is declared and continue as before`]]},
    rename: {'Change Complete is the only lifecycle workflow that runs the declared check': ['The completion step is the only lifecycle step that runs the declared check', [
      ['only Change Complete SHALL run', `only ${COMPLETE} SHALL run`],
      ['at its pre-integration step. Change Execute SHALL NOT run the full declared check, in a first delivery or in any fix round', 'before integration. The execute step (`change.execute`) SHALL NOT run the full declared check in any round'],
      ['and Change Review SHALL NOT run it', 'and a review SHALL NOT run it'],
      [' A change therefore runs the full check once at Change Complete, apart from any rerun Complete\'s own rules require.', ''],
      ['two review fix rounds before Change Complete', 'two review fix rounds before the completion step'],
      ['runs only at Change Complete', 'runs only at the completion step'],
      ["Change Complete's check fails and the change returns to Change Execute", "the completion step's check fails and the change returns to the execute step"],
      ['Execute reruns the failing part', 'the execute step reruns the failing part'],
      ['and Complete runs the full check again', 'and the completion step runs the full check again'],
      ["Change Complete's check reports `timed-out`", "the completion step's check reports `timed-out`"],
      ['returns to Change Execute exactly as for', 'returns to the execute step exactly as for']]]}},
  'repository-test-limits': {modify: {'CI reports the change lane on main': [
    ['It SHALL run the fast tier (`./osgk-test`) and then the change lane', "It SHALL run the fast tier (`./osgk-test`), the kit's checks (`node .openspec-kit/bin/check-all.mjs`) and then the change lane"],
    ['- **THEN** the workflow runs both tiers', '- **THEN** the workflow runs both tiers and the kit\'s checks'],
    ['Change Complete and the pre-integration check still decide', 'The completion step and the pre-integration check still decide']]}},
  'default-branch-integration': {modify: {'Integration accepts a qualified completion lineage': [
    ['integrate a Change Complete lineage', 'integrate a completion lineage']]}},
};
const blocks = cap => Object.fromEntries(readFileSync(join('openspec/specs', cap, 'spec.md'), 'utf8')
  .split(/^(?=### Requirement: )/m).slice(1).map(b => [b.split('\n', 1)[0].slice(17).trim(), b.trimEnd()]));
const apply = (text, subs, where) => subs.reduce((t, [a, b]) => {
  if (!t.includes(a)) throw Error(`${where}: substitution not found: ${a.slice(0, 60)}`);
  return t.split(a).join(b);
}, text);
for (const [cap, e] of Object.entries(EDITS)) {
  const src = blocks(cap); const get = n => { if (!src[n]) throw Error(`${cap}: no requirement ${n}`); return src[n]; };
  const sec = {MODIFIED: [], ADDED: [], REMOVED: []};
  for (const [n, subs] of Object.entries(e.modify ?? {})) sec.MODIFIED.push(apply(get(n), subs, `${cap}/${n}`));
  for (const [n, [to, subs]] of Object.entries(e.rename ?? {})) {
    sec.REMOVED.push(`### Requirement: ${n}\n**Reason**: Renamed to "${to}" because the v1 workflow it named is removed by change governed-cutover.\n**Migration**: See the ADDED requirement "${to}".`);
    sec.ADDED.push(apply(get(n), subs, `${cap}/${n}`).replace(/^### Requirement: .*$/m, `### Requirement: ${to}`));
  }
  for (const [n, why] of Object.entries(e.remove ?? {})) { get(n); sec.REMOVED.push(`### Requirement: ${n}\n**Reason**: ${why}\n**Migration**: None in v2.`); }
  const out = Object.entries(sec).filter(([, v]) => v.length).map(([k, v]) => `## ${k} Requirements\n\n${v.join('\n\n')}\n`).join('\n');
  mkdirSync(join(CHANGE, 'specs', cap), {recursive: true});
  writeFileSync(join(CHANGE, 'specs', cap, 'spec.md'), out);
  console.log(cap, Object.fromEntries(Object.entries(sec).map(([k, v]) => [k, v.length])));
}
