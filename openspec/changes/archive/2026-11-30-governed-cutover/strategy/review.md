# Strategy review (task 7.3)

Reviewer: Fable 5.2, work session of 2026-11-30, at `change/governed-cutover@747f5a0d9`.
This file reviews the drafts and changes none of them. Task 7.4 applies what
the owner accepts.

## Result in short

| Check | Count |
|---|---|
| Roadmap items accounted for | 52 of 54 |
| Parts of the seven items still to run, present in the sequence | 41 of 41 (detail shortened in places; see gap 3) |
| Decisions accounted for | 85 of 89 (63 stated in the drafts, 22 by link to the archived roadmap only) |
| Open questions accounted for | 31 of 37 (19 stated in the drafts, 12 by link only) |
| Sweep candidates confirmed | 11 of 26 |
| Sweep candidates dropped | 15 of 26 |
| Gaps listed | 12 |

The sweep's open check: **no**. `review.worker`'s result is not written to a
ledger entry before its session ends. It is saved to a file first, so the
lesson is met in substance. Details are in Part 2.

## What was read

- `openspec/changes/governed-cutover/design.md`, D8.
- Drafts under `openspec/changes/governed-cutover/strategy/`:
  `action-framework/intent.md` and `sequence.md` in full; the three idea
  intents (summary, objective to open questions, evidence, self-check);
  the closing notes for `action-framework`, `action-framework-conversion`,
  the two cut roadmaps and the packets `live-check-design-lessons`,
  `title-close-and-resume-job-workers` and `persist-isolated-review-results`;
  `sweep.md` in full.
- `roadmaps/action-framework/`: `roadmap.md` lines 1 to 876 (objective, source
  direction, principles, cutover line, L, O1, O2, O3, H, V, current sequence)
  and 2616 to the end (K3's "As delivered", C7b, Completion) in full;
  `owner-direction.md`, `evidence-review-2026-11-30.md` and
  `b1-design-inputs.md` in full; `placement-decision.md` (decision,
  conditions, limits); `weight-assessment.md` (mitigations, alternatives);
  `procedures-outline.md` (method, findings, "What the placement model must
  settle"); `review.md` lines 1 to 186 (the three records of 2026-11-30).
- `openspec-kit2/framework.md` (`review.worker`, `reviewer-dispatch`, the
  session start refusals, the launch rule) and
  `openspec-kit2/bin/reviewer-dispatch.mjs`, `bin/lib/dispatch.mjs`,
  `bin/install.mjs`.

**Limits.**

- The 26 finished items (roadmap lines 877 to 2615) were read by heading and
  by keyword search for open or deferred points, not line by line.
- `review.md` after line 186 and `review-history/` were not read. They record
  earlier revisions that the roadmap text already carries.
- Twelve of the sweep's 26 quotes were re-checked against their sources; all
  twelve match. The other fourteen rest on the sweep's own script.

**How "accounted" is marked.**

- **yes**: stated in the drafts.
- **link**: not stated in the drafts. It is history that ended before cutover
  or was delivered by a finished item, and stays in the archived roadmap
  folder that the intent links (design D8).
- **no**: still bears on work after cutover and is in no draft.

## Part 1. Roadmap coverage

### Items: 52 of 54

| # | Source item | Where it lands | Accounted |
|---|---|---|---|
| 1–3 | B1, B1b, B3 | sequence, "Delivered before cutover" | yes |
| 4–11 | C1, P, W1, W2, C2, C3a, C3b, Sa | same | yes |
| 12–15 | W3, M1, M2, M3 | same | yes |
| 16–22 | Sb, C4, R2a, C5, C6, R2b, C9 | same | yes |
| 23–26 | K1, C7a, K2, K3 | same; K3's limits under "K3's proof has limits" | yes |
| 27 | E (merged into C4 and C5, 2026-11-21) | same, "Item E was merged" | yes |
| 28 | R2 (heading kept; split into R2a and R2b) | not named; only R2a and R2b are | no |
| 29 | K4 (merged into K3, 2026-11-27) | not named; only "K3's scored comparison and its second round (withdrawn)" | no |
| 30 | O4 (folded into O1) | sequence item 3 and Decisions | yes |
| 31 | C7c (replaced by the clean break) | sequence item 1 decisions | yes |
| 32 | C7b | sequence item 1; intent Done 1 | yes |
| 33 | L | sequence item 2; intent Done 2 | yes |
| 34 | O1 | sequence item 3; intent Done 3 | yes |
| 35 | O2 | sequence item 4; intent Done 4 | yes |
| 36 | H | sequence item 5; intent Done 5 | yes |
| 37 | V | sequence item 6; intent Done 6 | yes |
| 38 | O3 | sequence item 7; intent Done 7 and question 1 | yes |
| 39 | Step 10: the real change on v2 (not an item) | sequence item 1 real-use scenario; idea `guard-bulk-rewrite-commands` | yes |
| 40 | Dropped: the escalation ladder and the inbox | intent Boundaries, Out | yes |
| 41 | Dropped: the draft's B4 (isolated review worth its cost) | same | yes |
| 42 | Dropped: B6 (Paseo panel spike) | same | yes |
| 43 | Dropped: C8 (session graph, control panel, inbox) | same | yes |
| 44 | Dropped: Pi adapter as its own harness, working `branch`, Claude Code adapter | same | yes |
| 45 | Dropped: moving an active change under a new sequence (AD124) | same; sequence "Delivered before cutover" | yes |
| 46–54 | Handoff item 44, parts (a) to (i) | sequence: "divided among these items", with part (f) spelled out | yes |

Parts of the seven items still to run, checked bullet by bullet against the
roadmap:

| Item | Parts in the roadmap | Present in the sequence |
|---|---|---|
| C7b | 7 outcome parts and the step after the merge | 8 of 8 |
| L | 8 parts (no simulated owner; facts and verdicts; start at the stop; preflight; one record; counts and cost; raw data; where it lands) | 8 of 8 |
| O1 | 11 (moved to C7a; `change.complete` command; creation command; ledger entries; rule-printing commands; C6 and R2b leftovers; local checkout; review mechanics; hardening; `idea.intent` size; quality held) | 11 of 11 |
| O2 | 10 (two actions; tools on demand; one owner stop; rework; one execution action; trace; rules when needed; old records; removed-task limit; quality held) | 10 of 10 |
| O3 | 2 (outcome; AD278 until then) | 2 of 2 |
| H | 1 | 1 of 1 |
| V | 1 | 1 of 1 |

Every part is present. Several are shortened to one line; gap 3 lists what the
shortening leaves to the archived roadmap.

### Decisions: 85 of 89 (63 yes, 22 link, 4 no)

Principles (roadmap, "Principles"):

| # | Decision | Where it lands | Accounted |
|---|---|---|---|
| P1 | Build only from adopted text | not in the intent's list of principles that still hold | no |
| P2 | Weight is measured and bounded | intent, principles; constraint on card size | yes |
| P3 | The v2 test environment (before cutover) | ends at cutover by its own words | link |
| P4 | Reuse today's helpers | not in the intent's list | no |
| P5 | The front end stays working | not in the intent's list | no |
| P6 | Experiments come before the builds they test | B items all done | link |
| P7 | Move things upstream | intent, principles | yes |
| P8 | Simplest design first; no governance in harness extensions | intent, principles; question 2 | yes |
| P9 | Enforce the existing protected-meaning rule | intent, principles | yes |
| P10 | The agent does the thinking | intent, principles | yes |
| P11 | The action sets the boundary | intent, principles | yes |
| P12 | Prose is the last resort | intent, principles | yes |
| P13 | Keep the trace to the original kit | intent, principles and constraint | yes |
| P14 | Track v1 until cutover | ends at cutover by its own words; K1 listed | link |

Owner decisions (roadmap "Source direction" and "The cutover line",
`owner-direction.md`, `placement-decision.md`, `weight-assessment.md`,
`b1-design-inputs.md`, the evidence review):

| # | Decision (date) | Where it lands | Accounted |
|---|---|---|---|
| 1 | Develop the roadmap from the `osgk-design` draft (2026-10-27) | history | link |
| 2 | No selector between v1 and v2 (2026-10-28) | sequence, Rejected | yes |
| 3 | The promotion rule is the cutover bar | sequence, Decisions (replaced by the cutover decision) | yes |
| 4 | Routing adapter, related ideas, session index and fork before cutover | sequence, Decisions (simplest design); R2a listed | yes |
| 5 | Today's tools keep working until cutover | ended at cutover | link |
| 6 | Later work moves to the owner-configured models roadmap | intent, Out (now dropped) | yes |
| 7 | Runtime and conversion run concurrently | history | link |
| 8 | Seamless routing at cutover | delivered (Sb, R2b) | link |
| 9 | Scope check on every message, later a static rule | sequence, Decisions ("no per-message hook") | yes |
| 10 | Move things upstream | intent, principles | yes |
| 11 | Escalation ladder after cutover; tiers and round limit kept | intent, Out; sequence item 7 (AD278) | yes |
| 12 | The simplest design (2026-11-15) | sequence, Decisions | yes |
| 13 | The kit after cutover: one harness-neutral session interface; any owner-prescribed orchestration; cleanup at every integration (2026-11-16) | sequence, Decisions, for the interface; the other two are delivered (R2b, C6) | yes |
| 14 | Paseo is the engine, Pi the harness under it | sequence, Decisions | yes |
| 15 | Fork becomes a new planner from a follow-up and `branch` | intent, Out (`branch`); R2a listed | yes |
| 16 | Placement option 3 (2026-11-17) | sequence, Evidence and Decisions | yes |
| 17 | Sequence re-cut into thirteen changes (2026-11-18) | history | link |
| 18 | Pi adapter and `branch` after cutover | intent, Out | yes |
| 19 | Every pass-off proven before cutover | delivered (R2b) | link |
| 20 | A card size budget is a cutover condition | intent, constraint; sequence, Constraints | yes |
| 21 | The front end stays read-only and does not ship to projects | C9 is listed; the rule itself is not stated | no |
| 22 | Handoff item 44 is owned here | sequence, "Delivered before cutover" | yes |
| 23 | Cost part of the promotion rule changed (2026-11-18) | sequence, Decisions | yes |
| 24 | C3 split; test environment simulates a hosted project | C3a, C3b listed | link |
| 25 | S split; failure survey first | Sa, Sb listed | link |
| 26 | Closing finished sessions carried by C6 | C6 listed | link |
| 27 | W3: delivery portable, rules loaded once, steps routed | W3 listed | link |
| 28 | Start with less, let the agent work freely, keep the originals (2026-11-20) | intent, principles | yes |
| 29 | What the owner wants from each action; how to simplify | sequence, Decisions (owner's stops); `owner-direction.md` linked | yes |
| 30 | The next phase: a working kit quickly, optimisation afterwards with the new kit (2026-11-20) | intent, Objective; sequence, Decisions | yes |
| 31 | The cutover decision and its three conditions (2026-11-29) | sequence, Evidence and Decisions | yes |
| 32 | The last two conditions moved to just after the merge (2026-11-30) | sequence, Evidence; item 1 | yes |
| 33 | The reading rule (2026-11-29) | intent; sequence, Decisions | yes |
| 34 | No simulated owner (2026-11-30) | sequence item 2 and Decisions | yes |
| 35 | L first; O4 into O1; O3 parked | sequence, Decisions | yes |
| 36 | The quality read is on the real change together with round 1 | sequence item 1 | yes |
| 37 | One clean break; revert is the way back | sequence item 1 and Decisions | yes |
| 38 | One idea per roadmap, one objective, one sequence | intent, authority; sequence, Decisions | yes |
| 39 | Owner-configured models roadmap cut, replaced by O3 | intent, Out; sequence item 7; closing note | yes |
| 40 | Test-suite standards roadmap cut | closing note `test-suite-standards.md` | yes |
| 41 | Three packets kept, live-check folded into L, the rest let go | intent, Out and self-check; closing notes | yes |
| 42 | v2 renamed to `.openspec-kit/` | sequence item 1 | yes |
| 43 | Git-limit raise and spec-impact allowance dropped | sequence, Rejected | yes |
| 44 | Moving projects and the release come after cutover; the owner may move them earlier | sequence items 5 and 6 | yes |
| 45 | The published kit in the main checkout governs every change | sequence item 1 scope | yes |
| 46 | A change to v2 after the decision is proven under the reading rule and does not wait for L | intent, Boundaries | yes |
| 47 | Windows after cutover (2026-11-25) | intent, Out; sequence, Decisions | yes |
| 48 | Streamlining after cutover: O1, O2, O3 (2026-11-25) | sequence items 3, 4 and 7 | yes |
| 49 | C7 split; fixes bundled into C7a (groups 1 and 2) | sequence item 3 scope ("Built before cutover in C7a") | yes |
| 50 | Carry v1's changes (K1) and the standing rule until cutover | K1 listed; ended at cutover | link |
| 51 | Local-only integration on a non-GitHub origin (K2) | K2 listed | link |
| 52 | The local checkout follows what is published, in O1 (2026-11-26) | sequence item 3 | yes |
| 53 | After "do not promote": review-mechanics command, rules when needed, old records readable, O4 (2026-11-27) | sequence items 3 and 4 | yes |
| 54 | K3 and K4 merged, focused live tests first | K3 listed; K4 not named | link |
| 55 | Split at the switch (option "A"), later replaced | sequence, Decisions | yes |
| 56 | The owner's stops, and when the owner is brought back in | sequence, Decisions | yes |
| 57 | A same-context review is not independent and its record says so | delivered in the kit | link |
| 58 | A finding goes to the action where its decision was settled | sequence item 4 ("rework goes back to the right action") | yes |
| 59 | Follow-ups are parked and managed strategically | delivered in the kit | link |
| 60 | How the framework is to be simplified | intent, principles | yes |
| 61 | Trace back when a test shows unwanted behaviour | sequence, Decisions and Revision triggers | yes |
| 62 | "Appprve all three" (card redesign, the 2.5 million bar, one trial run) | intent, Evidence (the bar); M2 listed | yes |
| 63 | Accepted with the next phase: cost near 3 million tokens until after cutover, one large change | M3 listed | link |
| 64 | The owner's approval principle (B1) | intent, principles (protected meaning) | yes |
| 65 | Placement conditions 1 to 4 | item P listed | link |
| 66 | Weight mitigations 1 to 5 | W1, W2 listed | link |
| 67 | Suggested models and the delivery-review level (2026-11-21) | all for finished items | link |
| 68 | AD278: the starting position stays (2026-11-23) | sequence item 7 | yes |
| 69 | L's rules go into v2's testing rules; the run command stays out of the payload until a second project needs it | sequence item 2 and Revision triggers | yes |
| 70 | A saving that lowers quality does not ship; the owner decides | sequence item 3; intent, Success 3 | yes |
| 71 | O2's boundaries (principles 10, 14, 15; `review.isolation`; `tasksDoneCheck`; no merge of `change.write`) | sequence item 4 scope | yes |
| 72 | The 2.5 million target and the external projection are not targets | intent, Evidence | yes |
| 73 | The Completion rule | intent, Done 1 to 7 | yes |
| 74 | Rejected: cutting over the planning half first; placement options 1, 2 and 4; L in O1; rules-only L; keyword stand-in; K3's scored comparison | sequence, Rejected | yes |
| 75 | No more automatic scoring or disqualification of evidence (2026-11-29) | intent (reading rule); the sentence "No run is set aside by a rule" is not in the sequence (gap 3) | yes |

### Open questions: 31 of 37 (19 yes, 12 link, 6 no)

| # | Open question | Source | Where it lands | Accounted |
|---|---|---|---|---|
| 1 | Is O3 pursued? | roadmap, O3 | intent question 1; sequence item 7 | yes |
| 2 | A Pi SDK orchestrator or a write check | roadmap, after M3 and "Not yet assigned" | intent question 2 | yes |
| 3 | AD125, offered to the owner as a follow-up | roadmap, item 44 (f) | intent question 3 | yes |
| 4 | The exact file for L's rules | roadmap, L | sequence item 2 | yes |
| 5 | How L meets or replaces the interim test-run budget | roadmap, L | sequence item 2 | yes |
| 6 | The disposition of `live-check-design-lessons` | roadmap, L | settled: folded into L (sequence item 2, closing note) | yes |
| 7 | Which of R2b's deferred list still apply | evidence review | sequence item 3 | yes |
| 8 | K3's removed-task limit | roadmap, O2 | sequence item 4 | yes |
| 9 | Whether H and V move earlier | roadmap, sequence table | sequence items 5 and 6 | yes |
| 10 | Readers' raw-run questions and status checks not run | evidence review, "Not settled" | sequence, Evidence | yes |
| 11 | The 108-run count against 100 plus 6 | same | sequence, Evidence | yes |
| 12 | T2 on the final kit | same | sequence, Evidence | yes |
| 13 | Who decides delegation in execution | `owner-direction.md` | sequence item 7 (AD278 holds until O3) | yes |
| 14 | One session for simple work: untested | `owner-direction.md` | left to C5, which is listed; not re-checked here | link |
| 15 | Small revisions in the planner's context: untested | `owner-direction.md` | left to C6, which is listed; not re-checked here | link |
| 16 | When to revisit placement option 1 | `placement-decision.md` | sequence, Revision triggers | yes |
| 17 | How often plans are abandoned was not measured | `placement-decision.md` | archived file | link |
| 18 | Claude Code's part size | roadmap, W3 | no adapter is built; the adapter is in the intent's Out | link |
| 19 | Whether planning agents can work from rule summaries alone | roadmap, M1 | "answered in use" by later items | link |
| 20 | Whether B6 returns | roadmap, dropped list | intent, Out: only as a new idea | yes |
| 21 | Moving an active change under a new sequence (AD124) | roadmap, R2a | intent, Out: dropped | yes |
| 22 | Executors miss carried duties (E24): "L focused test if it recurs; status not verified" | evidence review | nowhere | no |
| 23 | The publishing path and the GitHub policy were never run live; the real change covers it only if it publishes on GitHub | evidence review | nowhere | no |
| 24 | Off-host backup (E21): host work awaiting the owner, a dependency of L's raw-data store | evidence review | nowhere | no |
| 25 | Return-path refusals and the waiter lock (E12, E13): accepted risk | evidence review | archived file | link |
| 26 | Session-interface and planning gaps (E8, E9, E10): status not verified | evidence review | archived file | link |
| 27 | Limit on the quality read (A13): round 1's stand-in made the bare approvals K2's reasons name, on both kits, so round 1 cannot separate kit from stand-in on that reason | evidence review | nowhere; sequence item 1 names round 1 without the limit | no |
| 28 | "The executor" in the owner's words is read as "the session that runs the test"; the owner can correct it | `review.md`, 2026-11-30 | nowhere | no |
| 29 | When Windows support comes | roadmap, C7b and H | intent, Out | yes |
| 30 | An editing front end would be a new idea | roadmap, C9 | archived roadmap | link |
| 31 | Can v2 hold a broad objective with one sequence? | roadmap, C7b | design D8; sequence self-check | yes |
| 32 | Trial candidate 4 (route checks through Self-check; `write-meaning` bookkeeping), placed in O1 | evidence review | nowhere | no |
| 33 | `no-sequencing` refused before entry (E6), placed in O2 | evidence review | settled by `plan.shape` replacing the route; not named | link |
| 34 | Pitfalls placed without a rule (P22, P29 to P33) and the parts cut from the first draft of L | evidence review | archived file, cited from sequence item 2 | link |
| 35 | Applying the approval principle to v1's workflows | `b1-design-inputs.md` | moot: v1 is removed | link |
| 36 | A related-targets view | `b1-design-inputs.md` | sequence, Earlier inputs (R2a) | yes |
| 37 | What the placement model must settle (ten points) | `procedures-outline.md` | sequence, Earlier inputs (M2, M3) | link |

## Part 2. Sweep candidates: 11 confirmed, 15 dropped, of 26

| # | Candidate | Verdict | Reason |
|---|---|---|---|
| S1 | Rules with numbers and automatic checks | confirm | L must say how it meets or replaces the interim budget. This is why that budget has numbers, and it is in a roadmap L does not name. Carry as a key research finding of item 2, not as a decision. |
| S2 | Budgets that proved meaningful; failure reporting | drop | It is about test-suite lanes and timeouts, not live tests of agent behaviour. The owner cut that roadmap and said new testing standards ideas come after cutover. |
| S3 | Concurrent heavy runs fail by timeout | confirm | Live batches will share this host with other sessions, and L's preflight list has no load or one-at-a-time rule. Carry as one open question of item 2. |
| S4 | Starting and checking a run from outside the session | drop | A design detail of a run command that is not designed yet, taken from a "future idea" that was never a decision. L already says idle time never ends a run and a stop names what each session waits on. |
| S5 | Test selection falls back to the full run | drop | The owner cut the packet; the sweep itself calls it weak; L does not cover test selection. |
| S6 | Proportion, decidability and the spend ladder | confirm | The roadmap's evidence review says the packet "is used in full" and that landing its 34 lessons "is part of L". The sequence says only "main input". See gap 2: one sentence in item 2 carries S6, S8, S9 and S10 together. |
| S7 | "Invalid (setup)" against "no run is set aside by a rule" | confirm | A real conflict between the packet L takes in and the owner's rule of 2026-11-29. Carry as an open question of item 2, for the owner. |
| S8 | Calibrate limits, judge the outcome, stop only for death and safety | confirm | As S6. L requires a stop rule for each batch and gives no way to choose one. |
| S9 | Reset after two runs that do not decide | confirm | As S6. |
| S10 | A clean environment and cleanup for live runs | confirm | As S6. v2's live runs use the same Paseo adapter, and L's preflight list has no environment check. |
| S11 | Escalation counts the same unresolved issue | confirm, narrowed | Carry only the owner's quote, as a key research finding of item 7: it says what an escalation trigger is. Do not carry the ladder, its settings or "no automatic difficulty detection": the owner dropped the ladder, and item 7 already records that O3 replaced a ladder that excluded automatic detection. |
| S12 | No setting covers authority | drop | Already held. The intent's constraint is that no owner stop changes. v2's launch rule says "A stronger pair than the one named is an escalation, and needs the owner's approval" (`openspec-kit2/framework.md`, `sessions.launches`). |
| S13 | The inbox | drop | The owner dropped it on 2026-11-30: "A dropped item comes back only as a new idea." The intent's Out list and the closing note name it. |
| S14 | The session graph and control panel | drop | As S13 (C8 and B6). |
| S15 | Is isolated review worth its cost? | drop | As S13 (the draft's B4). O1's boundary also keeps the review isolation rule unchanged. |
| S16 | A launch must fit the host's memory | drop | v2 already has it. `osgk session start` refuses on "a host with too little free memory for one more session", and the text says it "sets no limit on the number of sessions" (`framework.md`; `host-memory` in `bin/lib/session-ops.mjs`). Finished sessions are closed by `sessions.cleanup` (C6). |
| S17 | Resuming and closing job workers | confirm | Item 5 says the packet's "substance belongs here" and does not state it. Carry the three requests and the unanswered question on `paseo stop` and `paseo archive` as one open question of item 5, with the archived packet's path. |
| S18 | A line-ending policy for installed projects | drop | The owner let the packet go, and Windows waits for its own work. |
| S19 | Text equivalence is not byte integrity | drop | The premise does not hold for v2 today: `openspec-kit2/bin/install.mjs` (69 lines) copies the manifest's files and compares no managed bytes. |
| S20 | Moving an active change under a new sequence | drop | The owner dropped AD124 on 2026-11-30. It is in the intent's Out list, not lost inside R2a. |
| S21 | One more CI result | drop | From a cut roadmap; v2 has no CI design; the sweep calls it weak. The closing note records item 5b as cut. |
| S22 | A semantic check may add a stop and never remove one | drop | The guard idea proposes no classifier, and the owner cut the classifier packet. The question is speculative. |
| S23 | Guarding one tool surface is not a boundary | drop | Already held: the idea puts enforcing harness hooks out of scope, and its Done 2 (the owned-path check) is the backstop. |
| S24 | Avoid ingesting content, not only compact it | drop | A different lever from a cut packet. The compaction idea's Out list excludes new subsystems. It comes back only as a new idea. |
| S25 | Measured cost: turns times context | confirm | The idea's 150,000 threshold rests on outside documentation; this is the owner's own measurement on this setup. Carry under "Evidence at hand" with the source path. Its bearing on O3 is one clause in item 7's findings, marked low confidence (one run each). |
| S26 | The mapping method is the pilot's method | confirm | Done 4 of `domain-packs` depends on "the ledger method", and the idea's self-check names it as the one term that is not self-contained. Carry the archived path of `conversion-process.md` and `mapping-brief.md` under "Evidence at hand". |

By target: `action-framework` 9 of 21 confirmed (item L: S1, S3, S6, S7, S8,
S9, S10; item O3: S11; item H: S17); `guard-bulk-rewrite-commands` 0 of 2;
`optimize-harness-context-compaction` 1 of 2 (S25); `domain-packs` 1 of 1
(S26).

The confirmed candidates add no item. They add six open questions or findings
to sequence items 2, 5 and 7 and two evidence lines to two idea intents.

### The sweep's open check: `review.worker` and the ledger

**Question:** is `review.worker`'s result written to a ledger entry before its
session ends?

**Answer: no.** By `openspec-kit2/framework.md`:

- the worker's route says "the worker writes nothing in the repository and
  returns one result within the dispatch's ceiling, and the session then
  ends". Its step says "Disposition, authorize, route, mutate, write records,
  stage and checkpoint nothing";
- the review entry in the change ledger is written afterwards by the calling
  action (`review.planning` or `review.delivery`), from the returned drafts.

**The lesson is still met.** The same file says that `reviewer-dispatch`
"saves the whole text log's result between the markers to `result.md` beside
`dispatch.json` before anything else, then runs the post-check, flags the
guarded paths and closes the session". The code agrees
(`bin/reviewer-dispatch.mjs`, `collect`: the comment reads "save first: the
whole text log, and the text between the markers, before anything can end the
session"). It writes `log-<n>.txt` and `result.md`, and only then closes.

**What is left.** The two files are in the user's temporary folder
(`<tmp>/osgk-session-<uid>/dispatch-<change>/`), outside Git. They do not
survive a cleared temporary folder or a move to another host. No rule says
"do not report a result as lost, and do not re-run the review, until
`result.md`, the log and the reviewer's session have been checked".

**Recommendation.** No new candidate. O1 already carries "one command checks a
review's entry, starts the isolated reviewer and records its result", so the
residue fits there as one clause if the owner wants it. See gap 11 for the one
correction this makes to a closing note.

## Gaps

Listed for task 7.4. None is applied here. Gaps 1 to 4 bear on the owner's
approval; the rest are small.

1. **The quality read's stated limit is missing (open question 27).**
   Sequence item 1 says the read is taken "on that change together with K3's
   round 1 runs". The evidence review (A13) says round 1's stand-in made the
   bare approvals that K2's reasons name, on both kits, and that the delivered
   change is two characters, so round 1 cannot separate kit from stand-in on
   that reason. The owner's go rests on this read. Add the limit to item 1's
   key research findings or to "K3's proof has limits".
2. **L does not say the packet is used in full (S6, S8, S9, S10).** The
   evidence review (L-h) and the packet's closing note say the packet "is used
   in full" and that landing its 34 lessons is part of L. Item 2 says "the
   main input". One sentence in item 2's scope closes this, with the archived
   path `improvements/archive/2026-11-30-live-check-design-lessons/`.
3. **L's rules are shortened, and one owner sentence is lost.** Item 2 keeps
   every part but drops these details, which then exist only in the archived
   roadmap and evidence review:
   - "No run is set aside by a rule: a reader may flag one only with a reason
     and a quote, and it stays listed" (owner, 2026-11-29). S7's conflict
     turns on this sentence, so it should be in the item;
   - each answer records the question it answers; idle time never ends a run;
     a stop names what each session is waiting on;
   - each run's record says whether the fix's own mechanism fired;
   - a no-model walk reaches the stop before any paid run; a saved fixture
     state where one exists; a reader decides "not exercised";
   - one command builds the fixture; the "before" side runs the kit the
     failure came from, and the failure is reproduced once before those runs
     are budgeted;
   - a unique id and folder per run; the record lists the kit commands run;
     the test scripts live in the change folder;
   - no-model cases for behaviour a command decides, two runs for model
     behaviour, two or three tasks for a kit comparison; cost in tokens and
     dollars, compared with earlier measurements;
   - one read-only store with a manifest and checksums.
   Item 2 cites the evidence review's parts L-a to L-h, so nothing is
   unreachable. The owner may accept the shortening as it stands, apart from
   the first sentence.
4. **Six principles leave without a word (P1, P3 to P6, P14).** The intent
   lists eight principles "that still hold after cutover" and is silent on the
   other six. Three end by their own wording (the v2 test environment,
   experiments before builds, track v1 until cutover). Three do not: "Build
   only from adopted text", "Reuse today's helpers" and "The front end stays
   working". Either name them as ended at cutover, with the reason, or keep
   the ones that still apply. This is the owner's call; the roadmap does not
   say they end.
5. **The front end's rule is not stated (decision 21).** "The front end stays
   read-only and does not ship to projects", with `framework.md` edited only
   through a governed change, is a cutover-line condition that still binds
   after cutover. C9 is listed; the rule is not. One line in the intent's
   constraints would hold it.
6. **Three placements from the evidence review are missing** (open questions
   22, 24 and 32):
   - executors miss carried duties (E24): "L focused test if it recurs";
   - off-host backup (E21): host work awaiting the owner, and a dependency of
     L's raw-data store;
   - trial candidate 4 (route checks through Self-check; `write-meaning`
     bookkeeping), placed in O1. Item 3's "the rest of C6's recurring patterns
     and R2b's deferred list" does not cover it, because it comes from M2's
     trial findings.
7. **The publishing path is not in the real-use scenario (open question 23).**
   The evidence review says the publishing path and the GitHub policy were
   never run live, and that the real change covers them only if it publishes
   on GitHub. Item 1's scenario does not say whether it does.
8. **"The executor" reading (open question 28).** The roadmap's review record
   notes that the owner said "the executor" and the roadmap reads it as "the
   session that runs the test, which the owner can correct". Item 2 carries
   the reading without the note.
9. **Two retired letters are not named (items 28 and 29).** R2 (split into
   R2a and R2b) and K4 (merged into K3). A reader of the archived roadmap who
   searches the idea for either finds nothing. One clause each in "Delivered
   before cutover" closes it.
10. **O1 and O2 shorten some details.** They are reachable through the
    archived roadmap, and are listed so the owner can decide:
    - O1: the three hardening fixes by name (the kit writes the grant
      sentence; a stronger archive guard; the two session gaps); "the
      reviewer's judgment is not changed"; the conditions under which the
      main checkout is fast-forwarded;
    - O2: planner and executor apart or in one session (`apart`, `here`);
      when fresh workers start; `verify-units` and `recordCheck` only for
      returned work; `change.write` keeps `plan-readiness` and
      `archive-rehearsal`.
11. **A closing note states the wrong file.**
    `closing-notes/persist-isolated-review-results.md` says v2 "keeps a
    collected result in `dispatch.json`". The result text is in `result.md`,
    with the full log in `log-<n>.txt`, beside `dispatch.json`;
    `dispatch.json` holds the path. They are in the user's temporary folder,
    and the note also says the point was "not audited". It is now checked
    (see the open check above).
12. **`framework.md` cites the cut roadmap by name.** The Source line of the
    launch rule (`openspec-kit2/framework.md`, line 2056) says the escalation
    rules "are those of the roadmap
    `owner-configured-models-toward-automated-lifecycle-handoffs`" and that
    its ladder is "item 5, after cutover". After this change that roadmap is
    archived and its item 5 is dropped. This is outside the strategy drafts;
    it is noted for the change's planner.

Not gaps, but stated so the owner sees them:

- Open questions 14 and 15 (one session for simple work; small revisions in
  the planner's context) were "untested" on 2026-11-20 and left to the items
  that built execution and disposal. Those items are done. Whether they
  tested the two points was not checked here.
- The sweep asked whether the nine session rules of its "Q1 note" are covered
  by on-demand reading. That was not checked here.
