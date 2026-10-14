## 1. Branch target fact

- [ ] 1.1 In `.openspec-kit/lib/agent-action-runtime/targets.mjs`, export `SLUG` and add `branchTarget(root, branch)` per design Decision 1 (stat only; no catalog).
- [ ] 1.2 Register `git.branch-target` in `.openspec-kit/config/agent-actions/facts.yaml` and `facts.mjs` (validator, provenance, collector, presenter text from Decision 1; depends on `git.branch`).
- [ ] 1.3 Add the fact after `git.branch` in `governance/establish-frame.yaml` and `governance/continue-frame.yaml`.

## 2. Recoverable target errors

- [ ] 2.1 In `governance/command.mjs`, check the identity against `SLUG` before collecting `target.selected` and fail with `frame-target-invalid` (Decision 2).
- [ ] 2.2 Build the fix text from Decision 3 in one function; apply it to `frame-target-invalid` and, after the existing sentence, to `target-entry-incompatible`. No suggestions or normalization.

## 3. Exact identity rule

- [ ] 3.1 Add the Decision 4 sentence to `.openspec-kit/standards/governed-routing.md#submission` and regenerate the AGENTS managed block.

## 4. Tests

- [ ] 4.1 `tests/governance-fact-catalog.test.mjs`: active change branch, default branch, detached HEAD, archived-only change, absent change.
- [ ] 4.2 `tests/confirm-frame-eval.test.mjs`: prefixed target fails as `frame-target-invalid`; fix contains branch target line only on a matching branch; catalog command and resubmit sentence always present; `target-entry-incompatible` carries the same guidance.
- [ ] 4.3 Establish and Continue renders show the branch target fact.

## 5. Documentation and validation

- [ ] 5.1 Regenerate `.openspec-kit/docs/generated/agent-action-facts.md` and affected action-family review renders; update the `command.review.md` failure table.
- [ ] 5.2 Run the full test suite, `openspec validate clarify-governed-target-identity --strict` and `git diff --check`; record results in `evidence.md`.
- [ ] 5.3 Record the overlap status with `retain-qualified-frames-within-workflows` (Decision 5) in `evidence.md`.
