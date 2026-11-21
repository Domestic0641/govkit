# Findings: planner-return-delivery

## Change Review round 1

### Preflight

- **Provenance:** automatic. The executor returned the delivery to this planner (Paseo agent 576d123f) through the return route.
- **Delivery checkpoint:** `6a1e3f979`. Baseline: `6d430f1c0`, the stable plan. Worktree clean on `change/planner-return-delivery`.
- **Coverage / rigor:** `new` (first complete delivery) / Focused. Stage 1 was isolated.
- **Reviewer:** session `c2eaa49b-f064-4e98-89fb-a4324cf85a30`, `pi-reviewer` `claude-bridge/claude-opus-5-5` / low. Requested matches observed; post-check `completed`.
- **Note:** the first `start` call was refused for a missing `--baseline` (`review-identity-missing`). It was corrected and rerun; that is not a setup failure.

### Stage 1 findings

These are summarized from the reviewer's return.

1. **A crashed waiter writes an incomplete result.** The top-level `catch` in `deferred-return.mjs` writes `planner-wait-failed` / `waiter-crashed`. That result has no `manualHandoff`, no `plannerId` or `deadline`, and no change-route `fallbackLaunch`. `packet.txt` and `job.json` are left behind, and no test covers it.
2. **The operation-list sentence is now wrong.** `harness-workspaces.md` line 764 still says "`mark-planner` labels only the calling agent". `--work-id … --replace` now overwrites other agents' registrations. The Documentation Plan said "no change" for this paragraph.
3. **The stale-`waiting` recovery can't be followed.** The recovery sentence in "Queued delivery" says to relay the packet by hand, but does not name `packet.txt`. A `waiting` result has no `manualHandoff`.
4. **E5 is not met.** `./osgk-test --integration` exited 1: 12 `agent-action-runtime*` files fail on import because `@earendil-works/pi-coding-agent` is missing from the worktree, and the lane ran 173 s against a 120 s budget. Task 4.1 is ticked anyway.
5. **The waiter holds the lock after sending.** It keeps the lock for up to 10 s, until the planner shows as busy. The design says to release it right after the send.

The reviewer also made three minor observations: the recheck doesn't repeat the sender check; `EPERM` counts as alive; and a library caller that passes no argv silently gets no fallback. The reviewer's limitations: the CLI parsing and the test diff were not read line by line, no commands were run, and E6 was not independently verified.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
| --- | --- | --- | --- |
| 1 | Accepted. The design requires `manualHandoff` on every finish except `returned`, and a change-route fallback for `planner-wait-failed`. | Implementation defect within the plan | Change Execute |
| 2 | Accepted. The Documentation Plan wrongly excluded the operation-list paragraph. | Plan defect, within protected meaning | Plan Review Stage 2 → Change Update (bounded, this session) → Change Execute |
| 3 | Accepted. Name `packet.txt` in the recovery sentence, as design Risks says. | Implementation (documentation) defect within the plan | Change Execute |
| 4 | Accepted as an open proof obligation, not a pass. | Evidence gap | Change Execute: run the full suite where `@earendil-works/pi-coding-agent` resolves (install or link it for the worktree with no change to tracked files, or run the affected files from a checkout where it resolves) and record the result; measure what the new tests add to the lane time and record it; untick 4.1 until the run passes or the remaining failures are shown to be environmental with the same failures on `main` |
| 5 | Accepted as a refinement within the plan. Holding the lock until the send shows as a running turn serves Decision 2's "one delivery at a time per planner" (owner decision Q1). The 10 s limit and its residual risk (two turns queued, not a duplicate) are recorded in `evidence.md`. | Necessary complexity | None |
| Minor observations | Noted; no correction. The library-caller case without argv gets one documenting comment in code with the F1 correction. | Nonblocking | Change Execute (comment only) |

Stability: delivery is **not accepted**. Corrections route as above. Coverage of the returned delivery: `bounded`.

## Change Review round 2

- **Provenance:** automatic return from Change Execute (session bd8cd2f3). Delivery `68dae4314`, base `7d1c6a80f`. Worktree clean.
- **Coverage / rigor:** `bounded` / Focused. Stage 1 context-integrated (no helper call).
- **Stage 1:** read the diff for tasks 5.1–5.3 and the 5.4–5.5 evidence.
  - F1 fixed: crashes after reading `job.json` go through `finish` with `manualHandoff`, `plannerId`, `startedAt`, `deadline` and the change-route fallback; the planner lock is still released by its `finally`. New crash test present.
  - F2 and F3 fixed as the plan says.
  - F4 closed: `./osgk-test --integration` exit 0 with ignored `node_modules` linked; lane 165.3 s over its 120 s budget, new tests about 0.33 s of it. The budget overrun is left for Change Complete's pre-integration check.
  - Independently rerun here: `node --test tests/session-handoff.test.mjs` 156 pass, 0 fail; strict validation valid.
  - Nonblocking: `startDeferredReturn`'s body was reindented with no logic change.
- **Stage 2:** stable. No new findings. E1–E6 supported within tested conditions; limitations as recorded (change route and the real fallback rerun proved by unit tests only; E6 live on the work route).
- **Human Acceptance:** none planned; not applicable.
