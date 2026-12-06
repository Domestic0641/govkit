# Needs: what the cards ask of a command

One row per input, write, check, git operation and dispatch that a card, a
record template or a rule asks a command to do. Step 5 of the plan matches
each row against the old kit's machinery. A row says what is needed, not
how.

Kinds: **input** (the command prints it for the action), **write** (the
command writes it into a record), **check** (the command refuses the route
until it holds), **git** (a branch, commit or merge), **dispatch** (the
command starts another context).

## Every action

| # | Kind | Need | Asked by |
|---|---|---|---|
| A1 | input | Render the action's card, with the rules its steps `Ref` and the templates of its Records | the schema (`legacy/schema/action-schema.md` §1, §2) |
| A2 | write | The header of each ledger entry | `records/header.md` |
| A3 | check | Every record whose producing step ran is drafted, with no template heading left empty | every card, Records |
| A4 | check | No finding line is `open`, unless the route is `findings` | `rules/findings.md` |
| A5 | git | One commit per route, holding the action's records; nothing is committed before the route | the schema §1, "The one commit invariant" |
| A6 | input | `rules/always.md` loaded in every session | `rules/always.md` |
| A7 | check | The cards parse: step types, labels, `Produces`, `Decided by`, `Options` | the schema §9 |
| A8 | check | A ledger entry already committed is not edited, except a bracketed status or a tick | `records/README.md` |
| A10 | input | What is next for a capability or a plan, derived from its entries; a start that is out of order is refused, with the action that is next | `records/README.md`; reuse of the old admission code |
| A11 | check | A started session's model and reasoning level are the choice at the narrowest of the kit, host, project, change and hand-over levels (the owner's words); anything else is refused | `rules/independent-review.md`; `docs/hand-over.md`, "Models"; `audit/underway.md`, addition 11 |
| A12 | write | The session's label (target, action), written by the action command and never by the agent | `audit/underway.md` |
| A9 | input | List a ledger's entries by header summary; print an entry by number | `records/README.md` |

## purpose

| # | Kind | Need | Asked by |
|---|---|---|---|
| P1 | input | The owner's request, in their words | `read-context` |
| P2 | input | Every capability record | `read-context` |
| P3 | input | The research entries with their summaries | `read-context` |
| P4 | input | The `open` follow-ups for this capability or for `new capability`, with their notes | `read-context` |
| P5 | git | Commit the Purpose part, the approval entry and any research entries on the records branch | card Notes |

## planning

| # | Kind | Need | Asked by |
|---|---|---|---|
| L1 | input | The capability record | `read-context` |
| L2 | input | The owner's request, in their words, when there is a new one | `read-context` |
| L3 | input | The research entries with their summaries | `read-context` |
| L4 | input | The `open` follow-ups for this capability, with their notes | `read-context` |
| L18 | input | Every other capability's purpose and wanted items, in summary | `read-context` |
| L19 | input | The open plans, with the files and Delivered lines each touches | `read-context` |
| L20 | input | A flag on each research entry whose sources changed since its commit | `read-context` |
| L21 | check | A report the plan cites has the outcome `answered`, or the approval entry shows the owner saw that it has not | card Notes |
| L22 | check | Every `change` and `remove` names a Delivered line that exists and quotes it as it reads | `records/plan.md`, Meaning |
| L24 | git | On `withdrawn`: record the owner's words; remove the branch only on their release | card Notes |
| L5 | input | On re-entry: the plan as it stands and the `open` findings in its ledger | `read-context` |
| L6 | input | Which wanted items have every dependency delivered | `develop-meaning` |
| L7 | check | Every `Depends on` names a wanted item that exists; no cycle | `records/capability.md`, Wanted |
| L8 | git | Create the change's branch and worktree | `develop-meaning` |
| L9 | git | At the route: commit the Wanted part, its approval and the research on the records branch, then the plan and its ledger on the change's branch | card Notes |
| L10 | check | Every scenario of the wanted item has a row in How each scenario is shown | `records/plan.md`, Meaning |
| L11 | check | The Review line says `check`, `review` or `challenge`, with a Why | `rules/independent-review.md` |
| L13 | check | Every task has a proof and names a line of the Meaning that exists | `records/plan.md`, Tasks |
| L16 | check | The Tests and Documentation sections are filled: "none" with a reason, or their entries | `records/plan.md` |
| L17 | input | The testing standard when the Tests section is not "none"; the documentation standard when the Documentation section is not "none": to the planner, to the worker of each such task, and to both reviewers | `standards/` |
| L14 | check | Every research entry number the plan cites exists | `records/plan.md`, Meaning |
| L15 | write | A follow-up's bracket becomes `taken: <item>` when an approved item takes it up | `rules/follow-ups.md` |

## plan-review

| # | Kind | Need | Asked by |
|---|---|---|---|
| R1 | input | At the plan's commit: the Purpose, the wanted item, the research entries the plan cites, the Meaning and the Tasks | `read-plan` |
| R2 | write | The commit reviewed, each input supplied, the reviewer and model | `records/plan-ledger.md, plan-review` |
| R3 | check | The Meaning is unchanged since its approval entry; write the result | `read-plan` |
| R4 | dispatch | When the plan's Review line says review or challenge: a worker in a fresh context that gets R1 and the template, and nothing from the planner | `rules/independent-review.md`; card Notes |
| R5 | check | When that line says yes, the entry's reviewer is `independent` | `rules/independent-review.md` |

## execute

| # | Kind | Need | Asked by |
|---|---|---|---|
| E1 | input | The Tasks and, for each, the Meaning lines it realizes | `read-tasks` |
| E2 | dispatch | An executor in a fresh context for the whole action, when the planner hands it over | card Notes |
| E3 | dispatch | A worker for a task or a group of tasks, with E1 for those tasks and nothing else | `hand-tasks` |
| E4 | write | The commit and the task number on each evidence entry | `records/plan-ledger.md, evidence` |
| E5 | check | Every task has an evidence entry with a proof observed | card Records |
| E6 | input | The model and reasoning level for each role: the kit's, the host's, the project's, the change's and the one hand-over's choices, the narrowest winning | `config/model-roles.yaml`; `bin/lib/models.mjs` |

## delivery-review

| # | Kind | Need | Asked by |
|---|---|---|---|
| D1 | input | The plan, the diff from the branch's start and the evidence entries | `read-delivery` |
| D2 | write | Every changed file with the task that names it, or "no task" | `read-delivery` |
| D3 | write | The commits reviewed, the reviewer and model | `records/plan-ledger.md, delivery-review` |
| D4 | dispatch | When the mechanical check (D7) has a flag or the plan's level is review or challenge, and the review is the first or substantially new: a worker in a fresh context that gets D1, D2 and D7, and nothing from the planner or executor | `rules/independent-review.md`; card Notes |
| D5 | check | When D4 holds, the entry's reviewer is `independent`, unless the owner's words are given with `--owner` and the entry records them | `rules/independent-review.md` |
| D6 | check | Each evidence entry's commit is on the branch | `read-delivery` |
| D7 | check | `govkit deliver-check`: each task's Proof command run in the worktree, the changed files against the files the tasks name, the evidence that differs, the size, the project check, and a `flags:` line; written into the draft | `read-delivery` |

## completion

| # | Kind | Need | Asked by |
|---|---|---|---|
| C1 | input | The done criteria, the How each scenario is shown rows, the evidence and both reviews | `read-evidence` |
| C2 | input | The follow-ups this change raised | `read-evidence` |
| C3 | check | Each Delivered line the plan changes or removes still reads, on the default branch, as the plan quotes it | `read-evidence` |
| C4 | check | Every done criterion has evidence, and both reviews passed | `read-evidence` |
| C5 | check | No follow-up this change raised is still `offered` | `rules/follow-ups.md` |
| C6 | write | Apply the plan's Delivered changes line by line: add with the next number, change in place, remove; refuse if any line does not match | `apply-delivered` |
| C11 | write | After the merge, remove the delivered item from Wanted on the records branch; safe to retry, since the item's state is derived from the completion entry | card Notes |
| C7 | git | On the route `accepted`: merge the change's branch into the default branch | card Notes |
| C8 | write | The Integrated section of the completion entry | `records/plan-ledger.md, completion` |
| C10 | check | The project's declared check passes on the tree the merge would produce, when the project declares one | card Notes |
| C9 | input | The wanted items whose dependencies are now delivered | card Notes |

## worker

| # | Kind | Need | Asked by |
|---|---|---|---|
| W1 | input | The packet: the unit, its template, the rules it needs | `read-packet` |
| W2 | write | Take the returned drafts into the calling action's working tree; the worker commits nothing | card Notes |

## Follow-ups

| # | Kind | Need | Asked by |
|---|---|---|---|
| F1 | write | Add a follow-up file on the records branch, whatever branch raised it | `rules/follow-ups.md` |
| F2 | write | Change a follow-up's status: `open`, `dropped` with the owner's words, `taken` with the item | `rules/follow-ups.md` |
| F3 | input | List the follow-ups by target and status, and by the plan that raised them | P4, L4, C2 |

## Not yet settled

| Need | What is open |
|---|---|
| every row | The folder names on each branch, and the name of the records branch. |
| E6 | How difficulty should change the model. An open research question; the roles file is the interim answer. |

Settled by `audit/recommendations.md`: the framework is read from files by
a loader; records live on three branches; commits to the records branch
reuse the old kit's guarded commit.

## Clauses no command is asked to serve

- Clause 19 (no credentials, personal data or raw transcripts in records).
- Clause 14, "more than half of an approved meaning is replaced": left to
  the planner's judgment.
