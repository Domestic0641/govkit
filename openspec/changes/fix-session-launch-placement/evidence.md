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

- **Automated Evidence 6.**
  - `node --test` over every file in `scripts/test-inventory.mjs`: 395 tests, 392 pass, 2 skipped, 1 fail. The one failure is `tests/agent-action-runtime.test.mjs` failing to load: `ERR_MODULE_NOT_FOUND` for the devDependency `@earendil-works/pi-coding-agent`, because this worktree has no `node_modules`. It is environmental and unrelated to the change.
  - Rerun of that file and `tests/pi-extension.test.mjs` with the primary checkout's `node_modules` (same `@earendil-works/pi-coding-agent` 0.84.4) linked into the worktree: 151 tests, 151 pass. The link was removed afterwards (`node_modules` is gitignored; nothing was installed).
  - `openspec validate fix-session-launch-placement --strict`: `Change 'fix-session-launch-placement' is valid`.
- **Automated Evidence 1–5:** see tasks 1.1 and 1.3 above; they run inside the `session-handoff` group of this suite (96 pass).
- **Waived:** the direct `paseo run` fallback text claim (task 2.2), waived by the owner in Plan Review round 1 ("2 and 3 agree"). Not passed.
- **Preserve claim:** other entries and `--target`-less Initiate behave as before; the 87 pre-existing `session-handoff` tests pass unchanged, and Automated Evidence 4 passes.

## 3.2 Live Check 1 — WAIVED (not passed)

Round 3 of `plan-review.md` records the owner decision: one fresh-scratch retry, else waive 3.2.

- **Setup retry:** a fresh scratch copy of the delivered tip at a new path (`/tmp/osgk-livecheck-f7a5995b`, a single base commit without this change's directory). `origin` fetch URL was set to the canonical GitHub URL, with a local bare push URL, before the first Paseo launch. A direct `inspectBundledSource` call returned `source-development`.
- **Blocker did not recur.** The earlier `source-checkout-identity-unqualified` extension-load failure did not occur. Both Paseo-launched Pi sessions loaded the extension and ran. The cause of the first failure is still unknown, and I did no further investigation.
- **Run 1 (non-conforming model):** by my error, this ran on `claude-bridge/claude-sonnet-5-5` (low) instead of the plan's `live-check` pair (`openrouter/~deepseek/deepseek-flash-latest`, low). The agent established the frame, ran `paseo-workspace --apply`, then ran `session-handoff.mjs start --entry osgk-change-initiate --target add-readme-note --approval-source owner-request ...` from the primary checkout on `main`. It reported a launched planner session (`Plan #1 [dfab0ca9]`, agent `85141f4`). `paseo inspect` showed its `Cwd` as the change worktree `~/.paseo/worktrees/2fc0spcq/add-readme-note`, workspace `change/add-readme-note`. Mechanically this meets the pass condition, but not on the specified model pair. Log: [run 1](evidence/live-check-1-run1-sonnet.log).
- **Run 2 (specified `live-check` pair), change `add-trial-note`:** the agent drafted the plan and stopped to ask the owner to confirm the roadmap relationship, despite the pre-agreed confirmation in the prompt. It never called `start`. This is not a pass. Log: [run 2](evidence/live-check-1-run2-live-check-pair.log).
- **Verdict:** no conforming pass on the specified pair. Task 3.2 is **waived**, not passed, under the owner's "else waive 3.2" fallback. The owner approved one retry and no further investigation, so I ran no further sessions. Two sessions were used, within the 5-session budget.
- **Known limitation:** no conforming (`live-check` pair) live run showed the Initiate skill text and helper working together. Run 1 is non-conforming supporting observation only. Automated Evidence 1–5 (96 passing tests at command level against a `PASEO_CLI` stub) remain the proof of placement logic. Human Acceptance 1 remains the real-use check. Change Review should judge whether the run-1 observation is enough.
- **Cleanup (confirmed):** every scratch agent (`609ea3eb`, `0f3500d9`, `85141f4`) was deleted. Both scratch projects and their workspaces were deleted: `prj_5755be3c5ced95d5` with `wks_bed67b4430824077`, and `prj_624182ca71b2c841` with `wks_eb50318b2ea8e631` and `wks_1a0492b59c40c74a`. `/tmp/osgk-livecheck*` and the orphaned scratch worktree `~/.paseo/worktrees/2fc0spcq` were removed. `paseo project ls`, `paseo workspace ls` and `paseo ls -a` show 0 entries with the `osgk-livecheck-` prefix, `add-readme-note` or `add-trial-note`.

## Pre-integration check

- **Command:** `./osgk integration-check run`, on the staged delivery before this record was added.
- **Result:** `pre-integration check: mode=full base=c23ca0ea02eb4785370dcad66d145261f2a29c8a (.agents/skills/osgk-change-initiate/SKILL.md is outside the untested paths)`. The suite ran 541 tests: 539 pass, 0 fail, 2 skipped.
