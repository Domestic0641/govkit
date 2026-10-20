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

### Owner feedback after round 2

The owner said: "and make sure the new cli command fails friendly so the agent can recover".

- **Stage 2 disposition:** accepted. It is owner-directed and adds to the guard's refusal behaviour. The outcome and the other fixes don't change.
- **Route:** Change Update in this session, then a bounded round 3.

### Change Update applied

Scope packet: base `a4b94a34`. Changed files:

- `proposal.md`: What Changes 1, Automated Evidence 1.
- `design.md`: D1, the "Friendly failure" paragraph with each refusal's `received`, `accepted` and `recovery`.
- `tasks.md`: 1.2, 1.3.
- `specs/governed-review/spec.md`: the refusal-content clause and the "Refusal tells the agent how to recover" scenario.

Strict validation passed and `git diff --check` is clean.

## Round 3

### Preflight

- **Reviewed checkpoint:** the `update:` commit that follows `a4b94a34`. Baseline `a4b94a34`.
- **Provenance:** automatic, from Change Update.
- **Round count:** round 3 of 3 in the current count, the last round within the limit.
- **Coverage:** bounded.
- **Rigor:** Focused.
- **Stage 1 mode:** context-integrated. No reviewer is started.

### Stage 1

- The recovery text agrees with D2's dispatch rule: never restate coverage, and stop for the owner at the limit.
- An unknown coverage value is routed to the guard, which is consistent with D1 placing the guard first.
- The tasks check the new fields.
- Refusals still carry no packet, so F1 still holds.

No new defect.

### Stage 2

- **Dispositions:** no findings.
- **Result:** the plan is stable at round 3. Any further correction would need an owner decision.

## Execute escalation E1: Scratch trust prerequisite conflict

This section is a Change Execute escalation. It is not counted toward the round limit.

### Preflight

- **Reviewed checkpoint:** `014b95f830bd8b94fbad0d0a9de39fa13925f4e4` (partial delivery from `execute:`), clean, branch `change/enforce-review-isolation-and-round-limit`.
- **Provenance:** an automatic Execute escalation, sent through the session-handoff helper under the owner's plan-confirmation authority.
- **Planning readiness:** `openspec status` reports complete, and strict validation passed.
- **Practice archive:** `passed` against `origin/main` (`a66bf102`). No paths and no whitespace findings.
- **Coverage / rigor:** bounded / Focused. Stage 1 ran in this session.

### Stage 1

- **Blocker:** Harness Workspaces § Paseo workspace provisioning says "Never write `trust.json` or grant Pi trust on the owner's behalf". The design's Evidence design and Effect envelope planned to add and remove one scratch trust entry.
- **Blocker history:** this is a new blocker. No earlier escalation or round mentions trust. This is correction cycle 1 of 2.
- **Safety assessment:** this is a permission conflict, but no safe fix needs a waiver. Pi's trust store (`dist/core/trust-manager.js`, `findNearestTrustEntry`) applies the nearest entry at or above the cwd. `~/.pi/agent/trust.json` already has `"/tmp": true`, set by the owner, and `/tmp` is not a symlink. So a scratch under `/tmp` is trusted without any write. Normal extension loading, the scenarios and the pass bar stay the same.

### Stage 2

- **Disposition:** accepted as a setup correction within protected meaning. The scratch is created under `/tmp`, and no trust entry is added or removed. The setup check must confirm that the extension loaded and that `trust.json` is unchanged; if the scratch is not trusted, Execute stops and escalates. This removes one effect from the envelope and adds none, so no owner question is needed. Outcome, requirements, specs and acceptance criteria are unchanged.
- **Change Update (this session):** `design.md` § Evidence design (Scratch) and § Effect envelope (Trust, Throwaway repositories); `tasks.md` 4.1 and 4.3.
- **Preserved proof:** all of Automated Evidence 1 and 2. No live run has started, so none of the run budget is used.
- **Result:** after the Change Update, the plan is stable. Change Execute resumes at task 4.1 under the owner's existing planning approval.
