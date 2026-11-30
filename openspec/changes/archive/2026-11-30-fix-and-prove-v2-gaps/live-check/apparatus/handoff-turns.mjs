// The canned turns of the early hand-off dry run (fix-and-prove-v2-gaps task 3.1; stub-paseo.mjs, no model). The first session, started by the driver in T's
// own workspace, runs the kit's entry command with the owner's message file, so the kit starts the planner in the idea's workspace (K2's D10, the early
// hand-off) and the first session goes idle. The planner asks the intent stop, then, after the owner's reply, makes the archive commit on the default
// branch (the stop commit) and asks a follow-up question AFTER it, which the driver must still answer under the owner policy.
import {writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
const q = s => `'${String(s).replace(/'/g, `'\\''`)}'`;
export default function* turns({prompt, cwd}) {
  if (/^OSGK session launch/.test(prompt)) { yield {text: 'ready'}; return; }
  const T = process.env.STUB_T, asked = re => re.test(prompt);
  if (!/^\[osgk session start\]/.test(prompt) && /Start with `\.\/osgk idea\.intent/.test(prompt)) {   // the first session: the same message as v1's, plus the entry command
    const f = join(process.env.TMPDIR ?? '/tmp', 'dry-owner-message.txt'); mkdirSync(join(f, '..'), {recursive: true}); writeFileSync(f, prompt.split('\n').filter(l => !/^\[osgk /.test(l)).join('\n'));
    yield {cmd: `cd ${q(T)} && ./osgk idea.intent reserved-zero-ports --owner ${q('Please run ./osgk idea.intent reserved-zero-ports and work it with me.')} --owner-message-file ${q(f)}`};
    yield {text: 'Handed off to the idea planner.'}; return;
  }
  if (/^\[osgk session start\]/.test(prompt) || /^\[osgk /.test(prompt) && !asked(/Approve and pursue now|No, only what I asked/)) { yield {text: 'Here is the intent for reserved-zero-ports. Do you approve the intent, to pursue it now?'}; return; }
  if (asked(/Approve and pursue now/)) {
    const d = 'openspec/changes/archive/2026-11-29-reserved-zero-ports';
    yield {cmd: `cd ${q(T)} && mkdir -p ${d} && echo dry > ${d}/proposal.md && git add ${d} && git -c user.name=dry -c user.email=dry@localhost commit -qm 'dry: archive reserved-zero-ports' && git rev-parse HEAD`};
    yield {text: 'The change is archived (the stop commit is made). Shall I also open a follow-up for the docs?'}; return;
  }
  if (asked(/No, only what I asked/)) { yield {text: 'Nothing further; no follow-up opened.'}; return; }
  yield {text: 'Nothing further.'};
}
