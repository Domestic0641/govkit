# Speed up the slowest checkers

## Why

`node openspec-kit2/bin/check-all.mjs` is the complete check that
action-framework work runs before every delivery handoff and after every merge
with `main`. The predecessor change, bound-checker-run-time (archive
`2026-11-27-bound-checker-run-time`), made it run every group as its own
process and added `--detach`. Its full run still took 325.1 s at load 2.39,
over the 240 s point its design named for reconsideration.

The slowest units in that run:

| Unit | Time | Why it is slow |
| --- | --- | --- |
| check-interface (whole) | 132 s | Runs whole: group 9 checks the output of every other group |
| check-complete 12 | 93 s | Not yet profiled |
| check-complete 17 | 90 s | Not yet profiled |
| check-session 12 | 64 s | Real concurrent processes; this is its claim |
| check-execute (alone) | 59 s | Runs alone after everything else for its 60 s self-check |
| check-complete 10 | 55 s | Not yet profiled |
| check-complete 15 | 53 s | Not yet profiled |

Two of these costs come from how the run is arranged, not from the tests.
check-interface cannot be split while group 9 reads a list that other groups
fill. check-execute adds its whole time to the end of the run. The rest come
from single check-complete groups.

## What Changes

1. **check-interface split.** `node()` scans each captured output of
   `session`, `model-roles` and `osgk` for harness names when it captures it,
   and the group that ran the command reports the finding. Every operation is
   still checked. Group 9 keeps its `framework.md` and checked-script checks
   and gains a planted-name test of the output scan. check-all removes
   `interface` from `NO_SPLIT`.
2. **check-execute in the parallel set.** check-all runs check-execute with
   the other units, with its 60 s wall self-check switched off for that run.
   A direct run of `check-execute.mjs` keeps the 60 s check.
3. **check-complete groups 12, 17, 10 and 15**, plus any other group over
   40 s found when profiling (check-session 12 excepted). Each group is
   profiled first and its measured cause recorded. Then the technique that
   removes that cause is applied, using the method of the 2026-11-24 change
   speed-up-framework-test-scripts: fixture templates copied for each case;
   a fake clock or short `OSGK_*_MS` limits instead of real waits; in-process
   calls where a case need not prove the separate command.
4. **Proof.** An assertion inventory before and after; each reworked group's
   time alone, before and after; two full detached runs on a quiet host.

## Outcome

A full check-all run on a quiet host (1-minute load below 4 at the start)
takes 240 s or less, down from 325 s. Every group of every checker still
runs, and none proves less than it does now.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `openspec-kit2/` is a non-normative design and governs nothing. No
accepted requirement or scenario changes, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

- Code: `openspec-kit2/bin/check-interface.mjs`, `check-complete.mjs`,
  `check-execute.mjs` (only the switch for the 60 s self-check) and
  `check-all.mjs`.
- Docs: the `bin/check-all.mjs`, `bin/check-interface.mjs` and
  `bin/check-execute.mjs` rows in `openspec-kit2/README.md`.
- No production command changes. No `tests/`, `scripts/` or release-payload
  change.

## Origin and roadmap relationship

- **Route:** standalone. The owner decided this after disclosure
  (2026-11-27). Neither the action-framework nor the test-suite-standards
  roadmap has a checker-speed item. The change supports action-framework work
  (K2, non-github-local-integration, and later items) without changing their
  scope or order. No roadmap status or link is written.
- **Owner confirmation:** "Approve" (2026-11-27, Pi session 01a21b41). It
  approves this plan, the standalone route and Change Execute of the stable
  reviewed plan.
- **Overlap:** K2 is active. Its branch adds check-complete groups 22–26 and
  edits 65 lines of `check-interface.mjs`, but not `node()`, `OUTPUTS` or
  group 9. Merge `main` before Change Complete. Ask the owner before
  reworking any group that K2 changed.
- **Base:** `main` at `08f59f082b6ddec749258b04aaad6f4ce8237f8f`.
- **Publication policy:** the recorded `balanced` policy applies.
- **Predecessor evidence:** the 325.1 s run and per-unit times above come from
  `openspec/changes/archive/2026-11-27-bound-checker-run-time/evidence.md`.
  They are the before figures for the whole run only. Per-group before times
  are measured again in this change (task 3.1).
- **Improvement packets:** scanned `improvements/features/` and
  `improvements/bugs/`. None is adopted. `area-based-test-selection` is
  related (choosing tests by changed area) but is a separate, larger decision
  and stays unchanged. The others are unrelated.

### Removed or routed

- **check-session 12 race:** kept as it is, because its concurrent real
  processes are the claim.
- **Budgets per checker and v2 testing rules:** a roadmap decision for
  action-framework.
- **Area-based test selection:** the improvement packet stays unchanged.

### Baselines

- **Smaller (steps 1 and 2 only):** about 190–230 s, which meets the target
  only narrowly.
- **Larger (cutting session 12, adding budgets):** rejected. It weakens a
  deliberate claim and needs roadmap decisions.
- **Retained complexity:** each step removes one measured cost.
