# Plan: planning-redesign

Items: two-phase-path-driven-planning
Risk: middle: Reshapes core planning gates, path rendering, and approval/route checks across the kit, though reverting undoes it and tests catch regressions
Openness: middle: Two-phase model and four paths are fixed by the item, with design choices on starting-item selection, per-factor rating reasons, and size-limit key mapping
Reach: high: Touches the planning card, renderer, parser, action/level/plan/record/hand/models/inputs modules, three templates, ratings rule, and test suite used by every change

## Executive summary
- Splits `planning` into two code-rendered phases in one card: Phase 1 (read context, clarify, research proportionally, shape and order items, rate what starts now, and ask for approval) runs on every path with no upfront first-look step, and Phase 2 renders only the steps, routes, and record sections for the recorded path (`in-place`, `simple`, `review-first`, or `ask-first`), with research available whenever needed in both Phase 1 and Phase 2.
- Replaces the route-name split heuristic and the simple-work unsplit bypass with one shared phase/path projection used by `start`, `route`, `level`, `record submit`, in-place approval output, and `text-size`, and hides `settle-findings` unless open findings exist on re-entry.
- Records an entire approved sequence of items with its dependencies while starting Phase 2 only for the chosen item(s), requires a separate reason for each rating factor, re-checks the `in-place` mark against the drafted starting item(s) before the ask, and prints the in-place Phase 2 card directly at approval.
- Re-renders and prints the updated Phase 2 card immediately when `govkit level` changes the path, updates required plan sections non-destructively, and lets a Phase 2 planner revise its own item draft with `record submit` and `route --check` validating against the drafted revision.
- Also revises `two-phase-path-driven-planning` to update `owner-approvals` R1 ("An approval is a plain summary") so its two intent-ask scenarios name end-of-Phase-1 ratings with reasons instead of "first-look ratings".
- Leaves out Phase 1 follow-up merging/hygiene (`phase-one-follow-up-hygiene`), starting Phase 1 from a completed change session (`completed-session-starts-planning`), and the broader kit-text audit trims (`cards-trimmed`, `templates-trimmed`).

## Parts affected
- `govkit/cards/planning.md`: add explicit Phase 1 / Phase 2 structure, drop upfront `first-look`, gate Phase 2 steps cleanly by four-way path (`in-place`, `simple`, `ask-first`, `review-first`) and `findings`, and remove four-path branching prose · used by: `framework.mjs`, `render.mjs`, `action.mjs`, `text-size.mjs`
- `govkit/bin/lib/framework.mjs`: parse and validate explicit `Phase:` on steps and `findings` in `When:` conditions · used by: `render.mjs`, `check-cards.mjs`, `action.mjs`
- `govkit/bin/lib/render.mjs`: replace `splitOf` heuristics with one shared `projectPlanning` selector that projects steps, `Decided by` clauses, `Records` producer lists (keeping `items › item` and `governance-ledger › approval` reachable for Phase 2 item revisions), and routes by phase, four-way path, progress, and open findings · used by: `action.mjs`, `level.mjs`, `text-size.mjs`, `govkit/bin/render.mjs`
- `govkit/bin/render.mjs`: accept phase/way options for diagnostic card rendering via `projectPlanning` · used by: developers and kit checks
- `govkit/bin/lib/records.mjs`: add a non-destructive helper that seeds newly due sections from `plan.md` template into an existing plan draft while preserving authored sections · used by: `level.mjs`, `action.mjs`, `record-cmd.mjs`
- `govkit/bin/lib/plan.mjs`: enforce per-factor reasons, check `in-place` eligibility across all selected starting items, show end-of-Phase-1 ratings with reasons in `intentShown`, and expose pure helpers for due sections and scenario validation · used by: `action.mjs`, `level.mjs`, `record-cmd.mjs`, `hand.mjs`
- `govkit/bin/lib/level.mjs`: accept per-factor `--why` reasons at the end of Phase 1, re-check `in-place` eligibility, and on any Phase 2 path switch update plan draft sections non-destructively, invalidate stale ask checks, and immediately print the re-rendered Phase 2 card · used by: `govkit.mjs`
- `govkit/bin/lib/action.mjs`: drop upfront `## First look` prompt and `oneProcedure` bypass, add `--start <id>[,<id>]` on `intent approved and planning` to record the full sequence while starting only selected items, print the rendered in-place Phase 2 card at approval, re-check `in-place` before the ask, and use `projectPlanning` for `start`, `routeDue`, and `routesOf` · used by: `govkit.mjs`, `level.mjs`, `hand.mjs`
- `govkit/bin/lib/record-cmd.mjs`: share the drafted-item overlay (`effectiveItems`) across `meaning` and `open` planning so `record submit` and `route --check` validate scenario tables against a Phase 2 item revision and invalidate receipts when the draft changes · used by: `govkit.mjs`, `action.mjs`
- `govkit/bin/lib/inputs.mjs`: remove upfront first-look prompt block and report Phase 1 intake standing cleanly until ratings are set · used by: `action.mjs`
- `govkit/bin/lib/hand.mjs`: update planner hand-off brief and `--items` start to use Phase 1 ratings with per-factor reasons and only the selected starting item(s) · used by: `govkit.mjs`, `action.mjs`
- `govkit/bin/lib/models.mjs`: align `models <plan>` and standing checks with end-of-Phase-1 ratings · used by: `govkit.mjs`, `action.mjs`, `level.mjs`
- `govkit/bin/lib/complete.mjs`: align in-place completion wording with end-of-Phase-1 mark instead of "first look" · used by: `action.mjs`
- `govkit/bin/govkit.mjs`: parse `--start` on `route` and pass array of `--why` values to `level` · used by: `bin/govkit`
- `govkit/bin/lib/text-size.mjs` and `govkit/text-limits.txt`: measure all reachable Phase 1 and Phase 2 render variants under the four existing planning keys and lower limits to new sizes · used by: `govkit/bin/text-limits.mjs`, project check
- `govkit/records/plan.md`, `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`: remove "first-look" wording, make `## What comes next` unconditional in `governance-ledger.md` while keeping `## What it serves` (`When: simple`) for lightweight simple/in-place approvals, and keep template `When:` conditions aligned with all four paths · used by: `records.mjs`, `record-cmd.mjs`, `action.mjs`
- `govkit/rules/ratings.md`: update timing from upfront first-look to end-of-Phase-1 rating · used by: `render.mjs`, `govkit rule ratings`
- `govkit/design.md`, `govkit/docs/action-command.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`: update current-behaviour descriptions from upfront first-look to two-phase path-driven planning (keeping dated trial observations as history) · used by: project authors and maintainers
- `tests/govkit/`: update shared fixtures (`fixtures.mjs`, `flow.mjs`) and affected test files, and add small in-memory decision tests plus targeted integration proofs for sequence approval, pre-ask in-place re-check, live path re-render, and Phase 2 item revisions · used by: `govkit.yaml` project check
- Evidence read: research reports #122, #126, #127, and #128; the 10 taken-up follow-ups on `records`; `capabilities/owner-approvals.md`; `govkit/text-limits.txt`; and the saved delivery-check timings in `plans/profile-sets/test-times.json`.

## Actions that need a yes
- none: all edits stay inside this repository's `change/planning-redesign` branch and worktree, with no push outside the project's publishing setting, no software install, no other project touched, and no production or Windows action.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Planning card | `govkit/cards/planning.md` | Explicit `Phase: 1` (read-context, understand, scope, shape-items, shape-requirements, order, rate, write-intent, approve-intent), `Phase: 1 or 2` (`plan-research`, `conduct-research`, gated off `in-place` in Phase 2), and `Phase: 2` (`settle-findings` `When: findings`; `edit-in-place` `When: in-place`; `develop-meaning` `When: simple or ask-first or review-first`; `compare-with-item` & `write-simple-tasks` `When: simple`; `write-meaning`, `approve-meaning`, `write-tasks` `When: ask-first`; `write-tasks-for-review`, `approve-reviewed-plan` `When: review-first`). |
| Projection engine | `govkit/bin/lib/render.mjs`, `framework.mjs` | Single pure `projectPlanning(doc, state)` taking `{ phase, way, hasOpenFindings, correctionDue, reviewPassed, approved }`; prunes steps, `Decided by` clauses, `Records` producer lists, and unreachable routes; used by `start`, `routeDue`, `level`, in-place approval output, and `text-size`. |
| End-of-Phase-1 rating | `govkit/bin/lib/level.mjs`, `govkit.mjs` | No upfront `## First look` prompt; `govkit level <name> risk <r> openness <o> reach <c> --why "<r>" --why "<o>" --why "<c>"` (or one factor per call) requires one reason per factor; `in-place` mark re-checked against drafted starting item(s) before the ask. |
| Sequence approval | `govkit/bin/lib/action.mjs`, `plan.mjs` | `govkit route planning <name> "intent approved and planning" --start <id>[,<id>]` records all drafted items with dependencies on `records`, and starts Phase 2 (workspace, planner, or direct in-place card) only for `--start` (defaulting to all drafted ready items). |
| Live path re-render | `govkit/bin/lib/level.mjs`, `records.mjs` | When a rating change in Phase 2 switches `way`, non-destructively seeds newly due sections in `plan.md` draft while preserving authored answers, invalidates stale check fingerprints, and prints the re-rendered Phase 2 card immediately. |
| Phase 2 item revisions | `govkit/bin/lib/record-cmd.mjs`, `action.mjs` | Shared `effectiveItems` overlays drafted `item.<id>.md` in both `meaning` and `open` stages; `record submit` and `route --check` validate scenario tables against the drafted revision; next owner ask includes the item revision. |
| Size limits | `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt` | Keep the four existing planning keys (`intent`, `simple`, `meaning`, `open`) mapped to Phase 1 and Phase 2 render groups; lower limits with `--lower` once smaller. |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/cards/planning.md` | remove | Work out with the owner what is wanted … the same steps. | `planning.md` Purpose | Four-path branching narration and host carry-on belong in code-rendered steps and rules, not repeated in Purpose on every phase. |
| `govkit/cards/planning.md` | add | Work out with the owner what is wanted in Phase 1, then plan the chosen item in Phase 2. | `planning.md` Purpose | One-line action purpose that stays true on every phase and path; no command holds an action's purpose. |
| `govkit/cards/planning.md` | remove | 1. act `first-look` · When the start asks for it … - Mutates: the start record | `planning.md` Procedure | Upfront `first-look` step is removed by `two-phase-path-driven-planning`; rating moves to the end of Phase 1 after items are shaped. |
| `govkit/cards/planning.md` | add | 10. act `rate-starting` · After items are shaped and ordered, rate the item or items starting now for risk, openness and reach, each with its own reason (`govkit level <name> risk <r> openness <o> reach <c> --why "<risk>" --why "<openness>" --why "<reach>"`), and mark `in-place` only when all three are low and the drafted starting item meets the in-place test (`govkit rule ratings`). | `planning.md` Procedure (Phase 1) | Local Phase 1 ordering and judgment to rate only what starts now before the ask; no command can decide the ratings. |
| `govkit/cards/planning.md` | remove | A main session told to work on a wanted item … go on at `develop-meaning`. | `planning.md` Procedure (`understand`) | Removes stale pre-rating hand-off and `develop-meaning` reference from Phase 1 `understand`. |
| `govkit/cards/planning.md` | add | A main session told to work on a wanted item rates it at `rate-starting` and starts its planner (`govkit hand <name> --unit planning --items <id>[,<id>]`); on a host that cannot start one, it continues into Phase 2 after rating. | `planning.md` Procedure (`understand`) | Directs an already-wanted item through Phase 1 rating before handing off or entering Phase 2. |
| `govkit/cards/planning.md` | remove | Write the questions that the intent and the meaning depend on, after the owner has said what is wanted. | `planning.md` Procedure (`plan-research`) | Removes timing wording that restricted research to after the intent ask. |
| `govkit/cards/planning.md` | add | Write the questions that the intent or the meaning depends on, whenever research is needed in Phase 1 or Phase 2. | `planning.md` Procedure (`plan-research`) | Clarifies research is available in both Phase 1 and Phase 2; judgment of what to ask belongs in the card. |
| `govkit/cards/planning.md` | remove | For simple work and for work done in place the text holds the item whole, the first-look ratings and each known action that needs a yes; it holds no plan and no tasks, and none is written for it before this ask. | `planning.md` Procedure (`approve-intent`) | Removes "first-look ratings" wording. |
| `govkit/cards/planning.md` | add | For simple work and work done in place the text holds the item whole, the Phase 1 ratings with reasons, and each known action needing a yes. | `planning.md` Procedure (`approve-intent`) | Matches the Phase 1 ask on simple and in-place paths. |
| `govkit/cards/planning.md` | remove | Where the host can start a planner, no plan is drafted before this ask. … its plan after its review. | `planning.md` Procedure (`approve-intent`) | Removes the pre-intent combined plan-with-item shortcut, which contradicts Phase 1 having no Phase 2 steps. |
| `govkit/cards/planning.md` | remove | Only for work marked as done in place, after the owner's yes … give the owner that report. | `planning.md` Procedure (`edit-in-place`) | Removes path-branching guard and "at the first look" / "first step" wording now enforced by code rendering. |
| `govkit/cards/planning.md` | add | Make the edit in the folder the route named, keep to what the item says, perform the recorded look, and close with `govkit route planning <name> "done in place"`. | `planning.md` Procedure (`edit-in-place`) | Concise local instruction for the in-place Phase 2 step. |
| `govkit/cards/planning.md` | remove | Each call says again which profile the work calls for; act on it as at the first look. | `planning.md` Procedure (`develop-meaning`) | Removes "at the first look" reference. |
| `govkit/cards/planning.md` | add | Each call says again which profile the work calls for; act on it as Notes, "The session's profile" says. | `planning.md` Procedure (`develop-meaning`) | Points directly to the profile handling note. |
| `govkit/cards/planning.md` | remove | When they no longer give the way this card was printed for, start planning again (`govkit start planning <plan name>`): the card then prints the steps of their way. | `planning.md` Procedure (`develop-meaning`) | Replaces manual restart instruction now that `govkit level` re-renders immediately. |
| `govkit/cards/planning.md` | add | When a rating change switches the path, follow the re-rendered Phase 2 card that `govkit level` prints. | `planning.md` Procedure (`develop-meaning`) | Directs the planner to act on the newly rendered Phase 2 card. |
| `govkit/cards/planning.md` | remove | Ratings that no longer fit mean the owner's yes does not cover the plan: tell the owner, and start planning again, as the step before says; nothing is built before the yes that way calls for. | `planning.md` Procedure (`compare-with-item`) | Replaces manual restart instruction on simple-path raise. |
| `govkit/cards/planning.md` | add | Ratings that no longer fit mean the owner's yes does not cover the plan: tell the owner and follow the re-rendered Phase 2 card; nothing is built before the yes that way calls for. | `planning.md` Procedure (`compare-with-item`) | Keeps the stop-before-build guard while following live re-render. |
| `govkit/cards/planning.md` | remove | Nothing is committed on the change's branch until the plan is recorded: … `govkit next` names the step. | `planning.md` Notes | Four-path commit and route narration is enforced by commands and rendered routes, not repeated in Notes. |
| `govkit/cards/planning.md` | remove | The session's profile: `govkit level` names the profile the work calls for (`govkit rule ratings`, "Who runs on what") after the first look and whenever a rating is set, and says where this session stands against it. | `planning.md` Notes | Removes "after the first look". |
| `govkit/cards/planning.md` | add | The session's profile: `govkit level` names the profile the work calls for (`govkit rule ratings`, "Who runs on what") whenever ratings are set, and says where this session stands against it. | `planning.md` Notes | Accurate trigger for profile standing checks. |
| `govkit/cards/planning.md` | remove | It is the new session's whole account of the conversation; the first look and the drafts stay in place for it. | `planning.md` Notes | Removes "the first look". |
| `govkit/cards/planning.md` | add | It is the new session's whole account of the conversation; the Phase 1 ratings and the drafts stay in place for it. | `planning.md` Notes | Accurate hand-on note. |
| `govkit/records/plan.md` | remove | `(first guess)` stays after a rating until it is made firm, which is due before the plan is recorded or put to the owner. | `records/plan.md` Meaning header | Replaces upfront first-guess wording with Phase 1 rating firming. |
| `govkit/records/plan.md` | add | Phase 1 ratings stay `(first guess)` until made firm from the parts affected, before the plan is recorded or put to the owner. | `records/plan.md` Meaning header | Template instruction explaining the record's rating marker; belongs in the record template. |
| `govkit/records/governance-ledger.md` | remove | Written by the command from the items and purposes and the "What comes next" section: the first-look ratings in one line, each item as a block, a new capability explained once, and "If you say yes". | `records/governance-ledger.md` Shown to the owner | Removes "first-look ratings" wording from the template. |
| `govkit/records/governance-ledger.md` | add | Written by the command from the items, purposes, "What comes next" and the Phase 1 ratings for what starts now (each with its reason). | `records/governance-ledger.md` Shown to the owner | Accurate template description of what the command writes into `Shown to the owner`. |
| `govkit/records/governance-ledger.md` | remove | ## What comes next … > When: beyond | `records/governance-ledger.md` Approval entry | Makes `## What comes next` unconditional on every path (while keeping `## What it serves` `When: simple` and `When: beyond` on the remaining beyond-only sections) so simple/in-place approvals retain `comesNextOf` without forcing all six beyond sections. |
| `govkit/records/governance-ledger.md` | add | ## What comes next | `records/governance-ledger.md` Approval entry | Unconditional section heading required by `planning` R3 and `owner-approvals` R1 on every path. |
| `govkit/records/plan-ledger.md` | remove | the first-look ratings, each known action that needs a yes, and the way the work goes; it holds no parts and no tasks. | `records/plan-ledger.md` Shown to the owner | Removes "first-look ratings" from the simple/in-place approval description. |
| `govkit/records/plan-ledger.md` | add | the Phase 1 ratings with reasons, each known action that needs a yes, and the way the work goes; it holds no parts and no tasks. | `records/plan-ledger.md` Shown to the owner | Matches what the command records as shown for simple and in-place approvals. |
| `govkit/records/plan-ledger.md` | remove | For work done in place it says so, with the files changed and what the look named at the first look, the kit's check of the files and the project's check showed. | `records/plan-ledger.md` Integrated | Removes "at the first look" from the completion entry description. |
| `govkit/records/plan-ledger.md` | add | For work done in place it says so, with the files changed and what the recorded look, the kit's check of the files and the project's check showed. | `records/plan-ledger.md` Integrated | Matches what completion records for work done in place. |
| `govkit/rules/ratings.md` | remove | The ratings are a first guess when planning starts and firm once the parts the work affects are listed; after that an agent may only raise one, and only the owner lowers one. | `rules/ratings.md` Summary | Summary stated upfront first-look timing. |
| `govkit/rules/ratings.md` | add | What starts now is rated at the end of Phase 1 and made firm once the parts the work affects are listed; after the owner's yes an agent may only raise a rating, and only the owner lowers one. | `rules/ratings.md` Summary | Shared rule summary stating when ratings happen across planning and reviews. |
| `govkit/rules/ratings.md` | remove | - **The session that takes the request gives the first look … "Who reviews"). | `rules/ratings.md` Who rates, and when | Removes upfront first-look rule text. |
| `govkit/rules/ratings.md` | add | - **The Phase 1 session rates what starts now** after items are shaped and ordered, each factor with its own reason, and the ask shows those ratings and the path they give; future queued items need not be rated yet. The Phase 2 planner makes the ratings firm once the parts affected are listed. | `rules/ratings.md` Who rates, and when | Shared policy used by planning and plan review to judge whether ratings were set at the right point. |
| `govkit/rules/ratings.md` | remove | - *Work done in place:* it has no list of parts, and keeps its first look. It stays in place only while all three ratings are low. | `rules/ratings.md` Who rates, and when | Removes "keeps its first look". |
| `govkit/rules/ratings.md` | add | - *Work done in place:* it has no list of parts and keeps its Phase 1 ratings; it stays in place only while all three ratings are low. | `rules/ratings.md` Who rates, and when | Shared rule for in-place rating persistence. |
| `govkit/rules/ratings.md` | remove | - **Work done in place** is simple work rated low on all three, marked at the first look because the whole of it is an edit to wording or to the value of a setting, in one or two files on the project's list of files safe to edit in place, that changes no requirement. | `rules/ratings.md` Who reviews | Removes "marked at the first look". |
| `govkit/rules/ratings.md` | add | - **Work done in place** is simple work rated low on all three and marked at the end of Phase 1 because the whole of it is an edit to wording or to the value of a setting, in one or two files on the project's list of files safe to edit in place, that changes no requirement. | `rules/ratings.md` Who reviews | Shared rule defining in-place eligibility timing. |
| `govkit/rules/ratings.md` | remove | That ask shows the item and the first-look ratings, and no parts and no tasks. | `rules/ratings.md` Who reviews | Removes "first-look ratings". |
| `govkit/rules/ratings.md` | add | That ask shows the item and its Phase 1 ratings with reasons, and no parts and no tasks. | `rules/ratings.md` Who reviews | Matches the revised simple-work ask. |
| `govkit/rules/ratings.md` | remove | Work done in place is a whole piece of work with no plan written by hand and no task, marked at the first look and checked by the kit against the project's list. | `rules/ratings.md` Who reviews | Removes newline-wrapped "marked at the first look". |
| `govkit/rules/ratings.md` | add | Work done in place is a whole piece of work with no plan written by hand and no task, marked at the end of Phase 1 and checked by the kit against the project's list. | `rules/ratings.md` Who reviews | Matches end-of-Phase-1 marking. |
| `govkit/rules/ratings.md` | remove | - **Work with no ratings** (a plan from before them, research before the first look) runs on fixed profiles: the strong planner, the strong architect for the plan review, the executor. | `rules/ratings.md` Who runs on what | Removes "before the first look". |
| `govkit/rules/ratings.md` | add | - **Work with no ratings** (a plan from before ratings, or Phase 1 research before ratings are set) runs on fixed profiles: the strong planner, the strong architect for the plan review, the executor. | `rules/ratings.md` Who runs on what | Shared profile fallback rule for pre-rating research and legacy plans. |
| `govkit/rules/ratings.md` | remove | **The session that writes the plan** is compared with the planner's profile: a planner from its start, and a main session from the first look on when it does the work in place or the host cannot start a session. | `rules/ratings.md` Who runs on what | Removes "from the first look on". |
| `govkit/rules/ratings.md` | add | **The session that writes the plan** is compared with the planner's profile: a planner from its start, and a main session once Phase 1 ratings are set when it does the work in place or the host cannot start a session. | `rules/ratings.md` Who runs on what | Shared profile comparison rule for planning sessions. |

## Simpler alternatives considered
- Patching `splitOf` and `oneProcedure` in place with extra `if` branches (or deriving Phase 1/2 from a cut at `approve-intent` without `Phase:` tags): rejected because explicit `Phase:` tags validated by `framework.mjs` (and omitted from rendered agent cards like `When:`) make each step's phase self-documenting and prevent silent drift across `start`, `routeDue`, `level`, in-place approval output, and `text-size`.
- Keeping a single `--why` flag copied across all three ratings: rejected because `proportion` R2 and follow-up `the-first-look-takes-one-reason-for-all-20261207` require each rating factor to carry its own reason.
- Renaming the four planning keys in `govkit/text-limits.txt`: rejected because it counts as four removals and four additions requiring a limit-list approval at merge without measuring any additional variant.

## Decisions

### Selecting which item(s) of an approved sequence start now
- **Ask:** When you approve a sequence of several items and pick what to begin now, should the approval command take an explicit `--start <id>` option (recording the whole sequence as wanted items and starting Phase 2 only for the chosen item, defaulting to all drafted ready items if omitted), or infer that item 1 always starts?
- **Choice:** Add `--start <id>[,<id>]` to `govkit route planning <name> "intent approved and planning"` (and its `--check`), defaulting to all drafted ready items when omitted. All drafted items in the sequence are committed as wanted items with their dependencies; only `--start` is rated, checked for in-place eligibility, shown as starting now, and handed to Phase 2.
- **Why:** Handles both single-item and multi-item starts unambiguously, binds the starting selection into the check fingerprint, and never guesses from list order when you pick a different item first.
- **Rejected:** Inferring item 1 from draft order — breaks when two independent items are proposed or when you choose to start item 2 first.

### Per-factor rating reasons on `govkit level`
- **Ask:** Should `govkit level` require one `--why` reason per factor rated (either three `--why` flags in one call or three separate calls) instead of copying one reason onto all three ratings?
- **Choice:** Require one reason per factor when rating multiple factors in one call (repeated `--why` flags in factor order, or separate single-factor calls); refuse a multi-factor call with only one `--why`.
- **Why:** Enforces `proportion` R2 ("each with its own line of reason") and fixes `the-first-look-takes-one-reason-for-all-20261207` using the CLI's existing repeated-option parser.
- **Rejected:** Copying one `--why` to all three factors (violates R2) or adding three new flags `--risk-why`/`--openness-why`/`--reach-why` (unnecessary flag sprawl).

### Keeping the four existing size-limit keys for the planning card
- **Ask:** Should we keep the four existing planning keys in the kit's text-size limit list (`intent`, `simple`, `meaning`, `open`) mapped to the new Phase 1 and Phase 2 render groups so no limit line is added or removed, or rename them to Phase 1 / Phase 2 names?
- **Choice:** Keep the four existing keys (`card planning (intent)`, `card planning (simple)`, `card planning (meaning)`, `card planning (open)`) mapped to Phase 1, simple Phase 2, initial other Phase 2 (including in-place), and Phase 2 continuations/re-entry, and lower every limit with `--lower`.
- **Why:** Keeps `govkit/text-limits.txt` strictly lower-only with zero added, raised, or removed lines while measuring every reachable Phase 1 and Phase 2 variant.
- **Rejected:** Renaming the four keys — adds merge-time limit-list churn without extra coverage.

### Explicit Phase field and single projection selector
- **Choice:** Add `Phase: 1` / `Phase: 2` to `planning.md` steps (validated by `framework.mjs`), add `findings` to `When:` conditions, and centralize step, route, `Decided by`, and `Records` projection in one pure `projectPlanning(doc, state)` function shared by `render.mjs`, `action.mjs`, `level.mjs`, and `text-size.mjs`.
- **Why:** Eliminates route-heuristic splitting, keeps rendered deciders/records consistent with printed steps, and hides `settle-findings` when no open findings exist while preserving correction route admission once findings are settled.
- **Rejected:** Extending `splitOf` heuristics — already caused leaked deciders and wrong simple/in-place gating.

### Removing the pre-intent combined plan-with-item shortcut on no-launcher hosts
- **Choice:** Remove the old `planning.md` prose allowing a no-launcher host to draft and ask a plan together with a new item before Phase 1 approval; every path approves Phase 1 first, then continues into Phase 2.
- **Why:** Matches `Planning runs in two code-rendered phases` S1 ("no Phase 2 steps" in Phase 1).
- **Rejected:** Keeping the pre-intent shortcut — contradicts Phase 1 having no Phase 2 steps.

### Non-destructive draft updates on live path switch
- **Choice:** When `govkit level` switches the path during Phase 2, seed newly due template sections into the plan draft while preserving all already-authored sections, invalidate stale ask check fingerprints, and print the re-rendered Phase 2 card immediately.
- **Why:** Satisfies `proportion` R3 (`A rating changes the path`) without silently discarding authored text.
- **Rejected:** Rebuilding the plan draft from scratch (destroys work) or only printing a reminder to re-run `start` (fails immediate re-render).

### Shared drafted-item overlay across `meaning` and `open` planning
- **Choice:** Use one `effectiveItems` helper in both `record-cmd.mjs` (`record submit`) and `action.mjs` (`plan written --check`, `plan approved --check`) for both `meaning` and `open` planning stages, invalidating plan receipts when a drafted item changes and requiring owner approval whenever an item is revised.
- **Why:** Fixes `record-submit-checks-a-plan-s-scenario-t-20261208` and guarantees `record submit` and `route --check` never disagree on scenario tables.
- **Rejected:** Keeping separate item lookup logic in `record-cmd.mjs` and `action.mjs`.

## Risks and assumptions
- Assumes: existing `.start.json` files from changes started before this merge may still contain a `firstLook` field (checked: report #127 confirmed `.start.json` schema; we will keep read-compatibility for `firstLook` when reading legacy starts while writing the new Phase 1 ratings cleanly).
- Assumes: every kit-text file touched by this change will stay at or below its current byte limit in `govkit/text-limits.txt` (checked: report #126 measured current sizes and confirmed removing `first-look` and four-path Purpose/Notes narration frees several KB; final sizes will be verified with `node govkit/bin/text-limits.mjs`).
- Assumes: updating `owner-approvals` R1 in `two-phase-path-driven-planning` keeps all capabilities consistent without overlapping any other wanted item (checked: report #126 and `capabilities/owner-approvals.md` lines 10 and 34).
- Risk: hiding `settle-findings` when no open findings exist could accidentally block `corrected` or `delivery corrected` right after the last finding is settled → mitigate by driving correction-route admission from recovery state (settled findings with a correction due) rather than solely from whether `settle-findings` is currently visible, and cover both states with in-memory tests.
- Risk: changing `fixtures.mjs` and `flow.mjs` (which currently call `firstLook` with one `--why`) affects many test files → mitigate by updating shared test helpers cleanly first and running targeted tests per module rather than rewriting unrelated test assertions.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| two-phase-path-driven-planning | Planning runs in two code-rendered phases | Phase 1 runs on every path | Starting planning for any request opens with Phase 1 (context, clarify, proportional research, shape and order items, rate what starts now, and ask), with no upfront first-look guess and no Phase 2 steps | owner |
| two-phase-path-driven-planning | Planning runs in two code-rendered phases | Approving a sequence of items | Approving a proposed sequence while choosing item 1 to start now records every item in the sequence with its dependencies and starts Phase 2 only for item 1 | owner |
| two-phase-path-driven-planning | Planning runs in two code-rendered phases | Phase 2 is shaped by the path | After Phase 1 approval, in-place prints only the edit-verify-close step directly at approval, simple shows only parts, item-fit and tasks (no in-place step), and ask-first and review-first show only their own stop order | owner |
| two-phase-path-driven-planning | Planning runs in two code-rendered phases | Revising an item during Phase 2 | When a Phase 2 planner revises its own item draft, it stays in the Phase 2 card, validation checks the plan against the revised item, and the next approval ask includes the item change with the plan | proof |
| two-phase-path-driven-planning | Planning runs in two code-rendered phases | Findings step only on re-entry | Starting planning with no open findings omits the settle-findings step; re-entering with open findings shows it | proof |
| two-phase-path-driven-planning | A rating follows the facts | Rating at the end of Phase 1 | Only the item(s) recommended to start now are rated at the end of Phase 1, each with its own line of reason, before the approval ask; queued items need not be rated yet | owner |
| two-phase-path-driven-planning | A rating follows the facts | The ask about what is wanted | The Phase 1 approval ask displays the three ratings for what starts now, each with its own reason, and explains what happens after a yes | owner |
| two-phase-path-driven-planning | A rating follows the facts | At the ask | Before a plan is put to the owner, parts affected are listed and reach and risk are firm with a line of reason each, shown in the ask | proof |
| two-phase-path-driven-planning | A rating follows the facts | Simple work after the yes | A simple-work planner lists parts affected and sets firm ratings with a reason each; if still simple, it proceeds without another ask and reports them at completion | proof |
| two-phase-path-driven-planning | A rating follows the facts | A new fact | When a new fact raises a rating after a yes, the agent records why, newly required steps run before continuing, and the owner is told at the next ask or report | proof |
| two-phase-path-driven-planning | A rating follows the facts | A rating that looks too high | An agent cannot lower a rating on its own after a yes; it reports why it looks too high and waits for the owner | proof |
| two-phase-path-driven-planning | A rating follows the facts | Cost alone | Cost alone never lowers a rating | proof |
| two-phase-path-driven-planning | A rating follows the facts | The owner names the simple path | When the owner directs the simple path, their words are recorded as the path reason and the underlying ratings stay unchanged | proof |
| two-phase-path-driven-planning | A rating follows the facts | The owner sets a rating | When the owner raises or lowers a rating, it updates immediately with their words and does not re-approve what was already approved | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | Simple work | Low risk, low openness, and low or middle reach run one ask, then a planner lists parts and writes tasks without plan review, builds, checks, merges and reports | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | Simple work small enough to do in place | All-low wording or setting edits in one or two safe files with no requirement changes are re-checked against the drafted item before the ask, then edited, checked, merged and reported by the Phase 1 session | owner |
| two-phase-path-driven-planning | The ratings decide which steps are done | Work in place turns out larger | If an in-place edit outgrows the safe test, the session stops and hands the work to a planner on the path its ratings give, telling the owner | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | The kit checks what was done in place | At merge, the kit checks the diff against the pre-change safe list and refuses any requirement edit, unsafe file, third file, or protected setting change | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | A plan of simple work outside its item | A simple-work plan that steps outside its item or into Not included is stopped and put to the owner before anything is built | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | Other work | Work rated above simple requires owner approval of what is wanted and of the plan, a fresh plan review before building, and owner acceptance at the end | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | A plan with a design choice | Beyond-simple work with middle or high openness asks the owner on the plan before tasks and fresh review, then does not ask again before acceptance unless review changes what was approved | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | A plan with no design choice | Beyond-simple work with low openness writes tasks and runs fresh review first, settles findings, then asks the owner once on the reviewed plan | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | An item on every path | Every path starts with a wanted item and derives its steps from the ratings alone | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | Nothing is built before a yes | No code or edit is built before the owner's yes (to what is wanted on simple/in-place, or to the plan beyond simple) | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | Research beyond the repository | The lower of openness and risk determines whether research stays in the repository (low), checks established practice (middle), or compares outside alternatives/evidence (high) | proof |
| two-phase-path-driven-planning | The ratings decide which steps are done | A rating changes the path | Changing a rating during planning so the path switches immediately prints the re-rendered Phase 2 card for the new path and updates required plan sections without building before newly required approvals | owner |
| two-phase-path-driven-planning | The ratings pick each role's profile | The profiles | Six profiles from cheap executor to strong architect are available with configurable provider, model and effort | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | Named profile sets | Active named profile sets apply at host/project level and unknown set names are refused | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | Switching the active profile set | Switching profile sets updates host config and rejects unknown set names without editing the file | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | Intake | A new planning session is told the project's intake profile (default strong planner) and rates what starts now at the end of Phase 1 | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | The planner | Phase 1 ratings for openness and reach pick the planner profile (normal planner, strong planner, or strong architect; never an executor) | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | One planner | The Phase 1 session writes what is wanted and is not compared against the planner profile; a planner starts on the chosen profile at approval, except for in-place work | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | The planner at the item ask | The Phase 1 ask names the planner profile, provider, model, effort and ratings that picked it beside the choice to begin | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | A session on a weaker profile | A planning session weaker than its ratings call for stops and asks whether to switch model, hand off, or carry on, and records the answer | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | Where a session stands | Session comparison checks provider, model and effort against the profile ladder and does not stop when unreadable | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | Changing the session's model | When the owner chooses to change model, the session switches in place and reports its new profile standing | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | A session on a stronger profile | A stronger session carries on and offers a cheaper planner at the next ask | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | The plan's reviewer | A fresh plan reviewer runs on strong planner for a normal planner's plan and strong architect for every other plan | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | The check of the delivery | Delivery checks run on the planner's profile (at least strong planner for a fresh reviewer), and in-place checks run on the session that made the edit | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | A task | Tasks run on executor by default, cheap executor for mechanical tasks, normal planner for judgment, or a named profile with a reason | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | The owner's own choice | An owner-named provider, model or effort always wins over the derived pick | proof |
| two-phase-path-driven-planning | The ratings pick each role's profile | Which profile applies | Asking which models a change uses lists every role's profile, provider, model, effort and the rating or choice behind it | proof |
| two-phase-path-driven-planning | A session that plans reads little of the repository itself | Facts are needed | Fact-finding beyond the session's reading limit is handed to a research worker | proof |
| two-phase-path-driven-planning | A session that plans reads little of the repository itself | The limit | Before handing research on, a planning session reads only what the request and records name, up to the configured limit (default 3 files) | proof |
| two-phase-path-driven-planning | A session that plans reads little of the repository itself | Research that needs judgment | Questions requiring planner judgment are answered in a short note stating why | proof |
| two-phase-path-driven-planning | A session that plans reads little of the repository itself | Too small to hand on | Small lookups within the reading limit that cost less than a hand-over are done directly without starting a worker | proof |
| two-phase-path-driven-planning | An approval is a plain summary | An intent to approve | The Phase 1 ask shows the ratings for what starts now (each with its reason), each item's plain summary, the full sequence recorded, and what happens next for what starts now | owner |
| two-phase-path-driven-planning | An approval is a plain summary | A new capability | A proposed new capability is explained once before the items | proof |
| two-phase-path-driven-planning | An approval is a plain summary | A meaning to approve | The plan ask shows summary bullets, what changes where, simpler alternatives, risks/assumptions, firm ratings with reasons, actions needing a yes, and the choice | proof |
| two-phase-path-driven-planning | An approval is a plain summary | The decisions that are the owner's | Design decisions open the ask before the rest of the plan summary | proof |
| two-phase-path-driven-planning | An approval is a plain summary | A reviewed plan to approve | A reviewed-plan ask adds what the review found and what was corrected before the choice | proof |
| two-phase-path-driven-planning | An approval is a plain summary | One small item with its plan | When an item and its plan are asked together (such as a Phase 2 item revision), the item comes first, then how it will be built, then what a yes does | proof |
| two-phase-path-driven-planning | An approval is a plain summary | Simple work to approve | The simple-work ask shows the item whole, the Phase 1 ratings with reasons, any known actions needing a yes, and no plan or tasks, explaining how the work finishes without another ask | owner |
| two-phase-path-driven-planning | An approval is a plain summary | The actions that need a yes | A plan ask lists each always-ask action with what, where and why, or states there are none | proof |
| two-phase-path-driven-planning | An approval is a plain summary | The choice at the end | A plan ask ends with approve and begin (recommended), approve and hold, revise, and withdraw | proof |
| two-phase-path-driven-planning | An approval is a plain summary | No record names in the ask | Owner asks contain no record filenames or internal section headings | proof |
| two-phase-path-driven-planning | An approval is a plain summary | A summary written by hand | Hand-written summary text is replaced by the command-composed summary and fingerprinted | proof |
| two-phase-path-driven-planning | An approval is a plain summary | The full text is not shown | The summary is recorded with the approval while the full record remains available on request | proof |

## Not included
- Follow-up merging, duplicate warnings, and unconditional Phase 1 follow-up hygiene (`phase-one-follow-up-hygiene`, queued next).
- Running Phase 1 planning from a completed change's leftover session (`completed-session-starts-planning`, queued separately).
- Full audit trims of the other five cards and the remaining record templates (`cards-trimmed`, `templates-trimmed`, queued after `phase-one-follow-up-hygiene`).
- Filtering `start` inputs on demand (`starts-show-only-what-is-needed`).

## Research relied on
- `#122`: established the item split, capability boundaries, and deterministic two-phase progressive-disclosure pattern.
- `#126`: mapped all 21 steps, `When:` conditions, `splitOf`/route-decider leaks, template byte sizes, `text-size.mjs` variant matrix, every `first-look` reference across `govkit/`, and the `capabilities/owner-approvals.md` R1 seam.
- `#127`: detailed all 10 taken-up follow-ups and the exact code paths and refusal codes across `level.mjs`, `action.mjs`, `plan.mjs`, `record-cmd.mjs`, `inputs.mjs`, `hand.mjs`, and `models.mjs`.
- `#128`: inventoried every affected test file in `tests/govkit/`, saved per-file durations, and identified pure decision functions that can be tested in memory per `govkit/standards/testing.md`.

## Tasks

### Tests
- Project testing guide (`tests/TESTING.md`, Growing level, 60 s per-file limit, 180 s expected suite time) applies to every test added or changed.
- Card schema validation for `Phase:` (parsed, validated, omitted from rendered agent cards) and `When: findings` · risk: invalid phase or condition silently ignored or bloating rendered cards · cheapest: in-memory loader test on temporary kit copies · Task 1 (`tests/govkit/framework.test.mjs`)
- Pure `projectPlanning` phase/path/findings/route-decider/record-producer projection across Phase 1, all four Phase 2 paths, research in both phases, open vs settled findings, Phase 2 item-revision records, and direct in-place output · risk: leaked steps, stale `approve-intent` withdrawal deciders, dropped revision records, or blocked correction routes after settling findings · cheapest: in-memory unit tests against loaded kit doc · Task 1 (`tests/govkit/render.test.mjs`)
- Four-key `text-size` mapping across all reachable Phase 1 and Phase 2 render variants · risk: unmeasured render variant or accidental limit-key add/remove · cheapest: in-memory `text-size` measurement test · Task 3 (`tests/govkit/text-limits.test.mjs`)
- Per-factor `--why` validation, multi-item `in-place` eligibility, `--start`-keyed `intentParts`/`wayLine`, and `intentShown` ratings-with-reasons formatting · risk: single reason copied across factors or requirement-bearing item bypassing in-place check · cheapest: in-memory unit tests on pure `plan.mjs` / `models.mjs` functions · Task 4 (`tests/govkit/plan.test.mjs`, `tests/govkit/models.test.mjs`)
- Parity between `record submit` and `route --check` on Phase 2 item revisions (when committed item and drafted revision disagree on scenarios) in `meaning`, `open`, and `review-first`, plus end-to-end sequence approval (`--start` on both intent routes), pre-ask `in-place` refusal + `--items` scoping, direct rendered in-place Phase 2 output, already-wanted item start, and live Phase 2 re-render + non-destructive draft update on `govkit level` path switch · risk: broken atomic records commit, stale check fingerprint, `itemsMoved` on `review-first`, or lost authored plan sections · cheapest: bounded repo integration tests with fake launcher, one test file per task · Tasks 6–9 (`tests/govkit/record.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`)

### Documentation
- `govkit/design.md` · kit users and maintainers · policy/context · replace upfront first-look description with two-phase path-driven planning and end-of-Phase-1 ratings · Task 13
- `govkit/docs/action-command.md` · maintainers and command authors · user documentation · document Phase 1 / Phase 2 rendering, `--start` on intent routes, per-factor `--why` and `--items` on `level`, and live Phase 2 re-render · Task 13
- `govkit/docs/ratings-policy.md` · maintainers · policy/context · update current rating-timing policy to end of Phase 1 while preserving dated trial observations as history · Task 13
- `govkit/docs/hand-over.md` · maintainers · policy/context · update planner selection, pre-rating research fallback, and brief inputs to Phase 1 ratings with per-factor reasons · Task 13
- `govkit/docs/completion.md` · maintainers · policy/context · update in-place completion proof description from "at the first look" to the recorded Phase 1 look · Task 13
- `govkit/docs/what-every-record-asks.md` · users and maintainers · user documentation · sync record-template descriptions with the updated `plan.md`, `governance-ledger.md`, and `plan-ledger.md` templates · Task 13

### 1. Card schema and planning projection engine
Realizes: Planning runs in two code-rendered phases; The ratings decide which steps are done
Read: `govkit/bin/lib/framework.mjs`, `govkit/bin/lib/render.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/framework.mjs`: parse and validate an optional `Phase:` field (`1`, `2`, `1 or 2`) on card steps, omit `Phase:` from rendered agent cards in `stepLines` (like `noWhen`), and add `findings` to allowed `When:` conditions.
- 1.2 `govkit/bin/lib/render.mjs`: implement one pure `projectPlanning(doc, state)` function (taking `{ phase, way, hasOpenFindings, correctionDue, reviewPassed, approved }`) that filters steps by phase, four-way path, and findings (`plan-research` and `conduct-research` in Phase 1 and non-in-place Phase 2; `settle-findings` only when `hasOpenFindings` is true), prunes `Decided by` clauses and `Records` producer lists while keeping `items › item` and `governance-ledger › approval` available in Phase 2 for own-item revisions, admits correction routes when `correctionDue` is true even after findings are settled, and supports rendering the direct in-place Phase 2 card.
- 1.3 `govkit/bin/render.mjs`: accept phase/way options for diagnostic card rendering using `projectPlanning`.
- 1.4 `tests/govkit/framework.test.mjs`: add in-memory tests proving `Phase:` and `When: findings` parsing, validation, and omission from rendered cards.
- 1.5 `tests/govkit/render.test.mjs`: add in-memory tests proving Phase 1, all four Phase 2 paths, research in both phases, open vs settled findings, pruned `Decided by` and `Records` lists (with Phase 2 item-revision records retained), and direct in-place output.
Proof: `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` exits 0 with all cases passing.
Where: a worker

### 2. Planning card, templates, and ratings rule rewrite
Realizes: Planning runs in two code-rendered phases; A rating follows the facts; The ratings decide which steps are done; The ratings pick each role's profile; A session that plans reads little of the repository itself; An approval is a plain summary
Read: `govkit/cards/planning.md`, `govkit/records/plan.md`, `govkit/records/governance-ledger.md`, `govkit/records/plan-ledger.md`, `govkit/rules/ratings.md`, `govkit/docs/placement.md`, `govkit/text-limits.txt`
Actions: none
- 2.1 `govkit/cards/planning.md`: apply every `planning.md` row in `Kit text proof` — concise two-phase Purpose, remove `first-look` and the no-launcher pre-intent combined shortcut, update `understand` (rate already-wanted items at `rate-starting` before handing off or entering Phase 2), `plan-research` (both phases), `approve-intent`, `edit-in-place`, `develop-meaning`, `compare-with-item`, and Notes, and tag `Phase: 1`, `Phase: 1 or 2` (`plan-research`, `conduct-research`), and `Phase: 2` (`settle-findings` `When: findings`; `edit-in-place` `When: in-place`; `develop-meaning` `When: simple or ask-first or review-first`; `compare-with-item` and `write-simple-tasks` `When: simple`; `write-meaning`/`approve-meaning`/`write-tasks` `When: ask-first`; `write-tasks-for-review`/`approve-reviewed-plan` `When: review-first`).
- 2.2 `govkit/records/plan.md`: update the `(first guess)` rating instruction per `Kit text proof`.
- 2.3 `govkit/records/governance-ledger.md`: update `Shown to the owner` per `Kit text proof` and remove `> When: beyond` from `## What comes next` (keeping `## What it serves` `When: simple` and `> When: beyond` on the remaining beyond-only sections).
- 2.4 `govkit/records/plan-ledger.md`: replace the two `first-look` phrases in `Shown to the owner` and `Integrated` per `Kit text proof`.
- 2.5 `govkit/rules/ratings.md`: apply every `ratings.md` row in `Kit text proof` (including the newline-wrapped `marked at the first look` at lines 193-194; do not add command-output prose for live re-render).
Proof: `node govkit/bin/check-cards.mjs && node -e "import('./govkit/bin/lib/text-size.mjs').then(m => { const d = m.compare(m.measure('govkit'), m.readList('govkit')); if (d.over.length) { console.error(d.over); process.exit(1); } console.log('no-over'); })"` exits 0.
Where: a worker
Profile: strong-architect: writes kit-text card, record templates, and shared rule wording

### 3. Text-size four-key mapping and limit lowering
Realizes: Planning runs in two code-rendered phases; The ratings decide which steps are done
Read: `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `tests/govkit/text-limits.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/text-size.mjs`: map the four existing planning keys (`intent`, `simple`, `meaning`, `open`) to the maximum byte sizes across all reachable Phase 1 and Phase 2 `projectPlanning` variants (including `findings` re-entry, `in-place` direct output, and `ask-first`/`review-first` substates).
- 3.2 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so every shrunk kit-text file and rendered card limit is lowered with zero added, raised, or removed keys.
- 3.3 `tests/govkit/text-limits.test.mjs`: verify the four existing planning keys measure the new Phase 1 and Phase 2 variant groups and `isClean` passes.
Proof: `node --test tests/govkit/text-limits.test.mjs` exits 0 with all cases passing.
Where: a worker

### 4. Per-factor ratings, pre-ask in-place re-check, and live Phase 2 path re-render
Realizes: A rating follows the facts; The ratings decide which steps are done; The ratings pick each role's profile; An approval is a plain summary
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/models.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/models.test.mjs`
Actions: none
- 4.1 `govkit/bin/govkit.mjs`: parse `--start` on `route`, `--items` on `level`, and pass repeated `--why` values as an array to `level`.
- 4.2 `govkit/bin/lib/plan.mjs`: check `in-place` eligibility across all selected starting items (not only item 1), key `intentParts` and `wayLine` off the selected starting item(s) rather than `i === 0`, format `intentShown` with Phase 1 ratings and per-factor reasons, and export pure helpers for due sections and in-place eligibility.
- 4.3 `govkit/bin/lib/records.mjs`: add a non-destructive helper that seeds newly due sections from `plan.md` template into an existing plan draft while preserving all already-authored sections.
- 4.4 `govkit/bin/lib/level.mjs`: require one `--why` per factor when rating multiple factors in one call (or one factor per call), store per-factor reasons on Phase 1 ratings (retaining legacy `firstLook` read-compatibility), scope `in-place` requirement checking to `--items` (or drafted starting items) so queued items with requirements do not falsely reject `in-place`, and on any Phase 2 rating change that switches `way`, update plan draft sections non-destructively, invalidate stale ask check fingerprints, and immediately print the re-rendered Phase 2 card via `projectPlanning`.
- 4.5 `govkit/bin/lib/models.mjs`: read Phase 1 ratings cleanly and align `models <plan>` and standing checks with end-of-Phase-1 ratings.
- 4.6 `tests/govkit/plan.test.mjs`: add in-memory tests for per-factor reason validation, multi-item `in-place` eligibility, `--start`-keyed `intentParts`/`wayLine`, and `intentShown` ratings-with-reasons output.
- 4.7 `tests/govkit/models.test.mjs`: verify profile selection and standing checks before and after Phase 1 ratings.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/models.test.mjs` exits 0 with all cases passing.
Where: a worker

### 5. Phase 1/Phase 2 action flow, sequence approval (--start), Phase 2 item revisions, and shared test helpers
Realizes: Planning runs in two code-rendered phases; A rating follows the facts; The ratings decide which steps are done; The ratings pick each role's profile; An approval is a plain summary
Read: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/fixtures.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/built.test.mjs`
Actions: none
- 5.1 `govkit/bin/lib/inputs.mjs`: remove the upfront `## First look` prompt block and report Phase 1 intake standing cleanly until ratings are set.
- 5.2 `govkit/bin/lib/record-cmd.mjs`: extract a shared `effectiveItems` helper that overlays drafted `item.<id>.md` revisions onto committed wanted items in both `meaning` and `open` planning stages, use it in `analysePlan`/`recordSubmitRun`, and invalidate plan receipts when a drafted item changes.
- 5.3 `govkit/bin/lib/action.mjs`: wire `startRun`, `routeDue`, `routesOf`, and the card cache through `projectPlanning`; accept `--start <id>[,<id>]` on both `"intent approved"` and `"intent approved and planning"` (including `heldInPlace`), committing all drafted items with dependencies while binding `--start`, per-factor ratings, and `in-place` mark into the check fingerprint, re-checking `in-place` against starting items before the ask, and starting Phase 2 only for `--start`; render the in-place Phase 2 card directly at approval and in `openInPlace`; support entering Phase 2 for an already-wanted item once rated on no-launcher hosts; and wire `effectiveItems` through `plan written --check` and `review-first` (`planApprovedRun` includes and commits any revised item on `records` and refreshes `Govkit-Items`, and simple `itemYes` never covers a revised item).
- 5.4 `govkit/bin/lib/hand.mjs`: update planner hand-off brief and `--items` start to use Phase 1 ratings with per-factor reasons and only the starting item(s).
- 5.5 `govkit/bin/lib/complete.mjs`: update in-place completion wording to refer to the recorded look rather than "at the first look".
- 5.6 `tests/govkit/fixtures.mjs`: update shared planning helpers to set per-factor `--why` ratings at the end of Phase 1 (after drafting items) rather than upfront `firstLook`.
- 5.7 `tests/govkit/flow.mjs`: update shared flow builders to match end-of-Phase-1 per-factor ratings and `--start` sequence approval.
Proof: `node --test tests/govkit/built.test.mjs` exits 0 with all cases passing.
Where: a worker

### 6. Integration proofs in record.test.mjs
Realizes: Planning runs in two code-rendered phases; An approval is a plain summary
Read: `tests/govkit/record.test.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/records/governance-ledger.md`
Actions: none
- 6.1 `tests/govkit/record.test.mjs`: update obsolete upfront first-look / `What comes next` setup assertions, and add a test where a committed item and its Phase 2 draft revision disagree on scenarios proving `record submit` validates against the revision in both `meaning` and `open`.
Proof: `node --test tests/govkit/record.test.mjs` exits 0 with all cases passing.
Where: a worker

### 7. Integration proofs in open.test.mjs
Realizes: Planning runs in two code-rendered phases; The ratings decide which steps are done; An approval is a plain summary
Read: `tests/govkit/open.test.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`
Actions: none
- 7.1 `govkit/bin/lib/action.mjs`: ensure `correctionDue` admits `delivery corrected` on delivery-review re-entry and `startRun` keeps the re-entry hint (`The Meaning is unchanged since its approval...` / `plan written --check`) when re-entering open planning.
- 7.2 `tests/govkit/open.test.mjs`: update the remaining obsolete Phase 1 / `firstLook` / stage-heading assertions and already-wanted rating calls in `open.test.mjs`, and prove `plan written --check` and `review-first` `plan approved` agree with `record submit` on a revised item's scenarios, include the revision in the owner ask, and commit it cleanly without `itemsMoved`.
Proof: `node --test tests/govkit/open.test.mjs` exits 0 with all cases passing.
Where: a worker

### 8. Integration proofs in action-intent.test.mjs
Realizes: Planning runs in two code-rendered phases; A rating follows the facts; The ratings decide which steps are done; The ratings pick each role's profile
Read: `tests/govkit/action-intent.test.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/level.mjs`
Actions: none
- 8.1 `govkit/bin/lib/action.mjs`: restore `planner-weaker` refusal at `intent approved` / `intent approved and planning` whenever the session carries on as planner (no launcher, place unavailable, or work done in place), and ensure `openInPlace` prints the rendered in-place Phase 2 card containing `govkit route planning <name> "done in place"`.
- 8.2 `govkit/bin/lib/level.mjs`: allow `markInPlace` to check already-wanted or drafted starting items without refusing when no drafted item exists yet (only refusing when a selected starting item holds requirement text).
- 8.3 `tests/govkit/action-intent.test.mjs`: update upfront first-look / single-`--why` / cache-key / `findings`-rule assertions to Phase 1, and ensure targeted proofs pass for pre-ask `in-place` refusal after a requirement-bearing draft (and `--items` scoping when a queued item has requirements), direct rendered in-place Phase 2 output at approval and `openInPlace`, already-wanted item start, and live Phase 2 card re-render + non-destructive draft update when `govkit level` switches paths.
Proof: `node --test tests/govkit/action-intent.test.mjs` exits 0 with all cases passing.
Where: a worker

### 9. Integration proofs in check-route.test.mjs
Realizes: Planning runs in two code-rendered phases; A rating follows the facts; The ratings decide which steps are done; An approval is a plain summary
Read: `tests/govkit/check-route.test.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`
Actions: none
- 9.1 `govkit/bin/lib/action.mjs`: restore the stronger-session cheaper-planner offer in the ask check when the session carries on as planner on a stronger profile than the Phase 1 ratings call for.
- 9.2 `tests/govkit/check-route.test.mjs`: verify all 28 cases pass, including per-factor Phase 1 ratings and `--start` sequence approval on both intent routes (single-item and multi-item starts).
Proof: `node --test tests/govkit/check-route.test.mjs` exits 0 with all cases passing.
Where: a worker

### 10. Align fast and medium integration test setup with end-of-Phase-1 ratings
Realizes: Planning runs in two code-rendered phases; A rating follows the facts; The ratings decide which steps are done; The ratings pick each role's profile
Read: `tests/govkit/provider.test.mjs`, `tests/govkit/hold.test.mjs`, `tests/govkit/usage.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Actions: none
- 10.1 `tests/govkit/provider.test.mjs`: update setup calls that depended on upfront `firstLook`.
- 10.2 `tests/govkit/hold.test.mjs`: update setup calls that depended on upfront `firstLook`.
- 10.3 `tests/govkit/usage.test.mjs`: update setup calls that depended on upfront `firstLook`.
- 10.4 `tests/govkit/hand-rereview.test.mjs`: update setup calls that depended on upfront `firstLook`.
Proof: `node --test tests/govkit/provider.test.mjs tests/govkit/hold.test.mjs tests/govkit/usage.test.mjs tests/govkit/hand-rereview.test.mjs` exits 0 with all cases passing.
Where: a worker

### 11. Align action-corrections and hand-packets test setup
Realizes: Planning runs in two code-rendered phases; A rating follows the facts; The ratings decide which steps are done; The ratings pick each role's profile
Read: `tests/govkit/action-corrections.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/render.mjs`
Actions: none
- 11.1 `govkit/bin/lib/action.mjs`: ensure `correctionDue` admits `corrected` and `delivery corrected` whenever findings have been settled (including on `review-first` re-entry), and allow the item-revision approval ask at `action-corrections.test.mjs:710` without refusing `no-owner-route`.
- 11.2 `govkit/bin/lib/render.mjs`: only print `governance-ledger › approval` in Phase 2 `Records` when an item/purpose draft is present (or keep it on-demand without falsely listing a non-existent draft on automatic open re-entry at `action-corrections.test.mjs:275`).
- 11.3 `tests/govkit/action-corrections.test.mjs`: update any remaining obsolete assertions affected by end-of-Phase-1 ratings and `projectPlanning`, without adding slow cases.
- 11.4 `tests/govkit/hand-packets.test.mjs`: verify all cases continue to pass.
Proof: `node --test --test-concurrency=2 tests/govkit/action-corrections.test.mjs tests/govkit/hand-packets.test.mjs` exits 0 with all cases passing.
Where: a worker

### 12. Align complete-merge test setup
Realizes: Planning runs in two code-rendered phases; The ratings decide which steps are done
Read: `tests/govkit/complete-merge.test.mjs`
Actions: none
- 12.1 `tests/govkit/complete-merge.test.mjs`: update only setup/assertions affected by end-of-Phase-1 ratings and in-place completion wording, without adding slow cases.
Proof: `node --test tests/govkit/complete-merge.test.mjs` exits 0 with all cases passing.
Where: a worker

### 13. Update governing docs and design notes for two-phase planning
Realizes: Planning runs in two code-rendered phases; A rating follows the facts; The ratings decide which steps are done; The ratings pick each role's profile
Read: `govkit/design.md`, `govkit/docs/action-command.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/hand-over.md`, `govkit/docs/completion.md`, `govkit/docs/what-every-record-asks.md`
Actions: none
- 13.1 `govkit/design.md`: update the planning and four-ways overview from upfront first-look to two-phase path-driven planning and end-of-Phase-1 ratings.
- 13.2 `govkit/docs/action-command.md`: document Phase 1 / Phase 2 rendering, `--start` on intent routes, per-factor `--why` and `--items` on `level`, and live Phase 2 re-render.
- 13.3 `govkit/docs/ratings-policy.md`: update current rating-timing policy to end of Phase 1 while keeping dated trial observations clearly labelled as history.
- 13.4 `govkit/docs/hand-over.md`: update planner selection, pre-rating research fallback, and brief inputs to Phase 1 ratings with per-factor reasons.
- 13.5 `govkit/docs/completion.md`: update in-place completion proof description from "at the first look" to the recorded Phase 1 look.
- 13.6 `govkit/docs/what-every-record-asks.md`: sync the record-template descriptions with the updated `plan.md`, `governance-ledger.md`, and `plan-ledger.md` templates.
Proof: `! grep -rnE "first[- ]look|no-first-look" govkit/design.md govkit/docs/action-command.md govkit/docs/hand-over.md govkit/docs/completion.md govkit/docs/what-every-record-asks.md` exits 0.
Where: a worker
Profile: strong-architect: writes final documentation wording

### 14. Fix delivery-review findings in render.test.mjs and review-first item revisions
Realizes: Planning runs in two code-rendered phases; The ratings decide which steps are done; An approval is a plain summary
Read: `tests/govkit/render.test.mjs`, `govkit/cards/planning.md`, `govkit/bin/lib/action.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 14.1 `tests/govkit/render.test.mjs`: update tests 13–16 from the removed first-look/`splitOf()`/`oneProcedure` assertions to the two-phase `projectPlanning` card, and align test 27 with `govkit/cards/planning.md`'s step order (`write-intent` before `rate-starting`).
- 14.2 `govkit/bin/lib/action.mjs`: re-enable `reviewFirst` at lines 945–950 when a Phase 2 item revision draft exists on the review-first path so the revised item goes through review and is approved in `plan approved` (restoring `open.test.mjs` test 7).
- 14.3 `tests/govkit/action-corrections.test.mjs`: align the pre-redesign check at lines 707–714 with `review-first` item revisions (or `ask-first` where `plan written --check` asks the owner) so both `open.test.mjs` and `action-corrections.test.mjs` pass cleanly.
Proof: `node --test --test-concurrency=2 tests/govkit/render.test.mjs tests/govkit/open.test.mjs tests/govkit/action-corrections.test.mjs` exits 0 with all cases passing.
Where: a worker

### 15. Fix openChange Phase 1 ratings in fixtures.mjs for hand-end.test.mjs
Realizes: Planning runs in two code-rendered phases; A rating follows the facts
Read: `tests/govkit/fixtures.mjs`, `tests/govkit/hand-end.test.mjs`
Actions: none
- 15.1 `tests/govkit/fixtures.mjs`: ensure `draftChecked` / `openChange` sets Phase 1 ratings before calling `draftPlan` when ratings are not yet recorded so `hand-end.test.mjs:90` passes.
Proof: `node --test tests/govkit/hand-end.test.mjs` exits 0 with all cases passing.
Where: a worker

### 16. Align complete-clones-and-checks.test.mjs with Phase 1 ratings
Realizes: Planning runs in two code-rendered phases; A rating follows the facts
Read: `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/fixtures.mjs`
Actions: none
- 16.1 `tests/govkit/complete-clones-and-checks.test.mjs`: set Phase 1 ratings before calling aliased `draftPlan` (`openPlan`) at line 163 (and any other direct `openPlan` call in that file) so all cases pass.
Proof: `node --test tests/govkit/complete-clones-and-checks.test.mjs` exits 0 with all cases passing.
Where: a worker
