# Sanitized evidence: premature execution returns

## Source and limits

Read-only inspection of the four local Pi JSONL session files associated with one project worktree. References below are **record line numbers within the indicated session**, not public locators. Only user-facing turns were compared; no complete tool/event timeline or other worktree was audited. Raw session records contain private owner and project information and are not attached. Quotes are shortened and omit project identifiers and private locations. A terminal assistant message is observable; its underlying cause is not established by that fact alone.

- **Session A:** local session started 2026-09-28 14:32 UTC.
- **Session B:** started 2026-09-28 22:32 UTC; mainly plan review, not evidence of repeated execution stops.
- **Session C:** started 2026-09-28 22:51 UTC.
- **Session D:** started 2026-09-29 01:25 UTC; contains the owner's request to investigate and capture this defect.

## Observations

| Source records | Owner direction and observed return | What it supports |
| --- | --- | --- |
| A: 54, 87, 88, 135 | Owner requested execution through a genuine governed boundary. Agent later said it had **not reached a boundary** justifying a stop and had incorrectly treated a local-store limit as one. | A task-specific limit had been generalized to all execution, by the agent's own account. |
| A: 136, 179–182, 321 | Owner repeated authority to continue and challenged repeated stops. Agent acknowledged it had ended responses after small checkpoints and later returned while saying it had **not** reached completion or a genuine blocker. | Strong direct evidence of a premature user-facing return, without proving why the turn ended. |
| A: 322, 1554–1555, 1629–1630, 1755 | Owner again instructed the agent not to stop early. Agent reported committed local steps with delivery unfinished; further prompts were needed. | Intermediate checkpoints correlated with returns; individual permission and remaining-work conditions need closer review. |
| C: 4, 79–80, 744 | Owner requested execution; agent returned after a single local correction. On renewed instruction it completed more local work and returned at a checkpoint. | Continuation was possible after at least the first stop; the later stop needs separate scope and blocker assessment. |
| C: 755, 934–980 | Agent reported missing store evidence and later found or built further local candidate files after the owner redirected it. | A store or proof problem did not necessarily exhaust all safe local work. Later owner instructions changed the available route, so this is not proof that every earlier stop was invalid. |
| D: 4–10 | Initial capture request was answered with a demand for packet approval before the session records had been inspected. | Related process error, but not a Change Execute stop; do not count it as execution evidence. |

## Competing explanations to test

1. **Agent decision error:** It equated response, checkpoint, or subtask completion with completion of the full authorized action. This is supported by its own explanation in A: 179–181, but retrospective self-description is not root-cause proof.
2. **Blocker-scope error:** It treated a limitation on one workstream as blocking all safe work. A: 135 and 179 support this explanation for at least one episode.
3. **Harness or context interruption:** Pi turn termination, context pressure, or session presentation could contribute. This remains unproven without inspecting root event sequences and comparison runs. The four session files alone do not justify blaming Pi.
4. **Real governance boundary:** Some later turns may have needed owner decisions, external permission, or native proof. Test each against the approved sequence and safe alternatives instead of labeling all stops defective.

## Suggested verification

For representative stops, reconstruct the exact owner-authorized sequence, task ledger, remaining safe work, and root-session terminal events. Record whether the agent chose an end-of-turn response, a runtime forced termination occurred, or a genuine owner-only decision remained. Compare a task-specific blocker with a true global blocker and a routine checkpoint with completion. Sanitize and obtain separate authority before sharing any primary session material.
