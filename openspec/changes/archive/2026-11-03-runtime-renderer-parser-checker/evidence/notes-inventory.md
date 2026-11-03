# Notes inventory (owner decision 4)

The Notes of the 11 actions that have them: 28 paragraphs (`execute.worker` and `change.complete` have none). The renderer never shows Notes (owner decision 3). For every behaviour sentence this lists where the card already states it, or "none", and a suggested destination for the follow-up change. "Line" is a `framework.md` line. A sentence that only gives provenance (who decided, when, which pass drafted it) is marked provenance and needs no destination. Notes lines: `idea.intent` 217–220, `idea.research` 288–289, `research.execute` 327, `idea.propose-sequence` 390–393, `change.propose` 476–479, `change.write` 537–541, `change.execute` 596–597, `review.planning` 766–767, `review.delivery` 809, `review.worker` 843, `review.dispose` 920–921.

Key: **Stated** means a step, route, rule or catalogue line (outside Notes) states the behaviour. **None** means only the Notes state it, so it is lost from a card.

## idea.intent

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | `review-objective` runs in this session before the approval; its findings are raised at the approval | Stated: step `review-objective` (line 175) and step 4's text | none |
| 1 | It dispatches no reviewer unless rule `review.isolation` says so (the owner asked) | None: `idea.intent` has no `Isolation` field and does not cite the rule; `review.isolation` (line 1682) covers `review.planning` and `review.delivery` | rule `review.isolation`, a sentence on idea-layer reviews, or step `review-objective` `Ref` |
| 1 | It never calls its result independent assurance; isolation never depends on the idea's size or novelty alone | None | rule `review.isolation` (the "Decided from facts" paragraph) |
| 1 | Investigation in the Explore stance is input to the objective, not a review | Stated in part: rule `planning.explore-stance` (line 998) | rule `planning.explore-stance` |
| 1 | `review-intent` is the intent's fidelity proof; both lines go to the action's review entry, committed by the pursue now route | Stated: step 6's text; route `pursue now` | none |
| 2 | Context is `same` unless `review.dispose` classified the correction effectively new and the owner approved: then a fresh planner; the contingency reads the coverage of the routed line's review entry, in either ledger | Stated: the `Context` field (line 163), now in the two-record form (task 1.4) | none |
| 2 | A first run has no such line and a missing entry reads `same` | Stated: schema §6a | none |
| 2 | The owner's yes at the approval covers the fresh planner and the isolated review after it | None | step `approve-and-pursue-now` `Ask`, or rule `review.isolation` ("Effectively new") |
| 2 | "The Context field names `idea-ledger` only because the parser reads one record" | Out of date after task 1.4; see "Notes C1 makes out of date" | remove at the follow-up |
| 3 | "revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route | None | step `approve-and-pursue-now` (an `Options` note), or schema §4 |
| 3 | No park and no resumption: the pursue now route commits the written intent and any supplied report; an idea with an intent and no change naming it is not started on; planning never adopts or promotes it; every action re-reads the idea's records on entry | Stated in part: records line, route `pursue now`, `idea-ledger` Definition (line 2168), preamble `open-items` | the route's `Information`, or the `idea-ledger` Definition |
| 3 | The routing layer owns relationships to other ideas (related targets, merging, splitting, folding) | Stated: routing rules (`routing.*`, lines 925 and after) | none |
| 3 | The owner disposes an overlap with another idea's sequence at the approval stop: a withdrawal drops the idea and records nothing; a split's planning operations are approved there | Stated: step `approve-and-pursue-now` text and `Ask` (line 180, A3) | none |
| 3 | How a split is stated and carried to the other idea, and routing for every overlap scenario, are roadmap item A6's | Provenance (a design pointer) | none |
| 3 | At the approval stop the owner may route the idea to an existing target it overlaps, before the intent is written | Stated: route `route elsewhere` (line 211) and the `Options` | none |
| 3 | The `route elsewhere` route "commits nothing" | Contradicted by invariant 4: that re-route commits the review entry `review-objective` wrote; see "For the follow-up" | a route `Command` and that command's Effects, or the route's `Information`; fix the sentence |
| 3 | Abandoning an idea before anything is written needs no route | None | step `approve-and-pursue-now`, or the routing rules |
| 4 | Drafting history, decision rows, the A3 list of what was added | Provenance | none |

## idea.research

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | The plan is the action's Record because every completion leaves one: questions with their course and packets, "no research needed" and why, or the deferred questions and what reopens them | Stated: the Records line and the plan template (`templates/research/plan.md`) | none |
| 1 | The plan is drafted before any delegation and committed by the terminal route, with the reports and the review entry | Stated in part: steps `plan-questions`, `delegate-research`, and the routes' `Information` (the `research complete` route writes the report entries; none names the plan) | the routes' `Information` |
| 1 | A corrected line at `review-research` returns to `plan-questions` for the next round, within the round limit; it is not a route | Stated in part: step `review-research` text and the round limit in step text (line 261) | step `review-research` |
| 1 | The `conduct` and `another round` routes to `research.execute` are carried as the delegate step | Stated: step `delegate-research` (line 255) | none |
| 1 | The research assessment is the lines of `review-research`, one per question | Stated: `idea-ledger` Definition and the review template | none |
| 1 | "Objective in question" is an open line whose reach is the objective: the findings route takes it to `review.dispose`, which routes it to `idea.intent`; it no longer travels to `change.propose` | Stated in part: `review.dispose` correction routes (`review.correction-routing`, line 1738) | step `review-research` text |
| 1 | No unproductive stop and no park: at the round limit, or when the cost passes the plan's threshold, the line stays open and `review.dispose` stops for the owner, who chooses another round or to proceed with the limitation recorded | Stated in part: `review.dispose` Purpose (line 851) and step text | step `review-research`, or a rule |
| 2 | Drafting provenance | Provenance | none |

## research.execute

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | A returning action has no Records: its drafts are committed by `idea.research`'s next route | Stated: the action has no `Records`; its `return` route's `Information` drafts the report entries, and the caller's routes name what they write | none |
| 1 | Drafting provenance | Provenance | none |

## idea.propose-sequence

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | An item's status is never written; it is derived (not started / underway / delivered) and shown by `sequence-status` | Stated: rule `roadmap.relationship` (line 1278), fact `sequence.item-status` | none |
| 1 | Dropping an item, or changing an item's result, scope or order, is a governed update that re-enters this action for the owner's approval | Stated in part: rule `roadmap.relationship` ("dropped … changes only through `idea.propose-sequence`") | rule `roadmap.relationship` |
| 1 | Every review checks whether the change still fits its item | Stated: rule `roadmap.relationship` | none |
| 1 | A single change leaves no sequence entry: the sequencing decision entry records the choice; `change.propose`'s "several after all" route comes back here | Stated: routes (line 384, 457), `idea-ledger` Write rules (line 2175) | none |
| 1 | "revise" at `approve-sequence` returns to `what-sequence`; it is not a route | None | step `approve-sequence` (an `Options` note) |
| 1 | Feedback on the sequence, the research or the objective goes to `review.dispose` (one Stage 2) | Stated in part: `review.dispose` Purpose (line 851) | none |
| 2 | Drafting provenance; the sequence's conditional record follows schema §11 | Provenance | none |
| 3 | A2 (2026-11): `review-sequence` gained a clause and Refs | Provenance (the steps carry the result) | none |
| 4 | On a correction that leaves one item, the single change route also replaces the sequence entry; it commits the sequencing decision entry and the rewritten artifact and no sequence record, since `what-sequence` and `write-sequence` did not run; no step carries a `Mutates` for it | Stated in part: the route's `Information` and schema §5 and invariant 5a | the route's `Information` |

## change.propose

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | "route elsewhere" at `approve-meaning`: the route passes the intent and research as evidence; the routing layer qualifies the target and writes the absorbed disposition | Stated in part: route `route elsewhere` (line 461), `idea-ledger` Write rules ("became" and "absorbed"); the sentence naming the routing layer is in Notes only | the route's `Information` |
| 1 | "withdraw": the withdrawn disposition records why and what was learned | Stated in part: `idea-ledger` Write rules (disposition entries) | the route's `Information` |
| 1 | Review comes after the proposal is written and cannot prevent the write; these escapes can | None (rationale) | provenance, or step `approve-meaning` |
| 1 | "revise" at `approve-meaning` returns to `what-solution`; it is not a route | None | step `approve-meaning` |
| 1 | A correction from `review.dispose` re-enters with the open items and the procedure runs whole; a fidelity line is a rewrite under the existing approval, which `approve-meaning` does not re-ask when what was approved is unchanged; a meaning line is developed and approved again | Stated in part: preamble `open-items`; step `approve-meaning` text; schema §6b | step `approve-meaning` |
| 1 | Context is `same` unless an effectively new correction was approved; then a fresh planner; a first run has no such entry and an absent entry means `same`, never a block at step 0 | Stated: the `Context` field and schema §6a | none |
| 1 | The owner's yes at the approval covers the fresh planner and the isolated review after it | None | step `approve-meaning` `Ask`, or rule `review.isolation` |
| 1 | The specification impact is part of the design and approved with the meaning; `change.write` writes the specs accordingly and raises a line reaching the meaning when writing them shows the statement wrong | Stated: step text (lines 410, 424), `change.write` step `write-plan` (line 502) | none |
| 1 | A written sequence alone supplies no approval and proves no prerequisite met; the origin entry is attribution | Stated: step `what-sequence`'s text (line 351), rules `owner.authority`, `roadmap.relationship` | none |
| 1 | The effect envelope's fields are in the design (Information `change`, Write rules); the `Ask` names what the owner must weigh | Stated: `change` Write rules (line 2065) | none |
| 1 | "several after all" leaves mid-procedure, before anything is written | Stated: route (line 457) | none |
| 1 | No park: the owner either approves and the proposal and design are written, or nothing is written; no approved meaning is carried outside the change folder; when the owner returns the solution is developed and approved again | None | the `withdraw` route's `Information`, or the `change` Write rules |
| 1 | A research line that put the objective in question has already reached `idea.intent` through `review.dispose`, so this action does not raise it | Stated in part: `review.correction-routing` | none |
| 1 | The owner disposes overlap introduced by the solution at `approve-meaning`; routing to an existing target, writes to another idea's records, and every overlap scenario are the routing layer's | Stated in part: step `approve-meaning` text (A3); `routing.*` rules | none |
| 2 | Drafting provenance, remediation and decision rows | Provenance | none |
| 3 | A2 (2026-11): clauses added to `review-solution`, `what-solution` and the Purpose | Provenance | none |
| 4 | A3: the solution-layer overlap dispositions and the walkthrough's wording | Provenance (the step carries the behaviour) | none |

## change.write

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | Every complete plan and every plan revision takes the `plan written` route and no other: first to the independent review, never to execution | Stated: the route (line 525) and `change.write` Purpose | none |
| 1 | The writer neither assesses nor disposes anything, including a sequence consequence | Stated in part: Purpose | the Purpose |
| 1 | The route commits the specs, the tasks, the drafts and the review entry, with the run base and the commit in the header and trailers; no scope packet, claim list or limitations are handed on, since `review.planning` settles coverage and rigor from the records | None | the route's `Information`, or a route `Command` and that command's Effects |
| 1 | The route's command is `plan-readiness`: it validates the plan and records readiness before the plan is committed; a failure keeps the route from being taken and returns the agent to `write-plan` with the exact failure | None on the route (it has no `Command` line); the command's Definition states it (line 2429) | route `Command` (see "For the follow-up": the Kind conflict) |
| 1 | "the parser has no Command field on routes yet" | Out of date after task 1.3 | remove at the follow-up |
| 2 | Context is `same`: the plan is written, and every correction made, in the planner's session; a correction classified effectively new reaches the meaning or the objective, never the plan alone | Stated: the `Context` field (`same`) and `change.write`'s command Definition (line 2429, "the action's Context is `same`") | none |
| 3 | Re-entry runs from `read-approved-meaning` on every entry; `plan-documentation` remakes its decision only where an item touches it; `write-plan` revises the specs in place, revises or removes the unticked tasks an item makes wrong and adds the tasks that re-prove or unwind; the fidelity review and the meaning check run again over the whole plan | Stated in part: preamble `open-items`; step text (lines 497–513) | step `write-plan` text |
| 3 | The tasks entry's write kind `tick` covers both writers: `change.write` rewrites the unticked tasks, `change.execute` adds the completion marks | Stated: `change` Write rules (line 2068) and the `WRITE_MODES` comment (task 1.8) | none |
| 3 | A meaning or objective correction never re-enters here; "no" at `meaning-still-holds` leaves an open substance line against the meaning, which may be recorded as soon as it appears; no dependent element is written | Stated in part: step `meaning-still-holds` text | step `meaning-still-holds` |
| 4 | The writing step is an act step, not the judge step of the owner's card; the drafted documents are the change artifact's drafts entry; the documentation decision and the drafting are one step | Stated: step types; `change` Write rules | none |
| 5 | Drafting provenance and remediation | Provenance | none |

## change.execute

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | The delivery's independent review is `review.delivery`; this action keeps the per-unit verification (`verify-units`) | Stated: the steps | none |
| 1 | A plan that cannot be executed as written takes the blocked route to `review.dispose` | Stated: Purpose (line 549) and the `plan-executable` step's `Blocked if` | none |
| 1 | "Open for the execute workflow's pass 0": a re-entry step for a revised plan, saying what stays and what is reverted; ticked tasks are frozen, unticked tasks are `change.write`'s to revise or remove, and `change.write` writes the unwind tasks | None (an open design point) | a step, or provenance if closed |
| 1 | Like every action, `change.execute` runs its whole procedure on re-entry and takes the unticked tasks in order; there is no resume point | Stated: preamble `open-items`, `review.correction-routing` | none |
| 1 | The command observes `plan.progress` through `openspec instructions apply --json` | Stated: fact `plan.progress` (line 2366) | none |
| 2 | `plan-executable` is an observe step with `Blocked if` and no Options; the tasks done route names it as a precondition; resume points replaced by whole-action re-entry | Stated: the step | none |

## review.planning

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | The review is a series of judgments across the whole plan, one review step and one entry line per judgment, each reading whatever records it needs | Stated: the steps and the review template | none |
| 1 | The review of the specs and tasks against the proposal and design stays `change.write`'s `review-plan-fidelity`, which `plan-faithful` re-reads rather than repeats | None | step `plan-faithful` |
| 2 | Nothing here is this action's own Record except the review entry, so every finding is prior: an open line takes the default findings route before `execute-now-or-hold` | Stated: preamble `findings-route`, invariant 14 | none |
| 2 | With `Isolation: by review.isolation` the six review steps run as one batch through `review.worker` when the rule says isolate; otherwise the presiding agent runs them | Stated: the `Isolation` field and rule `review.isolation` | none |
| 2 | A correction routed back re-enters `change.write` or earlier; the next pass is a bounded correction review, in context | Stated in part: `review.correction-routing` | none |
| 2 | Owner feedback on the plan reaches `review.dispose` through the routing layer, not this action | Stated: `routing.*` rules | none |

## review.delivery

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | No owner stop: acceptance is `change.complete`'s one ask, reading the evidence this review recorded; what the owner says there is feedback, written as open lines and routed by `review.dispose` | Stated in part: Purpose, `change.complete` steps | Purpose |
| 1 | Every finding here is prior, so an open line takes the default findings route: rework for the delivery, correct plan or earlier for what the delivery revealed | Stated: preamble `findings-route`; `review.correction-routing` | none |

## review.worker

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | Invoked by the tool; `review.planning` and `review.delivery` carry `Isolation: by review.isolation` and their review steps run here when the rule says isolate | Stated: the `Isolation` field and rule `review.isolation` (line 1682) | none |
| 1 | The calling step passes the product at its commit, the references, its Review criteria, the rigor and any owner feedback verbatim | None | the action's `Passes` or `Expects`, or a fact the calling step reads |
| 1 | `reviewer-dispatch` starts the contained session, waits within the ceiling, collects one result, post-checks the repository and ends the session | Stated: command `reviewer-dispatch` Definition (line 2650) | none |
| 1 | A result with format problems goes to the calling step's usable-or-unusable decision; no retry, follow-up or substitution | Stated in part: `change-ledger` Write rules (line 2215) | rule `review.isolation` |
| 1 | At most one isolated review per target and baseline; one dispatch serves all of the calling action's review steps | Stated in part: `reviewer-dispatch` Definition; rule `review.isolation` ("By rigor, once each") | none |

## review.dispose

| P | Sentence | Already stated | Suggested destination |
| --- | --- | --- | --- |
| 1 | The target action's command pastes the accepted lines as open items addressed to it; the action runs its whole procedure from the first step | Stated: preamble `open-items` | none |
| 1 | The route's command stops a live execution and closes its worker sessions when the correction reaches the plan or earlier (M5) | None | a route `Command` and that command's Effects |
| 1 | This action routes directly and `feedback.routing` serves owner messages only | None | rule `routing.owner-messages` |
| 1 | This action carries no Review of its own: its output is dispositions, not protected content | None | Purpose |
| 2 | The round limit: two correction rounds run unattended; on the third this action stops for the owner, who continues another round or decides the open findings | Stated in part: Purpose (line 851), step text (lines 865, 868) | none |
| 2 | Each correction route sets coverage beside class and reach, so the contingencies that read it have a declared writer | Stated in part: the correction routes' `Information` | none |
| 2 | Start-step wording replaced by whole-action re-entry | Provenance | none |

## Notes C1 makes out of date, for the follow-up change

1. `idea.intent` paragraph 2 (line 218): "The Context field names `idea-ledger` only because the parser reads one record in a contingency; … the field takes that form once the parser reads it (roadmap item C1)". Task 1.4 made the parser read the two-record form and changed the `Context` field to "`idea-ledger` or `change-ledger` › review.coverage" (line 163), so the sentence is wrong.
2. `change.write` paragraph 1 (line 537): "the parser has no Command field on routes yet". Task 1.3 added it. Until a route carries `Command: …`, the sentence is also wrong in saying the route's command is `plan-readiness`: no route has a `Command` line today.

## The `plan-readiness` conflict

The `change.write` command's Definition (line 2429: "the plan-written route names `plan-readiness` as its route command") and the Notes (line 537: "The route's command is `plan-readiness`") name it as the route command of `plan written`. The Commands catalogue gives `plan-readiness` `Kind: helper` (line 2590). Invariant 17 (task 2.6) rejects a route command that is not a `Kind: route` command. So adding `Command: plan-readiness` to the `plan written` route would fail the check. The strategy reconciliation must either change the Kind or keep it a helper that a step runs. This change adds no `Command` line to any route, so no check fails today.

## `idea.intent`'s "the route commits nothing" for `route elsewhere`

`idea.intent` paragraph 3 (line 219) says of the `route elsewhere` escape: "the route commits nothing". By invariant 4, a route commits what the steps before it wrote, and `review-objective` has already written a review entry before the approval stop, so this re-route commits that entry. The sentence should say the route commits the review entry only, or the procedure should say where that entry goes.

## Accounting

All 28 paragraphs are covered: `idea.intent` 4, `idea.research` 2, `research.execute` 1, `idea.propose-sequence` 4, `change.propose` 4, `change.write` 5, `change.execute` 2, `review.planning` 2, `review.delivery` 1, `review.worker` 1, `review.dispose` 2.
