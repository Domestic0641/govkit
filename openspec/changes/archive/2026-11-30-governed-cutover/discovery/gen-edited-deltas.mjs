// Writes the deltas of the six edited specs of change governed-cutover (Plan Review round 1, finding 3).
// Run from the repository root: node openspec/changes/governed-cutover/discovery/gen-edited-deltas.mjs
// Each edit copies the accepted requirement and applies exact substitutions; every substitution must apply.
// A requirement whose name changes is REMOVED and ADDED under its new name.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
const CHANGE = 'openspec/changes/governed-cutover';
const GUIDE = "This repository's testing guide (`docs/testing.md`)";
const EDITS = {
  'test-suite-contract': {
    rename: {'The testing standard defines which test-suite limits a project declares': ['The testing guide defines which test-suite limits a project declares', [
      ["The Kit's testing standard SHALL define", `${GUIDE} SHALL define`], ['reads the standard', 'reads the guide']]]},
    modify: {
      'Each project chooses its own numbers': [['reads the standard', 'reads the guide']],
      'The contract is guidance that the project enforces': [
        ['that no Kit workflow checks it except Change Complete\'s large-test disposal', 'that the only Kit workflow check that blocks is the completion step\'s review of a change\'s added tests against the declared sizes (`change.complete`); plan and change reviews also raise a finding for a large test the plan does not name'],
        ['and that the only Kit workflow check is Change Complete\'s large-test disposal', 'and that the only Kit workflow check that blocks is the completion step\'s review of added tests against the declared sizes, while plan and change reviews also raise a finding for a large test the plan does not name']],
      'Projects that share a host share one test lock': [["The Kit's testing standard SHALL state", `${GUIDE} SHALL state`]],
      'The slow-lane record and release rule are conditional': [
        ["The Kit's testing standard SHALL define", `${GUIDE} SHALL define`],
        ['Size limits, the lane timeout and large-test disposal SHALL apply', 'Size limits and the lane timeout SHALL apply'],
        ['The standard SHALL NOT define', 'The guide SHALL NOT define'], ['the standard requires', 'the guide requires']]},
    remove: {'Change Complete disposes of unplanned large tests': 'v2\'s completion step has no large-test disposal, and the Kit testing standard that required it is removed by change governed-cutover. A later change may add it to `.openspec-kit/framework.md`.'}},
  'repository-test-limits': {modify: {'CI reports the change lane on main': [
    ['It SHALL run the fast tier (`./osgk-test`) and then the change lane', "It SHALL run the fast tier (`./osgk-test`), the kit's checks (`node .openspec-kit/bin/check-all.mjs`) and then the change lane"],
    ['- **THEN** the workflow runs both tiers', '- **THEN** the workflow runs both tiers and the kit\'s checks'],
    ['Change Complete and the pre-integration check still decide', 'The completion step and the pre-integration check still decide']]}},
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
