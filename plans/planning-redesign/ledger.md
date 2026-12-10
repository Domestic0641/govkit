# Plan ledger: planning-redesign

---

entry: 1
kind: approval
record: plan-ledger
plan: planning-redesign
action: planning
route: plan written
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: approve.
base: 781201562
summary: Splits `planning` into two code-rendered phases in one card: Phase 1 (read context, clarify, research proportionally, shape and order items, rate what starts no
approved: meaning
checked: 2026-12-10T16:43:18.461Z
recorded: 2026-12-10T16:43:36.760Z

## Approved
The Meaning part of plans/planning-redesign/plan.md as checked (fingerprint bddbdfb122bc).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. When you approve a sequence of several items and pick what to begin now, should the approval command take an explicit --start <id> option (recording the whole sequence as wanted items and starting Phase 2 only for the chosen item, defaulting to all drafted ready items if omitted), or infer that item 1 always starts?**

- Recommended: Add --start <id>[,<id>] to govkit route planning <name> "intent approved and planning" (and its --check), defaulting to all drafted ready items when omitted. All drafted items in the sequence are committed as wanted items with their dependencies; only --start is rated, checked for in-place eligibility, shown as starting now, and handed to Phase 2.
- Other options, not recommended: Inferring item 1 from draft order — breaks when two independent items are proposed or when you choose to start item 2 first.
- Why: Handles both single-item and multi-item starts unambiguously, binds the starting selection into the check fingerprint, and never guesses from list order when you pick a different item first.

**2. Should govkit level require one --why reason per factor rated (either three --why flags in one call or three separate calls) instead of copying one reason onto all three ratings?**

- Recommended: Require one reason per factor when rating multiple factors in one call (repeated --why flags in factor order, or separate single-factor calls); refuse a multi-factor call with only one --why.
- Other options, not recommended: Copying one --why to all three factors (violates R2) or adding three new flags --risk-why/--openness-why/--reach-why (unnecessary flag sprawl).
- Why: Enforces proportion R2 ("each with its own line of reason") and fixes the-first-look-takes-one-reason-for-all-20261207 using the CLI's existing repeated-option parser.

**3. Should we keep the four existing planning keys in the kit's text-size limit list (intent, simple, meaning, open) mapped to the new Phase 1 and Phase 2 render groups so no limit line is added or removed, or rename them to Phase 1 / Phase 2 names?**

- Recommended: Keep the four existing keys (card planning (intent), card planning (simple), card planning (meaning), card planning (open)) mapped to Phase 1, simple Phase 2, initial other Phase 2 (including in-place), and Phase 2 continuations/re-entry, and lower every limit with --lower.
- Other options, not recommended: Renaming the four keys — adds merge-time limit-list churn without extra coverage.
- Why: Keeps govkit/text-limits.txt strictly lower-only with zero added, raised, or removed lines while measuring every reachable Phase 1 and Phase 2 variant.

### How it will be built

- Splits `planning` into two code-rendered phases in one card: Phase 1 (read context, clarify, research proportionally, shape and order items, rate what starts now, and ask for approval) runs on every path with no upfront first-look step, and Phase 2 renders only the steps, routes, and record sections for the recorded path (`in-place`, `simple`, `review-first`, or `ask-first`), with research available whenever needed in both Phase 1 and Phase 2.
- Replaces the route-name split heuristic and the simple-work unsplit bypass with one shared phase/path projection used by `start`, `route`, `level`, `record submit`, in-place approval output, and `text-size`, and hides `settle-findings` unless open findings exist on re-entry.
- Records an entire approved sequence of items with its dependencies while starting Phase 2 only for the chosen item(s), requires a separate reason for each rating factor, re-checks the `in-place` mark against the drafted starting item(s) before the ask, and prints the in-place Phase 2 card directly at approval.
- Re-renders and prints the updated Phase 2 card immediately when `govkit level` changes the path, updates required plan sections non-destructively, and lets a Phase 2 planner revise its own item draft with `record submit` and `route --check` validating against the drafted revision.
- Also revises `two-phase-path-driven-planning` to update `owner-approvals` R1 ("An approval is a plain summary") so its two intent-ask scenarios name end-of-Phase-1 ratings with reasons instead of "first-look ratings".
- Leaves out Phase 1 follow-up merging/hygiene (`phase-one-follow-up-hygiene`), starting Phase 1 from a completed change session (`completed-session-starts-planning`), and the broader kit-text audit trims (`cards-trimmed`, `templates-trimmed`).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Planning card | `govkit/cards/planning.md` | Explicit `Phase: 1` (read-context, understand, scope, shape-items, shape-requirements, order, rate, write-intent, approve-intent), `Phase: 1 or 2` (`plan-research`, `conduct-research`, gated off `in-place` in Phase 2), and `Phase: 2` (`settle-findings` `When: findings`; `edit-in-place` `When: in-place`; `develop-meaning` `When: simple or ask-first or review-first`; `compare-with-item` & `write-simple-tasks` `When: simple`; `write-meaning`, `approve-meaning`, `write-tasks` `When: ask-first`; `write-tasks-for-review`, `approve-reviewed-plan` `When: review-first`). |
| Projection engine | `govkit/bin/lib/render.mjs`, `framework.mjs` | Single pure `projectPlanning(doc, state)` taking `{ phase, way, hasOpenFindings, correctionDue, reviewPassed, approved }`; prunes steps, `Decided by` clauses, `Records` producer lists, and unreachable routes; used by `start`, `routeDue`, `level`, in-place approval output, and `text-size`. |
| End-of-Phase-1 rating | `govkit/bin/lib/level.mjs`, `govkit.mjs` | No upfront `## First look` prompt; `govkit level <name> risk <r> openness <o> reach <c> --why "<r>" --why "<o>" --why "<c>"` (or one factor per call) requires one reason per factor; `in-place` mark re-checked against drafted starting item(s) before the ask. |
| Sequence approval | `govkit/bin/lib/action.mjs`, `plan.mjs` | `govkit route planning <name> "intent approved and planning" --start <id>[,<id>]` records all drafted items with dependencies on `records`, and starts Phase 2 (workspace, planner, or direct in-place card) only for `--start` (defaulting to all drafted ready items). |
| Live path re-render | `govkit/bin/lib/level.mjs`, `records.mjs` | When a rating change in Phase 2 switches `way`, non-destructively seeds newly due sections in `plan.md` draft while preserving authored answers, invalidates stale check fingerprints, and prints the re-rendered Phase 2 card immediately. |
| Phase 2 item revisions | `govkit/bin/lib/record-cmd.mjs`, `action.mjs` | Shared `effectiveItems` overlays drafted `item.<id>.md` in both `meaning` and `open` stages; `record submit` and `route --check` validate scenario tables against the drafted revision; next owner ask includes the item revision. |
| Size limits | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt` | Keep the four existing planning keys (`intent`, `simple`, `meaning`, `open`) mapped to Phase 1 and Phase 2 render groups; lower limits with `--lower` once smaller. |

### Simpler alternatives considered

- Patching `splitOf` and `oneProcedure` in place with extra `if` branches: rejected because `start`, `routeDue`, `level`, in-place approval output, and `text-size` would still drift from each other (producing bugs like the stale `approve-intent` withdrawal decider at Meaning and `edit-in-place` leaking into simple work).
- Keeping a single `--why` flag copied across all three ratings: rejected because `proportion` R2 and follow-up `the-first-look-takes-one-reason-for-all-20261207` require each rating factor to carry its own reason.
- Renaming the four planning keys in `govkit/text-limits.txt`: rejected because it counts as four removals and four additions requiring a limit-list approval at merge without measuring any additional variant.

### Risks and assumptions

- Assumes: existing `.start.json` files from changes started before this merge may still contain a `firstLook` field (checked: report #127 confirmed `.start.json` schema; we will keep read-compatibility for `firstLook` when reading legacy starts while writing the new Phase 1 ratings cleanly).
- Assumes: every kit-text file touched by this change will stay at or below its current byte limit in `govkit/text-limits.txt` (checked: report #126 measured current sizes and confirmed removing `first-look` and four-path Purpose/Notes narration frees several KB; final sizes will be verified with `node govkit/bin/text-limits.mjs`).
- Assumes: updating `owner-approvals` R1 in `two-phase-path-driven-planning` keeps all capabilities consistent without overlapping any other wanted item (checked: report #126 and `capabilities/owner-approvals.md` lines 10 and 34).
- Risk: hiding `settle-findings` when no open findings exist could accidentally block `corrected` or `delivery corrected` right after the last finding is settled → mitigate by driving correction-route admission from recovery state (settled findings with a correction due) rather than solely from whether `settle-findings` is currently visible, and cover both states with in-memory tests.
- Risk: changing `fixtures.mjs` and `flow.mjs` (which currently call `firstLook` with one `--why`) affects many test files → mitigate by updating shared test helpers cleanly first and running targeted tests per module rather than rewriting unrelated test assertions.

### The ratings

- Risk: middle: Reshapes core planning gates, path rendering, and approval/route checks across the kit, though reverting undoes it and tests catch regressions
- Openness: middle: Two-phase model and four paths are fixed by the item, with design choices on starting-item selection, per-factor rating reasons, and size-limit key mapping
- Reach: high: Touches the planning card, renderer, parser, action/level/plan/record/hand/models/inputs modules, three templates, ratings rule, and test suite used by every change

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 29428 words now, 28746 words planned (−682 words, −2.3%)
- govkit/cards/planning.md: 5668 words now, 5080 words planned (−588 words, −10.4%)
- govkit/records/plan.md: 2159 words now, 2158 words planned (−1 words, 0.0%)
- govkit/records/governance-ledger.md: 1031 words now, 985 words planned (−46 words, −4.5%)
- govkit/records/plan-ledger.md: 3560 words now, 3559 words planned (−1 words, 0.0%)
- govkit/rules/ratings.md: 2972 words now, 2926 words planned (−46 words, −1.5%)

Removed to pay for it:
- govkit/cards/planning.md: "Work out with the owner what is wanted … the same steps." (245 words)
- govkit/cards/planning.md: "1. act first-look · When the start asks for it … - Mutates: the start record" (424 words)
- govkit/records/plan.md: "(first guess) stays after a rating until it is made firm, which is due before the plan is recorded or put to the owner." (24 words)
- govkit/records/governance-ledger.md: "Written by the command from the items and purposes and the "What comes next" section: the first-look ratings in one line, each item as a block, a new capability explained once, and "If you say yes"." (36 words)
- govkit/records/governance-ledger.md: "## What it serves … "none open"." (34 words)
- govkit/records/plan-ledger.md: "the first-look ratings, each known action that needs a yes, and the way the work goes; it holds no parts and no tasks." (23 words)
- govkit/records/plan-ledger.md: "For work done in place it says so, with the files changed and what the look named at the first look, the kit's check of the files and the project's check showed." (32 words)
- govkit/rules/ratings.md: "The ratings are a first guess when planning starts and firm once the parts the work affects are listed; after that an agent may only raise one, and only the owner lowers one." (33 words)
- govkit/rules/ratings.md: "- **The session that takes the request gives the first look … "Who reviews")." (117 words)
- govkit/rules/ratings.md: "- *Work done in place:* it has no list of parts, and keeps its first look. It stays in place only while all three ratings are low." (27 words)
- govkit/rules/ratings.md: "- **Work done in place** is simple work rated low on all three, marked at the first look because the whole of it is an edit to wording or to the value of a setting, in one or two files on the project's list of files safe to edit in place, that changes no requirement." (55 words)
- govkit/rules/ratings.md: "That ask shows the item and the first-look ratings, and no parts and no tasks." (15 words)
- govkit/rules/ratings.md: "- **Work with no ratings** (a plan from before them, research before the first look) runs on fixed profiles: the strong planner, the strong architect for the plan review, the executor." (31 words)
- govkit/rules/ratings.md: "**The session that writes the plan** is compared with the planner's profile: a planner from its start, and a main session from the first look on when it does the work in place or the host cannot start a session." (40 words)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-ask-about-what-is-wanted-still-adds-20261209 · The ask about what is wanted still adds the "Cheaper planner" block for a main session that does the work in place on the intake profile (open when the Meaning was checked)
- keep-the-offer-of-a-cheaper-model-out-of-20261209 · Keep the offer of a cheaper model out of the main session's ask for work done in place (open when the Meaning was checked)
- a-task-proof-that-passes-by-printing-0-f-20261209 · A task proof that passes by printing 0 from `grep -c` is reported by the mechanical check as failed, since grep exits 1 (open when the Meaning was checked)
- this-project-s-settings-list-the-kit-s-d-20261208 · This project's settings list the kit's documents folder as safe to edit in place, once the kit on main knows the setting (open when the Meaning was checked)
- the-rating-criteria-do-not-see-that-work-20261208 · The rating criteria do not see that work on the instructions agents act on (cards, rules, the kit's own workflow) is harder and riskier than its size suggests, so its first look comes out too low and it starts on too weak a model (open when the Meaning was checked)
- the-planner-sets-a-research-scope-in-pro-20261208 · The planner sets a research scope in proportion to the problem and sends as many workers as full coverage needs; a research report that comes back incomplete is assessed and a new researcher is sent for what is missing (open when the Meaning was checked)
- the-packet-of-a-plan-review-prints-the-r-20261208 · The packet of a plan review prints the research entries the plan names without checking that each is a report on this change (open when the Meaning was checked)
- the-offer-of-a-cheaper-planner-is-put-as-20261208 · The offer of a cheaper planner is put as a second ask beside the kit's "Your choice": it should be part of that one ask, so a single yes approves the recommended choice and the recommended model unless the owner says to keep this model, and the agent then switches its own model itself (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- the-limit-on-what-a-planning-session-rea-20261208 · The limit on what a planning session reads itself holds at any point of the work, not only before the first research hand-over (open when the Meaning was checked)
- the-delivery-review-packet-gives-the-rev-20261208 · The delivery-review packet gives the reviewer the research by the numbers the plan cites, so a wrong citation hands over another change's research with no warning (open when the Meaning was checked)
- open-ended-exploration-needs-its-own-way-20261208 · Open-ended exploration needs its own way of working: the first research question states the need and asks what the host or the code already offers for it, and an option is not rejected as 'cannot be done' until it has been tried or is marked untried (open when the Meaning was checked)
- high-priority-the-owner-s-ranking-superf-20261208 · HIGH PRIORITY (the owner's ranking): superficial and incomplete research is allowed through. Nothing between a research worker's return and the plan checks that the report covers the scope asked or goes deep enough (open when the Meaning was checked)
- govkit-measure-reports-how-many-reposito-20261208 · `govkit measure` reports how many repository files a planning session read before its first research hand-over (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-research-worker-said-it-saw-only-the-f-20261208 · A research worker said it saw only the first part of its packet's question list, so later points were answered by file locations only (open when the Meaning was checked)
- a-research-hand-over-packs-every-questio-20261208 · A research hand-over packs every question of the drafts, including one a drafted report already answers, so the worker is asked it again (open when the Meaning was checked)
- a-plan-written-after-another-change-merg-20261208 · A plan written after another change merged still relied on research from before that merge without a re-check; planning could re-run a report's mechanical scan when the base has moved (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · The ratings rule gives no anchor for "middle" and "high" on each risk question beyond the two floors (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
