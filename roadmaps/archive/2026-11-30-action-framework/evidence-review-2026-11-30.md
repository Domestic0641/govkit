# Action framework: evidence review of 2026-11-30

This file supports the roadmap's item L and its corrections of 2026-11-30.
It records where each correction and placement came from, so that the
person who plans item L does not repeat the review. It holds no raw run
data and grants no planning or implementation authority.

## How the review was made

The owner asked for the full scope of post-cutover enhancements that the
evidence supports, reconciled against the roadmap, starting with live-test
rules and tooling that prevent K3's mistakes cheaply (owner, 2026-11-29
and 2026-11-30). No run was scored and no verdict on either kit was made
("there will be no more automatic scoring or disqualification of
evidence").

- Two readers (Sonnet 5.5 medium) listed the pitfalls (P1 to P33) and the
  enhancements (E1 to E33) from K3's records, the lessons packet and the
  archived changes. A third (Haiku 5.5) answered three questions from
  round 1's raw runs (Q1 to Q3). The planner (Opus 5.5 medium)
  re-checked the readers' quotes against their sources and read the
  folders the second reader missed (G1 to G4).
- Fable 5.2 medium audited the reconciliation (findings A1 to A14, none
  blocking). Every finding was accepted.
- Cost at list prices: about $18.30 in all, of which the audit was about
  $12.54; the owner accepted the overrun on 2026-11-30.
- The working files stay in the owner's evidence cache, outside Git.

## Owner decisions of 2026-11-30

- No simulated owner: the session that runs a test applies a written
  behaviour script with judgment, and escalates a question the script does
  not cover to the test's planner. Keyword-matched replies are not used.
- O4 folded into O1; O3 parked until O1 and O2 report.
- The quality read against K2's reasons is taken in C7b, on its real
  change together with round 1's runs.

## Source key

- **RM:** `roadmaps/action-framework/roadmap.md` before this revision.
- **K3E, K3F, K3PR:** K3's archived `evidence.md`, `findings.md` and
  `plan-review.md` in
  [fix-and-prove-v2-gaps](../../../openspec/changes/archive/2026-11-30-fix-and-prove-v2-gaps/).
- **LCI:** the packet
  [live-check-design-lessons](../../../improvements/archive/2026-11-30-live-check-design-lessons/improvement.md).
- **OPN:** the independent written opinion on K3's way forward (Fable 5.2,
  2026-11-29), held in the owner's evidence cache. It is an opinion, not
  a run result.
- **rawchecks, audit, pitfalls:** the working files of this review, in the
  owner's evidence cache. Run names such as `r1-v1-3` are K3's round 1
  runs, whose raw data is in the read-only store K3E names.

## Roadmap text that no longer held

| # | Roadmap text (line numbers at `main@61a27f422`) | Correction |
|---|---|---|
| R1 | Cutover line RM:368-375: "fixed and each proven by a focused live test (K3)" and "a v1-versus-v2 comparison that meets the promotion rule, with cost judged against W1's measured baseline ... blind quality scoring" | State as delivered: K3's fixes delivered; fixes 2, 3 and 8 rest on no-model cases only (K3E:560, :595). The comparison was withdrawn, not passed; no cost premium was measured or accepted (K3E:596). Replace the requirement with the owner's decision (K3F:79-87): "We will proceed with cutover", with three conditions: a quality read against K2's reasons before cutover; the cross-project planner count fixed in C7b; one real change on v2 with the real model roles before v1's skills retire. |
| R2 | O1 "Quality held" RM:455-457 and proof RM:484; O2 RM:541-542 and RM:562 | "Quality held" = a quality read under item L on two or three tasks of different shape against a recorded baseline (OPN:138, :154); readers write verdicts with quotes, a second reader confirms each failure, results n of m with misses listed (K3PR:398). The owner decides whether a saving ships. |
| R3 | C7b boundary RM:2667-2668: "a change to v2 after that decision returns to K3's comparison" | "A change to v2 after that decision needs the owner's yes; one that touches agent judgment gets a focused live test read by the owner's rule of 2026-11-29 (facts from scripts, reader verdicts with quotes, a second reader for each failure, n of m)." Uses the owner's rule directly, so C7b does not wait for L (A6). |
| R4 | K3 entry RM:2485-2624 reads as planned | Add "As delivered": the fixes and focused tests were delivered with stated limits (T1, T2, T3 and T5 did not reproduce the old failure; fixes 2, 3 and 8 have no live test; T2 has no exercised run on the final kit, K3E:597). The kit was frozen (`F`, then `F'`) and round 1's six runs were made and stand unscored. Withdrawn by the owner (round 20): the blind packet, the scoring sheets, the decision rule and round 2 (K3E:526). Accepted on the owner's decision (R1). History otherwise unchanged. |
| R5 | "Promotion decision" as a future event: RM:328, :335, :471, :628-629, :661-663, :2663 | Record it as taken: "the owner's decision of 2026-11-29 (K3 Human Acceptance 1)". RM:469-471 ("pays down any cost premium the owner accepts at the promotion decision") becomes "lowers v2's cost; no premium was measured at the decision". |
| R6 | Post-cutover list fixed at four items: RM:400-401, :413, :469, :616-625, :650, :652-666 (sequence table), :679, :681 | Sequence after cutover becomes L, O1 (with the former O4), O2, O3 (parked); C7b's v2 first sequence (RM:650) and Completion (RM:679-681) name L too. |
| R7 | RM:2282: K1 "merges C7a's result each time C7a integrates" | Order recorded as reversed in `2026-11-26-carry-v1-changes/evidence.md:410` (E25, verified by the audit). Correct the sentence. |

## Item L: the evidence behind each part

Owner (2026-11-29): "new rules and tooling around live tests so that we can do live tests efficiently, repeatedly, get the highest quality evidence possible, interpret it and score that evidence reasonably. Prevent all of the mistakes that were made in this change and do so with as little money and time as possible." Owner (2026-11-30): "First item to consider is enhancement to the live test / agent behavior test process".

Why a separate item before O1: O1 and O2 end in a quality read (R2); with L folded into O1, one change would build the apparatus and be judged by it, as K3 did (K3E:126). A rules-only change cannot fix what is code: the escalation of unscripted questions, run numbering, preflight refusals (audit, question 3). The 34 lessons were never landed as rules (LCI:9), so landing them is part of L.

Simplest complete form (audit, question 3; replaces v1's L1-L9):

| Part | What | Prevents (pitfalls) | Key evidence |
|---|---|---|---|
| L-a. Reading rule | Scripts report end-state facts only and never print a verdict (no PASS/FAIL for an unscored row); a reader writes the verdict with quotes; a second reader confirms each failure; results n of m with misses listed; a run is set aside only by a reader with a reason and a quote and stays listed; each run's record says whether the fix's own mechanism fired | P1, P19, P23, P24 | owner rule K3PR:398, K3E:507; r1-v1-3 `driver.log` l.13 prints "FAIL O-1" for a row `verify.json` leaves `pass: null` (audit A3) |
| L-b. Start at the stop under test | A no-model walk reaches the stop under test before any paid run; a focused test starts at the action under test from a saved fixture state (Git bundle) where one exists; "not exercised" is decided by a reader | P8, P10 | 41 of 100 focused runs not exercised (OPN:10, :23); OPN:121, :142 |
| L-c. Preflight refusals | One command builds the fixture with a fixed commit order; preflight refuses to start when the installed kit commit differs from the brief's, the commit order is wrong, an idea or session name is already open on the host, or the provider balance or model differs from the batch's; the "before" arm is the kit the recorded failure came from; the failure is reproduced once before before-fix runs are budgeted | P3, P4, P11, P12, P13 | OPN:117-121; K3PR:48; K3E:390 (103 stale session rows) |
| L-d. No simulated owner (owner, 2026-11-30) | No keyword-matched or scripted replies: the session that runs the test applies a written behaviour script with judgment; a question the script does not cover is escalated to the test's planner; each answer records the question it answers; idle never ends a run; a stop names what each session waits on | P6, P7, P17 | rawchecks Q2 (one Haiku read, no second reader: 4 of 37 fit, 13 do not, 20 unclear; 6 from the catch-all); audit substring check: in 28 of 37 rows the matched text is not in the visible message; planner-checked r1-v1-1 #6 (`accept` fired on reasoning text; completion approved in answer to a premise question); r1-v1-3: the plan session asked "run Stage 1 externally ... or tell me to stop", the stand-in replied to another session on "optional", the run was then marked `stalled` (A1, planner checked `driver.log` l.4-6) |
| L-e. One record per run | Unique run id and folder; nothing overwritten or shared; the record lists the kit commands the run executed, so a later fix names only the runs it affects; apparatus scripts live in the change folder | P15, P16, P21 | K3E:326; OPN:124 |
| L-f. Counts and cost | Behaviour the kit decides by command gets no-model cases; model behaviour gets two runs, stopping if they agree and match expectation; a kit comparison uses two or three tasks of different shape, one or two runs each; the owner approves each batch with its count, model, cost cap and stop rule; cost reported per run and per batch in tokens and dollars; a cost claim is compared with earlier measurements before it is stated | P9, P14, P18 (owner rounds), P20, P25 | OPN:136-138; no dollar figures in any K3 record (pitfalls reader) |
| L-g. Raw data outside Git | Raw run data never committed; one read-only store with manifest and checksums referenced from the change | P26, P27 | K3E:606 (store, manifest, bundle exist); off-host backup is a host dependency, not part of L |
| L-h. Where it lands | Rules go into the v2 kit's testing rules (exact path to fix at Change Initiate; today `docs/testing.md` "Check agent behaviour live" and the `live-check` role); the run command stays in this repository outside the release payload until a second project needs it (LCI:289-291); L states how it meets or replaces the interim test-run budget (`docs/testing.md:291`, rule 5 at :307, OPN:148); live-check-design-lessons is used in full and archived | P28; E29; K3 follow-up 7 | LCI:9 |

Placed without a rule (stated honestly): P22 (kit defect found after freeze), P31 (whole-checker reruns; covered by the interim budget), P29 (cheap run model only; L-f lets a batch name its model), P30 (web access, one source: disable unless the test needs it), P32 (the live evidence's reviewer is not the change's planner: already the brief's rule), P33 (last corrections unproven live: stated limit, K3).

Cut from v1 (A11): a Plan Review rule for failed focused tests (P18's cause was keyword verdicts, removed by L-a); kit-payload tooling; the off-host copy; the v2 collector fix (moved to O1).

Primary real-use proof: a no-model case that fails before and passes after for each preflight refusal (kit commit, commit order, open name), for the escalation of a question the behaviour script does not cover (including one asked in another session) and for the facts-only report; one dry run and one small focused live test on v2 showing the command runs end to end with a two-reader verdict sheet and a cost line, reported as plain counts beside K3's (not exercised 41 of 100; stalled 3 of 6). O1's quality read is O1's proof and depends on L.

Boundaries: no kit action or owner stop changes; v1 is not changed; the owner approves each batch (count, model, cost cap, stop rule).

## Other enhancements: placement

| Enhancement | Evidence | Place |
|---|---|---|
| Cross-project planner count (E17) | K3 follow-up 1; owner round 22 item 4 | C7b outcome |
| One real change on v2 with the real model roles (E20) | K3 follow-up 5; round 22 item 5 | C7b proof, before v1's skills retire |
| Publishing path and GitHub policy never run live (reader 2 live-test list) | `2026-11-25-change-complete-and-review-dispose/evidence.md:65` | C7b's "one real change" proof covers it if that change publishes on GitHub; not verified whether C7a ran it |
| Quality read against K2's reasons (K3 follow-up 6) | round 22 item 3; limit (A13): round 1's stand-in made exactly the bare approvals K2's reasons name, on both kits (rawchecks Q2, e.g. r1-v2-1 #4), and the delivered change is two characters, so a blind read of round 1 cannot separate kit from stand-in on that reason | C7b, read on C7b's real change together with round 1 (owner, 2026-11-30) |
| 64 MB review-helper diff limit; v2's 32/64 MB Git output caps | K3 follow-up 10 | C7b |
| Spec-impact migration rule | K3 finding 11 | C7b migration rule |
| v1 review helper reads reasoning text; `persist-isolated-review-results` | K3 follow-up 2; second case r1-v1-3: the helper's result was the 10-byte "and a line" from the brief's own marker sentence while the reviewer's visible reply is 14,254 characters (audit A2, inference) | C7b: v1 retires; v2 keeps a collected result in `dispatch.json` (planner read `bin/lib/dispatch.mjs`; not audited); close the packet with its trace. Until then C7b's own v1 reviews carry this defect: a short or empty result means read the reviewer session first |
| v2 collector reads the text log, not the adapter's last reply | K3 follow-up 3; K3F:23 | O1 ("one command for a review's mechanics", RM:451-453) |
| 6b's removed-task limit | K3 finding 3 | O2 |
| `idea.intent` at 39,998 of 40,000 | K3 finding 10 | O1 / O2 (O2 replaces the card) |
| `record-header` reprint; card cut by `head` (E1, E2); pass-offs deferred list (E15); external review efficiency candidates (E16) | card-delivery-design; pass-offs `ceremony.md` | O1 (already: RM "What remains ... of R2b's deferred list"); status after later changes to confirm at O1 start |
| Smaller cards, managed rule context, rules on demand (E3, E4); trial candidates 2, 3, 5, 6 (G1) | planning-action-commands follow-up ideas; `2026-11-20-trial-outcome-cards/findings.md:75-83` | O1 and O2 (already) |
| Trial candidate 1 (single change or sequence on the route) | same | already replaced by O2's `plan.shape` (RM:621-622) |
| Trial candidate 4 (route checks "sound" lists through Self-check; `write-meaning` bookkeeping) | same | O1 (mechanical bookkeeping); one source |
| Reprinting rules after compaction unproven (E5); compaction packet (E31) | card-delivery-design; packet | O2 rules on demand; packet stays |
| `no-sequencing` refused before entry (E6) | `2026-11-20-card-delivery-design/evidence.md:528` | O2 (`plan.shape` replaces the route) |
| Stale "Edit in the browser" (E7) | verified present: `openspec-kit2/framework.md:24` | C7b (documents become normative) |
| Workspace archived while workers run (E11); executor has no work id (E14) | `2026-11-21-routes-that-start-sessions/evidence.md:30`; `2026-11-24-change-execute-and-delivery-review/evidence.md:617` | O1 (former O4); one source each |
| Return-path refusals not reached live (E12); waiter lock (E13) | records: accepted residual risk | accepted, not placed |
| Non-GitHub limits (E22) | K2 | O1 (former O4) |
| Worked examples (G2); dropped boundary clauses (G3); R2-A, R2-B (G4) | adopt-outcome-cards :113; slim-rules :36; change-write :75-76 | already in RM (l.1853-1873, l.1461, l.1969) |
| Checker run-time target missed (E23); area-based test selection packet (E26) | bound-checker-run-time findings :46; packet | packet stays; not this roadmap |
| Executors miss carried duties (E24) | carry-v1-changes findings :20, :35 | L focused test if it recurs; status not verified |
| Session-interface gaps P1-P11 (E9); planning gaps G2, G5, G7, G9, G10, G12, G13, G14, G15 (E10); framework-server coverage (E8) | design changes | unsupported as current defects (status after later changes not verified) |
| Line endings (E27); bulk-rewrite guard (E28); job worker titles (E30); cheap classifier (E32); domain packs (E33) | active packets | not this roadmap; C7b turns each active packet into an idea (RM:2647-2648) |
| Off-host backup (E21) | host fact | host work awaiting the owner; dependency of L-g |

## Not settled

Reader 1 raw-run questions 2-4, 7, 8 and reader 2's five status checks were not run; none changes a placement. The 108-run count against 100 + 6 is not reconciled. T2 on the final kit: evidence.md (corrected, later) says none; the opinion says once.
