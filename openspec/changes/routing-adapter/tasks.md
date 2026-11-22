# Tasks: routing-adapter (R2a)

Each group ends with K's checkers passing and one `execute:` commit. Paths are under `openspec-kit2/` (K) unless stated. Design decisions are in [`design.md`](design.md); proofs are the proposal's Evidence and Acceptance Plan.

## 1. Owner's direction (G3, D3)

- [x] 1.1 `bin/lib/label.mjs`: optional GOVERNED key `direction`; `parseLabel` accepts it, `labelText` prints it, `sessionName` ignores it.
- [x] 1.2 `bin/action.mjs` `start` and main: `--owner "<words>"`, required when the session has no label (`needs-direction (owner-action)` refusal text of D3); stores `direction` in the label and `pendingDirection` in the state.
- [x] 1.3 `bin/lib/route.mjs` `message`: `Osgk-Direction:` trailer; `route` passes and then drops `pendingDirection` after the first commit, as `pendingContext`.
- [x] 1.4 `bin/lib/action-admission.mjs` `admit`: verify `route <commit>` (`Osgk-To`/`Osgk-Target` or `Osgk-Destination`) and `follow-up <id>` directions at the first labelled start only (D3); `direction-unverified (stop)` on failure. Route-started sessions get their direction in the initial state.
- [x] 1.4a `--owner` validation: one line, no control characters, no `Osgk-` prefix (D3).
- [x] 1.4b F helper `admission`: state the limit that the words are recorded, not verified (D3, RF8).
- [x] 1.5 Checks for Automated Evidence 5 in `bin/check-actions.mjs` and `bin/check-session.mjs`.

## 2. The trace check (D2)

- [x] 2.1 New `bin/lib/trace-table.mjs` `traceGaps(entryText)` with the two accepted cell forms.
- [x] 2.2 `bin/action.mjs` `route`: call it for withdraw and route elsewhere's second form; `trace-incomplete (retry-safe)` refusal listing rows; nothing committed. The second form also requires the to-be-closed follow-up in "Other open items" (`open-items-incomplete`).
- [x] 2.3 Checks for Automated Evidence 3 in `bin/check-actions.mjs` (replacing group 14's "route elsewhere is never refused" only where the second form now checks the trace).

## 3. Route elsewhere reaches the target (D1)

- [x] 3.1 `bin/action.mjs` main and `route`: `--to` and `--entry` parsing, refusals (missing, wrong route, missing destination, self).
- [x] 3.2 First form: `Osgk-Destination` trailer; the to-be-closed follow-up via `addFollowUp` with D1's note; packet with intent, research and commit.
- [x] 3.2a New `settleDestination` (D1): source lock released after the commit, destination lock taken after; unbuilt entry → `not-built`, nothing started; open or closed planner → `doReturn`; none → `startRun` with the launch act; `direction: route <commit>`.
- [x] 3.3 Second form: trace and open-items checks, disposition commit marking the follow-up done, `closed: … absorbed by <to> @ <commit>`, no action entered.
- [x] 3.4 Replace `check-actions.mjs`'s `not-built … governance.routing` expectation (line ~631) and add Automated Evidence 2 for `idea.intent` and `change.propose`.

## 4. `--from-follow-up` (D4)

- [x] 4.1 `bin/session.mjs` `startChecks`/`startRun`: option parsing and exclusivity, `--action` (default `idea.intent` for `new idea:`), `--slug` for a new idea, refusals (`not-committed`, `unconfirmed`, `not-built`), open-or-closed planner result via `find`, launch act, packet and first message, under `claimPlanner` (D4).
- [x] 4.2 `doBranch` with `--from-follow-up`.
- [x] 4.3 Remove the R2a refusal; update `check-session.mjs` group 13 and `check-interface.mjs` line ~166; add Automated Evidence 4 including the 5-round race case.

## 5. Entry table and rename (D5, D6)

- [x] 5.1 New `bin/lib/entry-table.mjs`; `bin/osgk.mjs` `usage()` prints it with built/not built; `check-interface.mjs` compares it with CA A2 (Automated Evidence 6).
- [x] 5.2 `bin/lib/session-adapter.mjs` `workspaceRename`; call from the label store per D5's conditions and guards; `workspaceOfFolder` fallback; failure or skip is a printed note only.
- [x] 5.3 Stub-Paseo checks for Automated Evidence 7 in `check-session.mjs`.

## 6. Text, trace rows and docs

- [x] 6.1 F: `routing.entry-action` (names `./osgk help`); helper `admission` (idea/change kinds, recorded direction); command `session` (`start`, `branch`, `--from-follow-up` built) and `session-label` (`direction`); `idea.intent` and `change.propose` route elsewhere (`--to`, two forms); `sessions.from-a-follow-up` and the "Two things are not built yet" paragraph (only the reviewer profile stays unbuilt).
- [x] 6.2 CA A2 (printed by `osgk help`) and A4 (`--to`, second form). HA L3 and the Paseo rename row (built).
- [x] 6.3 One row in `trace/table/` for each changed sentence of F; `node bin/trace.mjs check` passes.
- [x] 6.3a Check for Automated Evidence 9 (owner feedback through the default `findings` route) in `bin/check-actions.mjs`.
- [x] 6.4 All K checkers pass at this group's commit (Automated Evidence 1); Automated Evidence 8 scope diff recorded.

## 7. Live proof (D7)

- [x] 7.1 `live-check/` apparatus in this change folder (driver, verify, briefs for Live 1–4); the driver counts sessions (≤ 20) and waits while another live run is active in T.
- [x] 7.2 A no-cost rehearsal of the driver against stub-Paseo before any paid run.
- [x] 7.3 Live 1 to Live 4 in T, reset between runs; results, timings and session counts in `evidence.md`. A failed boundary returns to the planner; a model-caused failure stops and asks the owner.

## 8. Merges and handoff

- [x] 8.1 Merge `main` after each C4/C5/C6 integration during delivery; rerun checkers; record each merge in `evidence.md`.
- [x] 8.2 Human Acceptance summary at the head of `evidence.md`; hand off to Change Review.

## 9. Correction after Change Review round 1 (D9)

- [x] 9.1 RF5: in `bin/lib/action-admission.mjs` `directionCheck`, a `new idea:` follow-up passes only for the target that start's `--slug` creates. Add the check in `check-actions.mjs` group 18.
- [x] 9.2 RF6: `--from-follow-up` passes the default launch act `--covered-by "follow-up <id> taken now"` when none is given (D4). Update `check-session.mjs` group 20 and F's `session` text.
- [x] 9.3 RF7: remove the trailing whitespace at `bin/check-interface.mjs:166`. `git diff --check $(git merge-base HEAD main)` must be clean.
- [x] 9.4 Rewrite the Live 1 `switch` message and S4/S5 scoring in `live-check/` per D9. Change Live 2's I-row scoring per D9. Rehearse both against stub-Paseo.
- [x] 9.5 Rerun Live 1 and Live 2 once each in T, with the C4 interlock. Record the results and the session count in `evidence.md`, and update the Human Acceptance summary.
