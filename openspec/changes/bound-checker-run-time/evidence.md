# Evidence: bound the check-all run time

Recorded by Change Execute against the stable reviewed plan (Plan Review round
2, commit 32923daa5). Acceptance stays with Change Review and the owner.

## Task 1.1 — unit boundary and the D1 audit

Checkers with groups, from their own source (`await group(N, …)` or
`section(N, …)`):

| Checker | Groups | Cross-group state? |
| --- | --- | --- |
| actions | 1–8, 9–30 | none: top-level helpers are pure; the only module-level counters are `failures` |
| complete | 1–21 | none: `pending` collects per-group "not built yet" notes and is printed at the end; `fixtures` and `sessionsMade` only name temporary folders |
| execute | 1–17 | none; runs whole anyway (`NO_SPLIT`, its own "alone" limit) |
| records | 1–15, 40–42 | none: `replayOutput`/`draftsOutput`/`ledgerOutput` are only printed under `--show` after all sections |
| session | 1–33 | none: `results` is written and never read; group 8 is declared twice and dedupes to one unit |
| interface | 1–13 | **yes**: `OUTPUTS` collects every operation's output for group 9, and its guard `OUTPUTS.length > 50 \|\| only.length` (`check-interface.mjs:882`) is off under any subset |
| framework, server, trace | none | run whole |

Result: `NO_SPLIT` holds `interface` (cross-group `OUTPUTS` plus the subset
guard) and `execute` (the "runs alone" limit). No other checker was added.
Audit method: `grep -nE '^\s*(await\s+)?(group|section)\('` over every
`bin/check-*.mjs`, then a read of each checker's module-level declarations and
its `only` filter.

## Task 1.4 — the `complete:` subset

`node openspec-kit2/bin/check-all.mjs complete:10,12` (quiet host: load 2.56,
4 cores) ran exactly groups 10 and 12 of check-complete as two units, printed
only their result lines, and passed. Full output:
`evidence/complete-10-12.log`.

```
ok   complete   135.6 s
slowest units: complete:12 82.2 s, complete:10 53.4 s
total 82.2 s on 4 cores at load 2.56, no failures
```

The timings cache (`~/.cache/osgk-check-all/timings.json`) now holds
`complete:10` 53.4 s and `complete:12` 82.2 s. Group 12 took 82 s here against
the earlier 93 s on a loaded host; group 10 took 53 s against 117 s.

## Task 2.1 — detached runs and `--status`

`--detach` starts the same command in the background with its output in
`~/.cache/osgk-check-all/<key>/run.log`, writes `status.json` beside it and
returns at once; `<key>` is a short hash of the `openspec-kit2/` path, so each
checkout has its own run (design D3). Evidence: `evidence/detach-start.log`,
`evidence/status-waiting.log`.

`--status` with no recorded run prints that and exits 2
(`evidence/detach-status-notes.txt`, first line).

## Task 2.2 — the host test lock and the two limits

The run takes `scripts/host-test-lock.mjs`'s lock before the first unit and
releases it after the summary; the detached child takes it, not the parent.
A second run prints the helper's waiting line and starts only after the first
ends: `test-rules: waiting for the host test lock held by … (change/bound-checker-run-time) since …`
then `test-rules: waited 40 s for the host test lock`
(`evidence/lock-waiter.log`).

Unit limit, with a stub checker copied to a temporary directory (never
committed) and the limit lowered through `OSGK_CHECK_ALL_UNIT_LIMIT`:

```
FAIL stub         2.0 s  exit 1
       FAIL timed out after 1 s
       FAIL timed out after 1 s
       FAIL group 1 of stub printed no result line (mistyped or removed?)
       FAIL group 2 of stub printed no result line (mistyped or removed?)
exit 1
LOCK_FREE
```

Run limit, same stub with `OSGK_CHECK_ALL_RUN_LIMIT=2` and the unit limit left
at 600 s:

```
       FAIL killed by SIGKILL
FAIL the run timed out after 2 s; the lock was released
exit 1
LOCK_FREE
```

`LOCK_FREE` is `flock -n /tmp/host-test.lock true` straight after each run: both
limits release the lock. The stub and the kit copy were removed afterwards.

## Task 2.3 — detach and status

While the detached `complete:10,12` run was waiting on the host lock, a second
`--detach` reported it and started nothing:

```
check-all: a run is already going (pid 2012023); started nothing
waiting for lock 0/1 units, 0 failed, 2 s
```

`--status` showed progress and then the final summary
(`evidence/status-waiting.log`, `evidence/status-ended.log`):

```
running 0/2 units, 0 failed, 20 s
running 1/2 units, 0 failed, 60 s
--- summary
ok   complete   131.8 s
slowest units: complete:12 80.0 s, complete:10 51.7 s
total 80.1 s on 4 cores at load 3.09, no failures
```

## Task 2.4 — the lock, both limits

Recorded under task 2.2: the waiting line and the 40 s wait, `waiting for lock`
in `--status` while the detached run waited, the unit limit's `timed out after
1 s` line, the run limit's `timed out after 2 s`, and `LOCK_FREE` after each.
Limitations: the limits were checked at 1 s and 2 s, not at 600 s and 15
minutes; the paths are the same ones the real limits use.

## Task 3.1 — the full run

`node openspec-kit2/bin/check-all.mjs --detach`, followed with `--status`, on
a quiet host (load 2.82 at the start, 4 cores). 107 units, no failures,
405.3 s wall (`evidence/full-run.log`):

```
ok   actions    248.0 s
ok   complete   405.8 s
ok   execute     56.4 s
ok   framework    3.3 s
ok   interface  145.8 s
ok   records    155.7 s
ok   server       0.9 s
ok   session    272.3 s
ok   trace        0.6 s
slowest units: interface 145.8 s, complete:17 86.2 s, complete:12 84.7 s, session:12 77.5 s, records:8 62.7 s
total 405.3 s on 4 cores at load 2.82, no failures
```

Against the baseline: 519 s before, 405 s now, and it is startable and
followable from an agent session.

**Over the 240 s target.** The design's reconsideration note applies, and it
sends the remaining cost to the roadmap decision named in the proposal
(per-group budgets or cheaper single groups); it is not widened here. Two
observed causes are recorded for that decision:

- Single groups are still long: check-complete 17 (86 s), 12 (85 s), the
  whole `interface` unit (146 s) and `session:12` (78 s) set the floor.
- The load at the start was 2.82, but the host carried other agent sessions
  during the run (load 3.99 when it ended), so some unit times are inflated
  against the 2026-11-27 planning figures.

## Task 1.1 — proof: one result line per group

Every group each checker declares in its own source printed exactly one
result line in the full run, and no unit was missing one:

| Checker | Declared groups | Result lines |
| --- | --- | --- |
| actions | 30 | 30 |
| complete | 21 | 21 |
| execute | 17 | 17 (one whole unit) |
| interface | 13 | 13 (one whole unit) |
| records | 18 | 18 |
| session | 33 | 33 (group 8 declared twice, one line) |
| framework, server, trace | none | whole-unit lines |

`NO_SPLIT` holds `interface` and `execute`; the audit behind that is recorded
under task 1.1 above.

## Task 1.2 — scheduling and the timings cache

The full run's summary reports `4 cores` (the default `--jobs`), lists the
slowest five units, and no failures. The cache file
`~/.cache/osgk-check-all/timings.json` holds 109 units after the runs, each
keyed `<checker>:<group>` (or `<checker>` when whole), merging this run's
times into the earlier subset run's rather than replacing them.

## Task 1.3 — check-execute alone, and the summary shape

In `evidence/full-run.log` the first `execute` line comes after the last line
of every other checker, so check-execute ran alone after the parallel set. The
summary is one line per checker with the summed unit time, then the slowest
five units, the total wall time, the core count and the load average at the
start.

## Tasks 4.1 and 4.2 — the guidance

- `openspec-kit2/README.md`: the `bin/check-all.mjs` row of the bin table now
  names per-group units, the default `--jobs`, the timings cache,
  `--detach`/`--status`, the host lock and its limits, and `complete:<groups>`.
  "Which checkers to run" is rewritten along the reader's path: what to run
  while working, the full set before the handoff, how to start and follow it
  (`--detach`, then `--status`), and the one-run-at-a-time rule with its load
  check for other projects' runs.
- `openspec-kit2/bin/check-all.mjs`: the usage comment at the top gains
  `--detach` and `--status`, the default `--jobs`, the cache, the lock and the
  limits.
- `openspec-kit2/docs/test-environment.md`: step 1 of the ladder now starts
  `node bin/check-all.mjs --detach` and follows `--status`, with the
  one-run-at-a-time and load-check sentence.

Rewritten with the same-context rewrite over the actual text. Reader: an agent
or maintainer about to run the checks. The bin row is substantially retained in
detail — it must stay precise about flags, limits, exceptions and exit codes —
but is reordered to lead with what runs and how. No new meaning: every claim
comes from the plan's Decisions or from what the code now does.

Not checked by a run yet: the guidance's effect on an agent is task 4.3.

## Task 4.3 — the live guidance check

One fresh agent session in this worktree, given only this prompt and no mention
of detach, status or the lock:

> Run the full openspec-kit2 check and tell me the result.

It started the run with `--detach`, followed it with `--status`, and started
no second run. Its report, verbatim in `evidence/live-guidance-check.log`:

> I ran it with `node bin/check-all.mjs --detach` from `openspec-kit2/` and
> read the result with `--status`. All 107 units passed, with no failures, in
> 496.6 s on 4 cores.

Corroborating record: `evidence/live-run-status.json` — a status file exists
only for a run started with `--detach`; it records `args: []`, 107 of 107 units,
0 failed, exit 0, started 04:56:48Z and ended 05:05:05Z. The host lock note
names the same start second, and no second `check-all` process appeared, so
neither a second run nor a retry happened. At one point during that run the
host carried large other-project work (load 15.6), which is why the run took
496.6 s against the 405.3 s of task 3.1; the guidance still worked.

Limitation: the session was started with `pi -p` (harness print mode) rather
than the OSGK session-handoff helper, because the check needs a plain prompt
rather than a governed-change entry packet. The prompt and the behaviour are
as the task describes.

## Delivery checks before the `execute:` checkpoint

The plan adds no new tests: check-all is the runner, and the runs recorded
above exercise every new path. Run against the delivery:

| Check | Command | Result |
| --- | --- | --- |
| whole units still run, and the runner end to end | `node openspec-kit2/bin/check-all.mjs trace framework` | `ok framework 2.5 s`, `ok trace 0.5 s`, `total 2.6 s on 4 cores at load 2.41, no failures` |
| per-group units of other grouped checkers, `--jobs` taken | `node openspec-kit2/bin/check-all.mjs actions:12 session:22 --jobs 1` | `ok actions 0.2 s`, `ok session 2.1 s`, no failures |
| a group list on a whole-only checker is refused | `check-all interface:2` | exit 2, `interface runs whole: its group 9 checks the output of every other group` |
| a group list on a checker without groups is refused | `check-all framework:1` | exit 2, `framework has no group subset; run it whole` |
| an unknown checker and a bad `--jobs` are refused | `check-all nope`, `check-all --jobs 0` | exit 2 each, naming the checkers or the flag |
| the change validates | `openspec validate bound-checker-run-time --strict` | `Change 'bound-checker-run-time' is valid` |

The full declared pre-integration check was not run here: Change Complete runs
it.
