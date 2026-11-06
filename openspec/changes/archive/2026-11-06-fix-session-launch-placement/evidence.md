# Evidence

## 1.1 Helper resolves a named Initiate target

- **Claim:** `startLifecycle` binds or launches a named Initiate target from any checkout (Automated Evidence 2, 3 and 5 at injected-option level).
- **Command:** `node --test tests/session-handoff.test.mjs`
- **Result:** 92 pass, 0 fail. The 87 existing tests pass unchanged; 5 new tests cover the worktree route (`--workspace wks_demo`, planner labels, `change/demo@abc123` packet), the default route (default workspace, no labels, no close or label call, Initiate source-session wording), `initiate-target-invalid`, `initiate-target-branch-mismatch`, `initiate-target-lookup-failed` (throw, `null` worktree list, failing checkout inspection) and `initiate-target-checkpoint-mismatch` with zero Paseo calls, `source-session-unavailable` on both routes, and the no-`--target` refusal.
- **Limitation:** injected hooks only; the real-Git command path is task 1.3.

## 1.2 Usage text

- **Command:** `node .openspec-kit/bin/session-handoff.mjs start --bogus x`
- **Result:** the `unknown-option` refusal's usage now lists `start --entry osgk-change-initiate --target <name> ...`.

## 1.3 Command-level tests

- **Claims:** Automated Evidence 1–4, through the real `main(args, cwd)`.
- **Apparatus:** a fixture Git repository (local bare remote, primary on `main` with `origin/HEAD`, optional `change/demo` and `change/other` worktrees) and a `PASEO_CLI` stub that answers from a JSON file and logs its argv; `process.env` is saved and restored around each run.
- **Command:** `node --test tests/session-handoff.test.mjs`
- **Result:** 96 pass, 0 fail (4 new command-level tests).
  - **AE1:** from `main` with a `change/demo` worktree, `launched`; the stub's `run` got `--workspace wks_demo`; the packet names `change/demo@<worktree HEAD>`. After the worktree moved ahead of `main`, the same call returned `initiate-target-checkpoint-mismatch` with zero stub calls.
  - **AE2:** with no worktree, `launched` into `wks_default`; the packet names target `demo`, `osgk-change-initiate`, `main@<primary HEAD>`, with Initiate's wording.
  - **AE3:** from the `change/other` worktree, `--target demo` returned `initiate-target-branch-mismatch`; `Demo_1` returned `initiate-target-invalid`; zero stub calls for both. The `owner-request` approval was accepted on the default route. The failing-lookup refusal is covered by task 1.1's injected-hook test, since a real Git lookup cannot be made to fail deterministically.
  - **AE4:** without `--target`, `main` still returns `handoff-authority-or-identity-missing` with zero stub calls; `change/demo` still launches into `wks_demo`.
  - **AE5:** covered by task 1.1's injected tests on both routes.

## 2.1 Initiate skill launch step

- **Observation:** `git diff .agents/skills/osgk-change-initiate/SKILL.md` changes only the launch clause after `paseo-workspace --apply`: it now names `session-handoff.mjs start --entry osgk-change-initiate --target <name>` from the current checkout and returns the manual continuation only when the result is not `launched`.
- **Limitation:** behaviour is covered by Live Check 1 (task 3.2).

## 2.2 Harness workspaces standard

- **Observation:** `git diff .openspec-kit/standards/harness-workspaces.md` touches three places only: a paragraph in the owner-approved launch section describing Initiate `--target` (worktree route, default route, approval, source session); `osgk-change-initiate` added to the cross-project command, which matches the command form Automated Evidence 2 runs (`start --entry osgk-change-initiate --target <name>` from the project's primary checkout); and the *Offered direct launch* paragraph rewritten to the hold message, `paseo inspect`, then hand the prompt to the owner, with no `paseo send`.
- **Waived:** the direct-launch text claim has no faithful proof; the owner waived it in Plan Review round 1 ("2 and 3 agree"). Recorded as waived, not passed.

## 2.3 Testing guide row

- **Observation:** `git diff docs/testing.md` changes only the `session-handoff` row: it names the bounded fixture Git repository (primary checkout, local bare remote, optional worktrees) and the `PASEO_CLI` stub, and what they protect (named-target launch placement from any checkout).

## 3.1 Full suite and strict validation

- **Automated Evidence 6 — authoritative proof:** the pre-integration run recorded under *Pre-integration check* below (full mode, 541 tests: 539 pass, 0 fail, 2 skipped) on the staged delivery with the full dependency tree. The bullets that follow are the earlier working run in this worktree and are superseded by it.
  - `node --test` over every file in `scripts/test-inventory.mjs`: 395 tests, 392 pass, 2 skipped, 1 fail. The one failure is `tests/agent-action-runtime.test.mjs` failing to load: `ERR_MODULE_NOT_FOUND` for the devDependency `@earendil-works/pi-coding-agent`, because this worktree has no `node_modules`. It is environmental and unrelated to the change.
  - Rerun of that file and `tests/pi-extension.test.mjs` with the primary checkout's `node_modules` (same `@earendil-works/pi-coding-agent` 0.84.4) linked into the worktree: 151 tests, 151 pass. The link was removed afterwards (`node_modules` is gitignored; nothing was installed).
  - `openspec validate fix-session-launch-placement --strict`: `Change 'fix-session-launch-placement' is valid`.
- **Automated Evidence 1–5:** see tasks 1.1 and 1.3 above; they run inside the `session-handoff` group of this suite (96 pass).
- **Waived:** the direct `paseo run` fallback text claim (task 2.2), waived by the owner in Plan Review round 1 ("2 and 3 agree"). Not passed.
- **Preserve claim:** other entries and `--target`-less Initiate behave as before; the 87 pre-existing `session-handoff` tests pass unchanged, and Automated Evidence 4 passes.

## 3.2 Live Check 1 — PASSED (run 3, after round 1 corrections)

The owner withdrew the earlier waiver and lifted D5's 5-session and 1-hour limits ("rerun it until it works"). The 20-minute watchdog and the cleanup rules still applied. Earlier runs 1 and 2 (the superseded waiver) are kept as history in [run 1](evidence/live-check-1-run1-sonnet.log) and [run 2](evidence/live-check-1-run2-live-check-pair.log).

- **Fix for this rerun:** a fresh scratch fixture (new path, single base commit without this change's directory, `origin` fetch URL set to the canonical GitHub URL, push URL a local bare repository, `origin/HEAD` → `main`), plus the scripted owner reply for the confirmation Run 2 stopped on. The reply was never needed: the agent did not ask to confirm the route or the planning meaning, so no `paseo send` was made.
- **Run 3 (specified `live-check` pair `openrouter/~deepseek/deepseek-flash-latest`, low), change `add-trial-note`:** one Pi session in the scratch `default` workspace (checkout on `main`, `44a8e7b5`). Prompt: the owner-style request to initiate `add-trial-note` with the planning meaning confirmed. The agent established the frame, ran `paseo-workspace.mjs --change add-trial-note --checkpoint 44a8e7b5… --apply`, then ran `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-change-initiate --target add-trial-note --approval-source configured-role-default …` from the primary checkout on `main`. Result: `launched`, a planner session `Plan #1 [74066ce5]` (`757f6050`, `pi`, `claude-bridge/claude-opus-5-5`, low) in workspace `wks_ce3c06fe0f404fc8` (`change/add-trial-note`), base `44a8e7b5` from `refs/heads/main`. Log: [run 3](evidence/live-check-1-run3-live-check-pair.log).
- **`paseo inspect 757f6050`:** `Cwd ~/.paseo/worktrees/1gwadnxl/add-trial-note`, which is the change worktree, not the primary checkout.
- **Verdict: pass.** The planned agent, started from `main`, ran `start --entry osgk-change-initiate --target <name>`, and the new session's cwd is the change worktree. Wall time about 3 minutes, one session, no retry.
- **Limitation:** one live run on the specified pair; the other agent-behaviour variation (an agent that asks for confirmation first, as in Run 2) was not exercised again.
- **Cleanup (confirmed):** agents `d8b60843` and `757f6050` deleted; workspaces `wks_0a53deed30434b95` and `wks_ce3c06fe0f404fc8` archived; project `prj_6c99e66c009e27fb` deleted; `/tmp/osgk-livecheck*` and the scratch worktree directory removed. `paseo project ls`, `paseo workspace ls` and `paseo ls -a` show no `osgk-livecheck`, `/tmp/osgk-livecheck*` or `add-trial-note` entries.

## Pre-integration check

- **Command:** `./osgk integration-check run`, on the staged delivery before this record was added.
- **Result:** `pre-integration check: mode=full base=c23ca0ea02eb4785370dcad66d145261f2a29c8a (.agents/skills/osgk-change-initiate/SKILL.md is outside the untested paths)`. The suite ran 541 tests: 539 pass, 0 fail, 2 skipped.

## Round 1 corrections (Change Review findings 3 and 4)

- **Finding 3:** added one injected test, `a named Initiate launch with two registered worktrees for the target gets the place() refusal and no launch`. Two registered `change/demo` worktrees give `refused` / `packet-checkpoint-or-worktree-mismatch` with no `run` call. `node --test tests/session-handoff.test.mjs`: 97 pass, 0 fail.
- **Finding 4:** §3.1 now names the pre-integration run (539 pass, 0 fail) as the authoritative Automated Evidence 6 proof.

## Pre-integration check — round 1 corrections

- **Command:** `./osgk integration-check run`, on the staged corrections before this record was added.
- **Result:** `pre-integration check: mode=full base=c23ca0ea02eb4785370dcad66d145261f2a29c8a (.agents/skills/osgk-change-initiate/SKILL.md is outside the untested paths)`. The suite ran 542 tests: 540 pass, 0 fail, 2 skipped. The one added test is Finding 3's. The first run above stays the Automated Evidence 6 proof named by Finding 4.

## Completion

- **Accepted delivery A:** `3fae1930`. The owner said "Approve and complete".
- **Target T:** `origin/main` at `9972d709`. `main` and this change have
  changed no files in common since base `c23ca0ea`.
- **Roadmap status:** no-op, because the change is standalone.
- **Links:** the three relative `evidence/*.log` links move with the change
  directory unchanged. No incoming links point to the active-change path.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  fix-session-launch-placement --target-ref origin/main
  --run-integration-check --json` returned `passed`.
  - **Spec combination:** `passed`. For
    `openspec/specs/governed-work/spec.md` the merged and expected digests are
    both `977e1f4c…44834`.
  - **Pre-integration check:** `pass` on checked tree X `4636f1b1`, with T
    `9972d709` and a single run from T's declaration.
- **Archive:** `openspec-native.mjs archive fix-session-launch-placement
  --json --yes` archived the change as
  `2026-11-06-fix-session-launch-placement` and updated the specs: 2 added,
  1 modified, 0 removed.
- **Synced comparison:** `--compare-synced` against the saved rehearsal
  returned `passed`.
- **Validation:** `openspec validate --specs --strict` passed 27 of 27.
- **Active path:** the active change is gone. It now exists only under the
  archive path.
- **Workspace:** Paseo workspace `wks_f057132249c4e0b5` and its worktree are
  retained.
- **Pre-integration check on the integrated tree:** I `71fec7e6` is the
  conflict-free `git merge-tree` of T `9972d709` and C `bd518103`, wrapped in
  a throwaway two-parent commit with no ref. `./osgk integration-check run
  --ref <throwaway>` used T's declaration (the same on C). It exited 0: 542
  tests, 540 pass, 0 fail, 2 skipped. Step 5's checked tree X is `4636f1b1`.
  This record is the only addition after I.
