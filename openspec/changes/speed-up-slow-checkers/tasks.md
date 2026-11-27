# Tasks

Scope: `openspec-kit2/bin/check-interface.mjs`, `check-complete.mjs`,
`check-execute.mjs` (the `--no-time-limit` switch only), `check-all.mjs`, the
`openspec-kit2/README.md` rows, and this change folder. Timings and full runs
go one at a time, only when the 1-minute load is below 4 (`uptime` first;
design D5). Ask the owner before reworking any group that K2
(non-github-local-integration) changed.

## 1. check-interface split (design D1)

- [ ] 1.1 Record the check-interface inventory (design D4), including the set
  of calls scanned for harness names, and repeat the predecessor's audit of
  module-level collectors and subset-relaxed guards for check-interface.
  Proof: inventory and audit recorded in `evidence.md`.
- [ ] 1.2 Add `harnessInOutput(text)` and the scan in `node()`. Collect its
  findings in a pending list that `group()` clears before each group and adds
  to the group's problems afterwards, with the current message text,
  deduplicated within the group.
  Proof: tasks 1.4 and 1.5.
- [ ] 1.3 Group 9: keep the `framework.md`, checked-script and
  `context-rules` planted checks. Add the planted-name test of
  `harnessInOutput` (finds `paseo run`, ignores a `<tmp>` path and an
  `adapter-not-built (stop)` line). Remove the `OUTPUTS` loop, the
  `OUTPUTS.length > 50` guard and, if nothing else reads it, `OUTPUTS`.
  Proof: task 1.5 inventory (moves listed).
- [ ] 1.4 In `check-all.mjs`, remove `interface` from `NO_SPLIT`, update the
  refusal text and the comment at `:46–49`. Run every check-interface group
  alone (`check-all interface`). Each prints its result line and passes. Then
  show the scan works in a real group: temporarily make one stubbed output
  carry a harness name in a scratch copy of the checker (not committed); the
  group that ran it fails with the `the output of …` message.
  Proof: run output and the planted failure in `evidence.md`.
- [ ] 1.5 Record the after-inventory and compare item for item, with group 9's
  output check listed as moved to `node()`.
  Proof: matching inventory in `evidence.md`.

## 2. check-execute in the parallel set (design D2)

- [ ] 2.1 In `check-execute.mjs`, accept `--no-time-limit`: remove it before
  reading group numbers and skip the 60 s check at `:692` when it is set.
  Proof: task 2.3.
- [ ] 2.2 In `check-all.mjs`, pass `--no-time-limit` to check-execute's unit,
  run it in the parallel set and remove `ALONE` and the alone phase. Update
  the comments at `:3`, `:46–49` and `:229–230`.
  Proof: task 2.3 and task 4.2 output.
- [ ] 2.3 Check both paths. A direct `node bin/check-execute.mjs` still
  prints `FAIL the run took more than 60 seconds` when over 60 s: show it with
  a scratch copy whose limit is lowered (not committed). The same copy with
  `--no-time-limit` passes.
  Proof: both outputs in `evidence.md`.

## 3. check-complete groups (design D3, D4)

- [ ] 3.1 Profile every check-complete group alone (best of two, load
  noted). Select groups 12, 17, 10 and 15, plus every other group over 40 s.
  For each, record its measured cause.
  Proof: profile table and causes in `evidence.md`.
- [ ] 3.2 For each selected group, record its before-inventory (design D4).
  Proof: `evidence.md`.
- [ ] 3.3 Rework each selected group with the technique that removes its
  recorded cause (design D3). List every process-to-function move with its
  case and reason. Record a group with no claim-preserving technique as
  unchanged, with the reason.
  Proof: tasks 3.4 and 3.5.
- [ ] 3.4 Record each reworked group's after-inventory. Compare item for
  item and review its diff (design D4).
  Proof: matching inventories and diff review in `evidence.md`.
- [ ] 3.5 Time each reworked group alone after the rework (best of two, load
  noted).
  Proof: before and after table in `evidence.md`.

## 4. Documentation and full runs

- [ ] 4.1 `openspec-kit2/README.md`: update the `bin/check-all.mjs` row
  (check-interface splits by group; check-execute runs in the parallel set
  with `--no-time-limit`), the `bin/check-interface.mjs` row if it names
  group 9's role, and the `bin/check-execute.mjs` row (the 60 s limit applies
  to a direct run; `--no-time-limit` turns it off). Also update the usage
  comment at the top of `check-all.mjs`.
  Proof: diff review in `evidence.md`.
- [ ] 4.2 Two full runs on a quiet host:
  `node openspec-kit2/bin/check-all.mjs --detach`, then poll `--status`.
  Every group of every checker prints its result line and the run passes.
  Record wall time, cores, load and the slowest five units of each run,
  against 325.1 s and the 240 s target. Over 240 s: apply the design's
  reconsideration note.
  Proof: both summaries in `evidence.md`.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| check-interface still scans every operation's output for harness names | tasks 1.1, 1.5 inventory (scanned-call set unchanged); task 1.4 planted failure |
| Every check-interface group passes alone | task 1.4 output |
| check-execute's 60 s limit still holds for a direct run; check-all turns it off | task 2.3 outputs |
| Each reworked check-complete group proves what it proved before | tasks 3.2, 3.4 inventories and diff review |
| Each reworked group is faster alone | tasks 3.1, 3.5 table |
| A full run on a quiet host takes 240 s or less, every group runs | task 4.2, two summaries |

No new durable test is added. Group 9's planted-name test of the output scan
is the one added check; it is cheap and protects the moved scan. The
inventories and scratch-copy demonstrations are one-off records, not tests.
No document that influences agent behaviour changes meaning: the README rows
describe how check-all runs, and the "Which checkers to run" guidance stays
as it is ("no behaviour change expected"), so no live agent check is planned.

## Documentation Plan

- `openspec-kit2/README.md`: the `bin/check-all.mjs`,
  `bin/check-interface.mjs` and `bin/check-execute.mjs` rows (task 4.1).
- The usage and design-note comments in `check-all.mjs` (tasks 2.2, 4.1).
- No other document changes. `openspec-kit2/` is non-normative.
