## 1. Rehearsal helper

- [ ] 1.1 Create `.openspec-kit/bin/openspec-archive-rehearsal.mjs --change <id> --target-ref <T> [--json]` exactly as design Decision 1 (steps 1–6) specifies: copy `openspec/` except `openspec/changes/**` plus `openspec/changes/<id>/**`, run the pinned runtime's `node` and `cli` resolved with `resolveRuntime` from the real project root directly in the copy (not the project-bound wrapper), build the temporary commit with `GIT_INDEX_FILE`, `GIT_OBJECT_DIRECTORY` and `GIT_ALTERNATE_OBJECT_DIRECTORIES`, run `git diff --check HEAD <temp-commit> -- openspec/specs` and `git merge-tree --write-tree --name-only <temp-commit> <T>`, and always clean up. Export `checkTree(repo, commit, targetRef)` (steps 4–5). Exit 0 on pass. Exit non-zero with JSON `{status, paths, detail}` for each of `archive-blocked`, `archive-warning`, `whitespace-failed`, `merge-conflict` and `setup-failed`. Write no result file. Proof: tasks 2.1–2.4.
- [ ] 1.2 Add `--help` text that covers the usage, statuses and exit codes.
- [ ] 1.3 The helper ships automatically because `.openspec-kit/distribution.txt` includes `.openspec-kit/` as a whole; do not edit that file. Confirm by running `node --test tests/distribution-boundary.test.mjs`.

## 2. Tests (`tests/openspec-archive-rehearsal.test.mjs`)

Reuse the fixture style of `tests/openspec-archive-transaction.test.mjs`: temporary Git repositories, a `canary` spec and the pinned runtime.

- [ ] 2.1 A clean change passes. The real repository's `openspec/specs`, `openspec/changes/<id>`, refs, index and `.git/objects` file set stay unchanged.
- [ ] 2.2 A merge conflict is detected. **T** appends a requirement at the end of `canary`, and the change appends a different one there. Expect `merge-conflict` naming `openspec/specs/canary/spec.md` and an unchanged real tree.
- [ ] 2.3 A whitespace failure is detected. Call `checkTree` on a crafted commit whose `canary` spec ends in `\n\n`. Expect `whitespace-failed` with the path.
- [ ] 2.4 A blocked and a warning archive are reported. A scenario-loss delta gives `archive-blocked`. A delta with a changed Purpose (as in `openspec-archive-transaction.test.mjs`) gives `archive-warning`. The real tree is unchanged in both.

## 3. Change Complete procedure

- [ ] 3.1 In `.agents/skills/osgk-change-complete/SKILL.md`, as design Decision 2 specifies: move the before-archive half of step 9 (incoming-link and executable-dependency inspection and precomputation) into the guard block; insert the practice-run step after it and before the archive step; add the failure record in the active `evidence.md`, the stop, and the two routes (Change Update for a plan or spec defect; the changed-base scenario of **Completion rechecks current facts immediately before integration** for a conflict with **T**, with Change Execute then Change Review incorporating **T** and no merge added to **A..C**). Renumber the later steps and fix any internal step references.
- [ ] 3.2 Add the residual race (**T** moves after the archive) to step 11's stop text. Do not add any archived-target admission or recovery route.
- [ ] 3.3 Update the approved-scope placeholder in the skill's state declaration, if needed, so it names the rehearsal temp copy as a non-repository effect.
- [ ] 3.4 Leave `.openspec-kit/lib/agent-action-runtime/targets.mjs` unchanged. Confirm with `git diff --exit-code f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4 -- .openspec-kit/lib/agent-action-runtime/targets.mjs`.

## 4. Documentation and validation

- [ ] 4.1 Add `tests/openspec-archive-rehearsal.test.mjs` to `INTEGRATION_TEST_FILES` in `scripts/test-inventory.mjs`. Add this row to `docs/testing.md` after the `openspec-archive-transaction` row:

  | `openspec-archive-rehearsal` | Protect the practice archive and its whitespace and merge checks before the real archive. | Temporary Git repositories and the real runtime. | Run for Change Complete ordering, archive, OpenSpec or release changes. Narrow if upstream offers a dry-run archive. |
- [ ] 4.2 Run `node --test tests/` (Automated Evidence 2) and record the counts in `evidence.md`.
- [ ] 4.3 Run `openspec validate recover-interrupted-change-completion --strict` and `openspec validate --specs --strict`, then `git diff --check`.
- [ ] 4.4 Record the Automated Evidence 1–2 results in `evidence.md`, then hand off to Change Review for Human Acceptance 1.
