## 1. Rehearsal helper

- [ ] 1.1 Create `.openspec-kit/bin/openspec-archive-rehearsal.mjs` as specified in design Decision 1 (steps 1–7): minimal copy, pinned runtime resolved the same way as `openspec-preflight.mjs`, the archive, strict validation, the whitespace check, the temp-index merge against `--default-ref`, a result file in the OS temp directory, and cleanup that always runs. Exit 0 on pass. Exit non-zero with JSON `{status, paths, detail}` for each of `archive-blocked`, `validation-failed`, `whitespace-failed`, `merge-conflict` and `setup-failed`. Proof: tasks 2.1–2.4.
- [ ] 1.2 Add `--compare <result-file>` as specified in design Decision 2. It returns `rehearsal-mismatch` with paths for any changed, missing or extra accepted spec. Proof: task 2.5.
- [ ] 1.3 Add `--help` text that covers the usage, outputs and exit codes. If `.openspec-kit/distribution.txt` enumerates kit binaries, add the helper there; then run `tests/distribution-boundary.test.mjs`.

## 2. Tests (`tests/openspec-archive-rehearsal.test.mjs`)

Reuse the fixture style of `tests/openspec-archive-transaction.test.mjs`: temporary Git repositories, a `canary` spec and the pinned runtime.

- [ ] 2.1 A clean change passes. The real repository's `openspec/specs` and `openspec/changes/<id>` stay byte-identical, and no ref is created.
- [ ] 2.2 A merge conflict is detected. The default branch appends a requirement at the end of `canary`, and the change appends a different one there. Expect `merge-conflict` naming `openspec/specs/canary/spec.md` and an unchanged real tree.
- [ ] 2.3 A whitespace failure is detected. Stub the runtime result, or edit the copied spec before the check through a test seam, so that the synced spec ends in `\n\n`. Expect `whitespace-failed` with the path.
- [ ] 2.4 Validation and blocked archive are reported. A scenario-loss delta gives `validation-failed` or `archive-blocked`, and the real tree is unchanged.
- [ ] 2.5 Comparison works. Run a passing rehearsal, then a real archive, and `--compare` passes. Edit one accepted spec, and `--compare` reports `rehearsal-mismatch` with that path.
- [ ] 2.6 Whitespace regression (Automated Evidence 3): a delta ending in blank lines archives through 1.14.1, and the accepted spec ends in exactly one newline.
- [ ] 2.7 Race (Automated Evidence 2): advance the default branch after the rehearsal with a conflicting spec edit, and `git merge-tree` against the new tip reports the conflict. This test only documents the residual race that step 11 handles.

## 3. Change Complete procedure

- [ ] 3.1 In `.agents/skills/osgk-change-complete/SKILL.md`, insert the rehearsal step between the current steps 4 and 5, as design Decision 3 specifies. Add a failure record in the active `evidence.md`, the stop, and routing to Change Update or to the changed-base requalification. Renumber the later steps and fix any internal step references.
- [ ] 3.2 Extend step 6 with the `--compare` verification and the `rehearsal-mismatch` stop.
- [ ] 3.3 Add the residual race (the default branch moves after the archive) to step 11's stop text. Do not add any archived-target admission or recovery route.
- [ ] 3.4 Update the approved-scope placeholder in the skill's state declaration, if needed, so it names the rehearsal temp copy as a non-repository effect.
- [ ] 3.5 Leave `.openspec-kit/lib/agent-action-runtime/targets.mjs` unchanged. Confirm with `git diff --exit-code main -- .openspec-kit/lib/agent-action-runtime/targets.mjs`.

## 4. Documentation and validation

- [ ] 4.1 If `docs/testing.md` lists test groups by purpose, add the new test with a one-line purpose. Otherwise record "not applicable" in `evidence.md`.
- [ ] 4.2 Run `node --test tests/` (Automated Evidence 4) and record the counts in `evidence.md`.
- [ ] 4.3 Run `openspec validate recover-interrupted-change-completion --strict` and `openspec validate --specs --strict`, then `git diff --check`.
- [ ] 4.4 Record the Automated Evidence 1–4 results in `evidence.md`, then hand off to Change Review for Human Acceptance 1.
