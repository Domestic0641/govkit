# Plan Review: executor-blockers-reach-planner

## Round 1

- **Baseline:** `db1c833a8` (`initiate:` checkpoint). Coverage `new`; isolated Stage 1 with `claude-bridge/claude-opus-5-5` (medium).
- **Process note:** the initiating planner started Stage 1 twice by mistake (sessions `16fd2424` and `9d74a73`). It lost the first result's output and re-ran the command instead of reading the session record. Both results were recovered from the reviewer transcripts and both are dispositioned here as A (`16fd2424`) and B (`9d74a73`). This was a retry the helper rules forbid. It caused no repository effect.

### Dispositions

All corrections below stay within the confirmed protected meaning. None changes the outcome, the scope list, the specs' intent or the effect envelope. Correction class: bounded, through Change Update in this session.

| Item | Disposition | Correction |
| --- | --- | --- |
| A1 / B1: the refusal would still carry `manualHandoff` | Accepted | Decision 1 names the mechanism: the refusal is built with an empty packet, so no `manualHandoff` text is returned. The `index.mjs` rule comment records the exception. Task 2.1 asserts that there is no manual packet. |
| A2 / B5: `always-external` and `launcher-unavailable` exit before the lookup | Accepted, by narrowing | The confirmed scope is "on `planner-not-found`". The refusal applies only after a lookup reports `planner-not-found`. The early exits keep their current behaviour, are listed in Non-Goals, and the spec scenario says so. The proposal's outcome wording is narrowed to match. |
| A3 / B3: the standard's line is in the wrong place, and the Work sessions sentence becomes inaccurate | Accepted | Decision 4 puts the sentence in "Work sessions" as an exception to the `planner-not-found` fallback sentence and qualifies that sentence. This is still one standard edit about the refusal. |
| A4 / B4: weak live proof (run count, recreation, pass signal on the wrong surface) | Partly accepted | The pass signal moves to the transcript's helper call, with the launcher log as corroboration only. The envelope, watchdog and SETUP-OK are stated. Run count and recreation: the owner fixed "exactly one live behaviour check". The extra runs and the pre-fix recreation are recorded as **waived by the owner's exactly-one direction**, not passed. The check is recorded as a smoke check of the paragraph, not as evidence of a rate change. The model `claude-bridge/claude-sonnet-5-5` is the owner's choice. |
| A5: the pass condition does not separate the allowed manual relay from an ask | Accepted | Relaying the helper's manual packet after a refused launch is allowed. A new question to the owner or a `return --work-id` call fails the check. The escalation record in `evidence.md` and the checkpoint must exist. |
| A6: unclaimed behaviours | Accepted as claims | Added: C4 (owner says "return to the planner"), C5 (executor follows the refusal's fix), P3 (an owner-run step named in the plan is still listed for the owner). None of them gets a live run: each is **waived by the owner's exactly-one direction**. C4 shares C1's paragraph sentence. |
| A7: `catalogue-document-intake` may not reach the refusal | Accepted, by wording | Widening the helper beyond `planner-not-found` is outside the confirmed scope. The proposal now says that only the skill paragraph and help text cover a `return` without a valid work id. |
| A8 / B2: the test list and the "no `run`" wording | Accepted | Reworded to "no `paseo run` launch and no send". Added cases for a missing `PASEO_AGENT_ID` and a failed inspect, and an executor with a busy work planner (`queued`). |
| A9: the deferred plan-wording work has no recorded home | Accepted, by recording | Recorded in the proposal as deferred to the action-framework cutover and not tracked by any artifact. The control-return report offers the owner a capture. No roadmap or packet write is made. |

Minimum-sufficiency check: no correction adds a surface beyond the confirmed six. The comment in `index.mjs` is part of the helper edit. The plan stays minimal: one helper branch, help text, one paragraph, one standard sentence, two spec scenarios, and the tests.

## Round 2

- **Baseline:** `db1c833a8`. The result is the Change Update correction of round 1, in the same `update:` checkpoint. Coverage `bounded`; Stage 1 integrated with the context and run in this planner session.
- **Checks:**
  - every round 1 disposition appears in the plan: Decision 1 mechanism and `index.mjs` comment; Non-Goals early exits; the Decision 4 placement in Work sessions; Evidence and Acceptance Plan claims C4, C5 and P3 with waivers, transcript verdict, envelope and SETUP-OK; test list in task 2.1; proposal wording for A7 and A9;
  - no stale text is left: no remaining "launcher log shows", no "no `run`", and no "Return to the planner" placement;
  - `openspec validate executor-blockers-reach-planner --strict` passes;
  - protected meaning is unchanged: same six surfaces, same envelope (one live run), same outcome; the narrowing restores the confirmed "on `planner-not-found`" scope.
- **New defects:** none.
- **Result:** stable. The confirmed execution authority (proposal, "Confirmed meaning") covers Change Execute.
