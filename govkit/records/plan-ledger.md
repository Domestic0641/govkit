# Plan ledger

## Entry kind: approval

```
<header, as `header.md`>
summary: <the first bullet of the Executive summary> (written by the command)
approved: <meaning | revised meaning | what is wanted> (written by the command)
re-check: <revised meaning only: "in context: <findings answered>" (default), or "fresh reviewer: <why: over half replaced or beyond the findings>">
checked: <time of the check> (written by the command)
recorded: <time the route recorded the entry> (written by the command)

## Approved
> (written by the command)

## Shown to the owner
> (written by the command)

## What changed
> "first approval" (written by the command), or the parts of the Meaning that changed.
```

## Entry kind: plan-review

```
<header, as `header.md`>
reviewer: written by the command: "same context" or "independent", and the model
level: <check | review | challenge>
meaning-unchanged: <yes, no, or "wording: <reason>"> (written by the command)

## Checked
> Name the commit and sources checked.

## Judgment
> Give the verdict; detail exceptions only. Check scope, proof, standards,
> risk, ratings and any research or alternatives due. If needed, use
> `### Improvements` here: `- <what> · why: <why> · seen: <where> · for: <capability>`.

## Findings
> Open findings, notes, or "none" (notes alone allow `passed`; a meaning
> change is a finding touching the meaning).
```

```
<header, as above; `reviewer: same context · <model>`>

## What was corrected
> What changed since the last review, and the finding that caused it.

## Checked against
> Finding, commit, and parts of the plan the correction touches.

## Findings
> Open findings, notes, or "none".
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
> Check run and actual result, ending in `passed`; `not applicable` (why);
> `not verified` (why — never `passed` if skipped or unable to run); or
> `waived` (owner's words).

## Differs from the task
> How and why, or "no" (include any test/proof adjustment, worker split, or
> proofs to re-run on a corrected delivery).

## Actions that needed a yes
> Each approved action taken from the task's `Actions:` line as
> `- <action> · where: <target>`, or "none". Never take an unlisted action:
> return it as an open finding.

## What could be improved
> Follow-ups worth offering, or "none".

## Findings
> Open findings, notes, or "none".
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

## Judgment
> Give the verdict; detail exceptions only. Check scope, approvals, standards,
> proof and scenarios due; keep owner observation instructions. Name valid
> evidence for unchanged scenarios too. If needed, use `### Improvements`
> here: `- <what> · why: <why> · seen: <where> · for: <capability>`.

## Findings
> Open findings, notes, or "none" (notes alone allow `passed`; a meaning
> change is a finding touching the meaning).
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
> On each `owner` row after `observed:`, write what the owner saw in their
> words, or `not observed: <owner's words accepting>`. Update a `proof` row
> (`accepted on the proof: <proof>`) if another check showed it.

## Waived
> Requirements the owner set aside, with their words (replace "none" if any;
> an unlooked-at acceptance is `not observed:` under Scenarios, not a waiver).

## Follow-ups raised
> (written by the command)

## Not accepted
> Replace "none" with the owner's reasons (one finding line each) when not
> accepted.

## Integrated
> (written by the command)
```
