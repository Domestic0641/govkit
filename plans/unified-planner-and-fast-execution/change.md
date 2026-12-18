# Intent
Items: unified-planner-and-fast-execution

## Purpose
- sessions, proportion, execution, research, kit-text: Spawning a second planner session at Intent approval wastes time on cold starts while `gates.yaml` relies on brittle file-count cutoffs and opaque gate numbers (`Gate 0`–`Gate 7`). Planners also lack one consistent per-task execution rule and must hand-draft `research.question` entries to dispatch research.

## Ratings & models
Risk: high: Changes core gates, review/approval sequencing, session ownership, and agent-facing instructions (reversible in git, caught by tests) · raised: Touches core gates, session ownership, and worktree/place-state cleanup safeguards (elevated per plan-review finding 2.1; isolated git worktree + removePlace primary-checkout guard prevent data loss)
Openness: middle: Design space had several viable options for minimal governed flow, per-task execution criteria, and research budget, now settled
Reach: high: Touches core gate policy, evaluator, framework output, session ownership, research CLI, and cards used by every change
Models: planner=high.planner, plan-reviewer=high.reviewer, delivery-reviewer=high.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
- **Single Intent-phase workspace/session decision:** Evaluated mechanically at Intent (Gate 0) from already-known facts: when `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched, the initial session stays active without spawning a second planner or separate workspace; otherwise (`risk/openness/reach >= middle` or protected surface), the kit opens a dedicated workspace with the planner living there. (If an in-context change later needs a worker or isolated review, a workspace can be created lazily for that worker.)
- **Ultra-light planning aligned on `reach = low`:** Retire the `localized` file/task-count proxy. When `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched (the same boundary already used for Completion auto-merge), the same session writes an ultra-light `# Plan` (brief task + proof), Plan Review is skipped, and Intent approval satisfies Build Approval (no second stop before execution).
- **Research after planning scope:** Replace the arbitrary `inline_max_files: 3` rule with a bounded read-volume budget (`rg`, `git log`, `wc -l`, targeted line-range reads). After drafting its research plan, the planner runs targeted lookups inline within the read-volume guardrail and dispatches broad sweeps, unknown-surface discovery, large reads, or external sources (`min(risk, openness) >= middle`) to a fresh worker via one-command `govkit research <name> "<question>" --where "<paths>"`.
- **One unified per-task execution rule (same for initial tasks and post-review fixes):** Evaluated in `gates.yaml` / `gates-core.mjs` without file counts or pre-execution diff-line guesses:
-   - **Mechanical worker-forcing checks (pre-execution):** `>= 3` pending tasks forces `loop`; `verify != command`, protected policy/spec files (`capabilities/`, `AGENTS.md`, `govkit/config/gates.yaml`), or `risk = high` forces `worker`.
-   - **Warm-context `Where: here` declaration:** Decided primarily once at the end of planning (especially when Plan Review is skipped and execution follows immediately while context is warm, or right after reading a targeted review finding), declaring the exact known edit boundary and warm anchor (1–3 localized hunks or one uniform mechanical transform) with fast command proof.
-   - **Mechanical post-hoc Verification (Gate 6):** Inspects the actual `git diff` (lines, hunks, files, unplanned files, protected surfaces) and proof command; automatically escalates to an isolated fresh reviewer whenever the diff exceeds post-hoc thresholds, touches a protected surface, is `risk >= middle`, or used the warm-context anchor on non-low-risk work.
- **Plain-English gate names and generated overview:** Name all eight gates in plain English (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`) and update `govkit framework gates` to generate a plain-English overview of each gate's name, criteria and logic, decision, and consequences directly from the live gate policy.

## Definition of Done
- Running `govkit framework gates` prints a plain-English overview of every named gate (`Intent` through `Completion`), its criteria/logic, the decision it makes, and its consequences—generated directly from the live framework.
- Low-risk, low-openness, low-reach, unprotected changes stay in one session, write an ultra-light plan with no plan review or second stop, run in-context right after planning, and verify via command proof + delivery ledger entry; anything `middle`/`high` or protected opens a dedicated workspace and runs full planning and review.
- Every task (initial or post-review fix) uses the same mechanical pre-execution worker-forcing checks, structured warm-context declaration, and automatic post-hoc `git diff` (lines/hunks/files) escalation at Verification.
- Running `govkit research <name> "<question>" --where "<paths>"` dispatches a research worker in one command, and planners decide inline vs. worker from their research plan and read-volume budget.

## Not included
- Ripping `# Plan` out of `change.md`, `deliver`, or `complete` (ultra-light `# Plan` preserves compatibility with much lower risk).
- Grouping post-review finding corrections into a single correction task instead of reopening multiple original tasks (filed as follow-up `group-post-review-finding-corrections-in-20261217`).
- Removing the owner's explicit `direct` change override.
- External non-plan worker hand-over (`general-hand-over`), scratch-run cleanup (`scratch-runs-leave-nothing`), or research completeness rules (`research-completeness`).

## Depends on
- mechanical-gates-and-advance: Unified gate evaluation, `govkit framework gates`, and automatic Verification diff-size escalation build directly on the stateless mechanical gates and `govkit advance`.

## Capability deltas
- sessions: change A change's sessions sit in the change's own workspace (R8) (4 scenarios)
- sessions: change One session owns a piece of work at a time (R9) (5 scenarios)
- proportion: change The ratings decide which steps are done (R3) (3 scenarios)
- execution: change Tasks go to a fresh worker unless the work is small (R1) (3 scenarios)
- research: change Research is kept in one growing record (R2) (2 scenarios)
- research: change A session that plans reads little of the repository itself (R4) (3 scenarios)
- kit-text: No requirement changes: updating cards, templates, and static rules for single-session ownership, plain-English gate names, unified execution rules, and one-command research follows R1–R5.

## Actions that need a yes
- none: none known at intent

## Follow-ups taken up
- for-simple-work-of-a-few-lines-with-a-co-20261207
- the-limit-on-what-a-planning-session-rea-20261208
- ensure-planners-use-govkit-hand-unit-res-20261215
- optimize-whole-delivery-cost-with-warm-c-20261217
- grep-downstream-test-fixtures-before-wri-20261213
- open-ended-exploration-needs-its-own-way-20261208

# Plan

## Executive summary
- Retires `localized` file/task-count cutoffs and aligns workspace creation, ultra-light `# Plan`, Plan Review skip, Build Approval satisfaction from Intent, and Completion auto-merge on one predicate (`risk = low`, `openness = low`, `reach = low`, unprotected) in `govkit/config/gates.yaml` and `govkit/bin/lib/gates-core.mjs`.
- Names all eight gates in plain English (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`) and makes `govkit framework gates` generate a visual flow and plain-English decision table (criteria, logic, decision, consequences) directly from live policy and evaluator descriptors.
- Keeps the initial session as active planner/executor on `change/<name>` in the primary checkout for all-low unprotected changes (with primary-checkout-safe cleanup in `integrate.mjs` and lazy workspace creation on later hand-over), while opening a dedicated worktree/workspace and planner for any `middle`/`high` or protected change.
- Unifies Gate 5 (`Execution`) into one per-task rule across initial tasks and post-review fixes (`>= 3` pending tasks -> `loop`; `verify != command`, protected surface, or `risk = high` -> `worker`; valid warm-context `Where: here` anchor -> `in-context`) and adds deterministic post-hoc `git diff` hunk/line/file escalation in Gate 6 (`Verification`).
- Adds one-command `govkit research <name> "<question>" --where "<paths>"` wrapping existing draft/submit/hand machinery, replaces `inline_max_files: 3` / `planning.read_limit: 3` with a bounded read-volume budget, and updates kit-text cards/rules/templates (within existing `govkit/text-limits.txt` byte limits) and docs.
- Leaves out ripping `# Plan` out of `change.md`/`deliver`/`complete`, grouping post-review findings into a single correction task, removing the owner's `direct` override, and unrelated queued items (`general-hand-over`, `scratch-runs-leave-nothing`, `research-completeness`).

## Decisions

### Single fast-path predicate and protected-surface floor
- **Choice:** Define one pure helper `isAllLowUnprotected(snapshot, config)` in `govkit/bin/lib/gates-core.mjs` (`risk === 'low' && openness === 'low' && reach === 'low' && !protectedSurface`) and use it for Intent workspace creation (`workspaceDecision`), ultra-light `# Plan`, Plan Review skip (`Gate 3 = none`), Intent-satisfied Build Approval (`Gate 4`), and Completion auto-merge (`Gate 7`), while preserving the full `protected_surfaces.prefixes` list in `govkit/config/gates.yaml` (`govkit/`, `bin/govkit`, `.github/`, `capabilities/`, `AGENTS.md`, `govkit.yaml`, `govkit/config/gates.yaml`, plus `capability_deltas_always_protected: true`).
- **Why:** Eliminates divergent `simple` / `localized` / `reach !== 'high'` checks across `advance.mjs`, `complete.mjs`, `action.mjs`, and `gates-core.mjs`, and ensures protected policy/spec surfaces cannot be weakened by narrowing the prefix list.
- **Rejected:** Keeping `localized` (`<= 5` files, `<= 3` tasks) or narrowing `protected_surfaces.prefixes` to three paths; file-count proxies misclassify risk and narrowing prefixes would weaken existing mechanical floors.

### Structured warm-context `Where: here` anchor and unified Gate 5 precedence
- **Choice:** Extend `plan.mjs` task parsing and assignment fingerprints to validate a structured warm-context declaration on `Where: here: <boundary>` (requiring an explicit known edit spot / bounded transform such as 1–3 localized hunks or one uniform mechanical transform; rejecting bare `Where: here` without a boundary or when any pre-execution mechanical floor fires). Route `advance.mjs`, `action-core.mjs` (`nextUnit`), `loop.mjs` (`executionPolicy`), and `deliver.mjs` (`repairTasks`) through one pure `evaluateTaskExecution` in `gates-core.mjs`: `>= 3` pending tasks -> `loop`; else `verify !== 'command'`, protected surface, or `risk === 'high'` -> `worker`; else valid warm-context `Where: here` -> `in-context`; else `worker`.
- **Why:** Enforces the exact same rule for initial tasks and post-review fixes without file-count cutoffs or pre-execution diff-line guesses, and prevents manual `hand`/`loop` entrypoints from bypassing safety floors.
- **Rejected:** Checking `^here\b` separately in `action-core.mjs`/`loop.mjs` while `gates-core.mjs` ignores `Where`, which caused contradictory routing between `advance` and `loop`.

### Deterministic post-hoc diff hunk metric and Gate 6 escalation
- **Choice:** Add a pure `countDiffHunks(diffText)` parser in `gates-core.mjs` (counting unified diff `@@` hunks across committed + tracked changes, counting binary/new untracked files conservatively as 1 hunk each) and configure `thresholds.diff_isolation` in `gates.yaml` with `in_context_max_lines: 50`, `in_context_max_hunks: 3`, `in_context_max_files: 2`, `worker_max_lines: 150`, `worker_max_hunks: 12`, `worker_max_files: 5`, `isolate_on_mixed_authorship: true`, `isolate_on_middle_risk: true`, `isolate_on_protected: true`, `isolate_on_non_low_warm_anchor: true`. Consolidate snapshot building so `advance.mjs`, `deliver.mjs`, `deliver-core.mjs` (`freshDecision`), and `complete.mjs` all supply `diffLines`, `diffHunks`, `diffFiles`, `hasWorker`, `mixedAuthorship`, and `usedWarmAnchor`, removing the early `same-context` bypass in `freshDecision`.
- **Why:** Post-hoc escalation catches edits that grow beyond their declared warm-context boundary or touch unplanned/protected files, without requiring fragile pre-execution diff guesses.
- **Rejected:** Line-count-only checks or allowing `freshDecision` to short-circuit before running `evaluateGates`.

### Primary-checkout-safe in-session branch and lazy workspace creation
- **Choice:** When `workspaceDecision` returns `in-session`, verify the primary checkout is clean and on the default branch (refuse clearly if dirty or on another branch), create and check out `change/<name>` in place, retain `.govkit/drafts/plan-<name>/` with `inSession: true` in `.start.json`, and bind continuation + place token (`bindContinuation`) for the initial session. If an in-session change later hands off a worker or isolated reviewer, `hand.mjs` creates a dedicated workspace lazily (never archiving the user's shared workspace on completion). In `integrate.mjs` `cleanup`, detect when the change branch is checked out in the primary worktree: verify clean tree, switch back to fast-forwarded default branch, and delete `change/<name>` instead of running `git worktree remove --force`.
- **Why:** Prevents catastrophic `git worktree remove --force` failure or workspace archival on the primary checkout while keeping all-low unprotected changes in one session with provable ownership.
- **Rejected:** Suppressing workspace creation while still creating a separate worktree, or attempting `git worktree remove` on the primary checkout.

### One-command `govkit research` adapter and bounded read-volume budget
- **Choice:** Implement `govkit research <name> "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>]` in `govkit/bin/lib/research.mjs` as a thin adapter over `record-cmd.mjs` and `hand.mjs` (reserving `list` and `show` subcommands, registering in `named`, `writes`, `checkIntakeCaller`, and `refuseWhilePlanner` in `govkit.mjs`). It appends a validated question entry to `research.question.md`, submits/validates the draft, and dispatches `hand --unit research --questions <pos>` for that exact position. Replace `thresholds.research.inline_max_files: 3` in `gates.yaml` with `thresholds.research.inline_read_budget` (`max_lines: 400`, `tools: [rg, git log, wc -l, range-read]`, `inline_max_min_risk_openness: low`), and update `config.mjs` to support `planning.read_budget_lines` (default `400`, accepting legacy `planning.read_limit` cleanly).
- **Why:** Reuses existing hand locks, ownership checks, model ceilings, and draft validation without creating a parallel unguarded launcher, and stops Gate 1 from misusing planned write-file count as a research read count.
- **Rejected:** Bypassing `record-cmd.mjs`/`hand.mjs` with a separate launcher, or keeping `inline_max_files: 3` as a file-count proxy.

### Evaluator-driven `govkit framework gates` and zero-raise kit-text budget
- **Choice:** Export `describeGates(config)` from `gates-core.mjs` alongside `evaluateGates` so `framework-core.mjs` renders both a compact visual gate flow and a plain-English table (name, criteria & logic from live config, decision, consequences) with zero drift from evaluator logic. Keep all kit-text edits in Task 5 at or below their exact current byte limits in `govkit/text-limits.txt` by tightening wording as sentences are replaced, running `node govkit/bin/text-limits.mjs --lower` for any net reduction.
- **Why:** Guarantees `govkit framework gates` never disagrees with `evaluateGates` and avoids requiring an owner text-limit raise.
- **Rejected:** Hardcoding prose descriptions in `framework-core.mjs` or expanding kit-text beyond `govkit/text-limits.txt`.

## Simpler alternatives considered
- Keeping `localized` alongside `reach = low` and only renaming gates in display text: rejected because the divergent file-count cutoffs and duplicate `simple` checks across `advance`, `complete`, and `action` are the root cause of inconsistent fast-path behavior.
- Ripping `# Plan` out of `change.md` for all-low changes instead of using an ultra-light `# Plan`: rejected because `# Plan` anchors task proofs, scenario confirmation, and `deliver`/`complete` verification with far lower risk (also excluded by `# Intent`).
- Adding a standalone `govkit research-ask` command instead of extending `govkit research`: rejected because the approved item specifies `govkit research <name> "<question>" --where "<paths>"` and reserving `list`/`show` keeps parsing unambiguous.

## Risks and assumptions
- Assumes: `govkit/text-limits.txt` has 0 bytes of headroom on all affected files and rendered cards, so Tasks 12–14 must tighten existing prose to stay at or under every limit (checked: Research #4 measured every limit at 0 headroom)
- Assumes: Research #4 stopped at its inventory budget before a full semantic audit of every test file, so Task 16 explicitly verifies the fast suite and all affected slow test files (checked: noted in Research #4)
- Risk: Checking out `change/<name>` in the primary checkout on `in-session` could collide with dirty files or fail during `integrate.mjs` cleanup → mitigated by clean-tree + default-branch pre-checks before checkout, primary-worktree detection in `cleanup` (switch to default + delete branch instead of `worktree remove`), and dedicated unit + slow tests.
- Risk: Tightening `Where: here` validation and retiring `localized` breaks existing test fixtures across `tests/govkit/` and `tests/govkit-slow/` → mitigated by Tasks 1–11 updating core tests and Task 16 aligning downstream fixtures and verifying `npm test` + affected slow-lane files.
- Risk: Changing `gates.yaml` schema invalidates cached policy digests on in-flight changes → mitigated by trusted-revision loading (`loadGatesConfig`) and explicit migration tests in `gates-core.test.mjs`.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | Low-low-low unprotected change stays in initial session | Intent approval with all-low unprotected ratings stays in the initial session on `change/<name>` without spawning a second planner or separate workspace | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | Higher-rated or protected change gets its own workspace | Intent approval with any `middle`/`high` rating or protected surface creates a dedicated workspace and starts the planner, workers, and reviewers there | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | Research before the change exists | Phase 1 research before change creation runs in the primary checkout without creating a change workspace | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | The planner of a change | Dedicated-workspace changes run their planner in the change's named workspace and folder (replaced by higher-rated/all-low split) | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | A worker of a change | Workers of a change run in the change's workspace (created lazily if an in-session change later needs one) | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The owner approves what is wanted and says to go on | All-low unprotected approval continues in the initial session from approved records without spawning a second planner | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The owner approves and stops | Approving Intent and stopping opens no change worktree and leaves items wanted | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | An item that is already wanted | Starting a wanted item stays in the active session for all-low unprotected work or opens a dedicated workspace/planner for higher-rated/protected work | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | Explicit hand-over to a fresh planner | `govkit hand <name> --unit planning` transfers ownership to a fresh planner in its workspace and refuses writes from the prior session while alive | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | A host that cannot start a session | When the host cannot start a planner session, the current session carries on as planner | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The owner approves what is wanted and says to plan now | Replaced by all-low in-session vs higher-rated dedicated workspace scenarios verified in action-intent and hand-packets tests | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | Simple work | Replaced by unified all-low unprotected rule verified in action-intent and hand-packets tests | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | Work done in place | Subsumed by all-low unprotected in-session flow with clean primary-checkout integration | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The session that handed the change on | Refusal of writes from handing session while handed planner is alive remains enforced and lifts when closed/gone | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Ultra-light in-context planning | All-low unprotected changes use ultra-light `# Plan`, skip Plan Review, and satisfy Build Approval from Intent approval with no second stop | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Full planning and review | Any `middle`/`high` rating or protected surface opens a dedicated workspace, writes a full plan, requires Plan Review, and stops at Build Approval | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Plain-English gate overview generated from framework | `govkit framework gates` prints a visual flow and plain-English table of all 8 named gates, criteria/logic, decisions, and consequences from live policy | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 0 — Intent | Named `Intent` gate checks `# Intent` hash and approval state; covered by unified gate overview and evaluator tests | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 1 — Research | Named `Research` gate uses bounded read-volume budget and `min(risk, openness)` without `inline_max_files` | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 2 — Design Stop | Named `Planning` gate validates ultra-light vs full `# Plan`, ratings, and design asks | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 3 — Plan Review | Named `Plan Review` gate skips only for all-low unprotected (`reach = low`, no `localized` cutoff) and requires isolated review otherwise | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 4 — Pre-Build Stop | Named `Build Approval` gate accepts unchanged Intent approval on fast-path and requires owner sign-off otherwise | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 5 — Execution | Named `Execution` gate applies unified per-task mechanical checks + warm-context `Where: here` rule | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 6 — Delivery Review | Named `Verification` gate runs `deliver-check` and escalates on actual diff lines/hunks/files, protected surface, or risk | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 7 — Completion | Named `Completion` gate returns `auto-merge` on all-low unprotected passing delivery and `owner-accept` otherwise | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Mechanical floors cannot be bypassed | Protected prefixes and diff/hunk thresholds force isolated review regardless of low self-ratings | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Declarative gate config and human inspection | Gate policy lives in `govkit/config/gates.yaml` (fail-closed validation) and `govkit framework gates` renders live policy | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | Task runs in-context via warm-context declaration | Task passing mechanical checks (`<3` pending, `verify=command`, unprotected, `risk!=high`) with warm-context `Where: here` runs in-context | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | Task mechanically forced to fresh worker or loop | `>=3` pending tasks forces `loop`; non-command verify, protected files, `risk=high`, or non-warm task forces `worker` | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | Post-execution diff or risk escalates verification | Actual `git diff` exceeding line/hunk/file thresholds, unplanned/protected file, `risk>=middle`, or non-low warm anchor escalates Verification to isolated reviewer | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | The tasks of a change | Replaced by unified mechanical worker/loop forcing scenario verified in gates-core, plan, and loop tests | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | One small piece of work | Replaced by warm-context `Where: here` declaration scenario verified in gates-core, plan, and deliver tests | proof |
| unified-planner-and-fast-execution | Research is kept in one growing record | A question is asked | `govkit research <name> "<question>" --where "<paths>"` records the question, target paths, and concerns and dispatches a research worker directly | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Quick read-only checks inline | Planning session runs targeted lookups within the bounded read-volume budget without hitting a 3-file cap | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Broad audit or external sources | Broad sweeps, unknown-surface discovery, large reads, or external sources dispatch a research worker via `govkit research` | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Facts are needed | Replaced by broad audit / external sources scenario using bounded read-volume budget | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | The limit | Replaced by bounded read-volume budget (`planning.read_budget_lines` / `inline_read_budget`) without 3-file cap | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Too small to hand on | Replaced by quick read-only checks inline within the read-volume budget | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay inside the change branch; no push, publish, install, cross-project write, or Windows host action is taken during execution.

## Not included
- Ripping `# Plan` out of `change.md`, `deliver`, or `complete` (ultra-light `# Plan` preserves compatibility with much lower risk).
- Grouping post-review finding corrections into a single correction task instead of reopening multiple original tasks (filed as follow-up `group-post-review-finding-corrections-in-20261217`).
- Removing the owner's explicit `direct` change override.
- External non-plan worker hand-over (`general-hand-over`), scratch-run cleanup (`scratch-runs-leave-nothing`), or research completeness rules (`research-completeness`).
- Raising any byte limit in `govkit/text-limits.txt` (all kit-text edits will stay at or under existing limits).

## Parts affected
- `govkit/config/gates.yaml`: plain-English gate names, retire `localized`, add `inline_read_budget`, unified Execution checks, and Verification hunk/warm-anchor thresholds · used by: `gates-config.mjs`, `gates-core.mjs`, `framework-core.mjs`
- `govkit/bin/lib/gates-core.mjs`: own `isAllLowUnprotected`, `workspaceDecision`, `evaluateTaskExecution`, `countDiffHunks`, `evaluateGates`, `describeGates`, `formatGateTrace` · used by: `advance.mjs`, `action.mjs`, `action-core.mjs`, `deliver.mjs`, `deliver-core.mjs`, `complete.mjs`, `loop.mjs`, `framework-core.mjs`, `plan.mjs`
- `govkit/bin/lib/gates-config.mjs`: validate updated `gates.yaml` schema fail-closed · used by: `advance.mjs`, `complete.mjs`, `deliver.mjs`, `framework.mjs`
- `govkit/bin/lib/framework-core.mjs`: render visual gate flow and plain-English decision table from `describeGates` · used by: `framework.mjs`
- `govkit/bin/lib/framework.mjs`: pass live policy/descriptors into `framework-core.mjs` · used by: `govkit.mjs`
- `govkit/bin/lib/plan.mjs`: parse and validate structured warm-context `Where: here` anchor and ultra-light `# Plan` on all-low unprotected changes · used by: `action.mjs`, `advance.mjs`, `deliver.mjs`, `loop.mjs`, `hand.mjs`
- `govkit/bin/lib/advance.mjs`: use unified `isAllLowUnprotected`, `evaluateTaskExecution`, shared diff/hunk snapshot, and Intent-to-Build approval binding · used by: `govkit.mjs`
- `govkit/bin/lib/deliver.mjs`: compute diff hunks and warm-anchor flags in delivery snapshots and route `repairTasks` through unified Gate 5 · used by: `govkit.mjs`, `advance.mjs`
- `govkit/bin/lib/deliver-core.mjs`: remove early `same-context` bypass in `freshDecision` before Gate 6 escalation · used by: `deliver.mjs`
- `govkit/bin/lib/loop.mjs`: consume unified `evaluateTaskExecution` for worker/loop queueing and `Where: here` yield · used by: `govkit.mjs`, `advance.mjs`, `action.mjs`
- `govkit/bin/lib/complete.mjs`: share unified snapshot/fast-path evaluation with `advance.mjs` · used by: `govkit.mjs`
- `govkit/bin/lib/action-core.mjs`: align `nextUnit` and `followsOf` with unified Gate 5 and fast-path rules · used by: `action.mjs`
- `govkit/bin/lib/action.mjs`: use `workspaceDecision` at Intent approval and `open`, support `in-session` branch/draft flow, print bounded read-volume budget, and avoid archiving shared primary workspace · used by: `govkit.mjs`, `advance.mjs`
- `govkit/bin/lib/place-state.mjs`: support `in-session` primary-checkout branch creation with clean/default-branch guard and continuation binding · used by: `action.mjs`, `hand.mjs`
- `govkit/bin/lib/target.mjs`: resolve drafts, stage, and checkout safely when `change/<name>` is checked out in the primary worktree · used by: `action.mjs`, `hand.mjs`, `advance.mjs`, `govkit.mjs`
- `govkit/bin/lib/hand.mjs`: support lazy workspace creation when an `in-session` change later needs a worker/reviewer and expose single-position research hand-over · used by: `govkit.mjs`, `research.mjs`, `action.mjs`, `advance.mjs`
- `govkit/bin/lib/integrate.mjs`: make `cleanup` primary-checkout-safe (switch back to default branch and delete merged branch instead of `worktree remove --force`) · used by: `complete.mjs`, `govkit.mjs`
- `govkit/bin/govkit.mjs`: parse `govkit research <name> "<question>" --where "<paths>"` (reserving `list`/`show`), register in `named`/`writes`/`refuseWhilePlanner`, and update help text · used by: `bin/govkit`
- `govkit/bin/lib/research.mjs`: implement append-safe one-command research question creation, submission, and `hand --unit research` dispatch · used by: `govkit.mjs`
- `govkit/bin/lib/config.mjs`: add `planning.read_budget_lines` (default 400, legacy `read_limit` fallback) · used by: `models.mjs`, `action.mjs`
- `govkit/bin/lib/models.mjs`: pass bounded read-volume budget to `models-core.mjs` · used by: `action.mjs`
- `govkit/bin/lib/models-core.mjs`: format bounded read-volume budget line instead of 3-file cap · used by: `models.mjs`
- `govkit/rules/always.md`: update static rules for named gates, single-session ownership on all-low unprotected, and one-command research · used by: `render.mjs`, `AGENTS.md`
- `AGENTS.md`: regenerate managed static block from `govkit/rules/always.md` · used by: all sessions in this repository
- `govkit/rules/research.md`: replace 3-file cap wording with bounded read-volume budget and `govkit research` dispatch · used by: `planning.md`, `plan-review.md`, `worker.md`
- `govkit/rules/ratings.md`: align `Where: here` warm-context guidance and named gates · used by: `planning.md`, `plan-review.md`
- `govkit/cards/planning.md`: update named gates, ultra-light `# Plan`, single-session Intent flow, and `govkit research` · used by: `start planning`
- `govkit/cards/execute.md`: reference unified Gate 5 Execution rule and warm-context `Where: here` · used by: `start execute`
- `govkit/cards/plan-review.md`: use plain-English `Plan Review` gate name · used by: `start plan-review`
- `govkit/cards/delivery-review.md`: use plain-English `Verification` gate name and post-hoc diff escalation · used by: `start delivery-review`
- `govkit/cards/completion.md`: use plain-English `Completion` gate name · used by: `start completion`
- `govkit/records/change.md`: document structured warm-context `Where: here: <boundary>` and ultra-light `# Plan` guidance · used by: `record new plan`
- `govkit/records/items.md`: remove `localized` wording and use `Intent` gate name · used by: `record new item`
- `govkit/records/research.md`: note one-command `govkit research` dispatch alongside draft template · used by: `record new question`
- `govkit/text-limits.txt`: lower any shrunk limits via `node govkit/bin/text-limits.mjs --lower` (zero raises) · used by: `text-limits.mjs`, `npm test`
- `govkit/docs/ratings-policy.md`: update policy rationale for retiring `localized`, aligning on `reach = low`, named gates, and unified Execution/Verification · used by: project maintainers
- `govkit/docs/action-command.md`: document `govkit research <name> "<question>" --where "<paths>"`, `govkit framework gates` overview, and single-session Intent flow · used by: users and agents
- `govkit/docs/hand-over.md`: document single-session ownership on all-low unprotected, lazy workspace creation, and one-command research dispatch · used by: users and agents
- `tests/govkit/gates-core.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/advance.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/integrate.test.mjs`, `tests/govkit/research.test.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/complete-times.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/reviewed-approval-form.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/open.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`: focused unit and integration proofs for all changed behaviours and downstream fixtures · used by: `npm test` and slow-lane proofs
- Evidence read: research reports `#389`, `#390`, `#391`, `#392`, `#393` (drafts 1–4) and live `govkit/config/gates.yaml` and `govkit/docs/placement.md`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Gate policy & evaluator | `govkit/config/gates.yaml`, `gates-core.mjs`, `gates-config.mjs` | Plain-English gate names (`Intent`..`Completion`), retire `localized`, add `isAllLowUnprotected`, `workspaceDecision`, `evaluateTaskExecution`, `countDiffHunks`, `inline_read_budget`, `describeGates` |
| Gate overview CLI | `framework-core.mjs`, `framework.mjs` | Generate visual gate flow and plain-English criteria/decision/consequences table directly from `describeGates(config)` |
| Plan, advance, deliver, loop, complete | `plan.mjs`, `advance.mjs`, `deliver.mjs`, `deliver-core.mjs`, `loop.mjs`, `complete.mjs`, `action-core.mjs` | Structured `Where: here: <boundary>` validation, ultra-light `# Plan`, unified Gate 5 across initial and repair tasks, Gate 6 hunk/line/file escalation without early `freshDecision` bypass |
| Single-session workspace & cleanup | `action.mjs`, `place-state.mjs`, `target.mjs`, `hand.mjs`, `integrate.mjs` | Mechanical Intent workspace decision (`in-session` vs `dedicated`), primary-checkout clean branch flow, lazy workspace on hand-over, primary-checkout-safe cleanup |
| Research CLI & budget | `govkit.mjs`, `research.mjs`, `config.mjs`, `models.mjs`, `models-core.mjs` | One-command `govkit research <name> "<question>" --where "<paths>"` via draft+submit+hand; replace 3-file cap with `planning.read_budget_lines` |
| Kit text & docs | `govkit/rules/*`, `govkit/cards/*`, `govkit/records/*`, `AGENTS.md`, `govkit/docs/*` | Plain-English gate names, single-session ownership, unified Execution/Research rules within `text-limits.txt` budgets; updated policy/user docs |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/always.md` | remove | Gates 0–7 in `govkit/config/gates.yaml` govern stops: the owner stops only at due Gates 0, 2, 4, or 7; advance work with `govkit advance <name>`. | always-on | Replaced with plain-English gate names (`Intent`, `Planning`, `Build Approval`, `Completion`) |
| `govkit/rules/always.md` | add | Named gates (`Intent`..`Completion`) in `gates.yaml` govern stops; advance with `govkit advance <name>`. | always-on | States always-on gate stop rule using plain-English gate names within byte budget |
| `govkit/rules/always.md` | remove | One planner owns the change through the end. Intake names the planner to the owner and writes nothing more for the change, keeping it only when the host cannot start a planner. | always-on | Superseded by single-session ownership for all-low unprotected changes |
| `govkit/rules/always.md` | add | One session owns a change: all-low unprotected work stays in the initial session; other work opens a workspace planner, and the handing session writes no more while it lives. | always-on | States always-on ownership rule matching updated `sessions` R8/R9 |
| `govkit/rules/research.md` | remove | Before handing on, read only sources named by the request or records, within the limit printed at planning. Read within that limit yourself when it is cheaper to do so; answer a question only the planner can judge in a note that says why. | rule | Replaces arbitrary file-count cap wording with bounded read-volume budget |
| `govkit/rules/research.md` | add | After planning scope, run targeted lookups inline within the read-volume budget (`rg`, `git log`, `wc -l`, line ranges); hand broad sweeps, large reads, or external sources to `govkit research`; put planner-only judgment in a note. | rule | Shared policy across planning and review for bounded read-volume research (R4) |
| `govkit/rules/ratings.md` | remove | A small, bounded, low-risk edit can be done and checked in one pass, on named lines or files, with mistakes easy to see and undo and no effect on data, money, security or outside people. Keep a task with the planner only if it meets that test and costs less there; explain the choice on its Where line. | rule | Superseded by unified Gate 5 Execution rule and warm-context `Where: here` anchor |
| `govkit/rules/ratings.md` | add | Keep a task in-context (`Where: here: <boundary>`) only when Execution checks pass (`<3` pending, command proof, unprotected, non-high risk) and the exact edit boundary is warm in context. | rule | Shared judgment criteria across planning and review matching `execution` R1 |
| `govkit/cards/planning.md` | remove | When Gate 1 requires a research worker, hand each question to a fresh worker (`govkit hand <name> --unit research`); otherwise answer inline. | card step | Replaced with one-command `govkit research` and bounded read-volume rule |
| `govkit/cards/planning.md` | add | For broad sweeps, large reads, or external sources, run `govkit research <name> "<q>" --where "<paths>"`; keep targeted lookups inline. | card step | Single-action step instruction on planning card matching `research` R2/R4 |
| `govkit/cards/planning.md` | remove | Gates 2–5 evaluate mechanically from `govkit/config/gates.yaml`, auto-skipping `none`/`skip` gates and dispatching review or execution when due. | card step | Uses numeric-only gate references instead of plain-English names |
| `govkit/cards/planning.md` | add | `Planning`, `Plan Review`, `Build Approval`, and `Execution` evaluate from `gates.yaml`, skipping review on all-low unprotected work. | card step | Single-action step wording with plain-English gate names |
| `govkit/cards/execute.md` | remove | Run the loop for worker tasks; do a `Where: here` task here. On re-entry by `delivery corrected`, the planner makes a fix | card step | Did not reflect unified Gate 5 rule for initial and post-review tasks |
| `govkit/cards/execute.md` | add | Follow `Execution` (`gates.yaml`) for initial and repair tasks: run `loop`/`worker` when forced, or warm `Where: here`. | card step | Single-action execution step aligned with unified Gate 5 rule |
| `govkit/cards/plan-review.md` | remove | Check the whole plan at Gate 3 before anything is built: capabilities, items, research, meaning and tasks, read together, before or after owner | card purpose | Uses numeric-only `Gate 3` |
| `govkit/cards/plan-review.md` | add | Check the whole plan at `Plan Review` (Gate 3) before building: capabilities, items, research, meaning and tasks read together. | card purpose | Uses plain-English gate name within byte budget |
| `govkit/cards/delivery-review.md` | remove | Check what was built at Gate 6 against `change.md` and the evidence, task by task. | card purpose | Uses numeric-only `Gate 6` |
| `govkit/cards/delivery-review.md` | add | Check what was built at `Verification` (Gate 6) against `change.md`, diff limits, and proofs. | card purpose | Uses plain-English gate name and post-hoc diff escalation |
| `govkit/cards/completion.md` | remove | Complete Gate 7: obtain owner acceptance when `owner-accept` is due, then | card purpose | Uses numeric-only `Gate 7` |
| `govkit/cards/completion.md` | add | Complete `Completion` (Gate 7): get owner acceptance when due, then | card purpose | Uses plain-English gate name |
| `govkit/records/change.md` | remove | Where: `a worker`, or `here: <reason>`. | template | Free-text reason lacks structured warm-context boundary |
| `govkit/records/change.md` | add | Where: `a worker`, or `here: <spots & transform>`. | template | Template field instruction for structured warm-context `Where: here` anchor |
| `govkit/records/items.md` | remove | Optional. Owner priority or ordering note for Gate 0. | template | Uses numeric-only `Gate 0` |
| `govkit/records/items.md` | add | Optional. Owner priority or ordering note for `Intent`. | template | Uses plain-English gate name in template |
| `govkit/records/research.md` | remove | Repository surfaces, project evidence, and any outside sources needed for this question (rule `research`). Prefer current primary sources. | template | Tightened to include one-command `govkit research` dispatch within byte budget |
| `govkit/records/research.md` | add | Surfaces, evidence, and outside sources needed (rule `research`), or dispatch directly via `govkit research <name> "<q>" --where "<paths>"`. | template | Template note pointing to one-command research dispatch |

## Research relied on
- `#389`: Confirmed that keeping `# Plan` ultra-light (rather than removing `# Plan`) preserves existing verification/completion proof seams while gate policy and evaluator must be updated together.
- `#390` (draft report 1): Mapped `localized`, `gates.yaml`, `gates-core.mjs`, `advance.mjs`, `deliver*.mjs`, `complete.mjs`, `loop.mjs`, `plan.mjs`, `framework-core.mjs`, and open follow-ups `unify-the-in-context-vs-fresh-worker-exe-20261217` and `render-a-visual-gate-flow-and-plain-engl-20261217`.
- `#391` (draft report 2): Mapped `action.mjs`, `place-state.mjs`, `target.mjs`, `hand.mjs`, `integrate.mjs`, `govkit.mjs` ownership/refusal seams, and identified the primary-checkout `git worktree remove --force` cleanup hazard and shared-workspace archival risk.
- `#392` (draft report 3): Mapped `govkit.mjs` research CLI parsing, `record-cmd.mjs`/`hand.mjs` reuse for one-command dispatch, dual 3-file caps (`gates.yaml` `inline_max_files` + `config.mjs` `planning.read_limit`), and all six taken-up follow-ups.
- `#393` (draft report 4, stopped at budget): Inventoried current capability requirements, kit-text references, 0-byte headroom across `govkit/text-limits.txt`, and candidate fast/slow test pins.

## Tasks

### Tests
- Gate policy schema, plain-English names, retiring `localized`, `isAllLowUnprotected`, `workspaceDecision`, unified Gate 5 `evaluateTaskExecution`, `countDiffHunks`, Gate 6 post-hoc escalation, and `describeGates` · regression in core gate routing or safety floors · pure in-process unit tests in `tests/govkit/gates-core.test.mjs` · Task 1
- Visual gate flow and plain-English decision table rendered from `describeGates` · regression in `govkit framework gates` output · unit tests in `tests/govkit/framework.test.mjs` · Task 2
- Structured warm-context `Where: here` validation and ultra-light `# Plan` acceptance · regression in plan validation or task fingerprinting · unit tests in `tests/govkit/plan.test.mjs` · Task 3
- Fast-path Intent-to-Build approval binding, Gate 5 dispatch, and Gate 6 hunk/warm-anchor escalation in `advance` and `complete` · regression in gate orchestration · unit tests in `tests/govkit/advance.test.mjs` · Task 4
- Delivery post-hoc diff hunk and warm-anchor escalation without early `freshDecision` bypass · regression in delivery verification · real-repo tests in `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs` (needed for git diff/delivery lifecycle) · Task 5
- Unified Gate 5 queueing/yield for initial and repair tasks in `loop.mjs` · regression in loop scheduling or repair routing · unit and integration tests in `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs` · Task 6
- Primary-checkout-safe `in-session` branch creation and `integrate.mjs` cleanup · regression in worktree/primary-checkout safety · unit tests in `tests/govkit/integrate.test.mjs` · Task 7
- Single Intent-phase workspace decision (`in-session` vs `dedicated`) and end-to-end in-session merge · regression in session ownership or completion · real-repo tests in `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/open.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs` · Task 8
- Lazy workspace creation, explicit `--unit planning` write refusal, and non-archival of shared primary workspace · regression in hand-over/workspace isolation · real-repo tests in `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-end.test.mjs` · Task 9
- One-command `govkit research <name> "<question>" --where "<paths>"` dispatch, `list`/`show` collision safety, and ownership guards · regression in research CLI · unit tests in `tests/govkit/research.test.mjs` · Task 10
- Bounded read-volume budget (`planning.read_budget_lines`) and legacy `read_limit` compatibility · regression in config/start output · unit tests in `tests/govkit/models.test.mjs`, `tests/govkit/start-inputs.test.mjs` · Task 11
- Rendered kit-text cards, static block regeneration, and exact `govkit/text-limits.txt` compliance (zero raises) · regression in card rendering or byte budgets · `node govkit/bin/text-limits.mjs` and `tests/govkit/render.test.mjs`, `tests/govkit/record.test.mjs` · Tasks 12–14
- Downstream test fixture alignment across fast and slow test suites · broken fixtures from tightened `Where: here`, retired `localized`, or renamed gates · `npm test` plus affected slow-lane files · Task 16

### Documentation
- `govkit/docs/ratings-policy.md` · project maintainers · policy/context · explain retiring `localized`, aligning fast-path gates on `reach = low`, plain-English gate names, and unified Execution/Verification escalation · Task 15
- `govkit/docs/action-command.md` · users and agents · user doc · document `govkit research <name> "<question>" --where "<paths>"`, plain-English `govkit framework gates` overview, and single-session Intent flow · Task 15
- `govkit/docs/hand-over.md` · users and agents · user doc · document single-session ownership on all-low unprotected changes, lazy workspace creation, and one-command research dispatch · Task 15

### 1. Update `gates.yaml` policy schema and pure `gates-core.mjs` / `gates-config.mjs` evaluator
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; A session that plans reads little of the repository itself
Write: `govkit/config/gates.yaml`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `tests/govkit/gates-core.test.mjs`
Read: `govkit/bin/lib/advance.mjs`
Verify: command
Actions: none
- 1.1 `govkit/config/gates.yaml`: rename Gates 0–7 with plain-English names (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`), remove `thresholds.localized`, replace `thresholds.research.inline_max_files` with `inline_read_budget` (`max_lines: 400`, `tools`, `inline_max_min_risk_openness: low`), update `thresholds.execution` (removing file-count cutoffs, keeping `loop_min_tasks: 3`, `in_context_verify: command`, `in_context_require_unprotected: true`), and add `in_context_max_hunks: 3`, `worker_max_hunks: 12`, `isolate_on_middle_risk: true`, `isolate_on_non_low_warm_anchor: true` under `thresholds.diff_isolation` while keeping all `protected_surfaces.prefixes`.
- 1.2 `govkit/bin/lib/gates-core.mjs`: remove `localized` from parser, ratchet, evaluator, and trace; export `isAllLowUnprotected`, `workspaceDecision`, `evaluateTaskExecution`, `countDiffHunks`, and `describeGates(config)`; align Gate 3 skip, Gate 4 Intent-approval satisfaction, and Gate 7 auto-merge on `isAllLowUnprotected`; evaluate Gate 1 from `inline_read_budget` + `min(risk, openness)` and broad-sweep flag; evaluate Gate 5 per-task mechanically + warm-context anchor; evaluate Gate 6 with lines/hunks/files, unplanned/protected, `risk >= middle`, and non-low warm anchor.
- 1.3 `govkit/bin/lib/gates-config.mjs`: validate the updated `gates.yaml` schema fail-closed.
- 1.4 `tests/govkit/gates-core.test.mjs`: verify red first, then test retired `localized`, `isAllLowUnprotected`, `workspaceDecision`, `evaluateTaskExecution`, `countDiffHunks`, Gate 6 escalation, and Gate 1 read-volume budget.
Proof: `node --test tests/govkit/gates-core.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: owns core gate policy schema, pure evaluator, hunk parser, and descriptors

### 2. Generate visual gate flow and plain-English decision table in `govkit framework gates`
Realizes: The ratings decide which steps are done
Write: `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`, `tests/govkit/framework.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/config/gates.yaml`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/framework-core.mjs`: render a visual gate flow and plain-English decision table (gate name, criteria & logic from live config, decision, consequences) directly from `describeGates(config)`.
- 2.2 `govkit/bin/lib/framework.mjs`: pass trusted config and descriptors into `framework-core.mjs`.
- 2.3 `tests/govkit/framework.test.mjs`: verify red first, then test visual gate flow and plain-English gate overview output from `govkit framework gates`.
Proof: `node --test tests/govkit/framework.test.mjs` passes with 0 failures.
Where: a worker

### 3. Add structured warm-context `Where: here` and ultra-light `# Plan` validation in `plan.mjs` and `action-core.mjs`
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action-core.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/config/gates.yaml`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: parse and validate structured warm-context `Where: here: <boundary>` (including it in `assignmentOf` and task fingerprints), allow valid `Where: here` on fast-path tasks when mechanical checks pass, and accept ultra-light `# Plan` (brief meaning + task/proof) when `isAllLowUnprotected` holds.
- 3.2 `govkit/bin/lib/action-core.mjs`: align `nextUnit` and `followsOf` with `evaluateTaskExecution` and `isAllLowUnprotected`.
- 3.3 `tests/govkit/plan.test.mjs`: test structured warm-context `Where: here` validation, ultra-light `# Plan` acceptance, and rejection of mechanical floor violations.
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker

### 4. Wire unified Gate 5/6, diff hunks, and Intent-to-Build binding into `advance.mjs` and `complete.mjs`
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/advance.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/advance.mjs`: replace divergent `simple` / fabricated `planReview` logic with `isAllLowUnprotected` and unchanged Intent-hash approval binding for Gate 4; compute `diffHunks`, `hasWorker`, `mixedAuthorship`, and `usedWarmAnchor` in the shared snapshot; route Gate 5 through `evaluateTaskExecution`.
- 4.2 `govkit/bin/lib/complete.mjs`: align `evaluateCompletionGates` with the shared `isAllLowUnprotected` and diff/hunk snapshot logic.
- 4.3 `tests/govkit/advance.test.mjs`: test ultra-light fast-path Intent-to-Build approval binding, Gate 5 dispatch, and Gate 6 hunk/warm-anchor escalation.
Proof: `node --test tests/govkit/advance.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: aligns gate snapshots and approval binding across advance and completion

### 5. Wire post-hoc diff hunk escalation and repair-task Gate 5 into `deliver.mjs` and `deliver-core.mjs`
Realizes: Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/advance.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/deliver.mjs`: compute `diffHunks` and `usedWarmAnchor` in delivery snapshots and route `repairTasks` through `evaluateTaskExecution`.
- 5.2 `govkit/bin/lib/deliver-core.mjs`: remove the early `same-context` return in `freshDecision` so post-hoc Gate 6 escalation always runs.
- 5.3 `tests/govkit-slow/deliver.test.mjs`: test post-hoc diff hunk and warm-anchor escalation in `deliverCheck`.
- 5.4 `tests/govkit-slow/delivery-gates.test.mjs`: test Gate 6 escalation and `freshDecision` without early bypass.
Proof: `node --test tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker

### 6. Wire unified Gate 5 queueing and yield into `loop.mjs`
Realizes: Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/loop.mjs`: consume `evaluateTaskExecution` for worker/loop queueing and `Where: here` yield instead of raw `^here\b` regex checks.
- 6.2 `tests/govkit/loop.test.mjs`: test unified Gate 5 queueing/yield for initial and repair tasks.
- 6.3 `tests/govkit/loop-integration.test.mjs`: update loop integration fixture for structured `Where: here: <boundary>`.
- 6.4 `tests/govkit-slow/hand-rereview.test.mjs`: verify repair task routing uses unified Gate 5.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit-slow/hand-rereview.test.mjs` passes with 0 failures.
Where: a worker

### 7. Implement primary-checkout-safe `in-session` place state, target resolution, and integration cleanup
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Write: `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/target.mjs`, `govkit/bin/lib/integrate.mjs`, `tests/govkit/integrate.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/session.mjs`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/place-state.mjs`: add `makeInSessionPlace` that verifies clean primary checkout on default branch, creates and checks out `change/<name>` in place, updates `.govkit/drafts/plan-<name>/.start.json` (`stage: 'meaning'`, `inSession: true`) without copying/deleting the same directory, and binds place token + continuation (`bindContinuation`).
- 7.2 `govkit/bin/lib/target.mjs`: ensure `stageOf`, `changeFolder`, `planCheckout`, and `draftDir` handle `change/<name>` checked out in the primary worktree cleanly.
- 7.3 `govkit/bin/lib/integrate.mjs`: make `cleanup` detect primary-checkout `change/<name>` and safely switch back to fast-forwarded default branch + delete the merged change branch (never running `git worktree remove --force` on the primary checkout, and keeping + reporting if dirty).
- 7.4 `tests/govkit/integrate.test.mjs`: test primary-checkout-safe cleanup (clean switch back to default + branch delete; dirty tree refusal without data loss).
Proof: `node --test tests/govkit/integrate.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: handles git worktree/primary-checkout safety and branch cleanup

### 8. Wire single Intent-phase workspace decision into `action.mjs` and verify Intent/open/merge flows
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Write: `govkit/bin/lib/action.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/open.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/integrate.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/action.mjs`: call `workspaceDecision` at `intent approved and planning` and `open` so all-low unprotected changes use `makeInSessionPlace` (no second planner or workspace), while `middle`/`high` or protected changes use dedicated `makePlace` + `startPlanner`; ensure terminal cleanup never archives a shared primary workspace.
- 8.2 `tests/govkit-slow/action-intent.test.mjs`: test all-low unprotected staying in initial session vs `middle`/`high`/protected opening dedicated workspace.
- 8.3 `tests/govkit-slow/open.test.mjs`: test opening a wanted item with all-low unprotected vs higher-rated/protected ratings.
- 8.4 `tests/govkit-slow/complete-merge.test.mjs`: test end-to-end completion/merge for an all-low unprotected in-session change.
Proof: `node --test tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs tests/govkit-slow/complete-merge.test.mjs` passes with 0 failures.
Where: a worker

### 9. Wire lazy workspace creation and ownership refusal into `hand.mjs`
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Write: `govkit/bin/lib/hand.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/launch.mjs`
Verify: command
Actions: none
- 9.1 `govkit/bin/lib/hand.mjs`: apply `workspaceDecision` in `handPlannerFor`, create a workspace lazily when an `in-session` change later hands off a worker or isolated reviewer, and preserve explicit `--unit planning` hand-over + `refuseWhilePlanner` write refusal and host-without-workspaces fallbacks.
- 9.2 `tests/govkit-slow/hand-packets.test.mjs`: test lazy workspace creation, explicit `--unit planning` hand-over write refusal, and Phase 1 research in primary checkout.
- 9.3 `tests/govkit-slow/hand-end.test.mjs`: test terminal session cleanup does not archive shared primary workspace.
Proof: `node --test tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-end.test.mjs` passes with 0 failures.
Where: a worker

### 10. Add one-command `govkit research <name> "<question>" --where "<paths>"` dispatch
Realizes: Research is kept in one growing record
Write: `govkit/bin/govkit.mjs`, `govkit/bin/lib/research.mjs`, `tests/govkit/research.test.mjs`
Read: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/records/research.md`
Verify: command
Actions: none
- 10.1 `govkit/bin/lib/research.mjs`: add `dispatchResearch(ctx, args)` that builds a valid `research.question` entry from `<name>`, `<question>`, `--where`, optional `--concerns`/`--budget`, appends safely to `research.question.md` preserving existing entries/receipts, validates/submits via `recordSubmit`, and invokes `hand` (`--unit research --questions <pos>`, forwarding `--wait`/`--timeout`) with clear recovery output if launch fails or is uncertain.
- 10.2 `govkit/bin/govkit.mjs`: parse `govkit research <name> "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>]` while keeping `list` and `show` reserved and unchanged; include research dispatch in `named`, `writes`, `checkIntakeCaller`, and `refuseWhilePlanner`; update CLI usage/help text.
- 10.3 `tests/govkit/research.test.mjs`: verify red first, then test one-command dispatch (question appended, submitted, handed at exact position, `list`/`show` preserved, ownership/refusal enforced, failure recovery).
Proof: `node --test tests/govkit/research.test.mjs` passes with 0 failures.
Where: a worker

### 11. Replace 3-file cap with bounded read-volume budget in config and planning start output
Realizes: A session that plans reads little of the repository itself
Write: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/models-core.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/config/gates.yaml`
Verify: command
Actions: none
- 11.1 `govkit/bin/lib/config.mjs`: add `planning.read_budget_lines` (default `400`) and accept legacy `planning.read_limit` without error.
- 11.2 `govkit/bin/lib/models.mjs`: pass `readBudgetLines` from config to `models-core.mjs`.
- 11.3 `govkit/bin/lib/models-core.mjs`: replace the 3-file cap line with a bounded read-volume budget line naming `rg`, `git log`, `wc -l`, targeted line-range reads, and `govkit research <name> "<question>" --where "<paths>"`.
- 11.4 `tests/govkit/models.test.mjs`: test bounded read-volume budget formatting and legacy `planning.read_limit` compatibility.
- 11.5 `tests/govkit/start-inputs.test.mjs`: update planning start assertions for read-volume budget and research dispatch hint.
Proof: `node --test tests/govkit/models.test.mjs tests/govkit/start-inputs.test.mjs` passes with 0 failures.
Where: a worker

### 12. Update kit-text rules and regenerate `AGENTS.md` static block within byte limits
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; A session that plans reads little of the repository itself
Write: `govkit/rules/always.md`, `govkit/rules/research.md`, `govkit/rules/ratings.md`, `AGENTS.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/bin/render.mjs`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 12.1 `govkit/rules/always.md`: update named gates and single-session ownership rules within the existing byte limit.
- 12.2 `AGENTS.md`: regenerate only the managed static block using `node govkit/bin/render.mjs --static`.
- 12.3 `govkit/rules/research.md`: update to bounded read-volume budget and `govkit research` dispatch within the existing byte limit.
- 12.4 `govkit/rules/ratings.md`: update `Where: here` warm-context guidance and named gates within the existing byte limit.
- 12.5 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so every rule and rendered block matches its exact byte size with zero raises.
Proof: `node govkit/bin/text-limits.mjs` passes with 0 limit raises.
Where: a worker
Profile: high.planner: final wording for kit rules within exact zero-headroom byte limits

### 13. Update kit-text cards within byte limits
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; Research is kept in one growing record; A session that plans reads little of the repository itself
Write: `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/text-limits.txt`, `tests/govkit/render.test.mjs`
Read: `govkit/docs/placement.md`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 13.1 `govkit/cards/planning.md`: update named gates, ultra-light `# Plan`, single-session Intent flow, and `govkit research` within the existing byte limit.
- 13.2 `govkit/cards/execute.md`: update to unified Gate 5 Execution rule for initial and repair tasks within the existing byte limit.
- 13.3 `govkit/cards/plan-review.md`: update to plain-English `Plan Review` gate name within the existing byte limit.
- 13.4 `govkit/cards/delivery-review.md`: update to plain-English `Verification` gate name and post-hoc diff escalation within the existing byte limit.
- 13.5 `govkit/cards/completion.md`: update to plain-English `Completion` gate name within the existing byte limit.
- 13.6 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` with zero raises.
- 13.7 `tests/govkit/render.test.mjs`: update rendered card assertions for unified execute/planning wording.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/render.test.mjs` passes with 0 failures and 0 limit raises.
Where: a worker
Profile: high.planner: final wording for kit cards within exact zero-headroom byte limits

### 14. Update kit-text record templates within byte limits
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; Research is kept in one growing record
Write: `govkit/records/change.md`, `govkit/records/items.md`, `govkit/records/research.md`, `govkit/text-limits.txt`, `tests/govkit/record.test.mjs`
Read: `govkit/docs/placement.md`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 14.1 `govkit/records/change.md`: update `Where:` instruction to structured warm-context boundary within the existing byte limit.
- 14.2 `govkit/records/items.md`: update Gate 0 wording to `Intent` and remove `localized` within the existing byte limit.
- 14.3 `govkit/records/research.md`: note `govkit research <name> "<question>" --where "<paths>"` within the existing byte limit.
- 14.4 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` with zero raises.
- 14.5 `tests/govkit/record.test.mjs`: update record template assertions if affected by wording tightening.
Proof: `node govkit/bin/text-limits.mjs && node --test tests/govkit/record.test.mjs` passes with 0 failures and 0 limit raises.
Where: a worker
Profile: high.planner: final wording for kit record templates within exact zero-headroom byte limits

### 15. Update policy and user documentation
Realizes: The ratings decide which steps are done; A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; Research is kept in one growing record; A session that plans reads little of the repository itself
Write: `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`
Read: `govkit/config/gates.yaml`, `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/research.mjs`, `govkit/standards/documentation.md`
Verify: observation
Actions: none
- 15.1 `govkit/docs/ratings-policy.md`: update policy rationale for retiring `localized`, aligning fast-path gates on `reach = low`, plain-English gate names, and unified Execution/Verification escalation.
- 15.2 `govkit/docs/action-command.md`: document `govkit research <name> "<question>" --where "<paths>"`, plain-English `govkit framework gates`, and single-session Intent flow.
- 15.3 `govkit/docs/hand-over.md`: document single-session ownership on all-low unprotected changes, lazy workspace creation, and one-command research dispatch.
Proof: All three documents match the implemented `gates.yaml`, `framework-core.mjs`, `research.mjs`, and `hand.mjs` contracts with no stale `localized` or 3-file cap claims.
Where: a worker
Profile: high.planner: final wording for policy and user documentation

### 16. Align downstream test fixtures and verify full fast suite and affected slow-lane tests
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; Research is kept in one growing record; A session that plans reads little of the repository itself
Write: `tests/govkit/check-route.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/complete-times.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/reviewed-approval-form.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`
Verify: command
Actions: none
- 16.1 `tests/govkit/check-route.test.mjs`: align fixtures with structured `Where: here` and named gate outputs.
- 16.2 `tests/govkit/loop-cli.test.mjs`: align `Where: here` fixture with structured warm-context boundary.
- 16.3 `tests/govkit/complete-times.test.mjs`: align simple-work fixture with all-low unprotected rule.
- 16.4 `tests/govkit/delivery-results.test.mjs`: align `Where: here` fixture with structured warm-context boundary.
- 16.5 `tests/govkit/reviewed-approval-form.test.mjs`: align fixture with updated gate/review form.
- 16.6 `tests/govkit-slow/action-corrections.test.mjs`: align fixture with updated fast-path and `Where: here` rules.
- 16.7 `tests/govkit-slow/hand-return.test.mjs`: align research/planner hand fixture with updated Intent workspace decision.
Proof: `npm test && node --test tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs tests/govkit-slow/open.test.mjs tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-end.test.mjs tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-return.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: aligns downstream fixtures across fast and slow suites without weakening assertions
