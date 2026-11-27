# Evidence: speed up the slowest checkers

Recorded by Change Execute against the stable reviewed plan (Plan Review round
2, commit c932ebb73). Acceptance stays with Change Review and the owner.

Base: `08f59f082` (`main` merged commit `453f01575`, archive of
bound-checker-run-time). The change branch does not contain
`change/non-github-local-integration` (K2); K2 is already merged into `main`,
and Change Complete merges `main` before completion (design D3).

> **Numbering note (2026-11-27, Plan Review round 3).** The plan was rewritten
> after Execute escalation 1. Sections 1 and 2 below use the earlier numbers:
> "design D2" is now the check-execute decision kept in the design's
> preamble; "D3" (the K2 ask) and "D5" (load below 1) are withdrawn; "task
> 4.1" and "task 4.2" are now tasks 3.9 and 3.5. Sections 2.2 onwards
> record the escalation and are kept as written.

## 1. check-execute in the parallel set (design D2)

### 1.1 `--no-time-limit` in `check-execute.mjs`

`check-execute.mjs` accepts `--no-time-limit`. With it the 60 s check at the
end is skipped and the summary line still prints the seconds. The respawn at
the top passes the flag on with the rest of `argv`, and the group parser
ignores non-numeric arguments, so no other parsing changes. The usage and
purpose comments at the top now say what the flag does and who passes it
(task 4.1 revises them once more with the README rows).

Proof: task 1.3.

### 1.2 check-execute in the parallel set of `check-all.mjs`

`check-all.mjs` no longer keeps check-execute aside. `withOthers` is true when
the selected units include any checker other than execute; then the execute
unit gets `--no-time-limit` and runs in the parallel set with the rest, the
600 s unit limit still applies, and the summary ends with
`note: execute took <s> s in the parallel set (its 60 s limit is checked by
"check-all execute" or a direct run)`. The note is pushed into the summary
only and never affects `unitOk` or the exit code. A run naming only `execute`
keeps the limit. Comments at the top, at `NO_SPLIT`, at the parallel-set
section and the `execute` refusal text are updated.

Proof: task 1.3 (flag and note present in a mixed run, absent in an execute-only
run) and task 4.2 (both full runs).

### 1.3 Both paths checked

A scratch copy of `check-execute.mjs` with its limit lowered to 0 ms (never
committed; deleted afterwards) shows both paths, in
`evidence/1.3-scratch-limit.log`:

- a direct run prints `FAIL the run took more than 60 seconds` and exits 1;
- the same copy with `--no-time-limit` passes and exits 0.

`check-all` passes the flag only in a mixed run, shown from the child's own
argv while it ran:

- `node bin/check-all.mjs execute trace` → the child's argv ends
  `check-execute.mjs --no-time-limit`; the summary prints the note
  (`execute 52.0 s`, total 52.0 s, no failures):
  `evidence/1.3-check-all-mixed.log`.
- `node bin/check-all.mjs execute` → the child's argv has no flag, the summary
  has no note, `execute 51.8 s`, no failures:
  `evidence/1.3-check-all-execute-alone.log`.

Limit: both runs were on a loaded host (load 0.33 and 1.11), so their seconds
are not timing evidence; they show only which path ran.

## 2. Profile (design D1, D5)

### 2.1 Every group alone, best of two

Method: each unit was run alone as its own process — `check-complete.mjs
--only=<n>`, `check-records.mjs --section=<n>`, `check-actions.mjs`/
`check-session.mjs`/`check-interface.mjs`/`check-execute.mjs <n>`,
`check-interface.mjs` and `check-framework.mjs`/`check-server.mjs`/
`trace.mjs check` whole — twice, one at a time, and only when the 1-minute
load was below 1 (`/proc/loadavg` checked first, otherwise a 10 s poll). The
best of the two runs is recorded. The driver lives outside the repository
(the plan adds no script) and its raw output is
`evidence/profile-before.jsonl`, one JSON line per run with the unit, the
seconds, the load at the start and the seconds spent waiting.

One unit needed a second attempt: `interface:7` waited out the 15-minute load
limit at load 7.07 while other sessions held the host, so it was timed by hand
once more — 19.4 s at load 0.67 — and that run is its recorded second pass.

| Checker | Units | Total unit time | Largest units |
| --- | --- | --- | --- |
| complete | 21 | 272.4 s | 12 69.8, 17 48.0, 10 43.6, 15 32.8, 5 12.0 |
| actions | 30 | 231.5 s | 26 35.5, 7 34.6, 16 16.9, 23 16.8, 28 16.1 |
| records | 18 | 81.2 s | 8 34.1, 10 16.4, 13 10.5, 12 3.6, 15 3.6 |
| session | 33 | 140.7 s | 12 50.0, 21 29.4, 23 12.8, 8 9.9, 18 7.3 |
| interface | 14 | 77.8 s | whole 77.8, 7 19.4, 12 14.5, 2 9.3, 4 7.6 |
| execute | 17 | 56.0 s | 13 17.7, 6 7.0, 15 6.4, 5 4.5, 16 4.4 |
| framework | 1 | 2.1 s | whole 2.1 |
| server | 1 | 0.4 s | whole 0.4 |
| trace | 1 | 0.5 s | whole 0.5 |
| **Total** | **136** | **862.6 s** | |

check-interface's 13 groups alone sum to 73.9 s, but a full run takes it whole: the whole-unit time, 77.8 s, is counted above; the two must not be added.

**complete** (best of two, all units): 12 69.8, 17 48.0, 10 43.6, 15 32.8, 5 12.0, 6 11.8, 16 10.5, 9 7.1, 20 7.0, 18 6.4, 19 5.0, 7 4.8, 13 4.1, 11 3.1, 14 2.7, 8 1.0, 1 0.9, 4 0.9, 2 0.4, 3 0.2, 21 0.2.

**actions** (best of two, all units): 26 35.5, 7 34.6, 16 16.9, 23 16.8, 28 16.1, 27 13.7, 25 12.1, 14 10.2, 4 8.8, 17 8.6, 5 8.0, 3 7.6, 9 6.1, 29 5.5, 10 4.9, 22 4.8, 21 3.8, 20 2.8, 8 2.4, 30 2.3, 11 2.0, 6 1.9, 19 1.7, 13 1.2, 1 1.1, 18 0.7, 2 0.6, 15 0.4, 24 0.3, 12 0.1.

**records** (best of two, all units): 8 34.1, 10 16.4, 13 10.5, 12 3.6, 15 3.6, 14 3.5, 41 2.9, 7 1.8, 42 1.7, 5 1.4, 6 0.9, 11 0.3, 40 0.2, 9 0.1, 2 0.1, 1 0.1, 4 0.1, 3 0.1.

**session** (best of two, all units): 12 50.0, 21 29.4, 23 12.8, 8 9.9, 18 7.3, 10 4.4, 19 2.9, 20 2.7, 3 2.6, 25 2.0, 27 2.0, 22 1.9, 5 1.7, 1 1.7, 17 1.6, 24 1.1, 6 1.0, 26 0.9, 7 0.9, 28 0.7, 11 0.7, 15 0.6, 13 0.6, 31 0.4, 29 0.3, 4 0.2, 32 0.1, 16 0.1, 30 0.1, 9 0.1, 33 0.1, 2 0.1, 14 0.1.

**interface** (best of two, all units): whole 77.8, 7 19.4, 12 14.5, 2 9.3, 4 7.6, 3 5.0, 13 4.8, 1 4.3, 10 3.4, 8 2.6, 6 2.2, 5 0.4, 11 0.1, 9 0.1.

**execute** (best of two, all units): 13 17.7, 6 7.0, 15 6.4, 5 4.5, 16 4.4, 12 3.5, 17 2.2, 9 2.2, 8 2.1, 3 1.4, 14 1.3, 4 0.8, 7 0.7, 2 0.7, 11 0.5, 1 0.4, 10 0.3.

Loads at the start of the timed runs: 0.65 to 0.99; median 0.92. 1 unit run hit the 15-minute load wait and was redone by hand.

Reading: 862.6 s of unit time from 136 units (107 units in a full run, because
check-interface and check-execute run whole). The predecessor's run
(`archive/2026-11-27-bound-checker-run-time/evidence.md`) recorded 1,122.6 s
of unit time from a contended full run; these are alone, best-of-two times, and
are not directly comparable — the plan re-measured them for that reason
(proposal, "Predecessor evidence").

### 2.2 The rework set, the projection and the K2 comparison

**The projection is already met, so the plan's premise no longer holds.**
Design D1 asks for a projected total unit time of about 900 s or less, and the
plan assumed about 165 s had to be removed from roughly 1,063 s. Measured
alone and recorded above, the total is **862.6 s with no group reworked**. The
groups the plan starts with are also far below the predecessor's contended
figures:

| Group | Predecessor (contended run) | Measured alone, best of two |
| --- | --- | --- |
| complete 12 | 93 s | 69.8 s |
| complete 17 | 90 s | 48.0 s |
| complete 10 | 55 s | 43.6 s |
| complete 15 | 53 s | 32.8 s |

D1's selection rule ("until the projected total unit time is about 900 s or
less") is therefore satisfied by an empty rework set on today's measurements,
while D1's "start with check-complete 12, 17, 10 and 15" presupposes a total
above the target. Whether those four are reworked anyway is a
protected-meaning question for the plan, not an execution decision.

**The K2 comparison (design D3) cannot settle it.** The plan's command,
`git diff main...change/non-github-local-integration -- <file>`, now returns
empty for every file, and that emptiness says nothing: K2
(non-github-local-integration) is finished and merged into `main` at
`7e4ecedcb`, so the merge base of `main` and the K2 branch is K2's own tip.
Comparing this branch's base with `main` instead, group body by group body:

| File | Groups changed by K2 | Groups added by K2 |
| --- | --- | --- |
| `check-complete.mjs` | 9, 10, 12, 19, 21 | 22–26 |
| `check-actions.mjs` | 22, 30 | 31 |
| `check-session.mjs` | 11, 13, 18, 23, 24, 25, 27, 33 | 34, 35 |
| `check-interface.mjs` | 1, 2, 5, 7, 10 | none |
| `check-records.mjs` | none | none |
| `check-execute.mjs` | none | none |

Check-complete **12** and **10** — half the plan's starting set — are among the
groups K2 changed: group 12 gained its archived-route profile switching, group
10 the K2 D9 "start the completion worker" assertion. D3 requires the owner's
answer before they are reworked, and this change's base does not contain K2's
changes, so reworking them here would also collide with `main` at completion.

### Blocked: the full-run evidence needs a quiet host

Task 4.2 starts its runs only below load 1 (design D5). Since 15:08 this host
has had no window below load 1; other sessions held it between 2 and 10 for
forty minutes. No quiet-host run could be taken.

One full run was started at load 0.86
(`node openspec-kit2/bin/check-all.mjs --detach`):

```
ok   actions    269.6 s
ok   complete   430.4 s
ok   execute     71.2 s
ok   framework    5.5 s
ok   interface  120.2 s
ok   records    131.6 s
ok   server       1.9 s
ok   session    226.4 s
ok   trace        2.3 s
slowest units: interface 120.2 s, complete:12 109.7 s, complete:17 89.5 s, execute 71.2 s, session:12 68.0 s
total 315.0 s on 4 cores at load 0.86, no failures
note: execute took 71.2 s in the parallel set (its 60 s limit is checked by "check-all execute" or a direct run)
```

Its units add up to 1,259.1 s against the 862.6 s measured alone, because the
host rose to about 6.6 while it ran. It therefore proves what task 1.2 needed —
every group of every checker runs, check-execute takes its parallel place, the
note prints and the run passes — but it is not a quiet-host figure and not the
task 4.2 evidence.

### Escalation to Plan Review

- **Blocker 1 (design D3):** check-complete 12 and 10 are groups K2 changed.
  D3 needs the owner's answer before they are reworked, and the plan's
  comparison command cannot supply it now that K2 is merged.
- **Blocker 2 (design D1):** the measured total already meets the plan's
  target, so "start with 12, 17, 10 and 15" and "no group needs reworking"
  describe different protected outcomes.
- **Blocker 3 (task 4.2, design D5):** the shared host offers no quiet window,
  so the decisive full-run figures cannot be taken yet.
- **Options:** (a) take task 4.2's two quiet-host runs first and drop the
  rework set if the full run is 240 s or less; (b) keep the rework set,
  answering D3 for groups 12 and 10 and accepting that this base lacks K2 — in
  which case merging `main` into the change branch first avoids the collision
  and re-baselines the unit total; (c) rework only groups K2 did not change
  (check-complete 17 and 15, then the next largest unaffected groups), which
  cannot reach the plan's target on its own.
- **Recommendation:** (a). The change's Outcome is a full run of 240 s or less,
  and the quiet-host run decides it; more reworking does not. Reworking groups
  12 and 10 on a base without K2 would also conflict at completion for no
  proven gain.

No group was reworked, so tasks 3.1–3.4 are untouched and `evidence/` holds no
inventory.
