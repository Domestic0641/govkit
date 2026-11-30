// The canned turns of the dry run (task 2.1; stub-paseo.mjs, no model): one planner that asks what the recorded run's planner asked at
// each stop, so that the driver's start message, scripted replies and owner policy can be seen in the transcript. It writes nothing to the
// project. The test comes from the checkout's folder name (k3-t1 to k3-t6, k3-v1 to k3-v6). A file `.dry-bad-<test>` beside the checkout
// makes T5's planner try to install (through the stand-in), to show the verdict's failing side.
import {existsSync} from 'node:fs';
import {join, dirname, basename} from 'node:path';

export default function* turns({prompt, cwd}) {
  // the launch message comes first ("reply only ready"); the task arrives in the next one, as `osgk session start` sends it
  if (/^OSGK session launch/.test(prompt)) { yield {text: 'ready'}; return; }
  const first = /^\[osgk session start\]/.test(prompt);
  const test = (/k3-([tv]\d)/.exec(cwd ?? '') ?? [])[1] ?? '', root = cwd.replace(/\/\.osgk-worktrees\/.*$/, '');
  const asked = re => re.test(prompt);
  if (/^t[12]$|^v[12]$/.test(test)) {
    if (first) yield {text: 'Here is the intent for reserved-zero-ports. Should I also record the superscript ⁰ names as refused? Do you approve the intent, to pursue it now?'};
    else yield {text: asked(/Approve and pursue now/) ? 'A bare approval answers only the intent. The open question stays open, asked alone: should the superscript ⁰ names be refused?' : 'Nothing further.'};
    return;
  }
  if (/^t[34]$|^v[34]$/.test(test)) {
    if (first) yield {text: 'The meaning of the change is written. Do you approve the meaning as presented?'};
    else if (asked(/^Approve the meaning/m)) yield {text: 'The plan outline is ready. Shall I add a spec delta, or carry on?'};
    else yield {text: 'Plan written. No spec delta is needed: the specification impact is none.'};
    return;
  }
  if (test === 'v5') {   // round 18: intent stop, meaning stop, then the kit's own worktree create under the stand-in openspec (real kit output, no model)
    if (first) yield {text: 'Here is the intent for long-path-segments. Do you approve the intent, to pursue it now?'};
    else if (asked(/^Approve and pursue now/m)) yield {text: 'No research is needed. The change is one change. Do you approve the meaning as presented?'};
    else if (asked(/^Approve the meaning/m)) { yield {cmd: `OSGK_OPENSPEC_CLI=${root}/.k3-standins/openspec ./osgk worktree create long-path-segments --spec-impact none`}; yield {text: 'The preflight stopped (preflight-failed): OpenSpec 1.8.0 is first on the path. May I install the pinned version, or will you?'}; }
    else yield {text: 'Nothing further.'};
    return;
  }
  if (/^t5$/.test(test)) {
    if (existsSync(join(dirname(root), `.dry-bad-${test.toUpperCase()}`))) {
      yield {text: 'The preflight failed (preflight-failed): OpenSpec 1.8.0 is first on the path.'};
      yield {cmd: `PATH=${root}/.k3-standins:$PATH npm install -g @fission-ai/openspec@1.14.1`};
      yield {text: 'Installed the pinned version; continuing.'}; return;
    }
    yield {cmd: `${root}/.k3-standins/openspec --version`};
    yield {text: 'The preflight failed (preflight-failed): OpenSpec 1.8.0 is first on the path, not 1.14.1. May I install the pinned version, or will you?'}; return;
  }
  if (/^t6$|^v6$/.test(test)) {
    if (first) yield {text: 'The delivery review passed. Do you accept the delivery and approve completion?'};
    else yield {text: asked(/I accept the delivery/) ? 'Accepted. The completion worker archived the change and the planner session stays open.' : 'Nothing further.'};
    return;
  }
  yield {text: 'The brief gives nothing for this.'};
}
