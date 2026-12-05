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
writes the owner's words there from the route. For a first approval write
nothing else: the command fills the entry from the plan>
approved: <meaning | revised meaning> (written by the command)
re-check: <for a revised meaning only: "in context: " and why the revision is a small, bounded, low-risk edit, or "fresh reviewer">
checked: <time of the check> (written by the command)
recorded: <time the route recorded the entry> (written by the command)

## Approved
> (written by the command)
> The Meaning part of the plan at this commit, for the items it names. The
> text is not repeated here. The command fills it.

## Shown to the owner
> (written by the command)
> Written by the command from the plan: how it will be built (the summary
> bullets), the What changes where table when it has one, how it is reviewed
> in plain words, and "If you say yes" (the tasks are written, reviewed and
> built next). The owner is shown this text, and the check fingerprints it.

## What changed
> For a revised meaning, you write it: what changed since the last approval,
> and the finding that caused it. The command writes "first approval" for a
> first one.

## Follow-ups read
> (written by the command)
> Each open follow-up that bears on these items: taken up, left or not
> applicable. Or "none open". The command fills it.
```

## Entry kind: plan-review

```
<header, as `header.md`; `base` is the commit reviewed, written by the
command>
reviewer: <same context | independent> · <model>
level: <check | review | challenge>
meaning-unchanged: <yes, no, or "wording: " and the reason> (written by the command)

## Read
> What was read, in one or two lines: the commit, and the purposes, items,
> research, Meaning and Tasks the review relied on.

## Findings
> Lines in the form the findings rule gives, or "none". A line that does not
> touch the meaning and is harmless if left to the executor is a note: `- [note] …`.
> Notes alone allow the route `passed`. At level challenge, give the
> alternatives you found here, one line each, as notes, or as open lines when
> the plan should change; or say that none is better.

## Answers
> The command writes one line for each step of your level, in the card's order:
> `- <step> · <question>: <answer>`. Answer each in one line: what you checked
> and what it showed, or a pointer to a finding ("see finding 2"). For
> `review-risks` name a risk or assumption the plan left out, or say why there
> is none. For `challenge-research` say whether the research is enough and what
> it rests on. For `challenge-alternatives` name an alternative the plan did not
> list, or say why none exists.
```

A re-check made in the planner's context is a short entry, made with
`govkit record new <name> recheck`:

```
<header, as the entry above, with `reviewer: same context · <model>`>

## What was corrected
> What the planner changed since the last review, and the finding that
> caused it.

## Checked against
> What the corrected text was read against: the finding, the commit, the
> parts of the plan the correction touches.

## Findings
> Lines in the form the findings rule gives, or "none".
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
> What was changed, and where.

## Proof observed
> The check that was run and its actual result, ending in one word:
> `passed`; `not applicable`, with the reason; `not verified`, with the
> reason; or `waived`, with the owner's words. A check that was skipped or
> could not run is `not verified`, never `passed`.

## Differs from the task
> How and why, or "no".

## Findings
> Lines in the form the findings rule gives, or "none". Work that belongs
> elsewhere is a follow-up line, not a finding.
```

## Entry kind: delivery-review

```
<header, as `header.md`; `base` is the commit reviewed, written by the
command. The start prints every changed file with the task that names it,
or "no task">
reviewer: <same context | independent> · <model>

## Proofs run
> (written by the command)
> Written by the command from `govkit deliver-check`: for each task, the
> proof's command, its exit code, seconds and last lines. A Proof that is not a
> command is listed as "observation: not run by the command". A failing proof
> is a finding; so is one stopped at the limit (too slow). You do not run these
> proofs again. If you probe where a proof is thin, add a line saying what you
> ran.

## Mechanical check
> (written by the command)
> Written by the command: the size, the files no step names, the evidence that
> differs from the task, the project check, and the `flags:` line. Judge each
> flag.

## Findings
> Lines in the form the findings rule gives, or "none". A line that does not
> touch the meaning and is harmless if left to the executor is a note: `- [note] …`.
> Notes alone allow the route `passed`. Give any better way you found here, one
> line each, as notes, or as open lines when the delivery should change.

## Answers
> The command writes one line for each step of the delivery review, in the
> card's order: `- <step> · <question>: <answer>`. Answer each in one line: what
> you checked and what it showed, or a pointer to a finding ("see finding 2").
> For each scenario the plan has the owner confirm, add a line
> `To check: <what to look at or run, and what they should see>`.
```

## Entry kind: completion

```
<header, as `header.md`; leave `authority` empty: the command
writes the owner's words there from the route>
outcome: <accepted | not accepted>

## Scenarios
> One line for each scenario of each requirement the items add or change, as
> `- <item> · <requirement> · <scenario>: <result>`. For a row the plan marks
> `owner`, the result is `observed: <what the owner observed, in their words>`,
> or `observed: accepted without observing: <their words>`. For a row marked
> `proof`, it is `accepted on the proof: <which>`. The check lists the rows.

## Waived
> Each requirement the owner waived, in their words. Or "none".

## Follow-ups raised
> Each follow-up this change raised, with its target and its status. Or
> "none".

## Not accepted
> The owner's reasons, as lines in the form the findings rule gives. When
> accepted: "none".

## Integrated
> (written by the command)
> Written by the command: the commit merged, the requirements added, changed
> and removed in each capability, and the items delivered. The entry
> arrives on the default branch in the merge commit itself.
```
