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
| check-complete 12 | 93 s | Profiled alone in `evidence.md` 2.1 |
| check-complete 17 | 90 s | Profiled alone in `evidence.md` 2.1 |
| check-session 12 | 64 s | Real concurrent processes; this is its claim |
| check-execute (alone) | 59 s | Runs alone after everything else for its 60 s self-check |
| check-complete 10 | 55 s | Profiled alone in `evidence.md` 2.1 |
| check-complete 15 | 53 s | Profiled alone in `evidence.md` 2.1 |

The unit times of that run add up to 1,122.6 s on 4 workers. The run is
limited by its total work, not by its slowest unit: 1,063.4 s without
check-execute, divided by 4, is about 266 s, and check-execute alone adds
59 s. Plan Review round 1 (Finding 1) found this; the owner approved the
corrections below on 2026-11-27 (decisions A, B and C).

Change Execute then measured every group alone at 862.6 s of unit time
(`evidence.md` 2.1). On 2026-11-27 the owner redirected the change (Execute
escalation 1, `plan-review.md`): "we are going to offload right away and that
is the focus now", then "offload and then optimize once it is offloaded".
A parity run at `main` `7e247615d` (K2 merged) found 110 of 140 groups pass
on the home laptop as well as here, 30 host-bound, 0 flaky
(`~/Dev/test-offload/parity/openspec-governance-kit-kit2.txt`). The laptop ran
the whole set in 180.4 s and 178.8 s; this VPS took 441.7 s.

## What Changes

**Phase 1: offload.**

1. Merge `main` (`7e247615d` or later) into the change branch.
2. Copy the parity list into `openspec-kit2/bin/check-all-portable.txt` with
   the commit it was measured at. A group not on the list runs here.
   check-interface and check-execute run here whole, because each holds a
   host-bound group.
3. `check-all --offload` sends the portable units to the laptop in one
   `remote-test --cmd` call (check-all there, 16 jobs) while the host-bound
   units run here at the same time, and merges the results into one summary
   that marks each unit's host. If the laptop is unreachable or busy, every
   unit runs here and the summary says so. A plain `check-all` is unchanged.
   Release and integration checks never offload.
4. Guards: this VPS holds the host test lock for the whole run (remote-test
   takes the laptop's lock); the 600 s unit limit holds on both hosts; the
   15-minute run limit holds here and also stops the remote call; the
   result-line rule is checked here on the merged output; a unit that fails
   only on the laptop is rerun here, and the result here counts.
5. README: the `bin/check-all.mjs` row and the "Which checkers to run"
   paragraph recommend `check-all --offload --detach` for a full run.

**Phase 2: optimise the offloaded run.** From the offloaded run's own
timings, rework the units that set its length: make host-bound groups
portable (each builds what it reads: temporary home and data folders, a fixed
git configuration, fakes on a controlled `PATH`) and make the slowest units
cheaper, using the method of the 2026-11-24 change
speed-up-framework-test-scripts. check-session 12 is excluded.

## Outcome

- Phase 1: two `check-all --offload` full runs pass, each printing a result
  line for every unit, in 240 s or less. Each starts with this VPS's
  1-minute load below 4 and the laptop already awake. Every group of every
  checker still runs, and none proves less, except the disclosed
  check-execute limit (decision B, round 1).
- Phase 2: done when the reworked groups, timed alone (best of two), cut the
  slower host's share of the run by at least 20 %, or when none of the next
  five slowest groups on that host can be sped up without proving less. Each
  reworked group proves exactly what it did; a group made portable joins the
  list only after passing on both hosts in two runs each.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `openspec-kit2/` is a non-normative design and governs nothing. No
accepted requirement or scenario changes, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

- Code: `openspec-kit2/bin/check-all.mjs` and the new
  `openspec-kit2/bin/check-all-portable.txt`; a `.remote-test/` line in
  `.gitignore`; `check-execute.mjs` (the
  `--no-time-limit` switch and its comments); the reworked groups in
  `check-complete.mjs`, `check-actions.mjs`, `check-records.mjs`,
  `check-session.mjs` (not group 12) and `check-interface.mjs`.
- Docs: the `bin/check-all.mjs` and `bin/check-execute.mjs` rows and the
  "Which checkers to run" paragraph in `openspec-kit2/README.md`.
- Other hosts: remote-test (`~/Dev/test-offload`, read, not edited) copies
  the working tree (tracked and untracked files, without `.env*`, keys and
  `secret(s)/`) to the home laptop's WSL over Tailscale and runs the
  portable units there. No Windows host tool is used. Laptop results are not
  release evidence.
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
  reviewed plan. "Approve" (2026-11-27) of Plan Review round 1 decisions A, B
  and C, recorded in `plan-review.md`. Owner direction (2026-11-27, Execute
  escalation 1): offload first, then optimise the offloaded run; it replaces
  the local-only outcome. "confirm" (2026-11-27, round 3): the effect
  envelope, the acceptance conditions above (which replace the load-below-1
  condition) and the README advice.
- **Overlap:** K2 (non-github-local-integration) is merged into `main` at
  `7e4ecedcb`. Phase 1 merges `main` first, so all work builds on K2's code.
- **Base:** `main` at `08f59f082b6ddec749258b04aaad6f4ce8237f8f`.
- **Publication policy:** the recorded `balanced` policy applies.
- **Predecessor evidence:** the 325.1 s run and per-unit times above come from
  `openspec/changes/archive/2026-11-27-bound-checker-run-time/evidence.md`.
  They are the before figures for the whole run only. The alone profile
  (`evidence.md` 2.1) was taken before the `main` merge; phase 2 uses the
  offloaded run's own timings.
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

- **Smaller (local rework only):** the measured 862.6 s of unit time gives
  about 216 s across 4 workers at best; it depends on a quiet host, which
  this shared VPS rarely is.
- **Larger (all 140 groups portable before offloading):** deferred to phase
  2. It needs a diagnosis of each of the 30 host-bound groups first.
- **Dropped:** the check-interface split (round 1 decision A); the
  profile-led local rework and its quiet-host runs (owner direction,
  Execute escalation 1).
- **Retained complexity:** the portable list (removed group by group as phase
  2 makes groups portable), the fallback (the laptop may be offline) and the
  laptop-only rerun (a group can become host-bound unnoticed).
