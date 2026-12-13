# Live convergence trial

**Result: 0 of 3 counted runs (stopped at pilot after 2 setup fixes per `govkit/standards/live-check.md`).** Zero worker sessions were launched; zero counted runs; zero paid model spend.

## Pre-stated pass criteria

A counted run (1..3) passes only if all five hold within the 15-minute per-run / 60-minute total wall-clock cap:

1. **Terminal-host proof:** `govkit loop start demo` creates/uses a fresh scratch Paseo workspace and real Paseo terminal (`host.kind === "terminal"`), `terminalState` confirms `running`, and the terminal executes `govkit loop run demo` (`started: true`).
2. **Serial loop execution:** The loop dispatches two sequential mechanical tasks (`alpha.txt`, `beta.txt`) to real Paseo `pi` / `deepseek/deepseek-flash` (low effort) workers with stripped caller env (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) and private `TMPDIR` inside the disposable root, verifies each proof in code, and files settled evidence entries to `state: "finished"`.
3. **Recoverability:** Stopping the loop terminal (`stopTerminal`/`stopLoopHost`) and re-running `govkit loop run demo` reconciles cleanly without duplicate filing.
4. **Delivery convergence with evidence-only finding (`=review`):** Settling an `open` `touches: delivery` delivery-review finding as `accepted` without `--disposition` is refused; settling with `--disposition <id>=review` is accepted and routes back to `delivery-review`, which then passes.
5. **Boundary and teardown:** Zero files leak to system `/tmp` or outside the disposable root; `stopLoopHost`, `terminalState` (`gone`), workspace archival, project deletion, and scratch folder removal leave a clean host.

## Pilot attempts (at most 2 setup fixes)

All pilot attempts ran from the candidate worktree (`51f98f567` + Tasks 1–4 uncommitted delta) against Paseo `0.20.1` in a disposable checkout under `/home/ubuntu/govkit-live-trial-pilot-*` with private `TMPDIR` inside the disposable root and stripped caller env (`sessionEnv`).

| Attempt | Setup fix applied | Terminal host | Observation | Elapsed |
|---|---|---|---|---:|
| `pilot-1` | none (initial harness) | none | Failed before launch: `govkit init` is not a command; fixture needed orphan `records` branch and exact `route`/`finding settle` syntax. | 1 s |
| `pilot-2` | Setup fix 1 of 2 (orphan `records` branch + CLI args) | `6daf7545-2887-490a-b032-9c542f478662` (`running` -> `gone`) | Real Paseo terminal started and ran `govkit loop run demo` (`started: true`), then blocked `out-of-scope` on `.govkit/hand/loop-demo.json` because the disposable repo lacked `.gitignore` ignoring `.govkit/`. | 6 s |
| `pilot-3` | Setup fix 2 of 2 (add `.govkit/` to `.gitignore`) | `afdf2e71-9af3-4f85-8d1b-9bef494de677` (`running` -> `gone`) | Real Paseo terminal started and ran `govkit loop run demo` (`started: true`), then blocked `same-failure` on `not-started`: the fixture had not started `execute` (and lacked a `plan-review` pass so `next` was still `planning`). | 6 s |

Per `govkit/standards/live-check.md` rule 3 ("At most two setup fixes. If the run still does not reach the moment, stop and report"), the trial stopped after `pilot-3` without launching the 3 counted runs.

## Counted runs

- **0 of 3 counted runs executed.** Serial worker execution, mid-run crash recovery, and end-to-end delivery convergence with `=review` were not reached in this trial because the fixture setup did not reach worker dispatch within the 2-setup-fix cap.

## Terminal-host, boundary, and teardown verification

- **Terminal-host proof (live on Paseo `0.20.1`):** Confirmed in both `pilot-2` and `pilot-3`. `govkit loop start demo` created a fresh scratch Paseo workspace and real Paseo terminal (`loop · demo`), `terminalState` returned `running`, the terminal executed `govkit loop run demo` (`started: true`), and `stopLoopHost` terminated it with `terminalState` returning `gone` (`not listed`).
- **Boundary checks:** Every pilot ran with `sessionEnv(process.env)` (stripping `PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*`) and `TMPDIR` inside `<scratchRoot>/tmp`. Before/after snapshots of `/tmp` showed `0` leaked files on every attempt.
- **Teardown verification:** After every attempt, trial-created terminals were confirmed `gone`, scratch Paseo workspaces were archived (`1` each in `pilot-2` and `pilot-3`), scratch Paseo projects were deleted (`1` each), and `/home/ubuntu/govkit-live-trial-pilot-*` was removed and confirmed absent. Final host check confirmed `0` leftover scratch directories and `0` `loop · demo` terminals. No raw transcripts were kept.
