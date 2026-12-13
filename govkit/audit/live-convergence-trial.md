# Live convergence trial

**Result: 2 of 3 counted runs passed end-to-end.** All 3 counted runs verified real Paseo terminal-host execution (`startTerminal`, `terminalState`, `stopLoopHost`/`stopTerminal`), idempotent loop recoverability, private `TMPDIR` boundary isolation, and clean teardown. Run 1 blocked on Task 2 due to `dirty-workspace` on `a.txt` after Task 1 passed (kept as a counted failure per `govkit/standards/live-check.md`, not rerun); Runs 2 and 3 completed both serial tasks and converged end-to-end through an evidence-only `delivery-review` finding (`=review`).

## Candidate and envelope

- **Candidate:** commit `356adcc9c` on branch `live-convergence` (copied `govkit/` into each disposable scratch worktree).
- **Host and launcher:** Paseo `0.20.1` on Linux; worker profile `cheap-executor` resolved to `pi` / `deepseek/deepseek-flash` (`low` effort) via host `antigravity` profile set.
- **Approved envelope:** 1 pilot (at most 2 setup fixes per `govkit/standards/live-check.md`) + 3 counted runs in disposable git checkouts outside this repository (`/home/ubuntu/Dev/.govkit-live-trial-*`), 15-minute per-run / 60-minute total wall-clock cap, private `TMPDIR` inside each disposable root, and stripped caller env (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*` removed via `sessionEnv`). Total wall-clock elapsed across the 3 counted runs: 144 seconds.

## Pre-stated pass criteria

1. **Terminal host & workspace isolation:** `ensureWorkspace` creates a fresh scratch Paseo workspace; `govkit loop start` launches a real Paseo terminal (`host.kind === "terminal"`); `terminalState` confirms `running`; `stopLoopHost` + `terminalState` confirms `gone`.
2. **Serial loop execution:** `govkit loop start` / `loop run` executes two mechanical tasks (`a.txt`, `b.txt`) serially on real Paseo workers, verifies each task's proof in code against the uncommitted worktree, files evidence, and finishes with `state: "finished"` (`2 of 2`).
3. **Recoverability:** Re-invoking `govkit loop run` against the durable loop record adopts the record idempotently (exit 0, no duplicate evidence or state corruption).
4. **Delivery convergence with `=review`:** After `route execute <plan> delivered`, a `delivery-review` finding with `touches: delivery` is settled as `accepted`; `route planning <plan> "delivery corrected"` without `--disposition` is refused; routing with `--disposition <line>=review` succeeds; re-verification in `delivery-review` passes.
5. **Boundary and teardown:** Zero agent/govkit files leaked to system `/tmp` or outside the disposable root; all scratch terminals, agents, workspaces, and folders are removed and verified absent.

## Pilot outcome (not counted)

- **Pilot 1 (`pilot`, 22s):** Verified real Paseo workspace (`wks_8f2ee3baed64197e`), real Paseo terminal (`901ac428-b042-4b5e-b67f-941f4cf882ee`, `running` → `gone`), Task 1 pass, and recoverability. Blocked on Task 2 (`dirty-workspace: src/`) because `src/` was an untracked directory and `git status --porcelain` without `-uall` collapsed `src/a.txt` to `src/`.
  - **Setup fix 1:** Changed the scratch plan's two files from `src/a.txt`/`src/b.txt` to root-level `a.txt`/`b.txt` so the trial exercises the full 2-task serial loop and delivery convergence (the `git status --porcelain` untracked-directory collapse is recorded as a follow-up).
- **Pilot 2 (`pilot-2`, 64s):** Reached `loopState: "finished"` (`2 of 2` tasks passed), verified real terminal host (`f10ce876-fe39-4cca-aed6-4fb716a3a26a`), recoverability, and refusal of unmapped `accepted` delivery finding. Harness called `route planning p1 corrected` instead of `route planning p1 "delivery corrected"`.
  - **Setup fix 2:** Updated the harness command to `route planning p1 "delivery corrected"`.

## Counted runs (2 of 3 passed)

| Run | Workspace / Terminal | Elapsed | Loop state | Tasks | Recoverability | `=review` convergence | Agent `/tmp` leaks | Teardown |
|---|---|---:|---|---|---|---|---:|---|
| `run-1` | `wks_b07fdc2965e47abd` / `dfdb0a9e-7a41-4ed8-807e-1afb0c625aa8` | 61s | `blocked` (`dirty-workspace` on `a.txt` at Task 2) | 1 of 2 | Passed | Not reached | 0 | Clean |
| `run-2` | `wks_cab86d15645793cf` / `02ccb056-37ee-4b1a-86c2-6db70ad451bc` | 42s | `finished` | 2 of 2 | Passed | Refused unmapped; `=review` accepted; `passed` | 0 | Clean |
| `run-3` | `wks_70e5eacf2d3d6f65` / `3f7a1277-4140-4e67-973a-1b351541d5e6` | 41s | `finished` | 2 of 2 | Passed | Refused unmapped; `=review` accepted; `passed` | 0 | Clean |

## Boundary and teardown verification

- **Environment & `TMPDIR`:** Every scratch `govkit` and terminal invocation ran with `sessionEnv(process.env)` (`PASEO_AGENT_ID`, `PASEO_WORKSPACE_ID`, `PI_*` stripped) and `TMPDIR`/`TMP`/`TEMP` set to `<disposable-root>/tmp`.
- **System `/tmp` check:** Diffing `/tmp` before and after each run showed **0** agent- or govkit-created files in `/tmp`. The Paseo daemon itself created `paseo-pi-extension-*` directories in `/tmp` (inherited from the daemon's own environment, outside govkit's child env).
- **Teardown verification:** After each run, `stopLoopHost` + `terminalState` confirmed `gone`, scratch agents and workspaces were archived, and `<disposable-root>` was removed. A final host-wide check also archived the 5 secondary workspaces created by `ensureWorkspace` inside the scratch worktrees and confirmed:
  - `ls -d /home/ubuntu/Dev/.govkit-live-trial-*` → none present
  - `paseo terminal ls --all --json | grep -c "live-trial"` → `0`
  - `paseo workspace ls --json | grep -c "live-trial"` → `0`
- **No raw transcripts** are retained in this record.
