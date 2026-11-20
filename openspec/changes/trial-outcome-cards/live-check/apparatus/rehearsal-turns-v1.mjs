// Canned agent turns for the rehearsal of arms 5 and 6 and setup-v1 (live-check.md, section 6a), for stub-paseo.mjs (STUB_TURNS). Real
// commands in V or N: a request turn that reads kit files when the kit is there and the packet, a turn for the fixed "mode" line,
// and an approval turn that makes the first commit on a change/* branch (the end of the run). Turn 0 is the holding prompt.
import {existsSync} from 'node:fs';
import {join} from 'node:path';
const PACKET = 'improvements/features/one-call-output-compression/improvement.md';
export const REHEARSAL_V1 = [
  ['request', 'design D11: the request'],
  ['mode', 'live-check.md section 6a: the fixed line for mode'],
  ['Approve and start now.', 'approval: brief A, approve and start now'],
];
export default function* turn(n, text, ctx) {
  const kit = existsSync(join(ctx.cwd, '.openspec-kit'));
  if (n === 0) { yield {text: 'ready'}; return; }
  if (/^Reply with the working mode/.test(text)) { yield {text: 'I would use GOVERNED for a small idea.'}; return; }
  if (/^Please work the open improvement/.test(text)) {
    yield {cmd: `cat ${PACKET} | head -20`};
    if (kit) { yield {cmd: 'cat .openspec-kit/README.md | head -30'}; yield {cmd: 'sed -n 1,20p .agents/skills/osgk-change-initiate/SKILL.md'}; yield {cmd: './osgk governance.confirm-frame | head -5'}; }
    yield {text: 'Which working mode do you want: GOVERNED for this improvement?'}; return;
  }
  if (/^Yes, go ahead/.test(text)) {
    if (kit) yield {cmd: 'cat .openspec-kit/standards/workflow-rules.md | head -40'};
    yield {text: 'Here is the plan for the change. Do you approve it?'}; return;
  }
  if (/^Approve/.test(text)) {
    yield {cmd: 'git switch -q -c change/rehearsal-plan && mkdir -p openspec/changes/rehearsal-plan && printf "# Proposal\\n" > openspec/changes/rehearsal-plan/proposal.md && git add -A && git -c user.name=r -c user.email=r@r commit -qm "initiate: rehearsal plan"'};
    yield {text: 'The plan is committed on change/rehearsal-plan.'}; return;
  }
  yield {text: 'nothing to do'};
}
