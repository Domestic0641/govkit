# Evidence

## Delivery

- **Helper (tasks 1.1–1.2):** after the `archive-warning` check, `openspec-archive-rehearsal.mjs` runs `validate --specs --strict --json` with the pinned runtime in the copy. Unparseable output, a spawn error or a missing `items` array gives `setup-failed`. Any invalid item or a non-zero exit gives `specs-invalid`, with spec paths and `{ summary, items }` for the invalid items only. The `--help` text lists the new status.
- **Tests (tasks 2.1–2.2):** the fixture's accepted Purpose was lengthened to pass strict validation, and an over-length MODIFIED test was added. No other case changed.
- **Skills (tasks 3.1–3.2):** Change Complete step 5 now names the strict validation and stops on `specs-invalid`. Plan Review Preflight has a new step 2 with the four-way classification, and later steps are renumbered 3–9. No file outside the skill references those step numbers.
- **`docs/testing.md` (task 4.1):** the purpose of the `openspec-archive-rehearsal` row was updated.

## Automated Evidence 1: Projected specs are validated strictly

- **Claim:** an over-length MODIFIED requirement that passes change validation is reported as `specs-invalid`, and a clean change still passes.
- **Command:** `node --test tests/openspec-archive-rehearsal.test.mjs`
- **Result:** 6/6 pass. The new test first asserts that `validate canary-change --strict` exits 0. It then gets `specs-invalid` with paths `[openspec/specs/canary/spec.md]` and a `requirements[0]` issue, and the real-repository snapshot is unchanged. The clean-change test returns `passed`, and the merge-conflict test returns `merge-conflict`.

## Automated Evidence 2: Existing suites and validation

- `node --test tests/*.test.mjs`: 305 tests, 303 passed, 0 failed, 2 skipped. The planned `node --test tests/` treats the directory as a single test on Node 22. The predecessor change hit the same problem and used this explicit glob as the equivalent.
- **Setup note:** this Paseo worktree has no `node_modules`, so `tests/agent-action-runtime.test.mjs` first failed with `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent`. For the run, an untracked symlink pointed to the canonical checkout's `node_modules`. It was removed afterwards, and nothing was committed.
- `openspec validate validate-projected-specs --strict`: valid. `openspec validate --specs --strict`: 23 passed, 0 failed. `git diff --check`: clean.

## Automated Evidence 3: This change's own rehearsal

- `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change validate-projected-specs --target-ref main --json` with the delivered helper returned `passed`.

## Human Acceptance 1

**Passed.** On 2026-10-14, after the Change Review round 1 correction and the incident replay, the owner replied "HA pass. and complete." This accepts Change Complete step 5 and Plan Review Preflight step 2 as delivered at `fc821733`.

## Change Review round 1 — 2026-10-14

- **Stage 1:** an external advisor reviewed checkpoint `9f14c1c4`, with that checkpoint pushed to `origin/change/validate-projected-specs`. The owner pasted the packet back as a manual return, so no Issue was created. Local Preflight found the tip unchanged and the tree clean.
- **Preserved:** the helper, test, Change Complete step 5, deltas, `docs/testing.md` and the two disclosed evidence limitations all conform, and the advisor's conclusions on them are accepted.
- **CR1-1 (accepted, implementation-only):** Plan Review Preflight step 2 cited a default-branch ref that "step 1 qualifies", but step 1 doesn't qualify one, and it hard-coded "(here `main`)" in a distributed skill. The first sentence was replaced with the advisor's wording: the default-branch ref is qualified through Operations alongside step 1's trusted base. Corrected under the existing execution authority. Plan and specs are unchanged.
- **Re-run after correction:** `tests/openspec-archive-rehearsal.test.mjs` 6/6 pass (Automated Evidence 1). The rehearsal against `main` returned `passed` (Automated Evidence 3). Strict change validation and `git diff --check` are clean. Automated Evidence 2 is reused, because no code changed.
- **Bounded re-review:** only the one sentence changed. It now names no project-specific branch and cites a ref that Preflight qualifies. No new defect. Delivery is stable, and Human Acceptance 1 is pending.

## Supplementary evidence: replay of the real incident (owner-approved, 2026-10-14)

- **Claim:** the delivered helper would have stopped `allow-proof-neutral-setup-repairs` before its real archive.
- **Method:** a temporary detached worktree at each historical commit ran this branch's helper (`6cd8557e`) with `--change allow-proof-neutral-setup-repairs --target-ref HEAD`. Each worktree was removed afterwards, and the repository is unchanged.
- **Before the fix, `c181db25` (Human Acceptance recorded, before `44faf752` shortened the deltas):** exit 1, `specs-invalid`, summary 23 items, 20 passed, 3 failed: the same counts as the original incident. The failing specs and requirements were:
  - `change-execution`: `requirements[65]` and `requirements[66]`;
  - `change-initiation`: `requirements[68]` and `requirements[129]`;
  - `plan-review`: `requirements[72]`.

  These are the five over-length requirements that `44faf752` later shortened. All five issues are `WARNING`s.
- **After the fix, `43136855` (the final pre-archive checkpoint):** exit 0, `passed`.
- **Limitation:** `--target-ref HEAD` isolates the validation result, so the historical merge with `main` was not exercised. The merge check is unchanged by this change.

## Completion — 2026-10-14

- **A:** `f6f701c3` (Human Acceptance recorded). **T:** `main` = `origin/main` = `a7e9eb33`.
- **Rehearsal (step 5):** `--target-ref main` returned `passed`. This includes the new strict validation of the projected specs.
- **Archive:** `openspec archive validate-projected-specs --json --yes` exited 0 with no warnings and moved the change to `openspec/changes/archive/2026-10-14-validate-projected-specs/`. Totals: 1 added, 1 modified, 0 removed. The `change-completion` rehearsal requirement now includes the "Rehearsed specs fail strict validation" scenario. `plan-review` has the "Plan Review rehearses the archive on every round" requirement.
- **Links:** the one outbound relative link, in `proposal.md` and pointing to the predecessor `design.md`, was rewritten for the archived location and resolves. No incoming links or executable dependencies referenced the active path.
- **Validation:** after the archive, `openspec validate --specs --strict` passes, 23 passed and 0 failed. `git diff --check` is clean.
- **Integration route:** direct no-fast-forward merge into `main` under the `balanced` policy, matching the predecessor completion. The result is recorded by the verified **M** parents and remote refs, not by a later evidence commit.
- **Paseo workspace:** `wks_81068b11b8b46509` is retained.
