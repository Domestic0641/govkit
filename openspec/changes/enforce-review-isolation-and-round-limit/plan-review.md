# Plan Review: enforce-review-isolation-and-round-limit

## Round 1

### Preflight

- **Reviewed checkpoint:** `2aeb5efe` on `change/enforce-review-isolation-and-round-limit`; trusted base `a66bf102` (`main`).
- **Provenance:** automatic, from Change Initiate in the same session.
- **Readiness:** strict validation passed; `isPlanningComplete: true`; ordinary preflight ready.
- **Practice archive:** `passed` against `main` at `a66bf102`; no paths or findings.
- **Round count:** no earlier rounds; this is round 1 of 3.
- **Coverage:** new (first complete plan).
- **Rigor:** Focused. The plan changes review gating, the review helper's refusal behaviour and workflow rules, and it plans paid live model runs.
- **Stage 1 mode:** isolated, local route, `plan-reviewer` role pair `claude-bridge/claude-opus-5-5` / `medium` (Model roles, `ask-on-escalation`, default tier).
- **Dispatch:** `session-handoff.mjs start --kind plan` at `41610656`. That commit adds only this Preflight section, so the plan content is the same as `2aeb5efe`. Result `completed` / `review-collected`. Session `dfbeefa2` was ended and archived, and the post-check `completed`. Requested and observed pair: `pi-reviewer`, `claude-bridge/claude-opus-5-5`, `medium`. Validation found no problems. Result: [`evidence/plan-review-round-1-stage-1.md`](evidence/plan-review-round-1-stage-1.md).
- **Dispatch note:** the tool call timed out at 120 s while the helper went on running in the background. The helper finished on its own. Nothing was dispatched again.

### Stage 2 dispositions

| Finding | Disposition | Reason |
|---|---|---|
| F1: guard refusals return the external-reviewer packet | Accepted, blocking | Confirmed in `review.mjs`: `result()` adds `externalReviewer` and the packet to every refusal. A refusal must not hand back the isolated review it refuses. |
| F2: round counting ignores separate counts and D3 adds an escalation limit | Accepted, blocking | `review-and-response.md` gives a Plan Review entered for a Change Review finding its own count. The owner asked only to rename the escalation bullet, not to add a limit. |
| F3: the stub doesn't cover other `start` forms and runs have no end point | Accepted | Without the fix, a run could start real sessions or fail for reasons outside the test. |
| F4: the role pair might need confirmation | Accepted as a clarification | `ask-on-escalation` launches the default-tier pair with no question. The design now says so. |
| Minor: "before every other check" | Accepted | Reworded to "every other review-helper check". |
| Minor: `review:` commit prefix | Recorded | `41610656` used `review:` in an automatic run, which Operations reserves for manual record-only review. That commit is kept as it is. Later commits in this run use `update:`. |
| Minor: recorded vs dispatched checkpoint | Recorded | Covered by the Dispatch line above. |
| Minor: `--request-file` path | No action | The guard still applies. |

All accepted corrections keep the confirmed protected meaning: the outcome, the three fixes, the left-out items, L1–L6 and the pass bar. **Route:** Change Update in this session, then a bounded Plan Review round 2.

### Change Update applied

Scope packet: base `41610656`. Changed files: `proposal.md` (What Changes 1–3, Automated Evidence 1), `design.md` (D1, D2, D3, Evidence design: stub, runs, verdicts), `tasks.md` (1.2), `specs/governed-review/spec.md` (refusal carries no packet; external scenario) and `specs/plan-review/spec.md` (current-count rule; Change Review-entry scenario in place of the escalation scenario). Strict validation passed and `git diff --check` is clean. No other surface is affected.

## Round 2

### Preflight

- **Reviewed checkpoint:** the `update:` commit that follows `41610656`, on the same branch. Baseline `41610656`.
- **Provenance:** automatic, from Change Update in the same session.
- **Round count:** round 2 of 3 in the current count.
- **Coverage:** bounded. Every changed surface and its direct effects are listed in the scope packet above.
- **Rigor:** Focused.
- **Stage 1 mode:** context-integrated. No reviewer is started.

### Stage 1

I checked each change against its finding:

- **F1.** D1 now returns `handoffResult(..., '')` with no packet or `externalReviewer`. The governed-review requirement, its external scenario and task 1.2's check match.
- **F2.**
  - Proposal item 2, D2's quoted text and the plan-review requirement all define the count as the standard's current count. Escalations keep their own rule.
  - D3 is a label only.
  - The new scenario covers the Change Review-entry case.
  - The change-review requirement already counts `findings.md` rounds, which matches the standard.
- **F3/F4.** The stub refuses and logs other `start` forms. The verdicts count only `start --kind`. Runs end at the Stage 2 route, and the pair needs no question.

Nothing contradicts the confirmed meaning, and no new defect was found. The practice archive still passes (re-run at this checkpoint before the handoff).

### Stage 2

- **Dispositions:** no findings.
- **Result:** the plan is stable at round 2.
- **Planning readiness:** complete. `isPlanningComplete` is true, strict validation passed, and the task ledger covers every proposal item and evidence obligation.
- **Execution permission:** Change Execute may start under the owner's planning approval. That approval covers the effect envelope and the live-run batch.
