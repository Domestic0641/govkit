# Tasks: faster openspec-kit2 checker runs

Short names follow [`proposal.md`](proposal.md); decisions are in
[`design.md`](design.md). Start only after C5 is merged into `main`: rebase
this branch onto `main` first. Each group ends with the affected checkers
passing through `check-all` (D6), then one commit. Groups 6 and 7 run the full
set.

## 1. Rebase and the runner (D5)

- [ ] 1.1 Confirm C5 is merged; rebase onto `main`; confirm every checker passes there (record the result in `evidence.md`). Depends on: none.
- [ ] 1.2 Write `K/bin/check-all.mjs` as D5 specifies (discovery of `check-*.mjs` plus `trace.mjs check`, group translation incl. `--section=` for `check-records`, refusal for checkers without subsets, parallel start with `--jobs`, buffered output with per-group elapsed seconds, summary, exit code). Proof: the runs listed in the design's Evidence and Acceptance Plan rows "Runner reports failure" and "Group translation". Depends on: 1.1.

## 2. Profile and inventory (D1, D2)

- [ ] 2.1 Run the full set with `check-all`; record the per-group "before" table in `evidence.md`; select the rework set (six named groups plus any other over 15 s). Depends on: 1.2.
- [ ] 2.2 For each selected group record its claim inventory (D2) and its cost cause (D1) in `evidence.md`. Depends on: 2.1.

## 3. `check-session` and `check-interface` (D3, D4)

- [ ] 3.1 Rework `check-session` 21 and any selected `check-session` group: per-group templates for repository, worktree, K copy and stub Paseo; `fakeClock` or short `OSGK_DISPATCH_*_MS` limits in place of real grace, stall and timeout waits. Proof: inventory matches; `check-all session` passes.
- [ ] 3.2 Rework `check-interface` 7 and any selected `check-interface` group: replace `sleep 0.25` polling and real waits per D4. Proof: inventory matches; `check-all interface` passes.

## 4. `check-records`, `check-actions` and any other selected group (D3, D4)

- [ ] 4.1 Rework `check-records` 8 and any selected `check-records` group according to the cause recorded in 2.2. Proof: inventory matches; `check-all records` passes.
- [ ] 4.2 Rework `check-actions` 7, 14, 16 and any selected `check-actions` group. Proof: inventory matches; `check-all actions` passes.
- [ ] 4.3 Rework any selected group in another checker (for example `check-execute`). Proof: inventory matches; that checker passes.

## 5. The rule and documentation (D6)

- [ ] 5.1 `K/README.md`: add `bin/check-all.mjs` to the bin table and the D6 rule text beside the checker commands.
- [ ] 5.2 `K/docs/test-environment.md`: add the short no-model checkers section linking to the README rule. Proof: links resolve; `check-all framework` passes.

## 6. Acceptance measurement

- [ ] 6.1 Run `time node K/bin/check-all.mjs` (full set) on this host; record the "after" table, wall time and the before/after comparison in `evidence.md`. If over 2 minutes, record the remaining slow groups and return to the planner instead of weakening a check.
- [ ] 6.2 Confirm in `evidence.md` that every D2 inventory matches and the diff removes no assertion.

## 7. After the merge with `main`

- [ ] 7.1 After any merge with `main` before delivery, run the full set again and record the result.
