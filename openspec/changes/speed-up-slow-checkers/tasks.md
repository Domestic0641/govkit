# Tasks

Scope: `openspec-kit2/bin/check-all.mjs`; `check-execute.mjs` (the
`--no-time-limit` switch and its comments); the reworked groups in
`check-complete.mjs`, `check-actions.mjs`, `check-records.mjs`,
`check-session.mjs` (not group 12) and `check-interface.mjs`; the
`openspec-kit2/README.md` rows; and this change folder. Timings run one at a
time, only when the 1-minute load is below 1 (design D5). Ask the owner before
reworking any group that K2 changed (design D3).

## 1. check-execute in the parallel set (design D2)

- [ ] 1.1 In `check-execute.mjs`, accept `--no-time-limit` and skip the 60 s
  check at `:692` when it is set. Update the comments at `:4` and `:7`.
  Proof: task 1.3.
- [ ] 1.2 In `check-all.mjs`, when the run has other units, pass
  `--no-time-limit` to check-execute's unit, run it in the parallel set, and
  print the D2 note after the summary. Keep `check-all execute` unchanged.
  Remove the alone phase. Update the comments at `:3`, `:46–49`, `:229–230`
  and the `execute` refusal text.
  Proof: task 1.3 and task 4.2 output.
- [ ] 1.3 Check both paths with a scratch copy of check-execute whose limit is
  lowered (not committed): a direct run prints
  `FAIL the run took more than 60 seconds`; with `--no-time-limit` it passes.
  Also show `check-all execute` still runs check-execute without the flag.
  Proof: outputs in `evidence.md`.

## 2. Profile (design D1)

- [ ] 2.1 Time every group of every checker alone, best of two, load noted.
  Time check-interface whole and each of its groups by plain group argument.
  Record the table and the total in `evidence.md`.
- [ ] 2.2 Choose the rework set: check-complete 12, 17, 10 and 15, then the
  next largest groups until the projected total is about 900 s or less;
  exclude check-session 12. Compare each chosen group with K2's branch (D3).
  Record each group's measured cause.
  Proof: rework set, projection and causes in `evidence.md`.

## 3. Rework (design D1, D4)

- [ ] 3.1 For each chosen group, record its before-inventory (D4; for a
  check-interface group, also the `OUTPUTS` call set).
- [ ] 3.2 Rework each group with the technique that removes its recorded
  cause. List every process-to-function move with its case and reason. A group
  with no claim-preserving technique is recorded as unchanged and the next
  largest group is taken.
- [ ] 3.3 Record each after-inventory, compare item for item, and review the
  diff.
- [ ] 3.4 Time each reworked group alone after the rework (best of two, load
  noted) and update the projection.
  Proof for 3.1–3.4: inventories, diff review and before/after table in
  `evidence.md`.

## 4. Documentation and full runs

- [ ] 4.1 `openspec-kit2/README.md`: update the `bin/check-all.mjs` row
  (check-execute runs in the parallel set of a full run with its limit off and
  a time note; `check-all execute` keeps the limit) and the
  `bin/check-execute.mjs` row (the 60 s limit applies to a direct run and to
  `check-all execute`; `--no-time-limit` turns it off). Update the usage
  comment at the top of `check-all.mjs`.
  Proof: diff review in `evidence.md`.
- [ ] 4.2 Two full runs, each started only when the 1-minute load is below 1:
  `node openspec-kit2/bin/check-all.mjs --detach`, then poll `--status`. Every
  group of every checker prints its result line and the run passes. Record wall
  time, cores, load, total unit time and the slowest five units of each run,
  against 325.1 s and the 240 s target. Over 240 s: apply the design's
  reconsideration note.
  Proof: both summaries in `evidence.md`.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| check-execute's 60 s limit holds for a direct run and `check-all execute`; a full run reports the time as a note | task 1.3 outputs; task 4.2 summaries |
| Every reworked group proves what it proved before | tasks 3.1, 3.3 inventories and diff review |
| Each reworked group is faster alone | tasks 2.1, 3.4 table |
| A full run on a quiet host takes 240 s or less, every group runs | task 4.2, two summaries |

No new durable test is added. The inventories and scratch-copy demonstrations
are one-off records. The README rows describe how check-all runs; the "Which
checkers to run" guidance is unchanged, so no behaviour change is expected and
no live agent check is planned.

## Documentation Plan

- `openspec-kit2/README.md`: the `bin/check-all.mjs` and
  `bin/check-execute.mjs` rows (task 4.1).
- Comments in `check-all.mjs` and `check-execute.mjs` (tasks 1.1, 1.2, 4.1).
- No other document changes. `openspec-kit2/` is non-normative.
