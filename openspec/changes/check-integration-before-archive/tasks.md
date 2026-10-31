## 1. Helpers

- [ ] 1.1 In `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, add the opt-in `--run-integration-check` flag per design D1. After `checkTree` passes (and the spec-combination comparison passes), wrap the merge-tree result in a two-parent throwaway commit (`T`, rehearsal commit) inside the temporary object store, call the integration-check library with that store's environment, run `T`'s declaration (`declarationFrom: T`) and, if different, the change branch's declaration, and add `integrationCheck: { status, treeId, targetCommit, runs }` to the output. A non-pass sets status `integration-check-failed` with `paths: []`. Update the `help` text and the statuses/exit-code lines (DP-5). Without the flag the output is unchanged. Verify with AE-1 and AE-2 in `tests/openspec-archive-rehearsal.test.mjs`.
- [ ] 1.2 In `.openspec-kit/lib/integration-check.mjs`, accept an optional `env` option (D1) that is used for the detached worktree creation and declaration read; add the declaration commit id to the result record when `declarationFrom` is used; export `passStillBinds({ repo, recorded, integratedTree, targetCommit, declarations, archivePath })` per D4 returning `{ binds, reason, differingPaths }`. Keep the CLI (`.openspec-kit/bin/integration-check.mjs`) behaviour unchanged for existing flags. Verify with AE-3 and AE-4 in `tests/integration-check.test.mjs`.
- [ ] 1.3 In `.openspec-kit/lib/agent-action-runtime/targets.mjs`, change `resumableArchivedChange` to accept the entries `osgk-change-complete`, `osgk-change-execute` and `osgk-change-review` under the existing conditions (D6.1); change nothing else, including `qualifyTarget`'s archived refusal for every other case. Verify with AE-5 in `tests/agent-action-runtime.test.mjs`.

## 2. Tests

- [ ] 2.1 Add AE-1 and AE-2 to `tests/openspec-archive-rehearsal.test.mjs` using its existing temporary-repository builders. Verify the file passes alone and in the full `node --test tests/*.test.mjs` run.
- [ ] 2.2 Add AE-3 and AE-4 to `tests/integration-check.test.mjs` with a two-commit fixture and a temporary object-store fixture. Verify as in 2.1.
- [ ] 2.3 Add AE-5 to `tests/agent-action-runtime.test.mjs` next to the existing archived-target cases. Verify as in 2.1.

## 3. Documentation and instructions

- [ ] 3.1 Update the testing standard's pre-integration subsection per DP-1 so it owns position, failure routing, waiver scope, binding rule and recovery. Verify by link and anchor check (the three skills and the doc link to its existing anchor).
- [ ] 3.2 Update `.openspec-kit/docs/pre-integration-check.md` per DP-2. Verify by link and structure check; the page stays under about 120 lines.
- [ ] 3.3 Edit `.agents/skills/osgk-change-complete/SKILL.md` per DP-3 and design D2 to D6: step 5 passes `--run-integration-check`, records the result in the active `evidence.md`, applies D3 failure routing and D5 waiver; step 6 states the real archive follows only a pass or waiver; step 11 applies D4 (`passStillBinds` else rerun) and its failure takes the D6.2 recovery checkpoint; the Resume section lists the `pre-integration-check` stop and the correction route and resumes at step 11 with the existing `C`; the "Return" and "Review and correction gate" text routes a pre-archive failure to Change Execute. Verify by inspection against the delta spec for Complete.
- [ ] 3.4 Edit `.agents/skills/osgk-change-execute/SKILL.md` per DP-3 and D6.2: add the archived-correction mode (eligibility conditions, implementation-only edits, append to the archived `evidence.md`, own check run, refusal of meaning changes) and a line that a pre-archive failure returned from Complete is a delivery defect within the plan. Verify by inspection against the Execute delta spec.
- [ ] 3.5 Edit `.agents/skills/osgk-change-review/SKILL.md` per DP-3 and D6.2: add the archived-correction review (scope since the recovery checkpoint, implementation-only check, tree match, finding recorded in the archived `evidence.md`, declaration-edit finding). Verify by inspection against the Review delta spec.
- [ ] 3.6 Update `.openspec-kit/docs/governance-confirmation.md` where it states the archived-target exception, per DP-4, and regenerate `.openspec-kit/docs/generated/` with `node .openspec-kit/bin/generate-agent-action-catalog.mjs` if its `--check` reports drift. Verify the `--check` passes.

## 4. Verification

- [ ] 4.1 Run `openspec validate check-integration-before-archive --strict`, `node scripts/pre-integration-check.mjs`, the full `node --test tests/*.test.mjs`, the generator `--check` and `git diff --check`; record results in `evidence.md` (AE-6, DE-1).
- [ ] 4.2 Run live behaviour checks LE-1 and LE-2 in a disposable clone created under the OS temp folder, per the testing standard's live-check rules; record the prompts, sessions, verdicts and any invalid-run retry in `evidence.md`, then remove the clone.
