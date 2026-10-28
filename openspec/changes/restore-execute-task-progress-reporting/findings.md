# Change Review findings

## Round 1 (automatic, delivery from Change Execute)

**Preflight.**
- **Provenance:** `automatic`, via the planner return route from executor `7a658c5`.
- **Delivery:** baseline `367c7b7a`, delivered tip `30621967` (C = `26efac6e`, then records `549a40fa` and `30621967`). Branch `change/restore-execute-task-progress-reporting`, clean worktree.
- **Coverage:** `new`. **Rigor:** Focused. **Round:** 1 of the current count.

**Stage 1 (isolated).** `paseo-session: contained (pi-reviewer)`.
- **Model:** `claude-bridge/claude-opus-5-5`, observed at low reasoning.
- **Post-check:** completed. Limitation: the post-check cannot detect pushes or external writes.
- **Result:** usable. Four findings.

**Presiding check.** I read the raw A2 transcript (`~/.cache/osgk-evidence/.../live/A/2/session`). The executor read the full skill, including `## Report every task`, and then ran every task as a chain of tool calls with no text in between. Its only text came after task 1.3. The rule was received but not acted on while the work was under way.

**Stage 2.**

| Finding | Disposition | Route |
| --- | --- | --- |
| F1: 0/3 A runs pass; the objective is unmet. | Accepted, blocking. | Plan correction: strengthen D1 so each task's start line is written in the same response as the task's first tool call, and each completion line in the same response as the tick. Change Update → Plan Review → a new executor, with a fresh A comparison. This needs more paid sessions than the approved envelope (9, of which 7 are used), so it is a protected-meaning change and needs the owner's decision. |
| F2: ticked tasks hide the failure. | Accepted. | The delivery is recorded as not meeting its objective. It is not presented for acceptance. |
| F3: `score.py` tick detection is unreliable. | Accepted, nonblocking. | Tighten the tick detection in the corrective rerun. |
| F4: the setup wrapper replaced the separate stub. | Accepted as an equivalent, disclosed deviation. | None. |

**Status:** stopped for an owner decision (see the Change Review response for this round).

## Round 2 (automatic, delivery of the D4 correction; count started by owner "Approve" after round 1)

**Preflight.**
- **Delivery:** C2 `f3e93fbc`, records `7731bd78`. Clean worktree.
- **Coverage:** `bounded`, so Stage 1 ran context-integrated. **Round:** 1 of the new count.

**Stage 1.** I read `evidence.md` § 4 and the raw A2/1 transcript.
- The executor wrote a few narration sentences ("Recording the proof…") but no start lines.
- It ran tasks 1.1–1.3 in one chain of tool calls and posted only `✓ 1.3`. That confirms the 0/3 result.
- Automated Evidence 1 and the preserve claims hold.
- Budget: 11 of 15 sessions used.

**Finding R2-F1 (blocking):** two attempts at skill wording (D1 and D4) did not make Sonnet 5.5 report per task. Lines went up slightly, from 3 to 4–5 across the runs, but no run met the pass bar.

**Stage 2.** A third wording-only attempt is not recommended: two attempts have failed, and the executor's option (c) is the same kind of fix. Any of the remaining routes either changes the confirmed plan's rejected-options boundary or accepts an unmet requirement, so each needs the owner. Stopped for an owner decision.

## Round 3 (automatic, delivery of D5 and D6; count started by owner "Approve 2")

**Preflight.**
- **Delivery:** C3 `bc32c597`, records `186ff2fa`. Clean worktree.
- **Coverage:** `bounded`, so Stage 1 ran context-integrated. **Round:** 1 of the new count.

**Stage 1.** I read `evidence.md` § 5.
- Automated Evidence 1 passes, including session-handoff 66/66.
- The diff stays within the approved files, and the preserve claims hold.
- Budget: 12 of 17 sessions used.

**Finding R3-F1 (blocking for the pass bar):** A3 passed 1 of 3 runs. D6, the plain prompt with no packet, posted 5 of 6 lines without the packet line. With one run per arm, the packet line shows no clear benefit over the D4 skill wording alone. The handoff text does not suppress reporting.

**Stage 2.**
- Across the after-fix arms, compliance improved from B (none) to A3 (1 of 3 full passes), but no arm is reliable.
- The D5 packet line costs a spec exception with no demonstrated effect.
- Any route needs the owner: accept the partial result, revert D5, or stop.

Stopped for an owner decision.

## Round 4 (automatic, delivery of D7; count started by owner "1")

**Preflight.**
- **Delivery:** `f9d0377c`, then `5a060459`. Clean worktree.
- **Coverage:** `bounded`, so Stage 1 ran context-integrated.

**Stage 1.** I reverified the delivery myself.
- The diff from `e6a6fea9` outside this change lists only the skill file (41+/16−).
- Strict validation passed with `skip_specs`.
- `./osgk-test` 118/118.
- `evidence.md` § 6 records the accepted limitation with every arm's results.

No new finding.

**Stage 2.**
- **Earlier findings:** R1-F1, R2-F1 and R3-F1 are closed by the owner's accepted limitation (D7). F3 was fixed in 4.4. F4 is an accepted deviation.
- **Acceptance readiness:** Automated Evidence 1 passed. Manual Check 1 failed its pass bar, and the owner accepted that. Human Acceptance 1 is pending.
