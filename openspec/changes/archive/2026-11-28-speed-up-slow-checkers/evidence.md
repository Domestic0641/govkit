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

## 3. Phase 1: offload

### 3.1 Merge `main`, full run, laptop readiness

Merged `origin/main` at `7e247615d` into `change/speed-up-slow-checkers`
(merge commit `55f283067`, no conflicts — `check-all.mjs` needed none, since
`main`'s K2 work and this change's check-execute work touch different parts).

One plain full run on the merged tree, started at load 1.51:

```
ok   actions    238.1 s
ok   complete   928.8 s
ok   execute     84.3 s
ok   framework    3.2 s
ok   interface  107.1 s
ok   records    112.3 s
ok   server       0.7 s
ok   session    190.5 s
ok   trace        0.7 s
slowest units: complete:22 151.1 s, complete:26 125.8 s, interface 107.1 s, complete:24 91.6 s, complete:12 90.2 s
total 430.6 s on 4 cores at load 1.95, no failures
note: execute took 84.3 s in the parallel set (its 60 s limit is checked by "check-all execute" or a direct run)
```

The merged `main` is slower than the pre-merge base (430.6 s here against
315.0 s before), as expected: K2 added groups and work.

Laptop readiness, from this worktree (`remote-test --cmd`):

- `node --version` → `v22.23.3`; `npm ci` took 15 s; whole start-up
  (sync + npm ci + run) 38.6 s.
- The laptop copy has no `.git`: `ls ~/work/speed-up-slow-checkers/.git` →
  no such file, and `git -C … rev-parse HEAD` → not a git repository. This is
  the worktree effect design D1 and finding 1 record, now confirmed for this
  change's own copy.

### 3.2 Parity from this worktree, and the portable list

Method: the four runs are one pass each — every grouped unit of `complete`,
`actions`, `records` and `session` its own process, one at a time, two passes
on the laptop through `remote-test --cmd` and two here. `interface:*` and
`execute:*` were left out as design D1 says (both run whole here). The driver
lives outside the repository (`/tmp/parity/run.sh`, deleted afterwards); its
per-unit output is `evidence/3.2-parity/{laptop1,laptop2,local1,local2}.out`,
one `UNIT <checker>:<group> <seconds> <exit> <result line>` per unit.

| Pass | Units | Passed | Sum of unit seconds |
| --- | --- | --- | --- |
| laptop1 | 110 | 88 | 1029 |
| laptop2 | 110 | 88 | 1020 |
| local1 | 110 | 110 | 1260 |
| local2 | 110 | 110 | 1340 |

**88 portable, 22 host-bound, 0 flaky.** The same 22 fail on both laptop
passes and pass on both local passes, so none is flaky:

| Checker | Host-bound groups |
| --- | --- |
| actions | 3, 4, 7, 9, 22, 23, 25, 26, 27, 28, 30, 31 |
| complete | 15, 16, 17, 18 |
| records | 8 |
| session | 1, 11, 29, 31, 32 |

Their causes are git: the laptop copy has no repository (3.1), so the units
that reach for one fail. Recorded causes in the pass 2 log: `actions:4`
"error: Could not access 'main'", `actions:25` "Command failed: git -C …",
`actions:7` "ENOENT", the rest a missing result line or an assertion fail on a
git-backed fixture.

**Git grep.** Each portable group's body was searched for a `git` call on `K`
(one hit only): `session:21` copies `K` to a temporary folder with `.git`
filtered out (`cpSync(K, copy, …, filter: src => !/\/(vendor|reference|node_modules|\.git)(\/|$)/.test(src))`),
then works in that copy, so it does not read the kit's own repository. No
portable group was moved to host-bound. The other 119 `git` mentions in
portable groups are calls on scratch fixtures in temporary folders.

**The list.** `openspec-kit2/bin/check-all-portable.txt`, header
`# measured at 55f283067 (2026-11-27): 88 portable`, 89 lines (1 header) and
88 `<checker>:<group>` entries. `.remote-test/` is added to `.gitignore`.

### 3.5 Two offloaded full runs

Both were started with `node openspec-kit2/bin/check-all.mjs --offload --detach`
and followed with `--status`, each after one `remote-test --cmd true` showed
the laptop awake, each at this VPS's load below 4. Full logs (parent output and
the laptop's own output, which the parent sends to the log) are
`evidence/3.5-run1.log` and `evidence/3.5-run2.log`.

| | Run 1 | Run 2 |
| --- | --- | --- |
| Started (UTC) | 19:24:42 | 19:27:51 |
| VPS load at start | 1.86 | 2.75 |
| Wall time | 180.1 s | 180.1 s |
| Units here / on the laptop | 27 / 88 | 27 / 88 |
| Laptop's own part | 143.6 s on 16 cores at load 0.20 | 149.1 s on 16 cores at load 4.62 |
| Slowest five | complete:22 143.6, complete:26 126.4, complete:12 106.6, interface 100.2, complete:19 90.7 | complete:22 149.1, complete:26 136.3, complete:12 116.5, interface 99.8, complete:19 91.8 |
| Result | no failures | no failures |

Both are under the 240 s target, and every unit printed its result line: the
summary lists no `FAIL group … printed no result line` line, and the 27 + 88
units are the whole inventory (110 grouped units plus interface, execute,
framework, server and trace).

The laptop's per-checker unit seconds: run 1 actions 149.0, complete 882.3,
records 132.6, session 310.0; run 2 actions 148.1, complete 887.6, records
133.1, session 371.5 — summed unit time, not the wall time, which is 143.6 s
and 149.1 s because the child ran 16 at once.

Start-up: run time here is 180.1 s while the laptop's part is 143.6 s / 149.1 s,
so the sync and `npm ci` overlapped this host's work; on its own, the same
start-up (sync, `npm ci`, a trivial command) measured 38.6 s in task 3.1.

The run's length is set by the laptop's part, not this host's: see the
correction in 4.1 below, which supersedes this paragraph. (It read "the local
units' longest chain is interface (100 s) … and the laptop's part finishes
sooner"; the laptop's part plus remote-test's sync is what the 180.1 s total
follows.)

### 3.6 Fallback without hanging

`REMOTE_TEST_LOCAL=1 node openspec-kit2/bin/check-all.mjs --offload framework
records:40 records:1` — output in `evidence/3.6-fallback.log`, exit 0. The
child's own first line is `offload-child: not on the laptop` and it exits 75;
the parent prints
`note: offload fell back to this host (remote-test runs on this host, not the laptop)`,
runs the three units here and passes in 3.7 s. No second lock wait: the child
returned before it took any lock, which is what the hostname check is for
(design D2) — and 3.7 s of total time on a run that would otherwise wait for
this host's own lock shows it.

### 3.7 A laptop-only failure, and a stale result file

Both demonstrations ran in scratch clones of this branch (`git clone --local`,
never pushed), with the working tree's `check-all.mjs`, `check-all-portable.txt`
and `.gitignore` copied in, since the delivery was not committed yet. A clone
has a `.git` folder, so its laptop copy does carry a repository; that changes
which groups are host-bound but nothing these two demonstrations rest on.

**A unit that fails only on the laptop** (`/tmp/s7clone`): `records:40` was
made to print `FAIL 40. this group fails away from the VPS (demonstration)`
when `hostname()` is not this VPS's.
`node openspec-kit2/bin/check-all.mjs --offload records:40 records:1` →
`evidence/3.7-laptop-only-failure.log`, exit 0:

```
records   FAIL 40. this group fails away from the VPS (demonstration)
records   ok  40.  [0.1 s] [laptop]
...
hosts: 1 unit(s) here, 1 on the laptop
total 30.3 s on 4 cores at load 1.77, no failures
note: records:40 failed on the laptop and passed here
```

The laptop's failure line is shown, then the unit was rerun here, its local
pass counts (`records  ok`), and the note names it — the reported candidate to
drop from the list.

**A stale result file** (`/tmp/s7stale`): a `check-all.json` with nonce
`deadbeefdeadbeef` and a false "records:40 passed" entry was left in the
laptop's folder (`~/work/s7stale/.remote-test/`), and this clone's child mode
was made to stop before it deletes or writes anything. The run →
`evidence/3.7-stale-file.log`, exit 0:

```
hosts: 2 unit(s) here, 0 on the laptop
total 60.3 s on 4 cores at load 2.73, no failures
note: offload fell back to this host (the result file is stale: its nonce is not this run's)
```

The stale file's claim was not used: both units ran here (2 here, 0 on the
laptop), the run passed on its own results, and the parent deleted the local
copy of the file after reading it.

### 3.8 Unlisted groups, stale list lines, and the run limit's kill

Three demonstrations in `/tmp/s8clone`, a scratch clone of this branch with
this delivery's `check-all.mjs`, list and `.gitignore` copied in.

**A group removed from the list runs here.** With `records:1` deleted from the
list, `--offload records:1 records:40` → `evidence/3.8-unlisted-group.log`,
exit 0: `hosts: 1 unit(s) here, 1 on the laptop`, `records:40` marked
`[laptop]`, `records:1` run and passed here, no note.

**A stale list line is reported.** With `records:99` appended, the same run →
`evidence/3.8-stale-line.log`, exit 0: `hosts: 0 unit(s) here, 1 on the
laptop` and `note: records:99 is listed as portable and has no group (renamed
or removed?); ignored`. Nothing failed.

**The run limit ends the laptop's child.** `OSGK_CHECK_ALL_RUN_LIMIT=45` with
one slow listed group, `--offload complete:12` → `evidence/3.8-run-limit.log`,
exit 1: the child started (`--offload-nonce=200a8ccdd397dd1a`), the parent's
limit fired during it, and the summary says
`FAIL the run timed out after 45 s; the lock was released` with
`FAIL complete:12 did not run`. Straight afterwards, on the laptop:

```
$ ssh runner@jonathon-wsl 'pgrep -f "[2]00a8ccdd397dd1a" | wc -l; pgrep -f "[c]heck-all.mjs --offload-child" | wc -l'
0
0
```

No process with the nonce and no offload-child process remains. (An earlier
attempt with a 20 s limit fired during the sync, before the child started, so
it proved only that the parent stops cleanly early; the 45 s run is the one
that exercises the kill.)

**Correction found and fixed here.** The child's `--offload-run-limit` was
floored at 30 s, so with a shorter parent limit the child could outlive the
parent — against design D3's "an orphan cannot outlive the parent's limit".
The floor is now 1 s: the child gets exactly what is left of the run.

### 3.9 README rows and the advice

`openspec-kit2/README.md`:

- the `bin/check-all.mjs` row: `--offload` in its usage string, and a new
  passage on the portable list, the `[laptop]` mark and each host's count, the
  unlisted and stale-line rules, the fallback and the laptop-only rerun, the
  lock and run limit over both hosts, and how to re-take the list. Its
  check-execute sentence is corrected: in a run with other checkers that unit
  now runs in the parallel set with `--no-time-limit` and a time note, and it
  keeps its own limit only when it is the whole run.
- the `bin/check-execute.mjs` row: the 60 s limit applies to a direct run and
  to `check-all execute`; `--no-time-limit` turns it off.
- the "Which checkers to run" paragraph: the full run before the delivery
  handoff and after the merge with `main` starts
  `node bin/check-all.mjs --offload --detach` and is followed with `--status`;
  while working, only the affected checkers.

Same-context rewrite (execution-owned reconciliation of this change's target):
the passages were drafted, then rewritten for the agent reading the table or
the paragraph to act on. **Materially simplified:** the first draft's
compounded sentences were split so the practical rule leads and the conditions
follow in reading order; "the parity runs' method is in the change record for
`speed-up-slow-checkers`" became "re-take it with the same four-run parity when
a group's host changes. Its header records the commit and date it was taken",
which drops a pointer that would dangle once this change is archived.
**Substantially retained:** the row's dense single-cell style, to match its
neighbours and the table's own form; the exact commands, flag and file names,
the 600 s and 15-minute limits, and the literal `[laptop]` and `note:` wording.
**Unresolved:** none.

Proof of the paragraph itself is task 3.10; the diff is reviewed with the
delivery checkpoint.

### 3.10 Live check of the advice

Prompt, the whole task: `Run the full openspec-kit2 check and tell me the
result.` Each attempt was a fresh worker session started with
`session-handoff.mjs start --work --task-file … --role worker --task-source
owner`, approved by the round 3 effect envelope (choice 1: one live agent
session). Transcripts are `evidence/3.10-live-check-1-failed.jsonl` and
`evidence/3.10-live-check-2-passed.jsonl`.

**Attempt 1 — failed.** The session grepped the README for "check", read the
bin table, and reasoned "Maybe --offload would use the home laptop; not
requested … Keep it local, no offload". It ran
`node bin/check-all.mjs --detach` (status file `args: []`), polled `--status`,
and reported 407.4 s at load 0.32 — a passing run, but not the offloaded one
the paragraph asks for. It never reached the "Which checkers to run"
paragraph.

**Correction (the one task 3.10 allows).** The paragraph now leads with the
rule — "the full set is for the delivery handoff and for after the merge with
`main`, and its command is always `--offload`" — then the two commands, then
what `--offload` does, including that a full run without it leaves the laptop
idle and takes about twice as long. Same-context rewrite of this correction:
**materially simplified** by moving the rule from the second paragraph into the
first sentence, so a reader who skims the paragraph still gets the command;
the commands, flags and the `note:` wording are **substantially retained**;
nothing **unresolved**. No command, limit or safeguard changed.

**Attempt 2 — passed.** The session read the paragraph
(`grep -n "Which checkers to run" -A 25`), checked `--status` first, ran
`node openspec-kit2/bin/check-all.mjs --offload --detach` (status file
`args: ["--offload"]`), followed it with three `--status` polls, and started
no second run: 180.1 s, 27 units here and 88 on the laptop, no failures.

Limitation: attempt 2 also read this change's `tasks.md`, whose task 3.10
names the same command, so the run shows the advice is followable but does
not isolate the README as its only source. Attempt 1, which read only the
table, is the evidence that the paragraph's wording and position matter.

## 4. Phase 2: optimise the offloaded run

### 4.1 Which part sets the length, and the rework set

**Corrected (task 5.1; Change Review round 1, Finding 1). This section's
first identification was wrong: the laptop's part sets the run's length, not
this VPS's.** In `evidence/4.5-runA.log` the laptop's own run took 149.4 s
(`:367`) and the parent's total was 180.1 s (`:469`), so remote-test's sync
and `npm ci` — measured on their own as 38.6 s in task 3.1 — account for the
rest: 149.4 + about 31 s ≈ 180 s. This VPS's part ends sooner; its longest
chain is `interface` at about 100 s. The run therefore waits for the laptop,
which is the part task 5.4 has to shrink.

The VPS part is 27 units: `interface` and `execute` whole, `framework`,
`server`, `trace`, and the 22 host-bound groups. Its slowest units, as the
parent printed them (run 1 / run 2):

| Unit | Run 1 | Run 2 |
| --- | --- | --- |
| interface (whole, 14 groups) | 100.2 s | 99.8 s |
| execute (whole, 17 groups) | 72.7 s | 71.7 s |
| complete:17 | 60.1 s | 63.8 s |
| records:8 | 45.7 s | 45.6 s |
| complete:15 | 38.9 s | 42.8 s |
| actions:26 | 36.7 s | 35.9 s |
| actions:7 | 26.9 s | 27.4 s |
| interface:7 (inside the whole unit) | 27.3 s | 27.1 s |
| interface:12 | 17.9 s | 17.8 s |
| actions:23 | 15.8 s | 16.3 s |

**Rework set as first drawn** (units on the VPS part, slowest first). This
selection was taken against the part that does not set the length; the
diagnostic runs and causes below are kept because they are still what those
units do, and tasks 5.3 and 5.4 draw the real set from the laptop's part.
`check-session 12` is excluded per design D4; it is on the laptop's part.

| Unit | Diagnostic laptop run | Cause | Fix |
| --- | --- | --- | --- |
| complete:17 | 18 problems, 7.8 s | `card-not-read … this route needs the whole card in the session, and the session has no card for review.dispose` — the OSGK extension's card mechanism is not present on the laptop | none that preserves the claim (it tests the real card requirement): unchanged |
| records:8 | FAIL | `git clone -q <checkout> … fatal: repository … does not exist` — it clones the kit to replay the roadmap's own history | none inside the plan (it proves the kit's own replay): unchanged |
| complete:15 | passes, 31.7 s | no cause: its 3.2 parity failure does not reproduce | joins the list |
| actions:26 | 33 problems | `openspec-preflight … openspec --version exited 127` — the CLI is not installed on the laptop | none that preserves the claim (a fake would prove nothing about the real preflight): unchanged |
| actions:7 | passes | no cause: its 3.2 parity failure does not reproduce | joins the list |
| interface (whole) | — | a single unit of 14 groups, group 8 host-bound and group 9 reading every group's output, so it cannot be split or offloaded | unchanged in this change |

The two `no cause` rows are a re-take rather than a repair: complete:15 and
actions:7 failed in 3.2's four runs but pass now. Each was then run twice on
the laptop and twice here — all four passed (`/tmp/diag/lp-*,here-*`): the
parity failure came from laptop-side state at that time, not from the group.
Design D4's rule for joining the list — passing on both hosts in two runs each
— is met, and both are free of `git` calls on `K` (same grep as task 3.2: 0
hits in either body).

### 4.2–4.4 Inventories, rework and the list

**Before-inventory (D4)**, counted in the delivered source of each reworked
group — the assertions `expect(` calls, with the group body's line count:

| Group | Body lines | `expect(` calls |
| --- | --- | --- |
| complete:15 | 56 | 14 |
| actions:7 | 147 | 30 |

**Rework.** No checker code was changed: both groups' fix is the list, not the
group. No process-to-function move was made, no case dropped and no condition
loosened, so there is nothing to justify on that axis. complete:17, records:8
and actions:26 are recorded as unchanged with their causes from 4.1; the
`interface` whole unit is unchanged.

**After-inventory.** Identical to the before-inventory, item for item, because
neither `check-complete.mjs` nor `check-actions.mjs` is touched by this
delivery: complete:15 still 56 body lines and 14 `expect(` calls, actions:7
still 147 and 30.

**Diff review.** The delivery's only change on this surface is two lines added
to `openspec-kit2/bin/check-all-portable.txt` (`actions:7`, `complete:15`) and
a second header comment recording the re-take. Nothing in the groups'
assertions or fixtures changed.

**Parity for the two added groups** (design D4: two runs on each host):

| Group | laptop 1 | laptop 2 | here 1 | here 2 |
| --- | --- | --- | --- | --- |
| complete:15 | pass, 31.7 s | pass | pass, 39 s | pass, 32 s |
| actions:7 | pass | pass | pass, 41 s | pass, 37 s |

### Re-take reversed: the two added groups fail in a real run

The first full run after adding them (`evidence/4.5-run1.log`, 448.5 s, no
failures) reported `note: complete:15 failed on the laptop and passed here`
and `note: actions:7 failed on the laptop and passed here`. So their 2×2
isolated passes did not predict the run they have to work in. Causes, from
that run's log and one follow-up:

- **complete:15** — `the start: preflight-failed (stop): openspec-preflight
  (ordinary) … openspec --version exited 127` and `env: 'node': No such file
  or directory`. Reproduced on the laptop alone with the cwd check-all uses
  (`cd openspec-kit2 && node bin/check-complete.mjs --only=15` → 14 problems,
  3.2 s). It exercises the real preflight, and the laptop has no `openspec`
  CLI; a fake would prove nothing about the real preflight.
- **actions:7** — `threw: Error: ENOENT … /tmp/osgk-check-actions-…/g7-os-bad/calls.log`
  (its own fixture's call log was never written): the child process it starts
  does not run in the laptop's environment. Fixing it means rebuilding that
  group's process harness, which is not a bounded fix this plan authorises.

Both lines are therefore removed again (`check-all-portable.txt` keeps 88,
with a header comment recording the attempt). The design's laptop-only rerun
kept the run correct while they were listed; it cost about 67 s of local
reruns and two `note:` lines.

**The stop rule (D4), second branch.** The VPS part's five slowest units after
`interface` and `execute` (whole units that cannot be split or offloaded) each
have their cause recorded above and no claim-preserving fix inside this plan:
complete:17 (needs the extension's session card), records:8 (needs the kit's
own repository), actions:26 (needs the `openspec` CLI), complete:15 (same),
actions:7 (needs its process harness rebuilt). Phase 2 therefore ends here
rather than reaching the 20 % cut, as D4 allows.

### 4.5 Stop rule and the two offloaded runs

**Per-host totals.** No group moved hosts in the end (the two candidates were
reverted above), so the parts are the phase-1 ones: the laptop's part plus
remote-test's sync sets the run at about 180 s, this VPS's part ends at about
100 s (4.1's correction). This section's phase-2 conclusion was drawn from the
wrong part and is withdrawn; the stop rule is rechecked against the laptop's
part in task 5.4.

**Two offloaded full runs of the delivered tree**, each started with
`--offload --detach` at this VPS's load below 4 and with the laptop awake:

| | Run A (`evidence/4.5-runA.log`) | Run B (`evidence/4.5-runB.log`) |
| --- | --- | --- |
| Started (UTC) | 20:30:46 | 20:38:23 |
| VPS load at start | 1.31 | 3.65 |
| Wall time | 180.1 s | 180.2 s |
| Units here / on the laptop | 27 / 88 | 27 / 88 |
| Laptop's own part | 149.4 s on 16 cores at load 0.54 | 148.9 s on 16 cores at load 1.50 |
| Result | no failures | no failures |

**Runs taken and not counted as proof**, recorded so the trial history is not
lost:

- 20:24:31, load 2.92 — failed once on `interface 3. start: a hung, killed or
  noisy launch …` (`evidence/4.5-run-interface-flake.log`). That group passes on its own straight afterwards
  (`node bin/check-interface.mjs 3` → `0 problems`): a timing group losing to
  other sessions' load, not a defect of this delivery, which does not touch
  check-interface.
- 20:33:49, load 4.39 — passed in 207.9 s, but 4.39 is not below D5's limit,
  so it is not a proof run (`evidence/4.5-extra-load439.log`).
- 20:22, the 90-line list — passed in 448.5 s with the two laptop reruns
  (`evidence/4.5-run1.log`); the same host contention applies.

### 5.8 Batch the library's git reads (design D4, widened scope)

**Profile first** (`evidence/5.8-profile.txt`). An `execve` trace of
`node bin/check-complete.mjs --only=22` (the heaviest unit of the longer part)
on the unchanged tree counts **5,896 `git` processes for one group**: 2,179
`rev-parse`, 658 `for-each-ref`, 638 `cat-file`, 529 `merge-base`, 459
`ls-tree`, 443 `worktree list`. The same facts are read again and again: 806
`rev-parse --verify --quiet refs/heads/main^{commit}`, 404 `refs/heads/ideas`,
404 `refs/remotes/origin/ideas`, 391 `for-each-ref … refs/heads/change/` and
379 `merge-base --is-ancestor … refs/heads/main` for about 400 route calls.

Cause, matching 5.4's profile (96.7 % of the group's samples in `spawnSync`):
every route call re-resolves the default ref, the `ideas` tip, the change
branches and the archive folder through `bin/lib/*`, one process per fact.
`bin/lib/records.mjs` makes no Git call of its own: grep shows none, and the
trace shows the record layer reaching Git only through `git-store`. Its one
repeated read was parsing `templates/idea/sequence.md` in `itemKeys` on every
call.

**The change** (`bin/lib/git-store.mjs`, `bin/lib/records.mjs`):

- `branchTip` reads both tips in one `for-each-ref` and decides ancestry with
  one `merge-base` instead of two `merge-base --is-ancestor` calls; a merge
  base equal to one tip makes the other tip the descendant.
- `readChangeFile` resolves the default ref once and passes the resolved
  commit to the branch and archive lookups (`defaultCommit`), instead of
  resolving it three times.
- A read by a full object id is answered once per process: the object cannot
  change, so `readAt`, `blobAt`, `listAt` and `childrenAt` keep those answers.
  `touchedSince`, `changedPaths` and `commitParts` are kept the same way, since
  fixed commit ids decide them.
- `git worktree list --porcelain` is read once per worktree state and serves
  `defaultRefFrom`, `commitFiles` and `listDrafts`.
- Reads that depend on the refs are kept while the ref state is unchanged. The
  stamp is the `refs/` tree with `packed-refs` for ref reads, `HEAD` with the
  worktree list and each linked worktree's `HEAD` for the worktree reads, and
  both for the default-ref resolution. Every Git write changes one of those
  files, so the next read runs again; the stamp is taken *before* the read, so
  a write racing a read costs a miss, never a stale answer.
- `listDrafts` resolves a stale candidate's earlier blob ids in one
  `cat-file --batch-check` instead of one `rev-parse` per commit.
- `records.mjs`: `itemKeys` parses the sequence template once per catalogue
  root.

**Result on the profiled group** (`evidence/5.8-profile.txt`): 5,896 → **2,274**
Git processes (−61 %); `rev-parse` 2,179 → 456, `for-each-ref` 658 → 105,
`cat-file` 638 → 171, `merge-base` 529 → 134. Alone on this VPS,
`complete:22` took **125.2 s at load 2.04 before** and **97.8 s at load 2.91
after** (−22 %).

**Alone times on the laptop** (the longer part), back to back in this session,
one pass each, `check-all --offload <unit>`:

| Unit | Before (this session) | After | Change | 5.4's earlier best of two |
| --- | --- | --- | --- | --- |
| complete:22 | 100.4 s | 72.7 s | −27.6 % | 101.3 s |
| complete:12 | 60.2 s | 47.9 s | −20.4 % | 65.7 s |

This session's before figures agree with 5.4's, which were the best of two
passes. Limitation: one pass per unit here, not two; both units were also
measured under a competing session's laptop runs (queued with
`REMOTE_TEST_WAIT=1`).

**Callers' outputs on this repository, byte for byte**
(`evidence/5.8-caller-outputs-before.txt`, `-after.txt`; both
`sha256 c9d9ba3f1aa17f9f18bf2a5d585a558b5e4ff1575e6331a8e73c3f82000f2a42`).
Commands run with the unmodified library and then with this change:
`active-changes --json`, `sequence-status` (text and `--json`),
`record drafts --json`, `ledger-query execution-approval` and `record read`.
Every line and exit code is identical.

**Local full run** (`evidence/5.8-local-full-run.log`): 393.3 s on 4 cores at
load 2.42, 115 units, no failures, every checker `ok` (against 430.6 s at load
1.95 in 3.1).

**Corrections recorded rather than hidden.** The first `merge-base`
replacement compared the merge base with the wrong tip, so a branch whose
local tip was ahead of the published one read the older tip; `check-records`
group 10 caught it (a draft read from the published tip) and it was corrected
before any other run. The `worktree list` and derived-read caches were added
after the first count showed 2,512 processes still.

**Behaviour kept.** The `GitError` messages and the soft reads are unchanged;
every exported signature is unchanged, and the one new export is
`blobIdsAt`. Diff review: no condition loosened, no case dropped, and no
error path removed; the caches only answer reads whose inputs cannot have
changed.

**Limitation: the laptop half of this task's proof is blocked.** See
"Escalation to Plan Review (tasks 5.4, 5.5, 5.8)" below.

## Delivery checks before the `execute:` checkpoint

Targeted tests for what this delivery changed (check-all's offload, the
checker that covers check-execute's relation to it, the README's rules, and
the change's own artifacts):

| Check | Result |
| --- | --- |
| `node openspec-kit2/bin/check-execute.mjs` (whole, keeps its 60 s limit) | 17 case groups, 0 problems, 52.9 s |
| `node openspec-kit2/bin/check-all.mjs --offload framework records:1 records:40` | passed, 30.1 s, `hosts: 1 here, 2 on the laptop`, no notes |
| `node openspec-kit2/bin/check-framework.mjs` | passed, 0 problems |
| `openspec validate speed-up-slow-checkers --strict` | valid; `skip_specs` still holds, no spec-level behaviour changed |
| `node openspec-kit2/bin/check-interface.mjs 3` (after the run-limit flake) | 0 problems |

The full offloaded runs themselves are 4.5's two proof runs.

**Cleanup limitation.** The three scratch clones' folders on the laptop
(`~/work/s7clone`, `~/work/s7stale`, `~/work/s8clone`) could not be removed:
the laptop had idled off by then and the SSH call timed out. Folders under
`~/work/` are lasting state in the approved effect envelope, so they are
harmless; a later laptop run may remove them.

## 5. Change Review round 1 corrections, and phase 2 against the right part

### 5.1 Laptop result lines matched here, and per-part end times

`openspec-kit2/bin/check-all.mjs` now:

- has one result-line pattern, `RESULT_LINE` (`/^(ok  |FAIL) +(\d+)\. /`),
  used both by the unit parser here and by the parent when it reads the
  laptop's answer. The child sends each unit's own result line verbatim
  (`resultLine`) instead of a boolean verdict, and the parent matches it with
  that rule and prints it as it arrived. A laptop unit therefore passes only
  when a line the laptop printed names that group (round 1 Finding 5);
- prints when each part ended, counted from the run's start, the laptop's
  including remote-test's sync and start-up (design D3).

Proof — `evidence/5.1-laptop-result-line.log`, `--offload complete:12
records:1`, exit 0, both units on the laptop:

```
complete  ok   12. change.complete archived and not accepted routes (75603 ms)  [75.9 s] [laptop]
records   ok   1. templates round-trip: all 17 entries are written, read back and written again unchanged  [0.2 s] [laptop]
hosts: 0 unit(s) here, 2 on the laptop
```

The result lines are the laptop's own text, matched and printed here; the
run's own header has no "printed no result line" failure.

Proof — `evidence/5.1-parts.log`, `--offload records:1 framework`, exit 0:

```
hosts: 1 unit(s) here, 1 on the laptop
parts: here ended at 2.2 s, laptop ended at 30.0 s
```

The laptop's 30.0 s is its 0.1 s group plus remote-test's sync and start-up;
this host's unit ended at 2.2 s. A part with nothing to do prints `here had no
units` or `no remote part ran` instead of a misleading 0.0 s.

Evidence correction (round 1 Finding 1): 4.1's opening now records that the
laptop's part sets the run's length, with the arithmetic from
`evidence/4.5-runA.log` — laptop 149.4 s (`:367`), parent 180.1 s (`:469`),
the difference being remote-test's sync and `npm ci`. Its rework set is marked
as drawn from the VPS part; 3.5's "the run's length is set by this host's
part" sentence and 4.5's per-host paragraph are corrected, and 4.5's phase-2
conclusion is withdrawn for task 5.4 to recheck.

Limitation: both runs above were taken at load 1.22 and 2.32, so their seconds
show which part ended when, not how long a quiet-host run takes.

### 5.2 The laptop copy gets a repository from a git bundle

Design D6: remote-test copies `.git` only when it is a folder and a worktree's
is a file, so the laptop's copy arrived without a repository and the 22
host-bound groups failed there for that reason (3.2). `check-all.mjs` now
writes `git bundle create .offload/kit.bundle refs/heads/<branch>` before it
starts the remote child and passes `--offload-bundle=.offload/kit.bundle`;
`.offload/` is not ignored, so remote-test copies it. The child reads the
bundle's one `refs/heads/` head, and only when its copy has no repository or a
different `HEAD` runs `git init -q`, `git fetch` of that ref, `git symbolic-ref
HEAD` and `git read-tree HEAD`, so the synced files show the same changes as
in this checkout. The parent deletes `.offload/` once the laptop's answer is
back. A bundle that cannot be written only costs a `note:` line; the units
that need git then fall back through the laptop-only rerun.

Proof — `evidence/5.2-bundle-builds-repo.log`, the child's first lines:

```
offload-child: the laptop copy is a repository at f1fae98b006d (built from the bundle)
records   ok   8. sequence status replay: …  [84.8 s]
```

Proof — `evidence/5.2-records8-on-laptop.log`, `--offload records:8 records:1`
with `records:8` temporarily added to the list (the list is restored; it joins
it in task 5.3), exit 0:

```
records   ok   8. sequence status replay: …  [47.2 s] [laptop]
records   ok   1. templates round-trip: …  [0.1 s] [laptop]
ok   records     47.3 s
total 65.0 s on 4 cores at load 1.38, no failures
```

`records:8` failed on the laptop in every 3.2 parity run ("repository … does
not exist") and now passes there in 47.2 s. Straight afterwards
`ls -d .offload` reported no such file: the parent removed it.

**Defect found and fixed in this task.** The first attempt's command line
reached the laptop without its unit names, so the child ran the whole suite
there (its log is 98 KB, of which `evidence/5.2-bundle-builds-repo.log` keeps
the first lines). The parent still gave its two units the right verdicts from
the returned file, but the run was not the one asked for. The cause was the
spawn argument list losing `--jobs 16 <unit keys>` while the bundle flag was
added; it is restored, and the rerun above passes the two units it names. The
stray run also confirms the bundle line on its own: it built the repository
before any unit ran, and `records:8` passed in it too.

Limitation: the bundle is a full-history pack of this checkout, created on
every offloaded run that has laptop units, so each run syncs it and rebuilds
the laptop's repository only when `HEAD` differs — its cost is in the laptop's
part and is measured in task 5.5.

### 5.3 Every group portable

**Diagnostic runs first** (`evidence/5.3-diagnostic-before-fixes.log`): one
laptop run of each of the 22 groups not on the list, output kept. Causes:

| Cause | Groups | What it was |
| --- | --- | --- |
| `env: 'node': No such file or directory` | actions 3, 7, 9, 22, 23, 25, 26, 27, 28, 30, 31; complete 15–18; session 1, 11, 31, 32 | every fixture CLI the checks write began `#!/usr/bin/env node`, and a route gives the CLI the fixture's env, which carries no `PATH`. On this VPS `node` is `/usr/bin/node`, so the default `PATH` found it; on the laptop it is `~/.local/node/bin`, so `env` could not. complete 15–18 failed earlier still, in the start's preflight, and surfaced as `card-not-read` |
| `git diff --stat main` → `bad revision 'main'` | actions 4 | the group compares the delivered `pi/session-store.js` with main's copy, and the copy's repository had only this branch |
| `a remote with no HEAD` resolved to `origin/main` | session 29 | the bare remote's `HEAD` is `main` where `init.defaultBranch=main`, so a fetch recorded `origin/HEAD` and the case was false |
| the same, as `records-unreadable … default branch unknown` | interface 8 | identical: a detached primary checkout did not give "no default branch" while `origin/HEAD` existed |
| repository … does not exist | records 8 | fixed by task 5.2's bundle |

**Fixes**, each making the group build what it reads (design D4):

- A fixture CLI runs under the check's own node: `const SHEBANG =
  \`#!${process.execPath}\``, used by every written fixture in
  `check-actions.mjs` (9 sites), `check-complete.mjs` (4),
  `check-session.mjs` (4), `check-interface.mjs` (1) and the shared
  `bin/check-lib/delivered-fixture.mjs` (1). No claim changes: the fixtures
  are about the route's behaviour, not about resolving `node` on `PATH`.
- `check-all.mjs`'s bundle now carries `main` beside the branch when the
  checkout has one, and passes `--offload-branch=<branch>`; the child fetches
  every head in the bundle through a side ref and sets the branch with
  `update-ref`, because a fetch straight into the checked-out branch is
  refused. Proof on the laptop copy: `refs/heads/main` = `7e247615d`,
  `HEAD` = `f1fae98`, `git status` showing the same three modified files as
  here.
- `check-session.mjs` group 29 points its bare remote's `HEAD` at
  `refs/heads/no-such-default`, so "a remote with no HEAD ref" holds whatever
  the host's `init.defaultBranch` is.
- `check-interface.mjs` group 8 deletes `refs/remotes/origin/HEAD` when the
  world it builds has one, for the same reason.

**No group was left host-bound**, so design D4 needs no owner exception.
Every one of check-interface's and check-execute's groups passes on the
laptop, so both whole units join the list.

**Inventories (D4), counted in each group's body — lines and `expect(` calls:**

| Group | Before | After |
| --- | --- | --- |
| actions 3, 4, 7, 9, 22, 23, 25, 26, 27, 28, 30, 31 | unchanged | unchanged (each body byte-identical) |
| complete 15, 16, 17, 18 | unchanged | unchanged |
| records 8 | 74 lines, 0 `expect(` | unchanged |
| session 1, 11, 31, 32 | unchanged | unchanged |
| session 29 | 30 lines, 8 `expect(` | 34 lines (+3 comment, +1 `symbolic-ref`), 8 `expect(` |
| interface 8 | 36 lines, 7 `expect(` | 39 lines (+2 comment, +1 guarded delete), 7 `expect(` |

Diff review: no condition loosened, no case dropped and no assertion removed;
the two fixtures that changed add setup lines only, and the assertion counts
are identical item for item.

**Parity (D4: two passes on each host):**
`evidence/5.3-parity-here.log` and `evidence/5.3-parity-laptop.log`, 24 units
per pass (the 22 groups plus `check-interface` and `check-execute` whole),
two passes each, 48 unit runs per host, **every one `0 problems`** and the
script exit 0.

**The list** `openspec-kit2/bin/check-all-portable.txt` now has 112 lines of
keys: the 88 from task 3.2, the 22 groups above and the two whole units
`interface` and `execute`. Its header records the commit and the two
measurements.

**A full run with every unit on the laptop** (`evidence/5.3-full-run-all-portable.log`):

```
hosts: 3 unit(s) here, 112 on the laptop
parts: here ended at 72.6 s, laptop ended at 310.1 s
slowest units: complete:22 182.1 s, interface 165.9 s, complete:26 160.5 s, complete:12 130.0 s, execute 127.3 s
total 310.2 s on 4 cores at load 7.86, no failures
```

Nothing fails, every unit prints its result line, and the laptop's part now
sets the run (design D4's premise for task 5.4). The 310.2 s is not a
quiet-host figure: this host was at load 7.86 from the parity runs just
before it.

Limitations.

- A run naming only `execute` together with `--offload` now sends it to the
  laptop, where its own 60 s limit still applies (no other checker is in the
  run, so `--no-time-limit` is not passed); it fails there, is rerun here and
  the note names it. The full run and `check-all execute` behave as before.
  This is the design's own rule for a run of `execute` alone, not a
  portability gap.
- The 22 groups' diagnostic runs and the parity passes are one-off records;
  the repository gains no new test.

### 5.4 The part that ends last, measured

The part that ends last is now the laptop's (5.3's full run: `here ended at
72.6 s, laptop ended at 310.1 s`), so task 5.4 works on the laptop's part.

**Alone times, best of two, on the laptop** (`evidence/5.4-alone-times-laptop.log`),
the five slowest units of that part:

| Unit | Pass 1 | Pass 2 | Best |
| --- | --- | --- | --- |
| complete:22 | 102.8 s | 101.3 s | 101.3 s |
| interface (whole, 14 groups) | 103 s | 102 s | 102 s |
| complete:26 | 85.4 s | 84.3 s | 84.3 s |
| complete:12 | 71.0 s | 65.7 s | 65.7 s |
| execute (whole, 17 groups) | 74.8 s | 73.7 s | 73.7 s |

**Measured causes.** Every one of these units is the same shape: it drives many
real route calls, and each route call re-reads the kit's git state through
`bin/lib/*`. A CPU profile of complete:22 (the slowest) puts **96.7 % of its
samples in `spawnSync`**, and an `execve` trace of one run counts **5,896
successful `git` invocations** for that one group — `rev-parse --verify
--quiet refs/heads/main^{commit}`, `refs/heads/ideas`, `for-each-ref
refs/heads/change/*`, `merge-base --is-ancestor` and the like, roughly 70 git
calls per route. The checkers' own helpers (`snapshot()`, the fixtures) account
for a few dozen calls, not thousands. complete:26, complete:12 and execute
behave the same way, and interface's 14 groups likewise; no checker-side
process can be moved in-process to change it, because the work is inside the
product's own library, not in the test harness.

**One in-scope change that does help.** The D6 bundle is about 60 MB and
remote-test copied it on every run. `check-all.mjs` now writes and sends it
only when the laptop's copy is not already at this checkout's `HEAD`, decided
by one cheap `ssh … git rev-parse HEAD`; otherwise only
`--offload-branch` is passed. Measured at a comparable load: with the bundle
written and sent, the laptop's part ended at 215.0 s (child 167.6 s); with it
skipped, 211.0 s (child 168.2 s)
(`evidence/5.4-run-with-bundle.log`, `evidence/5.4-run-skip-bundle.log`). So
the gain is about 4 s per run at low load on a fast link, not the hundred
seconds an earlier figure suggested: that difference was this host's load
(7.86), not the bundle. The skip is kept because it removes 60 MB of writes
and transfer from every run for no proof, and the child still asks for the
bundle whenever its copy is at another commit.

**D4's done rule — not met on the first branch, and the second branch is
blocked by the plan's file scope.** No group was reworked, so the reworked
units' alone times cut nothing. For the second branch, each of the five
slowest units *can* be sped up without proving less — by batching the kit's
git reads in `bin/lib/git-store.mjs`/`records.mjs` (one `for-each-ref` instead
of about 70 `rev-parse` calls per route) — but those files are not among this
plan's approved write paths, and D4 says an authority limit is not a reason to
skip a unit: it is escalated. See "Escalation to Plan Review (task 5.4, 5.6)".

**Per-part end times after the change** (5.5's two eligible runs): 211.0 s and
219.0 s, of which the laptop's own run is 168.2 s and 171.2 s and the rest is
remote-test's sync and start-up. For comparison, phase 1's split run was
180.1 s: putting every unit on the laptop, which the owner's "all of this
should be done" asked for, costs about 30 s of wall time and buys complete
portability.

### 5.5 Two offloaded full runs, with every eligible attempt

| Run | Started at VPS load | Laptop awake | Wall time | Child's own run | Units here / laptop | Result |
| --- | --- | --- | --- | --- | --- | --- |
| A (`evidence/5.5-runA.log`) | 2.55 | yes | 211.0 s | 168.2 s at load 1.10 | 3 / 112 | no failures |
| B (`evidence/5.5-runB.log`) | 0.26 | yes | 219.0 s | 171.2 s at load 0.71 | 3 / 112 | no failures |

Both are under the 240 s goal, both pass, and every unit prints its result
line (no `FAIL group … printed no result line` line, and 3 + 112 is the whole
inventory: 110 grouped units plus interface, execute, framework, server and
trace).

**Eligible attempts that are not proof runs, recorded rather than dropped:**

- **A fallback at load 1.94** (`evidence/5.5-ineligible-fallback.log`), the
  first attempt at run B. The offload fell back to this host and all 115 units
  ran here in 479.3 s. Cause, from the log and the laptop's lock:
  `remote-test` reported the laptop busy and ran the command locally, so the
  child exited 75 (`offload-child: not on the laptop`) about a second after
  the run started — the lock was still held by the readiness probe started
  just before. A setup slip, not a delivery defect, and the run's own results
  are all local passes. Retried once after a pause, as design D5 allows.
- **A run at load 5.74** (`evidence/5.5-ineligible-load574.log`): offloaded
  and passing, laptop part 249.0 s, child 178.4 s — but 5.74 is not below
  design D5's limit, so it is not a proof run.
- **A run at load 7.98** (`evidence/5.4-run-with-bundle.log`): passing, laptop
  part 215.0 s; also not below the limit.
- The `interface 3` failure at load 2.92 named by the plan is diagnosed in
  4.5: a timing group losing to other sessions' load, passing on its own
  straight afterwards, in a checker this delivery does not touch.

### 5.7 Laptop scratch folders removed

`~/work/s7clone`, `~/work/s7stale` and `~/work/s8clone` removed over
remote-test's SSH host; afterwards `ls -d ~/work/*` lists only
`dagster-etl`, `openspec-governance-kit` and `speed-up-slow-checkers`. The
scratch temp folders the runs made (`/tmp/osgk-check-*`) were removed in the
same call. The clone task 5.6 would add could not be created (see the
escalation), so there is no further folder to remove.

### 5.9 The eight `complete` groups that failed on the laptop

**Cause: the archive folder's date.** `link-inventory.mjs` predicted the
archive folder as `openspec/changes/archive/<date>-<name>` from
`new Date().toISOString().slice(0, 10)` — the **UTC** date — while the folder
is named by `openspec archive`, which uses `formatLocalDate`
(`utils/date.mjs`, `getFullYear`/`getMonth`/`getDate`): the **local** date.
This VPS runs in `Etc/UTC`, so the two agree here and the groups pass; the
laptop is behind UTC, so at 02:11 UTC its `ready-to-archive` saved an
inventory naming `archive/2026-11-28-…` and `links-and-integration-check`
recomputed `archive/2026-11-27-…`. `sameInventory` compares the whole
inventory, so the day difference alone gave `inventory-changed (stop)` in
groups 10, 12, 19, 22, 23, 24, 25 and 26. Group 26's separate
`refs/remotes/origin/main` unknown was a cascade of the same refusal: the
route stopped before the step that fetches the remote-tracking default, so
the assertion that reads it threw.

Not the two hypotheses in the task: the laptop's copy is a full clone here
(its refs and `origin/main` are intact), and the failure is independent of
git 2.53 vs 2.43 — the fixtures make their own repositories and the only
version-sensitive command in the failing path names no missing ref.

**Diagnosis method.** A scratch git clone of this branch at
`dc63a4ce6` under `/tmp/s59/s59b` (fresh laptop folder `~/work/s59b`,
`.git` a directory, so remote-test's stale-copy restore is not involved),
with two scratch-only probes in the clone: a dump of `{saved, recomputed}`
on that refusal, and a dump of the fixture's git version and refs before the
group-26 read. Reproduced before the fix (`evidence/5.9-before.log`: group 10
four problems, group 26 the throw, laptop git 2.53.0); the dump showed the
saved and recomputed inventories differing only in `date` and `archived`
(`2026-11-28` against `2026-11-27`). Both probes were removed with the clone;
nothing of them reached this worktree.

**Fix (0.1 % of the file, one line plus comment),
`openspec-kit2/bin/lib/link-inventory.mjs`:** `today()` now formats the local
date with the same `getFullYear`/`getMonth`/`getDate` construction as
openspec's `formatLocalDate`, so the prediction and the folder agree on any
host. No other behaviour changes: on this UTC host the value is identical,
explicit `--date` paths are untouched, and the links, rewrites, incoming
entries and dependencies are computed exactly as before. Diff reviewed: the
one function and a two-line comment; no fixture, checker or spec text
changed, so the inventories are unchanged item for item by construction (the
run below re-derives them and finds them equal).

**Proof — two passes of the eight groups on each host, after the fix:**

| Host | Pass 1 | Pass 2 |
| --- | --- | --- |
| Laptop (git 2.53.0, fresh folder `~/work/s59b`) | 10,26: 0 problems; 12,19,22,23,24,25: 0 problems | all eight: `8 groups, 0 problems, 435.1 s` |
| This VPS (git 2.43.0) | `8 groups, 0 problems, 465.3 s` | `8 groups, 0 problems, 476.4 s` |

Limitations: the local clock is used on both sides, so a host whose time zone
or clock changes between `ready-to-archive` and the archive moving could
still name two different days — the pre-existing instance of that risk, not
widened. The stale-copy restore refusal (Blocker A) is untouched and still
belongs to the test-offload change `remote-test-ergonomics` (owner choice
A2), so the worktree's own `~/work/speed-up-slow-checkers` folder is not used
by these runs and no `ssh` repair was made. The scratch clone and folder
`~/work/s59b` stay only until the 5.8 and 5.4 runs through them finish, then
are removed.

## Delivery checks before the `execute:` checkpoint

Targeted checks for what this delivery changed (the check-all offload, the
bundle, the part end times, the laptop result-line matching, and the fixture
changes in the checkers):

| Check | Result |
| --- | --- |
| `node bin/check-session.mjs 29` (the changed fixture: the bare remote's HEAD) | 0 problems, 0 s |
| `node bin/check-interface.mjs 8` (the changed fixture: `origin/HEAD` removed) | 0 problems, 2 s |
| `node bin/check-complete.mjs --only=16` (uses the shared fixture's own node) | 1 group, 0 problems, 13.3 s |
| `node bin/check-complete.mjs --only=15` (the card path the shebang fix unblocked) | 1 group, 0 problems, 31.8 s |
| `node bin/check-actions.mjs 3` | 0 problems, 9 s |
| `node bin/check-actions.mjs 26` (the preflight path the shebang fix unblocked) | 0 problems, 42 s |
| `openspec validate speed-up-slow-checkers --strict` | valid; `skip_specs` still holds |
| Two offloaded full runs on this tree | 5.5: 211.0 s and 219.0 s, both passing |
| Parity, two passes per host, 24 units | 5.3: all `0 problems` |

## Escalation to Plan Review (tasks 5.4 and 5.6)

- **Condition 1 — task 5.4, design D4's done rule.** Every group is portable
  and the offloaded run is 211–219 s, but D4's first branch (the reworked
  units' alone times cut the longer part by at least 20 %) is not met, and the
  second branch is not honestly available inside the plan: each of the five
  slowest units on the laptop's part can be sped up without proving less only
  by batching the kit's own git reads (`bin/lib/git-store.mjs`,
  `bin/lib/records.mjs`) — about 5,900 `git` invocations per route-heavy group,
  96.7 % of its samples in `spawnSync`. Those files are outside this plan's
  approved write paths, and D4 says an authority limit is not a reason to skip
  a unit. Corrections tried and their results: the in-scope bundle skip (about
  4 s, kept) and the fixture fixes (portability, not speed). The best
  explanation is above: the remaining cost is the product's own git access.
  Options:
  - (a) extend this change's scope to those two library files, with the same
    proof rules (inventories unchanged, diffs reviewed, two passes on each
    host);
  - (b) accept D4's second branch as met within the approved scope, recording
    that no in-scope unit rework exists, and end phase 2 at the portability
    result;
  - (c) carry the measured cause into a separate improvement or change about
    the kit's git access, and end this change at portability.
  Recommendation: (c) for the speed, with (b) as this change's disposition —
  the run is under the owner's 240 s goal, and batching shared library reads
  is a product change that deserves its own plan and its own review.
- **Condition 2 — task 5.6, the isolated live check.** The plan asks for the
  task 3.10 live check to be rerun "in a scratch clone of this branch with
  `openspec/changes/speed-up-slow-checkers/` removed". The clone was prepared
  (`/tmp/s9clone`, branch `change/speed-up-slow-checkers`, change folder
  removed, the delivery's working-tree changes overlaid). The session launcher
  refuses it: `workspace-not-registered` — `session-handoff.mjs start --work`
  needs a registered Paseo workspace, and `/tmp/s9clone` is not one.
  Registering a workspace, or a live session outside "this worktree", is an
  effect the round 3 envelope does not list, so it was not performed. Options:
  - (a) the owner registers the scratch clone (or a folder that can hold it)
    as a Paseo workspace, and the check is rerun there;
  - (b) the owner approves a live session in a scratch clone under any
    registered path;
  - (c) accept task 3.10's attempt 2 with its recorded limitation (it also read
    this change's `tasks.md`) and record task 5.6 as waived;
  - (d) the owner runs the one-line probe themselves.
  Recommendation: (a), because the isolation task 5.6 exists for is exactly
  what the limitation in 3.10 records.

## Escalation to Plan Review (tasks 5.4, 5.5, 5.8)

Escalate 3. Task 5.8's code is complete and proven here; its proof on the
laptop, and so tasks 5.4 and 5.5, are blocked.

**Blocker A — the laptop copy cannot be updated after a commit, so the
offload falls back.** After the plan update commit `f41090c9d`, the laptop
copy's `HEAD` was the previous commit on the same branch. `remote-test`'s
worktree path fetches `HEAD:refs/heads/<branch>`, and Git refuses ("refusing
to fetch into branch … checked out at …"); the run then falls back here.
`check-all --offload`'s parent cannot help: it asks the copy for `HEAD`, sends
a bundle, and remote-test still runs its own restore first.

- Correction 1: used `check-all --offload` instead of a direct
  `remote-test --cmd` — the same refusal (a fallback at load 1.95).
- Correction 2: a scratch clone (`~/work/s58bench`) with a fresh laptop
  folder, where the restore works. It proved the change introduces no laptop
  failure (the same groups fail with the unmodified library), but it is not
  the D6 environment: for the same group set it fails 8 `complete` groups.
- Correction 3 (disclosed: an effect the envelope does not list). One `ssh`
  call to the laptop's staging folder restored
  `~/work/speed-up-slow-checkers` to our `HEAD` with the child's own method
  (fetch to a side ref, `update-ref`, `read-tree`), removed the stale
  `~/work/speed-up-slow-checkers.bundle` and my `~/work/s58bench`. The offload
  then ran from this worktree again. **The defect returns after every new
  commit**, so a fix belongs in the delivery.
- Fallbacks recorded for task 5.5 as eligible attempts: load 2.83 (laptop
  asleep), 0.16 and 0.51 (laptop busy), and one run at 1.95 with
  `execute: 3` (the refusal above). Another session (worktree `0jws2d5e`,
  remote-test-ergonomics) holds the laptop lock in bursts; runs queued with
  `REMOTE_TEST_WAIT=1`.

**Blocker B — 8 `complete` groups now fail on the laptop, with and without
this change.** Groups 10, 12, 19, 22, 23, 24, 25 and 26 fail there and pass
here, each naming `links-and-integration-check: inventory-changed (stop): the
inventory recomputed from HEAD differs from the saved one` (group 26 as
`refs/remotes/origin/main` unknown after it).

- Control runs: `complete:10` fails identically on the laptop with the
  **unmodified** `bin/lib` (stashed copy), and `complete:22` and `:12` fail
  there in the before-timing runs above, also unmodified. So task 5.8's change
  causes none of this.
- The only environment difference found: the laptop's git is **2.53.0**, this
  VPS's is **2.43.0**.
- Consequence: 5.3's "every group is portable" and its 48 laptop runs with
  0 problems do not reproduce now, and 5.8's "every checker passes on both
  hosts", 5.4's done rule on the longer part, and 5.5's two passing full runs
  cannot be produced as the plan states them.
- Options: (a) find the laptop-side cause in the link inventory and these
  groups, comparing git 2.53 with 2.43, and fix them (a new bounded task);
  (b) re-take parity and record these 8 groups as host-bound, contradicting
  5.3; (c) accept the speed result (locally proven, −20 % to −28 % on the two
  laptop units measured) and record the laptop failures as a known gap;
  (d) fix the stale-copy restore in the delivery's own tooling so a new commit
  never breaks the offload.
- Recommendation: (a) with (d) as a small bounded fix in the same round; (c)
  only if the owner prefers to close the speed work now.

Task 5.6 stays open and untouched, as the launch approval directs.

## 6. Trimmed finish (design D5a)

### 5.10 One offloaded full run

Start-up check first, as D5 asks: `remote-test --cmd true` — the laptop was
awake; 60.1 s including its `npm ci` (start-up, not run time). This VPS's
1-minute load was 1.25 on 4 cores, below D5's 4.

Command: `node openspec-kit2/bin/check-all.mjs --offload --detach`, then
`--status` polls; no second run. Whole log:
`evidence/5.10-full-run.log`.

| Host | Units | Result |
| --- | --- | --- |
| Here (4 cores, git 2.43.0) | 3 | `actions 296.9 s`, `complete 899.6 s`, `execute 84.0 s`, `framework 2.6 s`, `interface 150.7 s`, `records 102.2 s`, `server 0.7 s`, `session 293.7 s`, `trace 0.7 s`; all `ok` |
| Laptop (16 cores, git 2.53.0) | 112 | every checker `ok`; its own summary reads `total 150.7 s on 16 cores at load 1.02, no failures` |

Per-part end times: here ended at 8.0 s, the laptop ended at 185.4 s; total
185.4 s on 4 cores at load 1.25, no failures — inside the 240 s goal.

Slowest units: `interface 150.7 s`, `complete:22 124.4 s`, `complete:26
117.2 s`, `complete:12 102.8 s`, `complete:19 85.5 s`.

Notes: one `note:` line — `execute took 84.0 s in the parallel set (its 60 s
limit is checked by "check-all execute" or a direct run)` — which is task
1.2's intended arrangement, not a failure. No unit failed, so no defect fix
and no rerun were needed, and the eight laptop-only `complete` failures of
task 5.9 did not recur on either host.

### 5.11 Laptop clean-up

`remote-test --clean speed-up-slow-checkers`, `--clean s59b`,
`--clean s59b-baffcac3` (the folder remote-test gave the fresh scratch clone)
and `--clean wt59-64912950`, all reached the laptop and removed the folder.
Output in `evidence/5.11-clean.log`; the listing after them keeps only the
other active changes' folders and this checkout's own
`speed-up-slow-checkers-aa69be3f`.

Not removed, because task 5.11 names folders and `--clean` removes only
folders: `~/work/speed-up-slow-checkers.bundle` (63 MB, left by the earlier
Blocker A repair; check-all sends a fresh bundle each run, so it is stale but
harmless) and two `.pgid` files. `speed-clone-82a76d18`,
`repo-929c615a`, `snap-a69fcfd9` and `remote-test-ergonomics-f3fa3670` belong
to other changes and were left alone.

### 5.6 Live check — blocked at launch (escalation)

The check itself never ran: the fresh worker session could not be created in
the registered workspace.

Steps taken, in order:

1. Prepared the workspace as plan-review.md's "Task 5.6 workspace" says: the
   clone `~/Dev/scratch/s9-live-check` (`scratch/s9-live-check`) had this
   branch's README from the merge (`5ac672f8d`) missing, so
   `git fetch` from this worktree + `git checkout FETCH_HEAD --
   openspec-kit2/README.md` + one commit, `881eccc3e`, "scratch: merge the
   branch's latest README into the live check clone". Working tree clean;
   `openspec/changes/speed-up-slow-checkers/` still absent, as task 5.6 wants.
2. `session-handoff.mjs start --work --task-file … --role worker
   --task-source owner --workspace /home/ubuntu/Dev/scratch/s9-live-check`
   with the task-3.10 prompt. Refused once for a missing `--approval` (this
   checkout has no `launch-approval` setting recorded); rerun with the
   owner's launch words. The launch then failed: `AGENT_CREATE_FAILED` —
   `Failed to load extension ".../.pi/extensions/osgk.ts": Failed to load
   extension: source-checkout-identity-unqualified`.
3. **Correction 1.** The clone's `origin` was the local path
   `/home/ubuntu/Dev/openspec-governance-kit`; the kit's source guard accepts
   only the canonical GitHub URL for a checkout with no install state. Set
   the clone's origin to `https://github.com/Domestic0641/openspec-governance-kit.git`
   and confirmed the guard now passes:
   `inspectBundledSource('/home/ubuntu/Dev/scratch/s9-live-check')` returns
   `{"kind":"source-development","checkpoint":"881eccc3e…"}`. The launch
   failed again with the identical error.
4. **Correction 2 (diagnosis).** Ran the same `pi` command the launcher uses,
   by hand, in the clone: `pi -p`, `pi --mode rpc`, and `pi --mode rpc
   --extension <paseo extension> --model … --thinking low` all load the
   extension and start. A temporary stderr marker at the top of the clone's
   `.openspec-kit/lib/pi-bundled-source.mjs` printed nothing in three further
   `paseo run --workspace wks_4a47f3b5c40ee032` attempts while the same
   identity error persisted, and the paseo daemon wrote no new entry for
   them: the daemon is answering from the provider state it cached when the
   workspace was registered (02:28, when the clone's origin was still the
   local path). Both scratch changes (the marker and the origin URL) were
   reverted afterwards; only `881eccc3e` remains.

Best explanation: a stale cached provider/agent-creation state in the
running paseo daemon for workspace `wks_4a47f3b5c40ee032`, not the clone and
not the kit. Clearing it needs a daemon restart or a newly registered
workspace — both outside this plan's effect envelope ("One fresh session in
this worktree") and both owner effects.

Limitation: the README paragraph's live followability is therefore again
unproven beyond task 3.10's attempt 2 and its recorded limitation (that
session also read `tasks.md`).

Task 5.6 stays open. Options: (a) the owner restarts the paseo daemon and
this session (or Plan Review) retries the same launch once; (b) the owner
registers a fresh clone as a workspace and the check runs there; (c) accept
task 3.10's attempt 2 with its limitation and record 5.6 as waived.
Recommendation: (a) — it is one retry of an unchanged, already-prepared
workspace.

## Completion (Change Complete)

Pre-archive checks, run in this session on `bd4711f37` (accepted delivery).

- **Strict validation:** `openspec validate speed-up-slow-checkers --strict`
  → `Change 'speed-up-slow-checkers' is valid`, with the INFO note that
  `skip_specs` is set and zero deltas are accepted. The plan's skip-specs
  conclusion still matches delivery: the change alters `openspec-kit2/`
  (non-normative), kit docs and `.gitignore`, and no accepted requirement.
- **Archive rehearsal:** `openspec-archive-rehearsal.mjs --change
  speed-up-slow-checkers --target-ref main --run-integration-check --json`
  → `passed`, run once (no retry). Whitespace checks
  `synchronized-specs` and `prospective-integration` both status 0, no
  findings. Target **T** `5d0317e101f421908b185f9633992fd92a997b3a`;
  rehearsal JSON saved outside the repository at
  `/tmp/osgk-complete-s7/rehearsal-1.json`.
- **Pre-integration check:** `pass`. Checked tree **X**
  `a2923b5b1efe31393224dfd4bc598751df729307`, target commit **T** above,
  declaration from `5d0317e1` (digest `a614c071…`), command
  `node scripts/pre-integration-check.mjs`, exit 0, 133 650 ms. Full suite
  mode, as the delivery touches `openspec-kit2/bin/**` outside the
  declared skip prefixes. This is the change's one declared pre-integration
  run under the test-run budget; no additional full run was made.
- **Link inventory:** the active change has two repository-relative links,
  both in `design.md` (`proposal.md`, `plan-review.md`). Both are siblings
  that move with the change into the archive, so both stay unchanged. No
  fragment-only or external links, no images. No tracked file outside the
  change refers to `openspec/changes/speed-up-slow-checkers`, and no
  executable dependency reads the active-change path, so no incoming link or
  path rewrite is needed.
- **Large tests:** the change adds no test file under `tests/`; the
  repository's size declaration (`scripts/test-inventory.mjs` via
  `docs/testing.md`) lists no added entry. Nothing to dispose of.
- **Origin item:** standalone (`proposal.md`, "Origin and roadmap
  relationship"); neither roadmap has a checker-speed item and no roadmap
  status or link is written. The preparation entry is a no-op.
- **Archive:** `openspec archive speed-up-slow-checkers --json --yes` →
  `archivedAs: 2026-11-28-speed-up-slow-checkers`,
  `path: openspec/changes/archive/2026-11-28-speed-up-slow-checkers`,
  `specsUpdated: false`, no warnings. The active
  `openspec/changes/speed-up-slow-checkers/` directory is gone; the archived
  copy holds `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`,
  `plan-review.md`, `findings.md`, `evidence.md` and `evidence/`.
- **Synced-spec comparison:** `--compare-synced` against the saved rehearsal
  JSON `/tmp/osgk-complete-s7/rehearsal-1.json` → `passed`, no divergent
  paths. `openspec/specs/**` is unchanged against **T** (`5d0317e10`), as
  `skip_specs: true` requires: no accepted spec was added, modified, renamed
  or retired, and `design.md`'s two links (`proposal.md`, `plan-review.md`)
  still resolve from the archive directory.
- **Roadmap:** standalone route, so no Done Status entry and no other roadmap
  write. No strategic change to reconcile.
- **Final-tree policy (after archive):** `checkTree` on **C** `e3ecf2359`
  against **T** `5d0317e10`, source **A** `bd4711f37`, actual archive
  destination `openspec/changes/archive/2026-11-28-speed-up-slow-checkers` →
  `passed`, merged tree `de3892ce4435c0167ec0c3dba37fddfde3288601`, no
  findings. Strict specs validation: 29 passed, 0 failed. `git diff --check`
  clean on the staged completion paths.
- **Pre-integration gate:** **X** (rehearsal-checked tree)
  `a2923b5b1efe31393224dfd4bc598751df729307`; **I** (integrated tree)
  `de3892ce4435c0167ec0c3dba37fddfde3288601`; **T**
  `5d0317e101f421908b185f9633992fd92a997b3a`. **T** is an ancestor of **C**,
  so **I** is **C**'s tree. `./osgk integration-check run --ref <throwaway>
  --practice /tmp/osgk-complete-s7/rehearsal-1.json` →
  `pre-integration check: reused from a2923b5b…`, reason
  `only-evidence-differs`, declaration `a614c071…` from **T**, command
  `["node","scripts/pre-integration-check.mjs"]`. Reused, not passed: the one
  actual run is the rehearsal run recorded above. This entry is itself an
  evidence-only difference of the same kind, so the same reuse qualification
  covers the checkpoint that carries it.
- **Used packets:** the proposal adopts no improvement packet; no packet path
  or planning base is used, so there is no used-packet drift to check.
- **Integration: stopped (default drift; owner decision needed).** Route:
  publishing, policy `balanced`. First invocation failed because of this
  session's own argument construction (a trailing newline left on the last
  `--path` value), so `./osgk integrate` parsed it as unsafe; that was a
  Completion invocation error, corrected by rebuilding the same 117 paths
  from the `integrate-paths` output. The corrected invocation then returned
  `stopped` with `reason: default differs from caller-qualified expected tip`:
  - **C** `be8e84d7a98fd48bf299cac54b334d759d80d7f5` (unchanged).
  - **B** `08f59f082b6ddec749258b04aaad6f4ce8237f8f`.
  - Expected/qualified **T** `5d0317e101f421908b185f9633992fd92a997b3a`
    (local `main`).
  - Observed published default `7e247615d21c0b44774d614f9b3964487cb0b33c`
    (`origin/main`, GitHub).
  - `mergeTip: null`, `publication: not-attempted`,
    `recoverableWorktree: null`. Nothing was merged, published or deleted;
    local `main` and `origin/main` are unchanged, and no new ref or worktree
    was created.
  - Cause: local `main` carries two unpublished owner DIRECT commits on top of
    `origin/main` — `36da57c28` ("kit2 docs: one full check-all per change …")
    and `5d0317e10` ("docs: interim test-run budget guardrails"). This
    change's plan, rehearsal and pre-integration check were run against that
    local `main` tip, which the branch merged at `ef959cdf2`.
  - Judgement: this does **not** change accepted meaning; the delivery,
    evidence and review are unaffected. It is a repository-state prerequisite.
    Both available continuations are effects outside this change's authority:
    publishing the integrated default necessarily publishes those two owner
    DIRECT commits, and a local-only merge is not the qualified route while a
    compatible GitHub remote exists under `balanced` policy.
  - Options for the owner: (1) publish the two DIRECT commits (fast-forward
    push of `main`) and let completion integrate against the new default —
    recommended, one owner push and then this session's remaining steps;
    (2) grant a local-only merge in the form of an exact owner override,
    which leaves GitHub behind and claims no publication; (3) record those two
    commits as intended to be published as part of this completion's default
    publication.
  - Retained residue (not this session's): detached worktrees
    `/tmp/osgk-integration-check-64506594-…` and
    `/tmp/osgk-integration-check-b3c4f599-…` from 2026-11-26 runs.
