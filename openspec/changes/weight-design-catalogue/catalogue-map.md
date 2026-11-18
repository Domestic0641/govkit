# Catalogue map: helpers and facts

Design D6 of change `weight-design-catalogue`. This map gives one row for
each of the 18 helper candidates of RM, "Future helper candidates". Task
6.1 adds one row for each fact FN10 to FN48. Task 7.1 adds the reading
steps and their references.

Sources:

- J32 state: INV `decisions.md` J32 and INV `helpers.md`, the line for
  each `h:` item.
- `homes.md` rows: every row of INV `homes.md` that names the H id.
- Disposition: from the table in design D6.

## The 18 helper candidates

| H | Helper (RM) | J32 state | `homes.md` rows | Disposition | Catalogue id or receiver | Reason, and the condition for a return |
|---|---|---|---|---|---|---|
| H9 | Ledger query | Still needed | M46, M92, M94, M230, M231, M232, FN25, FN27, FN38, FN44, FN47 | define | `ledger-query` | D6 names the id; C2 builds it |
| H17 | Chain reader | Added (principle 4) | M37, M43, M47, M60, M76, M80 | define | `chain-reader` | D6 names the id; C2 builds it |
| H3 | Concurrent-work overlap | Still needed (M30) | M30 | define | `active-change-paths` | `change.propose` › `review-solution` reads every active change for overlap (M30). It is named for what it reads: the paths that the other active change branches change |
| H12 | Review preflight facts | Still needed (M85, FN26) | M85, FN26 | define | `review-baseline` | `review.delivery` › `read-delivery` reads the review baseline (FN26). It is named for what it reads |
| H14 | Checkpoint publish and receive | Still needed (M218, M221) | M218, M221 | define | `checkpoint-publish` | Publishing a checkpoint or the `ideas` branch under the publication policy (M218, M221; `sessions.cleanup`; command `follow-up`, A1d) |
| H19 | Link inventory | Added (principle 4) | M65, M71, M237 | define | `link-inventory` | `change.complete` › `ready-to-archive` and `links-and-integration-check` read it (M65, M71, M237) |
| H16 | Roadmap content protection | Still needed (replay, RP19, RP26) | none | drop | none | The adopted v2 text has no object for it. It has no roadmap file: a sequence is an entry on the `ideas` branch, and an item's status is derived, never written (`idea.propose-sequence`). Returns if a later design writes strategy files that a merge could overwrite |
| H6 | Target state | Still needed for an idea's derived state (M100, FN39) | M100, FN39 | define | `idea-state` | The helper that observes fact FN39: an idea's state, derived from its records (D6) |
| H2 | Plan readiness check | Covered by `plan-readiness` | none | merge | command `plan-readiness` | J32: covered. Carried by `plan-readiness`: "confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, … and every planned delta passes archive applicability". H2's effect-envelope part is the design's, checked before it is written by `change.propose` › `review-meaning` ("the files and state it may change") and frozen since ("unchanged since the approval commit"). Kit source names H2 |
| H4 | Target inventory | Renamed: `osgk targets`; ideas part is `idea.summary` | none | merge | fact `idea.summary` (ideas); helper `active-changes` (changes) | D6. Ideas: `idea.summary`, "Every idea's current summary: the `summary` line of each intent entry on the `ideas` branch". Changes: `active-changes`, "For each it gives the name, the tip, … and the change's files read at the tip with `git show` (the proposal, design, tasks and ledger)". The roadmap-item part has no object in v2: a sequence's items are read through `sequence-status`. Both Kit sources name H4 |
| H7 | Strategy reader | Renamed: `osgk targets` | none | merge | helper `sequence-status` | Carried by `sequence-status`: "it reads the sequence entry on the `ideas` branch and the origin and completion entries of the active changes". No step reads a roadmap file at the remote default. Kit source names H7 |
| H1 | Authorization summary | Still listed; no row names it | none | drop | none | J32: no row names it. Each approval step's Ask and its template state the scope; no step or rule sentence asks for it to be read by hand. Returns if an approval needs a summary the template cannot state |
| H5 | Used-idea drift check | Still listed; no row names it | none | drop | none | J32: no row names it. In v2 an absorbed idea is closed with its trace table (`routing.close-with-a-trace`), and drift at completion is the default's (`change.complete`, "Drift"; `integration-check`). Returns if an absorbed idea can change after the change that took its content is planned |
| H8 | Roadmap Done line | Still listed; no row names it | none | drop | none | J32: no row names it. In v2 an item's status is derived from the records and never written (`idea.propose-sequence`), so there is no Done line to write. Returns if item status is written again |
| H10 | Completion readiness | Still listed; no row names it | none | drop | none | J32: no row names it. `change.complete` reads the tasks' completion through fact `plan.progress`, and the delivery review's evidence per done item; no step reads it by hand. Returns if planned labels outside the task ledger need a terminal result each |
| H11 | Experiment run record | Still listed; no row names it | none | define | `experiment-runs` | J32: no row names it, but a rule sentence needs it kept and read by hand, so D6's exception applies: `evidence.experiments`, "One state per generation." ("Record each assignment before dispatch and use one authoritative transition record so each generation ends in exactly one state …"). Named for what it reads: an experiment's runs and their states |
| H13 | Attempt counter | Conditional | none | drop | none | RM: "Only if needed". `recovery.bounded` counts at most two extra costly attempts in the agent's own entries. Returns if costly retries must be counted across sessions |
| H15 | Amend safety | Conditional | none | drop | none | RM: "Not needed if transitions never amend". No route or command of v2 amends a commit. Returns if any transition amends |

Count: 18 rows. Define 8 (H9, H17, H3, H12, H14, H19, H6, H11); merge 3
(H2, H4, H7); drop 7 (H16, H1, H5, H8, H10, H13, H15). Human Acceptance 3
shows the owner every drop.
