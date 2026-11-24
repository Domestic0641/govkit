# Evidence: faster openspec-kit2 checker runs

Short names follow [`proposal.md`](proposal.md). Host: 4 cores, shared (load average 3–6 from other sessions throughout; noted per run).

## 1.1 Rebase and baseline

- C5 (`change-execute-and-delivery-review`) is archived on `main` (`2026-11-24-change-execute-and-delivery-review`, `main@764f804e8`). `main` was merged into this branch (merge `e9539a5b6`), not rebased, because the branch already carries merge history and task 7.1 expects merges.
- Baseline, all checkers started at once by hand (before the runner exists), load ≈ 4.4 at start. Wall seconds: actions 312, session 254, records 186, interface 148, execute 140, framework 6, server 2, trace 2. Every group of every checker printed `ok`; actions, session, records, interface, framework, server, trace exit 0.
- `check-execute` exits 1 on the base for one reason only: its final self-check `FAIL the run took more than 60 seconds`. All 14 groups print `ok`. Alone on the same loaded host it took 62.3 s (user 24.9 s, sys 43.2 s), also failing; so the wall cap is host-sensitive and the base does not pass it here. This is a timing self-check, not a claim; the rework in this change is expected to bring it back under the cap. Logs: `/tmp/sufts/base-*.log` (not kept).

## 1.2 The runner `K/bin/check-all.mjs` (D5)

Proof runs (K = `openspec-kit2`, from `K/`):

- **Group translation.** `node bin/check-all.mjs records:8 actions:7` ran only those two groups (`--section=8` and positional `7`), each with its elapsed time (records 8: 39.7 s, actions 7: 23.3 s), exit 0, summary lists only `actions` and `records`.
- **Missing group fails.** `check-all actions:999`: the checker printed `0 problems` and exited 0, the runner reported `FAIL group 999 of actions printed no result line (mistyped or removed?)` and exited 1.
- **Refusals before starting.** `server:1` → "server has no group subset; run it whole" (exit 2); `actions:x` → "group "x" of actions is not a number" (exit 2); `nosuch` → names the available checkers (exit 2).
- **Forced failure.** With one `p.push("FORCED failing case (temporary)")` added to `check-interface` group 1 (reverted with `git checkout`; no trace left), `check-all interface:1` printed the FAIL line and the problem, the summary line `FAIL interface`, and exit 1.
- **Does not start itself.** The summary of the full run (`evidence/before-1.txt`) lists actions, execute, framework, interface, records, server, session and trace; no `check-all` entry. `check-execute` and `trace` are found automatically.
- Full-run exit was 1 because of `check-execute`'s 60 s cap alone (see 1.1); the runner reported it as `FAIL the run took more than 60 seconds`.

## 2.1 The "before" profile (D1)

Two full `check-all` runs on the merged base (`evidence/before-1.txt`, `evidence/before-2.txt`), all eight checkers in parallel on 4 cores. Host load average at start: 3.3 and 3.3 (other sessions share the host throughout, so the figures include contention). Whole-run wall time: 343.0 s and 305.0 s (best 305.0 s). Per-checker best of two: actions 304.9, session 243.1, records 174.9, interface 139.8, execute 134.2 (exits 1 on its 60 s cap only), framework 4.8, server 1.3, trace 1.5. Group times are seconds since the checker's previous result line, so they include the contention of the parallel run; the best of the two runs is shown.

**The six named groups, resolved by name after the merge (numbers unchanged by C5):** `check-session` 21 (reviewer-dispatch collects, 66.0 s), `check-records` 8 (sequence status replay, 88.5 s), `check-interface` 7 (send, wait, close, branch…, 54.2 s), `check-actions` 7 (change.propose's route, 44.9 s), 14 (the trial, 30.5 s), 16 (the route kinds, 23.7 s).

**Rework set (the six plus every other group of 15 s or more):** `check-session` 12 (the 50-start check, 90.9 s, not a named group), `check-execute` 13 (42.0), 11 (28.0), 5 (16.8), 6 (15.1); `check-records` 10 (38.0), 13 (18.4); `check-actions` 26 (37.2), 5 (20.1), 3 (19.5), 28 (16.7), 23 (16.5); `check-interface` 2 (26.9), 4 (25.0). Twenty groups in all.

All groups with a time of 5 s or more, best of two:

| Checker | Group | Best-of-two s | Name |
|---|---|---|---|
| session | 12 | 90.9 | the 50-start check: ten pairs of claimants (a route, a nested call and a change target aga |
| records | 8 | 88.5 | sequence status replay: roadmap action-framework at 001383614 (B1, B1b, B3, C1 delivered;  |
| session | 21 | 66.0 | reviewer-dispatch collects: saved before the close, only between the markers; stalled and  |
| interface | 7 | 54.2 | send, wait (each result, two calls, the ceiling), close (each condition and result), branc |
| actions | 7 | 44.9 | change.propose's route: two commits, the became target filled, a second run, from either c |
| execute | 13 | 42.0 | the routes: tasks done (tasks-open, no-tests-entry; here continues to review.delivery; apa |
| records | 10 | 38.0 | follow-ups: add in a worktree, commit with commitFiles, list from main and a second clone, |
| actions | 26 | 37.2 | plan passed and hold: lines-open, no-approval, Osgk-Authority, the acceptance preview, apa |
| actions | 14 | 30.5 | the trial: an empty Self-check is refused, withdraw without its disposition is refused and |
| execute | 11 | 28.0 | execution-stop: sessions closed; a stopped unit's own edits discarded and nothing else; sh |
| interface | 2 | 26.9 | start: refusals, the corrected call, derived values, the packet, the order of effects, the |
| interface | 4 | 25.0 | return: each row of the table, across worktrees, to the starter, to another repository, th |
| actions | 16 | 23.7 | the route kinds: here, not-built, return, the effectively new path for both ledgers, owner |
| actions | 5 | 20.1 | a route: one commit for each route kind, trailers, Osgk-Writes, the fill, no draft no comm |
| actions | 3 | 19.5 | the card: run block, open items on a first run and a re-entry, fact slots, one-line and fu |
| records | 13 | 18.4 | ledger query: target resolution, both ledgers, --at, the order rule (G14), the seven queri |
| execute | 5 | 16.8 | change.execute admission: no-change, no-plan-passed, plan-moved, preflight-failed, status- |
| actions | 28 | 16.7 | B2 change.propose case 1–3 and B2 change.write case 1–3: the start pastes the open items,  |
| actions | 23 | 16.5 | plan written: meaning-edited and each readiness failure refused with nothing committed; a  |
| execute | 6 | 15.1 | the run block: the re-entry reading for each state; the tasks' notes; the chain, plan.prog |
| actions | 4 | 14.8 | delivery: parts within limits, part lines, rejoined byte for byte, no rule split; pi/sessi |
| session | 23 | 14.0 | start --from-follow-up: its refusals, a new idea, an entry action not built, one session s |
| actions | 25 | 13.0 | review.planning start: no-plan, no-readiness, plan-moved, dirty-worktree; a drafted review |
| execute | 12 | 12.5 | review.delivery: no-delivery, tasks-open, delivery-moved, dirty-worktree refused with noth |
| interface | 1 | 9.7 | usage and help: model-roles and session |
| session | 8 | 9.1 | test-env: the three commits, its own checks, the same ids in another folder, the refusals, |
| interface | 3 | 9.0 | start: a hung, killed or noisy launch, uncertain with the marker, two attempts at most |
| actions | 27 | 8.8 | the handoffs: findings and blocked stop not-built at review.dispose; a planner elsewhere t |
| session | 18 | 7.9 | replacing the caller: no mark after a refused or uncertain start; after a start, marked cl |
| actions | 9 | 7.1 | one whole pass: idea.intent, idea.research, idea.propose-sequence and change.propose on a  |
| execute | 9 | 6.5 | execute.worker apart: entries in the unit file, the return to change.execute; the record c |
| records | 15 | 6.0 | idea state: each row of D6 through the command, undetermined with its gap, the entries the |
| records | 14 | 5.7 | chain reader: idea records, change records, the approval commit, proposal and design with  |
| session | 3 | 5.7 | read and find against a stub paseo, fixture session files and a scratch repository: one pl |
| actions | 29 | 5.5 | the owner's direction: required from no label, written to the label and the first route co |
| records | 7 | 5.4 | publish retry: a rejected push is fetched, rebuilt and pushed without force; conflicts, ho |
| actions | 8 | 5.0 | the helpers: active-changes, project-context, active-change-paths, openspec-show, target-c |

## Task 2.2: claim inventory and measured cost cause (D1, D2)

Inventory of assertion sites per group before any rework: `evidence/inventory-before.json` (made with a one-off script that counts `expect(`, `p.push(`, `problems.push(`, `eq(`, `refused(` per group and hashes the text of every line holding a site). The same script is rerun after the rework and compared (task 6.2).

| Group | Sites | By form | Line hash | Measured cause (solo run, strace and CPU profile) |
|---|---|---|---|---|
| session 12 | 2 | p.push 1, expect 1 | 0230df54b6 | 1355 paseo-stub node starts, 132 claimant.cjs starts, 2363 git; 29 s of the profile is idle waiting |
| records 8 | 13 | problems.push 13 | 99d23d9df4 | 6595 git reads (rev-parse 2967, merge-base 1188, ls-tree 1175, for-each-ref 604) from the replay loop; scratchClone packs the 63 MiB repository (7 s) |
| session 21 | 13 | p.push 1, expect 12 | ab39dd5f18 | 24 s of 65 s reading the real ~/.pi/agent/sessions (PI_CODING_AGENT_SESSION_DIR not isolated); the rest 652 paseo-stub node starts + git |
| interface 7 | 28 | expect 28 | 5ddfc12675 | 491 paseo-stub/session.mjs node starts; sleep 0.25 polling loops and the 2 s poll in closeSelf |
| actions 7 | 27 | expect 27 | dd6471dbea | 2499 git (route reads), 34 openspec and 29 record.mjs node starts |
| execute 13 | 15 | p.push 2, expect 13 | a78a4dcdaf | 2188 git, 84 openspec node starts |
| records 10 | 65 | problems.push 16, eq 49 | 54edaca066 | 3872 git, 28% fixture building (rev-parse 1733, hash-object 1015) |
| actions 26 | 19 | p.push 1, expect 18 | eb4eb03817 | 4000 git reads, 201 openspec node starts |
| actions 14 | 21 | expect 21 | 9fcb3e86dd | 1345 git, 17 record.mjs node starts |
| execute 11 | 14 | expect 14 | 16a93f4a78 | not spawn-bound: 12 real `paseo inspect` node starts (about 1 s each) from the stop group closing/finding sessions, 12 s of user CPU |
| interface 2 | 27 | expect 27 | cb72d995be | 453 git, 33 session.mjs node starts |
| interface 4 | 21 | expect 21 | 1d162879de | 348 git, 17 session.mjs node starts |
| actions 16 | 24 | expect 24 | c4636b1a65 | 2336 git (route/settle), 26 record.mjs starts |
| actions 5 | 20 | expect 20 | 1790b7bf84 | 816 git, 17 record.mjs starts |
| actions 3 | 27 | p.push 1, expect 26 | 8c7fa25e83 | 1070 git, 22 stub openspec starts; per-spawn cost grows with parent memory (about 200 MB rss) |
| records 13 | 71 | problems.push 10, eq 44, refused 17 | 147b4cc579 | 2631 git, 7 ledger-query starts |
| execute 5 | 14 | expect 6, refused 8 | 18cd8535c6 | 766 git, 22 openspec starts |
| actions 28 | 20 | expect 20 | 8a7916f403 | 2009 git, 58 openspec starts |
| actions 23 | 11 | p.push 1, expect 4, refused 6 | a774a691fd | 1696 git, 86 openspec starts |
| execute 6 | 16 | expect 16 | c42c22bd0a | 932 git, 24 openspec starts |

Per-group times and spawn counts are in the profile table above; they come from each group run on its own with little else running, not from a time "alone" in the `check-execute` sense (see Task 8.3). Process spawns dominate every group (`spawnSync` is 85-99% of each CPU profile except session 12); a spawn costs about 2.8 ms from a small parent and 12 ms or more from a 200 MB parent.

`check-interface` group 9 before the rework: `evidence/group9-before.txt`: 106 captured operation outputs from 16 commands (`bin/model-roles.mjs` with no args, `--frob`, `--help`, `--profile`; `bin/osgk.mjs model-roles` and `session`; `bin/session.mjs` with no args, branch, close, find, frob, read, return, send, start, wait). The rework must keep these.

## Task 3.1: check-session

- Change: group 21's `begin` now sets `PI_CODING_AGENT_SESSION_DIR` to a folder inside the group's temporary folder. It had been scanning the real `~/.pi/agent/sessions` (24 s of 65 s). Group 21 went from about 61 s to 34.5 s solo. No assertion changed.
- Not reworked, with the reason: group 12 (55 s) is the 50-start race (10 pairs × 5 rounds of real concurrent processes, plus the bypassed copy that must show two winners). The concurrent real processes are the claim; shortening or faking them would weaken it. Its 29 s of idle is the rounds' own process waits.
- D3 templates for the repository fixture were not applied to group 21: fixture builds are 22% of its git calls and the profile shows the stub node starts, not the builds, dominate.
- Inventory: every group of every checker is identical to `evidence/inventory-before.json` (0 differences).
- `check-all session records:8` passes: `evidence/after-3.txt` (session 163.5 s vs 243.1 s before; records 8 passes). Host load during the run was about 3.

## Task 3.2: check-interface

- Tried: an `OSGK_CLOSE_POLL_MS` injection point in `session.mjs` (default 2000) and replacing the `sleep 0.25` loops in group 7 with 25 ms waits. Group 7 took 22.8 s with the change against 21.4 s without it: the polling is not the cause (the profile shows 491 stub/session node starts). The change was reverted; no production code was changed.
- Group 9's captured-output set is unchanged (nothing in `check-interface` was edited): 106 outputs from the same 16 commands.

## Tasks 4.1, 5.1, 5.2 and 6.1

- 4.1: `check-records` group 8 clones the repository with a local clone (hard-linked objects) instead of `--no-local`: 46.7 s → 36.8 s solo. The rest of the group is `sequence-status` replay reading git (6595 git calls), which is the claim, so it was not changed. Records 10 and 13 were not reworked (their fixture builds are 28% and 2% of their git calls).
- `check-all` starts `check-actions` and `check-execute` with `--jitless --no-expose-wasm` (not `check-server`, which needs WebAssembly for `fetch`, and not the CPU-bound checkers, where it measured no gain). Parent memory falls from about 210 MB to 130 MB and the forks it makes get cheaper: `check-actions` 16: 23.7 s → 16.1 s; 7: 26.2 s → 18.6 s; 3: 8.3 s → 5.7 s. No assertion changed.
- 5.1, 5.2: `README.md` has the `bin/check-all.mjs` row and the "Which checkers to run" rule; `docs/test-environment.md` §4 step 1 now runs `node bin/check-all.mjs`. `check-all framework` passes.
- 6.1 (two full runs on this 4-core host, shared with other sessions, load average 5–8 during the runs): wall 242.6 s and 237.9 s, against 305 s before. Per checker (second run): actions 237.8, session 198.8, records 163.0, interface 129.8, execute 95.9, framework 5.2, server 1.2, trace 1.4. Files: `evidence/after-full-1.txt`, `evidence/after-full-2.txt`.
  - **The 2-minute target is not met.** The full set costs about 10 minutes of CPU (5 min user, 4.7 min sys) even before contention, so four cores need 2.5 minutes at best.
  - `check-execute` still fails its own 60 s limit under this load (95.9 s; 62 s alone before any change). It passed its groups.
  - Slowest groups after the work (second run): session 12 (88.7 s), records 8 (75.8), interface 7 (53.1), records 10 (39.0), actions 7 (39.0), session 21 (32.5), execute 13 (31.6), actions 26 (25.8), execute 11 (22.7), interface 2 (22.5), interface 4 (22.1), actions 14 (20.9), records 13 (20.7), actions 16 (17.9).
  - Their causes are the process spawns recorded in 2.2: a node or git per case, whose count a faster fixture cannot reduce without moving cases from processes to in-process calls (D4). That needs the owner's approval of which cases may change form; I did not make those moves.
- 6.2: the claim inventory matches the before-inventory for every group of every checker (0 differences, rerun after the last edit). No process-to-function move was made. Group 9's captured-output set is unchanged because `check-interface` was not edited. The diff removes no assertion.

## Task 8.1: check-actions direct calls (D7)

- **Production change (export only, no behaviour change):** `bin/record.mjs` now exports `run(cmd, args, {env, cwd})`, returning `{status, stdout, stderr}`; the script runs it only when it is the entry point and prints the result and exits with the status (as before). `headerFromLabel` takes `env` (default `process.env`) and passes it to `currentState`. Run as a command, the output, stderr and exit codes are the same.
- **`check-actions` helper:** `nodeRun(..., {inProc: true})` calls `record.mjs`'s `run` in this process with the same cleaned env, working directory and arguments (it changes directory for the call and restores it), then applies the same Self-check fill.
- **Converted cases (record.mjs write no longer started; the claim is the route's or the record's logic, not the command's argv or exit code):**
  - group 7 (change.propose's route): all fixture and drafts writes through `rec`: the idea intent and ledger in `setup`, the origin entry and became disposition in `write`/`origin`/`disposition` (about 28 starts). Kept as a process: the disposition with no `target:` line (`nt`), the one process case of this group.
  - group 14 (the trial): `empty`, `filled` and the two fixture writes in `setup` (4 call sites). The first write of the group stays a process.
  - group 16 (the route kinds): the idea intent, the decision, the intent and the disposition writes (4 call sites). The first write of the group stays a process.
- **Not converted, with the reason:** group 26 starts no process from the checker; its cost is production's own reads (about 3800 `git` and 200 stub `openspec` starts inside the route and the preflight), which are the claim. Changing them would change production. Group 5 (14.8 s in the last run) is under the 15 s line.
- **Result (solo, same host, load noted 2.6–5):** group 7 19.0 s → 12.4 s, 14 9.3 s → 7.5 s, 16 15.3 s → 10.3 s (jitless as `check-all` runs it). Group 7 spawns: `record.mjs` 29 → 1.
- **Inventory:** `inventory.mjs` rerun against `inventory-before.json`: 0 differences in every group of every checker. No assertion removed or weakened (the diff is `nodeRun` call options and the helper).
- **Proof:** `node bin/check-all.mjs actions` passes, 159.6 s wall (was 237.8 s), 0 problems; `check-all framework` passes.

## Task 8.2: check-interface direct calls (D7)

- **Production change (export only):** `bin/session.mjs` exports `main` (it was a plain function the script calls only when it is the entry point). Nothing else changed.
- **`check-interface` helper:** `node(..., {inProc: true})` calls `main` in this process: it swaps `process.argv`, `process.env` (the same cleaned env a process would get), the working directory, `console.log`/`console.error` and `process.exit` (which throws), and restores all of them afterwards. Output and exit status are returned in the same shape and recorded into `OUTPUTS` exactly as a process call is, so group 9 sees them.
- **Which cases:** only groups 2, 4 and 7, only `bin/session.mjs`. The first call of each operation in a group still runs as a process (group 2: `start`; group 4: `return`; group 7: the first `send`, `wait`, `close`), so each command's own argv, exit code, stdout and stderr are still checked by a process case in every group. Converted: every other `start` call of group 2 (32 process starts became 0 beyond the first), every other `return` call of group 4 (16 became 0) and the other send/wait/close/branch calls of group 7 (16 starts became 2; measured `session.mjs` starts 33→1, 17→1, 19→3). Their claims are the operations' decisions, packets, queues and refusals, read from the output text and the stub's recorded calls, not process handling.
- **Not converted:** the detached `close-self` process and the stub `paseo` starts: group 7's remaining cost (430 stub starts, 17 s of its profile) is production's own `paseo` calls and the detached process, which are the claim. Group 3 (hung, killed or noisy launch) and groups 1, 5, 6, 8, 10 run as before.
- **Group 9:** `OUTPUTS` is 106 outputs from the same 16 commands as before (`evidence/group9-before.txt`; compared as the same sorted command list, equal), so the set did not shrink. Group 9 passes.
- **Result (solo with the profiling hook, load 3–5):** group 2 about 16 s → 8.0 s, group 4 about 15 s → 8.6 s, group 7 about 25 s → 21.0 s (`session.mjs` starts 33→1, 17→1, 19→3). `check-all interface`: 61.9 s wall, 0 problems (before: 129.8 s).
- **Inventory:** 0 differences against `inventory-before.json` for every group of every checker.

## Task 8.3: check-execute (D7, cause-targeted)

- **Group 11 was not spawn-bound by the checker; its cost was 12 real Paseo CLI calls.** `runStop` looks up a record file for each listed session that has none, through `readSession` and the default `paseo` command; the check passed `env = process.env`, so those 12 calls ran the real `paseo inspect` (about 1.7 s each, and against the real daemon). Fix, inside the check: the four `ES.runStop` calls of group 11 take `env: penv`, whose `OSGK_PASEO_CLI` is a two-line shell stand-in that exits 1 (what `paseo inspect` does for an unknown session). Same lookups, same results, no process other than the stand-in; group 11 21.1 s → 0.8 s solo. The stand-in is the check's own file in its temporary folder; no production file changed.
- **Group 13 not converted, with the reason:** the checker starts no process in it; its cost is the route's own reads inside production (2060 `git` and 84 fake-`openspec` starts), which are the claim. Changing them would change production.
- **The solo 60 s limit:** run alone, plainly, the checker is about 190 MB and every `git`/`node` it forks costs half again as much as from the 130 MB of a `--jitless --no-expose-wasm` run (group 13: 19.6 s plain, 13.3 s jitless; this is why `check-all` already starts it that way). `check-execute.mjs` now starts itself that way once when run without the flags (its own first statement; `check-all` passes the flags, so no extra start there). Nothing it checks changes.
- **Solo time (as `node bin/check-execute.mjs`, load average about 5 from other sessions):** before this task 75.7 s with the limit self-check failing (62.3 s on the base earlier, 75.7 s now under heavier load); after, 36.2 s, exit 0, "14 case groups, 0 problems". `check-all execute`: 35.2 s, 0 problems.
- **Inventory:** every group matches `inventory-before.json` in number, name and assertion counts; execute 11's line hash differs only because the four `ES.runStop` lines now begin `ES.runStop({env: penv, name: …` (a call option; every condition and message is unchanged; renamed as a line, not an assertion: 14 `expect` sites before and after).
- No process-to-function move was made in this task: group 11's lookups are the same lookups against a stand-in command.

## Task 8.4: the full set again (tasks 6.1 and 6.2 rerun)

- **Further conversion, once (D7):** `record.mjs write` calls of `check-actions` groups 5, 9, 17 and 29 now run in-process through `inProc` (the first write of each group stays a process; group 17's inline write and group 5's review write stay processes; group 4's write sits in a shared helper and stays a process). Group 10 (the record-header command's own claims) was left as processes. Not converted, each with its reason: `session` 12 (the 50-start race: the concurrent processes are the claim), `session` 21 and `actions` 26, `execute` 13, `records` 8 (spawns are production's own `paseo` stub, `git` and `openspec` reads inside the route, dispatch or replay), `records` 10 and 13 (the checker's process calls are the commands' own `--json` output: `follow-up list`, `sequence-status`, `ledger-query`), `interface` 7 (430 stub `paseo` starts and the detached `close-self`).
- **Two full runs, `node bin/check-all.mjs`** (host shared with other sessions, load average 3.8 then 7.2 at the start; `evidence/after-d7-1.txt`, `evidence/after-d7-2.txt`): wall **243.7 s** and **231.0 s**. User plus system CPU of the run 9.4 minutes (4 m 31 s user, 4 m 52 s system), so four cores need at least 2.4 minutes even with no other load.
  - Per checker (second run): actions 230.9, session 211.7, records 169.6, interface 134.1, execute 79.1, framework 5.3, server 1.6, trace 1.6. Before this change: 305.0 s wall (D1 profile); after the first execution: 242.6 s and 237.9 s.
  - **The 2-minute target is still not met.** The conversions cut solo costs (actions 7 19.0 → 12.4 s, 14 9.3 → 7.5 s, 16 15.3 → 10.3 s; interface 2 and 4 about 16 → 8 s; execute 11 21.1 → 0.8 s; `check-all actions` 237.8 → 159.6 s and `check-all interface` 129.8 → 61.9 s when run with little else on the host), but the full run is bound by total CPU shared across eight checkers on four cores plus other sessions' load, which a parallel start cannot reduce.
  - **`check-execute` fails its own 60 s limit under the parallel run** (69.2 s and 79.1 s; all 14 groups ok): its limit is stated "alone", and alone it takes 36.2 s (exit 0, task 8.3). The full `check-all` therefore exits 1 on that one line. Left as it is; this is for the planner (see below).
  - Remaining slow groups (second run, seconds since the checker's previous result line): session 12 92.3, records 8 80.3, interface 7 52.4, records 10 41.8, session 21 34.6, execute 13 33.7, actions 7 29.9, actions 26 28.3, interface 4 22.5, records 13 20.6, actions 16 20.1, interface 2 19.6, actions 14 16.9, actions 4 15.7. The causes are in 2.2 and above; none is a fixture or timer that a cheaper build removes.
- **6.2 (confirmation):** every D2 inventory matches `inventory-before.json` in group number, name and assertion count for all five checkers; the only differing line hash is execute 11 (the four `ES.runStop(` lines gained `env: penv`; 14 `expect` sites before and after). Every process-to-function move is listed above (Tasks 8.1, 8.2 and this task) with its reason; no assertion was removed or weakened; `check-interface` group 9's `OUTPUTS` is 106 from the same 16 commands as `evidence/group9-before.txt` (equal after the `session.mjs` conversion; the converted calls still record their output).
- **Production files touched (exports and parameters only):** `bin/record.mjs` (`run`, `env` option of `headerFromLabel`, main only as entry point) and `bin/session.mjs` (`export` on `main`). Both still behave identically as commands: every checker group that runs them as a process passes.
- **Escalation:** D7 allows one further conversion round and then the planner decides. Return to the planner with options: (a) accept the measured result and relax or restate the 2-minute target and the `check-execute` "alone" limit under the parallel run; (b) have `check-all` run `execute` alone before or after the parallel set, so its limit means what it says; (c) a plan that changes production reads (for example fewer `git` calls in the route) which this change's envelope excludes.

## Task 9.1: `check-execute` alone after the parallel set (D8)

- **Change:** `bin/check-all.mjs` starts `execute` only after every other selected checker has finished when it is in a run with others (`ALONE`); a run naming only `execute` is unchanged. The README bin-table row for `check-all.mjs` says so. No production file and no assertion changed.
- **Full run** (`node bin/check-all.mjs`, `evidence/after-d8.txt`; load average 0.7 at start, host otherwise quiet): exit 0, wall **224.1 s** (3 m 44 s; 305 s before this change), "no failures". Summary: actions 191.8, execute 32.3, framework 4.2, interface 87.3, records 129.7, server 1.4, session 171.7, trace 1.6 s. In the output every `execute` line follows every other checker's lines (see the line check below), and `execute` passed its own "alone in under 60 seconds" limit at 32.3 s.
- **D8 target:** passes, 224.1 s is within about 4–4.5 minutes, every check kept, per-group times reported.
- **Mistyped group:** `check-all framework execute:99` still reports "group 99 of execute printed no result line" and exits 1.
- **Line check:** all `execute` lines (189–203 of `after-d8.txt`) come after the last line of any other checker (188).
- **Targeted tests before the `execute:` commit:** the full `node bin/check-all.mjs` above (covers the changed runner and every checker), and the `execute:99` refusal run. `openspec validate --strict` passes.

## Review round 1 corrections (RF1, RF3, RF4, RF5, RF6)

- **RF1, task 7.1:** no merge with `main` happened after task 1.1 (the only merge on the branch is `e9539a5b6`, task 1.1), so there was nothing to rerun; 7.1 was ticked on that basis. `main` has since moved; Change Complete merges and checks it.
- **RF3:** `check-execute.mjs` restarts itself once under `--jitless --no-expose-wasm` when run without those flags. This is an implementation detail beyond the plan, inside the envelope: runtime flags only, no assertion changed. Its "alone under 60 s" proof (Task 8.3, 9.1) relies on it. The README row for `check-execute` now says so.
- **RF4:** `check-all` runs `actions` and `execute` with the same flags, which D5 did not list. A disclosed D5 deviation: no assertion changed, but a failure that only shows with JIT or Wasm enabled would not show in `check-all`. The README `check-all` row now says so.
- **RF5, limitation (Task 9.1):** the D8 proof is a single passing run on a quiet host (load 0.7). That satisfies 9.1, but the 305 s → 224 s comparison mixes the change with different host load, so it is not a clean measure of D8 alone.
- **RF6:** the "solo time" wording in Task 2.2 now says what it measures (each group alone on a lightly loaded host). RF2 was corrected in `design.md` by the planner.
- **Checks:** `node openspec-kit2/bin/check-all.mjs framework`: ok, no failures (2.2 s); `openspec validate speed-up-framework-test-scripts --strict`: valid.

## Completion

- **Accepted checkpoint A:** `dcb5aa024` (Change Review round 2 acceptance; owner "Accept and complete", 2026-11-24).
- **Target T:** `origin/main` = `3908fa9a9`.
- **Large tests:** none added under `tests/`; nothing disposed.
- **Origin item status:** standalone change; no-op. No roadmap write.
- **Practice archive:** `passed`, no paths; integrated pre-integration check `pass` (tree `542efef46`, `node scripts/pre-integration-check.mjs`, exit 0).
- **Archive:** `openspec-native.mjs archive --json --yes` succeeded (`skip_specs: true`, no spec change); post-archive `--compare-synced` `passed`.
- **Links:** the improvement disposition's destination and the proposal's packet-evidence link rewritten to the archived locations; both resolve.
- **Strategy:** no material roadmap consequence (standalone; the `action-framework` roadmap is unchanged).
