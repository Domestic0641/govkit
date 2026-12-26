# Plan ledger

## Entry kind: approval

```
<header, as `header.md`>
summary: <the first bullet of the Executive summary> (written by the command)
approved: <meaning | revised meaning | what is wanted> (written by the command)
checked: <time of the check> (written by the command)
recorded: <time the route recorded the entry> (written by the command)

## Approved
> (written by the command)

## Shown to the owner
> (written by the command)

## What changed
> (written by the command)
```

## Entry kind: plan-review

```
<header, as `header.md`>
reviewer: written by the command: "independent", and the model
level: <check | review | challenge>
meaning-unchanged: <yes, no, or "wording: <reason>"> (written by the command)

## Checked
> Name the commit and sources checked. Name each requirement in `capabilities/` that the plan touches, and say whether it
> stays true; one the plan breaks without changing it is a `requirement` finding.

## Judgment
> Give the verdict and any exceptions. If needed, add `### Improvements`:
> `- <what> · why: <why> · seen: <where> · for: <capability>`.

## Findings
> One line for each, or "none". Other text is refused.
> `- [open] <agreed | requirement | harm | design>: <problem, with file and line> · instead: <what to do>` blocks the plan:
> agreed, it does something the owner did not agree to; requirement, it breaks one; harm, it does harm that is hard to undo;
> design, it would miss the goal, or fixing it after the build means redoing much of the work.
> `- [note] test: <case, with file and line>`: the plan should test it.
> `- [note] <remark>`: holds nothing up; a preference with no consequence is a note.
```

## Entry kind: evidence

```
<header, as `header.md`; separate multiple entries with `---` and blank lines>
task: <task number>
outcome: <done | partly done | blocked>
worker: <hand that did the task and its model; replace "this session" when a worker did it>

## Done
> What changed, and where. For a document, name its file, reader and point
> (`govkit standard documentation`).

## Proof observed
> One line per planned item of the task: `- V<n>: <what was run, read or shown> → <observed result>`.
> Then the task's check and actual result, ending in `passed`; `not applicable` (why);
> `not verified` (why — never `passed` if skipped or unable to run); or
> `waived` (owner's words).

## Differs from the task
> How and why, or "no" (include any test/proof adjustment, worker split, or
> proofs to re-run on a corrected delivery).

## Actions that needed a yes
> Each action taken, as the task lists it: `- <action> · where: <target>`;
> or "none". An unlisted action stops delivery.

## What could be improved
> Follow-ups worth offering, or "none".

## Findings
> One line for each: `- [open] <problem, with file and line>` or
> `- [note] <remark>`; or "none". Other text is refused.
```

## Entry kind: delivery-review

```
<header, as `header.md`>
reviewer: written by the command: "same context" or "independent", and the model

## Proofs run
> (written by the command)

## Mechanical check
> (written by the command)

## Checked
> Name the commit and sources checked.

## Shape
> When: shape
> One line for each module of the Intent's target shape and each judged rule. Read the module whole, not only its diff. Name the place that comes closest to breaking the rule, also when it is met.
> `[open]` stands before a "not met" and never before a "met". `[note]` stands there only where the owner already agreed to leave it.
> One fault that breaks several rules or modules is one line in place of theirs: `` - [open] `<path>`, `<path>` · <rule>; <rule>: not met · `<path>:<line>` · <why this place comes closest> ``.

## Judgment
> Give the verdict and any exceptions. If needed, add `### Improvements`:
> `- <what> · why: <why> · seen: <where> · for: <capability>`.
> Keep instructions for what the owner must observe.

## Findings
> One line for each, or "none". Other text is refused.
> `- [open] <agreed | requirement | result | proof | design>: <problem, with file and line> · instead: <what to do>` stops delivery:
> agreed, it is not what the owner agreed to; requirement, it breaks one; result, it gives a wrong result in a case that can happen in use;
> proof, a proof does not show what it claims; design, a design rule is not met.
> In a check whose job is to stop something, letting that thing through always stops delivery.
> `- [note] <remark>`: stops nothing; the owner is told how many there are.
```

## Entry kind: owner-answer

```
<header, as `header.md`>

## Rounds answered
> (written by the command)
```

## Entry kind: completion

```
<header, as `header.md`>
summary: <outcome and first Executive summary bullet> (written by the command)
outcome: <accepted | not accepted> (written by the command)
checked: <time of the check> (written by the command)
recorded: <time the route recorded the entry> (written by the command)

## Approved
> (written by the command)

## Shown to the owner
> (written by the command)

## Scenarios
> (written by the command)

## Waived
> (written by the command)

## Follow-ups raised
> (written by the command)

## Not accepted
> (written by the command)

## Integrated
> (written by the command)
```
