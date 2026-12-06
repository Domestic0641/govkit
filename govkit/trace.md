# Trace: which requirement each part serves

Every card, rule, command and template must serve a requirement of one of
the kit's capabilities (`capabilities/`). This table holds that trace,
so the cards and rules need not cite requirements. Every live requirement
has a row. No agent loads it; it is for checking the kit.

## authority

| Requirement | Served by |
|---|---|
| Only the owner's words are authority | `rules/always.md` 1; the `authority` line of `records/header.md`; the owner's words that the routes in `bin/lib/action.mjs` require |
| A change to what the owner approved needs the owner's approval | `rules/findings.md`; `cards/planning.md`, `settle-findings`; `records/plan-ledger.md, approval` |
| A waiver is recorded as a waiver | `records/plan-ledger.md, completion`, "Waived" and "Scenarios"; `records/plan-ledger.md, evidence`, "Proof observed" |
| The kit governs changes to what the project must do | `rules/always.md` 4 |

## completion

| Requirement | Served by |
|---|---|
| A change reaches the default branch only when the owner accepts it | `cards/completion.md`, `accept` and route `accepted`; `bin/lib/complete.mjs`; `bin/lib/integrate.mjs`; the withdrawal route of `cards/planning.md` |
| The owner accepts what they can observe | `cards/completion.md`, `accept` and `record-answer`; `records/plan-ledger.md, completion`, "Scenarios"; `records/plan-ledger.md, delivery-review`, "Is each scenario shown by evidence?" |
| Acceptance changes the requirements exactly as the items say | `cards/completion.md`, `apply-delivered`; `records/plan-ledger.md, completion`, "Integrated"; `bin/lib/integrate.mjs` |
| A completed plan is never reopened | `cards/completion.md`, Notes; `bin/lib/complete.mjs` |
| No change is stopped for a budget, and its cost is measured afterwards | `bin/lib/measure.mjs` (`govkit measure`); no card or command stops a change for cost |

## distribution

| Requirement | Served by |
|---|---|
| A release is a version tag cut by one command | `govkit release` in `bin/lib/release.mjs` (it refuses a commit that already holds a release: `already-released`); the list of what a release holds in `install-manifest.txt`; `docs/install-and-update.md` |
| One command installs the kit in a project | `govkit install` and `install` in `bin/lib/install.mjs`; `docs/install-and-update.md` |
| One command updates a project to a later release | `govkit update` and `govkit version` (`update`, `applyUpdate`, `bringAlong`, `versionOf` in `bin/lib/install.mjs`: the commit on the default branch, the launcher hash, the merge into open changes); `runningFolders` in `bin/lib/launch.mjs`; `codeTree` in `bin/lib/git-store.mjs`, used by `bin/lib/deliver.mjs` and `bin/lib/inputs.mjs`; `docs/install-and-update.md` |
| One command updates every project on this host | `govkit update --all` and `sweep` in `bin/lib/sweep.mjs`; `paseoProjectFolders` in `bin/lib/launch.mjs`; `tests/govkit/sweep.test.mjs`; `docs/install-and-update.md` |
| The kit's files and the project's files are kept apart | `install-manifest.txt`; the record `govkit/install.json` and the rules block (`locateBlock`, `withBlock`) in `bin/lib/install.mjs` |
| A project on the old kit can be moved to govkit | `.agents/skills/move-from-old-kit/` (`SKILL.md` and its helper `move.mjs`); it is outside the release, so no project receives it, and it goes once the fifth project has moved |

## execution

| Requirement | Served by |
|---|---|
| Tasks go to a fresh worker unless the work is small | "Where" in `records/plan.md`; `rules/independent-review.md`, "Who reviews"; `cards/execute.md`, `hand-tasks` |
| A change's work is kept on its own branch | `cards/planning.md`, `approve-meaning`; `govkit open` in `bin/lib/action.mjs` |
| A worker returns its result and commits nothing | `cards/worker.md`; `rules/always.md` 6; `cards/execute.md`, `assess-returns`; `bin/lib/hand.mjs` |

## model-selection

| Requirement | Served by |
|---|---|
| The owner chooses which model each role uses | `bin/lib/models.mjs` (the levels, `govkit models`, `govkit models set`); `bin/lib/launch.mjs` (`resolveRole`); `bin/lib/hand.mjs` (`--model`, `--thinking` and the refusals); `bin/lib/config.mjs` (`models`); `config/model-roles.yaml` (the kit's defaults); `docs/hand-over.md`, "Models" |

## owner-approvals

| Requirement | Served by |
|---|---|
| An approval is a plain summary | `cards/planning.md`, `approve-intent`, `approve-meaning` and `write-meaning`; "Shown to the owner" in `records/governance-ledger.md, approval` and `records/plan-ledger.md, approval`; `records/plan.md`, Meaning; `bin/lib/plan.mjs` |
| The minimum is shown before the approval | `cards/planning.md`, `shape-items` and the "left out" part of `approve-intent` and `approve-meaning`; `cards/plan-review.md`, `review-meaning`; `records/plan-ledger.md, plan-review`, "Can the tasks deliver the meaning and serve the purposes?" |
| Planning stops only where a decision is needed | `cards/planning.md`, `understand`, `approve-intent` (Stop) and its Notes |
| What is recorded as approved is what was shown | the check fingerprint on owner routes in `bin/lib/action.mjs`; "Shown to the owner" in `records/governance-ledger.md, approval` and `records/plan-ledger.md, approval` |
| Every ask can be answered with one word | `rules/always.md` 5; the `Options` and `Ask` lines of the cards; `rules/follow-ups.md`, "The owner decides, once" |
| The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | the `Stop` lines of `approve-intent`, `approve-meaning` and `accept`; `rules/always.md` 5; `rules/follow-ups.md`; `cards/planning.md`, Notes |
| The owner is spoken to in plain everyday words | `rules/always.md` 5 |

## planning

| Requirement | Served by |
|---|---|
| A stale item is shown as stale | `bin/lib/items.mjs`; `bin/lib/inputs.mjs` (`staleOf`); `govkit items` |
| A wanted item is one outcome | `cards/planning.md`, `shape-items`; `records/items.md`, "Why", "What changes" and "Not included" |
| The owner is told what can be done next | `cards/planning.md`, `order`; "Depends on" in `records/items.md`; "What comes next" in `records/governance-ledger.md, approval` |
| A requirement lives in one capability | `cards/planning.md`, `scope` and `shape-requirements`; `rules/capabilities.md`; the "Capability" sections of `records/items.md` |
| Every opportunity to improve is offered as a follow-up | `rules/always.md` 3; `rules/follow-ups.md`; `records/follow-ups.md`; "What could be improved" in `records/plan-ledger.md` (evidence, plan-review, delivery-review); "Follow-ups taken up" in `records/items.md` |
| A project files follow-ups for the kit in the kit | `govkit follow-up add --kit` and `--project` (`addInKit` in `bin/lib/follow-up.mjs`); the `project` line of `records/follow-ups.md`; "Offered follow-ups to put to the owner" in `bin/lib/inputs.mjs` and `approve-intent` in `cards/planning.md`; `rules/follow-ups.md` |
| The wanted items are one set, planned as a whole | `cards/planning.md`, `read-context`; `govkit items` and `govkit item show`; `records/items.md` |
| A new capability needs a reason | `cards/planning.md`, `scope`; `rules/capabilities.md`; `records/capability.md`, Purpose; "Capabilities and overlaps" in `records/governance-ledger.md, approval` |
| A plan is only a draft until the owner approves it | `govkit record new <name> plan` (drafts in `.govkit/drafts/`) and `govkit open` in `bin/lib/action.mjs`; `cards/planning.md`, `develop-meaning` and `approve-meaning` |
| The meaning is measured by what the owner will observe | `records/plan.md`, "How each scenario is shown"; `cards/planning.md`, `develop-meaning` |
| Tasks are written from the code they change | `cards/planning.md`, `write-tasks`; "Read" of a task in `records/plan.md`; `cards/planning.md`, `plan-research` and `conduct-research` |
| Each task says what it serves and how it will be shown | "Realizes" and "Proof" of a task in `records/plan.md`; `cards/plan-review.md`, `check-tasks` |
| A plan says what else was considered and what it assumes | the sections "Simpler alternatives considered" and "Risks and assumptions" in `records/plan.md`; `cards/plan-review.md`, `review-risks` |
| Documents say what governs, not what the code shows | "Documentation" in `records/plan.md`; `standards/documentation.md`; `cards/plan-review.md`, `check-documents` |

## records

| Requirement | Served by |
|---|---|
| Decisions, approvals and evidence are committed | `rules/always.md` 2; the one commit per route; `records/README.md` |
| A complete record is what lets an action go on | every card's Records section; the templates; `bin/lib/record-cmd.mjs`; `preamble/blocked-route.md` |
| A command checks a record's form, and a reader judges its content | `bin/lib/records.mjs`; `bin/lib/record-cmd.mjs` |
| Records are safe to keep | `rules/always.md` 2; the line in `records/README.md` |

## research

| Requirement | Served by |
|---|---|
| Every recommendation rests on research | `rules/research.md`; `cards/planning.md`, `plan-research` and `conduct-research`; "Research relied on" in `records/plan.md` and `records/governance-ledger.md, approval`; `cards/plan-review.md`, `challenge-research` |
| Research is kept in one growing record | `records/research.md`; `cards/planning.md`, `read-context` |
| Research is in proportion to the task | `rules/research.md`, "Outside sources, in proportion"; `records/research.md`, "Where to look" and "Budget and stop" |

## review

| Requirement | Served by |
|---|---|
| Everything written is checked at least once, and the ledger attests to it | `cards/plan-review.md`; `cards/delivery-review.md`; `records/plan-ledger.md`, plan-review, recheck and delivery-review; `rules/independent-review.md`, "Who reviews"; the route gate in `bin/lib/record-cmd.mjs`; the route `corrected` and the short `recheck` record at `start delivery-review` in `bin/lib/action.mjs` |
| The plan is reviewed as hard as the change deserves | `cards/plan-review.md`; the sections per level in `records/plan-ledger.md, plan-review`; the Review and Why lines in `records/plan.md`; `rules/independent-review.md`; `bin/lib/level.mjs` |
| Review is in proportion | `rules/independent-review.md` ("What to weigh", "The decision"); `govkit level` in `bin/lib/level.mjs`; `cards/plan-review.md`, `level-right` |
| The delivery is checked mechanically, then reviewed against the plan | `bin/lib/deliver.mjs` (`govkit deliver-check`, `needsFresh`); `bin/lib/complete.mjs` (a covered pass is not run again); `standards/testing.md`, "Who runs what, and when"; `cards/delivery-review.md`; "Proofs run" and "Mechanical check" in `records/plan-ledger.md, delivery-review` |
| A proof or the check that runs long passes and is noted; a hang is a finding | `bin/lib/deliver.mjs` (`run`, `offerRanLong`); `bin/lib/integrate.mjs` and `bin/lib/release.mjs` via `bin/lib/check-lock.mjs` (`runProjectCheck`); `check.timeout` and `check.ceiling` in `bin/lib/config.mjs`; `records/plan-ledger.md, delivery-review`, "Proofs run" |
| One project check runs at a time | `bin/lib/check-lock.mjs` (`withCheckLock`); `check.exclusive` in `bin/lib/config.mjs` |
| A fresh reviewer sees the work, not the author's account of it | `rules/independent-review.md`, "What independent means" and "Who reviews"; `config/model-roles.yaml` (`delivery-reviewer`); `bin/lib/hand.mjs` (`govkit hand --unit plan-review`); `needsFresh` and `whoReviews` in `bin/lib/deliver.mjs` (who reviews after a fresh review) |
| Findings are settled where they are raised | `rules/findings.md`; `bin/lib/finding.mjs` (`govkit finding settle`); the default findings route in `preamble/findings-route.md` |
| A correction goes only as far back as it must | `rules/findings.md`, "Who settles it"; `cards/planning.md`, `settle-findings` and the route `corrected`; `cards/execute.md`, `hand-tasks`; the route `corrected` in `bin/lib/action.mjs` (`route`) |
| After two rounds of findings the owner is asked | `rules/findings.md`, "Two rounds, then the owner"; `bin/lib/finding.mjs` (`roundsSince`), the stop in `bin/lib/action.mjs` (`route`) and the `owner-answer` entry in `records/plan-ledger.md` |
