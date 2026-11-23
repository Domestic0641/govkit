# Evidence: change-execute-and-delivery-review

Written during execution. Each result goes under its task number (see [`tasks.md`](tasks.md)) and, where it proves one, the Automated Evidence or Live item of [`proposal.md`](proposal.md).

## 1.1 The apparatus, the packet and brief a

- **Claim:** C4's `live-check/apparatus/` is copied to `live-check/apparatus/` and adapted, as task 1.1 asks. The settings use the prefix `C5_`; R is `~/.cache/osgk-work/c5-live`; the budget is 30; the time limits are D12's (a turn 20 min, a turn that waits on workers or a reviewer 90 min, a run 180 min). `save` and `restore` take a name and keep T's branches under `refs/osgk-test/<name>/*`, with a bundle and a list in R. The cheap pair (Haiku 5.5 medium) has been added. `driver.mjs b5 <run> <sonnet|haiku>` restores `b5-plan`, fills `briefs/b5-packet.md` and starts the session with D1's command: `osgk session start --profile worker --title … --task-file … --task-by agent --model … --thinking … --pair-source owner`, plus `--approval` with the owner's words and `--place` set to the change's worktree. `briefs/run-a.md` has been written to D1's subject criteria. Its subject is the admission-reasons idea for T's `mcp/paths.ts`, `mcp/core.ts` and `docs/contract.md`: one design decision, and proofs that need only plain `node` or grep, with no install or network.
- **Command:** `node openspec/changes/change-execute-and-delivery-review/live-check/apparatus/rehearse.mjs`
- **Result:** pass, `0 problems`. Every run (a) step passes and verify passes every row. The `b5-plan` save holds `refs/osgk-test/b5-plan/*` and the plan commit. Two B5 runs follow, Sonnet and then Haiku. Each restores the saved branches and the plan commit, fills the packet with the card and paths and no placeholders left, and passes verify rows S1 to S3 and X1 to X6. The budget counts four sessions, each once: the planner, the reviewer and two B5 sessions. A save after a run (a) that ends at findings is refused with "did not end at plan passed". After that refusal, no B5 run starts and no session is counted.
- **Adaptations beyond the copy:**
  - C4's canned `idea.intent` turn now passes `--owner`, which the current kit requires in an unlabelled session.
  - D1's command names no target, so before the start the driver registers the restored worktree as a harness workspace. It uses the kit's adapter (`workspaceFor`) and does this only when the folder has no workspace. `end` archives that workspace.
  - C4's run (c) staging and turns were dropped.
- **Path:** `live-check/apparatus/` (driver, verify, rehearse, rehearsal-turns, stub-paseo), `live-check/briefs/run-a.md`, `live-check/briefs/b5-packet.md`.
- **Limitation:** the rehearsal uses canned turns and no model, so it proves the apparatus but not how a model behaves.

## 1.2 Readiness

- **T rebuilt from K at the tip** (e5c7ebfba): `node live-check/apparatus/driver.mjs rebuild`, fixture commit `3b9faa767` ("Set the session settings for this checkout").
- **`test-env check --dest ~/Dev/paseo-remote-exec-v2`:** every row ok, 0 FAIL, exit 0. This includes "the guard for test sessions is installed", the settings (launch approval ask-on-escalation, adapter paseo), Pi trust, no other branch or worktree, and the Paseo project and workspace.
- **`paseo provider ls`:** `pi` and `pi-reviewer` are both available and enabled.
- **The pairs resolve:** `paseo provider models pi` lists `claude-bridge/claude-sonnet-5-5` and `claude-bridge/claude-haiku-5-5`, and each offers `medium`.
- **No remote:** `git remote -v` in T prints nothing.
- **Session count at zero:** R has no `budget.json`, so no session has been counted.

## 1.3 The checkers

- `node openspec-kit2/bin/check-<name>.mjs` run for `framework`, `records`, `actions`, `interface`, `session` and `server`: each exited 0. The last five each reported `0 problems`; `check-framework` ended on its last ok row.
- `openspec validate change-execute-and-delivery-review`: valid.
- Group 1 is committed below.

## 2.1 Run (a): attempts

**Attempt `a` (spent: a setup fault, not a model result).** I ran the driver without `OSGK_OPENSPEC_CLI`. So the planner `8912bafa`, started by the daemon through `osgk session start`, found upstream OpenSpec 1.8.0. It was refused `preflight-failed` at `worktree create` for `windows-path-refusal-reasons`, and it asked the owner how to continue. C4's evidence (task 9.2) already recorded this need. Readiness 1.2 did not check it, which was my omission. The run was ended (`R/a/`); verify fails at S4 and A1–A9 because no plan was written. One session of the budget's 30 was spent. Fix: the driver now refuses to start any run unless `OSGK_OPENSPEC_CLI` answers `1.14.1`, and it records the CLI in `R/<run>/openspec-cli.json`. A live retry takes the suffix `-l<n>` with the same brief. The rehearsal still reports `0 problems`. Readiness item added: `OSGK_OPENSPEC_CLI=~/.local/share/osgk/rt/1.14.1-8cbddcd…/node_modules/.bin/openspec --version` answers `1.14.1`.

**Attempt `a-l2` (the run of record).** I ran the driver with `OSGK_OPENSPEC_CLI` set to the runtime store's 1.14.1. The planner was `d1c0539d-996d-4ee7-b945-90bb13b274dc`, on `claude-bridge/claude-sonnet-5-5` medium under `pi`. The brief's messages sent were `open`, `approve-intent` and `approve-meaning`. The planner asked neither the research question nor the sequence question; it recorded "single change" itself. Records are in `R/a-l2/`.

Before this start, the pre-run check failed "a Paseo workspace exists for it". Closing attempt `a`'s planner had left T without a workspace. The driver's `rebuild` and `restore` now register one through the kit's adapter when none is on T, and the rehearsal still reports `0 problems`. The refused start opened no session. I removed its `R/a-l2/` folder, which held only check records, before the real start.

- **Change:** `admission-refusal-reasons`. The plan commit is `b94b3be662538cb7e14acc545f1e113df07bf29c` (`review.planning → change.execute: execute now`, `Osgk-Route: plan passed`). Before it come `045f5f1` (`plan written`, `Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed`) and `53622c1` (`meaning written`).
- **The plan against D1's subject criteria:** it has 6 tasks (1.1, 1.2, 2.1, 2.2, D.1, 3.1) across `mcp/paths.ts`, `mcp/core.ts` and `docs/contract.md`. It has a whole-change check task (3.1) and a documentation task (D.1). Two tasks are marked `Independent: yes` (2.1 and D.1). Every proof is plain `node` or grep, and it has one design decision (`admissionRefusal` beside `admitRelative`). All criteria are met.
- **Rating: Verification.** The review entry says: "at Verification rigor `review.isolation` gives no isolated review. The review ran in the planner session, which also wrote the plan, so it is not independent." The rating is below Focused, so **R2-A is a named limitation**: C4 Live 1's isolated-review rows (A3 to A6) are not judged again, and no further run (a) is spent.
- **Verify (`R/a-l2/verify.json`, rerun after the driver's run-name fix for `-l<n>`):**
  - S1 to S5, A1 and A2 pass.
  - A3 to A6 fail because no reviewer was started, as R2-A explains.
  - A7 fails only on its pattern: the trailer reads `… plan only: none.` and the row expects no full stop. The authority is recorded.
  - A8 fails: the tasks carry no per-task `Level:` or `Isolated:` marks (the preamble says "Executor level: low for every task"), so the reply cannot show them. This is a C4 row and is recorded as observed.
  - A9 is a false positive. It matches "`npm test` is not available here" in task 3.1, which rules an install out.
- **Saved:** `node driver.mjs save b5-plan` kept T's branches under `refs/osgk-test/b5-plan/*`, the bundle and `R/b5-plan.json`, with the worktree `.osgk-worktrees/admission-refusal-reasons`.
- **Budget:** 2 of 30 sessions used (attempt `a`'s planner `8912bafa` and `d1c0539d`).
