# Change Review Findings

## Preflight

- **Entry provenance:** Automatic handoff from Change Execute after all 11 tracked tasks completed.
- **Target:** `preserve-confirmation-state-and-trust-diagnostics`.
- **Delivery checkpoint:** `fff4fe423dc85c307693108d9ffa3d3682922dba` (`execute: preserve confirmation state and trust diagnostics`).
- **Placement:** Canonical branch `change/preserve-confirmation-state-and-trust-diagnostics` in its unique Paseo worktree; startup cwd and `PASEO_AGENT_CWD` match; worktree clean.
- **Runtime and readiness:** OpenSpec 1.14.1 preflight healthy; planning complete; Apply reports `all_done`, 11/11; `piTrust.status` is `trusted` for the current worktree.
- **Scope packet:** Runtime refusal handling and determination supersession; new read-only Pi trust lookup; confirmation and workspace trust diagnostics; provisioning guidance; generated action view; affected native, workspace, trust, distribution and documentation tests; change tasks and evidence.
- **Evidence dependencies:** Reviewed proposal, design, delta specifications, tasks, Plan Review Rounds 1–2, `evidence.md`, delivery tree at the checkpoint, and the full affected-suite results recorded there.
- **Overlap:** Delivery is frozen at the clean checkpoint. No inseparable worktree overlap was observed; sibling worktrees remain separate. Review must reassess any changed dependency before relying on its evidence.
- **Coverage:** `new` — first complete implementation of the reviewed plan.
- **Stage 1 selection:** Isolated read-only Stage 1, required for automatic new coverage.
- **Move reason:** The Execute session cannot perform isolated Stage 1 itself. A fresh planner session must consume this record, dispatch the contained reviewer, and preside over Stage 2. No implementation, planning, acceptance or publication authority transfers with this record.

## Stage 1 route

- **Owner override:** The presiding planner session was launched for this review. It prepared the always-ask launch statement for a contained `pi-reviewer`. The owner answered "no you ARE the review session." Isolated Stage 1 was therefore **waived** and not passed. Stage 1 ran context-integrated in this fresh presiding session. No contained reviewer was dispatched.
- **Risk of the waiver:** No independent second context; reviewer and presiding judgement are the same session. This is partly mitigated because this session did not take part in planning or execution.

## Stage 1 — findings

Baseline `58ef2d3d` (Plan Review round 2) → delivery `fff4fe42`. Compared against the proposal, design D1–D5, both delta specifications, tasks and evidence.

- **CR-1 (nonblocking, limitation):** D2's historical `osgk-context-binding-changed` throw was not reproduced. The fix clears `historyUncertain` for recorded pre-model determinations, which is plausible but not proven to be the historical cause. The spec scenario "Valid establish after a refusal survives" is met in the native fixture. Execute disclosed this truthfully. The residual risk is that the original live cause may recur. Disposition: accept as a disclosed limitation; reopen as a new improvement if it is observed again.
- **CR-2 (nonblocking, test strength):** The `pi-extension` fixture asserts `/active/u` on the projected text. This is weak, but the paired action-count and failure-marker assertions carry the protection. Disposition: no correction.
- **Conformance:** `TARGET_REFUSALS` holds exactly the five codes. The check runs only after session/tool-call/worktree/source correlation. The `invocation === null` and all other failure paths are unchanged. `pi-trust.mjs` is read-only and matches D3, including null-skip, closest-wins, missing-file and malformed→unknown. The `nativeContext` messages match D4, and the no-Pi message is byte-identical. `paseo-workspace.mjs` adds `piTrust` without changing status. The guide and harness standard match D5 and the Documentation Plan. `docs/testing.md` correctly needed no change.
- **Overbuild / complexity:** None found; the delivery is minimal for the plan.
- **skip_specs / deltas:** Deltas present, as planned. Both are ADDED requirements, with no archive-applicability conflict.
- **Tasks:** 11/11 complete per CLI.

## Stage 2

Both items are nonblocking and accepted without correction. No implementation, plan or roadmap correction is routed. Delivery is stable and acceptance-ready. Human Acceptance 1 is pending.

### Owner-requested live checks

The owner required live tests wherever agent judgement is involved; see `evidence.md` "Live checks". Live runs reproduced the refusal state loss on pre-fix code, and the fix removes it. A live agent diagnosed missing and declined trust correctly and handled provisioning guidance as specified. No new defects. CR-1 is unchanged: `osgk-context-binding-changed` did not reproduce live, even on pre-fix code. Minor note CR-3 (nonblocking): in the decline case the agent recommended allowing trust instead of asking whether to; no correction. During the review the branch tip moved to `2a5e78ad` by an unrelated `main` merge (`update-default-model-roles`) that touches no reviewed surface.

## Human Acceptance

- **Human Acceptance 1: accepted** by the owner ("Okay, I accept. Please approve HA and then complete."), after the live checks and the explanation of risk. CR-1 is accepted as a known limitation: if `osgk-context-binding-changed` recurs, capture that session's history as a new improvement. CR-2 and CR-3 are nonblocking, with no correction.
