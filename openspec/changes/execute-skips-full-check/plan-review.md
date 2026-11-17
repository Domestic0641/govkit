# Plan Review: execute-skips-full-check

## Round 1 (automatic, from Change Initiate)

- **Entry provenance:** automatic handoff from Change Initiate (`initiate:` checkpoint `c94fd3a71`).
- **Placement:** `change/execute-skips-full-check`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/execute-skips-full-check`, base `80f09d0f3` (= `main`), clean.
- **Complete-plan readiness:** passed. `isPlanningComplete: true`; proposal, design, three delta specs (`project-integration-check`, `change-execution`, `change-review`) and tasks present; strict validation passes. Affected owners reconciled: those three have deltas; `change-completion`, `repository-test-limits` and `test-suite-contract` are unchanged-compatible (they describe only Complete's runs and this repository's runner).
- **Practice archive (first run):** `specs-invalid` — the modified `change-execution` requirement "Execution corrects an archived unintegrated change…" exceeded 500 characters. Plan defect; corrected as a bounded Change Update in this session (`update:` commit) without change of meaning.
- **Practice archive (rerun on the corrected checkpoint):** `passed`.
- **Coverage / rigor:** `new` / Focused (Kit lifecycle instructions change for Execute and Review). Automatic `new` Focused review uses isolated read-only Stage 1.

### Round 1 Stage 1 (isolated)

Isolated read-only reviewer (`pi-reviewer`, `claude-bridge/claude-opus-5-5`, medium; requested = observed), session `5e7d194b-fac6-46e9-8517-c90d1297677d`, checkpoint `29991542b`. Result `completed`, validation clean, post-check completed. Five findings; the result is usable.

### Round 1 Stage 2

| Finding | Disposition | Correction |
| --- | --- | --- |
| RF1 "rerun the failing tests" undefined when the record names none | Accepted, within protected meaning (Execute still never runs the full check) | Rerun the failing part the record names (tests or step); when it names none, run targeted tests for the correction and record the limitation; Review accepts that record. Design D2/D4, both Execute deltas (new scenario), Review delta, tasks 1.2/1.3/1.5/2.1/2.2, proposal. No full-run fallback: the owner's design removes Execute's full run, and Complete's gate is where the full run happens. |
| RF2 task 1.5 keeps the "tree match" bullet; E1 patterns miss it | Accepted | Task 1.5 rewrites the no-defect bullet; E1 adds `tree match`, `rerun the declared check`, `declared check on the staged`. |
| RF3 removal reason misstates the declaration-edit rule | Accepted | Reason and design D3 now say Execute's approval rule is unchanged and Review assesses an edit as plan conformance. |
| RF4 E1 scope narrower than claimed | Accepted | E1 and task 3.1 search the change's delta specs; design states accepted specs change only at archive. |
| RF5 "first real use" overstated | Accepted | Proposal, E4 and task 3.3 record the run as an owner-approved, plan-directed override of the loaded skill's step 11, i.e. plan compliance, not observed behaviour. |

All corrections are bounded (no change to the result or its framing) and keep the confirmed protected meaning. Applied as a bounded Change Update in this session; the next round is a bounded, context-integrated round.

## Round 2 (bounded, context-integrated)

- **Coverage / rigor:** `bounded` (Round 1 corrections; result and framing unchanged) / Focused; Stage 1 in this session.
- **Stage 1:** re-read the corrected proposal, design D2–D4 and E1/E4, all three deltas and tasks 1.2, 1.3, 1.5, 2.1, 2.2, 3.1 and 3.3. Each Round 1 finding is resolved; the remaining "failing tests" wording was aligned to "failing part". No new defect found. The protected meaning (Execute never runs the full check; Review runs no tests and checks no run record; Complete keeps the only full run) is unchanged.
- **Practice archive:** `passed` on the corrected checkpoint. Strict validation passes.
- **Acceptance preview:** E1 mechanical search, E2 strict validation, E3 targeted existing tests, E4 live check **waived** (owner) with plan-directed compliance recorded, E5 unchanged-surface diff. No Human Acceptance obligation beyond the owner's review of delivery.
- **Result:** stable. Confirmed execution authority (proposal "Owner confirmation") covers Change Execute.
