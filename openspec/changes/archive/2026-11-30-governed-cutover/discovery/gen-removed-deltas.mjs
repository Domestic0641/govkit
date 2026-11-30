// Writes the REMOVED-requirement deltas of change governed-cutover from the accepted specs.
// Run from the repository root: node openspec/changes/governed-cutover/discovery/gen-removed-deltas.mjs
// Retired capabilities get only REMOVED blocks; rewritten ones get REMOVED blocks followed by the
// hand-written ADDED section kept in discovery/added/<capability>.md.
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
const CHANGE = 'openspec/changes/governed-cutover';
const RETIRED = ['agent-action-runtime', 'governance-action-qualification', 'roadmap-development', 'improvement-reporting',
  'change-execution', 'change-review', 'change-update', 'change-completion', 'governed-review', 'documentation-management', 'same-context-rewrite', 'toolkit-upgrade',
  // Plan Review round 1, finding 3 (owner "Approve"): v1 runtime and release specs, rewritten with item V.
  'project-runtime-selection', 'private-release-acquisition', 'release-readiness',
  // Task 6.4 escalation (owner "Approve"): v1 command specs, and specs restating workflow rules now in framework.md.
  'default-branch-integration', 'project-integration-check', 'line-ending-tolerance',
  'evidence-driven-exploration', 'live-behaviour-checks'];
// governed-work, change-initiation and plan-review are not retired by delta: each holds text outside any
// requirement block that OpenSpec 1.14.1 refuses to drop on archive (Plan Review round 1). The swap script
// deletes those three folders instead (design D2, D6).
// experiment-readiness joined them at the task 6.4 escalation, for the same reason.
const SWAP_DELETED = ['governed-work', 'change-initiation', 'plan-review', 'experiment-readiness'];
const REWRITTEN = ['distribution-boundary', 'toolkit-installation', 'openspec-runtime-integration'];
const MIGRATION = '`.openspec-kit/framework.md` is the normative text for this behaviour from the cutover on (capability `governance-framework`); the v1 text stays readable at the tag `v1-final`.';
const counts = {};
for (const cap of [...RETIRED, ...REWRITTEN]) {
  const src = readFileSync(join('openspec/specs', cap, 'spec.md'), 'utf8');
  const names = [...src.matchAll(/^### Requirement: (.+?)\s*$/gm)].map(m => m[1]);
  const rewritten = REWRITTEN.includes(cap);
  const reason = rewritten
    ? 'Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.'
    : 'The v1 Governance Kit this requirement described is removed by change governed-cutover.';
  let out = '## REMOVED Requirements\n\n' + names.map(n =>
    `### Requirement: ${n}\n**Reason**: ${reason}\n**Migration**: ${rewritten ? 'See the ADDED requirements of this capability.' : MIGRATION}\n`).join('\n');
  if (rewritten) {
    const added = join(CHANGE, 'discovery/added', `${cap}.md`);
    if (!existsSync(added)) throw Error(`missing ${added}`);
    out += '\n' + readFileSync(added, 'utf8');
  }
  mkdirSync(join(CHANGE, 'specs', cap), {recursive: true});
  writeFileSync(join(CHANGE, 'specs', cap, 'spec.md'), out);
  counts[cap] = names.length;
}
for (const cap of SWAP_DELETED) if (existsSync(join(CHANGE, 'specs', cap))) throw Error(`remove ${CHANGE}/specs/${cap}: it is deleted by the swap`);
console.log(JSON.stringify(counts));
