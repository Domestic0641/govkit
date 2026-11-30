# Change Review findings: fix-and-prove-v2-gaps

## Round 1 (2026-11-29)

- **Provenance:** automatic, from Change Execute's delivery handoff at `c6553f1a6` (after D13's rewrite).
- **Coverage:** `new` (the first complete delivery). Isolated read-only Stage 1, Fable 5.2 low (`change-reviewer` role), session `0cde0fe4`, baseline `410e73fb2`. Result collected and validated, with no problems. The first attempt at `694ac7ecf` was refused (`review-diff-unavailable`, 113 MB diff), which led to plan round 22 and D13.
- **Stage 1 result:** 11 findings, with limitations. The reviewer ran no commands and read no raw transcripts.
- **Planner checks:** findings 1, 3, 4 and 9 were confirmed against the code and records:
  - `route.mjs:36` returns early on `none`;
  - `readiness.mjs:62` skips removed tasks;
  - the 6a pattern matches any `/a/b` token;
  - `comparison.md:12` is cut off mid-sentence;
  - the verdict table marks T2 after-6 "pass, exercised" on `167dcb915`, against "not exercised" in round 15 and the summary.

### Stage 2 dispositions

| Finding | Class | Disposition | Route |
| --- | --- | --- | --- |
| 1 `none` skips the nice-to-have check (fix 1) | Implementation defect against D2 | Accept: apply the done-list check when the section is `none`; add one no-model case | Change Execute |
| 2 `close now:` missing in T6 after-4 (fix 7) | Proof gap | Accept: read T6 after-4's return from the store and name the failed condition. Fix it with a no-model case if the cause is in the code (for example `profile: null`); otherwise state the limit | Change Execute |
| 3 6b avoided by removing a task (fix 5) | Plan limit (D6 does not cover it) | Accept as a stated limit in D6 and as a follow-up. No kit change: the card is at its size limit (finding 10) | Change Update, then Plan Review |
| 4 6a and 4b refuse on wording (fixes 3, 5) | Implementation overbuild | Accept: 6a ignores URL routes and `/dev/*`, with passing cases. 4b: one passing case for a benign mention where the pattern allows it; otherwise the remaining false-positive risk is recorded | Change Execute |
| 5 the collector depends on the text-log layout (fix 8) | Necessary complexity now; a simpler alternative exists | Accept: one sentence in `K/docs/harness-adapters.md` on the stall-on-drift behaviour; the adapter's last-reply read becomes a follow-up | Change Execute (doc); follow-up |
| 6 the roadmap's cutover and O1/O2 conditions cite the withdrawn comparison | Roadmap defect | Not a change correction. Goes to the roadmap revision in the evidence-review work, before C7b is planned | Roadmap Develop (separate) |
| 7 Human Acceptance 1 is ambiguous | Acceptance wording | The acceptance prompt states the exact decision and its conditions in the owner's words from rounds 21 and 22 | At acceptance |
| 8 the follow-ups have no durable home | Record gap | The list below stays in the archived change. Each item is routed in the roadmap revision, or as separate host work, right after completion | Roadmap Develop / host work |
| 9 stale records | Record defects | Plan text (proposal "as delivered" note, the Documentation Plan rows, notes on 2.5, 2.6 and 4.4 to 4.7) goes through Change Update. Evidence text goes through Change Execute: superseded banners on `comparison.md` and `scoring-sheet.md`, the `evidence/rebuild/README.md` paths, the verdict table header and kit column, T1 before-4, and the T2 after-6 discrepancy resolved by reading its transcript from the store | Change Update + Change Execute |
| 10 the `idea.intent` card is at 39,998 of 40,000 bytes | Known constraint | No change. Recorded for C7b and O2 | Follow-up |
| 11 the spec-impact check has no allowance for designs written before it | Migration gap | No v2 change is in flight: this repository governs itself with v1, and the test projects are deleted or idle. Recorded for C7b's migration rule | Follow-up |

### Follow-ups (finding 8)

1. Cross-project planner count: fix in C7b (owner, round 22 item 4).
2. v1's review helper reads reasoning text (`improvements/bugs/persist-isolated-review-results`).
3. The collector's dependence on the text log; use the adapter's last-reply read instead (finding 5).
4. 6b's removed-task limit (finding 3); `idea.intent` card at its size limit (finding 10); spec-impact migration rule (finding 11).
5. One real change on v2 with the real model roles before v1's skills retire (round 22 item 5).
6. A quality read against K2's reasons before cutover (round 22 item 3).
7. Live-test rules and tooling, including the "score reasonably" definition (round 22 item 6) and the eight process failures (round 20).
8. The roadmap's cutover and O1/O2 conditions (finding 6).
9. Off-host backup: the Drive restic backup stopped on 2026-08-25, and the evidence store is a single copy (host work, owner approval).
10. The review helper's 64 MB diff limit, and v2's 32 MB and 64 MB Git output caps (C7b).

### Proof for the corrections

No-model cases only. No live run (owner direction, round 20: no new run unless the owner asks). The corrected kit is checked with `check-all` and `render.mjs --sizes`. The live evidence on `K1''` and `F'` stays as made; the corrected code paths are covered by the new no-model cases only, and this limit is stated.

### Status

Owner "Appprve" to the correction round (plan round 23). Corrections delivered at `d98f733d1`; reviewed in round 2.

## Round 2 (2026-11-29)

- **Provenance:** automatic, from Change Execute's delivery handoff at `d98f733d1` (one `execute:` commit on `f479e1241`).
- **Coverage:** `bounded`. This is a delivery returned after review corrections, so the review is context-integrated in the planner session and makes no helper call. This is round 2 in the current count.
- **Scope:** the changed surfaces and the proof that depends on them: `K/bin/lib/route.mjs`, `K/bin/session.mjs`, `K/bin/lib/readiness.mjs`, `K/docs/harness-adapters.md`, the new cases in `check-actions.mjs` (groups 14 and 20) and `check-session.mjs` (group 36), and the records in task 6.5.
- **Assessment:**
  - **Finding 1:** `none` now reaches the done-list check only when the record holds a done list. Case 12 is refused, and case 3 (`none` with no nice-to-have) still passes.
  - **Finding 2:** the cause was read from the store. The worker's return omitted `--action`, which the card never asks for (`evidence.md` 6.2, quoting `transcripts/0dec6cb9.full.txt`). `closeNow` now falls back to the session's own label, and the other three conditions are unchanged. Two cases cover it: an archived return, and a return on another route.
  - **Finding 4:**
    - 6a ignores a path after an HTTP method and `/dev/*`, and still refuses `/var/log/x.log` beside a route.
    - 4b drops the clause after `not`, `never` or `without` up to `.`, `;` or a line end. The false negative this allows is stated in the code and in `evidence.md` 6.3.
  - **Finding 5:** the adapter doc sentence matches the collector's behaviour.
  - **Finding 9:**
    - both superseded banners are present, and `comparison.md`'s cut-off sentence is completed;
    - the verdict table is corrected: T1 before-4 and T2 after-6 are now "not exercised", the kit column is fixed, and the transcript location is updated;
    - the saved `verdict.json` files are left as written, which is correct under round 20.
  - **Overbuild:** none. Each change is the smallest one that closes its finding.
- **Checks (planner):**
  - `evidence/6.6-check-all.log`: nine checkers ok, no failures, 344.9 s.
  - `render.mjs --sizes`: every item ok, `idea.intent` at 39,998 of 40,000.
  - `openspec validate --strict`: valid.
  - Tasks: 44 of 44.
- **Limit (stated):** the live evidence covers `K1''` and `F'`, not these corrections. Findings 1, 2 and 4 rest on no-model cases only (owner direction, round 20: no live run).
- **Result:** no new finding. Delivery is stable and ready for acceptance.

### Human Acceptance 1: the owner's decision

The proposal named this the promotion decision, "on `comparison.md` and the summary in `evidence.md`". The comparison was withdrawn (round 20), so the decision rests on the summary as read, not on a scored comparison (round 1 finding 7). The decision to record, in the owner's words:

- round 21: "We will proceed with cutover", with the in-depth evidence review next, gathered by a cheap model and audited by Fable;
- round 22, the conditions before or within cutover:
  - a quality read against K2's reasons before cutover (item 3);
  - the cross-project planner count fixed in C7b (item 4);
  - one real change on v2 with the real model roles before v1's skills retire (item 5).

Result: **passed**. Owner "Accept" (2026-11-29), in answer to the single question "do you accept this change on that decision, and approve completion?". This accepts the change on the decision above and approves Change Complete. Limits carried: the live evidence covers `K1''` and `F'`, not the round 1 corrections; the comparison was withdrawn, not passed; preserving relied-upon commits was waived for this branch's history (D13).
