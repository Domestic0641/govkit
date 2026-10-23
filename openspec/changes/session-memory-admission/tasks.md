# Tasks

## 1. Verify the archive assumption (design D4)

- [ ] 1.1 Start one scratch Pi agent in this change's workspace with an approved direct `paseo run` under design § Effect envelope, then record its Pi process ID and resident set size and `MemAvailable`; run `paseo stop` and then `paseo archive`, and record the process state and `MemAvailable` after each, in `evidence.md` with raw output under `evidence/`. Check: the D4 pass condition holds, or the least destructive public alternative is recorded and used by task 3, or, if only `paseo delete` or a non-public means works, stop and escalate to Plan Review.

## 2. Admission check (design D1)

- [ ] 2.1 Add `.openspec-kit/config/session-admission.yaml` with the D1 defaults and the D5 header comment. Check: `parseReadableYaml` reads it.
- [ ] 2.2 Add `.openspec-kit/lib/session-handoff/admission.mjs` exporting `checkAdmission` exactly as D1 specifies (settings table, environment overrides, validation, measurements, triggers, `unreadable` refusal, PSI-unavailable handling, Linux-only skip, injectable readings). Check: the D1 unit cases from proposal § Automated evidence 1 pass.
- [ ] 2.3 Call `checkAdmission` in `startLifecycle` (`paseo.mjs`) before `launchSession`, and in `startReview` (`review.mjs`) after the coverage/round guard and before its start; return refusals through `handoffResult` with `admission`, and add a skipped result's `admission` to the launch result. Check: unit cases show a refusal makes no start call on either path and existing `tests/session-handoff.test.mjs` cases pass with an injected admitting reading.

## 3. Closing handed-off sessions (design D2, D3)

- [ ] 3.1 Add the D2 "Source session close" section to `composeLifecyclePacket` when `env.PASEO_AGENT_ID` is set and the launch is not a work launch. Check: unit cases show the section in lifecycle packets (including Initiate, after the source-session reference) and its absence from work and review packets and when the agent ID is unknown.
- [ ] 3.2 Add `close-source` to `OPERATIONS` in `index.mjs` (Paseo implementation only), implement `closeSource` in `paseo.mjs` per D3 steps 1–6 (using task 1's verified means), and add `close-source --agent <id>` to the CLI flags and usage in `.openspec-kit/bin/session-handoff.mjs`. Check: unit cases for closed, self, unknown, already archived, still running and ambiguous; no case calls `send` or `delete`.

## 4. Documentation (design D5)

- [ ] 4.1 Apply D5 to `.openspec-kit/standards/harness-workspaces.md`: step 2 sentence, new `### Host memory admission` subsection with the receiver paragraph, and the helper-operations sentence. Check: content matches D5, anchors resolve, and no other rule changes.

## 5. Automated evidence

- [ ] 5.1 Run proposal § Automated evidence 2 (strict `openspec validate session-memory-admission`, full `node --test tests/`, `git diff --check`, diff-stat against design § Effect envelope) and record results in `evidence.md`. Check: all pass.

## 6. Real-use proof (this host)

- [ ] 6.1 Before launching, report the current open-agent count against the cap to the owner; archive only agents the owner approves, or use a host `OSGK_SESSION_CAP` override the owner approves, and record which. Check: the decision is recorded.
- [ ] 6.2 Run the refusal and admission launches from design § Evidence design with an owner-approved trivial work task, and close the admitted scratch session. Check: refusal shows `host-memory-insufficient` with measured values and no new agent; admission starts one agent; outputs recorded.
- [ ] 6.3 Run `close-source` on a real handed-off source (a lifecycle handoff of this change or a scratch lifecycle launch) and record process state and `MemAvailable` before and after. Check: the source is archived, its process has ended, and memory returned is recorded.

## Workflow follow-up

- Change Review, owner acceptance (proposal § Human acceptance 1), then Change Complete.
