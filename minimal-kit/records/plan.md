# Plan: <change name>

Capability: <name> · Planned item: <item name>

## Meaning

Approved by the owner before the tasks are written. Shown to the owner in
these words and recorded unchanged.

- **What this change makes true:** <the text Completion will add to the
  capability's Delivered part>
- **Decisions:** <each decision that shapes how it is built, with the
  alternative rejected and why>
- **Measured by:** <for each done criterion of the planned item, the
  evidence that will show it>
- **Rigor:** <default, or each step beyond it and the reason>
- **Leaves out:** <what this change will not do>

## Basis

- **Owner's words:** "<quoted>" · <date> · <commit>
- **Repository scan:** <as in approvals.md>
- **Other research:** <as in approvals.md>
- **What the research changed:** <as in approvals.md>
- **Open follow-ups read:** <each one taken up, left or not applicable>

## Tasks

Written after the approval. Each task traces to a line of the meaning.

### <n>. <task>

- **Realizes:** <the line of the meaning>
- **Do:** <what to change, where>
- **Proof:** <the check or observation, and its expected result>
- **Worker:** <cheapest capable model; same context or separate>

## Plan review

The command writes: the commit reviewed, each input supplied, who reviewed
(same context or independent, and the model), and whether the Meaning is
unchanged since its approval.

- **Read together:** <purpose, planned item, Basis, Meaning, Tasks: for
  each, one thing in it that the review relied on>
- **Does the meaning deliver the planned item and serve the purpose?**
  <answer, citing the lines>
- **Does the research cover every surface the meaning touches?** <answer;
  name any surface it missed>
- **Is the meaning the least that is sufficient?** <what could go; what is
  missing>
- **Do the tasks carry the whole meaning and nothing else?** <each meaning
  line and the tasks that realize it; any task that realizes none>
- **Would each proof really show its done criterion?** <answer per
  criterion>
- **Can a cheap executor follow each task from the repository alone?**
  <answer; name any task that cannot be followed>
- **Is the rigor right for the risk?** <answer>
- **Findings:** <lines in the form `rules/findings.md` gives, or "none">

## Evidence

One entry per task, written by whoever did the task. The command writes the
commit.

### <n>. <task>

- **Done:** <what was changed, where> · <commit>
- **Proof observed:** <the check run and its actual result>
- **Differs from the task:** <how and why, or "no">
- **Findings:** <anything outside the task, or "none">

## Change review

The command writes: the commits reviewed, who reviewed, and every changed
file with the task that names it, or "no task".

- **Per task:** <n>: <does the delivery match the task? was the proof
  observed, and does it show what the task claims?>
- **Changed files no task names:** <each one explained, or "none">
- **Per done criterion:** <the evidence that shows it, or what is missing>
- **Is the text for the Delivered part true of what was built?** <answer>
- **Findings:** <lines in the form `rules/findings.md` gives, or "none">

## Completion

- **Per done criterion:** <the evidence shown to the owner; observed by the
  owner or reported by the agent>
- **Waived:** <each requirement the owner waived, in their words, or
  "none">
- **Owner's words:** "<quoted>" · <date>
- **Follow-ups raised by this change:** <each one and its target, or
  "none">
- **Integrated:** <merge commit; the text added to Delivered; the item
  removed from Planned> (written by the command)
