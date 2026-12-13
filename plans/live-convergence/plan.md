# Plan: live-convergence

Items: live-convergence-proof
Risk: high: Includes a paid, unrecoverable bounded live trial running real agent sessions and Paseo terminals on the host, plus changes to delivery-finding settlement and launcher environment/workspace handling.
Openness: middle: Evidence-only delivery finding settlement has a design choice (route-level disposition over accepted delivery findings vs settle-time flag vs new status/touch value), while the scratch boundary and live-trial method are constrained by existing seams and `standards/live-check.md`.
Reach: middle: Touches multiple cooperating modules across review, sessions, and execution (`deliver.mjs`, `action.mjs`, `launch.mjs`, `hand.mjs`, docs, and tests).

## Executive summary
- Prevent unresolved evidence-only delivery findings from bypassing re-verification by requiring every `corrected` or `accepted` `touches: delivery` finding on a `delivery-review` entry to be mapped in `--disposition` (`=<task>` for code fixes, or `=review` so the delivery reviewer verifies the evidence/decision before the change can pass).
- Guard disposable trial starts in `launch.mjs` by stripping inherited caller workspace/session environment variables (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) on worker/helper starts and enforcing workspace/cwd placement verification unconditionally when a cwd is reported.
- Scope the worker hand-over prompt's "Commit nothing" instruction in `hand.mjs` to the change worktree so live-check workers can commit inside disposable scratch checkouts while keeping the change-worktree HEAD pin intact.
- Run a bounded live trial (1 pilot with at most 2 setup fixes, then 3 counted runs, 15-minute per-run / 60-minute total wall-clock cap, private `TMPDIR` inside the disposable checkout, verified clean teardown) to prove real Paseo terminal-host execution, serial loop execution, recoverability, and end-to-end delivery convergence, recorded in `govkit/audit/live-convergence-trial.md`.
- Left out: shipping a general scratch-trial CLI command or hiding/removing scratch runs (`scratch-runs-leave-nothing`), re-fixing already-landed loop filing receipt or wait-timeout code, and promising a per-run dollar spend cap.

## Parts affected
- `govkit/bin/lib/deliver.mjs`: include `accepted` `touches: delivery` lines of the current `delivery-review` entry in the delivery-disposition set so they cannot vanish without re-verification (allowing `=review` only for `accepted`, while `corrected` maps to `=review` or `=<task>`) · used by: `action.mjs`, `hand.mjs`, `deliver-check`
- `govkit/bin/lib/action.mjs`: enforce `--disposition` coverage over both `corrected` and `accepted` `touches: delivery` lines on `corrected` and `delivery corrected` routes, refusing any unmapped `accepted` line or any attempt to map `accepted` to a code task · used by: `govkit/bin/govkit.mjs`, `deliver.mjs`
- `govkit/bin/lib/launch.mjs`: strip inherited caller workspace/session env (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) on worker/helper starts and enforce placement cwd verification unconditionally when a cwd is reported · used by: `hand.mjs`, `loop.mjs`, `govkit/bin/govkit.mjs`
- `govkit/bin/lib/hand.mjs`: scope the three "Commit nothing" prompt/packet lines to the change worktree (`pinnedProblem` HEAD pin unchanged) · used by: `govkit/bin/govkit.mjs`, `loop.mjs`
- `govkit/bin/lib/loop.mjs`: ensure passing tasks' changed paths are recorded in `st.authorized` so `dirtyBlocker` does not treat a prior passing task's uncommitted edits from the same loop run as external changes · used by: `govkit/bin/govkit.mjs`, serial execution loop
- `govkit/docs/action-command.md`: document that `accepted` `touches: delivery` findings on a delivery review must be mapped to `=review` so the reviewer verifies the evidence/decision · used by: planners and maintainers reading command behaviour
- `govkit/docs/hand-over.md`: document the stripped caller env and placement verification on worker starts · used by: maintainers and live-trial operators
- `new: govkit/audit/live-convergence-trial.md`: record the bounded live-trial setup, counted runs, pass/fail outcomes, and teardown verification · used by: owner acceptance and future convergence audits
- `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`: focused tests pinning the `accepted` delivery-finding `=review` requirement, env stripping, placement verification, scoped commit wording, and serial-loop `authorized` dirty-worktree tracking · used by: everyday test suite
- Evidence read: `govkit/audit/loop-filing-and-timeout-trial.md` (0 of 3 passes: `/tmp` redirect leak and `accepted` evidence-only finding bypass), `govkit/audit/rules-trimmed-trial.md` (inherited `PASEO_WORKSPACE_ID` wrong cwd), `govkit/audit/atomic-task-slicing-trial.md` (unverified scratch workspace/launcher), `govkit/audit/rules-evidence.md` (accepted-line semantics).

## Actions that need a yes
- Create and remove a disposable scratch git repository and temporary Paseo workspace/terminal on this host outside the change's worktree to run the bounded live trial (1 pilot + 3 counted runs, 15 min per run / 60 min total wall-clock cap), and verify clean teardown afterwards.

## What changes where

| Part | Where | What changes |
|---|---|---|
| `deliver.mjs` | `deliveryCorrections` / delivery-disposition helper | Include `accepted` `touches: delivery` lines of the current `delivery-review` entry in the lines requiring disposition (`=review` only for `accepted`; `=review` or `=<task>` for `corrected`). |
| `action.mjs` | `declareDispositions` | Require every `corrected` and `accepted` `touches: delivery` line of the current delivery review to be mapped in `--disposition`; refuse unmapped `accepted` lines and refuse mapping `accepted` to a code task. |
| `launch.mjs` | `startWorker` (Paseo & CLI), `createWithNotice`, placement check | Build a sanitized child env without inherited `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*` for launched workers/helpers; check `actual` vs `cwd` unconditionally when `actual` is reported. |
| `hand.mjs` | loop packet, `# Inputs`, launcher prompt (3 sites) | Scope "Commit nothing" to "Commit nothing in the change worktree." |
| Live trial | `govkit/audit/live-convergence-trial.md` | Bounded live trial (1 pilot + 3 counted runs, 15 min/run, 60 min total, private `TMPDIR` inside disposable root) proving real Paseo terminal host, serial loop, recoverability, convergence, and clean teardown. |

## Kit text proof
not applicable: no kit text changes (no files in `govkit/cards/`, `govkit/rules/`, `govkit/preamble/`, `govkit/records/`, or `govkit/standards/` are modified).

## Simpler alternatives considered
- Guidance-only in `govkit/rules/findings.md` and `govkit/cards/planning.md`: rejected because the `loop-filing-and-timeout` live trial already had the guidance hint in `action.mjs:909` and `rules/findings.md:13`, yet two of three counted runs still marked the unresolved evidence finding `accepted` and bypassed re-verification.
- Prose-only scratch trial instructions without stripping inherited env in `launch.mjs`: rejected because `rules-trimmed-trial.md` showed inherited `PASEO_WORKSPACE_ID` caused a trial launch to reuse the caller's workspace before the agent even read the prompt.

## Decisions

### Evidence-only delivery finding settlement guard
- **Choice:** Require every `corrected` or `accepted` `touches: delivery` line of the current `delivery-review` entry to be mapped in `--disposition` at the correction route (`=review` only for `accepted`, `=review` or `=<task>` for `corrected`), so no `accepted` delivery finding can bypass re-verification.
- **Why:** Prevents any agent from closing an unresolved evidence finding as `accepted` without the delivery reviewer verifying the evidence or decision, while keeping genuine accepted decisions (such as `complete.mjs` permission lines) intact and avoiding size-limited kit-text template churn.
- **Rejected:** Adding a `--decision` flag on `finding settle ... accepted` (still allows an agent to bypass verification without evidence) or adding a new settlement status / `touches: verification` value (touches `plan-ledger.md` and broad test fixtures).

### Scoping the worker prompt's commit rule under execution R6
- **Choice:** Scope the three prompt/packet lines in `hand.mjs` to the change worktree and leave `capabilities/execution.md` R6 unchanged.
- **Why:** Matches the existing code backstop (`hand.mjs:883-886` `pinnedProblem` HEAD pin) and the approved item `live-convergence-proof` ("No requirement changes" under execution), while unblocking live-check workers that must commit inside disposable checkouts.
- **Rejected:** Rewriting `capabilities/execution.md` R6 in this change, which would expand scope into a requirement change outside the approved item.

### Scratch tool-output confinement
- **Choice:** Confine scratch live-trial tool output by setting a private `TMPDIR` inside the disposable checkout root, adding a one-line scope instruction, and mechanically verifying post-run that no files were created in system `/tmp` or outside the disposable root, then tearing down cleanly.
- **Why:** Reuses existing OS env semantics and mechanical verification without introducing container/sandbox dependencies.
- **Rejected:** OS-level container/`bwrap` sandboxing (outside the approved item) or prose-only instructions (failed in `loop-filing-and-timeout-trial.md`).

### Bounded live trial parameters
- **Choice:** Run 1 pilot (at most 2 setup fixes per `standards/live-check.md`) followed by 3 counted runs, bounded by a 15-minute per-run / 60-minute total external wall-clock watchdog, proving real Paseo terminal host (`startTerminal`/`terminalState`/`stopTerminal`), serial loop execution, recoverability, end-to-end delivery convergence, and clean teardown, recorded in `govkit/audit/live-convergence-trial.md`.
- **Why:** Follows `standards/live-check.md` and respects the approved item's note that the host usage interface does not expose a per-run dollar spend cap.
- **Rejected:** Fake-Paseo unit tests alone, which cannot prove real Paseo terminal creation/send-keys or real agent convergence.

## Risks and assumptions
- Assumes: `paseo` CLI honours `--workspace`/`--cwd` cleanly once inherited `PASEO_WORKSPACE_ID` and `PASEO_AGENT_ID` are stripped, to be verified in the pilot run of the bounded live trial (not checked)
- Assumes: Existing tests that settle delivery-review findings as `accepted` (if any) can map them to `=review` without changing their intent (checked: research report #236 found no existing test asserting `accepted` on a delivery-review line).
- Risk: A live trial subject could still write to a hardcoded absolute `/tmp/...` path despite private `TMPDIR` → mitigated by the scope instruction and a post-run boundary check that fails the run and cleans up any leaked file.
- Risk: Real Paseo terminal or agent sessions in the bounded live trial could hang or run long → mitigated by the external 15-minute per-run / 60-minute total wall-clock watchdog and `stopLoopHost` + `terminalState` teardown verification.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|

## Not included
- Shipping a general scratch-trial CLI command or hiding/removing scratch runs as a new sessions requirement (covered by `scratch-runs-leave-nothing`).
- Re-fixing already-landed loop filing receipt or wait-timeout code, or closing `loop-filing-and-timeout` / `loop-wait-timeout` records.
- Promising a per-run dollar spend cap (the host usage interface reports quotas/balances rather than per-run spend; the trial uses a bounded run count and wall-clock limit).
- OS-level sandboxing (`bwrap`/containers) for scratch trials.

## Research relied on
- `#236` — Established that `finding settle` never checks entry kind or status/touches combinations, `deliveryCorrections` silently drops `accepted` lines, and guidance-only failed 2 of 3 trial runs; mapped all affected surfaces and options.
- `#237` — Established that `launch.mjs` inherits `PASEO_WORKSPACE_ID`/`PASEO_AGENT_ID` on all three start paths and skips placement checks for non-primary starts, `hand.mjs` emits "Commit nothing" in three places backed by a HEAD pin, and `loop.mjs` needs an external wall-clock watchdog for a bounded trial.


## Tasks

### Tests
- `tests/govkit/action-intent.test.mjs`: protects the rule that `accepted` `touches: delivery` delivery-review findings must be mapped to `=review` (refusing unmapped `accepted` lines and refusing task mappings on `accepted` lines) · regression risk: a future filter change could again silently drop `accepted` delivery lines from `deliveryCorrections` · cheapest faithful test: in-process route tests on existing action-intent fixtures · Task 1.
- `tests/govkit/delivery-gates.test.mjs`: protects mixed delivery-correction rounds where one `corrected` finding reopens a task and one `accepted` finding maps to `=review` · regression risk: reopening a task could drop the review-only disposition or vice versa · cheapest faithful test: existing delivery-gates fixture · Task 1.
- `tests/govkit/launch.test.mjs` and `tests/govkit/launch-contract.test.mjs`: protect stripping inherited `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, and `PI_*` on Paseo, CLI, and `createWithNotice` starts, plus unconditional placement cwd verification · regression risk: a future `runJson`/`spawn` call could omit the sanitized env or weaken `checkWhere` · cheapest faithful test: existing fake-Paseo and stub-spawn unit tests · Task 2.
- `tests/govkit/loop-hand.test.mjs`, `tests/govkit/hand-packets.test.mjs`, and `tests/govkit/hand-rereview.test.mjs`: protect the scoped "Commit nothing in the change worktree." packet/prompt wording · regression risk: accidental revert to unscoped wording blocking live-check workers · cheapest faithful test: updating existing exact-contract assertions · Task 3.
- `tests/govkit/loop.test.mjs`: protects multi-task serial loop `authorized` path tracking so `dirtyBlocker` does not block task 2 on task 1's own uncommitted edits · regression risk: any serial loop with 2+ tasks would stop after task 1 · cheapest faithful test: in-memory loop unit test · Task 6.
- Bounded live trial (large test, run once as Task 5, not part of the everyday suite): proves real Paseo terminal host (`startTerminal`/`terminalState`/`stopTerminal`), serial loop execution, recoverability, end-to-end delivery convergence, private `TMPDIR` boundary, and clean teardown · distinct value: fake-Paseo unit tests cannot exercise a real Paseo daemon or real agent settlement behaviour · runs only during this change's Task 5 and is retired once recorded in `govkit/audit/live-convergence-trial.md` · Task 5.

### Documentation
- `govkit/docs/action-command.md` · reader: planners and maintainers · kind: policy/context · point: `accepted` `touches: delivery` findings on a delivery review must be mapped to `=review` so the reviewer verifies the evidence or decision before delivery passes · Task 4.
- `govkit/docs/hand-over.md` · reader: maintainers and live-trial operators · kind: policy/context · point: worker/helper starts strip inherited caller workspace/session env (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) and verify placement cwd · Task 4.

### 1. Require disposition mapping for accepted delivery-review findings
Realizes: live-convergence-proof
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/deliver.mjs`: include `accepted` `touches: delivery` lines of the current `delivery-review` entry in the delivery-disposition set alongside `corrected` `touches: delivery` lines, keeping each line's status (`corrected` vs `accepted`) visible to callers and updating the `deliveryCorrections` comment to document both statuses.
- 1.2 `govkit/bin/lib/action.mjs`: update `roundLine`, `declareDispositions`, and the refusal/hint messages (`:909,:1409,:1420,:1473`) on both `corrected` and `delivery corrected` routes so every `corrected` and `accepted` `touches: delivery` line of the current delivery review must be mapped in `--disposition`; refuse unmapped `accepted` lines (`no-disposition`), and refuse mapping an `accepted` line to a code task (`bad-disposition`, allowing `=review` only for `accepted`).
- 1.3 `tests/govkit/action-intent.test.mjs`: add focused tests proving an `accepted` `touches: delivery` delivery-review finding without `--disposition <id>=review` is refused (`no-disposition`), mapping it to a task is refused (`bad-disposition`), and mapping it to `=review` routes back to `delivery-review` with no task reopened.
- 1.4 `tests/govkit/delivery-gates.test.mjs`: add a focused test proving a mixed round (one `corrected` delivery finding mapped to a task + one `accepted` delivery finding mapped to `=review`) reopens only the mapped task and preserves the review disposition.
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/delivery-gates.test.mjs` exits 0 with all new and existing cases passing.
Where: a worker
Profile: cheap-executor: small mechanical code and test change with a command-run proof

### 2. Strip inherited caller workspace/session env and enforce placement verification in launcher
Realizes: live-convergence-proof
Write: `govkit/bin/lib/launch.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/launch-contract.test.mjs`
Read: `govkit/bin/lib/hand.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/launch.mjs`: add a helper that copies `env` with inherited `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, and `PI_*` removed, and pass that sanitized env to `runJson` on the Paseo start path (`startWorker`), to `spawn` on the CLI start path (`startWorker`), to the helper spawn in `createWithNotice`, and to `startTerminal`.
- 2.2 `govkit/bin/lib/launch.mjs`: in `startWorker`'s `checkWhere`, compare `actual` against `cwd` using `sameFolder(actual, cwd)` unconditionally whenever `actual` is reported (leaving `primaryResearch`'s existing inspect branch untouched and adding no new inspect branch when `actual` is omitted).
- 2.3 `tests/govkit/launch.test.mjs`: add focused tests proving `startWorker` (Paseo and CLI paths) and `startTerminal` strip inherited `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, and `PI_*` from the child process env and `startWorker` rejects/archives a session started in a mismatched cwd.
- 2.4 `tests/govkit/launch-contract.test.mjs`: add or update a focused test proving `createWithNotice` passes the sanitized env without inherited caller workspace/session vars.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` exits 0 with all new and existing cases passing.
Where: a worker
Profile: cheap-executor: small mechanical code and test change with a command-run proof

### 3. Scope worker hand-over commit instruction to the change worktree
Realizes: live-convergence-proof
Write: `govkit/bin/lib/hand.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`
Read: `govkit/bin/lib/loop.mjs`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/hand.mjs`: update the three "Commit nothing." lines (loop packet pinned terms, packet `# Inputs`, and launcher prompt) to "Commit nothing in the change worktree.", leaving the `pinnedProblem` HEAD check unchanged.
- 3.2 `tests/govkit/loop-hand.test.mjs`: update the pinned prompt/packet assertion to match "Commit nothing in the change worktree."
- 3.3 `tests/govkit/hand-packets.test.mjs`: update the two pinned packet/prompt assertions to match "Commit nothing in the change worktree."
- 3.4 `tests/govkit/hand-rereview.test.mjs`: update the pinned prompt assertion to match "Commit nothing in the change worktree."
Proof: `node --test tests/govkit/loop-hand.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs` exits 0 with all cases passing.
Where: a worker
Profile: cheap-executor: small mechanical wording and test update with a command-run proof

### 4. Document delivery-disposition and launcher env/placement policy
Realizes: live-convergence-proof
Write: `govkit/docs/action-command.md`, `govkit/docs/hand-over.md`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: ineligible: documentation wording requires editorial judgment
Actions: none
- 4.1 `govkit/docs/action-command.md`: update the `--disposition` policy section to state that `accepted` `touches: delivery` findings on a delivery review must be mapped to `=review` so the reviewer verifies the evidence or decision before delivery passes.
- 4.2 `govkit/docs/hand-over.md`: update the launcher/start policy section to state that worker/helper starts strip inherited caller workspace/session env (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) and verify placement cwd.
Proof: `grep -q "=review" govkit/docs/action-command.md && grep -q "PASEO_WORKSPACE_ID" govkit/docs/hand-over.md` exits 0 and confirms both doc updates are present.
Where: a worker
Profile: strong-architect: AGENTS.md requires strong-architect for documents and final wording

### 5. Run bounded live convergence trial and record audit report
Realizes: live-convergence-proof
Write: `new: govkit/audit/live-convergence-trial.md`
Read: `govkit/standards/live-check.md`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: ineligible: bounded live trial requires real host execution, pilot/setup judgment, and audit reporting
Actions: Create and remove a disposable scratch git repository and temporary Paseo workspace/terminal on this host outside the change's worktree to run the bounded live trial (1 pilot + 3 counted runs, 15 min per run / 60 min total wall-clock cap), and verify clean teardown afterwards.
- 5.1 (no file): verify the selected live launcher can create and use a fresh scratch Paseo workspace and real Paseo terminal (`startTerminal`, `terminalState`, `stopTerminal`) in a disposable checkout outside this repository with private `TMPDIR` inside the disposable root and stripped caller env; seed the scratch change cleanly through `plan-review` passed and `start execute` before starting the loop, and run 1 pilot (at most 2 setup fixes per `govkit/standards/live-check.md`) under a 15-minute wall-clock watchdog.
- 5.2 (no file): run 3 counted live runs (each bounded by a 15-minute wall-clock watchdog, 60 minutes total) exercising serial loop execution (`loop start`/`run`), recoverability, and end-to-end delivery convergence including an evidence-only delivery-review finding (`=review`), checking after each run that no files leaked to system `/tmp` or outside the disposable root and that `stopLoopHost` + `terminalState` + workspace archive + scratch folder removal leave a clean host.
- 5.3 `new: govkit/audit/live-convergence-trial.md`: record the pre-stated pass criteria, pilot outcome, each of the 3 counted runs (`n of 3`), terminal-host proof, loop execution and recoverability evidence, boundary check results, and teardown verification (no raw transcripts).
Proof: `test -s govkit/audit/live-convergence-trial.md && grep -q "of 3" govkit/audit/live-convergence-trial.md` exits 0, and the audit report records clean teardown with no leftover scratch workspaces, terminals, or `/tmp` files.
Where: a worker
Profile: normal-planner: live trial execution, setup judgment, and audit reporting


### 6. Preserve passing task edits in loop authorized paths across serial tasks
Realizes: live-convergence-proof
Write: `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/hand.mjs`
Mechanical: eligible
Actions: none
- 6.1 `govkit/bin/lib/loop.mjs`: ensure that when a task attempt passes (`collect` / `accept`), all paths modified by that passing task are recorded in `st.authorized` (including when `collect` compares baseline after the worker finishes or when `at.baseline` is absent) so `dirtyBlocker` does not treat a prior passing task's uncommitted edits from the same loop run as changes from outside the run.
- 6.2 `tests/govkit/loop.test.mjs`: add a focused test proving a 2-task serial loop where task 1 leaves uncommitted edits in its `Write` files advances cleanly to task 2 without triggering `dirtyBlocker`, while genuinely external edits still block.
Proof: `node --test tests/govkit/loop.test.mjs` exits 0 with all new and existing cases passing.
Where: a worker
Profile: cheap-executor: small mechanical bug fix and unit test with a command-run proof
