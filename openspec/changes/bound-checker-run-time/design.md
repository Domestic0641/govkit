# Design: bound the check-all run time

## Context

`openspec-kit2/bin/check-all.mjs` (115 lines) starts one process per checker,
runs check-execute alone afterwards (design D8 of the earlier change: its
claim is "runs alone in under 60 seconds"), and fails a checker that exits
non-zero, prints a `FAIL` line, or leaves a requested group without a result
line (`ok  N. ` or `FAIL N. `). Each checker runs its own groups one after
another, so the run takes as long as the slowest checker, which is
check-complete at 430–929 s.

How each checker takes a group subset today:

| Checker | Group declared as | Subset argument |
| --- | --- | --- |
| actions, execute, interface, session | `await group(N, …)` | plain `N` |
| complete | `await group(N, …)` | `--only=N[,M…]` |
| records | `section(N, …)` | `--section=N` |
| framework, server, trace | no groups | none |

## Goals and non-goals

Goals: a complete run in about 2 minutes on a quiet 4-core host; a run that an
agent can start and follow in calls shorter than about 120 s; no two heavy
runs at once; a working `complete:` subset.

Non-goals: changing any checker or test; per-checker time budgets; testing
rules for v2; area-based selection.

## Decisions

### D1. One process per group

check-all turns each selected grouped checker into one unit per group. The
groups come from the command line when given (`session:21`), otherwise from
the checker's source: every line matching
`^\s*(?:await\s+)?(?:group|section)\((\d+)\b`, deduplicated and sorted.
A checker with no match runs whole as one unit, as do framework, server and
trace. Each unit is spawned with the checker's subset argument from the
`SUBSET` table (D4) and the existing `--jitless` rule.

check-execute is the exception: it stays one whole unit and still runs alone
after every other unit has finished, as today (D8 is preserved unchanged).

Alternative rejected: asking each checker to list its groups (`--list`). It
would change every checker; the source pattern already holds for all six and
the missing-result check (D5) catches a group the pattern misses or invents.

Risk: a group might depend on state left by an earlier group in the same
process. The subset arguments already exist and are used to run single
groups, so groups are expected to stand alone. Task 1.4 checks this on the
first full run; a group that fails only when run alone is reported to the
owner as a blocker rather than fixed here (test content is out of scope).

### D2. Scheduling

At most `--jobs` units run at once; the default becomes the number of cores
(`os.availableParallelism()`, falling back to `cpus().length`) instead of
unlimited. Units start longest first by the seconds recorded for
`<checker>:<group>` (or `<checker>` for a whole unit) in the timings cache;
a unit with no recorded time goes first. After a run, check-all rewrites the
cache with the wall time of every unit that finished.

The cache lives outside the repository at
`${XDG_CACHE_HOME:-~/.cache}/osgk-check-all/timings.json` and is never
committed. A missing or unreadable cache means "no recorded times".

### D3. Detached runs

- `--detach` starts the same command in the background (a detached child with
  the same arguments minus `--detach`, its output to the log file), writes the
  status file, prints the log and status paths and the child's pid, and exits
  0 at once.
- The state directory is
  `${XDG_CACHE_HOME:-~/.cache}/osgk-check-all/<key>/`, where `<key>` is a
  short hash of the `openspec-kit2/` path, so each checkout has its own run.
  It holds `run.log` and `status.json`.
- `status.json` holds the pid, start time, arguments, units total, units
  finished, units failed, and, when the run ends, the end time, exit code and
  summary text. The running process updates it after every unit.
- `--status` prints one progress line (for example `running 12/41 units,
  1 failed, 63 s`) while the pid is alive, or the final summary and exit code
  when the run has ended. If the pid is gone and no end was recorded, it
  reports that the run ended without a summary and points to the log. It
  exits 0 when the last run passed or is still running, 1 when it failed,
  and 2 when there is no run.
- `--detach` while the recorded pid is alive and has not ended prints the
  running run's status and starts nothing (exit 0).

### D4. Subset fix

`SUBSET` gains `complete: n => '--only=' + n`. Units pass one group each, so
the per-group mapping is enough.

### D5. Result checks and summary

Every unit with a group is checked for that group's result line, so every
discovered group is covered by the existing missing-result rule. A checker
passes only when all its units pass. The summary keeps its current shape, one
line per checker with the checker's summed unit time, followed by the
slowest five units and the total wall time, core count and load average at
the start (`os.loadavg()`). Output lines keep the `<checker>` prefix and the
`[n s]` time on result lines.

### D6. Host test lock

check-all calls `acquireHostTestLock()` from `scripts/host-test-lock.mjs`
before the first unit starts and releases it after the summary. A second run
prints the existing "waiting for the host test lock held by …" line and
waits. When the lock cannot be taken (no `flock`), the helper's own warning
is printed and the run continues, as the helper already does. `--status`
takes no lock. The detached child takes the lock, not the parent, so
`--detach` still returns at once.

## Risks

- Per-group processes repeat each checker's start-up work. Accepted: the
  start-up is small against the slowest groups; the first full run records
  the real wall time (task 3.1).
- Groups that are slow on their own (check-complete 10 at 117 s) set a floor
  near 2 minutes. Making them cheaper is out of scope.
- Importing from `scripts/` couples v2 to a v1 helper. Accepted: the lock is
  host-wide and must be the same lock the v1 test runner uses.

## Reconsideration

If a full run on a quiet host still takes well over 2 minutes after this
change, the remaining cost is in single groups; per-group budgets or cheaper
groups then go to the roadmap decision named in the proposal.
