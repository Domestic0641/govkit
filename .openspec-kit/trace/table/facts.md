# Table: the facts

One section for each fact. A row names sentences of the fact's Definition as it stands in the reference copy (`../../reference/framework-before-m3.md`); `node .openspec-kit/bin/trace.mjs split <fact id>` prints them with their numbers. [`../README.md`](../README.md) explains the columns, the placements and the walk back to the original kit.

## idea.summary

Use: `selective` at the base, `always` now: printed, because every run of `idea.intent` compares the objective with every idea's summary. Also cited by `what-solution` of `change.propose`, for the solution-layer comparison (finding R5-1 of the independent reading (session 5)), and by `objective-sound` of `review.planning`, whose command prints it when item C4 builds it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "Every idea's current summary: the `summary` line of its latest intent entry, which says what the idea is for, what it touches and its state." | planning R1214 |
| 1.2 | removed · held | The `Ref:` lines of the three steps name where it is read (`develop-objective` of `idea.intent`, `what-solution` of `change.propose`, `objective-sound` of `review.planning`), and each of those steps names the fact and says what it compares. | planning R1214; finding R5-1 of the independent reading (session 5) |
| 1.3 | removed · repeats | Step `develop-objective`, "Overlap, found up front": the comparison and the recommendation are the agent's. Step `objective-sound` of `review.planning` is a review step, whose judgment is its own. | planning R1214 |
| 1.4 | code | The start command reads each idea's latest intent entry and fills the slot; `osgk review.planning <name>` prints it too (C4 design D5). | planning R1214 |

## project.inventory

Printed. Cited by `develop-objective` of `idea.intent`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The project's active changes, with their names and task status, and the list of its specs." How the command reads them is cut: the Definition of helper `project-context` says it. | planning R294, R296, R297, R298 |
| 1.2 | code | Helper `project-context` reads the active changes by running `active-changes`, which reads each change's branch. Its Definition says so. | owner 2026-11-17 (change `adopt-placement-decision`, design D2) |
| 1.3 | removed · repeats | Step `develop-objective` of `idea.intent`, "Read before you ask". Only `idea.intent` cites the fact. | planning R9b, R299a |
| 1.4 | code | The start command fills the slot. | planning R294 |
| 1.5 | removed · repeats | The always-on rule `routing.target`. | planning R9b |

## project.context

Printed. Cited by steps of `idea.intent`, `idea.propose-sequence`, `change.propose` and `change.write`. Its boundary is the pasted rule `planning.project-context`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The project's own context … It is absent when the project has none, and the action continues without it." "Read from the resolved root" is cut: the helper does it. "Applied before exploring the codebase or deciding" is cut: each step that cites the fact says when it uses it. | planning R301, R302 |
| 1.2 | removed · held | The `Ref:` lines of the steps name the actions that read it; the list is not for an agent. | planning R258b |
| 1.3–1.6 | rule (planning.project-context) · kept | Moved whole. A boundary, not what the value means. Each step that cites the fact cites the rule. |  |

## project.spec-text

Fetched: the agent first decides which spec or change bears on the work, and the step gives the call `./osgk openspec-show <name>`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | Step `develop-objective` of `idea.intent`: "rather than the inventory line". Step `what-solution` of `change.propose`: "the inventory is only an overview". | planning R300, R317 |
| 1.3 | removed · held | The `Ref:` lines of the steps name where it is read. | planning R300, R317 |

## sequence.item-status

Use: `selective` at the base, `always` now: printed. The built start command of `change.propose` already prints it, and every run of that action judges whether the change is an item of a sequence and whether its dependencies are met. Also cited by `owner-acceptance` of `change.complete`, which asks the realized question from it; its command prints it (built by change `change-complete-and-review-dispose`, item C6).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | The sentence is whole but for these changes: "current" is cut; "that change has a completion entry" is "it has one"; and, so that the Definition stays within 300 bytes, "their derived status and the change behind each" is "derived status and change", "(no change names the item)" is "(no change names it)", and "dropped is read from the sequence entry itself" is "dropped is in the entry". It gains a second way to be delivered: it has one, or the case of an item that no origin entry names and the change its `change:` line names is archived without a ledger: delivered. | planning R1202; design decision 4 of change `fast-state-commands` |
| 1.2 | removed · held | How the value is observed is the command's: the Definition of `sequence-status` says it, and the fact names the command in "Observed by". | planning R1202 |
| 1.3 | removed · repeats | Step `write-meaning` of `change.propose`, "Records": "Nothing is written to the sequence entry". Step `owner-acceptance` of `change.complete`, "The sequence": "nothing is written to the sequence". | planning R1202 |
| 1.4 | code | `osgk sequence-status` derives the statuses from the entries at the commit it reads and prints that commit. The start command of `change.propose` runs it and fills the slot. | planning R1202 |
| 1.5 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | planning R1202 |

## git.changes

Fetched: the step that needs it runs `./osgk git-changes`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The worktree's changed and untracked paths." How the value is observed is the command's: the Definition of `git-changes` says it, and the fact names the command in "Observed by". | frame R337 |
| 1.2 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | frame R337 |
| 1.3 | removed · repeats | The always-on rule `routing.focus`, "Governed commits": a change that no route committed is a finding of the next action that reads the worktree; and "A label, not authority": a branch or a file never supplies authority. | frame R337 |

## plan.artifacts

No step cites it. The command of `review.planning` prints it for `read-plan` when item C4 builds it.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | frame R346 |
| 1.3 | fact · kept | It says what the value does not show. |  |

## plan.progress

Printed. Cited by steps of `change.write`, `change.execute`, `change.complete` and `review.delivery`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The task ledger's total, complete and remaining tasks, the next task's place in the tasks entry, and its state (blocked, ready, all done) with the CLI's completion criteria." Which helper observes it and which commands paste it are cut: "Observed by" names the helper, and its Definition says the rest. | frame R347, R1247 |
| 1.2 | fact · shortened | "The counts include every nested checkbox; the agent never parses a task file." "As the CLI reports them", "top-level" and "itself" are cut; the limit and its "never" stay. | frame R347 |
| 1.3 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. What a plan revision does with ticked tasks is in `read-approved-meaning` of `change.write`. | frame R347, R1247 |
| 1.4 | removed · repeats | Only `change.execute` acts on it: `plan-executable` says that "the executor never implements past a CLI blocked state" and takes the blocked route for a cause it cannot clear. | frame R347 |
| 1.5 | removed · repeats | Only `change.execute` acts on it: `verify-units` ticks a task after its verification, and `delegate-tasks` says that the worker never calls the CLI or ticks a task. | frame R1247 |
| 1.6 | fact · kept | It says what the value does not show. |  |

## follow-ups.open

No step cites it. The action command prints it in the open-items block of every card, not in the Facts section.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | The always-on topic `open-items`, "What they are": the action command pastes the open follow-ups for the target with the open items. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| 1.3 | fact · kept |  |  |
| 1.4 | removed · repeats | The always-on topic `open-items`, "Follow-ups for this target": the three workers are shown none. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| 1.5 | removed · held | "Observed by" names the command `follow-up`. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |

## git.branch

No step cites it. Read by command `session` for the packet, by `admission`, and by rule `sessions.launches` for where a session starts.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN10 of `conversion/mechanics/facts-needed.md`) |
| 1.3 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN10 of `conversion/mechanics/facts-needed.md`) |

## git.head

Fetched. No step cites it since groups G5 to G7: the steps that read a target at its commit say so in their text, and helpers `chain-reader` and `review-baseline` read the commit (finding R5-3 of the independent reading (session 5)).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The commit the checkout is at (`HEAD`)." How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN11 of `conversion/mechanics/facts-needed.md`) |
| 1.2 | removed · held | A cross-reference, not what the value means. No step names the fact now: `read-plan`, `read-delivery` and `ready-to-archive` say "at the plan commit" and "at its commit" in their own text (the "Structural changes" of those actions). | change `weight-design-catalogue`, design D6 (row FN11 of `conversion/mechanics/facts-needed.md`) |

## git.default-branch

No step cites it. Read by command `session` and by rules `sessions.launches` and `sessions.cleanup`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The repository's default branch." How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN12 of `conversion/mechanics/facts-needed.md`) |
| 1.2 | removed · held | How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN12 of `conversion/mechanics/facts-needed.md`) |
| 1.3 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN12 of `conversion/mechanics/facts-needed.md`) |

## git.default-tip

Fetched. Cited by steps of `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. What `integration-check` checks is in that command's Definition. | change `weight-design-catalogue`, design D6 (row FN14 of `conversion/mechanics/facts-needed.md`) |

## git.removal-guards

No step cites it. Read by rule `sessions.cleanup` and observed by command `branch-cleanup`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | Every guard stays. Five phrases are shorter: "What guards each removal" is "The guards on a removal", "the removal is made" is "it is made", "is in use by another worktree or by a running session" is "is used by another worktree or a running session", "a branch's remote copy" is "a remote branch", and "only when" is "only if". | change `weight-design-catalogue`, design D6 (row FN40 of `conversion/mechanics/facts-needed.md`) |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN40 of `conversion/mechanics/facts-needed.md`) |

## git.write-placement

No step cites it. Observed by command `worktree`; rule `sessions.planner-session` states where a write must land.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | `sessions.planner-session`, "Where planner actions run" and "A change's commands run in its worktree". | change `weight-design-catalogue`, design D6 (row FN41 of `conversion/mechanics/facts-needed.md`) |

## git.same-repository

No step cites it. Read by the fetched rule `sessions.another-repository`, before a session is started in another repository.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN42 of `conversion/mechanics/facts-needed.md`) |
| 1.3 | removed · held | How the value is observed is the command's: the Definition of `session` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN42 of `conversion/mechanics/facts-needed.md`) |

## git.delivery-difference

Fetched. Cited by `ready-to-archive` of `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | Step `ready-to-archive` of `change.complete`, "The review and the tasks", which the sentence quotes. | change `weight-design-catalogue`, design D6 (row FN45 of `conversion/mechanics/facts-needed.md`) |

## git.spec-drift

Fetched. Cited by steps of `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | Steps `ready-to-archive` and `links-and-integration-check` of `change.complete`, which read the drift and say where such a path blocks. | change `weight-design-catalogue`, design D6 (row FN46 of `conversion/mechanics/facts-needed.md`) |

## git.archive-location

Fetched. No step cites it since group G7: `archive-change` says in its text that the change exists only at its archive location (finding R5-3 of the independent reading (session 5)); also read by `admission`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference, not what the value means. No step names the fact now: `archive-change` of `change.complete` says where the change is in its own text (the "Structural changes" of that action). What `admission` admits is in that command's Definition. | change `weight-design-catalogue`, design D6 (row FN48 of `conversion/mechanics/facts-needed.md`) |

## ledger.target-admission

No step cites it, so no card prints it. Read by `admission`, which every action command and route command runs, and named by rule `routing.entry-action`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | How the value is observed is the command's: the Definition of `admission` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN15 of `conversion/mechanics/facts-needed.md`) |
| 1.3 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN15 of `conversion/mechanics/facts-needed.md`) |

## ledger.latest-action

No step cites it, so no card prints it. Read by `admission` and named by rules `routing.entry-action` and `sessions.from-a-follow-up`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN16 of `conversion/mechanics/facts-needed.md`) |

## change.archived-acceptance

No step cites it, so no card prints it. Read by `admission` for `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | How the value is observed is the command's: the Definition of `admission` says it, and the fact names the command in "Observed by". | change `weight-design-catalogue`, design D6 (row FN17 of `conversion/mechanics/facts-needed.md`) |

## review.coverage

Fetched. Cited by `read-plan` of `review.planning` and `read-delivery` of `review.delivery`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | `review.rigor`, "What coverage means" and "Bounded or effectively new", which both cards paste: coverage is settled from the records. | change `weight-design-catalogue`, design D6 (row FN25 of `conversion/mechanics/facts-needed.md`) |

## review.baseline

Fetched. Cited by steps of `review.delivery` and `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The review baseline: the plan commit, or, for a correction, the delivery commit reviewed by the latest passed delivery review." A correction's baseline is the delivery commit of the latest `delivery passed` review, not of the last review entry. | change `review-and-readiness-read-facts`, design decision 3 |
| 1.2 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | change `weight-design-catalogue`, design D6 (row FN26 of `conversion/mechanics/facts-needed.md`) |

## review.round-count

Fetched. Cited by `correction-reach` of `review.dispose`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | The definition says what the round is: the round the next correction disposition would get. | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |
| 1.2 | removed · repeats | Step `correction-reach` of `review.dispose`, "The round", which the sentence quotes. | change `weight-design-catalogue`, design D6 (row FN27 of `conversion/mechanics/facts-needed.md`) |

| New text | Why | Source |
|---|---|---|
| "The round the next correction disposition of the target would get (`review.correction-routing`, "The round count")." | The fact is the round the kit would write next | change `kit-breaking-defect-fixes`, design decision 1 (tasks 12.2 to 12.6) |

## ledger.open-items

Printed. The action command prints it in the open-items block of every card. Cited by `read-open-items` of `review.dispose`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | The always-on topic `open-items`, "What they are": every action starts with the open items, which the action command pastes. | change `weight-design-catalogue`, design D6 (row FN38 of `conversion/mechanics/facts-needed.md`) |

## ledger.idea-state

No step cites it. Observed by helper `idea-state` and named by rule `routing.entry-action`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN39 of `conversion/mechanics/facts-needed.md`) |

## change.acceptance-results

Fetched. Cited by `owner-acceptance` of `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | Step `owner-acceptance` of `change.complete`, "Earlier acceptance", which says the same. | change `weight-design-catalogue`, design D6 (row FN44 of `conversion/mechanics/facts-needed.md`) |

## review.execution-approval

Fetched. Cited by `correction-reach` of `review.dispose`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | Step `correction-reach` of `review.dispose`: the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`. | change `weight-design-catalogue`, design D6 (row FN47 of `conversion/mechanics/facts-needed.md`) |

## session.reference

No step cites it. Read by commands `session` and `record-header`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.2 | fact · kept |  |  |
| 1.3 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN18 of `conversion/mechanics/facts-needed.md`) |

## session.target-sessions

No step cites it. Named by the always-on rule `sessions.planner` and the fetched rule `sessions.waiting`, which give the call `osgk session find`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN19 of `conversion/mechanics/facts-needed.md`) |

## session.planner

No step cites it. Read before a label is written (rule `sessions.planner-session`) and for a return (rule `sessions.route-kinds`).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN20 of `conversion/mechanics/facts-needed.md`) |

## session.label

No step cites it. Read at every owner message, by the always-on rules `routing.owner-messages` and `routing.focus`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | The always-on rule `routing.focus`, "Check before acting": read the label again with `osgk session-label show`, never from memory. | change `weight-design-catalogue`, design D6 (row FN21 of `conversion/mechanics/facts-needed.md`) |
| 1.3 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN21 of `conversion/mechanics/facts-needed.md`) |

## session.state

No step cites it. Read by command `session` and named by the fetched rule `sessions.launches`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN22 of `conversion/mechanics/facts-needed.md`) |

## session.record

Fetched. Cited by `delegate-tasks` of `change.execute`; also named by the fetched rule `sessions.waiting`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. `delegate-tasks` of `change.execute` says when the dispatching session inspects a worker's record. | change `weight-design-catalogue`, design D6 (row FN23 of `conversion/mechanics/facts-needed.md`) |

## session.live-execution

No step cites it. Read by command `execution-stop`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN28 of `conversion/mechanics/facts-needed.md`) |

## follow-ups.status

Fetched. Cited by `ready-to-archive` of `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | The always-on topic `open-items`, "Before a close": a change is not archived while a follow-up for it is `open`. | change `weight-design-catalogue`, design D6 (row FN33 of `conversion/mechanics/facts-needed.md`) |

## follow-ups.raised

Use: `selective` at the base, `always` now: printed, because the approval stop of `idea.intent` asks about the unconfirmed ones on every run. Also cited by `ready-to-archive` of `change.complete`, whose command prints it (built by change `change-complete-and-review-dispose`, item C6).

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The follow-ups a target raised, with their status, as the start of the action saw them." | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| 1.2 | removed · held | The `Ref:` lines name where it is read. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |

## follow-ups.orphaned

No step cites it. Named by rule `routing.open-items-at-a-close`, "Orphaned follow-ups" and "Cleanup", which gives the call.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN35 of `conversion/mechanics/facts-needed.md`) |

## follow-ups.new-ideas

Use: `selective` at the base, `always` now: printed, because every run of `idea.intent` compares the objective with the proposed ideas.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · shortened | "The proposed ideas: the open follow-ups whose primary target is a new idea." The command is cut: the start command runs it. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| 1.2 | removed · held | The `Ref:` line of `develop-objective` names where it is read. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |

## follow-ups.uncommitted

No step cites it. The next action reads the files; the fetched rule `sessions.from-a-follow-up` names the case of a new session.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · repeats | The always-on rule `routing.focus`, "Governed commits", and the always-on topic `follow-ups`, "In every action": a follow-up file left uncommitted is a finding of the next action. | change `weight-design-catalogue`, design D6 (row FN37 of `conversion/mechanics/facts-needed.md`) |
| 1.3 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN37 of `conversion/mechanics/facts-needed.md`) |

## project.launch-approval

Removed with the setting by change `non-github-local-integration` (design D11): v2 has one fixed launch rule (`sessions.launches`, "Launches start by themselves"). v1 still reads the setting.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–1.3 | removed · held | The setting is removed; a layer that still sets the key is read and the key ignored (command `model-roles`). | change `non-github-local-integration` (roadmap item K2) design D11; owner, 2026-11-27 ("2 remove it now") |

## project.publication-policy

Fetched. Cited by `owner-acceptance` of `change.complete`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. Command `integrate` reads it too. | change `weight-design-catalogue`, design D6 (row FN30 of `conversion/mechanics/facts-needed.md`) |

## project.pre-integration-check

Fetched. Cited by steps of `change.complete`; read by command `integration-check`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2 | removed · held | A cross-reference, not what the value means: the `Ref:` lines of the steps name where the fact is read. | change `weight-design-catalogue`, design D6 (row FN31 of `conversion/mechanics/facts-needed.md`) |

## project.openspec-version

No step cites it. Read by commands `openspec-archive-rehearsal` and `openspec-show`.

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1 | fact · kept |  |  |
| 1.2–1.3 | removed · held | A cross-reference for maintainers, not what the value means. The head of this section says what reads the fact. | change `weight-design-catalogue`, design D6 (row FN43 of `conversion/mechanics/facts-needed.md`) |
