# Change Review findings: routes-that-start-sessions

## Round 1 (first delivery)

- **Provenance:** automatic. Change Execute (session `45b31847`) returned the delivery through the helper's return route at `e3d82544b`, all 41 tasks ticked.
- **Baseline:** `bd9ba52b4` (the base) to `e3d82544b`; 42 paths, all under `openspec-kit2/` or this change's folder.
- **Coverage:** `new` (first complete delivery). **Rigor:** Deep. Round 1 of the count; no earlier Change Review round.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind change --coverage new --round 1 --baseline bd9ba52b4`. Pair from the change's `planner` role (`stage-1-change-review`): requested and observed `claude-bridge/claude-opus-5-5` `medium`, `paseo-session: contained (pi-reviewer)`, session `99848c15`. Validation: markers and limitations found, no problems; post-check `completed`. Result usable. Seven Review Findings (RF1 to RF7). The reviewer ran nothing.

### Checks made in this session

- All seven checkers at the tip: check-framework ok; check-actions, check-records, check-session, check-interface, check-server and `trace.mjs check` each `0 problems`. `validate --strict`: valid. Every changed path is under `openspec-kit2/` or the change folder.
- Each finding was checked against the code at the tip: `K/bin/session.mjs:300-301` (RF1), `K/bin/lib/research-units.mjs:82` and S §7 at `schema/action-schema.md:432` (RF2), F `framework.md:369-370` and task 4.4 (RF3), `K/bin/session.mjs:265-279` against D2, D3 and HA L2 (RF4), `evidence.md` 3.1 and 4.2 (RF5), `closeOne` in `K/bin/session.mjs:569-579`, the same at the base (RF6), and `evidence.md` 8.3 and the summary (RF7).

### Stage 2

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. Replacing the caller: no owner words on its close, no test through `startEffects`, and evidence 2.4 says the live runs drove it | **Accepted.** The self-replace close passes no reason, against D9 item 4 | Implementation defect | Change Execute: pass the start's owner words (`--approval`, or the disposition's `authority`, or the `--reason` of a reset) as the close's reason; add a no-model case through the real `startEffects` with the fake harness (mark after start, none after a refused or uncertain start, close at turn end with the reason); correct evidence 2.4 |
| RF2. `Osgk-Context` for the research hand-on has no reason | **Accepted.** S §7 and D2 name "the action, the choice and the reason" | Implementation defect | Change Execute: take each unit's reason from the plan's "Where each question is answered", write `Osgk-Context: research.execute <choice>, <reason>`, update check-actions and the rehearsal's expectations |
| RF3. `delegate-research` "Apart" no longer says how to start a worker | **Accepted.** Task 4.4 asks that it names the command for both forms; the cut was made for a limit that was later revised by principle | Implementation defect | Change Execute: restore the start instruction from D2 (`./osgk session start --profile worker --target "idea <slug>" --action research.execute --unit <name>`, with the covered-by of D1's table), trace it, re-measure; revise `idea.research`'s limit by `card-weight.md`'s method only if the restore needs it |
| RF4. Owner-approved kit fixes in group 8 not reflected in design, HA or F | **Accepted.** The approvals cover the behaviour; the records lagged | Plan record (settled here) and implementation documentation | Settled in this session: design D2 and D3 ("The workspace") now record the two start-path changes; Plan Review record below. Change Execute: update HA L2 (and L3 or L4 where they say the same), and F's `session start` entry if it describes a start with no target |
| RF5. D2's apart fallback and D4 step 3's first-commit line were changed in place | **Accepted.** Both are plan deviations recorded only as limitations | Implementation conformance | Change Execute: conform both. A target-less return whose starter is closed or missing falls back with the target and `--action idea.research` for a research worker (D2); the packet is composed after the fallback, so it names the target; the failed reopen's line goes in the fresh session's first commit (S §7). If either needs more than a bounded change, record it as a named gap in the summary and return it |
| RF6. Closing a planner before its workers leaves the target's workspace | **Accepted as a gap.** The behaviour is the base's (`closeOne` is unchanged), and a later start reuses the workspace by title, so it leaves clutter, not a second workspace. Not this change's to fix | Separate outcome | Change Execute: name it in the summary's "Gaps returned", for the item that owns cleanup (HA L6, `branch-cleanup`) |
| RF7. The owner summary overstates Live 1 and the race proof | **Accepted** | Evidence defect | Change Execute: add to the summary that the planners committed from their own `session wait` and the returns arrived after, the unit defect seen in Live 1, which kit build each live run used, and that the race proof's route claimant does not commit |

No finding changes the confirmed meaning, the effect envelope or the budget. No live run is repeated: RF1 to RF5 are covered by no-model checks, and RF7 is a record correction.

### Route

One correction batch to a fresh Change Execute under "Yes approve all", returning here for round 2 (coverage `bounded`, Stage 1 in this session).

## Round 2 (round 1 correction batch)

- **Provenance:** automatic. Change Execute (session `7fd6523b`) returned through the helper's return route at `4ff36b095`, base of the batch `86c9f470b`; 15 paths, all under `openspec-kit2/` or this change's folder.
- **Coverage:** `bounded` (a correction of review findings). **Rigor:** Focused. **Stage 1:** context-integrated, in this session. Round 2 of the count.
- **Checks made in this session:** the batch's diff read in full for `session.mjs`, `action.mjs`, `research-units.mjs`, F, HA, S, the research plan template and `verify.mjs`. All seven checkers at the tip: check-framework ok; the other six and `trace.mjs check` `0 problems`. `render.mjs --sizes`: `idea.research` 29,666 of 33,000, so no limit changed.

### Stage 1 and Stage 2

| Item | Assessment | Disposition |
|---|---|---|
| RF1 | The close now carries a reason and check-session group 18 drives the real `startEffects`. But `K/bin/session.mjs:302` takes the words as `o.approval ?? o['covered-by'] ?? o.reason` and passes them as `--owner-words`. A `--covered-by` text ("route … of … for …", D1) and a reset's `--reason` (agent-judged, D1) are not owner words, so the closing mark and the close would record them as the owner's. Group 18 tests only `--approval` | **RN1, accepted. Implementation defect.** Pass `--owner-words` only from `--approval`; with no owner words the caller closes with none, and the fresh session's stored `reason` and `replaces` keep the trail. Add a group 18 case: a `--covered-by` replace and a `--reset fresh --reason` replace record no owner words. If D9 item 4's sentence in F ("with the start's owner words as the reason") then needs "when the start has them", make that wording change and trace it |
| RF2 | `Where: <choice>, <reason>` is required by `packetOf` and the template; `fold` writes the reasons; S's example is kept; `verify.mjs` and check-actions expect the reason | Resolved |
| RF3 | The "Apart" line restores D2's command with D1's covered-by; the card is within its limit | Resolved |
| RF4 | HA L1 and L2 and F's `session start` entry now describe the folder workspace and the lock; design D2 and D3 were settled in round 1 | Resolved |
| RF5 | A target-less return that falls back recomposes its packet for the target; the failed reopen's line is stored as `pendingContext`, written in the fresh session's first commit (either the change or the ideas commit) and then dropped; check-interface group 4 covers it | Resolved |
| RF6 | Named in the summary's "Gaps returned" | Resolved |
| RF7 | The summary states each run's kit build, that planners committed from their own wait, the unit defect, and the race proof's limit. The live records were not re-scored with the corrected `verify.mjs`, whose A4 and H2 now expect a reason the old builds did not write; that is recorded as a limitation, and it is right not to re-score | Resolved |

One newly exposed defect (RN1); this is the round's one allowed batch.

### Route

RN1 to a fresh Change Execute under "Yes approve all", returning here for round 3 (coverage `bounded`, Stage 1 in this session). No live run.

## Round 3 (round 2 correction, RN1)

- **Provenance:** automatic. Change Execute returned the RN1 correction at `f20775052`, base of the batch `13294a143`. It touched 4 paths: `openspec-kit2/bin/session.mjs`, `openspec-kit2/bin/check-session.mjs`, `openspec-kit2/framework.md` and this change's `evidence.md`.
- **Coverage:** `bounded` (a correction of a review finding). **Rigor:** Focused. **Stage 1:** context-integrated, in this session. Round 3 of the count.
- **Checks made in this session:** read the batch's full diff. `K/bin/session.mjs:302` now takes the self-replace close's owner words only from `--approval`. `doClose` with no reference writes the `closing` mark as `''` when no words are given, and every reader tests only whether the mark exists (`session.mjs:75, 455, 666`), so a mark with no words changes nothing else. A named `--replaces` close (`session.mjs:304`) already passed only `--approval`. All six checkers exit 0 at the tip (check-framework with no `FAIL`; the other five `0 problems`), and group 18 passes. `trace.mjs check`: `0 problems`. `rehearse.mjs`: `0 problems`. `validate --strict`: valid. `git diff --check` against the merge base is clean, and every changed path is under `openspec-kit2/` or this change's folder. `openspec status` and `instructions apply` report 41 of 41 tasks complete, `all_done`.
- **Mutation check (this session):** in a throwaway copy made with `git archive HEAD` in `/tmp`, with the old line `o.approval ?? o['covered-by'] ?? o.reason` restored, group 18 failed with 2 problems. So the new cases tell the old behaviour from the new, as evidence.md says. The copy was deleted afterwards.

### Stage 1 and Stage 2

| Item | Assessment | Disposition |
|---|---|---|
| RN1 | Applied as routed. A `--covered-by` replace and a reset replace (covered-by naming the reset, plus `--reason`) each start, each leave an empty `closing` mark, and neither text appears in `replaced`. F's sentence at `framework.md:5181` now ends "when the start has them"; no trace row quotes it | Resolved |

No new finding. No difference from the objective or the plan: the correction narrows one line and adds one test case. `skip_specs` still holds (no accepted requirement changed). Earlier evidence still applies, because the correction changes only the close reason in the self-replace path, which only group 18 exercises.

### Result

Stable. Delivery is ready for acceptance. Human Acceptance 1 is open for the owner.

## Group 10 review (round 1 of a new count)

This round starts a new count: it follows owner direction given after Change Review round 3 (the 50-start check's rounds, `plan-review.md`).

- **Provenance:** automatic. Change Execute returned group 10 through the helper's return route at `1073f66f3` (10.1 at `41080ed96`), base of the batch `aac0199e4`. The batch touched `openspec-kit2/bin/check-session.mjs` and this change's `evidence.md` and `tasks.md`.
- **Coverage:** `bounded` (a correction under an owner-approved plan update; it replaces nothing). **Rigor:** Verification. **Stage 1:** context-integrated, in this planner session. Round 1 of the new count.
- **Checks made in this session:** read the batch's full diff. Group 12 takes `RACE_ROUNDS = Number(process.env.OSGK_RACE_ROUNDS) || 5`, and both the title and the `rounds:` line name the count. The bypassed copy is unchanged. `check-framework`, `check-actions`, `check-records`, `check-server` and `check-session` exit 0; the last four report `0 problems`. `trace.mjs check`, `rehearse.mjs`: `0 problems`. `validate --strict`: valid. `git diff --check` against the merge base: clean. `check-interface`: 3 runs one after another and 2 run alongside a `check-session` run all exit 0 with `0 problems`. The single exit 1 seen during Execute did not happen again.

### Stage 1 and Stage 2

| Item | Assessment | Disposition |
|---|---|---|
| 10.1 | Matches the task and the design's "The 50-start check": 5 rounds by default, `OSGK_RACE_ROUNDS` overrides, the count is named | Resolved |
| 10.2 | The 50-round run at `41080ed96` is recorded with its tip, rounds, result and time. For the ordinary run, Execute recorded the whole checker's time rather than group 12's. This session timed group 12 itself: about 51 s of an 83 s `check-session` run (`evidence.md`, "Change Review of group 10") | Resolved; the time is added to the record |
| 10.3 | The checks pass and the owner summary's line 3 names where the full proof ran (and corrects "six" pairs to nine). The single `check-interface` exit 1 is outside this batch, which does not change `check-interface` or anything it tests. It did not reproduce in 5 runs here, 2 of them under load. Execute kept it as an unexplained observation, not as a pass or a waiver | Nonblocking: an unexplained observation, kept as a limitation |

No new finding. The batch matches the approved plan update and changes nothing else. `skip_specs` still holds. Earlier evidence still applies: the batch changes only how many rounds group 12 runs.

### Result

Stable. Delivery is ready for acceptance. Human Acceptance 1 is open for the owner.
