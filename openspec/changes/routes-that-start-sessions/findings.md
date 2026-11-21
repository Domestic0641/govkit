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
