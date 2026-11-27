# Evidence: bound the check-all run time

Recorded by Change Execute against the stable reviewed plan (Plan Review round
2, commit 32923daa5). Acceptance stays with Change Review and the owner.

## Change Review round 1 corrections (findings 1–5)

Round 1 (recorded at commit 0c67bd993, reviewing delivery f69effddc) returned
five findings. All five are corrected here inside the reviewed plan; the
sections below carry the new proof, and Change Review round 2 decides whether
the delivery is stable.

- **Finding 1 — the task 2.3 evidence did not match its logs.** Re-recorded on
  a two-unit detached run (`evidence/detach-status-progress.log`). The old
  `status-ended.log`, `detach-second.log`, `detach-start.log`,
  `status-waiting.log` and `detach-status-notes.txt` recorded a one-unit
  `trace` run and are deleted; `status-waiting.log` is re-recorded from the
  new run that proves the waiting state.
- **Finding 2 — time spent waiting for the lock counted against the 15-minute
  run limit.** `runTimer` is now armed after `acquireHostTestLock()` returns,
  so the bound covers the hold only (`openspec-kit2/bin/check-all.mjs`). Proof:
  `evidence/run-limit-vs-wait.log`. Design D6, the usage comment and the README
  bin row now say the wait is not counted and has no limit of its own.
- **Finding 3 — the limits killed only the direct child.** Every unit now runs
  in its own process group (`spawn(..., {detached: true})`), and both limits —
  and SIGINT/SIGTERM — kill the group (`killUnit`). The task 2.4 stub now
  starts a grandchild; both limits leave it gone
  (`evidence/limits-grandchild.log`).
- **Finding 4 — the run-time target was missed.** Re-measured once after the
  fixes on a quiet host: 325.1 s at load 2.39, still over the 240 s threshold.
  The reconsideration note applies and the owner decides at acceptance.
- **Finding 5 — `failed` changed meaning at the end.** The final `status.json`
  write now records the failed-unit count, as the running updates do, and
  counts the units a timeout left unrun. Proof:
  `evidence/failed-unit-count.log` — two failing units of one checker leave
  the summary at "1 checker(s) failed" and the status at `"failed": 2`, and a
  timed-out run with one killed and two unrun units records `"failed": 3`.

The text this round revised went through the same-context rewrite before
validation: design D6, tasks 2.4, the README bin row, the usage comment at the
top of `check-all.mjs`, and this evidence file. Reader: a maintainer or an
agent deciding what to run and what the records prove. Design D6 and tasks 2.4
are materially simplified — the 15-minute bound now says what it covers, and
the stub's job is one sentence. The README bin row and the usage comment are
substantially retained: they must stay exact about flags, limits, process
groups, exit codes and exceptions, so the new clauses are the only change. No
target is unresolved.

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

Each unit leads its own process group, so a limit ends the unit and the
processes it started, and the run limit starts when the lock is taken, so the
wait for the lock is not part of the 15 minutes (findings 2 and 3, Change
Review round 1).

Unit limit, with a stub checker in a temporary kit copy (never committed) that
starts a grandchild and sleeps, and the limit lowered through
`OSGK_CHECK_ALL_UNIT_LIMIT` (`evidence/limits-grandchild.log`):

```
stub      ok  1. stub start; grandchild 2365421
stub      FAIL timed out after 5 s

--- summary
FAIL stub         5.0 s  exit 1
       FAIL timed out after 5 s
       FAIL group 1 of stub printed no result line (mistyped or removed?)
slowest units: stub:1 5.0 s
total 5.0 s on 4 cores at load 0.57, 1 checker(s) failed
```

After the run grandchild 2365421 was gone (`kill -0`) and
`flock -n /tmp/host-test.lock true` succeeded.

Run limit, the same stub with `OSGK_CHECK_ALL_RUN_LIMIT=2` and the unit limit
left at 600 s:

```
stub      ok  1. stub start; grandchild 2365517
stub      FAIL killed by SIGKILL
FAIL the run timed out after 2 s; the lock was released
total 2.0 s on 4 cores at load 0.55, 1 checker(s) failed
```

Grandchild 2365517 was gone afterwards and the lock was free.

## Task 2.3 — detach and status

Re-recorded on a two-unit run (Change Review round 1 finding 1: the earlier
record showed a one-unit `trace` summary). While the detached `complete:10,12`
run was going, `--status` reported progress, a second `--detach` reported it
and started nothing, and the run then ended with its summary
(`evidence/detach-status-progress.log`):

```
check-all: started in the background (pid 2374856)
  log:    /home/ubuntu/.cache/osgk-check-all/445d0155a8dc/run.log
  follow: …/openspec-kit2/bin/check-all.mjs --status
running 1/2 units, 0 failed, 56 s
check-all: a run is already going (pid 2374856); started nothing
running 1/2 units, 0 failed, 56 s

--- summary
ok   complete   134.5 s
slowest units: complete:12 79.9 s, complete:10 54.7 s
total 79.9 s on 4 cores at load 1.65, no failures
```

Both `--status` calls and the second `--detach` exited 0. `0/2` is the line
before the first unit finished, `1/2` the progress line the finding asked
for, and the summary is the one that run printed.

## Task 2.4 — the lock, both limits

Recorded under task 2.2: the waiting line and the 40 s wait
(`evidence/lock-waiter.log`), the unit limit's `timed out after 5 s` with the
unit's grandchild gone, the run limit's `timed out after 2 s` with its
grandchild gone, and the lock free after each
(`evidence/limits-grandchild.log`). A detached run waiting for the lock shows
`waiting for lock 0/1 units, 0 failed, 0 s` in `--status`
(`evidence/status-waiting.log`); it waited 20 s and then passed in 22.0 s in
all.

Limitations: the limits were checked at 5 s and 2 s, not at 600 s and 15
minutes; the code paths are the same ones the real limits use.

Finding 2's proof that the wait is not counted is
`evidence/run-limit-vs-wait.log`: a 7 s wait followed by a 2.2 s `framework`
unit under a 4 s run limit passed, and with the limit at 2 s the unit was
stopped after the wait instead.

## Task 3.1 — the full run

First measurement, at the delivery and before the round 1 corrections:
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

Re-measured once after the corrections, as Change Review round 1 finding 4
asks: load 2.39 at the start, 4 cores, 107 units, no failures, 325.1 s wall
(`evidence/full-run-after-fixes.log`):

```
ok   actions    250.3 s
ok   complete   385.7 s
ok   execute     59.2 s
ok   framework    2.7 s
ok   interface  132.0 s
ok   records    115.0 s
ok   server       0.6 s
ok   session    176.5 s
ok   trace        0.6 s
slowest units: interface 132.0 s, complete:12 93.3 s, complete:17 90.7 s, session:12 63.6 s, execute 59.2 s
total 325.1 s on 4 cores at load 2.39, no failures
```

Against the baseline: 519 s before the change, 405 s at the delivery, 325 s
after the corrections, and it is startable and followable from an agent
session.

**Over the 240 s target.** The design's reconsideration note applies, and it
sends the remaining cost to the roadmap decision named in the proposal
(per-group budgets or cheaper single groups); it is not widened here, and the
owner decides at acceptance whether the partial time outcome is enough. Two
observed causes are recorded for that decision:

- Single groups are still long: the whole `interface` unit (132 s),
  check-complete 12 (93 s) and 17 (91 s) and `session:12` (64 s) set the
  floor.
- Even at load 2.39 at the start, the host carried other agent sessions during
  the run, so some unit times are inflated against the 2026-11-27 planning
  figures.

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

Re-run against the corrected code, one run at a time:

| Check | Command | Result |
| --- | --- | --- |
| whole units still run, and the runner end to end | `node openspec-kit2/bin/check-all.mjs trace framework` | `ok framework 2.2 s`, `ok trace 0.5 s`, `total 2.2 s on 4 cores at load 1.56, no failures` |
| per-group units of other grouped checkers, `--jobs` taken | `node openspec-kit2/bin/check-all.mjs actions:12 session:22 --jobs 1` | `ok actions 0.2 s`, `ok session 2.0 s`, no failures |
| a group list on a whole-only checker is refused | `check-all interface:2` | exit 2, `interface runs whole: its group 9 checks the output of every other group` |
| a group list on a checker without groups is refused | `check-all framework:1` | exit 2, `framework has no group subset; run it whole` |
| an unknown checker and a bad `--jobs` are refused | `check-all nope`, `check-all --jobs 0` | exit 2 each, naming the checkers or the flag |
| the unit limit ends the unit and its grandchild | `OSGK_CHECK_ALL_UNIT_LIMIT=5 node bin/check-all.mjs stub` (temporary kit copy) | `FAIL timed out after 5 s`; grandchild gone; lock free |
| the run limit ends the unit and its grandchild | `OSGK_CHECK_ALL_RUN_LIMIT=2 node bin/check-all.mjs stub` | `FAIL killed by SIGKILL`, `FAIL the run timed out after 2 s`; grandchild gone; lock free |
| the lock wait is outside the run limit | 7 s held lock, then `OSGK_CHECK_ALL_RUN_LIMIT=4 node bin/check-all.mjs framework` | `waited 7 s for the host test lock`, then `ok framework 2.2 s`, `total 9.6 s`, no failures |
| the full set passes after the corrections | `node bin/check-all.mjs --detach` on a quiet host | 107 units, no failures, `total 325.1 s on 4 cores at load 2.39` |
| the change validates | `openspec validate bound-checker-run-time --strict` | `Change 'bound-checker-run-time' is valid` |

The full declared pre-integration check was not run here: Change Complete runs
it.

## Change Complete

- **Accepted checkpoint A:** 3b909a889 (owner: "Accept and complete", 2026-11-27).
- **Target T:** origin/main 8cbafd554aca7d55f45bde80d951af00d38aa264. T is an ancestor of A.
- **Roadmap status:** none written. The change is standalone, so this step is a no-op.
- **Large tests:** none. The change added no test files.
- **Links:** the change files contain no repository-relative links.
- **Practice archive** (`openspec-archive-rehearsal.mjs --run-integration-check`):
  - Status: passed.
  - Pre-integration check: pass on checked tree 9e57faab1f32e0bbd085bc13b598af7d2fa23f26.
  - Saved rehearsal JSON: `~/.cache/osgk-complete/bound-checker-run-time-rehearsal.json`.
- **Real archive:** `openspec-native.mjs archive --yes` archived the change to `openspec/changes/archive/2026-11-27-bound-checker-run-time`. No specs were updated (`skip_specs`).
- **Comparison with the practice archive:** `--compare-synced` passed. `openspec validate --specs --strict` passed 29 of 29.
- **Paseo workspace:** wks_a965362e6243e036 and its worktree are kept.
