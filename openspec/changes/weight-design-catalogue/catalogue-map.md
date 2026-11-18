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

## The facts FN10 to FN48

Sources: each row of INV `facts-needed.md`, its decided home and locator in
INV `homes.md`, and the decision that home names. Disposition: from the
table in design D6. An observer of today's code (an `O` row) is replaced by
the catalogued command that makes that reading. Use is `always` only where
F says the action command observes or pastes the fact.

No two rows are merged: in each candidate pair (FN10 with FN12, FN19 with
FN22, FN34 with FN35) the readers differ, so D6's merge test fails.

| FN | Fact (INV) | Decided home and locator | Decision | Disposition | Entry | Observed by | Use | Note |
|---|---|---|---|---|---|---|---|---|
| FN10 | Current branch | `observer-exists`: O11 | J27 | entry | `git.branch` | `session` | selective | The observer's Definition already states the reading |
| FN11 | Current commit | `observer-exists`: O13 | J27 | entry | `git.head` | `session` | selective | The observer's Definition already states the reading |
| FN12 | Default branch | `observer-exists`: O49 | J27 | entry | `git.default-branch` | `session` | selective | The observer's Definition already states the reading |
| FN13 | Clean worktree or checkout | `not-a-fact`: `fact:git.changes` gives it (FN6) | J27 | not a fact | none | none | none | Fact `git.changes` gives it: a clean worktree is one with no changed or untracked paths. `branch-cleanup` and `integration-check` check cleanliness themselves |
| FN14 | Default branch's tip, and whether the default is the completion's ancestor | `observer-exists`: O38 | J27 | entry | `git.default-tip` | `integrate-paths` | selective | Reading added to the observer's Definition (task 6.2) |
| FN15 | Target existence, archive conflicts and entry compatibility | `observer-h`: `command:admission` (`framework.md:2385`); text: held H-M67 | J28 | entry | `ledger.target-admission` | `admission` | always | The observer's Definition already states the reading |
| FN16 | Latest admitted action of the target | `observer-h`: `command:admission` (`framework.md:2385`); text: held H-M68 | J28 | entry | `ledger.latest-action` | `admission` | always | The observer's Definition already states the reading |
| FN17 | Archived change's acceptance entry (held) | `observer-h`: `command:admission` (`framework.md:2385`); held H-K1 | J28 | entry | `change.archived-acceptance` | `admission` | always | The observer's Definition already states the reading |
| FN18 | Session reference | `observer-h`: `command:session`, through the adapter (`drafts/sessions.md:475`, `:710`) | J27 | entry | `session.reference` | `session` | selective | The observer's Definition already states the reading |
| FN19 | Sessions that made the target's commits | `observer-h`: `command:session` `find` (`drafts/sessions.md:473`), not built; text: held H-M69 | J33 | entry | `session.target-sessions` | `session` | selective | The observer's Definition already states the reading |
| FN20 | The target's planner session | `observer-h`: `command:session` `find` (`drafts/sessions.md:573`); text: held H-M70 | J27 | entry | `session.planner` | `session` | selective | The observer's Definition already states the reading |
| FN21 | Session label | `observer-h`: `command:session-label` (`drafts/routing.md:685`), not built; text: held H-M71 | J33 | entry | `session.label` | `session-label` | selective | The observer's Definition already states the reading |
| FN22 | Session state | `observer-h`: `command:session` `find` and `wait` (`drafts/sessions.md:573`) | J27 | entry | `session.state` | `session` | selective | The observer's Definition already states the reading |
| FN23 | What a session did (its record) | `observer-h`: `command:session` `read` (`drafts/sessions.md:324`) | J27 | entry | `session.record` | `session` | selective | The observer's Definition already states the reading |
| FN24 | Target action's Profile and Context, and the named model | `not-a-fact`: the Profile and Context are fields of the action card that the route's command renders; the pair comes from `command:model-roles` | J28 | not a fact | none | none | none | The Profile and Context are fields of the action card that the route's command renders; the pair comes from command `model-roles` |
| FN25 | Whether a review entry already exists (coverage) | `observer-h`: `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M72 | J28 | entry | `review.coverage` | `ledger-query` | selective | The observer's Definition already states the reading |
| FN26 | Review baseline | `observer-h`: `h:H12` Review preflight facts (`docs/rule-mechanics.md`) | J28 | entry | `review.baseline` | `review-baseline` | selective | The observer's Definition already states the reading |
| FN27 | Correction round count | `observer-h`: `h:H9` Ledger query (`docs/rule-mechanics.md:78`); text: held H-M73 | J28 | entry | `review.round-count` | `ledger-query` | selective | The observer's Definition already states the reading |
| FN28 | Whether the change is being executed (a live execution) | `observer-h`: `command:execution-stop` (`drafts/review.md:384`); text: held H-M87 | J28 | entry | `session.live-execution` | `execution-stop` | selective | The observer's Definition already states the reading |
| FN29 | `launch-approval` setting | `observer-exists`: O46 | J27 | entry | `project.launch-approval` | `model-roles` | selective | Reading added to the observer's Definition (task 6.2) |
| FN30 | Publication policy | `observer-h`: `command:project-context` (`framework.md:2607`); text: held H-M88 | J28 | entry | `project.publication-policy` | `project-context` | selective | The observer's Definition already states the reading |
| FN31 | Declared pre-integration check | `observer-exists`: O39 | J28 | entry | `project.pre-integration-check` | `integration-check` | selective | The observer's Definition already states the reading |
| FN32 | Recorded pre-integration result and its tree id | `not-a-fact`: the result and its tree id are in the evidence and completion entries, which the step reads | J28 | not a fact | none | none | none | A value that one entry holds and the step already reads: the evidence and completion entries of `change-ledger` |
| FN33 | A follow-up's status | `observer-h`: `command:follow-up` `list` (`drafts/routing.md:648`), not built | J33 | entry | `follow-ups.status` | `follow-up` | selective | The observer's Definition already states the reading |
| FN34 | Unconfirmed follow-ups a target raised | `observer-h`: `command:follow-up` `list --origin` (`drafts/routing.md:648`), not built | J33 | entry | `follow-ups.raised` | `follow-up` | selective | The observer's Definition already states the reading |
| FN35 | Orphaned follow-ups | `observer-h`: `command:follow-up` `list --orphaned` (`drafts/routing.md:648`), not built | J33 | entry | `follow-ups.orphaned` | `follow-up` | selective | The observer's Definition already states the reading |
| FN36 | Proposed ideas | `observer-h`: `command:follow-up` `list --new-idea` (`drafts/routing.md:648`), not built | J33 | entry | `follow-ups.new-ideas` | `follow-up` | selective | The observer's Definition already states the reading |
| FN37 | Follow-up files written and not yet committed | `observer-h`: `h:H-A1d-1` (`drafts/routing.mapping.md:320`) | J28 | entry | `follow-ups.uncommitted` | `follow-up` | selective | Reading added to the observer's Definition (task 6.2) |
| FN38 | Open items routed to the action | `observer-h`: `h:H9` Ledger query (`docs/rule-mechanics.md:78`) | J28 | entry | `ledger.open-items` | `ledger-query` | always | Reading added to the observer's Definition (task 6.2) |
| FN39 | An idea's state | `observer-h`: `h:H6` Target state (`docs/rule-mechanics.md`); text: held H-M74 | J28 | entry | `ledger.idea-state` | `idea-state` | selective | The observer's Definition already states the reading |
| FN40 | Removal guards at cleanup | `observer-exists`: O36 | J27 | entry | `git.removal-guards` | `branch-cleanup` | selective | The observer's Definition already states the reading |
| FN41 | Where a write lands | `observer-exists`: O40 | J27 | entry | `git.write-placement` | `worktree` | selective | The observer's Definition already states the reading |
| FN42 | Whether a checkout is another repository | `observer-exists`: O50 | J27 | entry | `git.same-repository` | `session` | selective | The observer's Definition already states the reading |
| FN43 | OpenSpec version | `observer-exists`: O19 | J27 | entry | `project.openspec-version` | `openspec-preflight` | selective | The observer's Definition already states the reading |
| FN44 | The earlier acceptance entry's results | `observer-h`: `h:H9` Ledger query (`docs/rule-mechanics.md:107`) | AU21 | entry | `change.acceptance-results` | `ledger-query` | selective | The observer's Definition already states the reading |
| FN45 | The difference since the delivery commit is records only | `observer-exists`: O38 (`integrate.mjs` reads the changed paths between two commits) | AU22 | entry | `git.delivery-difference` | `review-baseline` | selective | The observer's Definition already states the reading |
| FN46 | A spec path the change touched changed on the default branch since the practice archive | `observer-exists`: O38, the same reading of changed paths between the practice archive's target and the default tip | AU23 | entry | `git.spec-drift` | `integrate-paths` | selective | Reading added to the observer's Definition (task 6.2) |
| FN47 | The recorded execution approval of the plan | `observer-h`: `h:H9` Ledger query: the approval is in an entry header, found by kind | AU24 | entry | `review.execution-approval` | `ledger-query` | selective | The observer's Definition already states the reading |
| FN48 | The change exists only at its archive location | `observer-exists`: O17, which reads the target's markers and archives | AU25 | entry | `git.archive-location` | `admission` | selective | The observer's Definition already states the reading |

Count: 39 rows. Entries 36; merged 0; not a fact 3 (FN13, FN24, FN32).
Observers: every one is a catalogued command; no fact lacks one, so none
went to the planner.

## Reading steps and their references

Task 7.1. One row for each fact and helper entry W1 added. Reading steps
come from INV `facts-needed.md`, "Read by", and for helpers from RM's
last paragraphs and the helper's own Definition. A step gains the `Ref`.
A reader that is a rule, a preamble topic or a command gains none: its
text names the fact or helper (design D6).

| Entry | Reading steps that gained the `Ref` | Readers with no `Ref`, and why |
|---|---|---|
| fact `git.branch` (FN10) | none | not a step: command `session`; rule `sessions.launches` |
| fact `git.head` (FN11) | `change.complete` › `ready-to-archive`, `review.delivery` › `read-delivery`, `review.planning` › `read-plan` | not a step: command `session`; rule `sessions.route-kinds` |
| fact `git.default-branch` (FN12) | none | not a step: command `session`; rule `sessions.cleanup`; rule `sessions.launches` |
| fact `git.default-tip` (FN14) | `change.complete` › `links-and-integration-check`, `change.complete` › `ready-to-archive`, `change.complete` › `record-completion` | not a step: command `integration-check` |
| fact `git.removal-guards` (FN40) | none | not a step: rule `sessions.cleanup` |
| fact `git.write-placement` (FN41) | none | not a step: rule `sessions.planner-session` |
| fact `git.same-repository` (FN42) | none | not a step: preamble `follow-ups`; rule `sessions.another-repository` |
| fact `git.delivery-difference` (FN45) | `change.complete` › `ready-to-archive` | none |
| fact `git.spec-drift` (FN46) | `change.complete` › `links-and-integration-check`, `change.complete` › `ready-to-archive` | none |
| fact `git.archive-location` (FN48) | `change.complete` › `archive-change` | none |
| fact `ledger.target-admission` (FN15) | none | not a step: rule `routing.entry-action`; command `admission` |
| fact `ledger.latest-action` (FN16) | none | not a step: rule `routing.entry-action`; rule `sessions.from-a-follow-up` |
| fact `change.archived-acceptance` (FN17) | none | not a step: command `admission`, at `change.complete` (held item H-K1) |
| fact `review.coverage` (FN25) | `review.delivery` › `read-delivery`, `review.planning` › `read-plan` | none |
| fact `review.baseline` (FN26) | `change.complete` › `ready-to-archive`, `review.delivery` › `read-delivery` | none |
| fact `review.round-count` (FN27) | `review.dispose` › `correction-reach` | none |
| fact `ledger.open-items` (FN38) | `review.dispose` › `read-open-items` | not a step: every action command, at the action's start (preamble `open-items`) |
| fact `ledger.idea-state` (FN39) | none | not a step: rule `routing.entry-action` and information `idea-ledger`, through helper `idea-state`; facts-needed names no reader |
| fact `change.acceptance-results` (FN44) | `change.complete` › `owner-acceptance` | none |
| fact `review.execution-approval` (FN47) | `review.dispose` › `correction-reach` | none |
| fact `session.reference` (FN18) | none | not a step: command `session` |
| fact `session.target-sessions` (FN19) | none | not a step: command `session`; rule `sessions.planner`; rule `sessions.waiting` |
| fact `session.planner` (FN20) | none | not a step: rule `sessions.planner-session`; rule `sessions.planner`; rule `sessions.route-kinds` |
| fact `session.label` (FN21) | none | not a step: command `follow-up`; rule `routing.entry-action`; rule `routing.focus-reminder`; rule `routing.focus`; rule `routing.owner-messages` |
| fact `session.state` (FN22) | none | not a step: command `session`; rule `sessions.cleanup`; rule `sessions.launches`; rule `sessions.waiting` |
| fact `session.record` (FN23) | `change.execute` › `delegate-tasks` | not a step: rule `sessions.waiting` |
| fact `session.live-execution` (FN28) | none | not a step: command `execution-stop` |
| fact `follow-ups.status` (FN33) | `change.complete` › `ready-to-archive` | not a step: preamble `follow-ups`; preamble `open-items` |
| fact `follow-ups.raised` (FN34) | `change.complete` › `ready-to-archive`, `idea.intent` › `approve-and-pursue-now` | not a step: rule `routing.follow-up-outcomes` |
| fact `follow-ups.orphaned` (FN35) | none | not a step: rule `routing.follow-up-outcomes` |
| fact `follow-ups.new-ideas` (FN36) | `idea.intent` › `read-context` | not a step: preamble `follow-ups` |
| fact `follow-ups.uncommitted` (FN37) | none | not a step: rule `sessions.from-a-follow-up` |
| fact `project.launch-approval` (FN29) | none | not a step: rule `sessions.launches` |
| fact `project.publication-policy` (FN30) | `change.complete` › `owner-acceptance` | not a step: held item H-A1d-1 (publication of the `ideas` branch) and command `integrate` (held item H-K3) |
| fact `project.pre-integration-check` (FN31) | `change.complete` › `links-and-integration-check`, `change.complete` › `ready-to-archive` | not a step: command `integration-check` |
| fact `project.openspec-version` (FN43) | none | not a step: commands `openspec-archive-rehearsal` and `openspec-show` |
| helper `ledger-query` | `change.complete` › `owner-acceptance`, `change.execute` › `are-the-tasks-done`, `review.delivery` › `read-delivery`, `review.dispose` › `correction-reach`, `review.dispose` › `read-open-items`, `review.planning` › `read-plan` | none |
| helper `chain-reader` | `change.complete` › `owner-acceptance`, `change.execute` › `are-the-tasks-done`, `change.write` › `read-approved-meaning`, `review.planning` › `read-plan`, `review.planning` › `solution-follows` | none |
| helper `review-baseline` | `review.delivery` › `read-delivery` | none |
| helper `link-inventory` | `change.complete` › `links-and-integration-check`, `change.complete` › `ready-to-archive` | none |
| helper `active-change-paths` | `change.propose` › `review-solution` | none |
| helper `checkpoint-publish` | none | not a step: command `follow-up` and rule `sessions.cleanup` (RM: H14 "for publishing a checkpoint or the `ideas` branch (`sessions.cleanup`)") |
| helper `idea-state` | none | not a step: rule `routing.entry-action` and information `idea-ledger`; RM names no step for H6 |
| helper `experiment-runs` | none | not a step: rule `evidence.experiments`, which a step that runs a controlled experiment applies; no step of F runs one |

Count: 41 references added, on 16 steps. Nothing else in a step changed.
