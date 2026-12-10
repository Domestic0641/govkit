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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: planning-redesign
action: plan-review
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 1d0462190
summary: Challenge review of planning-redesign: right ratings (middle/middle/high) and sound two-phase projection direction, with six open findings on incomplete Kit text proof rows, governance-ledger simple/beyond gating, Phase 2 review-first item revisions, sequence --start/in-place/wanted-item handoff edges, unlisted Parts affected files, and broken task/proof ordering.
reviewer: independent · gemini-4-carbon
level: challenge
meaning-unchanged: yes

## Read
Commit `1d0462190`: `plans/planning-redesign/plan.md`, `plans/planning-redesign/ledger.md`, item `two-phase-path-driven-planning`, purposes and requirements of `planning`, `proportion`, `model-selection`, `research`, `owner-approvals`, and `kit-text`, and research entries `#122`, `#126`, `#127`, and `#128` on `records`. Also read `govkit/cards/planning.md`, `govkit/records/{plan,governance-ledger,plan-ledger}.md`, `govkit/rules/ratings.md`, `govkit/docs/placement.md`, `govkit/text-limits.txt`, `govkit/standards/{testing,documentation,live-check}.md`, `tests/TESTING.md`, `govkit/{trace,needs}.md`, `govkit/bin/{govkit,render,check-cards,text-limits}.mjs`, `govkit/bin/lib/{framework,render,plan,records,record-cmd,level,action,inputs,hand,models,profiles,complete,target,items,deliver,text-size}.mjs`, and `tests/govkit/{fixtures,flow,framework,text-limits,record,open}.mjs` / `.test.mjs`.

## Do the tasks carry the whole meaning and nothing more?
Every scenario in `two-phase-path-driven-planning` (all 59 rows of `How each scenario is shown`) is traced to tasks with exact requirement names on `Realizes:`, every `Where:` line uses `a worker`, and `Profile: strong-architect` is properly justified on Tasks 2 and 8. However, three defects at the check level prevent the tasks from executing cleanly as written:
- `Parts affected` omits two files that tasks modify (`govkit/bin/render.mjs` in Task 1.3 and `govkit/bin/lib/records.mjs` in Task 3.3; `checkPlanRefs` missed `records.mjs` only because `` `govkit rule ratings` `` on `plan.md:31` was parsed as the path `govkit`): see finding 5.
- `Kit text proof` covers only four sentences of `govkit/cards/planning.md` while Task 2.1 directs several additional removals/rewrites in `approve-intent`, `edit-in-place`, `develop-meaning`, `compare-with-item`, `understand`, `plan-research`, and `Notes`, misses a newline-wrapped `"marked at the first\nlook"` at `govkit/rules/ratings.md:193-194`, and conflicts with Task 2.5's instruction to add live Phase 2 re-render text to `govkit/rules/ratings.md`: see finding 1.
- Task ordering and `Proof:` commands fail across Tasks 1, 2, 4, 5, and 7 (`text-limits.test.mjs` runs in Task 1 before Task 2/Task 6 update `planning.md` and `text-limits.txt`; `text-limits.mjs` in Task 2 exits 0 even on over-limit files; Task 4's backticked `action-intent.test.mjs` / `check-route.test.mjs` proof runs and fails before Task 6; Task 5 runs `record.test.mjs` and `open.test.mjs` before Task 6 updates `fixtures.mjs`/`flow.mjs` for multi-reason `level` and without updating `record.test.mjs:308-343` or `open.test.mjs:218-249`; Task 7 never runs 4 of the 7 test files it edits): see finding 6.

## Are the Tests and Documentation sections sound?
The `Tests` section cites `tests/TESTING.md` (Growing level, 60 s per-file limit, 180 s suite target), chooses in-memory unit tests for pure selectors (`framework.test.mjs`, `render.test.mjs`, `text-limits.test.mjs`, `plan.test.mjs`, `models.test.mjs`), and uses bounded repository tests with `built` and fake-launcher seams for git/worktree transitions (`record.test.mjs`, `open.test.mjs`, `action-intent.test.mjs`, `check-route.test.mjs`) while avoiding new slow cases in already-over-limit files. That follows `govkit/standards/testing.md` once the cross-task fixture/proof ordering and unverified files in Task 7 are fixed (see finding 6) and Task 8's narrow three-phrase `! grep` proof is widened (see note 9). The `Documentation` section names all six live docs (`govkit/design.md` and five `govkit/docs/*.md` files), each with its reader, its kind (`policy/context` or `user documentation`), its point, and Task 8, preserving dated trial records as history in accordance with `govkit/standards/documentation.md` (see also note 10 on `govkit/trace.md` and `govkit/needs.md`).

## Are the stated risks true, and what was left out?
Checked all five stated assumptions and risks against the repository:
- `.start.json` legacy `firstLook` compatibility is true (`action.mjs:471, 541`, `level.mjs:201`, `models.mjs:227`, `complete.mjs:535`).
- Staying within `govkit/text-limits.txt` ceilings is realistic after removing `first-look` and four-path Purpose/Notes narration, provided `stepLines` (`framework.mjs:205-210`) suppresses `Phase:` on rendered cards (see note 7) and `Kit text proof` accounts for every added/removed sentence (see finding 1).
- Revising `owner-approvals` R1 in `two-phase-path-driven-planning` matches `capabilities/owner-approvals.md:10, 34` and overlaps no other wanted item.
- Driving `corrected` / `delivery corrected` admission from `correctionDue` rather than visible `settle-findings` mitigates the settled-findings route risk, and updating `fixtures.mjs` / `flow.mjs` centrally is the right mitigation for test churn—though placing that update in Task 6 *after* Tasks 4 and 5 contradicts the mitigation (see finding 6).

Three material risks were left out:
1. Removing `## What it serves` (`> When: simple`) in `govkit/records/governance-ledger.md` while leaving `> When: beyond` on all six remaining authored sections strips `## What comes next` whenever `holds.simple` applies and forces `Follow-ups read` / `Research relied on` when drafted unrated (see finding 2).
2. Phase 2 item revisions on `review-first` break at `action.mjs:923` (disabling `reviewFirst` when an item draft exists), `action.mjs:1379` (wiping `.govkit/drafts/plan-<name>/` on `plan written`), `planApprovedRun` (`action.mjs:1450-1498`, which commits nothing to `records`), and `checkReviewedPlan` (`action.mjs:223` `itemsMoved`), while Phase 2 `Records` pruning hides `items › item` and `governance-ledger › approval` (see finding 3).
3. `--start` on `"intent approved and planning"` diverges from the shared `"intent approved"` check group (`action.mjs:40, 83, 577`), pre-route `govkit level <name> in-place` rejects a sequence if a queued item holds requirement text (`level.mjs:205-207`), and Phase 1 has no clean transition into Phase 2 when planning an already-wanted queued item (`planning.md:93-99`, `action.mjs:1098`, `hand.mjs:1042`; see finding 4).

## Can the tasks deliver the meaning and serve the purposes?
The two-phase projection design (`projectPlanning` shared across `start`, `route`, `level`, in-place output, and `text-size`) serves the purposes of `planning`, `proportion`, `model-selection`, `research`, and `owner-approvals` and preserves untouched requirements once findings 1–6 are resolved. As currently written, the tasks would fall short of:
- `kit-text` R1 and R3 (`Kit text is placed by its principles`, `A change to kit text proves each sentence's place`): incomplete `Kit text proof` rows for `planning.md` and `ratings.md`, and Task 2.5 adding command-output mechanics to `rules/ratings.md` (see finding 1).
- `planning` R3 (`The owner is told what can be done next`), `proportion` R4 (`Every path leaves the same trace`), and `Planning runs in two code-rendered phases` S2 and S4: `governance-ledger.md` retaining `> When: beyond` after deleting `What it serves` (see finding 2), missing `review-first` and Phase 2 `Records` item-revision mechanics (see finding 3), and `--start` / `markInPlace` / already-wanted item transitions (see finding 4).

## Is the research enough to judge the approach?
Yes. Research reports `#122`, `#126`, `#127`, and `#128` cover every relevant code module, template condition, byte limit, taken-up follow-up, and test file, plus established state-machine progressive-disclosure practice in `#122`. No further research question needs to be handed out before revising the plan: reports `#126` (lines 343, 389) and `#127` (lines 460–469) already documented the `governance-ledger.md` `When: beyond` sections, the `review-first` / `planApprovedRun` / `Govkit-Items` seam, and the `markInPlace` / `intent approved` check-group behavior that the plan's tasks omitted, and a full multiline scan during this review confirmed the only `first\nlook` occurrences missed by `#126`'s single-line regex (`govkit/rules/ratings.md:193-194` and `govkit/cards/planning.md:228`).

## Is there a better way the plan did not list?
Tested the three options in `Simpler alternatives considered` (`plan.md:82-86`): all three were rightly rejected (patching `splitOf`/`oneProcedure` with ad-hoc branches perpetuates decider and path drift; keeping one `--why` violates `proportion` R2; renaming the four `text-limits.txt` keys forces add/remove limit approvals without measuring more variants).

One simpler alternative was not listed (recorded as note 7 under Findings): instead of adding a new `Phase:` step field to the global schema (`STEP_PARTS` in `govkit/bin/lib/framework.mjs:54-58`, used only by `planning.md`), `projectPlanning` could derive Phase 1 vs Phase 2 from the single cut at `approve-intent` while including `plan-research` and `conduct-research` in both Phase 1 and non-`in-place` Phase 2, backed by one invariant check—avoiding 21 `- Phase:` lines in `planning.md` and any schema parser/serializer edit; if explicit `Phase:` is kept per the approved Decision, `stepLines` (`framework.mjs:202-212`) should strip `Phase:` on rendered agent cards just like `opts.noWhen` so rendered card sizes do not grow by 21 lines. What would make the chosen approach fail is leaving `governance-ledger.md` half-gated (`When: beyond` without `What it serves`), losing or desynchronizing Phase 2 item revisions across `review-first` (`plan written` → `plan-review` → `plan approved` → `itemsMoved`), or mismatching `--start` across `"intent approved"` and `level in-place`.

## Is the plan's level right?
Rated independently by `govkit/rules/ratings.md`:
- **Risk: `middle` — agree.** Reverting the branch undoes all code and text changes (low), and tests catch structural regressions, but reshaping planning gates, `in-place` eligibility guards, and approval fingerprinting affects core workflow guards and carries meaningful stakes for Outcome and Owner's time (floor at least `middle`; not `high` because mistakes stay in local versioned history and touch no external live data, money, or irreversible published state).
- **Openness: `middle` — agree.** The wanted item fixes the two-phase model and four paths, while leaving a bounded set of real design choices (`--start` sequence selection, per-factor `--why` interface, size-limit key mapping, Phase 1 `governance-ledger` sections, and Phase 2 `review-first` item-revision mechanics).
- **Reach: `high` — agree.** Touches `govkit/cards/planning.md`, three record templates, `govkit/rules/ratings.md`, fourteen `govkit/bin/` modules, `govkit/text-limits.txt`, six docs, and shared fixtures plus ~15 test files used by every change.
These ratings give the `ask-first` path and a fresh plan review at level `challenge`, matching the plan.

## What could be improved
- parseParts in govkit/bin/lib/plan.mjs treats backticked CLI commands in Parts affected as repository folder paths · why: splitting backticked phrases like "govkit rule ratings" after "used by:" on whitespace adds "govkit" as an affected part so inParts silently matches every file under govkit/ and defeats unlisted-file checks in checkPlanRefs · seen: plans/planning-redesign/plan.md line 31 ("govkit rule ratings") allowed Task 3.3 to modify govkit/bin/lib/records.mjs without listing it in Parts affected · for: planning
- govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale · why: commands used as task proofs or manual checks appear to pass when a card or file exceeds its byte limit in govkit/text-limits.txt · seen: govkit/bin/text-limits.mjs lines 11 and 21-25 print sizes without checking isClean(r) or setting a non-zero exit code · for: kit-text

## Findings
- [corrected] Kit text proof omits sentence rows for most of Task 2.1's edits in govkit/cards/planning.md (removing the pre-intent combined shortcut at lines 181-189 and four-path Notes narration at lines 427-447, and updating stale first-look/manual-restart prose in understand lines 94-99, plan-research lines 100-101, approve-intent lines 157-165, edit-in-place lines 197-202, develop-meaning lines 228-234, compare-with-item lines 250-251, and Notes lines 492 and 529), misses the newline-wrapped "marked at the first\nlook" at govkit/rules/ratings.md:193-194, and conflicts with Parts affected / Task 2.5 telling govkit/rules/ratings.md to document live Phase 2 path re-render (which has no proof row and states what a command prints, contrary to kit-text R1 and R3) · evidence: plans/planning-redesign/plan.md:31, 50-80, 208, 212; govkit/cards/planning.md:94-101, 157-189, 197-202, 228-234, 250-251, 427-447, 492, 529; govkit/rules/ratings.md:193-194 · touches: meaning · why: Added verbatim Kit text proof rows for all planning.md edits and ratings.md:193-194, and removed live re-render from ratings.md scope
- [corrected] Removing `## What it serves` (`> When: simple`) from govkit/records/governance-ledger.md while leaving `> When: beyond` (and lines 9-11) on all six remaining authored sections leaves zero authored sections—dropping `## What comes next` (`action.mjs:61` `comesNextOf`, needed by planning R3 and owner-approvals R1)—whenever simple/in-place holds apply, while forcing simple/in-place work drafted before rating to answer all six beyond sections including `Follow-ups read` and `Research relied on` against proportion R4 and Not included · evidence: plans/planning-redesign/plan.md:62, 138, 210; govkit/records/governance-ledger.md:9-11, 49-93; govkit/bin/lib/records.mjs:113-115; govkit/bin/lib/action.mjs:61, 422-427, 510-513 · touches: meaning · why: Kept What it serves (When: simple) and made What comes next unconditional in governance-ledger.md so simple/in-place retains comesNextOf without forcing beyond sections
- [corrected] Tasks 1, 2, 4, and 5 do not wire Phase 2 item revisions (`Planning runs in two code-rendered phases` scenario 4) across Phase 2 `Records` and `review-first`: pruning `Records` to Phase 2 steps drops `items › item` and `governance-ledger › approval` (`planning.md:368-370`, `record-cmd.mjs:247`) even though `action.mjs:1095` requires `governance-ledger.approval.md`, and on `review-first` an item draft disables `reviewFirst` (`action.mjs:923`), or else `plan written` deletes `dir` (`action.mjs:1379`), `plan-review` stamps `Govkit-Items` from unrevised `records` (`action.mjs:1254`), and `planApprovedRun` (`action.mjs:1450-1498`) neither includes/commits the revised item on `records` nor refreshes `Govkit-Items` to avoid `itemsMoved` (`action.mjs:223`) · evidence: plans/planning-redesign/plan.md:191, 208, 244-253; govkit/bin/lib/action.mjs:223, 921-939, 1095, 1254, 1379, 1450-1498; govkit/bin/lib/record-cmd.mjs:247, 515-524 · touches: tasks · why: Wired Phase 2 item revisions across Phase 2 Records (retaining items/governance-ledger) and review-first (preserving draft, committing in planApprovedRun, refreshing Govkit-Items)
- [corrected] Sequence `--start` and Phase 1-to-Phase 2 transitions have three unhandled edges in Tasks 2, 3, and 4: (1) `"intent approved"` and `"intent approved and planning"` share one check group (`action.mjs:40, 83, 577`), so `--start` must be accepted on both routes (including `heldInPlace` at `action.mjs:1377`) and `intentParts`/`wayLine` (`plan.mjs:952-953, 984`) must key off `--start` rather than `i === 0`; (2) `govkit level <name> in-place` runs at `rate-starting` before `route --start`, where `draftedWithRequirements(dir)` (`level.mjs:179-180, 205-207`) falsely rejects `in-place` when a queued item in the sequence has requirement text; and (3) planning an already-wanted queued item starts in Phase 1 with no ratings, where `understand` (`planning.md:94-99`) invokes `hand --unit planning --items` before `rate-starting` (`no-first-look` at `hand.mjs:1042`) and sends no-launcher hosts to `develop-meaning` (absent in Phase 1, while `intent approved and planning` fails `nothing-drafted` at `action.mjs:1098`) · evidence: plans/planning-redesign/plan.md:220-225, 237; govkit/bin/lib/action.mjs:40, 83, 577, 1098, 1377; govkit/bin/lib/level.mjs:179-180, 205-207; govkit/bin/lib/plan.mjs:952-953, 984; govkit/cards/planning.md:94-99; govkit/bin/lib/hand.mjs:1042 · touches: tasks · why: Wired --start on both intent routes and intentParts/wayLine, added --items scoping on level in-place, and handled already-wanted item rating and Phase 2 entry on no-launcher hosts
- [corrected] `Parts affected` omits `govkit/bin/lib/records.mjs` (modified in Task 3.3 and listed in `What changes where`) and `govkit/bin/render.mjs` (modified in Task 1.3), listing them only after `used by:` on other bullets · evidence: plans/planning-redesign/plan.md:16-34, 47, 192, 223 · touches: meaning · why: Added explicit Parts affected bullets for govkit/bin/lib/records.mjs and govkit/bin/render.mjs
- [corrected] Task ordering and `Proof:` lines in Tasks 1, 2, 4, 5, and 7 fail during execution or skip edited test files: Task 1 runs `tests/govkit/text-limits.test.mjs` (`isClean` exact-byte check) after changing `cardSizes` in `text-size.mjs` before Task 2 edits `planning.md` and Task 6 lowers `text-limits.txt`; Task 2 relies on `node govkit/bin/text-limits.mjs` to catch over-limit sizes, though `text-limits.mjs:21-25` always exits 0; Task 4 puts backticked `node --test tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs` on `Proof:` (`deliver.mjs:66` and `worker.md` run every backticked command) before Task 6 updates `fixtures.mjs` and those tests; Task 5 runs `record.test.mjs` and `open.test.mjs` before Task 6 updates `fixtures.mjs`/`flow.mjs` (single-`--why` `firstLook` fails after Task 3.4) and without updating `record.test.mjs:308-343` (`What it serves`) or `open.test.mjs:218-249` (pre-intent combined ask); and Task 7 edits seven test files while its `Proof:` runs only three, leaving four edited files unverified under `worker.md` · evidence: plans/planning-redesign/plan.md:193-201, 213, 241, 248-253, 259-279; tests/govkit/text-limits.test.mjs:12-15; govkit/bin/text-limits.mjs:21-25; tests/govkit/record.test.mjs:308-343; tests/govkit/open.test.mjs:218-249 · touches: tasks · why: Reordered tasks and proofs so every task proof exits non-zero on failure, passes immediately after its task, and verifies every test file edited in that task
- [note] Unlisted simpler alternative for `Phase:` schema tagging: `projectPlanning` could derive Phase 1 vs Phase 2 from the cut at `approve-intent` plus sharing `plan-research`/`conduct-research` in Phase 1 and non-`in-place` Phase 2 without adding `Phase:` to `framework.mjs`; if explicit `Phase:` is kept in `STEP_PARTS`, `stepLines` (`govkit/bin/lib/framework.mjs:205-210`) should omit `Phase:` on rendered agent cards like `opts.noWhen` so 21 `- Phase:` lines do not bloat rendered card byte counts · evidence: govkit/bin/lib/framework.mjs:54-58, 202-212; plans/planning-redesign/plan.md:82-86, 190
- [note] `openInPlace` in `govkit/bin/lib/action.mjs:1797-1799` (used when opening a held in-place change) also prints static `inPlaceSteps(t, place.wt)`; Task 4.4 should render the in-place Phase 2 card there as well as on `intent approved and planning` · evidence: govkit/bin/lib/action.mjs:194-196, 1393, 1799; plans/planning-redesign/plan.md:238
- [note] Task 8's `Proof:` (`! grep -rn "first-look ratings\|at the first look\|gives the first look" ...`) checks only three exact phrases and omits `govkit/docs/ratings-policy.md`, missing 8 of 9 `first look` hits in `govkit/docs/hand-over.md` and 16 of 18 in `govkit/docs/action-command.md`; matching `first[- ]look|no-first-look` across the non-historical docs makes the negative check catch remaining stale wording · evidence: plans/planning-redesign/plan.md:291; govkit/docs/hand-over.md:493-814; govkit/docs/action-command.md:22-532
- [note] Hand-kept checking tables `govkit/trace.md:61, 99, 100, 120` and `govkit/needs.md:67-90` also describe `first-look` steps and lack `Planning runs in two code-rendered phases` if the planner wishes to keep them current alongside Task 8 · evidence: govkit/trace.md:61, 99-100, 120; govkit/needs.md:67-90

---

entry: 3
kind: approval
record: plan-ledger
plan: planning-redesign
action: planning
route: plan written
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: approve but please use sol low for execution. medium is too much usage. also carbon and astra are WAY too much usage.
base: 237fb861a
summary: Revised Meaning to settle plan-review findings 2.1, 2.2, and 2.5
approved: revised meaning
re-check: in context: 2.1, 2.2, 2.5
checked: 2026-12-10T17:01:15.837Z
recorded: 2026-12-10T17:04:48.472Z

## Approved
The Meaning part of plans/planning-redesign/plan.md as checked (fingerprint 0f6a3e91772c).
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

- Patching `splitOf` and `oneProcedure` in place with extra `if` branches (or deriving Phase 1/2 from a cut at `approve-intent` without `Phase:` tags): rejected because explicit `Phase:` tags validated by `framework.mjs` (and omitted from rendered agent cards like `When:`) make each step's phase self-documenting and prevent silent drift across `start`, `routeDue`, `level`, in-place approval output, and `text-size`.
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

- All kit text: 29428 words now, 28251 words planned (−1177 words, −4.0%)
- govkit/cards/planning.md: 5668 words now, 4551 words planned (−1117 words, −19.7%)
- govkit/records/plan.md: 2159 words now, 2158 words planned (−1 words, 0.0%)
- govkit/records/governance-ledger.md: 1031 words now, 1017 words planned (−14 words, −1.4%)
- govkit/records/plan-ledger.md: 3560 words now, 3559 words planned (−1 words, 0.0%)
- govkit/rules/ratings.md: 2972 words now, 2928 words planned (−44 words, −1.5%)

Removed to pay for it:
- govkit/cards/planning.md: "Work out with the owner what is wanted … the same steps." (245 words)
- govkit/cards/planning.md: "1. act first-look · When the start asks for it … - Mutates: the start record" (424 words)
- govkit/cards/planning.md: "A main session told to work on a wanted item … go on at develop-meaning." (64 words)
- govkit/cards/planning.md: "Write the questions that the intent and the meaning depend on, after the owner has said what is wanted." (19 words)
- govkit/cards/planning.md: "For simple work and for work done in place the text holds the item whole, the first-look ratings and each known action that needs a yes; it holds no plan and no tasks, and none is written for it before this ask." (42 words)
- govkit/cards/planning.md: "Where the host can start a planner, no plan is drafted before this ask. … its plan after its review." (110 words)
- govkit/cards/planning.md: "Only for work marked as done in place, after the owner's yes … give the owner that report." (100 words)
- govkit/cards/planning.md: "Each call says again which profile the work calls for; act on it as at the first look." (18 words)
- govkit/cards/planning.md: "When they no longer give the way this card was printed for, start planning again (govkit start planning <plan name>): the card then prints the steps of their way." (29 words)
- govkit/cards/planning.md: "Ratings that no longer fit mean the owner's yes does not cover the plan: tell the owner, and start planning again, as the step before says; nothing is built before the yes that way calls for." (36 words)
- govkit/cards/planning.md: "Nothing is committed on the change's branch until the plan is recorded: … govkit next names the step." (293 words)
- govkit/cards/planning.md: "The session's profile: govkit level names the profile the work calls for (govkit rule ratings, "Who runs on what") after the first look and whenever a rating is set, and says where this session stands against it." (37 words)
- govkit/cards/planning.md: "It is the new session's whole account of the conversation; the first look and the drafts stay in place for it." (21 words)
- govkit/records/plan.md: "(first guess) stays after a rating until it is made firm, which is due before the plan is recorded or put to the owner." (24 words)
- govkit/records/governance-ledger.md: "Written by the command from the items and purposes and the "What comes next" section: the first-look ratings in one line, each item as a block, a new capability explained once, and "If you say yes"." (36 words)
- govkit/records/governance-ledger.md: "## What comes next … > When: beyond" (6 words)
- govkit/records/plan-ledger.md: "the first-look ratings, each known action that needs a yes, and the way the work goes; it holds no parts and no tasks." (23 words)
- govkit/records/plan-ledger.md: "For work done in place it says so, with the files changed and what the look named at the first look, the kit's check of the files and the project's check showed." (32 words)
- govkit/rules/ratings.md: "The ratings are a first guess when planning starts and firm once the parts the work affects are listed; after that an agent may only raise one, and only the owner lowers one." (33 words)
- govkit/rules/ratings.md: "- **The session that takes the request gives the first look … "Who reviews")." (117 words)
- govkit/rules/ratings.md: "- *Work done in place:* it has no list of parts, and keeps its first look. It stays in place only while all three ratings are low." (27 words)
- govkit/rules/ratings.md: "- **Work done in place** is simple work rated low on all three, marked at the first look because the whole of it is an edit to wording or to the value of a setting, in one or two files on the project's list of files safe to edit in place, that changes no requirement." (55 words)
- govkit/rules/ratings.md: "That ask shows the item and the first-look ratings, and no parts and no tasks." (15 words)
- govkit/rules/ratings.md: "Work done in place is a whole piece of work with no plan written by hand and no task, marked at the first look and checked by the kit against the project's list." (33 words)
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
- Finding 2.1: added verbatim `Kit text proof` rows for all edited sentences in `govkit/cards/planning.md` and `govkit/rules/ratings.md:193-194`, and removed live Phase 2 re-render wording from `govkit/rules/ratings.md` scope.
- Finding 2.2: kept `## What it serves` (`When: simple`) in `govkit/records/governance-ledger.md` and made `## What comes next` unconditional so simple/in-place approvals keep `comesNextOf` without forcing beyond-only sections.
- Finding 2.5: added explicit `Parts affected` bullets for `govkit/bin/lib/records.mjs` and `govkit/bin/render.mjs`.

## Follow-ups read
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-ask-about-what-is-wanted-still-adds-20261209 · The ask about what is wanted still adds the "Cheaper planner" block for a main session that does the work in place on the intake profile (open when the Meaning was checked)
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run (open when the Meaning was checked)
- keep-the-offer-of-a-cheaper-model-out-of-20261209 · Keep the offer of a cheaper model out of the main session's ask for work done in place (open when the Meaning was checked)
- have-plan-written-check-refuse-to-call-t-20261209 · Have `plan written --check` refuse to call the item's yes enough for a plan whose parts name a file the item does not (open when the Meaning was checked)
- a-task-proof-that-passes-by-printing-0-f-20261209 · A task proof that passes by printing 0 from `grep -c` is reported by the mechanical check as failed, since grep exits 1 (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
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
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · The ratings rule gives no anchor for "middle" and "high" on each risk question beyond the two floors (open when the Meaning was checked)
- the-planning-card-does-not-say-which-id-20261207 · The planning card does not say which id the launcher's tool takes when an agent changes its own session's model: the Paseo agent id, not the session id the kit prints (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- the-capability-table-in-govkit-design-md-20261207 · The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- govkit-models-and-the-session-reading-de-20261207 · `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them (open when the Meaning was checked)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers, and a packet can carry the question without its report (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: planning-redesign
action: plan-review
route: passed
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 3c34eeb16
summary: In-context re-check passed: all six prior findings (2.1-2.6) and actionable notes are resolved
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Read
Commit 3c34eeb16: plans/planning-redesign/plan.md; items two-phase-path-driven-planning; purposes planning, proportion, model-selection, research, owner-approvals; kit-text requirements; prior review findings 2.1-2.6 and notes 2.7-2.10.

## Do the tasks carry the whole meaning and nothing more?
Yes. Every file touched by Tasks 1-10 is now listed in Parts affected (2.5 resolved: `govkit/bin/lib/records.mjs` and `govkit/bin/render.mjs` added). Kit text proof has verbatim remove/add rows for every edited passage in `planning.md`, `plan.md`, `governance-ledger.md`, `plan-ledger.md`, and `ratings.md` (2.1 resolved). Tasks 1-10 are ordered so each task's Proof passes immediately after that task completes, exits non-zero on failure, stays under 2 minutes, and exercises every test file edited in that task (2.6 resolved). Phase 2 item revisions (2.3) and `--start` / `--items` / already-wanted edges (2.4) are wired end to end.

## Are the Tests and Documentation sections sound?
Yes. Tests follow `govkit/standards/testing.md` (Growing level, in-memory unit tests for decisions in Tasks 1, 3, and 4; bounded repo integration proofs in Task 6; isolated setup alignment in Tasks 7-9 without adding slow cases to over-limit files). Documentation names each file, reader, kind, and point in Task 10, with a strengthened negative grep proof (note 2.9).

## Are the stated risks true, and what was left out?
Yes. Legacy `.start.json` compatibility, kit-text byte limits, `settle-findings` vs `correctionDue` separation, and shared fixture churn are accurately stated with concrete mitigations. No new unmitigated risk was introduced by the revision.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Keeping `## What it serves` (`When: simple`) while making `## What comes next` unconditional in `governance-ledger.md` (2.2 resolved) preserves `comesNextOf` on every path without forcing beyond-only sections on simple/in-place work. Every requirement of `planning`, `proportion`, `model-selection`, `research`, `owner-approvals`, and `kit-text` is satisfied.

## Is the research enough to judge the approach?
Yes. Reports #122, #126, #127, and #128 plus the prior fresh challenge review (entry 2) cover every repository surface, follow-up, and edge case.

## Is there a better way the plan did not list?
No. The cut-based alternative to `Phase:` tags (note 2.7) is now weighed in Simpler alternatives considered, and `stepLines` omits `Phase:` from rendered agent cards so it adds zero byte overhead.

## Is the plan's level right?
Yes. Risk middle (core planning gates and route checks, reversible with full test coverage), Openness middle (two-phase model fixed with settled design choices), Reach high (touches planning card, renderer, parser, core commands, templates, ratings rule, and test suite).

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: f36d31b84
summary: Added step phase metadata and the shared planning projection.
task: 1
outcome: done
worker: tasks-20261210170554 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/framework.mjs` parses and validates `Phase:`, preserves it on serialization, and omits it from cards. `govkit/bin/lib/plan.mjs` recognizes `findings` as a condition.
- `govkit/bin/lib/render.mjs` projects the planning action by phase, path, findings, and approval and review progress. It prunes route deciders and record producers, retains item revision records for planners, and keeps due correction routes after settlement. `renderCard` accepts the projection state as its `planning` option.
- `govkit/bin/render.mjs` accepts `--phase` and `--way` for diagnostic rendering. The production card tags and command integration remain with the tasks that own those files.
- `tests/govkit/framework.test.mjs` and `tests/govkit/render.test.mjs` cover the schema and projection, including direct in-place rendering. The projection tests use a tagged copy of the loaded card in memory.

## Proof observed
`node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exited 0: 31 tests, no failures — passed

## Differs from the task
No. The allowed conditions list lives in `govkit/bin/lib/plan.mjs`; the framework already checks against it. Existing stage callers retain their behavior until the separate wiring tasks switch them to the projection.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: f36d31b84
summary: Rewrote planning kit text for two phases; schema passed and the assigned size proof could not complete.
task: 2
outcome: partly done
worker: tasks-20261210171015 · openai-codex/gpt-6.2-sol

## Done
- `govkit/cards/planning.md`: tagged steps by phase and path, moved rating to the end of Phase 1, enabled research in both phases, removed the combined pre-intent shortcut, and updated in-place execution, path changes and hand-off guidance.
- `govkit/records/plan.md`, `govkit/records/governance-ledger.md`, and `govkit/records/plan-ledger.md`: aligned the templates with Phase 1 ratings and reasons; made “What comes next” unconditional.
- `govkit/rules/ratings.md`: replaced first-look policy with end-of-Phase-1 ratings, keeping firming and profile rules aligned. No limits changed; lowering belongs to the text-size mapping task.

## Proof observed
- `node govkit/bin/check-cards.mjs`: exits 0, no problems — passed
- The assigned size command calls `compare()` with no arguments and exits 1 (`TypeError: sizes is not iterable`); the rendered-card size comparison did not run — not verified

## Differs from the task
No change to the planned edits. The assigned size proof needs its inputs supplied by the planner's correction.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The assigned size proof calls `compare()` without the measured sizes or limits; the planner can correct it to use `compare(measure('govkit'), readList('govkit'))` · evidence: `plans/planning-redesign/plan.md` (planning text task proof), `govkit/bin/lib/text-size.mjs:39,63–69` · touches: tasks · why: Supplied measure('govkit') and readList('govkit') to compare() in Task 2 Proof

---

entry: 7
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 86f593ab3
summary: The planning text rewrite is in the base commit, and its corrected proof passed.
task: 2
outcome: done
worker: tasks-20261210171347 · openai-codex/gpt-6.2-sol

## Done
- Confirmed the base commit already contains the two-phase planning card, Phase 1 ratings and reasons in the plan and ledger templates, the unconditional What comes next section, and the revised ratings rule. No source edits were needed for this retry.

## Proof observed
- Ran the corrected proof: `check-cards.mjs` reported no problems, and `compare(measure("govkit"), readList("govkit"))` printed `no-over`. The compound command exited 0 — passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 86f593ab3
summary: Measured projected planning cards under the existing limit keys.
task: 3
outcome: done
worker: tasks-20261210171445 · openai-codex/gpt-6.2-sol

## Done
`govkit/bin/lib/text-size.mjs` measures Phase 1 (intent), simple and in-place Phase 2 (simple), ask-first (meaning), and review-first (open). Each key uses the largest applicable rendered variant. `govkit/text-limits.txt` lowered nine limits without adding, raising or removing keys. `tests/govkit/text-limits.test.mjs` independently measures the variant groups.

## Proof observed
`node --test tests/govkit/text-limits.test.mjs`: exit 0, 12/12 passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 86f593ab3
summary: Added selected-item eligibility, per-factor rating reasons, and Phase 2 path-switch rendering.
task: 4
outcome: partly done
worker: tasks-20261210171445 · openai-codex/gpt-6.2-sol

## Done
`govkit/bin/govkit.mjs` parses and forwards `--start`, `--items`, and repeated `--why`. `govkit/bin/lib/plan.mjs` adds selected-item eligibility and due-heading helpers and formats selected items and per-factor Phase 1 reasons in the ask. `govkit/bin/lib/level.mjs` records Phase 1 ratings, checks selected drafted or wanted items, and re-renders the Phase 2 card and invalidates stale checks on a path switch. `govkit/bin/lib/records.mjs` inserts newly due draft sections without replacing authored text. `govkit/bin/lib/models.mjs` uses completed Phase 1 ratings with a fallback for legacy start records. The focused cases in `tests/govkit/plan.test.mjs` and `tests/govkit/models.test.mjs` passed.

## Proof observed
`node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs`: exit 1, 196/198 passed; two existing tests stopped in their shared fixture because it sends one reason for three factors. Full output: `/tmp/govkit-tasks-34-proof.log`. Task proof not verified

## Differs from the task
End-to-end wiring of the pre-ask helper and selection belongs in the approval route changes; those files were not assigned in this unit. Use `phaseOneRatingsOf(started)` for reads, `phaseOneRatings` and `start` in the ask spec, and `inPlaceEligible(ratings, startingItems(spec))` to re-check the mark before showing the ask.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] The shared test fixture still sends one reason for three factors, so the plan and model proofs are not green; update the fixture with separate reasons when migrating the approval routes · evidence: tests/govkit/fixtures.mjs:251; /tmp/govkit-tasks-34-proof.log · touches: delivery · why: Covered by Task 5 (5.3 wires action.mjs to the new ratings/eligibility helpers and 5.6 updates fixtures.mjs with per-factor reasons)
- [accepted] The intent route still reads `started.firstLook` directly and does not yet consume the selected-item eligibility helper; the approval-route worker must wire up the new fields before the Phase 1 ask is reachable with new ratings · evidence: govkit/bin/lib/action.mjs:950,1144 · touches: delivery · why: Covered by Task 5 (5.3 wires action.mjs to the new ratings/eligibility helpers and 5.6 updates fixtures.mjs with per-factor reasons)

---

entry: 10
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 9c91261c0
summary: Partial intake, item overlay, hand-off and fixture updates; phase routing and sequence approval remain unfinished.
task: 5
outcome: partly done
worker: tasks-20261210172142 · openai-codex/gpt-6.1-terra

## Done
- Removed the upfront first-look prompt in `govkit/bin/lib/inputs.mjs` and `govkit/bin/lib/action.mjs`.
- Added `effectiveItems` for plan submission, including open-stage item drafts, and invalidate plan receipts on item submission in `govkit/bin/lib/record-cmd.mjs`.
- Added a partial compatibility bridge for Phase 1 ratings in route handling in `govkit/bin/lib/action.mjs`.
- Updated the planner brief and selected hand-off items in `govkit/bin/lib/hand.mjs`, and in-place completion wording in `govkit/bin/lib/complete.mjs`.
- Updated shared fixture rating reasons and moved ratings after drafting in `tests/govkit/fixtures.mjs`.

## Proof observed
`node --test tests/govkit/built.test.mjs`: 4 passed, 0 failed; passed.

## Differs from the task
The task is incomplete. Projection integration, sequence approval and fingerprints, in-place card rendering and rechecking, already-wanted start, route-side effective items and revised item commits, hand-off rating reads, and `tests/govkit/flow.mjs` changes remain. The passing proof does not cover those missing behaviors. The partial compatibility bridge and item overlay still require integration review.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] The phase action flow and sequence approval remain unimplemented, and revised item handling is only partly wired; complete the remaining task work before delivery · evidence: govkit/bin/lib/action.mjs, govkit/bin/lib/record-cmd.mjs, govkit/bin/lib/hand.mjs, tests/govkit/flow.mjs · touches: delivery · why: Re-handing Task 5 on top of commit eb0c743e9 so the worker completes the remaining action.mjs, hand.mjs, and flow.mjs wiring

---

entry: 11
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 3115febe3
summary: Partial Phase 1 ratings hand-off and in-place completion updates; approval flow remains unfinished.
task: 5
outcome: partly done
worker: tasks-20261210172414 · openai-codex/gpt-6.1-terra

## Done
Updated `govkit/bin/lib/hand.mjs` to read Phase 1 ratings with legacy fallback and require each factor's reason before handing planning on. Updated `govkit/bin/lib/complete.mjs` to read those ratings and refer to the recorded look. Existing `effectiveItems` and plan receipt invalidation were observed in `govkit/bin/lib/record-cmd.mjs`.

## Proof observed
`node --test tests/govkit/built.test.mjs`: exit 0, 4 tests passed; this proof does not establish the unfinished approval flow. passed

## Differs from the task
The action flow, sequence approval and item-revision integration, shared flow helpers, and remaining hand-off scoping were not completed. The proof alone does not exercise those changes. Further implementation and the planned integration proofs are needed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] The Phase 1/Phase 2 approval flow and item revision integration remain incomplete; a worker must finish the task before delivery can be checked · evidence: `govkit/bin/lib/action.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs` · touches: delivery · why: Owner chose sol low for Task 5's remaining action.mjs and flow.mjs wiring, returning to terra medium for Tasks 6-10

---

entry: 12
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 6160d614c
summary: Connected Phase 1 sequence approval, Phase 2 planning, and revised-item validation.
task: 5
outcome: done
worker: tasks-20261210172948 · openai-codex/gpt-6.2-sol

## Done
- `govkit/bin/lib/action.mjs`: projected planning cards, cache and route availability; scoped `--start` to selected items while recording the whole sequence; fingerprinted the selection, ratings and in-place mark; rendered Phase 2 directly for in-place work and for an already-wanted item drafted on a host without a launcher.
- `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`: shared effective item validation, kept revisions out of the simple item approval, and retained review-first revisions through review for the combined approval on records. Refreshed the item versions at that approval.
- `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/hand.mjs`: kept intake separate from planner standing, scoped hand-off to the starting items, and included retained revisions in the plan review inputs. Verified the inherited removal of the upfront prompt and the recorded-look wording in `govkit/bin/lib/complete.mjs`.
- `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`: used separate reasons when rating the starting items after drafting and passed the starting selection on sequence approval.

## Proof observed
`node --test tests/govkit/built.test.mjs` exited 0, with four tests passing. This proof covers the shared fixtures and flows; the focused sequence and item revision integration cases belong to the next test task. passed

## Differs from the task
No. This hand completed the remaining work on top of the earlier partial edits.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 6160d614c
summary: Added one in-place re-check integration proof; the rest of the task remains unfinished.
task: 6
outcome: partly done
worker: tasks-20261210173833 · openai-codex/gpt-6.1-terra

## Done
Added an integration case in tests/govkit/action-intent.test.mjs checking that both the pre-ask check and approval refuse an in-place item that gains a requirement after marking.

## Proof observed
Ran `node --test --test-concurrency=2 tests/govkit/record.test.mjs tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs`: exit 1, 97 passed and 41 failed, 138 total; the added case passed. Output: /tmp/planning-redesign-task6-proof.log. The complete planned proof is not verified.

## Differs from the task
Only the pre-ask in-place re-check case was added. The other requested tests and updates remain to be written; existing cases also fail against the changing implementation, including obsolete Phase 1 and rating assertions. The shared implementation and fixtures were already being changed in the worktree and were not edited by this worker.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The remaining integration proofs and updates are unfinished, and the specified four-file proof fails; they need completion and diagnosis by the planner or a worker. · evidence: tests/govkit/action-intent.test.mjs and /tmp/planning-redesign-task6-proof.log · touches: tasks (the reviewer said delivery) · why: Split the four-file integration test task into four single-file tasks (Tasks 6-9) so each terra medium worker has a focused single-file scope

---

entry: 14
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: bc3fe7578
summary: Updated record integration tests for phase ratings and revised item validation.
task: 6
outcome: done
worker: tasks-20261210174135 · openai-codex/gpt-6.1-terra

## Done
Updated `tests/govkit/record.test.mjs` approval setup assertions and added scenario disagreement checks for plan submission in meaning and open stages. A temporary repository is needed to exercise the committed item and draft overlay across the change lifecycle.

## Proof observed
`node --test tests/govkit/record.test.mjs`: 23 tests passed, 0 failed, 10.34 s. The first run found one fixture missing the newly common next-step answer; corrected it and ran the proof after that change. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: bc3fe7578
summary: Partially updated the open integration proof; further coverage and repairs remain.
task: 7
outcome: partly done
worker: tasks-20261210174311 · openai-codex/gpt-6.1-terra

## Done
Replaced the obsolete pre-intent combined ask case in tests/govkit/open.test.mjs with a Phase 2 revision case checking record submit, plan written --check, and the revision in the ask.

## Proof observed
node --test tests/govkit/open.test.mjs: exit 1; 25 passed, 8 failed, 29.8 seconds. Full output: /tmp/open-proof-20261210c.log. not verified

## Differs from the task
The review-first plan approved path, clean revision commit, itemsMoved check, and remaining obsolete setup were not completed. The test currently checks the revised scenario only on the accepting path; it does not yet prove rejection of the old scenario. No commits were made.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [accepted] The integration proof remains incomplete and the named test file fails in eight existing cases after planning projection and rating changes; the planner must arrange correction and complete review-first revision coverage · evidence: tests/govkit/open.test.mjs and /tmp/open-proof-20261210c.log · touches: delivery · why: Re-handing Task 7 on top of a51357db6 so the worker fixes the remaining 8 obsolete assertions in open.test.mjs and adds the review-first revision check

---

entry: 16
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 754228640
summary: Partially updated revision integration coverage; proof failed on existing integration expectations
task: 7
outcome: partly done
worker: tasks-20261210194605 · openai-codex/gpt-6.1-terra

## Done
Removed the obsolete pre-intent combined-ask test and strengthened the meaning-stage item revision test in tests/govkit/open.test.mjs: both record submission and route checking reject the original scenario and accept the revision, and the ask includes the revised item before the plan.

## Proof observed
`node --test tests/govkit/open.test.mjs`: 24 passed, 8 failed, 26.5 seconds; the revision test passed. The failures include outdated phase-output assertions, missing ratings in older fixtures, and a plan-moved assertion. not verified

## Differs from the task
The open-stage and review-first revision/commit cases were not added; the proof did not pass. The obsolete first-look setups and other existing failures remain for the planner to settle. Full output: /tmp/planning-redesign-open-test.log.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The targeted integration proof has eight failing existing cases and the open-stage and review-first revision paths remain unproved; the planner must coordinate correction of the stale fixtures and any underlying behaviour before delivery · evidence: tests/govkit/open.test.mjs and /tmp/planning-redesign-open-test.log · touches: tasks (the reviewer said delivery) · why: Added step 7.1 for action.mjs correctionDue/re-entry hint fixes so Task 7 can fix both the action.mjs bug and the remaining open.test.mjs assertions

---

entry: 17
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: d0cab3661
summary: Updated planning re-entry and integration proofs for revised items.
task: 7
outcome: done
worker: tasks-20261210194845 · openai-codex/gpt-6.1-terra

## Done
Updated `govkit/bin/lib/action.mjs` to retain correction routes and the approval-check hint on open planning re-entry. Updated `tests/govkit/open.test.mjs` for phase-one ratings and rendered steps; proved revision validation, owner asks and record commits on both ask-first and review-first paths, including the reviewed-item guard.

## Proof observed
`node --test tests/govkit/open.test.mjs`: 33 passed, 0 failed, 34.2 seconds; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: d0cab3661
summary: Partially updated integration assertions; the named proof fails.
task: 8
outcome: partly done
worker: tasks-20261210195323 · openai-codex/gpt-6.1-terra

## Done
Updated Phase 1 step assertions and added direct in-place card assertions in tests/govkit/action-intent.test.mjs. Existing test checks refusal after a drafted item gains a requirement.

## Proof observed
node --test tests/govkit/action-intent.test.mjs: exit 1, 42 passed and 17 failed in 42 seconds; full output /tmp/planning-redesign-task8-proof.log. not verified

## Differs from the task
The remaining old first-look and per-factor-reason assertions, queued-item scoping, already-wanted item and live path-switch coverage remain to be updated. The proof also shows the held in-place open output lacks the expected closing-route command; the implementation is outside this task. No commit was made.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The held in-place open output does not print the expected closing-route command, blocking its integration proof; inspect the in-place open implementation and its card rendering · evidence: /tmp/planning-redesign-task8-proof.log, test 58; govkit/bin/lib/action.mjs · touches: tasks (the reviewer said delivery) · why: Added steps 8.1 and 8.2 for action.mjs (planner-weaker, openInPlace card) and level.mjs (markInPlace scoping) so Task 8 fixes all three integration bugs and action-intent.test.mjs

---

entry: 19
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 019c55e49
summary: Restored planner standing checks and in-place handling; updated phase integration proofs.
task: 8
outcome: done
worker: tasks-20261210195615 · openai-codex/gpt-6.1-terra

## Done
Restored the weaker-planner refusal when the intake session must carry on, allowed an in-place mark before items are drafted, and supplied the concrete closing command alongside the rendered in-place card. Updated phase-one ratings, profile and card assertions and added scoped in-place and live path-switch proofs in the assigned files.

## Proof observed
`node --test tests/govkit/action-intent.test.mjs`: 59 passed, 0 failed, 42.3 seconds; passed

## Differs from the task
The in-place card was already rendered at approval and at open; the latter needed its concrete closing command alongside it. No other deviation.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 019c55e49
summary: Updated Phase 1 ratings and sequence approval integration proofs; one existing profile test fails.
task: 9
outcome: partly done
worker: tasks-20261210200240 · openai-codex/gpt-6.1-terra

## Done
Updated tests/govkit/check-route.test.mjs for per-factor Phase 1 ratings, phase-specific steps, and approval of a three-item dependent sequence through both intent routes with single and multiple starting items. Verified all sequence items and the dependency are recorded, and only selected items enter Phase 2 on the planning route.

## Proof observed
node --test tests/govkit/check-route.test.mjs: 27 passed, 1 failed in 41.97 seconds. The cheaper-planner offer assertion fails because the expected offer is absent. not verified

## Differs from the task
The proof did not exit 0. The existing planner-profile assertion was retained rather than weakened; its failure concerns code outside this test-only unit. The approval-only route records the sequence without starting Phase 2.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The stronger-session planner-profile check does not show the expected cheaper-planner offer in the integration test; the task's proof cannot pass until its cause is settled. · evidence: tests/govkit/check-route.test.mjs, the stronger-session profile test; node --test tests/govkit/check-route.test.mjs (27 passed, 1 failed) · touches: tasks (the reviewer said delivery) · why: Added step 9.1 for action.mjs cheaper-planner offer so Task 9 fixes the remaining stronger-session profile test

---

entry: 21
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: b7951b856
summary: Restored the cheaper-planner offer and verified integration proofs
task: 9
outcome: done
worker: tasks-20261210200706 · openai-codex/gpt-6.1-terra

## Done
Restored the stronger-session cheaper-planner offer in `govkit/bin/lib/action.mjs` for Phase 1 approval when this session carries on as planner. Existing integration cases cover separate rating reasons and sequence approval on both intent routes.

## Proof observed
`node --test tests/govkit/check-route.test.mjs`: exit 0, 28 passed, 0 failed, approximately 30 seconds. passed

## Differs from the task
No test changes were necessary: the existing 28 cases already cover the specified integration proofs.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 22
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: b7951b856
summary: Aligned the four integration test setups with ratings at the end of Phase 1.
task: 10
outcome: done
worker: tasks-20261210200832 · openai-codex/gpt-6.1-terra

## Done
Updated provider, hold, usage and hand-rereview test setups to use rateStartingItems, rate drafted items after drafting, and rate the already-wanted item before opening its plan.

## Proof observed
`node --test tests/govkit/provider.test.mjs tests/govkit/hold.test.mjs tests/govkit/usage.test.mjs tests/govkit/hand-rereview.test.mjs`: 44 passed, 0 failed. The first run exposed a missing rating before open; after correcting that setup the proof was rerun. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 23
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: b7951b856
summary: Updated hand-packet ratings setup and brief assertions; correction tests remain failing
task: 11
outcome: partly done
worker: tasks-20261210201144 · openai-codex/gpt-6.1-terra

## Done
Updated `tests/govkit/hand-packets.test.mjs` to record ratings before opening and to check the planner brief's per-factor reasons. No change to `tests/govkit/action-corrections.test.mjs`.

## Proof observed
`node --test --test-concurrency=2 tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs`: exit 1, 86 passed, 4 failed, 67.9 s; full output `/tmp/task11-proof-final.log`. The four failures are in action-corrections, not the changed hand-packets cases. not verified

## Differs from the task
The required all-passing proof was not achieved. Stopped rather than changing code outside the assigned files or weakening correction-route checks.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] After a finding is settled, correction routes are refused as not due in two cases; the projection needs investigation and correction outside this test unit · evidence: `tests/govkit/action-corrections.test.mjs:88`, reviewed-first corrections test, `/tmp/task11-proof-final.log` · touches: tasks (the reviewer said delivery) · why: Added steps 11.1 and 11.2 for action.mjs and render.mjs to fix correctionDue on settled findings, open re-entry governance-ledger record listing, and item-revision approval ask
- [corrected] Planning start lists an intent approval record on automatic re-entry despite not drafting it; the intended projection and assertion need reconciliation · evidence: `tests/govkit/action-corrections.test.mjs:275`, `/tmp/task11-proof-final.log` · touches: tasks (the reviewer said delivery) · why: Added steps 11.1 and 11.2 for action.mjs and render.mjs to fix correctionDue on settled findings, open re-entry governance-ledger record listing, and item-revision approval ask
- [corrected] The item-revision check test expects an approval ask but receives a no-owner-route refusal; the revised workflow and test setup need reconciliation · evidence: `tests/govkit/action-corrections.test.mjs:710`, `/tmp/task11-proof-final.log` · touches: tasks (the reviewer said delivery) · why: Added steps 11.1 and 11.2 for action.mjs and render.mjs to fix correctionDue on settled findings, open re-entry governance-ledger record listing, and item-revision approval ask

---

entry: 24
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: delivered
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 834037f2e
summary: Aligned planning correction routes, item-revision approval checks and draft rendering; both specified test files pass.
task: 11
outcome: done
worker: tasks-20261210201604 · openai-codex/gpt-6.1-terra

## Done
Changed `govkit/bin/lib/action.mjs` to project correction routes after reviews, use the planning projection for route admission, recognize item drafts at the approval check, and pass draft availability to rendering. Changed `govkit/bin/lib/render.mjs` to omit a nonexistent Phase 2 approval draft. Existing tests required no assertion changes.

## Proof observed
`node --test --test-concurrency=2 tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs`: 90 passed, 0 failed, 66.6 seconds; passed

## Differs from the task
No test assertions needed updating; the existing tests cover the failures.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 25
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: delivered
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 834037f2e
summary: Aligned completion test setup and in-place card assertion with two-phase planning.
task: 12
outcome: done
worker: tasks-20261210202130 · openai-codex/gpt-6.1-terra

## Done
Updated tests/govkit/complete-merge.test.mjs to rate after drafting, select starting items, and check the rendered in-place route in place of the former static instructions. No slow cases added.

## Proof observed
node --test tests/govkit/complete-merge.test.mjs: 37 passed, 0 failed; 97.8 seconds standalone, above the 60-second per-file target (the delivery check measures file time in the suite). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 26
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: delivered
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 834037f2e
summary: Updated planning, ratings, hand-over and record documentation for two phases.
task: 13
outcome: done
worker: tasks-20261210202448 · openai-codex/gpt-6.1-terra

## Done
- `govkit/design.md`, for kit users and maintainers: two-phase planning and end-of-Phase-1 ratings.
- `govkit/docs/action-command.md`, for maintainers and command authors: phase rendering, selected starts, factor reasons and live path changes.
- `govkit/docs/ratings-policy.md`, for maintainers: current rating timing and historical decision context.
- `govkit/docs/hand-over.md`, for maintainers: planner selection, pre-rating research and recorded rating reasons.
- `govkit/docs/completion.md`, for maintainers: the recorded Phase 1 look.
- `govkit/docs/what-every-record-asks.md`, for users and maintainers: rating and approval descriptions aligned with templates.

## Proof observed
`! grep -rnE "first[- ]look|no-first-look" govkit/design.md govkit/docs/action-command.md govkit/docs/hand-over.md govkit/docs/completion.md govkit/docs/what-every-record-asks.md` exited 0 with no matches: passed

## Differs from the task
No.

## Actions that needed a yes
None.

## What could be improved
None.

## Findings
None.

---

entry: 27
kind: delivery-review
record: plan-ledger
plan: planning-redesign
action: delivery-review
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: ac3185a54
summary: Delivery review of planning-redesign: two open delivery findings block passing (5 failures in render.test.mjs after the planning card rewrite and 1 regression in open.test.mjs test 7 from Task 11's reviewFirst guard).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` · exit 1 · 0.6 s
    not ok 13 - planning has three stages: the intent stage ends with the ask about what is wanted and the edit done in place; the meaning stage writes the plan on its draft; the open stage has the steps that settle findings and those from develop-meaning; each shows its own routes and records
      ---
      duration_ms: 3.987621
      type: 'test'
    not ok 14 - simple work and work done in place: one procedure whose one ask is the ask about what is wanted; then the edit done in place, or the plan, its comparison with the item and its tasks; no ask on the plan, and no step that works out capabilities, several items or their order
      ---
      duration_ms: 2.475533
      type: 'test'
    not ok 15 - work beyond simple with a design choice: the owner is asked on the plan before its tasks are written and before the review; no ask after the review
      ---
      duration_ms: 3.051417
      type: 'test'
    not ok 16 - work beyond simple with no design choice: the tasks are written and the plan is recorded for its review with no ask; the one ask on the plan comes after the review, by the route plan approved
      ---
      duration_ms: 3.272498
      type: 'test'
    not ok 27 - phase one keeps the intent steps and shared research regardless of the eventual way
      ---
      duration_ms: 1.448328
      type: 'test'
    …
    # Subtest: the direct in-place card has just the edit step and its terminal route
    ok 31 - the direct in-place card has just the edit step and its terminal route
      ---
      duration_ms: 0.557323
      type: 'test'
      ...
    1..31
    # tests 31
    # suites 0
    # pass 26
    # fail 5
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 593.177718
- task 2 · `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` · exit 0 · 0.3 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
    no-over
- task 3 · `node --test tests/govkit/text-limits.test.mjs` · exit 0 · 0.3 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 12 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.799884
      type: 'test'
      ...
    1..12
    # tests 12
    # suites 0
    # pass 12
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 271.161741
- task 4 · `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs` · exit 0 · 2.2 s
    # Subtest: a broader path seeds missing sections without replacing authored text
    ok 198 - a broader path seeds missing sections without replacing authored text
      ---
      duration_ms: 26.964825
      type: 'test'
      ...
    1..198
    # tests 198
    # suites 0
    # pass 198
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2132.920299
- task 5 · `node --test tests/govkit/built.test.mjs` · exit 0 · 2.3 s
    # Subtest: a process that uses the helper leaves no cached original behind, when it ends or when it fails
    ok 4 - a process that uses the helper leaves no cached original behind, when it ends or when it fails
      ---
      duration_ms: 361.183948
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2243.508655
- task 6 · `node --test tests/govkit/record.test.mjs` · exit 0 · 11.3 s
    # Subtest: an item draft overwritten without its foot is restored by submit, and the follow-up too
    ok 23 - an item draft overwritten without its foot is restored by submit, and the follow-up too
      ---
      duration_ms: 304.976605
      type: 'test'
      ...
    1..23
    # tests 23
    # suites 0
    # pass 23
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 11298.353112
- task 7 · `node --test tests/govkit/open.test.mjs` · exit 1 · 36.5 s
    not ok 7 - review-first checks a revised item and commits its approval without moving reviewed items
      ---
      duration_ms: 1026.541934
      type: 'test'
    …
    # Subtest: a later change of the same name is made in the emptied folder of an ended change
    ok 33 - a later change of the same name is made in the emptied folder of an ended change
      ---
      duration_ms: 1258.564945
      type: 'test'
      ...
    1..33
    # tests 33
    # suites 0
    # pass 32
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 36405.985023
- task 8 · `node --test tests/govkit/action-intent.test.mjs` · exit 0 · 42 s
    # Subtest: changing the path renders the new Phase 2 card without erasing the plan draft
    ok 59 - changing the path renders the new Phase 2 card without erasing the plan draft
      ---
      duration_ms: 769.86139
      type: 'test'
      ...
    1..59
    # tests 59
    # suites 0
    # pass 59
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 41997.910995
- task 9 · `node --test tests/govkit/check-route.test.mjs` · exit 0 · 34.5 s
    # Subtest: the item ask names the planner's profile, model and the ratings that picked it where a planner can start: for work beyond simple and for simple work; not for work done in place or without one
    ok 28 - the item ask names the planner's profile, model and the ratings that picked it where a planner can start: for work beyond simple and for simple work; not for work done in place or without one
      ---
      duration_ms: 590.495303
      type: 'test'
      ...
    1..28
    # tests 28
    # suites 0
    # pass 28
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 34416.097554
- task 10 · `node --test tests/govkit/provider.test.mjs tests/govkit/hold.test.mjs tests/govkit/usage.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 53.5 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 44 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 1.015566
      type: 'test'
      ...
    1..44
    # tests 44
    # suites 0
    # pass 44
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 53465.69958
- task 11 · `node --test --test-concurrency=2 tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs` · exit 0 · 66.5 s
    # Subtest: B packet kit text: a plan that names no kit text, in a project with a size list, gets no kit-text requirements
    ok 90 - B packet kit text: a plan that names no kit text, in a project with a size list, gets no kit-text requirements
      ---
      duration_ms: 1818.723755
      type: 'test'
      ...
    1..90
    # tests 90
    # suites 0
    # pass 90
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 66407.821847
- task 12 · `node --test tests/govkit/complete-merge.test.mjs` · exit 0 · 104.4 s
    # Subtest: limit: work beyond simple shows the raise at the start of completion and records it with the acceptance words; a lowered limit alone is not one
    ok 37 - limit: work beyond simple shows the raise at the start of completion and records it with the acceptance words; a lowered limit alone is not one
      ---
      duration_ms: 7104.564108
      type: 'test'
      ...
    1..37
    # tests 37
    # suites 0
    # pass 37
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 104338.484984
- task 13 · `! grep -rnE "first[- ]look|no-first-look" govkit/design.md govkit/docs/action-command.md govkit/docs/hand-over.md govkit/docs/completion.md govkit/docs/what-every-record-asks.md` · exit 0 · 0 s
    (no output)

## Mechanical check
- Size: 43 files changed, +997 -711 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: tests/govkit/action-corrections.test.mjs
- Evidence that differs from the task: task 1 (entry 5): No. The allowed conditions list lives in `govkit/bin/lib/plan.mjs`; the framework already checks against it. Existing stage callers retain their behavior until the separate wiring tasks switch them to the projection., task 4 (entry 9): End-to-end wiring of the pre-ask helper and selection belongs in the approval route changes; those files were not assigned in this unit. Use `phaseOneRatingsOf(started)` for reads, `phaseOneRatings` and `start` in the ask spec, and `inPlaceEligible(ratings, startingItems(spec))` to re-check the mark before showing the ask., task 5 (entry 12): No. This hand completed the remaining work on top of the earlier partial edits., task 8 (entry 19): The in-place card was already rendered at approval and at open; the latter needed its concrete closing command alongside it. No other deviation., task 9 (entry 21): No test changes were necessary: the existing 28 cases already cover the specified integration proofs., task 11 (entry 24): No test assertions needed updating; the existing tests cover the failures.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 269.5 s
      
          at TestContext.<anonymous> (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/planning-redesign/tests/govkit/render.test.mjs:274:10)
          at Test.runInAsyncScope (node:async_hooks:214:14)
          at Test.run (node:internal/test_runner/test:1047:25)
          at Test.processPendingSubtests (node:internal/test_runner/test:744:18)
          at Test.postRun (node:internal/test_runner/test:1173:19)
          at Test.run (node:internal/test_runner/test:1101:12)
          at async Test.processPendingSubtests (node:internal/test_runner/test:744:7) {
        generatedMessage: true,
        code: 'ERR_ASSERTION',
        actual: [ 'read-context', 'understand', 'scope', 'shape-items', 'shape-requirements', 'order', 'write-intent', 'rate-starting', 'approve-intent' ],
        expected: [ 'read-context', 'understand', 'scope', 'shape-items', 'shape-requirements', 'order', 'rate-starting', 'write-intent', 'approve-intent' ],
        operator: 'deepStrictEqual',
        diff: 'simple'
      }
- Proof lines: task 1 27b683caad70; task 2 615ea072090f; task 3 7700232434ac; task 4 5c70c4dc8b92; task 5 797d2e95f2f1; task 6 c2cb4a22209b; task 7 159032d9172f; task 8 a79956bea270; task 9 64f01074d6cf; task 10 5d57c9335f98; task 11 0090b3f00454; task 12 3ef14ad26556; task 13 0dff15513619
- Checked on: code 957e6f76d85c3fd88201ea36f7166dde07fdb0de · default branch 781201562f13a05d3c34860db3270472ef81db2b · project check failed
flags: proof failed, task 1; proof failed, task 7; differs from the task, task 1; differs from the task, task 4; differs from the task, task 5; differs from the task, task 8; differs from the task, task 9; differs from the task, task 11; project check failed

## What was read and what the check flagged?
Read the mechanical check above, the item `two-phase-path-driven-planning`, the five capability purposes and current requirements (`planning`, `proportion`, `model-selection`, `research`, `owner-approvals`) plus `kit-text` R1–R4, the plan `planning-redesign`, evidence entries 5–26, the changed-file list, and the git diff across `f36d31b84..ac3185a54` (cards, templates, ratings rule, text limits, library modules, docs, and failing tests).

The mechanical check flagged:
- `proof failed, task 1`: 5 failures in `tests/govkit/render.test.mjs` (tests 13–16 and 27).
- `proof failed, task 7`: 1 failure in `tests/govkit/open.test.mjs` (test 7).
- `project check failed`: exit 1 in 269.5 s, failing on the same tests.
- `Named by a step, and not changed`: `tests/govkit/action-corrections.test.mjs` (Task 11 left it untouched and instead changed `action.mjs:949-950`, which broke `open.test.mjs` test 7).
- `differs from the task` on tasks 1, 4, 5, 8, 9, and 11 (tasks 1, 4, 5, 8, and 9 are benign implementation notes; task 11 reflects the unresolved conflict between `action-corrections.test.mjs:707-714` and `open.test.mjs:199-226`).

## Is each task delivered as planned?
- Task 1 (Card schema and planning projection engine): **Not passing.** `framework.mjs`, `plan.mjs`, `render.mjs`, and `govkit/bin/render.mjs` implement `Phase:`, `When: findings`, and `projectPlanning` as planned, and `framework.test.mjs` passes. However, `tests/govkit/render.test.mjs` fails 5 cases at `ac3185a54`: tests 13–16 (`render.test.mjs:61-142`) still assert the pre-redesign `first-look` card, `splitOf(planning)`, and removed `oneProcedure` simple-work rendering, and test 27 (`render.test.mjs:262,274`) expects `rate-starting` before `write-intent` while `govkit/cards/planning.md:84-98` places step 9 `write-intent` before step 10 `rate-starting`. Raised as an open delivery finding.
- Task 2 (Planning card, templates, and ratings rule rewrite): **Delivered.** `govkit/cards/planning.md`, `govkit/records/plan.md`, `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, and `govkit/rules/ratings.md` match every row of `Kit text proof` and `kit-text` R1–R4. Proof passed (`check-cards.mjs` no problems, `text-size` `no-over`).
- Task 3 (Text-size four-key mapping and limit lowering): **Delivered.** `govkit/bin/lib/text-size.mjs` maps the four existing planning keys to all reachable Phase 1 and Phase 2 `projectPlanning` variants; `govkit/text-limits.txt` lowered 9 limits with zero added, raised, or removed keys. Proof passed (12/12).
- Task 4 (Per-factor ratings, pre-ask in-place re-check, and live Phase 2 path re-render): **Delivered.** `govkit.mjs`, `plan.mjs`, `records.mjs`, `level.mjs`, and `models.mjs` implement repeated `--why` per factor, `--start` and `--items` parsing, `seedDuePlanSections`, and live Phase 2 card re-render on path switch. Proof passed (198/198).
- Task 5 (Phase 1/Phase 2 action flow, sequence approval, Phase 2 item revisions, and shared test helpers): **Delivered** (aside from the Task 11 regression in `action.mjs:949-950` noted under Task 7/11). Proof passed (4/4).
- Task 6 (Integration proofs in `record.test.mjs`): **Delivered.** Proof passed (23/23).
- Task 7 (Integration proofs in `open.test.mjs`): **Not passing.** Test 7 (`review-first checks a revised item and commits its approval without moving reviewed items`, `tests/govkit/open.test.mjs:199-226`) fails at `ac3185a54` because Task 11 added an `item.*.md` draft exclusion to `reviewFirst` in `govkit/bin/lib/action.mjs:949-950`, preventing a `review-first` plan with a drafted Phase 2 item revision from proceeding to review and then committing the revision at `plan approved`. Raised as an open delivery finding.
- Task 8 (Integration proofs in `action-intent.test.mjs`): **Delivered.** Proof passed (59/59).
- Task 9 (Integration proofs in `check-route.test.mjs`): **Delivered.** Proof passed (28/28).
- Task 10 (Align `provider`, `hold`, `usage`, `hand-rereview` test setup): **Delivered.** Proof passed (44/44).
- Task 11 (Align `action-corrections` and `hand-packets` test setup): **Delivered with regression.** Its own proof passes (90/90), and `render.mjs` cleanly omits a nonexistent `governance-ledger › approval` draft in Phase 2, but `action.mjs:949-950` broke `open.test.mjs` test 7 by disabling `reviewFirst` whenever any `item.*.md` draft exists instead of reconciling `action-corrections.test.mjs:707-714` (where `governance-ledger.approval.md` is explicitly filled) with `review-first` item revisions.
- Task 12 (Align `complete-merge.test.mjs`): **Delivered.** Proof passed (37/37); no slow cases were added.
- Task 13 (Update governing docs and design notes): **Delivered.** All six documents updated accurately; proof exited 0 with no stale `first-look`/`no-first-look` references.

## Did anything unplanned change?
No. The mechanical check reports zero files changed outside task steps or Read lines (`Changed, and no step or Read line names it: none`), every changed file is in `Parts affected`, every edit belongs to its planned task and stays within `two-phase-path-driven-planning` (none of the excluded items were touched), ratings remain accurate, and `kit-text` R1–R4 checks pass with only lowered limits.

## Was every action taken covered by an approval?
None taken. Every evidence entry (entries 5–26) records `none` under `Actions that needed a yes`, matching the plan's `Actions that need a yes: none` and every task's `Actions: none`.

## Were the planned tests and documents made?
- **Tests:** All planned test files were updated and executed by the mechanical check, following `tests/TESTING.md` (in-memory unit tests for `framework`, `render`, `text-limits`, `plan`, `models`; bounded temporary-repo integration proofs for `record`, `open`, `action-intent`, `check-route`, `provider`, `hold`, `usage`, `hand-rereview`, `action-corrections`, `hand-packets`, `complete-merge`). However, `tests/govkit/render.test.mjs` (5 failures) and `tests/govkit/open.test.mjs` (1 failure) do not currently pass, so the planned test suite is not yet green.
- **Documents:** All six planned documents (`govkit/design.md`, `govkit/docs/action-command.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`) were updated for their stated readers, make their planned points, and match what was built.

## Is each scenario shown by evidence?
Most scenarios are shown by passing proofs in `framework.test.mjs`, `text-limits.test.mjs`, `plan.test.mjs`, `models.test.mjs`, `built.test.mjs`, `record.test.mjs`, `action-intent.test.mjs`, `check-route.test.mjs`, `provider.test.mjs`, `hold.test.mjs`, `usage.test.mjs`, `hand-rereview.test.mjs`, `action-corrections.test.mjs`, `hand-packets.test.mjs`, `complete-merge.test.mjs`, and `check-cards.mjs`. However, the scenarios below are not yet completely proven while the two open findings remain:
- `Planning runs in two code-rendered phases` (`Phase 1 runs on every path`, `Phase 2 is shaped by the path`, `Revising an item during Phase 2`) and `The ratings decide which steps are done` (`A plan with no design choice`): blocked by the 5 failures in `tests/govkit/render.test.mjs` and the 1 failure in `tests/govkit/open.test.mjs` test 7.

Owner-confirmed scenarios:
- `Planning runs in two code-rendered phases` · `Phase 1 runs on every path`:
  To check: run `node govkit/bin/render.mjs planning --phase 1` (or start planning for a new request) and confirm only Phase 1 steps (`read-context` through `approve-intent`, plus shared research) appear, with no `first-look` step and no Phase 2 steps.
- `Planning runs in two code-rendered phases` · `Approving a sequence of items`:
  To check: draft two dependent items, run `govkit route planning <name> "intent approved and planning" --start <first-id> --check` and then approve; confirm both items and their dependency are recorded on `records` while Phase 2 starts only for `<first-id>`.
- `Planning runs in two code-rendered phases` · `Phase 2 is shaped by the path`:
  To check: run `node govkit/bin/render.mjs planning --phase 2 --way in-place`, `--way simple`, `--way ask-first`, and `--way review-first` and confirm each shows only its own steps and stop order (with `in-place` showing only `edit-in-place` and `done in place`).
- `A rating follows the facts` · `Rating at the end of Phase 1`:
  To check: run `govkit level <name> risk low openness low reach low --why "one" --why "two" --why "three"` after drafting items (and verify a single `--why` for three factors is refused) and confirm only what starts now is rated with one reason per factor.
- `A rating follows the facts` · `The ask about what is wanted`:
  To check: run `govkit route planning <name> "intent approved" --check` and confirm the summary prints the three Phase 1 ratings for what starts now, each with its reason, and explains what follows after a yes.
- `The ratings decide which steps are done` · `Simple work small enough to do in place`:
  To check: mark an all-low no-requirement item with `govkit level <name> in-place "<check>"`, run the intent check and approval, and confirm the pre-ask check re-validates eligibility and approval prints the direct `edit-in-place` card.
- `The ratings decide which steps are done` · `A rating changes the path`:
  To check: raise a rating with `govkit level <name> openness middle --why "<reason>"` on a Phase 2 draft so the path switches, and confirm the command immediately prints the re-rendered Phase 2 card for the new path and adds newly due sections without erasing authored text.
- `An approval is a plain summary` · `An intent to approve`:
  To check: run `govkit route planning <name> "intent approved" --check` for a multi-item sequence and confirm the plain summary shows the Phase 1 ratings with reasons for what starts now, each item block, the sequence order, and what a yes does.
- `An approval is a plain summary` · `Simple work to approve`:
  To check: run `govkit route planning <name> "intent approved" --check` for a simple item and confirm the summary prints the item whole, its Phase 1 ratings with reasons, known always-ask actions, no plan or tasks, and how the work finishes without another ask.

## What could be improved
none

## Findings
- [corrected] Task 1 proof and the project check fail in tests/govkit/render.test.mjs (5 failures): tests 13–16 still assert the removed first-look card, splitOf(), and oneProcedure simple-work rendering, and test 27 expects rate-starting before write-intent whereas govkit/cards/planning.md puts step 9 write-intent before step 10 rate-starting · evidence: tests/govkit/render.test.mjs:61-142,262,272-279; govkit/cards/planning.md:84-98; Mechanical check (task 1 exit 1, project check exit 1) · touches: delivery · why: Added Task 14 to update render.test.mjs for the two-phase planning card and reconcile review-first item revisions across action.mjs, open.test.mjs, and action-corrections.test.mjs
- [corrected] Task 7 proof and the project check fail in tests/govkit/open.test.mjs test 7 (review-first checks a revised item and commits its approval without moving reviewed items): Task 11 disabled reviewFirst in govkit/bin/lib/action.mjs:949-950 whenever any item.*.md draft exists in order to satisfy the pre-redesign check at tests/govkit/action-corrections.test.mjs:707-714, breaking Phase 2 item revisions on the review-first path · evidence: govkit/bin/lib/action.mjs:945-950; tests/govkit/open.test.mjs:199-226; tests/govkit/action-corrections.test.mjs:707-714; Mechanical check (task 7 exit 1, project check exit 1) · touches: delivery · why: Added Task 14 to update render.test.mjs for the two-phase planning card and reconcile review-first item revisions across action.mjs, open.test.mjs, and action-corrections.test.mjs

---

entry: 28
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: delivered
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 722e0f496
summary: Updated two-phase rendering tests and restored review-first item revisions.
task: 14
outcome: done
worker: tasks-20261210204103 · openai-codex/gpt-6.1-terra

## Done
Updated phase and path assertions and step order in tests/govkit/render.test.mjs. Removed the revision-draft exclusion from review-first routing in govkit/bin/lib/action.mjs. Updated the review-first revision check in tests/govkit/action-corrections.test.mjs.

## Proof observed
node --test --test-concurrency=2 tests/govkit/render.test.mjs tests/govkit/open.test.mjs tests/govkit/action-corrections.test.mjs: exit 0, 92 passed, 0 failed; total 63.0 s. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 29
kind: delivery-review
record: plan-ledger
plan: planning-redesign
action: delivery-review
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: dc4734089
summary: Both prior findings (27.1, 27.2) are fixed; one remaining test in hand-end.test.mjs fails in openChange/draftChecked for missing Phase 1 ratings
reviewer: same context · model unknown

## What was corrected
- Finding 27.1: updated `tests/govkit/render.test.mjs` for the two-phase `projectPlanning` card and step order.
- Finding 27.2: restored `reviewFirst` with Phase 2 item revisions in `govkit/bin/lib/action.mjs` and aligned `tests/govkit/action-corrections.test.mjs`. Task 14's proof passed (92/92 tests).

## Checked against
Findings 27.1 and 27.2, commit `dc4734089`, and the mechanical check output (task 14 proof and full project check).

## Findings
- [corrected] Project check fails on one test in `tests/govkit/hand-end.test.mjs:90` (`end: a withdrawal leaves the change's workspace...`) because `openChange` -> `draftChecked` in `tests/govkit/fixtures.mjs:328,340` calls `draftPlan` without setting Phase 1 ratings first (`no-phase-one-ratings`) · evidence: Mechanical check project check output (`tests/govkit/hand-end.test.mjs:90-93`, `tests/govkit/fixtures.mjs:328-340`) · touches: delivery · why: Added Task 15 to set Phase 1 ratings in draftChecked/openChange (fixtures.mjs) so hand-end.test.mjs passes

---

entry: 30
kind: owner-answer
record: plan-ledger
plan: planning-redesign
action: planning
route: corrected
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: 2
base: 80543bdfd
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 5
- entry 27
- entry 29

---

entry: 31
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: delivered
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: fd5c19149
summary: Set missing Phase 1 ratings in the plan-drafting fixture.
task: 15
outcome: done
worker: tasks-20261210212029 · openai-codex/gpt-6.1-terra

## Done
Updated `tests/govkit/fixtures.mjs` so `draftChecked` sets missing Phase 1 ratings before drafting, without replacing recorded ratings.

## Proof observed
`node --test tests/govkit/hand-end.test.mjs` exited 0: eight cases passed, none failed. passed

## Differs from the task
No. Re-run the assigned proof for the corrected delivery.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 32
kind: delivery-review
record: plan-ledger
plan: planning-redesign
action: delivery-review
route: findings
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: fea5f14e4
summary: Task 15 fixed hand-end.test.mjs (8/8 passed); one remaining test in complete-clones-and-checks.test.mjs calls aliased draftPlan (openPlan) without Phase 1 ratings
reviewer: same context · model unknown

## What was corrected
- Finding 29.1: Task 15 updated `draftChecked` in `tests/govkit/fixtures.mjs` to set Phase 1 ratings before drafting; `tests/govkit/hand-end.test.mjs` now passes (8/8).

## Checked against
Finding 29.1, commit `fea5f14e4`, mechanical check output (task 15 proof and full project check), and a repository-wide grep for `draftPlan` and `firstLook` across `tests/govkit/`.

## Findings
- [corrected] Project check fails on `tests/govkit/complete-clones-and-checks.test.mjs:136,163` because the test imports `draftPlan as openPlan` and calls it without setting Phase 1 ratings first (`no-phase-one-ratings`) · evidence: Mechanical check project check output (`tests/govkit/complete-clones-and-checks.test.mjs:11,136,163`) · touches: delivery · why: Added Task 16 to rate starting items before aliased draftPlan (openPlan) in complete-clones-and-checks.test.mjs

---

entry: 33
kind: evidence
record: plan-ledger
plan: planning-redesign
action: execute
route: delivered
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 03a125528
summary: Set Phase 1 ratings before drafting the plan in the clone divergence test.
task: 16
outcome: done
worker: tasks-20261210212738 · openai-codex/gpt-6.1-terra

## Done
In tests/govkit/complete-clones-and-checks.test.mjs, set the starting item ratings before the first direct openPlan call; both calls share those ratings.

## Proof observed
node --test tests/govkit/complete-clones-and-checks.test.mjs: exit 0, 17 passed, 0 failed; standalone duration 61.7 s (above the 60 s per-file figure; the delivery check measures file time in the everyday run). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 34
kind: delivery-review
record: plan-ledger
plan: planning-redesign
action: delivery-review
route: passed
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: none needed
base: 457c4d2e2
summary: Delivery review re-check passed: all 870 tests across 32 files pass; owner allowed the 4 pre-existing >60 s test files
reviewer: same context · model unknown

## What was corrected
- Finding 32.1: Task 16 updated `tests/govkit/complete-clones-and-checks.test.mjs` (+2/-1) to set Phase 1 ratings before calling aliased `draftPlan` (`openPlan`).

## Checked against
Finding 32.1, commit `457c4d2e2`, mechanical check output (870/870 tests across 32 files, 252.3 s, `flags: none`), and two bounded live agent trials on `terra medium`.

## Findings
- [accepted] `tests/govkit/action-corrections.test.mjs` ran 65.8 s in the run (over 60 s limit; pre-existing, was 61.8 s on main) · evidence: Mechanical check · touches: delivery · why: owner allowed pre-existing slow test files to stand as-is ("1" / "yes")
- [accepted] `tests/govkit/complete-clones-and-checks.test.mjs` ran 60.7 s in the run (over 60 s limit; pre-existing, was 63.2 s on main) · evidence: Mechanical check · touches: delivery · why: owner allowed pre-existing slow test files to stand as-is ("1" / "yes")
- [accepted] `tests/govkit/complete-merge.test.mjs` ran 104.6 s in the run (over 60 s limit; pre-existing, was 106.7 s on main) · evidence: Mechanical check · touches: delivery · why: owner allowed pre-existing slow test files to stand as-is ("1" / "yes")
- [accepted] `tests/govkit/hand-packets.test.mjs` ran 68.4 s in the run (over 60 s limit; pre-existing, was 67.7 s on main) · evidence: Mechanical check · touches: delivery · why: owner allowed pre-existing slow test files to stand as-is ("1" / "yes")

---

entry: 35
kind: completion
record: plan-ledger
plan: planning-redesign
action: completion
route: accepted
date: 2026-12-10
session: 8fe193f8-f804-44cd-af33-bebc3610d4b9
authority: yes
base: 1abd8e2c1
summary: accepted: Splits `planning` into two code-rendered phases in one card: Phase 1 (read context, clarify, research proportionally, shape and order items, rate what
outcome: accepted

## Scenarios
- two-phase-path-driven-planning · Planning runs in two code-rendered phases · Phase 1 runs on every path: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · Planning runs in two code-rendered phases · Approving a sequence of items: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · Planning runs in two code-rendered phases · Phase 2 is shaped by the path: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · Planning runs in two code-rendered phases · Revising an item during Phase 2: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · Planning runs in two code-rendered phases · Findings step only on re-entry: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · A rating follows the facts · Rating at the end of Phase 1: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · A rating follows the facts · The ask about what is wanted: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · A rating follows the facts · At the ask: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A rating follows the facts · Simple work after the yes: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A rating follows the facts · A new fact: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A rating follows the facts · A rating that looks too high: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A rating follows the facts · Cost alone: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A rating follows the facts · The owner names the simple path: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A rating follows the facts · The owner sets a rating: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings decide which steps are done · Simple work: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · Simple work small enough to do in place: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · The ratings decide which steps are done · Work in place turns out larger: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · The kit checks what was done in place: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · A plan of simple work outside its item: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · Other work: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · A plan with a design choice: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · A plan with no design choice: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · An item on every path: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · Nothing is built before a yes: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · Research beyond the repository: confirmed by proof · accepted on the proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
- two-phase-path-driven-planning · The ratings decide which steps are done · A rating changes the path: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · The ratings pick each role's profile · The profiles: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · Named profile sets: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · Switching the active profile set: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · Intake: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · The planner: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · One planner: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · The planner at the item ask: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · A session on a weaker profile: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · Where a session stands: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · Changing the session's model: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · A session on a stronger profile: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · The plan's reviewer: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · The check of the delivery: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · A task: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · The owner's own choice: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · The ratings pick each role's profile · Which profile applies: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A session that plans reads little of the repository itself · Facts are needed: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A session that plans reads little of the repository itself · The limit: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A session that plans reads little of the repository itself · Research that needs judgment: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · A session that plans reads little of the repository itself · Too small to hand on: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · An intent to approve: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · An approval is a plain summary · A new capability: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · A meaning to approve: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · The decisions that are the owner's: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · A reviewed plan to approve: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · One small item with its plan: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · Simple work to approve: confirmed by owner · observed: not observed: yes
- two-phase-path-driven-planning · An approval is a plain summary · The actions that need a yes: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · The choice at the end: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · No record names in the ask: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · A summary written by hand: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
- two-phase-path-driven-planning · An approval is a plain summary · The full text is not shown: confirmed by proof · accepted on the proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.

## Waived
none

## Follow-ups raised
- the-project-s-check-ran-long-in-plan-pla-20261210 · for review · open
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210 · for planning · open
- govkit-bin-text-limits-mjs-exits-0-even-20261210 · for kit-text · open
- consider-moving-the-project-s-testing-le-20261210 · for review · open

## Not accepted
none

## Integrated
- Merged: 1abd8e2c1 (change/planning-redesign) into main
- planning: added R15 · Planning runs in two code-rendered phases
- proportion: changed R2 · A rating follows the facts
- proportion: changed R3 · The ratings decide which steps are done
- model-selection: changed R2 · The ratings pick each role's profile
- research: changed R4 · A session that plans reads little of the repository itself
- owner-approvals: changed R1 · An approval is a plain summary
- Items delivered: two-phase-path-driven-planning
