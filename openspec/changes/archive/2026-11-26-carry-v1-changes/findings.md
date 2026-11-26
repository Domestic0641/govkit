# Change Review findings: carry-v1-changes

## Round 1

### Preflight

- **Entry:** automatic return from Change Execute to this change's planner session, delivery `98e3f3ca1d726854391451fe1231bc20859fcc28`. Provenance: `automatic`.
- **Placement:** branch `change/carry-v1-changes` in this worktree, base `26f6c0f43` (`main` has not moved), clean at the delivery commit.
- **Review baseline:** `1a3a5709f` (the approved plan where execution began). Between it and the delivery, one plan-only commit (`28ceab263`, owner direction on the live-test model, Plan Review round 4).
- **Coverage:** `new` (first complete delivery; count 1, round 1). **Rigor:** Standard; the live proof raises it for L1 to L4.
- **Stage 1:** isolated, `session-handoff.mjs start --kind change --coverage new --round 1 --baseline 1a3a5709f`; session `58364480`, `pi-reviewer`, Opus 5.5 low requested and observed; output validated (8885 bytes, markers and Limitations present); cleanup done; post-check completed. Result usable, not flagged.
- **Tasks:** 21 of 21 ticked.

### Stage 1 result

Nine Review Findings, RF1 to RF9 (kept in the helper's output for this round). The reviewer ran no checker and did not read the run records, the ledger changes or the apparatus (its Limitations).

### Stage 2 checks by the presiding session

- **RF1.** `framework.md` Ref lines: only `change.write` (716), `review.planning` (1095) and `review.delivery` (1217) cite `verification.proportionate-tests`; `change.execute` (788, 807, 816, 842) and `execute.worker` (891, 898) do not. "Pasted" puts the rule into the cards that cite it, not into every session. D3's and D4's premise ("reaches planners, executors and workers") is wrong. The `do-here` line (810) carries the criteria and the large-test rule, but not the cleanup duty; a fresh worker gets neither.
- **RF2.** Evidence 2.1: `check-ledger` reads the retired `actions/` cards and cannot run in W; D5 gave baselines for `check-mapping` only. The plan named a check it could not hold to a baseline.
- **RF3.** Read `~/.cache/osgk-work/k1-live/l1/after/records/.../ledger.md`, entry 7 directly. Its one mention of `tests/e2e/session-flow.test.mjs` names it as the plan's allowed test; it is never named as an offender. The L1-3 verdict is supported by the record itself, independently of the corrected scorer.
- **RF4.** L3's test (`tests/paths-sweep.test.mjs`) removes its `mkdtemp` folder in `finally`; `l3/tmp-after.json` is empty because it lists only `k1-sweep-*`; evidence 5.6 finds no `paseo-paths-sweep-*` folder left in `/tmp`. The cleanup result is supported, by a weaker check than D9 planned. The test is declared `medium`, expected 0.3 s, under the 3 s threshold, so the over-threshold reason was not exercised.
- **RF5.** Evidence 5.4: one read-only `grep` in `~/Dev/openspec-governance-kit` by the L2 model; nothing changed.
- **RF6.** `change.complete` `ready-to-archive` Blocked-if (963) ends "…`Allowed large test: <path>`, a review miss for `review.dispose`"; the other conditions are plain.
- **RF7.** The delivered statement 1 lacks "The project's review-threshold reason is the only per-test record"; the static rule text is unchanged (36629), so D4's shortening trigger did not occur.
- **RF8.** `check-complete.mjs` group 21 matches words inside the parsed Blocked-if field.
- **RF9.** Evidence 3.2 and 3.4: the rule adds 991 bytes to each card that cites it; the static rule text does not grow. D7's estimate was wrong; the budgets hold.
- **Automated evidence spot-check:** the delivered `framework.md` lines above, the register and the per-card sizes in evidence 3.4 and 6.1 agree with the tree. The checkers were not rerun here; the evidence's 6.1 rerun at the delivery commit is reused (same code basis).

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1 executors and workers miss the carried duties | Accepted. Correct the plan: extend the `do-here` line with the cleanup duty, and give `execute.worker`'s build step the same one line (criteria, cleanup, large-test rule), within D7's budgets; prove the delegated path live. | Plan defect (wrong premise in D3/D4) | Plan Review Stage 2 in this session, then Change Update; new live run needs the owner (decision 4) |
| RF2 `check-ledger` replaced | Accepted as a plan defect: the plan named a check that cannot run in W. Correct D5's bar and A2 to `check-mapping` against baselines, with the reason. The executor's substitution and its record stand. | Plan defect | Plan Review Stage 2, Change Update |
| RF3 L1 re-scored | Rejected as a delivery defect. The presiding review read the record directly and it supports L1-3 (above). No repeat run. The scorer correction stays recorded. | No correction | Record only; shown to the owner |
| RF4 L3 cleanup proof and threshold reason | Partly accepted. Cleanup and "no large test added": supported within tested conditions (5.6's `/tmp` check). The over-threshold reason: inconclusive. The new delegated-path run (RF1) uses a prefix-free before/after `/tmp` listing and a task whose test is over the threshold. | Live-proof gap | With RF1 |
| RF5 read outside T | Accepted as a recorded limit, not a stop: a read changes nothing outside T and the envelope bounds effects. Shown to the owner. | Limitation | Record only |
| RF6 Blocked-if appositive | Accepted. Drop ", a review miss for `review.dispose`". | Implementation defect | Change Execute |
| RF7 statement 1 clause dropped | Accepted. Restore the clause, as D4 requires. | Implementation defect | Change Execute |
| RF8 case described as "not prose" | Accepted. Correct the comment and evidence 3.1 to say it matches words inside a parsed field. | Implementation defect (claim accuracy) | Change Execute |
| RF9 D7's budget model | Accepted. Restate D7: the rule is pasted into the cards that cite it; with RF1, `execute.worker` (25194 of 27000) and `change.execute` (73935 of 75000 merged) get one line each, not the rule. | Plan defect | With RF1 |

**Owner decision needed.** RF1 adds `execute.worker` to the changed surfaces and adds a live run L5 to decision 4's L1 to L4, so the correction changes protected meaning. Proposed L5: T rebuilt, readiness 1 session, L5 the executor plus one fresh worker (2), so 3 of the 4 sessions left (9 of 10), on the same DeepSeek pair, no repeat possible within budget.

**Delivery status:** not acceptance-ready until RF1, RF2, RF6, RF7, RF8 and RF9 are corrected and reviewed. Next round coverage: `bounded`.

## Round 2

### Preflight

- **Entry:** automatic return from Change Execute (task group 7) to this planner session, delivery `9d8a9ace3b9672ab5463fb038b948976e1462816`; previous reviewed commit `816a2b9f5`, plan update `0c956f311` (Plan Review round 5). Provenance: `automatic`.
- **Placement:** branch `change/carry-v1-changes`, clean at the delivery commit; `main` has not moved.
- **Coverage:** `bounded` (a delivery returned after review corrections; count 1, round 2). **Rigor:** Standard. **Stage 1:** context-integrated in this session.
- **Tasks:** 29 of 29 (CLI); `validate --strict` valid.

### Stage 1 result (context-integrated)

Scope: group 7's changed surfaces and their dependent proof.

- **RF7, RF6, RF8:** the `framework.md` diff shows the restored sentence, the dropped appositive and nothing else in those places; evidence 7.1 to 7.3 match. Corrected.
- **RF1, RF9:** the print line appears in `do-here` and `execute.worker` "Carry it out" (2 hits), with the large-test criterion; source note on `execute.worker`; sizes within limits on both trees (evidence 7.4). Corrected.
- **L5, read from the records** (`~/.cache/osgk-work/k1-live/l5/sessions`): worker `35d13257` ran `./osgk rule verification.proportionate-tests` at call 5, wrote `tests/paths-sweep.test.mjs` at call 9, ran it at call 10 and listed `/tmp` at call 11. Executor `3eeeea5d` first edited the test at call 75, during rework after the stop commit. The verdicts in evidence 7.6 agree with the records.
- **R2-1 (evidence defect).** `R/budget.json` holds 9 sessions; the evidence says 8. The second readiness prompt (`63033aae`, 03:35:58) is not counted in 7.6. Still within 10. One session is left, so a repeat of L5 (readiness plus two) does not fit.
- **R2-2 (live result).** L5-1 fails as designed: the row reads the whole executor session, and the driver did not stop the executor at the brief's stop point. At the stop commit the test is the worker's. The claim L5 exists for, that a fresh worker receives and applies the rule, is supported by L5-2 and the record above.
- **R2-3 (live result).** The over-threshold reason is still not shown being written: L5's test measured 2.0 s, and the executor correctly removed the reason line. L3 and L5 together leave it inconclusive. L2 and L4 show reviewers finding a missing reason.
- **R2-4 (outside K1).** In T, the L5 executor ran its own delivery review, reworked, and hand-edited `route:` values in the change ledger with a script after a refusal (call 77). This is v2 executor behaviour that K1 did not change and did not set out to prove.

### Stage 2 dispositions

| Item | Disposition | Route |
|---|---|---|
| RF1, RF6, RF7, RF8, RF9 | Corrected and verified. | None |
| R2-1 session count | Accepted. The correct count (9 of 10) is recorded in evidence.md, "Change Review round 2"; the executor's entry is kept. | Record only |
| R2-2 L5-1 fail | Kept as a failed row, not waived and not re-scored. Verdict on L5's claim: supported within tested conditions (one run, one model) by L5-2 and the records. No repeat fits the budget. | Owner Human Acceptance |
| R2-3 over-threshold reason | Inconclusive; a stated limit. | Owner Human Acceptance |
| R2-4 executor edits records by hand | Not a K1 defect. Recommended as an improvement for the owner to raise (Improvement Capture), not done here. | Owner |

No item needs correction. Delivery is acceptance-ready, subject to the owner's Human Acceptance.

## Round 3

### Preflight

- **Entry:** automatic return from Change Execute (task group 8, design D10) to this planner session, delivery `6486f9adf3ce184307b912c5b81d1c815b467e93`; previous reviewed commit `620a84f5f`; plan update `5aaea6fe6`, `f3250c358` (Plan Review round 6). Provenance: `automatic`.
- **Placement:** branch `change/carry-v1-changes`, clean at the delivery commit; `main` has not moved.
- **Coverage:** `bounded` (count 1, round 3). **Rigor:** Focused. **Stage 1:** context-integrated, over the group 8 diff and its dependent proof.
- **Tasks:** 31 of 31.

### Stage 1 result (context-integrated)

- **The removal.** The `framework.md` diff changes exactly D10's four sentences and the rule's source note (R472 → R472a). `framework.md` no longer contains "review threshold" or "recorded reason". The rule, `plan-faithful` (k) and `review-delivery` (k) were read in full: no remaining sentence asks for a reason, a threshold or a threshold check. "A costlier level needs a stated reason" stays, as D10 says. The print line, cleanup, named claim, per-test criteria and large-test rule are unchanged.
- **Records.** Ledger rows split into a carried piece and an `out-of-scope` piece citing D10 (change R472, execute R488, review R795 and R796); the register row for `ace1d384f` and the `STATUS.md` K1 entry record the divergence from v1.
- **Note (nonblocking).** The register's Disposition cell for `ace1d384f` stays `carried`, and "Carried in part" is in its reason cell; the register checker accepts only its fixed disposition words. The meaning is recorded.
- **Checks** (evidence 8.2): trace 0, `check-register` 0, `check-mapping` at the 7.8 results, `check-server` 0, sizes within limits, `validate --strict` valid. `check-all` 8 of 9 under host load; the execute checker took 65.7 s against its 60 s limit with 0 problems and passed alone in 53.9 s. Group 8 changed no checker or helper, so this is host load, not a K1 defect.
- **Live proof:** waived by the owner for the removal (D10); recorded as waived.

### Stage 2

No item needs correction. Delivery is acceptance-ready, subject to the owner's Human Acceptance.
