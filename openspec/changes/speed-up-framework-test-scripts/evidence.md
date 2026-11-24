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

Solo time and spawn counts for each group are in the profile table above. Process spawns dominate every group (`spawnSync` is 85-99% of each CPU profile except session 12); a spawn costs about 2.8 ms from a small parent and 12 ms or more from a 200 MB parent.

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
