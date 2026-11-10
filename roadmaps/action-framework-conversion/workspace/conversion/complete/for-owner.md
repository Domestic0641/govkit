# For the owner: complete

Pass 5b, written by the converter (Claude Opus 5.5, high, fresh) on 2026-11-10 in S3 of change `draft-complete-workflow`. It builds on two sources:
- the distiller's sheet from passes 2b–4b (Claude Fable 5.2 medium, S2), whose content it replaces;
- the audit, `audit.md`, with findings AF-1 to AF-7.

Read it with `drafts/complete.md` (the action `change.complete`, the commands `integration-check` and `openspec-archive`, and the `change-ledger` item), `drafts/complete.mapping.md` and the drafted templates and examples under `drafts/templates/`. The ledger is evidence. Every question below has a recommendation. Q1 to Q7 are drafted as recommended, so a yes changes nothing; Q8 waits for your answer. Remediation R1 (Claude Fable 5.2 medium, work session, 2026-11-10) then fixed AF-1 and AF-3 to AF-6 and updated the lines below that those fixes changed; each is marked R1.

**Remediation needed first: one finding remains (R1).** The audit found three material problems: AF-1, AF-2 and AF-3. R1 fixed AF-1 and AF-3, and the minor AF-4, AF-5 and AF-6. AF-2 is not fixed: it needs your answer to Q8, and the drafts carry neither answer yet. AF-7 needs no draft edit (T3). No owner wording was changed.

## Conflicts

None. No row is `conflict:`. In three places the kit and the design disagree. Each is drafted as recommended and asked as a question below:
- **The completion entry and the one commit** (R90d, R164a, R300; Q1).
- **Completing past a recorded review blocker** (R38, with R8c, R30b, R32a, R37c, R39, R139b, R145b, R148c, R155b, R157c, R158b, R161b, R171b; planning R565b; Q2).
- **Owner-only decisions after acceptance** (R66h, R215d, R74m, R101 to R105a; change R442; Q3).

## Material drops and superseded rows

- **Completion's own eligibility check** (R36a, R36b, R30a, R31a, R145a, R157a, R157b, R171a; AF-1). The kit has Complete confirm that the review covers the current delivery (a records-only commit since then is fine), that a stale or missing review stops, and that every task, nested ones included, is done. The distillation says K's `admission` already says this; it does not, and no step of the draft checks it. A1b's real completion did check it. *R1:* fixed. `ready-to-archive` now opens with this check and stops on a missing or stale review or an undone task. For a change already archived on its own branch, the archive made by the earlier run does not count as a change since the review.
- **The closing report's contents** (R90c, R128, R136; AF-4, minor). The kit lists what the final report states: every completed and incomplete effect, the archive and spec paths, validation, the commit, the merge and remote state, and what remains. K's communication rule does not carry this list. *R1:* fixed, with one sentence in the action's Notes.
- **Superseded rows (30).** The strategy-reconciliation step and the roadmap "Done" edit go, because status is derived from the records (M4, M14: R21, R30f, R69a, R71a, R164a, R201c). A1b made that edit; under the drafts it is not written. "Every item now Done" becomes the realized question at the acceptance stop.

## Departures

- **D1.** The card's two steps become four. `ready-to-archive` and `archive-change` sit between the acceptance stop and `record-completion`. The guards, the practice archive and the archive need judgment and change files, so they are steps; the route's command only commits and integrates.
- **D2.** No resume step. A re-entered `change.complete` runs whole and skips what an earlier run already did.
- **D3.** The completion entry records nothing that happens after the route's commit (Q1).
- **D4.** Completing past a recorded review blocker is decided at `review.dispose`'s round-limit stop (Q2).
- **D5.** An owner need raised by this action's blocker is asked at the acceptance stop on re-entry (Q3).
- **D6 (tooling).** The blocked route is written out; A4b drops the repetition.

## Assumption

**A1. A change that is already archived when something fails can still be finished** (R14, R29b, R68f, R74i, R107 to R111, R205, R323). The last check before integration must run on a tree that contains the archive, so a failure can only show after the archive. The drafts keep the kit's recovery in the design's shape. The blocked route's commit holds the archived state. `admission` admits the archived change only under that recorded stop (H-K1). `change.execute` corrects a failed check and `review.delivery` reviews it.
*If no:* the archive would have to move after integration, which the kit forbids.
*Audit note:* as drafted, H-K1 would refuse the change after that correction. *R1:* fixed (AF-3). H-K1 now admits the corrected change once `review.delivery` has passed the correction.

## Pending review and execute questions, and where each is settled

- **Archived correction** (execute mapping Q6 and D4, execute for-owner A2; review mapping D5, review for-owner A3): it remains (A1). The execute and review sentences stand, with H-E1 ("evidence entry" becomes "blocker entry") and H-E2 ("pending A1c" becomes "kept by A1c").
- **Archived own-branch admission** (R14, R29b, R107 to R111, R205, R323): held item H-K1, corrected by R1 (AF-3).
- **Item 7's acceptance pair:** the acceptance entry's `of` names the review entry and the evidence entries (H-I1; the example's entry 9).
- **KM-11's open point** (an invalid check declaration held only by the default branch): a blocker that `review.dispose` returns to the acceptance stop (D5, H-D2; Q3).
- **Item 34, the `sequence-status` condition:** step text in `owner-acceptance`; building the helper is C2's.

## Questions for the owner

1. **The completion entry cannot record the merge, the push or the cleanup. Is that acceptable?** (R90d, R164a, R300) The entry is written before the route's one commit, integration follows that commit, and the kit forbids a commit after integration.
   - **Recommendation:** yes. The entry records everything up to the commit and what integration is given. The command's report and the refs show the merge, push and cleanup (D3; H-I2, H-T2, H-T4). The alternative, an extra commit after integration, reverses the kit's "no post-merge evidence" rule.
2. **Where do you decide to complete despite a blocker the review recorded?** (R38 and the 14 `correction-reach` rows; planning R565b) The kit asks at Complete. In the design, `review.delivery` passes only with no open line, and open lines go to `review.dispose`.
   - **Recommendation:** at `review.dispose`'s round-limit stop. The line is recorded as waived, never passed, and the acceptance stop shows it unchanged (D4, H-D1). Note the timing: you see the blocker only when two correction rounds have not cleared it, or the same finding returns. The alternative lets `review.delivery` pass with a recorded blocker and asks at the acceptance stop, which changes `review.delivery`'s route rule.
3. **How do owner-only decisions that arise after acceptance reach you?** (R66h, R215d, R74m, R101 to R105a; change R442) There are three: waiving a failed pre-integration check, keeping one side of a harmless conflict with the default branch, and a check declaration that is broken on the default branch itself.
   - **Recommendation:** each is a blocker. `review.dispose` returns it to `change.complete`, whose acceptance stop asks you, with the options, a recommendation and the risk (D5, H-D2). The alternative gives `archive-change` its own stop, so the action would have two stops where you defined one.
4. **Keep "(a kit helper, M5)" in your 2026-10-25 sentence?** (R69b, R30d) The step copies it word for word; "M5" means nothing to the agent.
   - **Recommendation:** keep it until adoption, then let A4b drop the parenthesis with your leave.
5. **A harmless update from the default branch is a merge commit made inside a step.** (R66d, R66k, R74h, R114, R213) The design says steps never commit.
   - **Recommendation:** treat the update as the helper's own mechanics, as the execute draft does; it is not a transition and writes no record. The alternative carries it in the route's commit, which is tooling work for the C items.
6. **No helper handles links when a change is archived.** (R53, R54, R68c, R68e, R74a, R130b, R169, R176)
   - **Recommendation:** leave it as step text now. The tooling items can consider an `archive-links` helper. No draft changes either way.
7. **Acceptance results use plain words.** (R156, R170a, R60f; frame R1996) The kit's four labels are `passed`, `delegated`, `not applicable` and `waived`. The draft says "accepted on the evidence", "what the owner observed", "not accepted", "not applicable" and "waived".
   - **Recommendation:** the plain words. The alternative is the kit's four labels plus "not accepted".
8. **What must the last pre-integration check cover?** (AF-2; R74j, R216; change R438, R444) The draft runs the last check after the archive and before the completion entry is written. Writing that entry changes the files, so what gets integrated is never exactly what was checked. Read literally, held item H-K3 would then have `integrate` refuse every completion. The kit runs the check after the completion commit instead; recording its result then needs one more commit, which the design's one-commit route does not allow.
   - **Recommendation:** the check covers everything that will be integrated except the change's ledger. `review.delivery` already reads this check the same way. The code, specs and archive that integrate are exactly what was checked; only the records written afterwards differ.
   - **Alternative:** the route's command reruns the check on the exact tree after the commit and before integrating. Its report gives the result, which is then not in the completion entry.
   - *R1:* AF-2 is left open for this answer. The drafts still run the last check before the completion entry is written, and H-K3 is unchanged. R1's recommendation is the audit's: the check covers everything integrated except the change's ledger.

## Tooling

- **T1.** The checker reads preamble topics only from `framework.md`, so the draft writes out the blocked route (D6).
- **T2.** Warnings rose, as expected, with no new problems: review from 9 to 25 and change from 32 to 33. They come from complete rows held for `review.dispose`, `review.delivery` (H-D1, H-D2, G10) and `change.write` (R243a). They are not errors.
- **T3.** The A1b replay found that its completion recorded no pre-integration check on the integrated tree, although the kit requires one (AF-7). The drafts keep the rerun. A1c's own completion should run and record it.

## Counts

**Ledger:** 534 rows; 0 `review:`, 0 `conflict:`. R1 re-pointed 11 rows and added none.

**Checker** (`--strict` matches the plain run; identical at the start and the end of S3, and unchanged after R1):

| Ledger | Problems | Warnings |
|---|---|---|
| complete | 0 | 0 |
| planning | 7 | 3 |
| frame | 16 | 42 |
| change | 0 | 33 |
| review | 0 | 25 |
| execute | 0 | 0 |

**Audit:**

| Measure | Count |
|---|---|
| Sample | 36 rows, seed 20261110 |
| Misses | 1: R36a, condition lost (material) |
| Drafted elements checked | 40; 1 without support (the completion template's Recovery section) |
| Held items checked | 18; 19 after R1 (H-F1 added) |
| Held rows of other ledgers | 53; 16 Notes changed, no destination |
| Replay differences with no departure | 2 |
| Findings | 7 (3 material, 4 minor); 1 needs your answer (Q8) |
| After R1 | 5 fixed (AF-1, AF-3, AF-4, AF-5, AF-6); 2 left (AF-2 for Q8; AF-7, no draft edit) |

**Compared with the earlier audits:** planning had 1 miss in 75, review 2 in 74 and execute 1 in 44; complete has 1 in 36. As before, the material loss sits in an "adds nothing" group.

## Owner answers

Recorded verbatim by the Execute orchestrator (task 6.1, 2026-11-10). The
owner's messages are quoted in order; the orchestrator's replies between
them are summarized in brackets.

[After the eight questions were presented, the owner asked for each
decision in simple language, with its practical consequences and the
reason for the recommendation, and was answered. Then:]

> q1 - ok
> q2 - agree
> q3 - ok
> q4 - i dont know what m5 is
> q5 - ok
> q6 - ok - but i identify it as a helper candidate when we get to that roadmap item
> q7 - yes
> q8 - ok

[The orchestrator explained that M5 is the mapping brief's rule "Mechanics
are not judgment", whose label was carried into the owner's 2026-10-25
sentence, and offered for Q4: (a) drop "M5" now, so the sentence reads
"One command (a kit helper) shows…" (recommended); (b) keep it until A4b;
(c) drop the whole parenthesis. Then:]

> approve.
