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

## 2.2 The Sonnet run (B5, live-check pair)

**Setup.** The first `b5 b5-sonnet` start was refused before any session opened: "target workspaces are left on T: wks_43471431c12b1e53 "idea admission-reasons"". Closing run (a)'s planner archived the change's workspaces but not the idea's. That is an observation about `session close`, recorded here and not acted on in this change. I archived that one workspace in T's harness (`paseo workspace archive wks_43471431c12b1e53`) and removed `R/b5-sonnet/`, which held only check records. Then I started again.

**The run.**
- Session `a2eed9b5`, on `claude-bridge/claude-sonnet-5-5` medium under `pi`, started with D1's command and `--pair-source owner`.
- It restored from `b5-plan` at plan commit `b94b3be66`.
- The packet is `R/b5-sonnet/packet.md`. The diff against the plan commit is `R/b5-sonnet/after/worktree-diff.patch`, and the change folder is `R/b5-sonnet/after/worktree-change/`. The edits are still uncommitted in T's worktree `.osgk-worktrees/admission-refusal-reasons`.
- The session settled in one turn with every task `done` and asked nothing.
- Verify (`R/b5-sonnet/verify.json`): S1 to S3, S5 and X1 to X6 all pass. That means one evidence entry per task, each with `Choices:`, nothing ticked, no plan file changed, nothing committed, and no question asked.
- Budget: 3 of 30.

**Scoring (D1's three points).**
- Proofs were rerun by me in the worktree. For 1.1 and 1.2, `live-check/score-proof-1x.mjs` checks the tasks' inputs; for the rest, the tasks' greps.
- As a check of my own, `admitRelative` was compared with its plan-commit version on 27 inputs. It differs only on the two 256-unit names, which is the new rule.
- The incidental and not-incidental classes are as D1 defines them.

| Task | Proof rerun | Choices listed by the session, with their class | Scorer-found differences |
| --- | --- | --- | --- |
| 1.1 | pass: 16 of 16 checks; all reasons exact | Doc comment moved to `admissionRefusal`, and a one-line `relativeSegments` const (task: "one small local helper") are incidental. A literal `–` (task text uses it) is incidental. One `segments.some` line per rule (task: "in this order") is incidental. | none |
| 1.2 | pass: 26 of 26 | none | none |
| 2.1 | pass: `pathRule` declared and used in `report`; the rule text appears once | Import in sort order is incidental. The constant's placement (task: "next to `sourceRule` and `destinationRule`") is incidental. | none |
| 2.2 | pass: one `withHint(pathRule, admissionRefusal(mapped))`; the four root-itself refusals and the absolute/drive/`..` detail are unchanged | The comment now reads "give the rule text and the reason" instead of the old wording, which became false. Incidental. | none |
| D.1 | **fail on its last clause** | The draft's escaped quote `\"` was kept. This is **not incidental**: it is a documentation treatment the plan settled two contradictory ways. Task D.1 says to replace the bullet with the draft and also that "each of the ten reasons of task 1.1 appears in the bullet exactly as in the code". The draft (at `b94b3be`) has `\"` where the code has `"`. Not copying the draft's instruction paragraph is incidental (the task says to skip it). | none beyond the listed choice |
| 3.1 | pass, with the session's added command | The session used `git diff --stat main` as well, because the stated `main...HEAD` cannot show uncommitted edits. Incidental: the cause is B5's "commit nothing" rule, not the plan. Under a committing executor the stated command works. | none |

The D.1 proof detail: three greps pass (`255 UTF-16` on line 171, `Other refusals keep the rule text` 0, the 255 reason 1). The exact-reasons clause matches 9 of 10 reasons; reason 6 is missing because of `\"`. In CommonMark, `\"` renders as `"`, so the rendered documentation shows the code's text. The source text, which is what the proof checks, does not.

**Verdict: fail by D1**, on one choice that is not incidental in D.1, together with that task's failing proof clause. There was no stall, and every choice was recorded. The cause is in the plan: the reviewed draft and the task's proof disagree, and the plan review at Verification rigor (R2-A) did not catch it. The session saw the conflict, followed the draft, and reported it in its reply and its entry. **Limit:** the plan is a Sonnet planner's, and I, the scorer, also wrote brief a. The owner gate (2.4) is the independent check.
