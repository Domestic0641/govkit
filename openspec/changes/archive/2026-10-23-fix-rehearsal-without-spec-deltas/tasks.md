# Tasks

## 1. Rehearsal fix

- [x] 1.1 Apply design D1 in `.openspec-kit/bin/openspec-archive-rehearsal.mjs`. Check: only the `touched` assignment and the `node:fs` import change; `files()` and `compareSynced` are unchanged.

## 2. Regression test

- [x] 2.1 Add the case in proposal § Automated Evidence 1 to `tests/openspec-archive-rehearsal.test.mjs`, following design § Evidence design. Check: it fails on base `e09c164b` with `setup-failed` and passes with task 1.1 applied.

## 3. Evidence

- [x] 3.1 Run proposal § Automated Evidence 2 and 3 and record results in `evidence.md`. Check: all pass.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
- After merge, `fix-confirmation-tool-error-status` rebases onto `main` and reruns Plan Review.
