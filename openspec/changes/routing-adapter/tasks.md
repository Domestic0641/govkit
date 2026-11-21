# Tasks: routing-adapter (R2a)

Each group ends with K's checkers passing and one `execute:` commit. Paths are under `openspec-kit2/` (K) unless stated. Design decisions are in [`design.md`](design.md); proofs are the proposal's Evidence and Acceptance Plan.

## 1. Owner's direction (G3, D3)

- [ ] 1.1 `bin/lib/label.mjs`: optional GOVERNED key `direction`; `parseLabel` accepts it, `labelText` prints it, `sessionName` ignores it.
- [ ] 1.2 `bin/action.mjs` `start` and main: `--owner "<words>"`, required when the session has no label (`needs-direction (owner-action)` refusal text of D3); stores `direction` in the label and `pendingDirection` in the state.
- [ ] 1.3 `bin/lib/route.mjs` `message`: `Osgk-Direction:` trailer; `route` passes and then drops `pendingDirection` after the first commit, as `pendingContext`.
- [ ] 1.4 `bin/lib/action-admission.mjs` `admit`: verify `route <commit>` and `follow-up <id>` directions (D3); `direction-unverified (stop)` on failure. Route-started sessions (`settleRoute`, `doReturn` fresh path) get `direction: route <commit>`.
- [ ] 1.5 Checks for Automated Evidence 5 in `bin/check-actions.mjs` and `bin/check-session.mjs`.

## 2. The trace check (D2)

- [ ] 2.1 New `bin/lib/trace-table.mjs` `traceGaps(entryText)` with the two accepted cell forms.
- [ ] 2.2 `bin/action.mjs` `route`: call it for withdraw and route elsewhere's second form; `trace-incomplete (retry-safe)` refusal listing rows; nothing committed.
- [ ] 2.3 Checks for Automated Evidence 3 in `bin/check-actions.mjs` (replacing group 14's "route elsewhere is never refused" only where the second form now checks the trace).

## 3. Route elsewhere reaches the target (D1)

- [ ] 3.1 `bin/action.mjs` main and `route`: `--to` parsing, refusals (missing, wrong route, missing destination, self).
- [ ] 3.2 First form: the to-be-closed follow-up via `addFollowUp`; destination entry action per D1; `settleRoute` to the destination under the target lock; packet with intent, research and commit; `not-built` stop for an unbuilt destination action.
- [ ] 3.3 Second form: trace check, disposition commit, `closed: … absorbed by <to> @ <commit>`, no action entered.
- [ ] 3.4 Replace `check-actions.mjs`'s `not-built … governance.routing` expectation (line ~631) and add Automated Evidence 2 for `idea.intent` and `change.propose`.

## 4. `--from-follow-up` (D4)

- [ ] 4.1 `bin/session.mjs` `startChecks`/`startRun`: option parsing and exclusivity, destination mapping, `no-destination` refusal, existing-planner result, packet and first message, under `claimPlanner`.
- [ ] 4.2 `doBranch` with `--from-follow-up`.
- [ ] 4.3 Remove the R2a refusal; update `check-session.mjs` group 13 and `check-interface.mjs` line ~166; add Automated Evidence 4 including the 5-round race case.

## 5. Entry table and rename (D5, D6)

- [ ] 5.1 New `bin/lib/entry-table.mjs`; `bin/osgk.mjs` `usage()` prints it with built/not built; `check-interface.mjs` compares it with CA A2 (Automated Evidence 6).
- [ ] 5.2 `bin/lib/session-adapter.mjs` `workspaceRename`; call from the label store per D5's conditions; failure is a printed note only.
- [ ] 5.3 Stub-Paseo checks for Automated Evidence 7 in `check-session.mjs`.

## 6. Text, trace rows and docs

- [ ] 6.1 F: `routing.entry-action` (names `./osgk help`); helper `admission` (idea/change kinds, recorded direction); command `session` (`start`, `branch`, `--from-follow-up` built) and `session-label` (`direction`); `idea.intent` and `change.propose` route elsewhere (`--to`, two forms); `sessions.from-a-follow-up` and the "Two things are not built yet" paragraph (only the reviewer profile stays unbuilt).
- [ ] 6.2 CA A2 (printed by `osgk help`) and A4 (`--to`, second form). HA L3 and the Paseo rename row (built).
- [ ] 6.3 One row in `trace/table/` for each changed sentence of F; `node bin/trace.mjs check` passes.
- [ ] 6.4 All K checkers pass at this group's commit (Automated Evidence 1); Automated Evidence 8 scope diff recorded.

## 7. Live proof (D7)

- [ ] 7.1 `live-check/` apparatus in this change folder (driver, verify, briefs for Live 1–4); the driver counts sessions (≤ 20) and waits while another live run is active in T.
- [ ] 7.2 A no-cost rehearsal of the driver against stub-Paseo before any paid run.
- [ ] 7.3 Live 1 to Live 4 in T, reset between runs; results, timings and session counts in `evidence.md`. A failed boundary returns to the planner; a model-caused failure stops and asks the owner.

## 8. Merges and handoff

- [ ] 8.1 Merge `main` after each C4/C5/C6 integration during delivery; rerun checkers; record each merge in `evidence.md`.
- [ ] 8.2 Human Acceptance summary at the head of `evidence.md`; hand off to Change Review.
