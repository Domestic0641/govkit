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
- Retires `localized` file/task-count cutoffs and aligns workspace creation, ultra-light `# Plan`, Plan Review skip, Build Approval satisfaction from Intent, and Completion auto-merge eligibility on one predicate (`risk = low`, `openness = low`, `reach = low`, known unprotected scope) in `govkit/config/gates.yaml` and `govkit/bin/lib/gates-core.mjs`, while keeping manual confirmation, waivers, text-limit raises, open findings, current proof, and HEAD equality as independent Gate 7 vetoes.
- Names all eight gates in plain English (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`) and makes `govkit framework gates` generate a visual flow and plain-English decision table directly from live policy and evaluator descriptors.
- Keeps the initial session as active planner/executor without spawning a second planner session or Paseo workspace for all-low unprotected changes while isolating the Git branch in `.govkit/worktrees/<name>` (and defensively guarding `place-state.mjs` `removePlace` so it never deletes the primary checkout), eliminating primary-checkout data-loss and offline default-branch hazards while still creating a Paseo workspace lazily if a worker or isolated review is later needed.
- Unifies Gate 5 (`Execution`) into one per-task rule across `advance`, `hand-core`, `loop`, `deliver`, and `action-core` (for initial and reopened repair tasks, invalidating stale warm anchors on reopening), extracts one shared `gate-snapshot.mjs` diff/hunk/evidence collector for `advance`, `deliver`, and `complete`, and wires Gate 6 (`Verification`) post-hoc diff hunk/line/file escalation to actual idempotent isolated reviewer dispatch and merge blocking.
- Adds one-command `govkit research <name> "<question>" --where "<paths>"` wrapping existing draft/submit/hand machinery, unifies the bounded read-volume budget under one `effectiveReadBudget` source (`gates.yaml` default + optional `govkit.yaml` override) fed into `start planning`, Gate 1, and `framework gates`, and updates kit-text cards/rules/templates (zero limit raises) and docs (including `install-and-update.md`).
- Leaves out ripping `# Plan` out of `change.md`/`deliver`/`complete`, grouping post-review findings into a single correction task, removing the owner's `direct` override, and unrelated queued items (`general-hand-over`, `scratch-runs-leave-nothing`, `research-completeness`).

## Decisions

### Isolated Git worktree without a second host workspace for `in-session` changes (revises primary-checkout choice)
- **Choice:** For all-low unprotected changes (`workspaceDecision === 'in-session'`), create the isolated Git worktree `.govkit/worktrees/<name>` on `change/<name>` while keeping the **initial session** as the active planner/executor with **no second Paseo workspace and no second planner session** (`inSession: true` in `.start.json`, continuation bound to the initial session). Defensively guard `place-state.mjs` `removePlace` so it refuses to `rmSync` or remove the primary checkout (`path === primaryRepo`) under any failure, withdrawal, or dirty-cleanup path. If a worker or isolated review is later required, `hand.mjs` ensures a Paseo workspace lazily for that worktree.
- **Why:** Eliminates both the primary-checkout recursive-deletion hazard (`place-state.mjs:267–270`) and offline default-branch resolution failure (`git-store.mjs:317–330` rejecting `change/*` in primary checkout without `origin/HEAD`), while still delivering zero cold-start planner/workspace overhead for all-low unprotected work.
- **Rejected:** Checking out `change/<name>` directly in the primary checkout (which risks unrelated primary-checkout files on rollback/withdrawal and breaks offline default-branch resolution).

### Explicit unprotected-Intent proof and monotonic late escalation
- **Choice:** `workspaceDecision(snapshot, config)` in `gates-core.mjs` fails closed to `dedicated` unless `declaredPaths` is explicitly provided and non-empty, every declared path is outside `protected_surfaces.prefixes` (`govkit/`, `bin/govkit`, `.github/`, `capabilities/`, `AGENTS.md`, `govkit.yaml`, `govkit/config/gates.yaml`), `capabilityDeltas` is empty, and all three ratings are `low`. If a late protected write (even with no capability delta) or rating rise occurs after Intent, the monotonic ratchet flips `isAllLowUnprotected` to `false`: `action.mjs` and `advance.mjs` MUST NOT preserve a raised short plan—full `# Plan`, isolated Plan Review (Gate 3), explicit Build Approval (Gate 4), and a dedicated workspace/planner are required before further execution.
- **Why:** Prevents unknown scope at intake or mid-flight scope/rating growth from slipping through the fast path without required planning, review, and owner approval.
- **Rejected:** Treating absent paths at Intent as unprotected or allowing a raised short plan to skip full planning/review.

### Independent Gate 7 auto-merge vetoes and no-review minimum evidence
- **Choice:** `isAllLowUnprotected` is necessary but never sufficient for Gate 7 `auto-merge`: manual `owner`-confirmed scenarios, waivers, text-limit raises, open findings, missing/stale/failed proof, or HEAD drift remain independent hard vetoes forcing `owner-accept` (fixing `action.mjs:1113` so simple path never suppresses the acceptance stop). On the Gate 3 `none` (no plan-review) path, ultra-light `# Plan` MUST include approved `# Intent` hash, `## Executive summary`, `## How each scenario is shown`, `## Parts affected`, and `## Tasks` (`Realizes`, `Write`, `Verify: command`, `Actions`, `Proof`, `Where`); committed `# Plan` at opening/approval commit serves as baseline (no fabricated `planReview` or inferred delivery), and `deliver-check` MUST record an actual ledger entry with current task proofs, project check, scenario confirmation, and intent-fit check against `# Intent` hash.
- **Why:** Preserves `capabilities/completion.md` vetoes and `capabilities/review.md` R1 evidence guarantees on the fast path without fake review records.
- **Rejected:** Inferring delivery/review from low ratings or letting `simple` bypass manual-scenario/waiver/limit-raise acceptance stops.

### Unified Gate 5 admission across `hand-core`, `loop`, `advance`, and reopened-finding warm-anchor invalidation
- **Choice:** Route `advance.mjs`, `hand-core.mjs` (task admission), `loop.mjs` (serial worker loop per `execution` R7 + `Where: here` yield), `deliver.mjs` (`repairTasks`), and `action-core.mjs` (`nextUnit`) through ONE pure `evaluateTaskExecution(snapshot, config)` in `gates-core.mjs`: `>= 3` pending tasks -> `loop`; else `verify !== 'command'`, protected surface, or `risk === 'high'` -> `worker`; else valid structured warm-context `Where: here: <boundary>` -> `in-context`; else `worker`. An initial-plan `Where: here` anchor is bound to that plan commit and is NOT valid warmth after a finding reopens the task: reopened tasks default to `worker` unless a fresh warm-context boundary is recorded after reading the finding, and `hand-core.mjs` admits any task whose effective Gate 5 decision is `worker`/`loop` even if its original plan line said `Where: here`.
- **Why:** Prevents `hand-core.mjs:115,225` from rejecting reopened tasks forced to a worker and prevents stale initial-plan anchors from masquerading as current warmth.
- **Rejected:** Checking `^here\b` separately in `hand-core.mjs`/`loop.mjs` or reusing stale initial-plan warm anchors on reopened findings.

### Shared `gate-snapshot.mjs` diff/hunk collector and wired Gate 6 isolated dispatch
- **Choice:** Extract ONE shared collector `new: govkit/bin/lib/gate-snapshot.mjs` (Code Design rules 1, 4, 6) owning git diff lines, deterministic hunk counts (`countDiffHunks` in `gates-core.mjs`), changed/unplanned files, authorship (`hasWorker`, `mixedAuthorship`), and `usedWarmAnchor`, consumed by `advance.mjs`, `deliver.mjs`, and `complete.mjs` (so those overgrown modules shrink rather than grow). Remove the early `same-context` bypass in `deliver-core.mjs` `freshDecision`. Wire `advance.mjs:300–311` and `action.mjs:809` so when Gate 6 returns `reviewerMode: 'isolated'` without a current isolated review for HEAD, a fresh isolated `delivery-review` worker is dispatched exactly once (idempotent across restarts) and blocks Gate 7 merge until it passes, distinct from hard proof failures.
- **Why:** Eliminates duplicated diff/snapshot collection across `advance`, `deliver`, and `complete` and ensures Gate 6 escalation actually launches an isolated reviewer and blocks merge rather than only setting a status string.
- **Rejected:** Duplicating hunk/diff collection across three modules or leaving `advance.mjs` unable to dispatch an escalated isolated reviewer.

### Single effective read-volume budget source and Gate 1 research-plan inputs
- **Choice:** `govkit/config/gates.yaml` defines default `thresholds.research.inline_read_budget` (`max_lines: 400`, `tools: [rg, git log, wc -l, range-read]`, `inline_max_min_risk_openness: low`), and `govkit.yaml` (`planning.read_budget_lines`, fallback `planning.read_limit`) is an optional project override resolved by ONE helper `effectiveReadBudget(gatesConfig, projectConfig)` in `gates-core.mjs`. `start planning` (`models.mjs`/`models-core.mjs`), Gate 1 (`evaluateGates`), and `govkit framework gates` all read this single resolved value. Gate 1 consumes explicit research-plan inputs `{ readLinesPlanned, unknownSurface, broadSweep, externalSources }` (failing closed to `worker` when scope is unknown, broad, external, cumulative `readLinesPlanned > effectiveMaxLines`, or `min(risk, openness) >= middle`).
- **Why:** Prevents conflicting 400-line defaults between `gates.yaml` and `config.mjs` and ensures Gate 1 reflects actual research scope rather than planned write-file count.
- **Rejected:** Independent hardcoded defaults in `gates.yaml` and `config.mjs` or keeping `fileCount <= 3` as a research proxy.

### Surgical edits in large modules (`action.mjs`, `hand.mjs`, `plan.mjs`) and zero-raise kit-text
- **Choice:** Per Code Design rules 4 & 6, extract `gate-snapshot.mjs` as the new shared boundary while keeping edits to `action.mjs`, `hand.mjs`, and `plan.mjs` strictly surgical (delegating policy decisions to `gates-core.mjs` and `place-state.mjs`), and keep every task bounded to `<= 4` write files and `<= 5` steps so worker packets stay well under the ~60k token threshold. Keep all kit-text edits at or below `govkit/text-limits.txt` with one home per judgment (no duplicated policy/commands).
- **Why:** Avoids risky broad refactors of `action.mjs`/`hand.mjs`/`plan.mjs` in the same change as gate/session semantics while still keeping worker packets small and clean.
- **Rejected:** Full module rewrites of `action.mjs`/`hand.mjs` inside this change or bundling 7+ files into large worker packets.

## Simpler alternatives considered
- Checking out `change/<name>` directly in the primary checkout for `in-session` changes: rejected after Plan Review identified recursive `rmSync` data-loss risk in `place-state.mjs` and offline default-branch failure in `git-store.mjs`; an isolated Git worktree with no second Paseo workspace/planner achieves the same zero-cold-start single-session flow safely.
- Keeping `localized` alongside `reach = low` and only renaming gates in display text: rejected because divergent file-count cutoffs and duplicate `simple` checks across `advance`, `complete`, and `action` cause inconsistent fast-path behavior.
- Ripping `# Plan` out of `change.md` for all-low changes instead of using an ultra-light `# Plan`: rejected because `# Plan` anchors task proofs, scenario confirmation, and `deliver`/`complete` verification (also excluded by `# Intent`).

## Risks and assumptions
- Assumes: `govkit/text-limits.txt` has 0 bytes of headroom on all affected files and rendered cards, so Tasks 12–15 must tighten existing prose to stay at or under every limit (checked: Research #396 measured every limit at 0 headroom)
- Assumes: Research #396 stopped at its inventory budget and Research #389 stopped at its budget (disclosed per rule `research`); each task's `Proof:` runs targeted unit and slow-lane integration tests for its own contract so no unverified gap remains (checked: Research #396 and #389)
- Risk: A failed open, forced withdrawal, or dirty cleanup could trigger `place-state.mjs` `removePlace` on a primary checkout if misrouted → mitigated by keeping `in-session` in `.govkit/worktrees/<name>`, adding an explicit primary-checkout refusal guard in `removePlace`, and testing failed creation, withdrawal, and dirty cleanup in Task 7.
- Risk: Changing `gates.yaml` schema invalidates cached policy digests on in-flight changes → mitigated by trusted-revision loading (`loadGatesConfig`) and an explicit migration/digest-invalidation test in Task 1.
- Risk: Tightening `Where: here` validation and retiring `localized` breaks downstream test fixtures → mitigated by updating owning tests in Tasks 1–15 and aligning the 4 remaining fast fixture files in Task 17.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | Low-low-low unprotected change stays in initial session | Intent approval with all-low known-unprotected ratings stays in the initial session on `change/<name>` (in isolated git worktree) without spawning a second planner session or separate Paseo workspace | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | Higher-rated or protected change gets its own workspace | Intent approval with any `middle`/`high` rating, unknown scope, or protected surface creates a dedicated workspace and starts the planner, workers, and reviewers there | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | Research before the change exists | Phase 1 research before change creation runs in the primary checkout without creating a change workspace | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | The planner of a change | Dedicated-workspace changes run their planner in the change's named workspace and folder (replaced by higher-rated/all-low split) | proof |
| unified-planner-and-fast-execution | A change's sessions sit in the change's own workspace | A worker of a change | Workers of a change run in the change's workspace (created lazily if an in-session change later needs one) | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The owner approves what is wanted and says to go on | All-low unprotected approval continues in the initial session from approved records without spawning a second planner | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The owner approves and stops | Approving Intent and stopping opens no change worktree and leaves items wanted | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | An item that is already wanted | Starting a wanted item stays in the active session for all-low known-unprotected work or opens a dedicated workspace/planner for higher-rated/unknown/protected work | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | Explicit hand-over to a fresh planner | `govkit hand <name> --unit planning` transfers ownership to a fresh planner in its workspace and refuses writes from the prior session while alive | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | A host that cannot start a session | When the host cannot start a planner session, the current session carries on as planner | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The owner approves what is wanted and says to plan now | Replaced by all-low in-session vs higher-rated dedicated workspace scenarios verified in action-intent and hand-packets tests | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | Simple work | Replaced by unified all-low unprotected rule verified in action-intent and hand-packets tests | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | Work done in place | Subsumed by all-low unprotected in-session flow with clean isolated-worktree integration | proof |
| unified-planner-and-fast-execution | One session owns a piece of work at a time | The session that handed the change on | Refusal of writes from handing session while handed planner is alive remains enforced and lifts when closed/gone | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Ultra-light in-context planning | All-low unprotected changes use ultra-light `# Plan` (with minimum evidence sections), skip Plan Review, and satisfy Build Approval from unchanged Intent approval; late protected write or rating rise escalates to full planning, Plan Review, and Build Approval | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Full planning and review | Any `middle`/`high` rating, unknown scope, or protected surface opens a dedicated workspace, writes a full plan, requires Plan Review, and stops at Build Approval | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Plain-English gate overview generated from framework | `govkit framework gates` prints a visual flow and plain-English table of all 8 named gates, criteria/logic (from live policy and effective read budget), decisions, and consequences | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 0 — Intent | Named `Intent` gate checks `# Intent` hash and approval state; covered by unified gate overview and evaluator tests | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 1 — Research | Named `Research` gate uses single `effectiveReadBudget` and research-plan inputs (`readLinesPlanned`, `unknownSurface`, `broadSweep`, `externalSources`, `min(risk, openness)`) | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 2 — Design Stop | Named `Planning` gate validates ultra-light vs full `# Plan`, ratings, and design asks | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 3 — Plan Review | Named `Plan Review` gate skips only for all-low unprotected (`reach = low`, no `localized` cutoff) and requires isolated review otherwise | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 4 — Pre-Build Stop | Named `Build Approval` gate accepts unchanged Intent approval on fast-path and requires owner sign-off otherwise | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 5 — Execution | Named `Execution` gate applies unified per-task mechanical checks + fresh warm-context `Where: here` rule across `advance`, `hand-core`, `loop`, and `deliver` | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 6 — Delivery Review | Named `Verification` gate runs `deliver-check`, records evidence even with no reviewer, and dispatches an isolated reviewer exactly once (blocking merge) when diff lines/hunks/files, unplanned/protected files, or risk escalate | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Gate 7 — Completion | Named `Completion` gate returns `auto-merge` only when all-low unprotected AND all prior gates pass AND no manual `owner` scenario, waiver, text-limit raise, open finding, stale proof, or HEAD drift veto applies; `owner-accept` otherwise | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Mechanical floors cannot be bypassed | Protected prefixes and diff/hunk thresholds force isolated review regardless of low self-ratings | proof |
| unified-planner-and-fast-execution | The ratings decide which steps are done | Declarative gate config and human inspection | Gate policy lives in `govkit/config/gates.yaml` (fail-closed validation) and `govkit framework gates` renders live policy | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | Task runs in-context via warm-context declaration | Task passing mechanical checks (`<3` pending, `verify=command`, unprotected, `risk!=high`) with fresh warm-context `Where: here: <boundary>` runs in-context | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | Task mechanically forced to fresh worker or loop | `>=3` pending tasks forces serial `loop`; non-command verify, protected files, `risk=high`, or stale/non-warm anchor forces `worker` and is admitted by `hand-core` | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | Post-execution diff or risk escalates verification | Actual `git diff` exceeding line/hunk/file thresholds, unplanned/protected file, `risk>=middle`, or non-low warm anchor dispatches an isolated fresh reviewer and blocks merge until it passes | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | The tasks of a change | Replaced by unified mechanical worker/loop forcing scenario verified in gates-core, plan, hand-core, and loop tests | proof |
| unified-planner-and-fast-execution | Tasks go to a fresh worker unless the work is small | One small piece of work | Replaced by warm-context `Where: here` declaration scenario verified in gates-core, plan, and deliver tests | proof |
| unified-planner-and-fast-execution | Research is kept in one growing record | A question is asked | `govkit research <name> "<question>" --where "<paths>"` records the question, target paths, and concerns and dispatches a research worker directly | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Quick read-only checks inline | Planning session runs targeted lookups within the single effective read-volume budget without hitting a 3-file cap | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Broad audit or external sources | Broad sweeps, unknown-surface discovery, cumulative reads over budget, or external sources dispatch a research worker via `govkit research` | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Facts are needed | Replaced by broad audit / external sources scenario using single effective read-volume budget | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | The limit | Replaced by single effective read-volume budget (`gates.yaml` default + optional `govkit.yaml` `planning.read_budget_lines` override) | proof |
| unified-planner-and-fast-execution | A session that plans reads little of the repository itself | Too small to hand on | Replaced by quick read-only checks inline within the effective read-volume budget | proof |
> Complete criteria: the item texts and the requirements at each recorded base (unified-planner-and-fast-execution at 1c60b9765); only added, changed and removed scenarios are listed above, and the inputs list every criterion.

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay inside the change branch; no push, publish, install, cross-project write, or Windows host action is taken during execution.

## Not included
- Ripping `# Plan` out of `change.md`, `deliver`, or `complete` (ultra-light `# Plan` preserves compatibility with much lower risk).
- Grouping post-review finding corrections into a single correction task instead of reopening multiple original tasks (filed as follow-up `group-post-review-finding-corrections-in-20261217`).
- Removing the owner's explicit `direct` change override.
- External non-plan worker hand-over (`general-hand-over`), scratch-run cleanup (`scratch-runs-leave-nothing`), or research completeness rules (`research-completeness`).
- Raising any byte limit in `govkit/text-limits.txt` (all kit-text edits stay at or under existing limits).

## Parts affected
- `govkit/config/gates.yaml`: plain-English gate names, retire `localized`, add `inline_read_budget`, unified Execution checks, and Verification hunk/warm-anchor thresholds · used by: `gates-config.mjs`, `gates-core.mjs`, `framework-core.mjs`
- `govkit/bin/lib/gates-core.mjs`: own `isAllLowUnprotected`, `workspaceDecision`, `effectiveReadBudget`, `evaluateTaskExecution`, `countDiffHunks`, `evaluateGates`, `describeGates`, `formatGateTrace` · used by: `gate-snapshot.mjs`, `advance.mjs`, `action.mjs`, `action-core.mjs`, `deliver.mjs`, `deliver-core.mjs`, `complete.mjs`, `loop.mjs`, `hand-core.mjs`, `framework-core.mjs`, `plan.mjs`, `models.mjs`
- `govkit/bin/lib/gates-config.mjs`: validate updated `gates.yaml` schema fail-closed · used by: `advance.mjs`, `complete.mjs`, `deliver.mjs`, `framework.mjs`
- `new: govkit/bin/lib/gate-snapshot.mjs`: single shared git-diff/hunk/file/authorship/warm-anchor snapshot collector · used by: `advance.mjs`, `deliver.mjs`, `complete.mjs`
- `govkit/bin/lib/framework-core.mjs`: render visual gate flow and plain-English decision table from `describeGates` · used by: `framework.mjs`
- `govkit/bin/lib/framework.mjs`: pass live policy, project read-budget override, and descriptors into `framework-core.mjs` · used by: `govkit.mjs`
- `govkit/bin/lib/plan.mjs`: parse/validate structured warm-context `Where: here: <boundary>`, invalidate stale anchors on reopened findings, and validate ultra-light `# Plan` minimum sections · used by: `action.mjs`, `advance.mjs`, `deliver.mjs`, `loop.mjs`, `hand.mjs`, `hand-core.mjs`
- `govkit/bin/lib/ask-composer.mjs`: align `follows()` `planReview` projection with `isAllLowUnprotected` (all three ratings `low`, unprotected) · used by: `action-core.mjs`, `action.mjs`
- `govkit/bin/lib/action-core.mjs`: align `nextUnit` and `followsOf` with `evaluateTaskExecution` and `isAllLowUnprotected` · used by: `action.mjs`
- `govkit/bin/lib/advance.mjs`: use `gate-snapshot.mjs`, `isAllLowUnprotected`, unchanged Intent-hash approval binding, `evaluateTaskExecution`, and idempotent isolated Verification reviewer dispatch · used by: `govkit.mjs`
- `govkit/bin/lib/complete.mjs`: use `gate-snapshot.mjs`, `isAllLowUnprotected`, and independent Gate 7 vetoes (manual scenarios, waivers, text-limit raises, current proof, HEAD equality) · used by: `govkit.mjs`
- `govkit/bin/lib/deliver.mjs`: use `gate-snapshot.mjs`, record actual `deliver-check` evidence on no-review path, and route reopened `repairTasks` through `evaluateTaskExecution` · used by: `govkit.mjs`, `advance.mjs`
- `govkit/bin/lib/deliver-core.mjs`: remove early `same-context` bypass in `freshDecision` before Gate 6 escalation · used by: `deliver.mjs`
- `govkit/bin/lib/loop.mjs`: consume `evaluateTaskExecution` for serial worker loop queueing and `Where: here` yield · used by: `govkit.mjs`, `advance.mjs`, `action.mjs`
- `govkit/bin/lib/hand-core.mjs`: replace raw `Where: here` rejection with unified `evaluateTaskExecution` admission (admitting reopened tasks forced to worker) · used by: `hand.mjs`
- `govkit/bin/lib/place-state.mjs`: support `in-session` isolated git worktree (no Paseo workspace) and add defensive primary-checkout refusal guard in `removePlace` · used by: `action.mjs`, `hand.mjs`
- `govkit/bin/lib/git-store.mjs`: verify offline default-branch resolution stays reliable across approval, restart, merge, and withdrawal · used by: `place-state.mjs`, `integrate.mjs`, `action.mjs`
- `govkit/bin/lib/integrate.mjs`: verify worktree/branch cleanup preserves unrelated primary-checkout files on merge and withdrawal · used by: `complete.mjs`, `govkit.mjs`
- `govkit/bin/lib/action.mjs`: use `workspaceDecision` at Intent approval and `open`, enforce monotonic late escalation (never preserving a raised short plan), enforce Gate 7 vetoes at `:1113`, and wire escalated isolated delivery-review dispatch at `:809` · used by: `govkit.mjs`, `advance.mjs`
- `govkit/bin/lib/hand.mjs`: apply `workspaceDecision` in `handPlannerFor`, create Paseo workspace lazily when an `in-session` change later hands off a worker/reviewer, preserve `--unit planning` write refusal, and avoid archiving shared workspaces · used by: `govkit.mjs`, `research.mjs`, `action.mjs`, `advance.mjs`
- `govkit/bin/govkit.mjs`: parse `govkit research <name> "<question>" --where "<paths>"` (reserving `list`/`show`), register in `named`/`writes`/`checkIntakeCaller`/`refuseWhilePlanner`, update help text · used by: `bin/govkit`
- `govkit/bin/lib/research.mjs`: implement append-safe one-command research question creation, submission, and `hand --unit research` dispatch · used by: `govkit.mjs`
- `govkit/bin/lib/config.mjs`: parse optional `planning.read_budget_lines` override (accepting legacy `planning.read_limit` fallback) · used by: `models.mjs`, `framework.mjs`, `action.mjs`
- `govkit/bin/lib/models.mjs`: resolve effective read budget via `effectiveReadBudget` and pass to `models-core.mjs` · used by: `action.mjs`
- `govkit/bin/lib/models-core.mjs`: format bounded read-volume budget line from `effectiveReadBudget` · used by: `models.mjs`
- `govkit/rules/always.md`: update static rules for named gates and single-session ownership · used by: `render.mjs`, `AGENTS.md`
- `AGENTS.md`: regenerate managed static block from `govkit/rules/always.md` · used by: all sessions in this repository
- `govkit/rules/research.md`: single home for bounded read-volume budget vs `govkit research` dispatch judgment · used by: `planning.md`, `plan-review.md`, `worker.md`
- `govkit/rules/ratings.md`: single home for warm-context `Where: here` judgment criteria · used by: `planning.md`, `plan-review.md`
- `govkit/cards/planning.md`: reference `govkit research` command in step 4 and ultra-light `# Plan` on all-low unprotected work in step 12 without duplicating rule `research` or command mechanics · used by: `start planning`
- `govkit/cards/execute.md`: use `Execution` gate name and reference unified initial/repair task execution · used by: `start execute`
- `govkit/cards/plan-review.md`: use `Plan Review` gate name · used by: `start plan-review`
- `govkit/cards/delivery-review.md`: use `Verification` gate name · used by: `start delivery-review`
- `govkit/cards/completion.md`: use `Completion` gate name · used by: `start completion`
- `govkit/records/change.md`: template field instruction for structured warm-context `Where: here: <spots & transform>` · used by: `record new plan`
- `govkit/records/items.md`: use `Intent` gate name and remove `localized` · used by: `record new item`
- `govkit/records/research.md`: note `govkit research` one-command form in template · used by: `record new question`
- `govkit/text-limits.txt`: lower shrunk limits via `node govkit/bin/text-limits.mjs --lower` (zero raises) · used by: `text-limits.mjs`
- `govkit/start-limits.txt`: lower shrunk start-card limits via `node govkit/bin/text-limits.mjs --lower` (zero raises) · used by: `text-limits.mjs`
- `govkit/docs/ratings-policy.md`: policy rationale for retiring `localized`, `reach = low` alignment, named gates, and unified Execution/Verification · used by: project maintainers
- `govkit/docs/action-command.md`: CLI reference for `govkit research` and `govkit framework gates` (linking to `hand-over.md` for session ownership) · used by: users and agents
- `govkit/docs/hand-over.md`: single-session ownership on all-low unprotected changes and lazy workspace creation (linking to `action-command.md` for `govkit research` CLI) · used by: users and agents
- `govkit/docs/install-and-update.md`: update `planning.read_budget_lines` config guidance (replacing 3-file / `read_limit: 5`) · used by: users installing/configuring govkit
- `tests/govkit/gates-core.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/advance.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/integrate.test.mjs`, `tests/govkit/git-store.test.mjs`, `tests/govkit/research.test.mjs`, `tests/govkit/models.test.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/complete-times.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `tests/govkit/execution-exceptions.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/open.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`: bounded unit and integration tests for each contract · used by: task proofs
- Evidence read: research reports `#394`, `#395`, `#396` (stopped at budget), `#397`, `#389` (stopped at budget), plan-review findings entry 2, `govkit/config/gates.yaml`, and `govkit/docs/placement.md`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Gate policy & evaluator | `gates.yaml`, `gates-core.mjs`, `gates-config.mjs` | Plain-English gate names, retire `localized`, `isAllLowUnprotected`, `workspaceDecision`, `effectiveReadBudget`, `evaluateTaskExecution`, `countDiffHunks`, `describeGates` |
| Shared diff/evidence snapshot | `new: gate-snapshot.mjs` | Single git-diff/hunk/file/authorship/warm-anchor collector shared by `advance`, `deliver`, and `complete` |
| Gate overview CLI | `framework-core.mjs`, `framework.mjs` | Visual gate flow + plain-English criteria/decision/consequences table from `describeGates` + `effectiveReadBudget` |
| Plan, hand-core, advance, deliver, loop, complete | `plan.mjs`, `action-core.mjs`, `advance.mjs`, `complete.mjs`, `deliver.mjs`, `deliver-core.mjs`, `loop.mjs`, `hand-core.mjs` | Structured `Where: here` + reopened anchor invalidation, ultra-light `# Plan` minimum evidence, unified Gate 5 admission/loop, Gate 6 isolated dispatch + Gate 7 independent vetoes |
| Single-session worktree & guards | `place-state.mjs`, `git-store.mjs`, `integrate.mjs`, `action.mjs`, `hand.mjs` | Isolated git worktree without second Paseo workspace/planner on all-low unprotected, `removePlace` primary-checkout refusal guard, lazy workspace on hand-over, monotonic late escalation |
| Research CLI & unified read budget | `govkit.mjs`, `research.mjs`, `config.mjs`, `models.mjs`, `models-core.mjs` | One-command `govkit research` via draft+submit+hand; single `effectiveReadBudget` across `gates.yaml`, `config.mjs`, `start planning`, Gate 1, and `framework gates` |
| Kit text & docs | `govkit/rules/*`, `govkit/cards/*`, `govkit/records/*`, `AGENTS.md`, `govkit/docs/*` | One home per judgment within `text-limits.txt` budgets; 4 docs with one home per user instruction |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/always.md` | remove | Gates 0–7 in `govkit/config/gates.yaml` govern stops: the owner stops only at due Gates 0, 2, 4, or 7; advance work with `govkit advance <name>`. | always-on | Replaced with plain-English gate names (must hold before any action starts; code cannot tell an agent before its first command) |
| `govkit/rules/always.md` | add | Named gates (`Intent`..`Completion`) in `gates.yaml` govern stops; advance with `govkit advance <name>`. | always-on | Always-on gate stop rule using plain-English gate names within byte budget |
| `govkit/rules/always.md` | remove | One planner owns the change through the end. Intake names the planner to the owner and writes nothing more for the change, keeping it only when the host cannot start a planner. | always-on | Superseded by single-session ownership for all-low unprotected changes (`sessions` R8/R9) |
| `govkit/rules/always.md` | add | One session owns a change: all-low unprotected work stays in the initial session; other work opens a workspace planner, and the handing session writes no more while it lives. | always-on | Always-on ownership rule before any action starts (cannot live in one card or template) |
| `govkit/rules/research.md` | remove | Before handing on, read only sources named by the request or records, within the limit printed at planning. Read within that limit yourself when it is cheaper to do so; answer a question only the planner can judge in a note that says why. | rule | Replaces arbitrary file-count cap with bounded read-volume judgment (`research` R4) |
| `govkit/rules/research.md` | add | After planning scope, run targeted lookups inline within the read-volume budget (`rg`, `git log`, `wc -l`, line ranges); hand broad sweeps, unknown surfaces, large reads, or external sources to a research worker; put planner-only judgment in a note. | rule | Single home for shared research-mode judgment across planning and review (not repeated on `planning.md`; code cannot judge whether a lookup is a broad sweep) |
| `govkit/rules/ratings.md` | remove | A small, bounded, low-risk edit can be done and checked in one pass, on named lines or files, with mistakes easy to see and undo and no effect on data, money, security or outside people. Keep a task with the planner only if it meets that test and costs less there; explain the choice on its Where line. | rule | Superseded by warm-context `Where: here` judgment criteria (`execution` R1; mechanical floors are enforced by code, not repeated here) |
| `govkit/rules/ratings.md` | add | Keep a task in-context (`Where: here: <boundary>`) only when the exact edit spots and bounded transform (1–3 localized hunks or one uniform transform) are warm in context. | rule | Single home for warm-context judgment across planning and review (code checks mechanical floors; only the planner/reviewer can judge context warmth) |
| `govkit/cards/planning.md` | remove | When Gate 1 requires a research worker, hand each question to a fresh worker (`govkit hand <name> --unit research`); otherwise answer inline. | card step | Updated to name one-command `govkit research` without repeating `research` rule judgment |
| `govkit/cards/planning.md` | add | Dispatch due research workers with `govkit research <name> "<q>" --where "<paths>"` (or answer inline per rule `research`). | card step | Single-action command step on planning card (delegates judgment to `research` rule) |
| `govkit/cards/planning.md` | remove | Gates 2–5 evaluate mechanically from `govkit/config/gates.yaml`, auto-skipping `none`/`skip` gates and dispatching review or execution when due. | card step | Described command mechanics and numeric-only gates; replaced with plain-English names and ultra-light `# Plan` scope |
| `govkit/cards/planning.md` | add | Write an ultra-light `# Plan` on all-low unprotected work or a full `# Plan` otherwise; `govkit advance` runs `Planning` through `Execution`. | card step | Single-action planning step naming ultra-light vs full `# Plan` (without repeating command mechanics) |
| `govkit/cards/execute.md` | remove | Run the loop for worker tasks; do a `Where: here` task here. On re-entry by `delivery corrected`, the planner makes a fix | card step | Did not reflect unified `Execution` rule for initial and reopened repair tasks |
| `govkit/cards/execute.md` | add | Run `Execution` identically for initial and repair tasks: run `loop`/`worker` when forced, or fresh warm `Where: here`. | card step | Single-action execute step matching `execution` R1 |
| `govkit/cards/plan-review.md` | remove | Check the whole plan at Gate 3 before anything is built: capabilities, items, research, meaning and tasks, read together, before or after owner | card purpose | Uses numeric-only `Gate 3` |
| `govkit/cards/plan-review.md` | add | Check the whole plan at `Plan Review` (Gate 3) before building: capabilities, items, research, meaning and tasks read together. | card purpose | Plain-English gate name on single card purpose within byte budget |
| `govkit/cards/delivery-review.md` | remove | Check what was built at Gate 6 against `change.md` and the evidence, task by task. | card purpose | Uses numeric-only `Gate 6` |
| `govkit/cards/delivery-review.md` | add | Check what was built at `Verification` (Gate 6) against `change.md` and proof evidence. | card purpose | Plain-English gate name on single card purpose within byte budget (<= original bytes) |
| `govkit/cards/completion.md` | remove | Complete Gate 7: obtain owner acceptance when `owner-accept` is due, then | card purpose | Uses numeric-only `Gate 7` |
| `govkit/cards/completion.md` | add | Complete `Completion` (Gate 7): get owner acceptance when due, then | card purpose | Plain-English gate name on single card purpose within byte budget |
| `govkit/records/change.md` | remove | Where: `a worker`, or `here: <reason>`. | template | Free-text reason lacks structured warm-context boundary |
| `govkit/records/change.md` | add | Where: `a worker`, or `here: <spots & transform>`. | template | Template field shape for structured warm-context `Where: here` |
| `govkit/records/change.md` | remove | Optional. Worker mix, exceptional model/effort, task scope, reason, retry bounds, changed exposure; or `- none`. | template | Compensating cut in template instruction so `change.md` stays <= current byte limit |
| `govkit/records/change.md` | add | Optional. Worker mix, model/effort exception, scope, reason, retry bounds; or `- none`. | template | Tightened template hint preserving all fields within byte budget |
| `govkit/records/items.md` | remove | Optional. Owner priority or ordering note for Gate 0. | template | Uses numeric-only `Gate 0` |
| `govkit/records/items.md` | add | Optional. Owner priority or order note for `Intent`. | template | Plain-English gate name in template within byte budget (<= original bytes) |
| `govkit/records/research.md` | remove | Repository surfaces, project evidence, and any outside sources needed for this question (rule `research`). Prefer current primary sources. | template | Tightened to include one-command `govkit research` dispatch within byte budget |
| `govkit/records/research.md` | add | Surfaces, evidence, and outside sources needed (rule `research`), or run `govkit research <name> "<q>" --where "<paths>"`. | template | Template hint pointing to one-command research dispatch (<= original bytes) |

## Research relied on
- `#394`: Mapped `localized`, `gates.yaml`, `gates-core.mjs`, `advance.mjs`, `deliver*.mjs`, `complete.mjs`, `loop.mjs`, `plan.mjs`, `framework-core.mjs`, and open follow-ups `unify-the-in-context-vs-fresh-worker-exe-20261217` and `render-a-visual-gate-flow-and-plain-engl-20261217`.
- `#395`: Mapped `action.mjs`, `place-state.mjs`, `target.mjs`, `hand.mjs`, `integrate.mjs`, and `govkit.mjs` ownership/refusal seams.
- `#396` (stopped at budget — disclosed per rule `research`): Inventoried capability requirements, kit-text references, 0-byte headroom across `govkit/text-limits.txt`, and candidate fast/slow test pins.
- `#397`: Mapped `govkit.mjs` research CLI parsing, `record-cmd.mjs`/`hand.mjs` reuse for one-command dispatch, dual 3-file caps (`gates.yaml` `inline_max_files` + `config.mjs` `planning.read_limit`), and all six taken-up follow-ups.
- `#389` (stopped at budget — disclosed per rule `research`): Analyzed gate-based plan omission vs. ultra-light `# Plan`; confirmed keeping `# Plan` avoids inferred delivery/review and preserves verification/completion contracts.

## Tasks

### Tests
- Gate policy schema, policy migration/digest invalidation, plain-English names, retiring `localized`, `isAllLowUnprotected`, `workspaceDecision` (unknown scope fails closed), `effectiveReadBudget`, Gate 1 research-plan inputs, `evaluateTaskExecution`, `countDiffHunks`, Gate 6 escalation, and `describeGates` · regression in core gate routing or safety floors · pure in-process unit tests in `tests/govkit/gates-core.test.mjs` · Task 1
- Visual gate flow and plain-English decision table rendered from `describeGates` + `effectiveReadBudget` · regression in `govkit framework gates` output · unit tests in `tests/govkit/framework.test.mjs` · Task 2
- Structured warm-context `Where: here` validation, stale anchor invalidation on reopened findings, and ultra-light `# Plan` minimum sections · regression in plan validation or fingerprinting · unit tests in `tests/govkit/plan.test.mjs` · Task 3
- Shared `gate-snapshot.mjs` diff/hunk/warm-anchor collection, no-review path end-to-end evidence (missing/stale/failed proof, changed Intent), idempotent isolated Verification dispatch + merge blocking, and Gate 7 independent vetoes · regression in gate orchestration or verification · unit and real-repo tests in `tests/govkit/advance.test.mjs` · Task 4
- Delivery post-hoc diff hunk and warm-anchor escalation without early `freshDecision` bypass, and actual `deliver-check` evidence on no-review path · regression in delivery verification · real-repo tests in `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs` (needed for git diff/delivery lifecycle) · Task 5
- Unified Gate 5 admission in `hand-core.mjs` and serial loop queueing/yield in `loop.mjs` (including reopened `here` -> `worker`, `worker` -> `here` with fresh anchor, 3 pending dropping to 2, stale/bare anchors) · regression in worker admission or loop scheduling · unit and integration tests in `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs` · Task 6
- Defensive `removePlace` primary-checkout refusal guard (failed creation/open, forced withdrawal, dirty cleanup preserving unrelated files) and offline repo without `origin/HEAD` through approval, restart, merge, and withdrawal · regression in worktree/primary-checkout safety or offline default-branch resolution · unit + real-repo tests in `tests/govkit/integrate.test.mjs`, `tests/govkit/git-store.test.mjs` · Task 7
- Single Intent-phase workspace decision (`in-session` isolated worktree with no second Paseo workspace/planner vs `dedicated`), late protected-write/rating-rise escalation forcing full planning/review/approval, and negative Gate 7 auto-merge veto tests even when all ratings are low · regression in session ownership, late escalation, or auto-merge vetoes · real-repo tests in `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/open.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs` · Task 8
- Lazy Paseo workspace creation on later hand-over, explicit `--unit planning` write refusal, and non-archival of shared workspaces · regression in hand-over/workspace isolation · real-repo tests in `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-end.test.mjs` · Task 9
- One-command `govkit research <name> "<question>" --where "<paths>"` dispatch, `list`/`show` collision safety, ownership guards, and launch-failure recovery · regression in research CLI · unit tests in `tests/govkit/research.test.mjs` · Task 10
- Single `effectiveReadBudget` agreement across `config.mjs` override, `start planning`, Gate 1 evaluator, and `framework gates` (non-default override, cumulative reads crossing budget, small unknown-surface search) · regression in read-budget consistency · unit tests in `tests/govkit/models.test.mjs`, `tests/govkit/start-inputs.test.mjs` · Task 11
- Rendered kit-text cards, static block regeneration, and exact `govkit/text-limits.txt` compliance (zero raises, contract assertions without brittle cross-module prose pins) · regression in card rendering or byte budgets · `node govkit/bin/text-limits.mjs` and `tests/govkit/render.test.mjs`, `tests/govkit/record.test.mjs` · Tasks 12–15
- Remaining fast test fixture alignment for structured `Where: here` and retired `localized` · broken fixtures in `check-route`, `loop-cli`, `complete-times`, `delivery-results` · `node --test` on those 4 fast files · Task 17

### Documentation
- `govkit/docs/ratings-policy.md` · project maintainers · policy/context · explain retiring `localized`, aligning fast-path gates on `reach = low`, plain-English gate names, and unified Execution/Verification escalation · Task 16
- `govkit/docs/action-command.md` · users and agents · user doc · document `govkit research <name> "<question>" --where "<paths>"` and plain-English `govkit framework gates` overview (link to `hand-over.md` for session/workspace ownership) · Task 16
- `govkit/docs/hand-over.md` · users and agents · user doc · document single-session ownership on all-low unprotected changes (isolated worktree, no second Paseo workspace/planner) and lazy workspace creation (link to `action-command.md` for `govkit research` CLI) · Task 16
- `govkit/docs/install-and-update.md` · users configuring govkit · user doc · update `planning.read_budget_lines` config guidance (replacing 3-file / `read_limit: 5`) · Task 16

### 1. Update `gates.yaml` policy schema and pure `gates-core.mjs` / `gates-config.mjs` evaluator
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; A session that plans reads little of the repository itself
Write: `govkit/config/gates.yaml`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `tests/govkit/gates-core.test.mjs`
Read: none
Verify: command
Actions: none
- 1.1 `govkit/config/gates.yaml`: rename Gates 0–7 (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`), remove `thresholds.localized`, replace `inline_max_files` with `inline_read_budget` (`max_lines: 400`, `tools`, `inline_max_min_risk_openness: low`), update `thresholds.execution` (`loop_min_tasks: 3`, `in_context_verify: command`, `in_context_require_unprotected: true`), and add `in_context_max_hunks: 3`, `worker_max_hunks: 12`, `isolate_on_middle_risk: true`, `isolate_on_non_low_warm_anchor: true` under `thresholds.diff_isolation` keeping all `protected_surfaces.prefixes`.
- 1.2 `govkit/bin/lib/gates-core.mjs`: remove `localized`; export `isAllLowUnprotected`, `workspaceDecision` (fail-closed on unknown/empty paths, protected surface, capability deltas, or rating > low), `effectiveReadBudget(gatesConfig, projectConfig)`, `evaluateTaskExecution`, `countDiffHunks`, and `describeGates(config, projectConfig)`; evaluate Gate 1 from `effectiveReadBudget` + `{ readLinesPlanned, unknownSurface, broadSweep, externalSources }`; enforce independent Gate 7 vetoes (manual scenarios, waivers, text-limit raises, open findings, stale proof, HEAD drift).
- 1.3 `govkit/bin/lib/gates-config.mjs`: validate updated `gates.yaml` schema fail-closed.
- 1.4 `tests/govkit/gates-core.test.mjs`: verify red first, then test schema validation, policy migration/digest invalidation, retired `localized`, `isAllLowUnprotected`, `workspaceDecision` (unknown scope), `effectiveReadBudget` override, Gate 1 research-plan inputs, `evaluateTaskExecution`, `countDiffHunks`, Gate 6 escalation, and Gate 7 vetoes.
Proof: `node --test tests/govkit/gates-core.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: owns core gate policy schema, pure evaluator, hunk parser, and descriptors

### 2. Wire `planning.read_budget_lines` override and generate visual gate flow and plain-English decision table in `govkit framework gates`
Realizes: The ratings decide which steps are done; A session that plans reads little of the repository itself
Write: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`, `tests/govkit/framework.test.mjs`
Read: `govkit/config/gates.yaml`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/config.mjs`: parse optional `planning.read_budget_lines` override only (reject removed legacy `planning.read_limit`; do not duplicate the 400-line default).
- 2.2 `govkit/bin/lib/gates-core.mjs`: accept `projectConfig?.planning?.read_budget_lines ?? projectConfig?.planning?.readBudgetLines` in `effectiveReadBudget(gatesConfig, projectConfig)` alongside `research.inlineReadBudget`.
- 2.3 `govkit/bin/lib/framework-core.mjs`: render visual gate flow and plain-English decision table (name, criteria & logic from live config + `effectiveReadBudget`, decision, consequences) directly from `describeGates`.
- 2.4 `govkit/bin/lib/framework.mjs`: load project config override via `config.mjs` and pass live policy + descriptors into `framework-core.mjs`.
- 2.5 `tests/govkit/framework.test.mjs`: verify red first, then test visual gate flow, plain-English overview, and non-default `planning.read_budget_lines` read-budget agreement in `govkit framework gates`.
Proof: `node --test tests/govkit/framework.test.mjs` passes with 0 failures.
Where: a worker

### 3. Add structured warm-context `Where: here` and ultra-light `# Plan` validation in `plan.mjs`, `ask-composer.mjs`, and `action-core.mjs`
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`, `govkit/bin/lib/action-core.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: add `parseWarmAnchor(whereText)` (requiring `Where: here: <boundary>` with non-empty boundary, rejecting bare `Where: here` or `<...>` placeholders) and include the parsed boundary in `assignmentOf` and task fingerprints; extend `checkPlan(plan, ctx = {})` with optional `ctx.gatesConfig`, `ctx.reopenedTasks`, and `ctx.freshWarmTasks`; allow valid progressive `# Plan` (without `: <name>`) in `parseChangePlan`/`checkPlan` without reporting missing plan name; validate ultra-light `# Plan` minimum sections (`# Intent` hash, `Executive summary`, `How each scenario is shown`, `Parts affected`, `Tasks`) on all-low unprotected changes.
- 3.2 `govkit/bin/lib/ask-composer.mjs`: align `follows()` so `planReview` requires all three ratings `low` and unprotected (`isAllLowUnprotected`) rather than the legacy `reach !== 'high'` simple predicate.
- 3.3 `govkit/bin/lib/action-core.mjs`: extend `nextUnit(pendingTasks, ctx = {})` with optional `ctx` (`{ gatesConfig, ratings, capabilityDeltas, reopenedTasks, freshWarmTasks }`) delegating to `evaluateTaskExecution` when `ctx.gatesConfig` is supplied and falling back cleanly when omitted, and align `followsOf` with `isAllLowUnprotected`.
- 3.4 `tests/govkit/plan.test.mjs`: test `parseWarmAnchor`, structured warm-context `Where: here`, stale/bare anchor rejection, `nextUnit` with and without `ctx.gatesConfig`, `followsOf`/`follows` requiring `reach === 'low'` to skip plan review, complete ultra-light progressive `# Plan` passing `checkPlan` without error filtering, and mechanical floor rejection.
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker

### 4. Extract `gate-snapshot.mjs` and wire unified Gate 5/6/7 and isolated Verification dispatch into `advance.mjs` and `complete.mjs`
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small
Write: `new: govkit/bin/lib/gate-snapshot.mjs`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/advance.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 4.1 `new: govkit/bin/lib/gate-snapshot.mjs`: extract single shared collector computing git diff lines, `countDiffHunks`, changed/unplanned files, authorship (`hasWorker`, `mixedAuthorship`), and `usedWarmAnchor` for `advance`, `deliver`, and `complete`.
- 4.2 `govkit/bin/lib/advance.mjs`: consume `gate-snapshot.mjs`, pass loaded `projectConfig` from `config.mjs` into `evaluateGates`, replace fabricated `planReview`/inferred delivery with committed `# Plan` baseline + actual `deliver-check` evidence + unchanged Intent-hash Gate 4 binding, route Gate 5 via `evaluateTaskExecution`, and dispatch an isolated `delivery-review` worker exactly once (idempotent on restart, blocking merge, distinct from hard proof failure) when Gate 6 escalates.
- 4.3 `govkit/bin/lib/complete.mjs`: consume `gate-snapshot.mjs` and enforce `isAllLowUnprotected` plus all independent Gate 7 vetoes (manual scenarios, waivers, text-limit raises, open findings, stale proof, HEAD drift).
- 4.4 `tests/govkit/advance.test.mjs`: test no-review path end-to-end (missing/stale/failed proof, changed Intent), Gate 5 dispatch, idempotent isolated Verification dispatch blocking merge on oversized/unplanned low-risk edit, and Gate 7 vetoes.
Proof: `node --test tests/govkit/advance.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: extracts shared gate-snapshot boundary and wires approval, isolated dispatch, and completion vetoes

### 5. Wire `gate-snapshot.mjs`, post-hoc hunk escalation, and repair-task Gate 5 into `deliver.mjs` and `deliver-core.mjs`
Realizes: Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gate-snapshot.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/deliver.mjs`: finish remaining work on top of commit `6b2517059` — ensure `deliverCheck` unconditionally writes/records actual check evidence even when Gate 6 `reviewerMode === 'none'`, and annotate reopened tasks in `repairTasks`/`pendingTaskList` with `executionDecision` (from `evaluateTaskExecution`) and `warmAnchorFresh: false` unless a fresh warm anchor was recorded after the finding (without touching `advance.mjs` or `action.mjs`).
- 5.2 `govkit/bin/lib/deliver-core.mjs`: keep early `same-context` bypass removed in `freshDecision` so post-hoc Gate 6 escalation always runs.
- 5.3 `tests/govkit-slow/deliver.test.mjs`: add focused tests for post-hoc diff hunk escalation, warm-anchor escalation, no-review `deliver-check` evidence recording, and `repairTasks` stale-anchor annotation.
- 5.4 `tests/govkit-slow/delivery-gates.test.mjs`: add focused test for missing/stale proof refusal alongside the `freshDecision` escalation test.
Proof: `node --test tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: finishes deliverCheck no-review evidence recording, repairTasks Gate 5 annotation, and 4 slow-lane regression tests

### 6. Unify Gate 5 admission in `gates-core.mjs`, `hand-core.mjs`, `hand.mjs`, and serial loop queueing/yield in `loop.mjs`
Realizes: Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/gates-core.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-integration.test.mjs`
Read: `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/gates-core.mjs`: make `evaluateTaskExecution(task, config)` the single pure owner of Gate 5 admission — accept `{ where, verify, files, capabilityDeltas, ratings, pendingCount, taskCount, reopened, freshWarmAnchor, ... }`: `effectivePending >= loopMinTasks` (`3`) forces `loop`; else `verify !== 'command'`, protected surface, or `risk === 'high'` forces `worker`; else valid structured `Where: here: <boundary>` with `(!reopened || freshWarmAnchor)` allows `in-context`; else `worker` (remove legacy file-count cutoff from pre-execution Gate 5).
- 6.2 `govkit/bin/lib/hand-core.mjs`: replace raw `Where: here` rejection in `tasksPacket` and `loopInputsOf` with unified `evaluateTaskExecution` admission requiring `gatesConfig`, `pendingCount`, `reopenedTasks`, and `freshWarmTasks` directly (no backwards-compatibility fallback), admitting reopened/forced-worker tasks even when original `Where:` said `here` while yielding valid fresh warm `here` tasks.
- 6.3 `govkit/bin/lib/hand.mjs`: update the `tasksPacket` and `loopInputsOf` call sites to pass `{ gatesConfig, pendingCount, reopenedTasks, freshWarmTasks }`.
- 6.4 `govkit/bin/lib/loop.mjs`: consume `evaluateTaskExecution` (passing trusted `gatesConfig`, `pendingCount`, `reopenedTasks`, and `freshWarmTasks` into `loopInputsOf`) for serial worker loop queueing (preserving `execution` R7) and `Where: here` yield across initial and repair tasks.
- 6.5 `tests/govkit/gates-core.test.mjs`: test `evaluateTaskExecution` admission rules (`<3` vs `>=3` pending, protected, `risk=high`, non-command verify, valid/stale/bare warm anchor).
- 6.6 `tests/govkit/loop.test.mjs`: test both directions (`here` -> `worker` on reopening/escalation, `worker` -> `here` with fresh anchor), 3 pending dropping to 2, stale/bare anchors, and manual `tasksPacket` admission.
Proof: `node --test tests/govkit/gates-core.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-integration.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: unifies Gate 5 admission across gates-core, hand-core, hand, and loop in one consistent pass

### 7. Implement isolated-worktree `in-session` place state, `removePlace` primary-checkout guard, and offline-repo tests
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Write: `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/git-store.mjs`, `tests/govkit/integrate.test.mjs`, `tests/govkit/git-store.test.mjs`
Read: `govkit/bin/lib/integrate.mjs`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/place-state.mjs`: add `inSession` option to `makePlace` creating `.govkit/worktrees/<name>` without calling `ensureWorkspace` (setting `inSession: true` in `.start.json` and binding continuation), and guard `removePlace` so it refuses to `rmSync` or remove the primary checkout (`path === primaryRepo`) under any failure, withdrawal, or dirty-cleanup path.
- 7.2 `govkit/bin/lib/git-store.mjs`: ensure default-branch resolution works reliably in offline repos (no `origin/HEAD`) across approval, restart, merge, and withdrawal.
- 7.3 `tests/govkit/integrate.test.mjs`: test `removePlace` primary-checkout refusal, failed open/withdrawal/dirty cleanup preserving unrelated primary-checkout files, and clean worktree merge.
- 7.4 `tests/govkit/git-store.test.mjs`: test offline repo (no `origin/HEAD`) default-branch resolution across approval, restart, merge, and withdrawal.
Proof: `node --test tests/govkit/integrate.test.mjs tests/govkit/git-store.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: guards destructive removePlace boundary and verifies offline git-store safety

### 8. Wire Intent workspace decision, monotonic late escalation, and Gate 7 vetoes into `action.mjs` and `complete.mjs`
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; The ratings decide which steps are done
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/open.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/place-state.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/action.mjs`: call `workspaceDecision` at `intent approved and planning` and `open` (isolated worktree + no Paseo workspace/second planner on all-low known-unprotected; dedicated workspace + planner on unknown/protected/`middle`/`high`), pass `{ gatesConfig, ratings, capabilityDeltas, reopenedTasks, freshWarmTasks }` into `checkPlan` and `nextUnit`, enforce monotonic late escalation (never preserving a raised short plan on late protected path or rating rise), enforce independent Gate 7 vetoes at `:1113`, and wire escalated isolated delivery-review dispatch at `:809`.
- 8.2 `govkit/bin/lib/complete.mjs`: fix the two baseline regressions — do not fire `stale-proof-veto` on an owner-accepted merge when `main` moved before `integrate` checks `default-moved`, and fail closed on auto-merge for a zero-scenario item whose task proof verdict is `missing`.
- 8.3 `tests/govkit-slow/action-intent.test.mjs`: test all-low known-unprotected staying in initial session vs unknown/protected/higher-rated opening dedicated workspace, plus late escalation on a protected path with no capability delta.
- 8.4 `tests/govkit-slow/open.test.mjs`: test opening a wanted item with all-low known-unprotected vs unknown/protected/higher-rated ratings.
- 8.5 `tests/govkit-slow/complete-merge.test.mjs`: test end-to-end in-session merge AND negative auto-merge veto tests (manual scenario, waiver, text-limit raise, stale proof) even when all ratings are low, keeping both `default-moved` and zero-scenario fail-closed tests green.
Proof: `node --test tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs tests/govkit-slow/complete-merge.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: wires action.mjs workspace/escalation/vetoes, fixes complete.mjs regressions, and verifies 3 slow-lane suites

### 9. Wire lazy workspace creation, `workspaceDecision`, and ownership refusal into `hand.mjs`
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/place-state.mjs`
Verify: command
Actions: none
- 9.1 `govkit/bin/lib/hand.mjs`: apply `workspaceDecision` in `handPlannerFor`, create a Paseo workspace lazily when an `in-session` change later hands off a worker or isolated reviewer, preserve explicit `--unit planning` write refusal and host-without-workspaces fallbacks, and never archive a shared workspace on terminal routes.
- 9.2 `govkit/bin/lib/action.mjs`: fix `kitRoot is not defined` during automatic review dispatch (and ensure automatic delivery-review dispatch launches when due).
- 9.3 `tests/govkit-slow/hand-packets.test.mjs`: pass `gatesConfig` in the 3 pure packet tests now required by `hand-core.mjs`, and test lazy workspace creation, explicit `--unit planning` write refusal, and Phase 1 research in primary checkout.
- 9.4 `tests/govkit-slow/hand-end.test.mjs`: test terminal cleanup does not archive shared primary workspace.
- 9.5 `tests/govkit-slow/hand-rereview.test.mjs`: verify repair task routing (including refusing planner-only loop tasks) and isolated re-review dispatch under unified Gate 5/6.
Proof: `node --test tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/hand-end.test.mjs tests/govkit-slow/hand-rereview.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: wires workspaceDecision in handPlannerFor, fixes kitRoot auto-dispatch bug, and updates 3 slow hand test suites

### 10. Add one-command `govkit research <name> "<question>" --where "<paths>"` dispatch
Realizes: Research is kept in one growing record
Write: `govkit/bin/govkit.mjs`, `govkit/bin/lib/research.mjs`, `tests/govkit/research.test.mjs`
Read: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/records/research.md`
Verify: command
Actions: none
- 10.1 `govkit/bin/lib/research.mjs`: add `dispatchResearch(ctx, args)` that: (a) locates or initializes `research.question.md` via `recordNew` if missing; (b) builds a valid question entry via `newEntry(kitRoot, 'research', 'question', ...)` filling `summary`, `concerns`, `Question`, `Where to look`, `Budget and stop`, and `Handed to`; (c) replaces the file if it only holds the untouched placeholder template, otherwise appends `\n---\n\n` + the new entry and computes its 1-based position `pos = parseLedger(text).entries.length`; (d) validates and updates draft receipts via `recordSubmit(ctx, {name, kind: 'question'})`; (e) invokes `hand(ctx, {name, unit: 'research', questions: String(pos), wait, timeout})`, catching any launch failure/uncertainty to include `question ${pos} recorded in research.question.md; retry with: govkit hand ${name} --unit research --questions ${pos}` so callers never duplicate the entry.
- 10.2 `govkit/bin/govkit.mjs`: parse `govkit research <name> "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>]` while keeping `list` and `show` reserved and unchanged; register in `named`, `writes`, `checkIntakeCaller`, and `refuseWhilePlanner`; update CLI help.
- 10.3 `tests/govkit/research.test.mjs`: verify red first, then test one-command dispatch (appended to empty and non-empty drafts preserving existing receipts, submitted, handed at exact position, `list`/`show` preserved, ownership/refusal enforced, failure/uncertain-launch recovery message).
Proof: `node --test tests/govkit/research.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: integrates research CLI parsing, draft append/submit receipts, and hand-over recovery cleanly

### 11. Wire single `effectiveReadBudget` into `models.mjs` and `models-core.mjs`
Realizes: A session that plans reads little of the repository itself
Write: `govkit/bin/lib/models.mjs`, `govkit/bin/lib/models-core.mjs`, `tests/govkit/models.test.mjs`
Read: `govkit/bin/lib/config.mjs`, `govkit/bin/lib/gates-core.mjs`, `govkit/config/gates.yaml`
Verify: command
Actions: none
- 11.1 `govkit/bin/lib/models.mjs`: resolve effective read budget via `effectiveReadBudget(gatesConfig, projectConfig)` and pass to `models-core.mjs`.
- 11.2 `govkit/bin/lib/models-core.mjs`: format bounded read-volume budget line from the resolved budget.
- 11.3 `tests/govkit/models.test.mjs`: test default from `gates.yaml`, non-default `planning.read_budget_lines` override, and agreement with `effectiveReadBudget` (no legacy `read_limit` shim; test numeric/contract values, not cross-module prose).
Proof: `node --test tests/govkit/models.test.mjs tests/govkit/start-inputs.test.mjs` passes with 0 failures.
Where: a worker

### 12. Update kit-text rules and regenerate `AGENTS.md` static block within byte limits
Realizes: A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; A session that plans reads little of the repository itself
Write: `govkit/rules/always.md`, `govkit/rules/research.md`, `govkit/rules/ratings.md`, `AGENTS.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/bin/render.mjs`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 12.1 `govkit/rules/always.md`: keep `Kit text proof` replacements for named gates and single-session ownership within the existing byte limit.
- 12.2 `AGENTS.md`: keep regenerated managed static block matching `node govkit/bin/render.mjs --static`.
- 12.3 `govkit/rules/research.md`: tighten the `Kit text proof` replacement by at least 11 bytes (e.g. `hand broad sweeps, unknown surfaces, large reads or external sources to a worker; put planner-only judgment in a note.`) so `rules/research.md` stays at or under 1058 bytes.
- 12.4 `govkit/rules/ratings.md`: keep `Kit text proof` replacement for warm-context `Where: here` judgment within the existing byte limit.
- 12.5 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so every lowered rule/card matches its exact byte size with zero raises.
Proof: `node govkit/bin/text-limits.mjs` passes with 0 limit raises.
Where: a worker
Profile: strong-executor: applies exact planner-authored Kit text proof wording for rules within exact zero-headroom byte limits

### 13. Update planning and execute cards within byte limits
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; Research is kept in one growing record; A session that plans reads little of the repository itself
Write: `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/render.test.mjs`
Read: `govkit/docs/placement.md`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 13.1 `govkit/cards/planning.md`: apply exact `Kit text proof` replacements for `govkit research` step and ultra-light `# Plan` step within the existing byte limit.
- 13.2 `govkit/cards/execute.md`: apply exact `Kit text proof` replacement for unified initial/repair `Execution` step within the existing byte limit.
- 13.3 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` with zero raises.
- 13.4 `tests/govkit/render.test.mjs`: update contract assertions for `planning` and `execute` card rendering without brittle cross-module prose pins.
Proof: `node --test tests/govkit/render.test.mjs` passes with 0 failures and zero text-limit raises.
Where: a worker
Profile: strong-executor: applies exact planner-authored Kit text proof wording for planning and execute cards within exact zero-headroom byte limits

### 14. Update review and completion cards within byte limits
Realizes: The ratings decide which steps are done
Write: `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 14.1 `govkit/cards/plan-review.md`: replace `Check the whole plan at Gate 3 before anything is built: capabilities, items, research, meaning and tasks, read together, before or after owner` with `Check the whole plan at \`Plan Review\` (Gate 3) before building: capabilities, items, research, meaning and tasks read together.` (within existing 2770-byte limit).
- 14.2 `govkit/cards/delivery-review.md`: replace `Check what was built at Gate 6 against \`change.md\` and the evidence, task by task.` with `Check what was built at \`Verification\` (Gate 6) against \`change.md\` and proofs.` (stays under existing 2738-byte limit).
- 14.3 `govkit/cards/completion.md`: replace `Complete Gate 7: obtain owner acceptance when \`owner-accept\` is due, then` with `Complete \`Completion\` (Gate 7): get owner acceptance when due, then` (stays under existing 1892-byte limit).
- 14.4 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` with zero raises.
Proof: `node govkit/bin/text-limits.mjs` passes with 0 failures and 0 limit raises.
Where: a worker
Profile: strong-executor: applies exact planner-authored Kit text proof wording for review and completion cards within exact zero-headroom byte limits

### 15. Update kit-text record templates within byte limits
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; Research is kept in one growing record
Write: `govkit/records/change.md`, `govkit/records/items.md`, `govkit/records/research.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`
Read: `govkit/docs/placement.md`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 15.1 `govkit/records/change.md`: replace ``Where: `a worker`, or `here: <reason>`.`` with ``Where: `a worker`, or `here: <spots & transform>`.`` and replace `Optional. Worker mix, exceptional model/effort, task scope, reason, retry bounds, changed exposure; or \`- none\`.` with `Optional. Worker mix, model/effort exception, scope, reason, retry bounds; or \`- none\`.` (stays under existing 5420-byte limit).
- 15.2 `govkit/records/items.md`: replace `Optional. Owner priority or ordering note for Gate 0.` with `Optional. Owner priority or order note for \`Intent\`.` (stays under existing 1902-byte limit).
- 15.3 `govkit/records/research.md`: replace `Repository surfaces, project evidence, and any outside sources needed for this question (rule \`research\`). Prefer current primary sources.` with `Surfaces, evidence, and outside sources needed (rule \`research\`), or run \`govkit research <name> "<q>" --where "<paths>"\`.` (stays under existing 2153-byte limit).
- 15.4 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` with zero raises.
Proof: `node --test tests/govkit/record.test.mjs` passes with 0 failures and zero text-limit raises.
Where: a worker
Profile: strong-executor: applies exact planner-authored Kit text proof wording for record templates within exact zero-headroom byte limits

### 16. Update policy and user documentation with one maintained home per instruction
Realizes: The ratings decide which steps are done; A change's sessions sit in the change's own workspace; One session owns a piece of work at a time; Research is kept in one growing record; A session that plans reads little of the repository itself
Write: `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`, `govkit/docs/install-and-update.md`
Read: `govkit/config/gates.yaml`, `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/research.mjs`, `govkit/bin/lib/hand.mjs`
Verify: observation
Actions: none
- 16.1 `govkit/docs/ratings-policy.md`: update policy rationale for retiring `localized`, aligning fast-path gates on `reach = low`, plain-English gate names, and unified Execution/Verification escalation.
- 16.2 `govkit/docs/action-command.md`: document `govkit research <name> "<question>" --where "<paths>"` and plain-English `govkit framework gates` overview, linking to `hand-over.md` for session/workspace ownership.
- 16.3 `govkit/docs/hand-over.md`: document single-session ownership on all-low unprotected changes (isolated worktree, no second Paseo workspace/planner) and lazy workspace creation, linking to `action-command.md` for `govkit research` CLI.
- 16.4 `govkit/docs/install-and-update.md`: update lines 157–161 to document `planning.read_budget_lines` (replacing 3-file / `read_limit: 5`).
Proof: All four documents match implemented `gates.yaml`, `framework-core.mjs`, `research.mjs`, and `hand.mjs` with one home per instruction and no stale `localized` or 3-file cap claims.
Where: a worker
Profile: strong-executor: updates policy and user documentation against implemented code (verified by high.planner delivery review)

### 17. Align remaining fast test fixtures and remove legacy `planning.read_limit` mapping
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; A session that plans reads little of the repository itself
Write: `tests/govkit/check-route.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/complete-times.test.mjs`, `tests/govkit/delivery-results.test.mjs`, `govkit/bin/lib/config.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/gates-core.mjs`
Verify: command
Actions: none
- 17.1 `tests/govkit/check-route.test.mjs`: align fixture with structured `Where: here: <boundary>` and named gate output.
- 17.2 `tests/govkit/loop-cli.test.mjs`: align `Where: here` fixture with structured warm-context boundary.
- 17.3 `tests/govkit/complete-times.test.mjs`: align simple-work fixture with all-low unprotected rule.
- 17.4 `tests/govkit/delivery-results.test.mjs`: align `Where: here` fixture with structured warm-context boundary.
- 17.5 `govkit/bin/lib/config.mjs`: remove legacy `planning.read_limit` mapping so only `planning.read_budget_lines` is supported (settling finding 31.1).
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/complete-times.test.mjs tests/govkit/delivery-results.test.mjs tests/govkit/models.test.mjs` passes with 0 failures.
Where: a worker

### 18. Eliminate Gate 5 split-brain across callers and fix `execution-exceptions.test.mjs` (findings 44.2, 44.4)
Realizes: Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/execution-exceptions.test.mjs`, `tests/govkit/gates-core.test.mjs`, `tests/govkit/advance.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/config/gates.yaml`
Verify: command
Actions: none
- 18.1 `govkit/bin/lib/gates-core.mjs`: keep legacy `fileCount <= 2 && risk === 'low'` fallback removed in `evaluateTaskExecution` so ALL callers use the single unified warm-context Gate 5 rule (`effectivePending >= loopMinTasks` -> `loop`; `verify !== 'command'`, protected surface, or `risk === 'high'` -> `worker`; valid structured `Where: here: <boundary>` with `(!reopened || freshWarmAnchor)` -> `in-context`; else `worker`).
- 18.2 `govkit/bin/lib/plan.mjs`: keep `where`, `pendingCount`, `reopened`, and `freshWarmAnchor` passed to `evaluateTaskExecution`.
- 18.3 `govkit/bin/lib/action-core.mjs`: keep `where`, `pendingCount`, `reopened`, and `freshWarmAnchor` passed to `evaluateTaskExecution`.
- 18.4 `govkit/bin/lib/advance.mjs`: keep `where`, `pendingCount`, `reopened`, and `freshWarmAnchor` passed to `evaluateTaskExecution` so a small `Where: a worker` task is never routed as `in-context`.
- 18.5 `govkit/bin/lib/deliver.mjs`: keep `where`, `pendingCount`, `reopened`, and `freshWarmAnchor` passed to `evaluateTaskExecution` so stale reopened tasks are never annotated as `in-context`.
- 18.6 `tests/govkit/execution-exceptions.test.mjs`: keep required Gate 5 admission inputs passed to `tasksPacket`.
- 18.7 `tests/govkit/gates-core.test.mjs`: update line 303–310 test to pass structured `where: 'here: ...'` for `in-context` and assert missing `where` returns `'worker'`.
- 18.8 `tests/govkit/advance.test.mjs`: update the 2 failing assertions that relied on the removed legacy fallback / `Where: a worker` routing as `in-context` so they use structured `Where: here: <boundary>` when expecting `in-context`.
Proof: `node --test tests/govkit/gates-core.test.mjs tests/govkit/plan.test.mjs tests/govkit/advance.test.mjs tests/govkit/execution-exceptions.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: unifies Gate 5 callers across gates-core, plan, action-core, advance, and deliver and fixes execution-exceptions.test.mjs

### 19. Align `framework-core.mjs`, `framework.test.mjs`, and policy docs with live Gate 5/6 evaluator (findings 44.1, 44.5)
Realizes: The ratings decide which steps are done; Tasks go to a fresh worker unless the work is small; A session that plans reads little of the repository itself
Write: `govkit/bin/lib/framework-core.mjs`, `tests/govkit/framework.test.mjs`, `govkit/docs/ratings-policy.md`, `govkit/docs/hand-over.md`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/config/gates.yaml`, `govkit/bin/lib/config.mjs`
Verify: command
Actions: none
- 19.1 `govkit/bin/lib/framework-core.mjs`: update Gate 5 summary (lines 478, 495–496) to describe `<3` pending tasks, `verify = command`, unprotected, `risk != high`, and fresh warm-context `Where: here: <boundary>` (removing stale `at most 1 tasks and 2 files, risk low`), and include `inContextMaxHunks`, `workerMaxLines`/`workerMaxFiles`/`workerMaxHunks`, and `isolateOnNonLowWarmAnchor` in the Gate 6 diff-isolation summary.
- 19.2 `tests/govkit/framework.test.mjs`: update line 156 to test `planning.read_budget_lines` override and that removed `planning.read_limit` is rejected as an unknown setting, and assert the updated Gate 5/6 summary details.
- 19.3 `govkit/docs/ratings-policy.md`: update line 69 to match the live Gate 5 unified execution rule.
- 19.4 `govkit/docs/hand-over.md`: update lines 250–254 to include `> 3 hunks` and non-low warm anchor in the Gate 6 in-context diff-isolation criteria.
Proof: `node --test tests/govkit/framework.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: aligns framework-core Gate 5/6 descriptions, framework.test.mjs, and policy/user docs with live evaluator

### 20. Fix 2-task in-context `where` propagation and trim `advance.test.mjs` below 30 s (findings 58.1, 58.2)
Realizes: Tasks go to a fresh worker unless the work is small
Write: `govkit/bin/lib/gate-snapshot.mjs`, `govkit/bin/lib/deliver-core.mjs`, `tests/govkit/advance.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`
Verify: command
Actions: none
- 20.1 `govkit/bin/lib/gate-snapshot.mjs`: update lines 62–64 so when `taskList.length > 0 && taskList.length < 3` and every task has a valid `Where: here: <boundary>`, `where` is preserved (not cleared to `''` when `taskList.length === 2`), so 2-task in-context plans compute `executionMode: 'in-context'` and trigger Gate 6 isolated diff/risk escalation and `none` review eligibility accurately.
- 20.2 `govkit/bin/lib/deliver-core.mjs`: apply the same 2-task in-context `where` preservation at lines 343–345.
- 20.3 `tests/govkit/advance.test.mjs`: add a focused unit test verifying 2-task in-context plans trigger Gate 6 `isolated` escalation (on `risk: middle` or 51–150L/3–5F/4–12H) and `none` eligibility (on clean small low-risk edits), and trim redundant repo setup overhead so `node --test tests/govkit/advance.test.mjs` finishes cleanly under 25 s without weakening any assertions.
Proof: `node --test tests/govkit/advance.test.mjs` passes with 0 failures in under 25 s.
Where: a worker
Profile: strong-executor: fixes 2-task in-context where propagation and trims advance.test.mjs below 30 s

# Delivery

## Diff summary
- `- govkit/bin/lib/action-core.mjs: +13 -1`
- `- govkit/bin/lib/advance.mjs: +9 -2`
- `- govkit/bin/lib/complete.mjs: +2 -1`
- `- govkit/bin/lib/config.mjs: +4 -5`
- `- govkit/bin/lib/deliver-core.mjs: +3 -2`
- `- govkit/bin/lib/deliver.mjs: +5 -1`
- `- govkit/bin/lib/framework-core.mjs: +3 -3`
- `- govkit/bin/lib/gate-snapshot.mjs: +4 -0`
- `- govkit/bin/lib/gates-core.mjs: +2 -9`
- `- govkit/bin/lib/plan.mjs: +13 -8`
- `- govkit/docs/hand-over.md: +2 -2`
- `- govkit/docs/ratings-policy.md: +1 -1`
- `- tests/govkit-slow/deliver.test.mjs: +2 -2`
- `- tests/govkit/advance.test.mjs: +101 -57`
- `- tests/govkit/execution-exceptions.test.mjs: +14 -1`
- `- tests/govkit/framework.test.mjs: +16 -3`
- `- tests/govkit/gates-core.test.mjs: +2 -0`
- `- tests/govkit/plan.test.mjs: +3 -1`

## What the agent proved
- task 1: done — Updated gates.yaml policy schema, pure gates-core.mjs evaluator/helpers, and gates-core.test.mjs (12/12 passing).
- task 2: done — Wired the planning read budget into gate inspection and added a policy-driven flow and decision overview.
- task 1: done — Verified Task 1 policy schema, pure gate evaluator, config loader, and unit tests are already in place at base and pass with 0 failures.
- task 3: done — Structured warm anchors, gate-aware execution and ultra-light plan validation are in place and pass the focused test.
- task 4: done — Extracted shared gate-snapshot.mjs collector and wired unified Gate 5/6/7, isolated delivery-review dispatch, and Gate 7 vetoes into advance.mjs, complete.mjs, and advance.test.mjs.
- task 5: done — Wired unconditional deliverCheck run evidence recording, reopened-task executionDecision and warmAnchorFresh annotations in repairTasks/pendingTaskList, and focused delivery gate escalation/refusal tests.
- task 1: done — Task 1 verified complete in worktree; gates.yaml, gates-core.mjs, gates-config.mjs, and gates-core.test.mjs pass all 12 tests.
- task 2: done — Verified the existing gate overview and read-budget wiring; corrected the verification consequence and passed the focused proof.
- task 3: done — task 3: verified existing warm anchors and ultra-light plan validation
- task 4: done — task 4: Extract gate-snapshot.mjs and wire unified Gate 5/6/7 and isolated Verification dispatch into advance.mjs and complete.mjs
- task 5: done — Verified Task 5 changes on HEAD and ran deliver and delivery-gates tests (63 passed, 0 failed)
- task 6: done — Unified Gate 5 admission in gates-core.mjs, hand-core.mjs, hand.mjs, and loop.mjs with unit and loop tests.
- task 7: done — Implemented inSession option in makePlace, primary-checkout guard in removePlace, and tests for place-state safety and offline-repo default-branch resolution.
- task 8: done — Wired workspaceDecision, monotonic late escalation, Gate 7 vetoes, and isolated delivery-review dispatch into action.mjs, fixed both baseline completion regressions in complete.mjs, and added slow tests across action-intent, open, and complete-merge.
- task 4: done — task 4: extracted gate-snapshot.mjs, wired unified Gate 5/6/7 and isolated Verification dispatch in advance.mjs and complete.mjs, and verified advance.test.mjs
- task 6: done — Verified Gate 5 admission across gates-core, hand-core, hand, loop, and tests; all 60 tests pass.
- task 9: done — Wired workspaceDecision in handPlannerFor, fixed kitRoot in automatic review dispatch, and updated/added slow hand tests under unified Gate 5/6
- task 8: done — Verified Intent workspaceDecision, monotonic late escalation, Gate 7 vetoes, and zero-scenario fail-closed handling, and fixed complete.mjs so owner-accepted merges do not fail with stale-proof-veto before integrate checks default-moved.
- task 10: done — Add one-command govkit research dispatch and tests
- task 11: done — Wired the planning read line to the effective gate budget and verified the pinned proof.
- task 4: done — Enforced stale-proof and HEAD-drift Gate 7 vetoes even with --owner in complete.mjs and verified all 10 tests in tests/govkit/advance.test.mjs pass.
- task 8: done — Wired Intent workspace escalation cleanup in action.mjs, fixed owner-accepted default-moved stale-proof regression in complete.mjs, and updated action-intent.test.mjs profile line assertion; all 127 pinned slow tests pass.
- task 12: done — Tightened govkit/rules/research.md to 1055 bytes, verified always.md/ratings.md/AGENTS.md static block, and lowered govkit/text-limits.txt with zero raises.
- task 4: done — task 4: Extract gate-snapshot.mjs and wire unified Gate 5/6/7 and isolated Verification dispatch into advance.mjs and complete.mjs
- task 9: done — Verified workspaceDecision, lazy workspace creation, ownership refusal, automatic review dispatch, and slow hand tests already in place and passing
- task 13: done — Verified planning and execute card updates, lowered text-limits with zero raises, and passing render.test.mjs (21/21).
- task 14: done — Updated purpose lines in plan-review, delivery-review, and completion cards and lowered text-limits.txt with zero raises.
- task 15: done — Updated kit-text record templates and lowered text-limits with zero raises
- task 16: done — Updated policy and user documentation across ratings-policy.md, action-command.md, hand-over.md, and install-and-update.md to match gates.yaml, framework-core.mjs, research.mjs, and hand.mjs.
- task 17: done — Aligned fast fixtures and removed the legacy planning read limit mapping.
- task 2: done — Accepted the legacy planning read-limit fallback; the existing gate display and override wiring already implement the remaining requested behavior.
- task 6: done — Verified Gate 5 admission in gates-core.mjs, hand-core.mjs, hand.mjs, loop.mjs, and all 60 tests in the pinned test command pass
- task 12: done — Verified kit-text rules, AGENTS.md static block, and text-limits.txt with zero limit raises.
- task 13: done — Verified Task 13 card updates, text limits, and render tests are already in place at base dd1480be9 with all 21 tests passing and zero text-limit raises.
- task 1: done — Task 1 verified and fixed warm-anchor test fixture in gates-core.test.mjs; all 13 tests pass.
- task 3: done — task 3: verify warm-context and ultra-light plan validation
- task 4: done — Passed task `where` through `gate-snapshot.mjs` into `advance.mjs` and `complete.mjs` and updated in-context test fixtures in `tests/govkit/advance.test.mjs`; all 10 tests pass.
- task 5: done — Passed `where` into `evaluateGates` from `freshDecision` and `needsFresh`, aligned the `inCtx` test plan's `Where:` anchor, and verified all 63 slow tests pass on top of the existing `deliver.mjs` / `deliver-core.mjs` wiring.
- task 17: done — Removed legacy planning.read_limit mapping; verified existing aligned fixtures and the scoped proof.
- task 18: done — Verified unified Gate 5 execution routing across all callers and added missing-where worker assertion in gates-core.test.mjs; all 247 pinned tests pass.
- task 19: done — Align framework-core.mjs, framework.test.mjs, ratings-policy.md, and hand-over.md with live Gate 5/6 evaluator and config rules
- task 2: done — Reject the retired planning setting; verify the existing gate flow and configured read budget.
- task 6: done — Verified Gate 5 admission in gates-core.mjs, hand-core.mjs, hand.mjs, and loop.mjs and its unit/integration tests; all 6.1-6.6 items are already present at ad4749520 and all 60 pinned tests pass.
- task 8: done — verified Task 8 implementation and tests in action.mjs, complete.mjs, and the three slow test files; all 127 pinned tests pass
- task 16: done — Verified and aligned all four policy and user docs with gates.yaml, framework-core.mjs, research.mjs, and hand.mjs
- task 17: done — Verified fixture alignment and retired read limit rejection; pinned proof passed.
- task 19: done — Aligned Gate 5 summary in ratings-policy.md with live evaluator and verified framework-core.mjs, framework.test.mjs, and hand-over.md
- task 20: done — Preserved 2-task in-context `where` in gate-snapshot.mjs and deliver-core.mjs, added 2-task Gate 6 test, and trimmed advance.test.mjs setup overhead below 25 s
- delivery check: passed

## Human acceptance
1. unified-planner-and-fast-execution · A change's sessions sit in the change's own workspace · Low-low-low unprotected change stays in initial session (proof): Intent approval with all-low known-unprotected ratings stays in the initial session on `change/<name>` (in isolated git worktree) without spawning a second planner session or separate Paseo workspace
2. unified-planner-and-fast-execution · A change's sessions sit in the change's own workspace · Higher-rated or protected change gets its own workspace (proof): Intent approval with any `middle`/`high` rating, unknown scope, or protected surface creates a dedicated workspace and starts the planner, workers, and reviewers there
3. unified-planner-and-fast-execution · A change's sessions sit in the change's own workspace · Research before the change exists (proof): Phase 1 research before change creation runs in the primary checkout without creating a change workspace
4. unified-planner-and-fast-execution · A change's sessions sit in the change's own workspace · A host without workspaces (): no row in the plan
5. unified-planner-and-fast-execution · A change's sessions sit in the change's own workspace · The planner of a change (proof): Dedicated-workspace changes run their planner in the change's named workspace and folder (replaced by higher-rated/all-low split)
6. unified-planner-and-fast-execution · A change's sessions sit in the change's own workspace · A worker of a change (proof): Workers of a change run in the change's workspace (created lazily if an in-session change later needs one)
7. unified-planner-and-fast-execution · One session owns a piece of work at a time · The owner approves what is wanted and says to go on (proof): All-low unprotected approval continues in the initial session from approved records without spawning a second planner
8. unified-planner-and-fast-execution · One session owns a piece of work at a time · The owner approves and stops (proof): Approving Intent and stopping opens no change worktree and leaves items wanted
9. unified-planner-and-fast-execution · One session owns a piece of work at a time · An item that is already wanted (proof): Starting a wanted item stays in the active session for all-low known-unprotected work or opens a dedicated workspace/planner for higher-rated/unknown/protected work
10. unified-planner-and-fast-execution · One session owns a piece of work at a time · Explicit hand-over to a fresh planner (proof): `govkit hand <name> --unit planning` transfers ownership to a fresh planner in its workspace and refuses writes from the prior session while alive
11. unified-planner-and-fast-execution · One session owns a piece of work at a time · A host that cannot start a session (proof): When the host cannot start a planner session, the current session carries on as planner
12. unified-planner-and-fast-execution · One session owns a piece of work at a time · The owner approves what is wanted and says to plan now (proof): Replaced by all-low in-session vs higher-rated dedicated workspace scenarios verified in action-intent and hand-packets tests
13. unified-planner-and-fast-execution · One session owns a piece of work at a time · Simple work (proof): Replaced by unified all-low unprotected rule verified in action-intent and hand-packets tests
14. unified-planner-and-fast-execution · One session owns a piece of work at a time · Work done in place (proof): Subsumed by all-low unprotected in-session flow with clean isolated-worktree integration
15. unified-planner-and-fast-execution · One session owns a piece of work at a time · The session that handed the change on (proof): Refusal of writes from handing session while handed planner is alive remains enforced and lifts when closed/gone
16. unified-planner-and-fast-execution · The ratings decide which steps are done · Ultra-light in-context planning (proof): All-low unprotected changes use ultra-light `# Plan` (with minimum evidence sections), skip Plan Review, and satisfy Build Approval from unchanged Intent approval; late protected write or rating rise escalates to full planning, Plan Review, and Build Approval
17. unified-planner-and-fast-execution · The ratings decide which steps are done · Full planning and review (proof): Any `middle`/`high` rating, unknown scope, or protected surface opens a dedicated workspace, writes a full plan, requires Plan Review, and stops at Build Approval
18. unified-planner-and-fast-execution · The ratings decide which steps are done · Plain-English gate overview generated from framework (proof): `govkit framework gates` prints a visual flow and plain-English table of all 8 named gates, criteria/logic (from live policy and effective read budget), decisions, and consequences
19. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 0 — Intent (proof): Named `Intent` gate checks `# Intent` hash and approval state; covered by unified gate overview and evaluator tests
20. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 1 — Research (proof): Named `Research` gate uses single `effectiveReadBudget` and research-plan inputs (`readLinesPlanned`, `unknownSurface`, `broadSweep`, `externalSources`, `min(risk, openness)`)
21. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 2 — Design Stop (proof): Named `Planning` gate validates ultra-light vs full `# Plan`, ratings, and design asks
22. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 3 — Plan Review (proof): Named `Plan Review` gate skips only for all-low unprotected (`reach = low`, no `localized` cutoff) and requires isolated review otherwise
23. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 4 — Pre-Build Stop (proof): Named `Build Approval` gate accepts unchanged Intent approval on fast-path and requires owner sign-off otherwise
24. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 5 — Execution (proof): Named `Execution` gate applies unified per-task mechanical checks + fresh warm-context `Where: here` rule across `advance`, `hand-core`, `loop`, and `deliver`
25. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 6 — Delivery Review (proof): Named `Verification` gate runs `deliver-check`, records evidence even with no reviewer, and dispatches an isolated reviewer exactly once (blocking merge) when diff lines/hunks/files, unplanned/protected files, or risk escalate
26. unified-planner-and-fast-execution · The ratings decide which steps are done · Gate 7 — Completion (proof): Named `Completion` gate returns `auto-merge` only when all-low unprotected AND all prior gates pass AND no manual `owner` scenario, waiver, text-limit raise, open finding, stale proof, or HEAD drift veto applies; `owner-accept` otherwise
27. unified-planner-and-fast-execution · The ratings decide which steps are done · Mechanical floors cannot be bypassed (proof): Protected prefixes and diff/hunk thresholds force isolated review regardless of low self-ratings
28. unified-planner-and-fast-execution · The ratings decide which steps are done · Declarative gate config and human inspection (proof): Gate policy lives in `govkit/config/gates.yaml` (fail-closed validation) and `govkit framework gates` renders live policy
29. unified-planner-and-fast-execution · Tasks go to a fresh worker unless the work is small · Task runs in-context via warm-context declaration (proof): Task passing mechanical checks (`<3` pending, `verify=command`, unprotected, `risk!=high`) with fresh warm-context `Where: here: <boundary>` runs in-context
30. unified-planner-and-fast-execution · Tasks go to a fresh worker unless the work is small · Task mechanically forced to fresh worker or loop (proof): `>=3` pending tasks forces serial `loop`; non-command verify, protected files, `risk=high`, or stale/non-warm anchor forces `worker` and is admitted by `hand-core`
31. unified-planner-and-fast-execution · Tasks go to a fresh worker unless the work is small · Post-execution diff or risk escalates verification (proof): Actual `git diff` exceeding line/hunk/file thresholds, unplanned/protected file, `risk>=middle`, or non-low warm anchor dispatches an isolated fresh reviewer and blocks merge until it passes
32. unified-planner-and-fast-execution · Tasks go to a fresh worker unless the work is small · The tasks of a change (proof): Replaced by unified mechanical worker/loop forcing scenario verified in gates-core, plan, hand-core, and loop tests
33. unified-planner-and-fast-execution · Tasks go to a fresh worker unless the work is small · One small piece of work (proof): Replaced by warm-context `Where: here` declaration scenario verified in gates-core, plan, and deliver tests
34. unified-planner-and-fast-execution · Research is kept in one growing record · A question is asked (proof): `govkit research <name> "<question>" --where "<paths>"` records the question, target paths, and concerns and dispatches a research worker directly
35. unified-planner-and-fast-execution · Research is kept in one growing record · A question already answered (): no row in the plan
36. unified-planner-and-fast-execution · A session that plans reads little of the repository itself · Quick read-only checks inline (proof): Planning session runs targeted lookups within the single effective read-volume budget without hitting a 3-file cap
37. unified-planner-and-fast-execution · A session that plans reads little of the repository itself · Broad audit or external sources (proof): Broad sweeps, unknown-surface discovery, cumulative reads over budget, or external sources dispatch a research worker via `govkit research`
38. unified-planner-and-fast-execution · A session that plans reads little of the repository itself · Research that needs judgment (): no row in the plan
39. unified-planner-and-fast-execution · A session that plans reads little of the repository itself · Facts are needed (proof): Replaced by broad audit / external sources scenario using single effective read-volume budget
40. unified-planner-and-fast-execution · A session that plans reads little of the repository itself · The limit (proof): Replaced by single effective read-volume budget (`gates.yaml` default + optional `govkit.yaml` `planning.read_budget_lines` override)
41. unified-planner-and-fast-execution · A session that plans reads little of the repository itself · Too small to hand on (proof): Replaced by quick read-only checks inline within the effective read-volume budget

## Follow-ups raised
- reset-the-2-round-owner-stop-counter-per-20261218 (open): Reset the 2-round owner-stop counter per task when a task completes and moves to the next
- optimize-whole-delivery-cost-with-warm-c-20261217 (taken): Optimize whole delivery cost with warm context and bounded assignments
- group-post-review-finding-corrections-in-20261217 (open): Group post-review finding corrections into one correction task instead of reopening multiple original tasks

## What acceptance does
- Merge change/unified-planner-and-fast-execution into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
