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

## Follow-ups read
> (written by the command)
```

## Entry kind: plan-review

```
<header, as `header.md`>
reviewer: written by the command: "same context" or "independent", and the model
level: <check | review | challenge>
meaning-unchanged: <yes, no, or "wording: <reason>"> (written by the command)

## Read
> Commit and sources read (capabilities, purposes, items, research, Meaning,
> Tasks); add what you read beyond the printed inputs. Read nothing unapproved
> as approved.

## Do the tasks carry the whole meaning and nothing more?
> Each scenario of the items has a task that delivers it. Each proof shows
> what it claims and is one named test or short check (a suite or long job is
> a finding). Each `Where: here` is a small, bounded, low-risk edit. State
> what you checked and what it showed, or point to a finding.

## Are the Tests and Documentation sections sound?
> Tests and Documentation are sound; each document names its file, reader and
> point. When code or tests change, check planned boundaries and tests against
> the code-design and testing standards. State what you checked and what it
> showed.

## Are the stated risks true, and what was left out?
> Level review. Test each risk and assumption the plan states (is it true, is
> damage limited as claimed?). Check against the repository itself that research
> covers every surface the Meaning touches.

## Can the tasks deliver the meaning and serve the purposes?
> The tasks deliver the Meaning, the Meaning delivers its items and serves
> their purposes, and untouched requirements of touched capabilities stay
> true. State what you read and what it showed.

## Is the research enough to judge the approach?
> When: open
> Say whether the research is enough to judge the approach and alternatives:
> every decision and claim in the Meaning rests on a report, with no key
> question unasked.

## Is there a better way the plan did not list?
> When: open
> Test "Simpler alternatives considered": find a simpler or better unlisted
> way or say why none exists, state what would make the approach fail, and say
> what you read.

## Is the plan's level right?
> Rate risk, openness and reach yourself by rule `ratings`; state what you
> weighed and whether you agree (or judge the `Review` line and `Why`). A
> rating or level that is too low is a finding touching the meaning.

## What could be improved
> Follow-ups worth offering, or "none".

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

## What was read and what the check flagged?
> State what you read (mechanical check, plan, evidence, changed files) and
> what the check flagged.

## Is each task delivered as planned?
> Read the diff task by task against the mechanical check's proof of record
> (run no test; evidence is the worker's account, not proof). A failing or
> timed-out proof is a finding; judge an observation proof by what it names.

## Did anything unplanned change?
> Every changed file no task names is explained, and each other change is
> inside its task.

## Was every action taken covered by an approval?
> Compare evidence "Actions that needed a yes" against tasks' `Actions:`,
> plan "Actions that need a yes", and later owner yeses; any uncovered action
> is a finding. State what you compared, or "none taken".

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
> When: simple
> Judge in order, stating what you checked for each:
> 1. Result matches only the item (nothing unlisted or excluded), even if a
>    task asked for it.
> 2. Tasks and Parts affected stayed inside the item.
> 3. Every changed file is in Parts affected, ratings still hold, and no
>    unnamed requirement is made untrue.

## Were the planned tests and documents made?
> Each planned test was written and run. Each document makes its planned point
> to its reader and is true of what was built. When code or tests changed,
> check the diff against the code-design and testing standards.

## Is each scenario shown by evidence?
> When: beyond or requirement-text
> Each added or changed scenario is shown by evidence and the proposed
> Delivered text is true. For each `owner`-confirmed scenario, add
> `To check: <what to look at or run, and what they should see>`.

## What could be improved
> Follow-ups worth offering, or "none".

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

## Scenarios
> On each `owner` row after `observed:`, write what the owner saw in their
> words, or `not observed: <owner's words accepting>`. Update a `proof` row
> (`accepted on the proof: <proof>`) if another check showed it.

## Waived
> Requirements the owner set aside, with their words (replace "none" if any;
> an unlooked-at acceptance is `not observed:` under Scenarios, not a waiver).

## Follow-ups raised
> Follow-ups this change raised, with target and status (replace "none" if any).

## Not accepted
> Replace "none" with the owner's reasons (one finding line each) when not
> accepted.

## Integrated
> (written by the command)
```
