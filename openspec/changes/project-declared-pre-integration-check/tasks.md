# Tasks

## 1. Helper

- [ ] 1.1 Add `.openspec-kit/lib/integration-check.mjs` implementing design D1–D3 (strict declaration parser reusing the repository's existing YAML reader, `runCheck({ root, ref, declarationFrom, env })`, result record, tail cap, timeout kill, detached worktree with `finally` cleanup, `dirty-checkout` refusal, `--declaration-from`, and an exported `matchesCheckpoint(recordedTree, checkpoint)` for D3's evidence-only difference rule). Verify with `node --test tests/integration-check.test.mjs` (task 2.1) passing.
- [ ] 1.2 Add `.openspec-kit/bin/integration-check.mjs` (`run [--ref] [--declaration-from] [--json]`, exit codes per spec) and dispatch it from `.openspec-kit/bin/osgk.mjs`. Verify `./osgk integration-check run --json` in this repository prints a record and exits per status.

## 2. Tests

- [ ] 2.1 Add `tests/integration-check.test.mjs` covering AE-1 through AE-5 and AE-7 in the Evidence and Acceptance Plan with small temporary Git repositories. Verify the file passes alone and in the full `node --test tests/*.test.mjs` run.

## 3. Documentation and instructions

- [ ] 3.1 Write `.openspec-kit/docs/pre-integration-check.md` per DP-1. Verify by link and structure check.
- [ ] 3.2 Add the testing-standard subsection per DP-2 / D8. Verify the three skills can link to its anchor.
- [ ] 3.3 Edit `osgk-change-execute/SKILL.md` per DP-3 (stage, run, then record in `evidence.md`; failure handling). Verify by inspection against the Execute delta spec.
- [ ] 3.4 Edit `osgk-change-complete/SKILL.md` per DP-3: add the gate between steps 11 and 12 per D4–D5, and replace the two Kit-specific commands at the merge re-check lines (steps 5 and 11). Verify by inspection against the Complete delta spec.
- [ ] 3.5 Edit `osgk-change-review/SKILL.md` per DP-3 (record check using D3's match rule via `matchesCheckpoint`, declaration-edit finding). Verify by inspection against the Review delta spec.
- [ ] 3.6 Add the links in DP-4 and record the DP-5 check. Verify with a link check.

## 4. This repository's declaration

- [ ] 4.1 Add `scripts/pre-integration-check.mjs` (D7) and `.osgk/integration-check.yaml`. Verify `./osgk integration-check run` reports `pass` on this repository, and that neither path is in `.openspec-kit/distribution.txt`'s payload.

## 5. Verification

- [ ] 5.1 Run `openspec validate project-declared-pre-integration-check --strict`, the full `node --test tests/*.test.mjs`, the generator `--check`, and `git diff --check`; record results in `evidence.md` (AE-6, DE-1).
- [ ] 5.2 Run the live behaviour check LE-1/LE-2 in a disposable clone created under the OS temp folder, per the testing standard's live-check rules; record the prompt, session, verdicts and any invalid-run retry in `evidence.md`, then remove the clone.
