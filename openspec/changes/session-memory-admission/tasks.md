# Tasks

## 1. Verify the archive assumption (design D4)

- [x] 1.1 Start one scratch Pi agent in this change's workspace with an approved direct `paseo run` under design § Effect envelope, then record its Pi process ID and resident set size and `MemAvailable`; run `paseo stop` and then `paseo archive`, and record the process state and `MemAvailable` after each, in `evidence.md` with raw output under `evidence/`. Check: the D4 pass condition holds, or the least destructive public alternative is recorded and used by task 3, or, if only `paseo delete` or a non-public means works, stop and escalate to Plan Review.

## 2. Admission check (design D1)

- [x] 2.1 Add `.openspec-kit/config/session-admission.yaml` with the D1 defaults and the D5 header comment. Check: `parseReadableYaml` reads it.
- [x] 2.2 Add `.openspec-kit/lib/session-handoff/admission.mjs` exporting `checkAdmission` exactly as D1 specifies (settings table, environment overrides, validation, measurements, triggers, `unreadable` refusal, PSI-unavailable handling, Linux-only skip, injectable readings). Check: the D1 unit cases from proposal § Automated evidence 1 pass.
- [x] 2.3 Call `checkAdmission` in `startLifecycle` (`paseo.mjs`) before `launchSession`, and in `startReview` (`review.mjs`) after the coverage/round guard and before its start; return refusals through `handoffResult` with `admission`, and add a skipped result's `admission` to the launch result. Check: unit cases show a refusal makes no start call on either path and existing `tests/session-handoff.test.mjs` cases pass with an injected admitting reading.

- [x] 2.4 Remove the session cap from delivered work (design D1, owner decision recorded in `evidence.md` § "Escalation to Plan Review Stage 2: remove the session-cap trigger"): in `admission.mjs` remove the `session-cap` setting, `OSGK_SESSION_CAP`, the cap-at-least-1 rule, the `openAgents` measurement, the `ls --json` call and the cap trigger; remove `session-cap` from `session-admission.yaml`; replace the cap and agent-list-unreadable unit cases in `tests/session-handoff.test.mjs` with a "many agents open, memory sufficient → admitted, no `ls` call" case and a "`MemAvailable` unreadable → refused" case; remove cap content from `harness-workspaces.md` per D5. Check: `grep -rn -i -E 'session-cap|OSGK_SESSION_CAP|openAgents'` over `.openspec-kit/lib/session-handoff/`, `.openspec-kit/config/`, `.openspec-kit/standards/harness-workspaces.md` and `tests/session-handoff.test.mjs` finds nothing; the updated unit cases and full `node --test tests/` pass; rerun task 5.1 and update its evidence.

## 3. Closing handed-off sessions (design D2, D3)

- [x] 3.1 In `startLifecycle`, inspect the source agent and add the D2 "Source session close" section to the lifecycle packet only when D2's four conditions hold (agent ID set, non-archived, executor title for this change, canonical cwd equals the change worktree); omit it on any inspection failure. Check: unit cases show the section for an executor source and its absence for a planner-titled source (`OSGK osgk-plan-review …`, `OSGK osgk-change-initiate …`), a foreign-change or other-cwd executor, an unknown agent ID, a failed inspect, and work, review and Initiate packets.
- [x] 3.2 Add `close-source` to `OPERATIONS` in `index.mjs` (Paseo implementation only), implement `closeSource` in `paseo.mjs` per D3 steps 1–7 (using task 1's verified means), and add `close-source --agent <id>` to the CLI flags and usage in `.openspec-kit/bin/session-handoff.mjs`, deriving change and cwd with `deriveTarget`. Update the existing test "Paseo exposes only start and refuses other operations…" so that `close-source` is accepted and wait, collect, end and detach are still refused. Check: unit cases for closed, self, unknown, already archived, not-executor (planner title, other change, other cwd), still running and ambiguous; no case calls `send` or `delete`, and no refusal calls `stop` or `archive`.

## 4. Documentation (design D5)

- [x] 4.1 Apply D5 to `.openspec-kit/standards/harness-workspaces.md`: step 2 sentence, step 4 packet sentence, new `### Host memory admission` subsection with the receiver paragraph, and both helper-operations sentences ("The helper exposes …" and "Paseo supports …"). Check: content matches D5, anchors resolve, and no rule outside D5 changes.

## 5. Automated evidence

- [x] 5.1 Run proposal § Automated evidence 2 (strict `openspec validate session-memory-admission`, full `node --test tests/`, `git diff --check`, diff-stat against design § Effect envelope) and record results in `evidence.md`. Check: all pass.

## 6. Real-use proof (this host)

- [x] 6.1 Withdrawn: the owner removed the session cap, so no open-agent count report or archiving is needed before launching. Check: none (recorded in `evidence.md` escalation).
- [ ] 6.2 Run the refusal and admission launches from design § Evidence design with an owner-approved trivial work task, and close the admitted scratch session by the D4 means (not `close-source`). Check: refusal shows `host-memory-insufficient` with measured values and no new agent; admission starts one agent; outputs recorded.
- [x] 6.3 Start the executor-titled scratch agent from design § Evidence design (approved direct `paseo run`, title marker `5c7a7c40`, prompt "Reply only ready."), then run `close-source --agent <id>` from the Execute session, recording process state and `MemAvailable` before and after; also run `close-source` against one planner-titled agent and record the refusal. Check: the scratch agent is archived and its process has ended, memory returned is recorded, and the planner-titled agent is refused with `close-source-not-executor` and still open.

## Workflow follow-up

- Change Review, owner acceptance (proposal § Human acceptance 1), then Change Complete.
