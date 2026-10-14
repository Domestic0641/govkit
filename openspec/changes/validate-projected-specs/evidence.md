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

Pending (Change Review).
