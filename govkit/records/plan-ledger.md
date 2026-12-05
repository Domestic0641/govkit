# Plan ledger

One ledger beside each plan, on the change's branch. Everything that
happens to the plan is an entry in it, in order: the approval of the
meaning, the plan review, the evidence for each task, the delivery review
and the completion. Every entry begins with the header in `header.md`, which the command writes.
An entry is added and never edited. The one exception is the
status in square brackets on a finding line.

## Entry kind: approval

```
<header, as `header.md`; leave `authority` empty: the command
writes the owner's words there from the route>
approved: <meaning | revised meaning> (written by the command)
re-check: <for a revised meaning only: "in context: " and why the revision is a small, bounded, low-risk edit, or "fresh reviewer">
checked: <time of the check> (written by the command)
recorded: <time the route recorded the entry> (written by the command)

## Approved
The Meaning part of the plan at this commit, for the items it names. The
text is not repeated here. The command fills it.

## Shown to the owner
The summary the owner was shown, word for word, including what was left out.

## What changed
For a revised meaning: what changed since the last approval, and the finding
that caused it. The command writes "first approval" for a first one.

## Follow-ups read
Each open follow-up that bears on these items: taken up, left or not
applicable. Or "none open". The command fills it.
```

## Entry kind: plan-review

```
<header, as `header.md`; `base` is the commit reviewed, written by the
command>
reviewer: <same context | independent> · <model>
meaning-unchanged: <yes, no, or "wording: " and the reason> (written by the command)

## Read together
Purposes, wanted items, research, Meaning, Tasks: for each, one thing in it
that the review relied on. A re-check in the planner's context (`reviewer:
same context`) is a short entry instead, with only the sections "What was
corrected", "Checked against" and "Findings".

## Research sufficient
Is there enough research and evidence to support the approved meaning? For
each decision and each claim in the Meaning: the report it rests on, or
"unsupported". Was the meaning developed on a basis that is thin or
incomplete, inside the repository or outside it? Name each question that
should have been asked and was not. Name each report the meaning relies on
whose outcome is not `answered`, and each one the command flagged as older
than its sources.

## Research covers
Does the research cover every repository surface the meaning touches? Say
how the repository was checked, and name any surface the reports missed.

## Meaning sound
Does the meaning deliver its items and serve the purposes? Is it the least
that is sufficient: what could go, what is missing? Is each scenario one
the change can be accepted against?

## Tasks faithful
Each meaning line and the tasks that realize it; any task that realizes
none. Would each proof really show its scenario? Can a cheap executor
follow each task from the repository alone?

## Requirement changes right
Is each `change` and `remove` in the items aimed at the right requirement?
Does any other requirement, wanted item or open plan rely on one that is
changed or removed?

## Tests reviewed
For each planned test: does it protect a named behaviour against a
credible risk at the lowest cost? Is a test missing for a behaviour the
meaning promises? When the plan says "none": is the reason sound?

## Documentation reviewed
For each drafted text: is it something the code cannot show (policy or
context that shaped the code) or documentation for users? Is it written for
its reader, and true? Then the exact edits, as "replace … with …", or a
full rewrite, or "no edit needed". When the plan says "none": is something
missing that a reader will need?

## Independence right
Is a "no" on the plan's Independent review line right: is the change a
small, bounded, low-risk edit?

## Findings
Lines in the form the findings rule gives, or "none". A line that does not
touch the meaning and is harmless if left to the executor is a note: `- [note] …`.
Notes alone allow the route `passed`.
```

## Entry kind: evidence

```
<header, as `header.md`; `base` is the commit at the start, written by the
command. One entry for each task. Several entries in one draft are separated by a line `---` with a
blank line on each side>
task: <the task's number in the plan>
outcome: <done | partly done | blocked>
worker: <the hand that did the tasks, with its model; `here` when the planning session did them>

## Done
What was changed, and where.

## Proof observed
The check that was run and its actual result, ending in one word:
`passed`; `not applicable`, with the reason; `not verified`, with the
reason; or `waived`, with the owner's words. A check that was skipped or
could not run is `not verified`, never `passed`.

## Differs from the task
How and why, or "no".

## Findings
Lines in the form the findings rule gives, or "none". Work that belongs
elsewhere is a follow-up line, not a finding.
```

## Entry kind: delivery-review

```
<header, as `header.md`; `base` is the commit reviewed, written by the
command. The start prints every changed file with the task that names it,
or "no task">
reviewer: <same context | independent> · <model>

## Tasks delivered
For each task: does the delivery match the task, and does its proof, as run
in "Proofs run", show what the task claims? A re-check in the planner's
context (`reviewer: same context`) is a short entry instead, with only the
sections "What was corrected", "Checked against" and "Findings".

## Proofs run
For each task: the proof's command, run once under `timeout 120`, its exit
code and its last lines. A proof that is not a command: what the reviewer
observed, and where. A re-review: only the corrected tasks' proofs. A
failing proof, or one stopped at the limit (too slow), is a finding.

## Nothing unplanned
Each changed file that no task names, explained. Or "none".

## Tests and documents delivered
Each planned test exists, was committed as planned and was run, with its
result. Each document reads as the plan's reviewed wording and is true of
what was built. Anything documented that the code already shows is named
for removal.

## Scenarios shown
For each scenario of each requirement the items add or change: the evidence
that shows it, or what is missing. Are the requirements, once changed as the
items say, true of what was built?

## Findings
Lines in the form the findings rule gives, or "none". A line that does not
touch the meaning and is harmless if left to the executor is a note: `- [note] …`.
Notes alone allow the route `passed`.
```

## Entry kind: completion

```
<header, as `header.md`; leave `authority` empty: the command
writes the owner's words there from the route>
outcome: <accepted | not accepted>

## Scenarios
For each scenario of each requirement the items add or change: the evidence
shown to the owner, and whether the owner observed it or the agent reported
it.

## Waived
Each requirement the owner waived, in their words. Or "none".

## Follow-ups raised
Each follow-up this change raised, with its target and its status. Or
"none".

## Not accepted
The owner's reasons, as lines in the form the findings rule gives. When
accepted: "none".

## Integrated
Written by the command: the commit merged, the requirements added, changed
and removed in each capability, and the items delivered. The entry
arrives on the default branch in the merge commit itself.
```
