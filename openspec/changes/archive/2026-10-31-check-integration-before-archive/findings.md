# Findings

## Change Review round 1 — 2026-10-31

- **Entry provenance:** automatic. Execute's frozen delivery packet returned to this planner for checkpoint `1f6aa21e` (tree `00817b06`, recorded pre-integration `pass`).
- **Baseline / checkpoint:** `ef0999b7` (plan-stable) → `1f6aa21e` on `change/check-integration-before-archive`, clean; trusted base `d60d7033`.
- **Coverage / rigor:** `new`, round 1 of the current count; Focused; isolated read-only Stage 1.
- **Stage 1:** reviewer session `9716e0ae-7b00-4eba-953f-1af3a09e7709`, `pi-reviewer`, `claude-bridge/claude-sonnet-5-5` at `medium` (host planner default under `ask-on-escalation`). Helper validation: no problems.
- **Independent checks in this session:** 14/14 tasks complete (`openspec instructions apply`); ordinary preflight passes; `node --test tests/*.test.mjs` → 519 tests, 517 pass, 0 fail, 2 skipped.
- **Reviewer limits:** it read the helper, library, Complete step 11, design, proposal, tasks and evidence only; it ran nothing and did not read the Execute/Review skill text, standards, tests or delta specs.

### Findings

- **CR1-1 (implementation, minor-to-medium): confirmed.** `storeOptions` returns `env: {...process.env, ...entries}` and `runCheck` merges it as `{...env, ...store.env}` (`.openspec-kit/lib/integration-check.mjs:225,242`), so the whole of `process.env` overrides any caller-supplied command `env`. Design D1 says only the two store variables are merged. No caller passes `env` today. Remedy: merge only the filtered store entries into the command environment; use `process.env` plus entries only for git calls; add a test with a custom `env` plus `storeEnv`.
- **CR1-2 (implementation and skill text, material): confirmed.** `passStillBinds` keys declarations on `declarationFrom:declarationDigest`, where the recorded `declarationFrom` is a resolved commit id. Complete step 11 (`.agents/skills/osgk-change-complete/SKILL.md` lines 445–452) says only "the same declaration digests in T and C" and never says how to build `declarations`. At step 11 the branch declaration's commit is `C`, not the pre-archive `HEAD`, so a literal agent either cannot build the argument or never matches, and the check reruns every time for a change carrying its own declaration. Remedy: key on role (`T` or branch) plus digest, state the exact `declarations` array in step 11, and add an AE-4 case for a branch-held declaration.
- **CR1-3 (evidence, material): confirmed.** Design claim "Review checks an archived correction (change)" is mapped to LE-2's second scenario, but `evidence.md` LE-2d records a read-only run that produced only the unresolved path. The no-defect finding and Complete's resume at step 11 with the correction's descendant as `C` were never exercised live. Remedy: run those two observations as extra live scenarios under task 4.2, or record the claim as partially proved with the owner's explicit acceptance of the gap.
- **CR1-4 (evidence limitation, minor): confirmed.** All live checks ran on the cheaper deepseek model at `low`, one run per scenario, from a scratch base rather than the final checkpoint; LE-1a showed two unexplained CLI test failures in the scratch worktree. Remedy: state this in the acceptance material. A rerun on the final checkpoint is optional.
- **CR1-5 (record, minor): confirmed.** Task 3.6 is checked, but DP-4's edit to `governance-confirmation.md` found no statement to change and edited nothing. The box should read "verified, no change needed" so tasks and Documentation Plan match the delivery.

### Checked without finding

Opt-in flag with unchanged default output; `integration-check-failed` with `paths: []`; the throwaway commit lives only in the temporary store; `GIT_INDEX_FILE` rejected; worktree and metadata cleanup in `finally`; the Buffer declaration-read fix with a regression test; the Execute and Review admissions, declaration-edit refusal and meaning-change refusal against design; the standards own the rules and the skills link to them.

### Stage 2 disposition

- CR1-1, CR1-2, CR1-5: implementation or record corrections inside the approved plan (no change to outcome, requirements, boundaries or envelope). Route: a new Change Execute session, then return to this Review as a bounded round 2.
- CR1-3: needs the owner's choice (run the two extra live observations, or accept a partial-proof gap).
- CR1-4: accepted as a stated limitation; no rerun unless the owner asks.
- **Delivery stability:** not stable. Human Acceptance is not presented and Change Complete is not started.

### Owner decision and correction (2026-10-31)

The owner asked whether the solution was overengineered and approved ("approve.") the recommendation: drop the binding rule and always rerun at step 11 (removes CR1-2), fix CR1-1, reword task 3.6 (CR1-5), accept CR1-3 as partially proved, and state CR1-4 as a limitation. Because dropping the binding rule changes the plan, it went through a bounded Change Update in this planner (design D4, the `change-completion` delta, proposal, tasks section 5). Plan Review round 3 follows in `plan-review.md`; then a fresh Change Execute session delivers tasks 5.1–5.4 and returns here for bounded round 2.

## Change Review round 2 — 2026-10-31 (bounded, in this session)

- **Entry provenance:** automatic. Execute returned the correction for tasks 5.1–5.4 at `c6defb40` (base of the correction `f9a706e3`), clean.
- **Coverage:** `bounded`, round 1 of the count that began with the owner's "approve."; context-integrated.
- **Checked:** `passStillBinds` is gone from code, tests, skills, standard and docs. `storeOptions` now merges only the filtered store entries into the command `env`, while git calls use `process.env` plus entries, and a test covers a custom `env` (CR1-1). Complete step 11 always reruns on **I** and never reuses step 5. Task 3.6 is reworded (CR1-5). `evidence.md` records CR1-3 as partially proved with the owner's acceptance and states the CR1-4 limitation. All tasks are complete.
- **Commands:** `node --test tests/*.test.mjs` → 518 tests, 516 pass, 0 fail, 2 skipped. `openspec validate --strict` valid. Archive rehearsal `passed`. `matchesCheckpoint(ab8d1775…, c6defb40)` → `true`. No `.osgk/` difference from base `d60d7033`.
- **Findings:** none. CR1-1, CR1-2 (removed), CR1-3 (owner-accepted gap), CR1-4 (stated) and CR1-5 are resolved.
- **Result:** delivery stable and acceptance-ready. The change has no Human Acceptance labels. Change Complete needs the owner's yes.

### Owner decision on CR1-3 (2026-10-31)

After Review round 2 the owner approved one extra live test of the archived-correction path (Review's no-defect finding and Complete's resume) instead of accepting the gap. Added as task 5.5; Execute runs it with a stronger model, and the result returns here for a bounded round 3.

## Change Review round 3 — 2026-10-31 (bounded, in this session)

- **Entry:** automatic. Execute returned task 5.5 at `8dc5839d`; it changed `evidence.md` and `tasks.md` only since `20c9b7ed`. Clean worktree; tasks 19/19.
- **Checked:** `evidence.md` records the live scenario on the final checkpoint: the Review session wrote the no-defect finding into the archived evidence, and the Complete session resumed at step 11 with the correction's descendant as `C`, reran the check on the integrated tree and integrated. The first scratch was an invalid setup (repository declaration left in the base), recorded and retried once. The stronger-model requirement is recorded as waived on the owner's "deepseek" choice, not passed, with one run per session.
- **Code state:** no file outside this change's own folder differs from the round-2 reviewed delivery `c6defb40`, whose full suite (518 tests, 0 fail), strict validation and archive rehearsal passed. Execute's recorded check tree `674feb0b` is for `20c9b7ed`; `matchesCheckpoint` is `false` only because `tasks.md` also differs (a checkbox), which the helper's evidence-only rule does not cover. The round-2 match (`ab8d1775` to `c6defb40`) still stands for the code.
- **Findings:** none. CR1-3 is now proved live within the stated model limitation.
- **Result:** delivery stable and acceptance-ready. No Human Acceptance labels. Change Complete needs the owner's yes.

## Change Review round 4 — 2026-10-31 (owner-requested disposition of the Change Complete stop)

- **Entry:** human. The owner asked this planner to review and dispose of the pre-archive gate stop recorded in `evidence.md` (checkpoint `af551a9e`, record-only successor of accepted delivery `8e5c9bb8`). New count: it follows owner direction after round 3. Coverage `bounded`; context-integrated; no code changed since `8e5c9bb8`.
- **Verified:** the stop is real and reproduced by Complete (gate returned `integration-check-failed` on tree `121cf25b`; 501 tests, 1 fail, `tests/osgk-release-bundle.test.mjs`, which runs `git clone --local --no-hardlinks <checked worktree>` at module scope). The branch is clean, nothing was archived, and no waiver exists.
- **CR4-1 (plan defect; delivery matches the plan as written).** Design D1 and the `project-integration-check` delta require the declared command to see a `HEAD` that resolves to the throwaway commit through `storeEnv` only. A `--local` clone reads the checkout's own object directory, ignoring that environment, so a declared check that clones the checkout cannot work under the plan as approved. Round-3 acceptance-readiness did not exercise the gate against this repository's declaration, so the plan's AE-2/AE-3 passed without covering the project's own check.
- **Disposition: not an implementation-only correction.** Every fix changes plan meaning: (a) rebinding the checked `HEAD` (for example a real commit in the checkout, or an unquarantined commit) changes D1's quarantine and the spec statement that `HEAD` resolves the store-only commit; (b) making `tests/osgk-release-bundle.test.mjs` tolerate a store-only `HEAD` adds a file outside the plan's file set (proposal Impact, tasks). Neither is a Change Execute correction.
- **Route:** Change Update (owner chooses between (a) and (b), or a combination, and the plan adds the check against this repository's own declaration as proof), then Plan Review, a new Change Execute session, and return to Change Review; then Change Complete resumes at its pre-archive gate. The owner's pre-archive practice gate must pass on the real declaration; no waiver is recommended.
- **Result:** delivery not acceptance-ready for completion. Round-3 "stable" stands for the code but is superseded for completion by CR4-1.

## Change Review round 5 — 2026-10-31 (bounded, in this session; CR4-1 correction)

- **Entry:** automatic. Execute returned tasks 6.1 to 6.4 at `ffc2d306` (reviewed-plan base `d33333ee`). Coverage `bounded`, round 2 of the count that began with the owner's direction at round 4; context-integrated. Clean worktree; tasks 23/23; `isComplete` true.
- **Scope check:** changed files are exactly the plan's set: `integration-check.mjs`, `openspec-archive-rehearsal.mjs`, the two test files, Complete SKILL step 5, the testing-standard bullet, and this change's `tasks.md` and `evidence.md`. `.osgk/` is untouched (no declaration edit).
- **Independent checks:** the two changed test files pass (65 tests, 0 fail); the practice archive with `--run-integration-check` against `main` (`d60d7033`) returns `passed`, `integrationCheck.status` `pass`, one run `pass` (checked tree `d91fd695`, since this branch tip differs from Execute's run), so the release-bundle clone failure is gone on the project's own declaration; `git worktree list` shows no residue; strict validation valid. `matchesCheckpoint` for the recorded step-11 tree `aa95c667` against the tip is `true` (only `evidence.md` differs).
- **Simplicity:** the correction is the smallest complete form of revised D1: one optional `tree` option, one `read-tree --reset -u`, and removal of the throwaway commit. No overbuild found.
- **Findings:** none. CR4-1 is resolved. Step 11 and the archived-correction path are unchanged; LE-1/LE-2 stand. No Human Acceptance labels.
- **Result:** delivery stable and acceptance-ready. Change Complete needs the owner's yes and resumes at its pre-archive gate.
