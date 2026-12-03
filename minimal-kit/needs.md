# Needs: what the cards ask of a command

One row per input, check, write and git operation that a card, a record
template or a rule asks a command to do. Step 5 of the plan matches each row
against the old kit's machinery. A row says what is needed, not how.

Kinds: **input** (the command supplies it to the action), **write** (the
command writes it into a record), **check** (the command refuses the route
until it holds), **git** (a branch, commit or merge), **dispatch** (the
command starts another context).

## Every action

| # | Kind | Need | Asked by |
|---|---|---|---|
| A1 | input | Print the action's card and its record template | constitution, "The action model" |
| A2 | write | Record which inputs were supplied, and at which commit | constitution, "The action model"; clause 15 |
| A3 | check | The record is complete before a route is taken | clause 16 |
| A4 | check | No finding line is `open` | `rules/findings.md` |
| A5 | git | Commit the record when the route is taken | clause 15; `rules/always.md` 2 |
| A6 | input | Load `rules/always.md` in every session | constitution, "How guidance is delivered" |

## Purpose

| # | Kind | Need | Asked by |
|---|---|---|---|
| P1 | input | The owner's request, in their words | `cards/purpose.md`, Inputs |
| P2 | input | Every existing capability record | `cards/purpose.md`, Inputs |
| P3 | input | The repository's surface list | `cards/purpose.md`, Inputs |
| P4 | input | The `open` follow-ups for this capability or for `new capability` | `cards/purpose.md`, Inputs |
| P5 | write | The approvals entry's header: date, commit, what was approved | `records/approvals.md` |
| P6 | check | No field of the Purpose part or the approvals entry is empty | `cards/purpose.md`, Record |
| P7 | git | Commit the Purpose part and the approvals entry | `cards/purpose.md`, Record |

## Planning

| # | Kind | Need | Asked by |
|---|---|---|---|
| L1 | input | The capability record: Purpose, Delivered, Planned | `cards/planning.md`, Inputs |
| L2 | input | The owner's request, in their words, when there is a new one | `cards/planning.md`, Inputs |
| L3 | input | The repository's surface list | `cards/planning.md`, Inputs |
| L4 | input | The `open` follow-ups for this capability | `cards/planning.md`, Inputs |
| L5 | input | On re-entry: the plan as it stands and the findings addressed to it | `cards/planning.md`, Inputs |
| L6 | write | The approvals entry's header for the planned items | `records/approvals.md` |
| L7 | git | Commit the Planned part and the approvals entry to the default branch when the items are approved | `cards/planning.md`, Record |
| L8 | git | Create the change's branch when the meaning is approved | `cards/planning.md`, Record |
| L9 | git | Commit Meaning and Basis on that branch, then Tasks | `cards/planning.md`, Record |
| L10 | write | The date and commit beside the owner's words in the Basis | `records/plan.md`, Basis |
| L11 | check | No field of the plan is empty | `cards/planning.md`, Record |
| L12 | check | Every done criterion of the planned item has a Measured by line | `cards/planning.md`, Record |
| L13 | check | Every task has a proof and names a line of the Meaning that exists | `cards/planning.md`, Record |
| L14 | write | Mark a follow-up `taken: <item>` when an approved item takes it up | `rules/follow-ups.md`, "At the target" |

## Plan review

| # | Kind | Need | Asked by |
|---|---|---|---|
| R1 | input | At one commit: the Purpose, the planned item, and the plan's Meaning, Basis and Tasks | `cards/plan-review.md`, Inputs |
| R2 | write | The commit reviewed, each input supplied, who reviewed (same context or independent, and the model) | `records/plan.md`, Plan review |
| R3 | check | The Meaning is unchanged since its approval; write the result | `cards/plan-review.md`, Routes; `records/plan.md`, Plan review |
| R4 | dispatch | An independent reviewer that gets R1 and nothing from the planner | `cards/plan-review.md`, Inputs |
| R5 | check | The review is independent unless the Rigor line says the change is simple | `cards/plan-review.md`, Judgments |
| R6 | check | Every question is answered | `cards/plan-review.md`, Record |

## Execute

| # | Kind | Need | Asked by |
|---|---|---|---|
| E1 | input | The Tasks and, for each, the Meaning lines it realizes | `cards/execute.md`, Inputs |
| E2 | dispatch | A worker, on the model the task names, that gets its own tasks (with E1) and nothing else | `cards/execute.md`, Inputs and Judgments |
| E3 | write | The commit on each Evidence entry | `records/plan.md`, Evidence |
| E4 | check | Every task has an Evidence entry with a proof observed | `cards/execute.md`, Record |
| E5 | git | Commit each task's work and its entry on the change's branch | `records/plan.md`, Evidence |

## Change review

| # | Kind | Need | Asked by |
|---|---|---|---|
| C1 | input | The plan, the diff from the branch's start and the Evidence entries | `cards/change-review.md`, Inputs |
| C2 | write | Every changed file with the task that names it, or "no task" | `cards/change-review.md`, Inputs; `records/plan.md`, Change review |
| C3 | write | The commits reviewed and who reviewed | `records/plan.md`, Change review |
| C4 | dispatch | An independent reviewer that gets C1 and C2 and nothing from the planner or executor | `cards/change-review.md`, Inputs |
| C5 | check | The review is independent when the Rigor line says complex or high-stakes | `cards/change-review.md`, Judgments |
| C6 | check | Every task and every done criterion has an answer, and every "no task" file is explained | `cards/change-review.md`, Record |
| C7 | check | Each Evidence entry's commit exists on the branch | `cards/change-review.md`, Routes (blocked) |

## Completion

| # | Kind | Need | Asked by |
|---|---|---|---|
| M1 | input | The done criteria, the Measured by lines, the Evidence and both reviews | `cards/completion.md`, Inputs |
| M2 | input | The follow-ups this change raised | `cards/completion.md`, Inputs |
| M3 | check | Every done criterion has evidence | `cards/completion.md`, Routes (blocked) |
| M4 | check | No follow-up this change raised is still `offered` | `rules/follow-ups.md`, "The owner decides, once" |
| M5 | git | On the owner's yes: merge the change's branch into the default branch | `cards/completion.md`, Record; clause 17 |
| M6 | write | Add the Meaning's text to Delivered and remove the item from Planned | `cards/completion.md`, Record; clause 18 |
| M7 | write | The Integrated line | `records/plan.md`, Completion |
| M8 | input | The next planned item, if one remains | `cards/completion.md`, Routes |

## Follow-ups

| # | Kind | Need | Asked by |
|---|---|---|---|
| F1 | write | Add a follow-up line with its date and commit, so that Planning for its target sees it whatever branch raised it | `rules/follow-ups.md`; `records/follow-ups.md` |
| F2 | write | Change a line's bracket: `open`, `dropped` with the owner's words, `taken` | `rules/follow-ups.md` |
| F3 | input | List the lines by target and status, and by the plan that raised them | P4, L4, M2 |

## Asked for, but not yet possible

These rows need something the draft does not define yet.

| Need | What is missing |
|---|---|
| P3, L3 | The repository surface list does not exist. Someone must say what a surface is and where the list is kept. |
| R5, C5 | The Rigor line is free text. A command can check it only if the line starts with one fixed word: `simple`, `complex` or `high-stakes`. |
| P7 | The cards do not say which branch the Purpose is committed to. The default branch is assumed, as for planned items. |
| every row | Where a project keeps its records (the folder for capability records, plans and the follow-up list) is not decided. |

## Clauses no command is asked to serve

- Clause 19 (no credentials, personal data or raw transcripts in records):
  no card asks for a check.
- Clause 14, "more than half of an approved meaning is replaced": left to
  the planner's judgment; no command measures it.
