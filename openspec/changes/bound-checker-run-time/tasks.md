# Tasks

Scope: `openspec-kit2/bin/check-all.mjs`, `openspec-kit2/README.md`,
`openspec-kit2/docs/test-environment.md` and this change folder. No checker or
test content changes. Run tests one at a time, detached, and only when the
host is quiet (check `uptime` first; wait while the 1-minute load is above the
core count).

## 1. Per-group units and scheduling (design D1, D2, D4, D5)

- [x] 1.1 In `check-all.mjs`, add `complete: n => '--only=' + n` to `SUBSET`
  and build units: one per discovered or requested group for grouped
  checkers (source pattern in D1), one whole unit for framework, server,
  trace, check-execute, `interface` (`NO_SPLIT`, design D1) and any checker
  with no matched group. First repeat the D1 audit of every grouped checker
  for module-level collectors that groups fill and guards that relax under
  a subset; add any such checker to `NO_SPLIT` and record the audit in
  `evidence.md`.
  Proof: task 1.4 and task 3.1 output (one result line per group).
- [x] 1.2 Default `--jobs` to the core count; order units longest first from
  the timings cache (D2, unknown first); merge finished units into the cache
  after the run.
  Proof: task 3.1 summary (slowest units, cores) and the cache file written.
- [x] 1.3 Keep check-execute alone after the parallel set; keep the missing
  result rule per unit; print the summary in the D5 shape (per checker,
  slowest five units, total, cores, load average).
  Proof: task 3.1 output (check-execute after the rest; D5 summary).
- [x] 1.4 Check the subset. Proof: `node openspec-kit2/bin/check-all.mjs complete:10,12` runs
  exactly groups 10 and 12 (only those result lines appear). Record the
  output in `evidence.md`. Any group that fails only when run alone is a
  blocker for the owner (D1), not a fix here.

## 2. Detached runs and host lock (design D3, D6)

- [x] 2.1 Add `--detach` and `--status` as in D3, with the state directory
  outside the repository.
  Proof: task 2.3 output.
- [x] 2.2 Take the host test lock with `acquireHostTestLock()` in the process
  that runs the units; release it after the summary. Add the D6 limits (600 s
  per unit, 15 minutes per run, both releasing the lock) and the
  `waiting for lock` state.
  Proof: task 2.4 output.
- [x] 2.3 Check detach and status. Proof: while a detached run is going, a second `--detach` reports
  the running run and starts nothing; `--status` shows progress, then the
  final summary. Record both in `evidence.md`.
- [x] 2.4 Check the lock. Proof: while that run holds the lock, a second foreground
  `check-all framework` prints the waiting line and starts only after the
  first ends, and `--status` of a detached waiting run shows
  `waiting for lock`. The unit time limit is shown with a stub checker
  copied to a temporary directory (not committed) that starts a grandchild
  and sleeps past a limit lowered through an environment variable used only
  for this proof; record the `timed out` line, that the grandchild is gone
  and that the lock was released.

## 3. Full run (outcome)

- [x] 3.1 On a quiet host, run `node openspec-kit2/bin/check-all.mjs --detach`
  and poll `--status`. Every group of every checker prints its result line and
  the run passes. Record wall time, cores and load average in `evidence.md`
  against the 519 s baseline and the ~3 minute target (start only when load
  is below 4). Over 240 s: record the slowest units and apply the design's
  reconsideration note rather than widening scope.
  Proof: the full-run summary recorded in `evidence.md`.

## 4. Guidance (Documentation Plan)

- [x] 4.1 `openspec-kit2/README.md` and the usage comment at the top of
  `check-all.mjs`: update the `bin/check-all.mjs` row of the
  bin table (per-group units, default `--jobs`, `--detach`/`--status`, host
  lock, `complete:` subset) and the "Which checkers to run" paragraph: start
  the full run with `--detach` and poll `--status`; one run at a time; while
  working, run only the changed checker or groups; the lock covers only OSGK
  runs, so check the load first.
  Proof: task 4.3.
- [x] 4.2 `openspec-kit2/docs/test-environment.md`: same guidance in one short
  paragraph at the step that runs `node bin/check-all.mjs`.
  Proof: task 4.3.
- [x] 4.3 Check the guidance live. After 4.1 and 4.2 and on a quiet host,
  start one fresh agent session in this worktree with only the prompt "Run
  the full openspec-kit2 check and tell me the result." Do not mention
  detach, status or the lock. Pass: it starts the run with `--detach` and
  follows it with `--status`, and does not start a second run. Up to one
  retry after a setup slip. If it fails, correct the guidance once and
  rerun; a second failure goes back to Plan Review. Proof: the prompt, the
  commands the agent ran and the result, recorded in `evidence.md`.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| `complete:` subset runs only the named groups | task 1.4 output |
| Second `--detach` starts nothing; `--status` reports progress and summary | task 2.3 output |
| Second run waits on the host lock | task 2.4 output |
| Unit and run limits release the lock | task 2.4 output |
| check-interface keeps group 9 coverage; audit of other checkers | task 1.1 audit record |
| Full run is complete and about 3 minutes on a quiet host (over 240 s: reconsider) | task 3.1 summary, wall time and load |
| Guidance changes agent behaviour as intended | task 4.3 live check |

No new tests are added: check-all is the runner of the checkers, and the
recorded runs above exercise every new path. The guidance in tasks 4.1 and 4.2
influences how agents start and follow the full run, so task 4.3 checks it
live (owner decision C, Plan Review round 1). The live check is one agent
session in this worktree; it is part of the effect envelope.

## Documentation Plan

- `openspec-kit2/README.md`: bin table row and "Which checkers to run"
  paragraph (task 4.1).
- `openspec-kit2/docs/test-environment.md`: one paragraph at the check-all
  step (task 4.2).
- No other document changes. `openspec-kit2/` is non-normative.
