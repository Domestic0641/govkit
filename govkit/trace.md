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
| Some actions always need the owner's yes | `rules/always.md` 1; `records/plan.md`, "Actions that need a yes" and the task `Actions:` line; `bin/lib/plan.mjs`, `checkPlan` and the ask (`actionsBlock`); `cards/planning.md`, `develop-meaning`, `write-tasks`, `approve-meaning` and `settle-findings`; `cards/worker.md`; `cards/execute.md`; `records/plan-ledger.md, evidence`, "Actions that needed a yes"; `cards/delivery-review.md`, `actions-match`; `bin/lib/complete.mjs`, `simpleReport` |
| Work that changes the project goes through the kit | `rules/always.md` 4; `rules/ratings.md`, "Raising and lowering" (the owner names the simple path; `govkit level <plan> simple` in `bin/lib/level.mjs`); `cards/delivery-review.md`, `stays-within-plan`, and the question "Does the result stay within its listed parts, its ratings and every requirement the item did not name?" in `records/plan-ledger.md, delivery-review` |

## completion

| Requirement | Served by |
|---|---|
| A change reaches the default branch only on the owner's yes | `cards/completion.md`, `accept`, `merge-on-yes` and route `accepted`; `bin/lib/complete.mjs` (for simple work the merge on the yes recorded at the plan, `simpleEntry` and the report; the refusals `no-yes` and `open-findings`); `bin/lib/integrate.mjs`; the withdrawal route of `cards/planning.md`; `docs/completion.md`, "The end of simple work" |
| The owner accepts what they can observe | `cards/completion.md`, `accept` and `record-answer`; `records/plan-ledger.md, completion`, "Scenarios"; `cards/delivery-review.md`, `criteria-shown`, and "Is each scenario shown by evidence?" in `records/plan-ledger.md, delivery-review`, due on the simple path too when the item holds requirement text (`When: beyond or requirement-text`) |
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
| Tasks go to a fresh worker unless the work is small | "Where" in `records/plan.md`; `rules/ratings.md`, "Who reviews"; `cards/execute.md`, `hand-tasks` |
| A change's work is kept on its own branch | `cards/planning.md`, `approve-intent`, `approve-meaning` and Notes; `govkit open` and `makePlace` in `bin/lib/action.mjs` (the place made at the yes to what is wanted, the branch brought up to the default branch at the yes to the plan, the routes at the meaning stage that commit on the records branch only, the withdrawal that removes the place); `stageOf` in `bin/lib/target.mjs` (intent, meaning, open) and the refusal `not-open` of what needs an approved plan (`bin/lib/action.mjs`, `bin/lib/record-cmd.mjs`, `bin/lib/level.mjs`, `bin/lib/finding.mjs`, `bin/lib/deliver.mjs`); `tests/govkit/open.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/hold.test.mjs` and `tests/govkit/batch3b.test.mjs`; `docs/action-command.md`, "The change's place" |
| A worker returns its result and commits nothing | `cards/worker.md`; `rules/always.md` 6; `cards/execute.md`, `assess-returns`; `bin/lib/hand.mjs` (planning handed on is no worker: it returns nothing and owns the change) |

## model-selection

| Requirement | Served by |
|---|---|
| The owner chooses which model each role uses | `bin/lib/models.mjs` (the levels, `govkit models`, `govkit models set`; in `resolveModels` a role named at the hand-over, the change, the project or the host wins, and a role nothing names, the scenario "Nothing chosen", takes the profile `pickProfile` gives: by the ratings, or the role's `default` profile in `config/model-roles.yaml` when the work has none); `bin/lib/launch.mjs` (`resolveRole`); `bin/lib/hand.mjs` (`--model`, `--thinking` and the refusals); `bin/lib/config.mjs` (`models`); `config/model-roles.yaml` (the kit's defaults); `docs/hand-over.md`, "Models" |
| The ratings pick each role's profile | **The profiles and intake:** `config/model-roles.yaml` (`profiles`); `bin/lib/profiles.mjs` (the six names and their order); `profiles` and `intake` in `bin/lib/config.mjs`; `resolveProfiles` and `intakeProfile` in `bin/lib/models.mjs`; the `## Profile` section of `start planning` in `bin/lib/action.mjs`. **The pick** (the planner, the plan's reviewer, the check of the delivery, a task, the owner's own choice): `pickProfile` and `plannerProfile` in `bin/lib/profiles.mjs`; `resolveModels` in `bin/lib/models.mjs`; `resolveRole` in `bin/lib/launch.mjs`; the ratings and the task's line given to it by `bin/lib/hand.mjs`, which refuses tasks of different profiles in one hand; the `Profile:` line of a task in `records/plan.md` and its check in `bin/lib/plan.mjs`; `rules/ratings.md`, "Who runs on what"; `cards/execute.md`, `hand-tasks`. **Where a session stands, weaker and stronger:** `sessionNow` in `bin/lib/launch.mjs`; `placeSession`, `standing` and `standingText` in `bin/lib/models.mjs`; the output of `govkit level` in `bin/lib/level.mjs`; the refusal `planner-weaker` and the "Cheaper planner" block in `bin/lib/action.mjs`; the recorded choice of planner (`govkit models set`, `choiceCovers`); `cards/planning.md`, `first-look`, `develop-meaning` and Notes. **One planner, changing the session's model:** `startPlanner` in `bin/lib/hand.mjs`, called by the route `intent approved and planning` in `bin/lib/action.mjs` and by `govkit hand --unit planning --items` (the planner started on the ratings' profile); `plannerCanStart` in `bin/lib/action.mjs` (a main session whose change goes to a planner is not compared: no `planner-weaker`, no "Cheaper planner" block) and `plannerStartsLine` in `bin/lib/level.mjs` (the first look); `govkit hand --unit planning --brief` (`handPlanningOn` in `bin/lib/hand.mjs`); `rules/always.md` 6; `rules/ratings.md`, "Who runs on what"; `cards/planning.md`, `first-look` and Notes; the last line of `govkit models <plan>`; `docs/ratings-policy.md`, "A main session is not compared with the planner's profile". **The planner at the item ask:** `plannerLine` in `bin/lib/action.mjs` and `intentParts` in `bin/lib/plan.mjs` (the line of the ask); `cards/planning.md`, `approve-intent`; `tests/govkit/check-route.test.mjs`. **Which profile applies:** `modelsList` in `bin/lib/models.mjs`. `docs/hand-over.md`, "Models"; `docs/ratings-policy.md`, "Who runs on what" |

## owner-approvals

| Requirement | Served by |
|---|---|
| An approval is a plain summary | `bin/lib/plan.mjs`, the actions block and the closing choice of each ask; `cards/planning.md`, `approve-intent`, `approve-meaning` and `write-meaning`; "Shown to the owner" in `records/governance-ledger.md, approval` and `records/plan-ledger.md, approval`; `records/plan.md`, Meaning; `bin/lib/plan.mjs` (`intentShown`, `askShown`, `planShown`, and `simpleShown` for the one ask of simple work; the ratings, their reasons and "After your yes" in each) |
| The minimum is shown before the approval | `cards/planning.md`, `shape-items` and the "left out" part of `approve-intent` and `approve-meaning`; `cards/plan-review.md`, `review-meaning`; `records/plan-ledger.md, plan-review`, "Can the tasks deliver the meaning and serve the purposes?" |
| Planning stops only where a decision is needed | `cards/planning.md`, `understand`, `approve-intent` (Stop) and its Notes; the route `intent approved and planning` in `bin/lib/action.mjs`, which starts the change's planner with no second ask (`startPlanner` in `bin/lib/hand.mjs`) |
| What is recorded as approved is what was shown | the check fingerprint on owner routes in `bin/lib/action.mjs`; "Shown to the owner" in `records/governance-ledger.md, approval` and `records/plan-ledger.md, approval` |
| Every ask can be answered with one word | `rules/always.md` 5; the `Options` and `Ask` lines of the cards; `rules/follow-ups.md`, "The owner decides, once" |
| The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | the `Stop` lines of `approve-intent`, `approve-meaning` and `accept`; for simple work `accept` is not due (`When: beyond`) and `write-simple-tasks` puts the tasks into the one ask; `rules/always.md` 5; `rules/follow-ups.md`; `cards/planning.md`, Notes; the stop before an action not approved, which asks about that one action alone (`rules/always.md` 1; `cards/worker.md`; `cards/execute.md`) |
| Approved work can be held | `bin/govkit.mjs hold` and `bin/lib/level.mjs`, `hold`; `bin/lib/action.mjs`, `nextOf` (held) and `start`; `bin/lib/hand.mjs` (tasks refused, `status` shows held); `cards/planning.md`, `approve-meaning` |
| The owner is spoken to in plain everyday words | `rules/always.md` 5 |

## planning

| Requirement | Served by |
|---|---|
| A stale item is shown as stale | `bin/lib/items.mjs`; `bin/lib/inputs.mjs` (`staleOf`); `govkit items` |
| A wanted item is one outcome | `cards/planning.md`, `shape-items`; `records/items.md`, "Why", "What changes", "Why this is the least" and "Not included", and the line `No requirement changes: <why>` of its Capability section; the item check in `bin/lib/plan.mjs` |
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

## proportion

| Requirement | Served by |
|---|---|
| Work is rated for risk, openness and reach | `rules/ratings.md`, "The three ratings" and "Who rates, and when"; the three rating lines of `records/plan.md`; `cards/planning.md`, `first-look` and `develop-meaning`; the ratings and their reasons in every ask (`bin/lib/plan.mjs`); `docs/ratings-policy.md` |
| A rating follows the facts | `rules/ratings.md`, "Who rates, and when" and "Raising and lowering"; `govkit level` in `bin/lib/level.mjs` (the first look, a raise, the refusal `lower-needs-owner`, the owner's words, `simple`); the first look asked at `start planning` and the refusals `no-first-look` and `rating-lowered` in `bin/lib/action.mjs`; `cards/plan-review.md`, `level-right` |
| The ratings decide which steps are done | `follows` in `bin/lib/plan.mjs`, the one function every command asks; the `When:` lines of the cards and of `records/plan.md` and `records/plan-ledger.md`, read by `bin/lib/framework.mjs`, `bin/lib/render.mjs`, `bin/lib/inputs.mjs` and `bin/lib/records.mjs`; the simple path's routes and the raise off it in `bin/lib/action.mjs` (`plan-raised`, `recheck-due`); `rules/ratings.md`, "Who reviews"; `rules/research.md`, "Beyond them, as the ratings call for" |
| Every path leaves the same trace | `records/items.md` and `records/plan.md` ("Parts affected", the tasks, the rating lines); the completeness check by due sections in `bin/lib/record-cmd.mjs`; the line on a card naming the steps left out (`bin/lib/render.mjs`); `cards/execute.md`, `hand-tasks`, and `bin/lib/hand.mjs` (a worker of simple work is started through the kit); `bin/lib/measure.mjs` and the cost in the report of `bin/lib/complete.mjs` |

## records

| Requirement | Served by |
|---|---|
| Decisions, approvals and evidence are committed | `rules/always.md` 2; the one commit per route; `records/README.md` |
| A complete record is what lets an action go on | every card's Records section; the templates; `bin/lib/record-cmd.mjs`; `preamble/blocked-route.md` |
| A command checks a record's form, and a reader judges its content | `bin/lib/records.mjs`; `bin/lib/record-cmd.mjs` |
| Records are safe to keep | `rules/always.md` 2; the line in `records/README.md` |
| A card reaches the agent whole | `bin/lib/framework.mjs`: the card reader (`parse`), which notes each step line it does not keep, and the schema check (`check`), which refuses a card with such a line and names the card, the step and the line; `tests/govkit/framework.test.mjs` (a card with such a line is refused) and `tests/govkit/render.test.mjs` (every step line of every card's source is on the printed card) |

## research

| Requirement | Served by |
|---|---|
| Every recommendation rests on research | `rules/research.md`; `cards/planning.md`, `plan-research` and `conduct-research`; "Research relied on" in `records/plan.md` and `records/governance-ledger.md, approval`; `cards/plan-review.md`, `challenge-research` |
| Research is kept in one growing record | `records/research.md`; `cards/planning.md`, `read-context` |
| A session that plans reads little of the repository itself | `rules/research.md`, "The session that plans reads little itself"; `cards/planning.md`, `first-look` (without reading code) and `conduct-research` (the limit and its two exceptions); `rules/ratings.md`, "Who rates, and when"; `planning.read_limit` in `bin/lib/config.mjs` and `readingLimitLine` in `bin/lib/models.mjs` (the number printed at the start of planning); `tests/govkit/models.test.mjs`; `docs/install-and-update.md`, "How much a planning session reads itself"; `design.md`, "Who owns a piece of work". Nothing counts what a session read |
| Research is in proportion to the task | `rules/research.md`, "The repository first, and completely" and "Beyond them, as the ratings call for"; "Parts affected" in `records/plan.md` and its check in `bin/lib/plan.mjs`; `researchLine` in `bin/lib/plan.mjs` (how far research goes, said at the start of planning); `records/research.md`, "Where to look" and "Budget and stop" |

## review

| Requirement | Served by |
|---|---|
| Everything written is checked at least once, and the ledger attests to it | `cards/plan-review.md`; `cards/delivery-review.md`; `records/plan-ledger.md`, plan-review, recheck and delivery-review; `rules/ratings.md`, "Who reviews"; for simple work the `plan written` commit that `execute`, the delivery check and completion rest on (`simpleOnBranch` in `bin/lib/action.mjs`); the route gate in `bin/lib/record-cmd.mjs`; the route `corrected` and the short `recheck` record at `start delivery-review` in `bin/lib/action.mjs` |
| A plan beyond the simple path is reviewed by a fresh reviewer | `cards/plan-review.md` (`challenge-research` and `challenge-alternatives` carry `When: open`; `level-right` judges the ratings); the sections of `records/plan-ledger.md, plan-review`; `rules/ratings.md`, "Who reviews"; the refusal `needs-independent` in `bin/lib/action.mjs`; `bin/lib/hand.mjs` (`govkit hand --unit plan-review`) |
| The delivery is checked mechanically, then reviewed against the plan | `bin/lib/deliver.mjs` (`govkit deliver-check`; `needsFresh`, which asks for a fresh session also when risk is rated high); `bin/lib/complete.mjs` (a covered pass is not run again); `standards/testing.md`, "Who runs what, and when"; `cards/delivery-review.md`; "Proofs run" and "Mechanical check" in `records/plan-ledger.md, delivery-review` |
| A proof or the check that runs long passes and is noted; a hang is a finding | `bin/lib/deliver.mjs` (`run`, `offerRanLong`); `bin/lib/integrate.mjs` and `bin/lib/release.mjs` via `bin/lib/check-lock.mjs` (`runProjectCheck`); `check.timeout` and `check.ceiling` in `bin/lib/config.mjs`; `records/plan-ledger.md, delivery-review`, "Proofs run" |
| One project check runs at a time | `bin/lib/check-lock.mjs` (`withCheckLock`); `check.exclusive` in `bin/lib/config.mjs` |
| A fresh reviewer sees the work, not the author's account of it | `rules/ratings.md`, "What independent means" and "Who reviews"; `config/model-roles.yaml` (`delivery-reviewer`); `bin/lib/hand.mjs` (`govkit hand --unit plan-review`); `needsFresh` and `whoReviews` in `bin/lib/deliver.mjs` (who reviews after a fresh review) |
| Findings are settled where they are raised | `rules/findings.md`; `bin/lib/finding.mjs` (`govkit finding settle`); the default findings route in `preamble/findings-route.md` |
| A correction goes only as far back as it must | `rules/findings.md`, "Who settles it"; `cards/planning.md`, `settle-findings` and the route `corrected`; `cards/execute.md`, `hand-tasks`; the route `corrected` in `bin/lib/action.mjs` (`route`) |
| After two rounds of findings the owner is asked | `rules/findings.md`, "Two rounds, then the owner"; `bin/lib/finding.mjs` (`roundsSince`), the stop in `bin/lib/action.mjs` (`route`) and the `owner-answer` entry in `records/plan-ledger.md` |

## sessions

Its first requirements came with the wanted item `sessions-run-themselves`.
The three on names, workspaces and owning sessions come with the wanted item
`work-has-one-place-and-owner`, and are written to
`capabilities/sessions.md` when that change is accepted.

| Requirement | Served by |
|---|---|
| A hand-over does not hold the session that makes it | `bin/lib/hand.mjs` (`hand` without `--wait`: the worker's name, `expectedMinutes` and the first check; the wait on a host that cannot wake a session); `workerResultsIn` in `bin/lib/usage.mjs` and the `Govkit-Worker-Result` trailer of a route in `bin/lib/action.mjs` (the recorded times); the refusal `worker-out` of a route and the stop by `blocked`, `findings` and `withdrawn` in `bin/lib/action.mjs` (`route`); `cards/planning.md`, `conduct-research`, and `cards/execute.md`, `hand-tasks`; the Notes "A worker that is out" of the four cards that hand work; `tests/govkit/hand-return.test.mjs` and `tests/govkit/hand-rereview.test.mjs`; `docs/hand-over.md`, "How a result comes back" and "The expected time" |
| A worker's result comes back without the owner acting | `startWorker` with `notify` and `setWakeup` in `bin/lib/launch.mjs` (the finish notice and the timed wake-up); `handCheck`, `takeIn`, `handStop` and `handAgain` in `bin/lib/hand.mjs` (the check, the one take-in under the hand-over's lock, who owns a hand-over, how it came back); the check before every command for a change, and `next --timed`, in `bin/govkit.mjs`; `rules/always.md` 6; the Notes "A worker that is out" of `cards/planning.md`, `cards/execute.md`, `cards/plan-review.md` and `cards/delivery-review.md`; `rules/ratings.md`, "What independent means"; `tests/govkit/hand-return.test.mjs`; `docs/hand-over.md`, "The check" and "The timer" |
| A step starts the hand-over that must follow it | `startReviewer` in `bin/lib/action.mjs` (the routes `plan written` and `delivered`; never tasks; held work; the command printed where no session can be started); `handedAtHead` in `bin/lib/hand.mjs` (no second reviewer for a commit); the Notes of `cards/plan-review.md` and `cards/delivery-review.md`; `tests/govkit/hand-rereview.test.mjs` |
| A finished session is closed | `closeSession` in `bin/lib/launch.mjs`; `afterTakeIn` (a filed result), the close of a failed worker when its work is handed again, and `endHands` in `bin/lib/hand.mjs`; `removeChange` and `endLines` in `bin/lib/complete.mjs` and the route `withdrawn` in `bin/lib/action.mjs` (the end of a change: the workers closed, the folder removed and made again empty, the planner kept); `archiveWorkspaces` in `bin/lib/launch.mjs` (the workspace on the change's folder is left); `cards/completion.md`, `merge-on-yes`, `apply-delivered` and Notes, and the Notes of `cards/planning.md` (later commands run from the main folder); `tests/govkit/hand-end.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/launch.test.mjs` and `tests/govkit/open.test.mjs` (a later change of the same name); `docs/hand-over.md`, "When a session is closed"; `docs/completion.md`, "The end of the change's place" |
| A session is named by its role and what it works on | the titles `bin/lib/hand.mjs` gives the sessions it starts (`<role> · <change>`); `plannerTitle`, `nameLine` and `nameCommand` in `bin/lib/action.mjs` (`main · <change>` at `start planning` outside a change's folder, `planning · <change>` inside it, and `govkit name <keyword>` in `bin/govkit.mjs`); `renameSession` in `bin/lib/launch.mjs` (a `main ·` name never replaces `planning ·` or `done ·`; a host without names); `finish` and `isPlannerOf` in `bin/lib/complete.mjs` (`done · <change>`, for the planner only); `rules/always.md` 6; `tests/govkit/launch.test.mjs`, `tests/govkit/convenience.test.mjs` and `tests/govkit/hand-end.test.mjs`; `docs/hand-over.md`, "Workspaces" |
| A change's sessions sit in the change's own workspace | `makePlace` in `bin/lib/action.mjs` and `ensureWorkspace` in `bin/lib/launch.mjs` (the workspace on the change's folder, and the line that says none was made); `startPlanner` in `bin/lib/hand.mjs` (the planner started there) and `hand` (each worker in the plan's workspace; before the place exists, in the calling session's, with none made); `tests/govkit/hand-packets.test.mjs` and `tests/govkit/open.test.mjs`; `docs/hand-over.md`, "Workspaces" and "The planner of a change" |
| One session owns a piece of work at a time | `rules/always.md` 6; `cards/planning.md`, Purpose, `understand` and `approve-intent`; the route `intent approved and planning` in `bin/lib/action.mjs` (the intent committed first, then the place and the planner; the carry-on for simple work and a host that cannot start a session; `intent approved` starts nothing); `startPlanner`, `plannerBrief`, `handPlannerFor` (`govkit hand --unit planning --items`, an item already wanted) and `plannerNotStarted` in `bin/lib/hand.mjs`; `plannerHolds` and `refuseWhilePlanner` in `bin/lib/hand.mjs`, run first by every command that writes for a named change in `bin/govkit.mjs` (the refusal `planner-holds`), and `sessionThere` in `bin/lib/launch.mjs` (when it lifts); `tests/govkit/hand-packets.test.mjs` and `tests/govkit/check-route.test.mjs`; `docs/hand-over.md`, "The planner of a change" |
| Every host is reached through the same operations | `OPERATIONS` and `operationsOf` in `bin/lib/launch.mjs` (each adapter's list, and the answer "this host cannot …"); `tests/govkit/launch-contract.test.mjs` (one contract for every adapter) and `tests/govkit/launch.test.mjs`; `docs/hand-over.md`, "The launcher" |
