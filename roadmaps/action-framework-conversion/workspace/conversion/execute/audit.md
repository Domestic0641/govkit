# Audit: execute (pass 5a)

Pass 5a for change `draft-execute-workflow`, sitting S3. Written by the converter (Claude Opus 5.5, high, fresh) on 2026-11-09. The writer took no part in S1 or S2 and fixed nothing; every finding is in the remediation list at the end.

What was audited, at `569cd91f`:
- `drafts/execute.md` and `drafts/execute.mapping.md`;
- `conversion/execute/distillation.md`, `ledger.md`, `catalogue-additions.md`, `for-owner.md` and `progress.md`;
- the six files under `drafts/templates/` named in the pass 4a row;
- the 24 re-labelled rows of the change and frame ledgers.

Sources compared: `openspec-kit2/framework.md` and `openspec-kit2/schema/action-schema.md` at `d4fadebb` (K, read-only), `drafts/review.md` (A1a), the archived packet `2026-10-28-documentation-family-authoring-in-planning`, and the A1a archive (`2026-11-09-draft-review-workflow`: `tasks.md`, `evidence.md`, `findings.md`). Not read, as the task requires: `drafts.md`, `sketch.md`, `actions/`, `reference.md`.

The scratch scripts are in `/tmp/s3a/` (the sampler, a phrase locator, the mapping-citation check, the held-row diff). They are one-offs; the seed and method below reproduce the sample.

## 1. Coverage: rows to drafts (sample)

**Method.** Eligible rows: every execute ledger row whose destination is `action:`, `rule:`, `fact:`, `information:`, `command:`, `profile:` or `preamble:` (437 of 662). This is narrower than the review audit's set, which also took `left-to:` and `superseded:` rows; the task names these seven kinds. A mulberry32 generator with a Fisher–Yates shuffle, seed **20261109**, the first k = 44 (1 in 10). Each row was traced to the draft text, a held item, or the K item its group says already states it; "adds nothing" claims were checked against the K item's text, not the group's paraphrase.

**Result: 44 rows, 1 miss (2.3%).**

| Row | Destination | Judgment |
|---|---|---|
| R50a | `command:worktree` | covered: K `worktree` ("Transfer precedes mutation for a Paseo-bound session … returns one complete copyable continuation and stops") |
| R51 | `command:admission` | covered by distribution (`execution-approved`, K line 66; review.planning; the routing layer's related-targets), but G39's "Already stated" cites `admission`, whose text holds none of it (AF-8) |
| R54 | `preamble:record-header` | covered |
| R72b | `command:integrate` | covered: K `integrate` keeps the comparison base apart and reports a bounded diff unavailable only when the relationship is insufficient or unknown and cannot be corrected |
| R77c | `command:session-launch` | covered; `--entry osgk-plan-review` dissolves because review.dispose runs in the planner's session (M4) |
| R83 | `rule:owner.clear-communication` | covered ("show what is changing as it changes"); the status lines are step text (D6) |
| R84a | step `verify-units` | covered (the completion line with `plan.progress`'s counts) |
| R86a | `information:change-ledger` | covered: H-I1 (`task`) |
| R90e | route `tasks-done` | covered; the handoff dissolves (Context same, M4) |
| R93b | `rule:owner.continue-or-stop` | covered (the blocked route is "taken only when no safe in-scope work remains") |
| R99d | `rule:evidence.reuse-truthfully` | covered (step 1 "rerun only the proof a correction invalidated"; K `review.rigor` "What is repeated and reopened") |
| R109e | step `verify-units` | covered ("ticked only after its implementation and required proof exist") |
| R113 | step `do-task` | covered (`execute.md:91`, the documentation task from its plan entry) |
| R118a | `rule:owner.authority` | covered ("Research grants no permission"; the envelope) |
| R125b | `rule:roadmap.relationship` | covered ("Statuses neither qualify nor block … execution"; change.execute writes no roadmap record) |
| R126b | `command:admission` | covered by schema §6b (an approval is not re-asked when unchanged) and K line 66; same G39 overstatement (AF-8) |
| R129c | `rule:owner.authority` | covered (K "Commits and publication") |
| R136a | `information:change-ledger` | covered: H-I1 |
| R146c | `plan-executable/blocked` | covered (`execute.md:30`, the blocked causes) |
| R161 | `command:integrate` | covered, as R72b |
| **R165** | `information:change` | **miss, condition lost (material).** "first make the shared rule and its thin lifecycle invocations usable, then reconcile every in-scope family". G49 says K's `change` item states "the shared rule first (task order)"; K has no such text ("shared rule" occurs 0 times in `framework.md`), and neither the drafts nor the tasks template carries it (AF-3) |
| R170a | route `tasks-done` | covered (Kind next to review.delivery) |
| R177b | `rule:owner.continue-or-stop` | covered |
| R205 | `rule:evidence.least-elaborate-method` | covered (K line 1442, the method order) |
| R210, R212 | `action:change.write/step:write-plan` | covered by K's `change.write` (the Proof Method Gate account: "the decision-bearing claim and the selected method … the proof-owned surfaces introduced"); see §5 for the warnings |
| R218c | `rule:evidence.least-elaborate-method` | covered (K line 1454, the reset) |
| R227 | `rule:verification.proportionate-tests` | covered (K 1564 "the credible regression risk"; 1566) |
| R250c | step `review-delivery` | covered (`drafts/review.md` reads the check record and never reruns it) |
| R268c | `rule:verification.observable-completion` | covered (waived, never passed) |
| R301 | `rule:build.coding` | covered ("without reshaping production design for tests") |
| R303 | `rule:verification.proportionate-tests` | covered (K "Fixtures and harnesses") |
| R333 | `rule:evidence.experiments` | covered (K 1518, the stop-before-scoring list) |
| R355 | `rule:evidence.validate-relative-to-claim` | covered by held item H-R2 |
| R360 | `rule:evidence.validate-relative-to-claim` | covered (K "Levels of claim") |
| R379, R388 | `rule:verification.observable-completion` | covered (K 1103 and 1599; 1607) |
| R392, R393, R398a | `rule:recovery.bounded` | covered (K 1766, 1769, 1775) |
| R421 | `rule:build.coding` | covered |
| R436, R437, R438 | decision rows (M14) | consistent with D1 and D5 |

Outside the sample, the dedup checks (§3) found two more conditions lost in "adds nothing" groups (R11a/R78, R295).

## 2. Coverage: drafts to rows

- **Citations.** Every row and group the mapping cites exists (`mapchk.mjs`), and every execute row with an `action:` destination is cited by the mapping. No drafted step, field, record or route lacks a row or a recorded decision.
- **Elements checked: 39.**
  - `change.execute`: Purpose, six steps, two Records, two routes, Notes (12);
  - `execute.worker`: Purpose, two steps, the return route, Notes (5);
  - the new rule `evidence.live-behaviour-check` (1);
  - templates `change-ledger/evidence.md`, `change-ledger/blocker.md`, `change/tasks.md` (3);
  - examples `change-ledger-run.md`, `change-ledger/evidence.md`, `timeline.md` (3);
  - held items H-R1–H-R3, H-I1–H-I3, H-T1–H-T6, H-K9–H-K11 (15).
  
  Elements without support: 0. Two supported elements differ from what the mapping says they keep (below, and §8).
- **Catalogue items.** `command:integration-check` is redeclared with its rows (R242, R246, R258, R29, R67a, R190); `rule:evidence.live-behaviour-check` is new (12 rows). The rule's nine source paragraphs (G22) were checked one by one: the budget defaults, run count, regression recreation, verdicts and per-run record are all present. One duty is missing: R295's "Record the alias used and that its underlying build is unknown" (AF-4).
- **Templates and examples against their held items.**
  - `evidence.md` differs from K's template only as H-T1 lists (the `task` and `outcome` properties, the Number section, the result vocabulary, the Verification section).
  - `blocker.md` carries H-I2's sections and the `task`, `step`, `of` and `safety` properties.
  - `tasks.md` carries the Documentation section of the packet's design task D2.
  - The run example's diff from A1a's copy is entries 4–7 and the delivery review's references only (H-T4).
  - `timeline.md` differs from K's copy in entries 11 and 12 and the header only (H-T6).
- **Whole-Information items (design D4).** The execute drafts write no information item whole: `change-ledger` changes are held items (H-I1–H-I3) against `drafts/review.md`'s item, so the D4 whole-item check reduces to the templates above, which pass.
- **Step order.** K's card orders `are-the-tasks-done`, `verify-units`, `plan-executable`, `next-tasks`. The draft moves `verify-units` to sixth, after `do-here` and `delegate-tasks`. Schema line 144 places a self-check after the step it checks, so the move is right; but no departure lists it, and the mapping says the step's "first two sentences kept" while the second gained a clause (AF-9).

## 3. Dedup (brief §8 rule 4)

Every "Already stated" claim in Parts D and E was checked against the K item it names; G18, G23, G24, G26, G27 and G30–G37 cite paragraphs that exist and say what the group says. Four groups claim more than K's text holds:

| Group | Claim | K's text | Effect |
|---|---|---|---|
| G38 `fact:plan.progress` | "every nested checkbox counted" (R11a, R78, R78a) | `plan.progress` names total, complete and remaining tasks and the CLI's criteria; no nested checkboxes | condition lost, minor: the CLI's own criteria may count them, but nothing says so (AF-7) |
| G39 `command:admission` | resumption, the refusal list and the archived own-branch state conditions (R16a, R51, R126b, R170b; R17, R20a–R24) | `admission` is generic (frame, identity, records, transfer checkpoint) | record error, minor: the content lives in schema §6b, `execution-approved`, review.planning and the routing layer; R21–R24 are KM-11's, pending A1c (AF-8) |
| G47 `command:model-roles` | "the live-check role … the alias recorded with its build unknown" (R295) | `model-roles` names no live-check role and no alias wording; only `.openspec-kit/config/model-roles.yaml:47` has the role | condition lost and a dangling reference, material: the new rule cites a role K does not declare (AF-4) |
| G49 `information:change` | "the shared rule first (task order)" (R86e, R165, R166) | absent from K | condition lost, material (AF-3) |

The review audit's lesson holds here: every material loss sits in an "adds nothing" group.

## 4. The 24 held rows

`git diff d4fadebb` on the change and frame ledgers removes and adds exactly 24 rows:
- change R225 and R226 → `execute.worker/step:do-task`;
- change R227–R235 and R237–R248 → `execute.worker/step:is-each-task-done`;
- frame R475b → `change.execute/step:are-the-tasks-done`.

In each, only the destination and the Note changed (an "A1b: …" suffix); source, statement and row id are byte-identical. The drift register's change is appended A1b notes only. **Pass.**

## 5. Cross-ledger check

- All 59 rows in design D4's table are cited in Part F of the distillation; every step another ledger names exists in the drafts, so no rename needs a held item.
- **Checker counts:** problems did not rise in any ledger; frame `--strict` fell from 12 to 11 (R475b resolved). **Warnings rose:**
  - review 0 → 9: execute rows held for review.delivery and review.dispose (R76c, R95b, R99c, R114, R133c, R142, R143c, R148a, R250c);
  - change 25 → 32: R209b–R214 (the Proof Method Gate rows, to `change.write/step:write-plan`) and R268a.
  
  These are execute rows cited into adopted or drafted actions, not errors. But `progress.md` (the "Where things are" paragraph) calls the 32 change warnings "of the pre-existing `change.write` cross-ledger kind" and gives review as 0/0 without its 9 warnings; 16 of them are new with this change (AF-11).

## 6. The compressed shape's adjustments

- **Held rows cited:** the mapping's "Rows held" table cites every held row; Part C of the distillation agrees.
- **Departures against schema rules:** D1 (§3, invariant 7), D2 (A3 answer 6; invariant 14), D3 (§6b), D4 (§5), D5 (§3), D6 (the register entry; M4), D7 (brief §8), D8 (tooling) and D9 (invariant 14) each name a rule and their knock-ons hold. Not listed: the step reorder and the `plan-executable` extension (AF-9, AF-2).
- **Cross-workflow additions as held items, not Notes:** H-K9 (`change.write`'s citation), H-K10 (drop the explicit blocked route) and H-K11 (the evidence line moves to Records) are held items. One cross-workflow need is not: the live-check role that `model-roles` must declare (AF-4).
- **Cross-ledger check:** §5.

## 7. The A1b items ("What the drafts must settle")

| Item | Result |
|---|---|
| The A3 fold | Applied: `verify-units` produces the evidence entry's Verification section (D2); the review entry is conditional (D9, Q2); timeline entries 11 and 12 agree. Pass |
| Item 7's execute pair | The blocker's `task` and `of`; `review.dispose`'s disposition names the blocker in its `of` (A1a's template line 16); evidence's `task` (H-I1). Pass |
| Item 31's `execution-stop` table | Six row families checked against `drafts/review.md:384`; none contradicts it, and the table correctly finds that no kit row stops a live run from outside. Gap found only by the constructed case (§10, AF-6) |
| The four documentation-family scenarios | All four are in `verify-units`' sentence (`execute.md:45`): a link beside a duplicated procedure fails, a thin reference dropping a pre-action condition fails, a justified local summary passes, a required synchronized copy passes; `review.delivery` › `documents-match-plan` is the independent side. Pass |
| The `openspec-kit2/` diff check | `git diff --quiet d4fadebb -- openspec-kit2/` exits 0. Pass |

## 8. Owner wording and consistency

`execute.md:74` says the owner's wording of the Purpose, the first sentence of `plan-executable`, `next-tasks`' first sentence and Options, the tasks done route's first Information line and both dated Notes "is kept word for word"; `execute.mapping.md:21` says the same of the Notes.

- **Exact:** the Purpose's two card sentences, `next-tasks`' question and Options, the tasks done Information line, `plan-executable`'s recovery sentence and Blocked if, the worker's purpose and route line.
- **Changed:**
  - `plan-executable`: K "Check that the plan can be executed as written." → draft adds ", before and while the loop runs, and classify each discovery before any route" (AF-2).
  - The 2026-10-26 Note (owner, AU17): the sentence "Open for the execute workflow's pass 0 …" is dropped (the drafting note says D3 replaces it) and "The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick (C3)." is added (AF-1).
  - The 2026-10-27 Note: "The agent's 2026-10-22 draft tag and the earlier OpenSpec skill field moved to docs/framework-history.md (PA20)." is dropped (AF-1).

  K marks the 2026-10-27 Note "agent wording, draft", so its owner status is weaker; the drafts claim it as owner wording, so it is weighed as such.
- **Consistency:**
  - The completion line's `· blocked: <label> (<condition>)` is drafted `<number>`, consistent with item 8 (the task's number is its stable label). Not a finding.
  - The S2 sheet's Q1 puts the start line on `is-each-task-done`; the drafts put it on `do-task` (D5, D6). This sheet corrects it.
  - The new rule's "live-check role of `model-roles`" names a role K's `model-roles` does not declare (AF-4).

## 9. Replay (D7): A1a's Execute run

Each event of the A1a run (archive `evidence.md`) was replayed through the drafts. In the drafts, the sittings S1–S3 are `execute.worker` sessions under `change.execute`'s `delegate-tasks`, and the orchestrator is the planner session running `change.execute`.

| # | Event | Under the drafts | Difference |
|---|---|---|---|
| 1 | S2 hit a rate limit at 02:01Z and was resumed by an outside `[User] Continue` (evidence 170–195; CR2 asked who sent it) | The worker neither returns nor ends: `delegate-tasks` waits. Its Blocked if is "a unit returns nothing usable", which needs a return. Nothing covers a worker session that stops without returning, and the worker "never talks to the owner", so a Continue typed into it has no place | **Difference with no departure (material, AF-5)** |
| 2 | S3 stopped at 04:41Z (rate limit, no commit); the orchestrator was barred from `paseo send` and a second start; D5 escalated to Plan Review Stage 2 with options, "resume S3 in place" recommended (270–291) | Once noticed: the blocked route writes the blocker entry (options and recommendation, H-I2) and goes to review.dispose, whose stop shows the owner; the owner's choice returns by the `resume` route (reach none) as an open item | Matches, except detection is item 1's gap; "resume in place" becomes re-entry, as K intends (no resume point) |
| 3 | After resumption, a fresh Execute session continued from 4.2 (315) | `change.execute` re-enters whole; `are-the-tasks-done` verifies the ticked and evidenced work and does not redo it (item 9); S3's uncommitted work is gone, so its unit is delegated again | Matches |
| 4 | Change Review round 1 sent a correction handoff to Change Execute naming G8's row; two copies changed (725–760) | review.dispose's `rework` route (reach = delivery, coverage = bounded) → `change.execute`; the open item reaches step 1; the preamble treats it as a finding of the action. The task is ticked, so the work is "finished and proved under its own task number" | Matches in effect; step 1's yes condition lists ticks, the specification-impact statement and the documents, but not "no open item addressed here remains", so the preamble rule alone stops an early yes (minor, AF-10) |
| 5 | CR2: the owner's fact that the owner sent the Continue messages | An owner message reaches the routing layer (`routing-layer:owner-messages`) and review.dispose as an open line, never a worker | Covered for the planner's session; for a worker session, see item 1 |

Replay differences with no departure: **2** (items 1 and 4).

## 10. Constructed case (item 31), labelled as such

*Constructed, not observed.* `change.execute` has ticked tasks 1–2 and delegated tasks 3 and 4 to two workers. The worker on task 3 has edited files and drafted its evidence entry; it has not returned, so nothing is verified or committed. The owner tells the planner that the approach of task 3 is wrong. review.dispose routes `correct plan` to `change.write`.

1. **`execution-stop`** ends both worker sessions and records the stop on the disposition entry. Tasks 1–2 stay ticked (never undone).
2. **`change.write`** revises the unticked tasks: task 3 is rewritten and task 4 is removed. It adds unwind task 5 for what task 2 delivered.
3. **Re-entry:** `are-the-tasks-done` reads what stays (1–2, frozen) and what is reverted (5), as `execute.md:23` says.
4. **Not settled:** the drafts do not say what happens to task 3's uncommitted edits and drafted evidence entry, now that its task text has changed, or to task 4's, now that its task is gone.
   - Step 1's "work with a drafted evidence entry and no passing verification is verified, not redone" would verify old-approach work against the new task text.
   - `execution-stop` "leaves the delivered work … as they stand", and the next route commit covers only its own paths (`owner.authority`), so the edits sit in the worktree as uncommitted changes.

**Material gap, AF-6.**

## 11. Counts

**Checker** (start and finish of this sitting, identical; `--strict` equals normal for every ledger):

| Ledger | Problems | Warnings |
|---|---|---|
| execute (662 rows: 658 plus R436–R439) | 0 | 0 |
| planning | 7 | 3 |
| frame | 11 | 42 |
| change | 0 | 32 |
| review | 0 | 9 |

`progress.md` row 2a's 658 is the pre-decision-row count; 662 is current and agrees with S2's handoff paragraph.

**Audit measures, compared:**

| Measure | planning | change | review | execute |
|---|---|---|---|---|
| Rows sampled | 75 | 36 | 74 | 44 (seed 20261109) |
| Misses | 1 (1.3%) | — | 2 (2.7%), 1 material | 1 (2.3%), material (R165) |
| Drafted elements checked | 84 | — | 73 | 39 |
| Elements without support | 2 | — | 0 | 0 |
| Conditions lost (dedup) | 5 | — | 2 | 3 (R165, R295 material; R11a/R78 minor) |
| "Already stated" record errors | — | — | — | 4 (G38, G39, G47, G49) |
| Formal one-group breaches | — | — | 0 | 0 |
| Replay differences with no departure | — | — | 3 | 2 |
| Findings | — | 12 (AU1–AU12) | 7 (3 material) | 11 (6 material, 5 minor), 2 needing the owner |

## Remediation list

| Id | Weight | Kind | Finding | Fix and where | Owner decision |
|---|---|---|---|---|---|
| AF-1 | material | mechanical | The owner-dated Notes changed while called "word for word": the 2026-10-26 Note lost the "Open for … pass 0" sentence and gained a C3 sentence; the 2026-10-27 Note lost the PA20 sentence | `drafts/execute.md` Notes: restore both Notes exactly as K's card has them; put "D3 replaces the open re-entry step" and the C3 sentence in the drafting note; correct `execute.md:74` and `execute.mapping.md:21` | no (D3 itself is A3) |
| AF-2 | material | mechanical | `plan-executable`'s first sentence, claimed as owner wording, is extended | `drafts/execute.md:27`: K's sentence alone, then "Run it before and while the loop runs, and classify each discovery before any route." as a second, agent-wording sentence; the mapping row says so | no |
| AF-3 | material | judgment | R165's order (shared rule and thin invocations first, then each in-scope family) is lost; G49 says K states it | Add a held item on the `change` item's tasks entry (or a line in `templates/change/tasks.md`, H-T3) stating the order; G49 "adds" with the held item | no |
| AF-4 | material | mechanical | R295: K's `model-roles` declares no live-check role, and "record the alias used and that its underlying build is unknown" is lost; G47's claim is false | Rule `evidence.live-behaviour-check`, Verdicts: add the alias sentence; H-T1's live-check line: the alias and "build unknown"; a held item H-K12 for `model-roles` to declare the `live-check` role (as `.openspec-kit/config/model-roles.yaml:47`); correct G47 | no |
| AF-5 | material | judgment | Replay 1: a worker session that stops without returning (rate limit, crash) has no path; `delegate-tasks` waits indefinitely, and an outside Continue to a worker has no place | `delegate-tasks` Blocked if: "a unit returns nothing usable, or its session ends or stalls without returning"; a sentence under `recovery.bounded`: a known transient cause (a stated reset time) allows delegating the unit again to a fresh worker once, after the reset, step 1 verifying what it left; the blocked route only if that fails | **yes, Q3** |
| AF-6 | material | judgment | Constructed case: uncommitted edits and drafted evidence of an unticked task that the revised plan changes or removes are unsettled | `are-the-tasks-done` (`execute.md:23`), the revised-plan sentence: a stopped unit's drafted entry is verified only against an unchanged task; for a changed or removed task, its uncommitted edits are discarded and the drafted entry kept, marked superseded, so nothing is deleted from the record; `execution-stop`'s line names the stopped units | **yes, Q4** (with A3) |
| AF-7 | minor | mechanical | G38: "every nested checkbox counted" is not in K's `plan.progress` | A held item for `plan.progress` ("every nested checkbox counted, as the CLI reports it"), or G38 says the CLI's criteria carry it | no |
| AF-8 | minor | mechanical | G39 cites `admission` for content it does not hold | G39: cite schema §6b, `execution-approved` (K line 66), review.planning `envelope-and-sequence`, the routing layer; mark R21–R24 held for A1c (KM-11) | no |
| AF-9 | minor | mechanical | Unlisted departure: `verify-units` moved from step 2 to step 6 (schema line 144), and its second sentence extended while the mapping says "first two sentences kept" | `drafts/execute.mapping.md` Departures: add D10; correct the `verify-units` row | no |
| AF-10 | minor | mechanical | Replay 4: step 1's yes condition does not name open items | `execute.md:23`: "… and no open item addressed here remains" | no |
| AF-11 | minor | mechanical | `progress.md` calls all 32 change warnings pre-existing and omits review's 9; 16 are new execute-held rows | `progress.md` "Where things are": state review 0/9 and change 0/32 (7 new: R209b–R214, R268a); note them for A4b | no |

**Totals:** 11 findings: 6 material, 5 minor; 8 mechanical, 3 judgment; 2 need the owner (Q3, Q4). Remediation should run before the owner's answers are applied, since AF-1 and AF-2 touch owner-approved wording.

### Remediation R1 (distiller, Claude Fable 5.1 high, work session, 2026-11-09)

One line per finding, added by R1; nothing else in this audit was changed.

- AF-1 — Remediated: both dated Notes restored verbatim from K's card (the 2026-10-26 Note's "Open for the execute workflow's pass 0 …" sentence back, its added C3 sentence moved to the drafting note beside D3; the 2026-10-27 Note's PA20 sentence back); the word-for-word claim corrected in the drafting note and the mapping's Notes row (`drafts/execute.md`, `drafts/execute.mapping.md`, `02adc30d`)
- AF-2 — Remediated: `plan-executable` carries K's sentence alone, then "Run it before and while the loop runs, and classify each discovery before any route." as a second, agent-wording sentence; the mapping row says so (`drafts/execute.md`, `drafts/execute.mapping.md`, `87e7f9bf`)
- AF-3 — Remediated: held item H-I4 on the `change` item's tasks entry ("Task order") states the cleanup order and each family's task with its before-and-after proof; G49 reads "adds: held item H-I4" with the surviving statement and rows R86e, R165, R166 (`drafts/execute.mapping.md`, `conversion/execute/distillation.md`, `drafts/execute.md` header, `8644b922`)
- AF-4 — Remediated: the rule's Verdicts paragraph names the `live-check` role as resolved by `model-roles` from the kit's role configuration and adds "Record the alias used and that its underlying build is unknown."; the alias on the evidence template's live-check line (H-T1), in H-I3 (mapping and G48) and in `is-each-task-done`'s entry fields; held item H-K12 for `model-roles` to declare the role; G47 corrected and G22's Cut pointers fixed (`drafts/execute.md`, `drafts/templates/change-ledger/evidence.md`, `drafts/execute.mapping.md`, `conversion/execute/distillation.md`, `7e057c19`)
- AF-5 — Left: material, needs the owner's answer to Q3 in `for-owner.md`; R1's recommendation is recorded under Q3, and R2 applies the answer
- AF-6 — Left: material, needs the owner's answer to Q4 in `for-owner.md`; R1's recommendation is recorded under Q4, and R2 applies the answer
- AF-7 — Remediated: held item H-F1 on `plan.progress` ("The counts include every nested checkbox, as the CLI reports them; the agent never parses a top-level task file itself."); G38 reads "adds: held item H-F1" with rows R11a and R78a, and G42 points R78a's phrase to it (`drafts/execute.mapping.md`, `conversion/execute/distillation.md`, `drafts/execute.md` header, `ad7e97f3`)
- AF-8 — Remediated: G39 cites by distribution (`admission` for the generic checks; the record header's `execution-approved` and schema §6b for the entry authority and resumption; review.planning `envelope-and-sequence`; the routing layer's related-targets; `plan-executable`'s blocked cause) and marks R17, R20a, R21–R24, R188a, R435 KM-11's, held for A1c; the mapping's held-rows table lists them (`conversion/execute/distillation.md`, `drafts/execute.mapping.md`, `8fa591df`)
- AF-9 — Remediated: departure D10 (the step's move, its `Of` and the loop as knock-on) listed; the `verify-units` row corrected; and the card's second sentence restored exactly, the added clause split into its own agent-wording sentence (`drafts/execute.mapping.md`, `drafts/execute.md`, `e2c43b5a`; D10 moved after D9 in `c2d9eeb3`)
- AF-10 — Remediated: step 1's yes condition ends "and no open item addressed here remains"; the mapping row cites R33b, R64a and the preamble (`drafts/execute.md`, `drafts/execute.mapping.md`, `2f212ee0`)
- AF-11 — Remediated: the S2 → S3 "Where things are" paragraph states change 0 / 32 (7 new: R209b–R214, R268a, held for A4b) and review 0 / 9 (all new), and the mapping's held-rows table names A4b for the seven (`conversion/execute/progress.md`, `drafts/execute.mapping.md`, `ffb212c4`)

### Remediation R2 (Claude Fable 5.1 medium, work session, 2026-11-09)

The two findings left by R1, applied from the owner's answers of 2026-11-09 (`for-owner.md`, Owner answers); nothing else in this audit was changed.

- AF-5 — Remediated: the owner's record on a stopped worker session (Q3, items 1 to 3) in `delegate-tasks` word for word, the fresh delegation as the ordinary loop and a second Blocked if cause; the general rule held for `work.delegation` as H-R4; departure D11; R436's Note (`drafts/execute.md`, `drafts/execute.mapping.md`, `conversion/execute/distillation.md`, `conversion/execute/ledger.md`, `b9f520cb`)
- AF-6 — Remediated: the accepted recommendation (Q4) as one sentence in `are-the-tasks-done`, the stopped unit's line in the evidence template and H-I3, `execution-stop` leaving the worktree at its last commit and keeping the drafted entries as held item H-K13; departure D12; R64d's and R151's Notes (`drafts/execute.md`, `drafts/templates/change-ledger/evidence.md`, `drafts/execute.mapping.md`, `conversion/execute/distillation.md`, `conversion/execute/ledger.md`, `bdf4db00`)
