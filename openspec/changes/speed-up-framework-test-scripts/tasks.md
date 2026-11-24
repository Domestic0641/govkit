# Tasks: faster openspec-kit2 checker runs

Short names follow [`proposal.md`](proposal.md); decisions are in
[`design.md`](design.md). Start only after C5 is merged into `main`: rebase
this branch onto `main` first. Each group ends with the affected checkers
passing through `check-all` (D6), then one commit. Groups 6 and 7 run the full
set.

## 1. Rebase and the runner (D5)

- [x] 1.1 Confirm C5 is merged; rebase onto `main`; confirm every checker passes there (record the result in `evidence.md`). Depends on: none.
- [x] 1.2 Write `K/bin/check-all.mjs` as D5 specifies (discovery of `check-*.mjs` excluding itself, plus `trace.mjs check`; group translation incl. `--section=` for `check-records`; refusal for checkers without subsets and for non-numeric groups; a missing result line for a requested group counts as a failure; parallel start with `--jobs`; buffered output with per-group elapsed seconds; summary; exit code). Proof: the runs in the design's Evidence and Acceptance Plan rows "Runner reports failure", "Runner does not start itself" and "Group translation". Depends on: 1.1.

## 2. Profile and inventory (D1, D2)

- [x] 2.1 Run the full set with `check-all` twice; record the per-group "before" table (best of two, host load noted) in `evidence.md`; resolve the six named groups by name to their numbers after the rebase; select the rework set (those six plus any other over 15 s). Depends on: 1.2.
- [x] 2.2 For each selected group record its claim inventory with its checker's assertion forms (D2) and its measured cost cause (D1) in `evidence.md`. Record `check-interface` group 9's captured-output count and command set. Depends on: 2.1.

## 3. `check-session` and `check-interface` (D3, D4)

- [x] 3.1 Rework `check-session` 21 and any selected `check-session` group against its recorded cause (D1). For fixture builds use D3: a per-group template, a fresh per-case copy with the linked worktree added or repaired inside the copy, per-case change names kept. Proof: inventory matches; each case's worktree resolves inside its own copy; `check-all session` passes.
- [x] 3.2 Rework `check-interface` 7 and any selected `check-interface` group against its recorded cause: for group 7, add an injection point for the hard-coded 2 s polling in `session.mjs` (D4, default unchanged) and replace the `sleep 0.25` loops. Proof: inventory matches; group 9's captured-output set did not shrink; `check-all interface` passes.

## 4. `check-records`, `check-actions` and any other selected group (D3, D4)

- [x] 4.1 Rework `check-records` 8 and any selected `check-records` group against the cause recorded in 2.2 (D3/D4). Proof: inventory matches; `check-all records` passes.
- [x] 4.2 Rework `check-actions` 7, 14, 16 and any selected `check-actions` group against the causes recorded in 2.2 (D3/D4). Proof: inventory matches; `check-all actions` passes.
- [x] 4.3 Rework any selected group in another checker (for example `check-execute`). Proof: inventory matches; that checker passes.

## 5. The rule and documentation (D6)

- [x] 5.1 `K/README.md`: add `bin/check-all.mjs` to the bin table and the D6 rule text (pointing to the bin table) beside the checker commands.
- [x] 5.2 `K/docs/test-environment.md`: replace §4 step 1's checker list with `node bin/check-all.mjs` and a link to the README rule. Proof: links resolve (checked directly; `check-framework` is not assumed to cover these files); `check-all framework` passes.

## 6. Acceptance measurement

- [x] 6.1 Run `time node K/bin/check-all.mjs` (full set) twice on this host, noting host load; record the "after" table, wall time and the before/after comparison in `evidence.md`. If over 2 minutes, record the remaining slow groups and return to the planner instead of weakening a check.
- [x] 6.2 Confirm in `evidence.md` that every D2 inventory matches, every process-to-function move is listed with its reason, group 9's captured-output set did not shrink, and the diff removes no assertion.

## 8. Direct calls for the spawn-bound groups (Execute escalation 1, design D7)

- [x] 8.1 `check-actions` 7, 14, 16, 26 and any other `check-actions` group over 15 s: convert logic cases to in-process calls per D7, keeping one process case per command; add exports only where needed (no behaviour change). List each converted case in `evidence.md`. Proof: inventory matches; `check-all actions` passes. Completes 4.2.
- [x] 8.2 `check-interface` 2, 4 and 7: the same, keeping group 9's 106-output, 16-command captured set. Proof: inventory matches; group 9's set unchanged; `check-all interface` passes.
- [x] 8.3 `check-execute` 11 and 13: the same. Proof: inventory matches; `node K/bin/check-execute.mjs` alone passes, including its 60 s limit (record the solo time). Completes 4.3.
- [x] 8.4 Rerun 6.1 and 6.2 (two full runs, host load noted). If the target is still missed, convert further groups over 15 s under D7 once; if still missed, record the remaining groups and return to the planner.

## 7. After the merge with `main`

- [x] 7.1 After any merge with `main` before delivery, run the full set again and record the result.

## 9. The measured target (Execute escalation 2, design D8)

- [ ] 9.1 `K/bin/check-all.mjs`: when `execute` is in a run with other checkers, start it alone after the parallel set has finished; update its README row. Proof: a full `node K/bin/check-all.mjs` exits 0, its summary shows `execute` ran after the others and under 60 s; record wall time in `evidence.md` against D8.
