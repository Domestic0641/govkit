# Evidence

## Task 1.1 — timeout cause and code
Added cause `native-timeout`, code `osgk-native-timeout` and its `owner-action` row (D1 text) in `.openspec-kit/pi/package/extensions/index.ts`. A small `nativeCause` helper maps `timeout` to `native-timeout` and `abort` to `native-interruption` on both the confirmation path and the plain path. Proof: E1 below.

## Task 1.2 — E1
`tests/pi-extension.test.mjs` (recovery-row test): `native-timeout` gives `osgk-native-timeout`/`owner-action`, the fix has no "possibly by the owner" and says "Do not rerun"; `native-interruption` keeps `osgk-native-interruption` and its text; a timeout after an attempt stays `osgk-confirmation-attempt-unresolved`; the row list includes `osgk-native-timeout`. Command: `node --test tests/pi-extension.test.mjs` — 23 pass, 0 fail.

## Task 2.1 — USAGE sentence
Appended "start blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s." to `USAGE` in `.openspec-kit/bin/session-handoff.mjs`. Proof: E2 grep (task 3.1); the helper still runs and prints its usage error.

## Task 2.2 — standards
Added the D2 sentence after the `start --kind` block in `review-and-response.md` and after the `start --entry` and `start --work` blocks in `harness-workspaces.md`. Proof: E2 grep (task 3.1).

## Task 2.3 — skills
Added the D2 sentence to the review dispatch step of `osgk-plan-review` and `osgk-change-review`, and to the delivery handoff (step 11) of `osgk-change-execute`. The sentence is restated, not linked, because none of the three links to the exact `start --kind` block. Proof: E2 grep (task 3.1).

## Task 3.1 — verification
- **E1:** `node --test tests/pi-extension.test.mjs` — 23 pass, 0 fail (see task 1.2).
- **E2:** `grep -c 'at least 660 s'` is 1 in `session-handoff.mjs`, `review-and-response.md`, and each of the three skills, and 2 in `harness-workspaces.md` (the `start --entry` and `start --work` blocks).
- **E3:** `openspec validate recoverable-session-handoff-interruption --strict` — valid. `./osgk-test` — 123 pass, 0 fail.
- **Integration (`./osgk-test --integration`):** 220 pass, 2 fail, 2 skipped.
  - `tests/agent-action-runtime.test.mjs` fails to load: `@earendil-works/pi-coding-agent` is not installed in this worktree (`ERR_MODULE_NOT_FOUND`). It is an environment limitation, unrelated to this change, and the file did not run.
  - `generated catalog is stable and check mode detects drift` failed because the edited standards and skills are embedded in `.openspec-kit/docs/generated/governance-actions.html` (the base commit passes `--check`). I ran `node .openspec-kit/bin/generate-agent-action-catalog.mjs` as the repo documents; only that file changed (4 lines). `--check` now passes and the test file passes 4/4. This file is a generated derivative outside the proposal's path list; it is disclosed here for review.
- **Limitation:** the agent-behaviour claim is proven mechanically only (sentence present, message text tested), as the plan states.

## Rewrite reconciliation
The only new durable prose is the one reviewed D2 sentence, used verbatim in each place, and the D1 fix text, used verbatim in the recovery row. Neither was reworded, so no meaning changed.

## Completion
- **Acceptance:** owner "Approve and complete"; accepted checkpoint A = `43ec8fc3`.
- **Target T:** `origin/main` = `3aa1ca40`; T's changes touch no path of this change.
- **Roadmap:** standalone change; origin-item status is a no-op.
- **Links:** no repository-relative links in the change; no incoming links to the active path.
- **Practice archive** against T: `passed`, no paths.
- **Archive:** `openspec-native archive` succeeded, archived as `2026-10-29-recoverable-session-handoff-interruption`; specs updated with 2 added requirements (`agent-action-runtime`, `governed-review`).
- **Synced comparison** with the saved rehearsal: `passed`, no paths.
