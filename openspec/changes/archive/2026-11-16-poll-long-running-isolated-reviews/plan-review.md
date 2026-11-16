# Plan Review

## Round 1

- **Entry:** automatic, from Change Initiate.
- **Checkpoint:** `change/poll-long-running-isolated-reviews@625590a8` (reviewed), base `3cbdd96e`.
- **Readiness:** `isPlanningComplete: true`; strict validation passes.
- **Practice archive:** first run `specs-invalid` (requirement text over 500
  characters in the modified "The local reviewer runs one bounded session").
  Corrected before review by moving the polling rule into the new requirement
  "A running local review is polled until it ends" (commit `be539816e`).
  Rerun: `passed`.
- **Coverage:** new. **Rigor:** Focused (helper code, review behaviour, agent
  instructions). **Stage 1:** isolated, local `pi-reviewer`, plan-reviewer
  role default pair `claude-bridge/claude-opus-5-5` / medium (model-role,
  ask-on-escalation).

### Stage 1 result

Isolated local reviewer, completed `review-collected`, no validation problems.
Requested `claude-bridge/claude-opus-5-5` / medium. Label
`paseo-session: contained (pi-reviewer)`; post-check passed. Nine findings
(F1–F9) and limitations; the full text is in the helper output of this
session.

### Stage 2 dispositions

All corrections preserve the confirmed outcome, boundaries and acceptance
approach; none changes the effect envelope. Correction class: within protected
meaning. Route: Change Update in this session. Expected coverage: `bounded`.

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 stall rule could end reviews before 600 s; progress signal unverified | Accepted | No-progress stall applies only after 600 s (never inside `start`); Task 1.1 selects a `paseo logs` filter that grows with tool calls; 5 min recorded as a chosen bound |
| F2 `start` could exceed 660 s | Accepted | `FINISH_RESERVE_SECONDS = 45`; each call's budget counted from its own start (`start` from before launch); clock test |
| F3 worktree edits between polls fail the post-check | Accepted | D6 instruction not to change the worktree until the final result; risk and test |
| F4 poll result cannot match `start`'s shape | Accepted | State saves frozen packet, selection, attempts, admission, needsPublication; packet never rebuilt; equality test with feedback |
| F5 idle-without-result inconsistency | Accepted | Stays `review-result-unlocated` (`refused`) as today; proposal and spec aligned |
| F6 limits and cleanup need a poll | Accepted | Scenario reworded to "a call at or after 60 minutes"; abandoned state/diff deleted by later calls; running reviewer recorded as limitation |
| F7 Pi timeout guidance says never rerun | Accepted | `osgk-native-timeout` text gains the `review-poll` exception (Task 3.3) |
| F8 CLI wiring and path safety | Accepted | D5 names `FLAGS`, `labelOf`, routing before `paseo-start-only`; `--session` format check (`review-session-invalid`) |
| F9 documentation inconsistencies | Accepted | Impact list fixed; Task 3.2 check points at both tasks; D6 copies declared intentional |

Reviewer limitation on the checkpoint mismatch: the record named the
pre-record commit; corrected above to the reviewed commit `625590a8`.

## Round 2

- **Entry:** automatic, Change Update return. **Coverage:** bounded.
  **Rigor:** Verification, context-integrated Stage 1 in this session.
- **Checked:** each F1–F9 correction is present in design, spec, proposal and
  tasks with its proof; one leftover "600 s budget" in Task 2.1 aligned with
  D1. Strict validation passes; `isPlanningComplete: true`; practice archive
  `passed`. Effect envelope unchanged.
- **Result:** no remaining findings. Plan **stable**.
