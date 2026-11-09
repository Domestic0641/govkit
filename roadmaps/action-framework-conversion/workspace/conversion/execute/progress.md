# Progress: execute

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs execute`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | `sources.txt`: 5 whole files (brief §5's execute row) and 2 `agent-action-runtime` requirement headings named by the drift register (design D3); skeleton 435 rows (execute skill 103, change-execution spec 87, `testing-and-evidence.md` 200, `recovery.md` 29, `coding.md` 14, `agent-action-runtime` 2); 30 heading rows carry `carry:` pointers. Skeleton generated against the worktree tip `03486874`; its kit sources are identical to `d4fadebb` (`git diff --quiet d4fadebb HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f` in the five files: none |
| 1 inventory | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | skeleton: 435 rows (140 headings/items, 295 prefilled paragraphs); 223 split rows, 0 appended; per-file log below |
| 2a classify (plain) | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | 658 rows, 0 problems, 0 warnings; 77 `review:`; one commit per file (`b60a9adf`, `0037d9fc`, `61c69aa1`, `be68b0e0`, `7ea53a20`, `a784818f`) |
| 2b classify (rest) | distiller | done (distiller, Claude Fable 5.1 high, S2, 2026-11-09) | 77 `review:` rows resolved (0 remain), each Note suffixed `2b:`; the five `step:*` rows labelled with existing steps (`are-the-tasks-done`, `next-tasks`), no new step; `catalogue-additions.md`: `rule:evidence.live-behaviour-check` (new, 12 rows) and `command:integration-check` (redeclared, 3 rows added). `for-owner.md`: 0 conflicts, Q1, assumptions A1–A3, tooling T1. Sample below (22 read, 0 corrections). Checker 0 problems, 0 warnings (strict 0) |
| 3 distill | distiller | done (distiller, Claude Fable 5.1 high, S2, 2026-11-09; after the pass 2b commit `fa5e5b52`) | `distillation.md`: 436 rows in 52 groups (G1–G52) plus 8 `routing-layer:` rows held in G17 and 3 appended decision rows (R436–R438: `delegate-tasks`, `do-here`, the worker's `return` route). 10 rows re-pointed for the worker's act step `do-task` and purpose, each Note prefixed `3:`. Held items for A4b: H-R1 (`owner.authority`, the envelope as the grant), H-R2 (`evidence.validate-relative-to-claim`, the per-claim report), H-R3 (`verification.observable-completion`); H-I1–H-I3 (`change-ledger`: the `task` property, the blocker entry's content with H-K3's placement untouched, the outcome and result values). Part F cites or absorbs the 59 held rows (planning 1, frame 27, change 27, review 4). Departures D1–D8. Checker 0 problems, 0 warnings; planning 7 / frame 11 / change 0 / review 0 unchanged |
| 4a catalogue drafts | converter | done (distiller in the converter's place, Claude Fable 5.1 high, S2, 2026-11-09; after the pass 3 commit `9e9fa4a3`) | `drafts/execute.md` started with its header: no fact, command, information or profile item to draft (every such group adds nothing; the `change-ledger` additions are held items H-I1–H-I3, not a whole copy, design D4). Templates drafted whole under `drafts/templates/`: `change-ledger/evidence.md` (the `task` and `outcome` properties, the result vocabulary lines, the Verification section), `change-ledger/blocker.md` (new; placement H-K3's), `change/tasks.md` (new, the Documentation section; path shared with C1); examples: `examples/change-ledger-run.md` (A1a's copy edited: Verification sections, the verify-units review entry folded in, entry 7 the pre-integration check's entry), `examples/change-ledger/evidence.md`, `examples/timeline.md` (entry 11; entry 12's H-T5 phrase). `drafts/execute.mapping.md` started with the templates table and the held items H-R1–H-R3, H-I1–H-I3, H-T1–H-T6 with exact text. Checker 0 problems, 0 warnings (strict: the undrafted actions, until 4b); other ledgers unchanged; `git diff --quiet d4fadebb -- openspec-kit2/` exits 0 |
| 4b action drafts | distiller | done (distiller, Claude Fable 5.1 high, S2, 2026-11-09; after the pass 4a commit `a0008c14`) | `drafts/execute.md`: actions `change.execute` (steps `are-the-tasks-done`, `plan-executable`, `next-tasks`, `do-here`, `delegate-tasks`, `verify-units`; records evidence and the conditional review entry; routes `tasks done` with `integration-check` and the explicit `blocked`) and `execute.worker` (`do-task`, `is-each-task-done`; route `return`); rule `evidence.live-behaviour-check` whole. Ledger: R80b re-pointed to `verify-units/produces`; R439 appended (the conditional review entry, departure D9) → 662 rows; distillation G6, D9 and the counts updated. The 24 held rows re-labelled with `A1b:` Notes only: change R225–R235, R237–R248 (`execute.worker` › `do-task` or `is-each-task-done`), frame R475b (`change.execute` › `are-the-tasks-done`). `drafts/execute.mapping.md` complete: per-element tables, the rule, templates, held items H-R1–H-R3, H-I1–H-I3, H-T1–H-T6, H-K9–H-K11, rows held for other workflows (no `out-of-scope:<workflow> set` needed), item 7's pair, the four documentation scenarios, the stop rows against `execution-stop`, departures D1–D9, open questions Q1–Q6. Checker: execute 0 problems, 0 warnings, strict 0; change 0/0 (32 warnings, the pre-existing `change.write` cross-ledger kind); frame 11/11; planning 7/7; review 0/0; `check-framework.mjs` and `check-server.mjs` 0 problems; K unchanged. Cross-check below |
| 5a audit | converter (fresh) | done (converter, Claude Opus 5.5, high, fresh, S3, 2026-11-09) | `audit.md`: sample seed 20261109, 44 of 437 rows, 1 miss (R165, condition lost, material); 39 drafted elements, 0 without support; 3 conditions lost; 4 "Already stated" record errors (G38, G39, G47, G49); 2 replay differences with no departure; one constructed item-31 case; 11 findings AF-1 to AF-11 (6 material, 5 minor; 8 mechanical, 3 judgment; 2 need the owner) |
| 5b for-owner | converter (in the distiller's place) | done (converter, Claude Opus 5.5, high, fresh, S3, 2026-11-09) | `for-owner.md` rewritten as the one-page sheet: 0 conflicts, departures D1–D10, assumptions A1–A3, questions Q1–Q4 (Q3 and Q4 new from AF-5 and AF-6), tooling T1–T3, an empty Owner answers heading |
| R1 remediation | distiller (work session) | done (distiller, Claude Fable 5.1 high, work session R1, 2026-11-09) | 9 of the audit's 11 findings fixed, one commit each (`02adc30d` AF-1, `87e7f9bf` AF-2, `8644b922` AF-3, `7e057c19` AF-4, `ad7e97f3` AF-7, `8fa591df` AF-8, `e2c43b5a` and `c2d9eeb3` AF-9, `2f212ee0` AF-10, `ffb212c4` AF-11): the owner's two Notes, `plan-executable`'s and `verify-units`' sentences restored exactly; held items H-I4 (cleanup task order), H-K12 (`live-check` role), H-F1 (nested checkboxes) added; the alias record restored in the rule, the evidence template, H-I3 and the worker's entry fields; G38, G39, G47, G49 and G22's Cut corrected; D10 listed; step 1's open-items condition; the S2 warning counts corrected. AF-5 and AF-6 left for the owner's Q3 and Q4 (recommendations under each). Checker execute 0 / 0; change 0 / 0 (32 warnings), frame 11 / 11, planning 7 / 7, review 0 / 0 (9 warnings); K unchanged from `d4fadebb` |
| owner review | owner | not started | Q1–Q4 in `for-owner.md`; R2 applies Q3 and Q4 |

## Pass 1-2a log

Rows = the file's rows after the pass, split rows (`R<n>a`…) included. `review:` counts every row marked for the distiller. Checker problems are on this file's rows.

| # | File | Rows | Split rows | Appended | `review:` | Checker problems on these rows |
|---|---|---|---|---|---|---|
| 1 | `.agents/skills/osgk-change-execute/SKILL.md` | 227 | 124 | 0 | 40 | 0 (ledger: 332 problems, 0 warnings) |
| 2 | `openspec/specs/change-execution/spec.md` | 160 | 73 | 0 | 19 | 0 (ledger: 245 problems, 0 warnings) |
| 3 | `.openspec-kit/standards/testing-and-evidence.md` | 222 | 22 | 0 | 17 | 0 (ledger: 45 problems, 0 warnings); 151 rows carry the change ledger's reading; `command:integration-check` redeclared in the new `catalogue-additions.md` |
| 4 | `.openspec-kit/standards/recovery.md` | 33 | 4 | 0 | 0 | 0 (ledger: 16 problems, 0 warnings); every row carries the frame ledger's reading |
| 5 | `.openspec-kit/standards/coding.md` | 14 | 0 | 0 | 0 | 0 (ledger: 2 problems, 0 warnings); every row carries the frame ledger's reading |
| 6 | `openspec/specs/agent-action-runtime/spec.md` (2 headings) | 2 | 0 | 0 | 1 | 0 (ledger: 0 problems, 0 warnings); both carry the review ledger's reading |

## Pass 2b sample (distiller, Claude Fable 5.1 high, 2026-11-09)

Seeded random sample of the converter's unmarked rows: eligible rows are every row except the 77 `review:` rows, `out-of-scope:split` parents, section-heading rows (`§ …`) and frontmatter rows (445 of 658); seed `20261110` with a mulberry32 generator and a Fisher–Yates shuffle over the eligible ids in ledger order, first `round(445/20) = 22`. Each was read against the kit source at `d4fadebb`.

| Rows | Result |
|---|---|
| R6d, R40b, R72a, R103b, R112, R115c, R118b, R132, R141b, R174a, R226, R250b, R268a, R320, R326, R353, R381a, R383, R390, R415, R423, R434 | 22 read, **0 destination corrections**. Light notes, no change: R381a (`information:idea`, carried from change R267a: the kit's Evidence and Acceptance Plan dissolves under M4 into the intent's done items and each task's proof; the carried reading names the intent, which is where the human part went); R132 (`tool:one-commit`: the delivery commit precedes the tasks done route; the transfer checkpoint itself is `worktree`'s, already carried by R466b-type rows in the frame). |

Judgment calls the converter named in the S1 → S2 note, checked separately and confirmed: the experiment run, the runtime facts and the per-claim report placed on `evidence.experiments`, `evidence.validate-relative-to-claim` and `records.privacy` (R339–R362: the judgment is the rule's, the running is the worker's; the change ledger's 24 held copies are labelled in pass 4b); R268b and R269a on `evidence.least-elaborate-method` and `verification.observable-completion`; R435b's "Change Execute escalates" read as `plan-executable/blocked` with the frame's `review.plan.dispose` now `review.dispose`; R110c on `plan-executable` (the observe step classifies a discovery before any route); the 21 `plan-executable/blocked` rows (every "Plan Review Stage 2 → Change Update → Plan Review" sentence is the blocked route to `review.dispose`).

## Pass 4b consistency cross-check (distiller, 2026-11-09)

Scripted after the drafts were complete (`/tmp/a1b`, a one-off; the checks the mapping checker does not run):

- every rule the two actions cite exists in `framework.md`, `catalogue-additions.md` or `drafts/execute.md`; `records.privacy` (always) is cited by none;
- every group the mapping cites (G1–G52) exists in the distillation; every row `drafts/execute.md` names exists in the ledger;
- every step label another ledger cites exists in the drafts: change `are-the-tasks-done`, `verify-units`, `is-each-task-done`, `do-task`; frame `are-the-tasks-done`, `is-each-task-done`; the card's `plan-executable`, `next-tasks` and the routes `tasks done`, `blocked`, `return` are kept with their labels;
- by reading: each of the 52 groups' Carries paragraph is either in the drafted text (G1–G12, G22), a held item (G20, G25, G28, G48, G49), an adopted item it adds nothing to (Part D and E groups), or held for another workflow (Part C); the owner's wording on the two cards (Purposes, `plan-executable`'s first sentence and recovery paragraph, `next-tasks`' text and Options, `verify-units`' first two sentences, the tasks done route's first Information line, the return route's Information, both dated Notes) is word for word; the three sentences `plan-executable`'s Blocked if adds from G7 and G8 trace to R90b, R187a, R288;
- `drafts/review.md` and `drafts/review.mapping.md` untouched (`git diff 9657d093 --stat` on them is empty); the six templates named in the brief as A1a's are untouched; `openspec-kit2/` unchanged from `d4fadebb`.

Result: consistent; no correction made by the cross-check.

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

### S1 → S2 (converter, Claude Opus 5.5, medium, 2026-11-09)

**Ledger.** 658 rows from 5 whole files and 2 `agent-action-runtime` headings at `d4fadebb`: 435 skeleton rows, 223 split rows, 0 appended. Checker: 0 problems, 0 warnings (strict: 82 problems, the `review:` and `*` rows). The other ledgers' problem counts equal D6: planning 7 (strict 7), frame 11 (strict 12), change 0 (strict 23), review 0 (strict 0).
- Warnings that the execute ledger adds to the other ledgers (cross-ledger checks; problem counts unchanged):
  - change: 25 → 32, all "execute Rn goes to `action:change.write/step:write-plan`, an action change drafts, and change's distillation does not cite it" (R209b, R210–R214, R268a, carried from change R158b, R159–R163, R191a);
  - review: 0 → 9, of the same kind (R76c, R95b, R99c, R114, R133c, R142, R143c, R148a, R250c), each review's own work.

**Carried readings.** `testing-and-evidence.md`: 151 rows carry the change ledger's reading (matched by statement); `recovery.md` and `coding.md`: every row carries the frame ledger's (R392 is frame R411 reworded). R435b's "Change Execute escalates" (frame) is read as `step:plan-executable/blocked`, the frame's `review.plan.dispose` now `review.dispose`. Rows the change ledger held for execute are now placed by rule:
- the experiment run (R339–R343, R349, R361): `rule:evidence.experiments`;
- the runtime facts and the per-claim report (R344–R348, R353–R360): `rule:evidence.validate-relative-to-claim`;
- diagnostics and raw data (R351, R352, R362): `rule:records.privacy`;
- R268b and R269a (was `out-of-scope:execute set`): `rule:evidence.least-elaborate-method` and `rule:verification.observable-completion`.

**`review:` rows: 77.**
- **Task progress lines (14 + 3 rows; register `2026-10-28-restore-execute-task-progress-reporting`):** R8, R11b, R13, R79, R80a, R80c, R81, R82a, R84a, R87b, R102a, R176, R177a, R178 read `rule:owner.clear-communication`; the start line R9 (`execute.worker` › `is-each-task-done`) and the completion line R10, R14a (`verify-units`) are the alternative. R82a and R102a may instead be `superseded:M4` (the footer).
- **KM-11, the archived correction and the returned check failure (18 rows):** admission R17, R20a–R24, R188a, R435 (`review:command:admission`); the correction R20b, R25, R26, R188b (proposed step `correct-archived-delivery`); R27, R28 (blocked); R29, R30, R67a, R190 (`route:tasks-done`).
- **Item 9 and item 31, re-entry (8 rows):** R33b, R64a, R87d, R108, R127, R174c (`are-the-tasks-done`); R64d (proposed step `re-entry`); R151 (`tool:one-commit`, the linked successor).
- **The executor and the plan, M6 (5 rows):** R69, R92b, R92c, R111b, R139a. The kit lets Execute correct a design sentence, a task's text or a task split under the existing approval and record it; M6 and the card's Purpose say the executor makes no change to the plan. `rule:owner.authority` ("updating the plan so it describes the corrected result") sides with the kit. R92c also touches the tasks entry's two writers.
- **Item 7's execute pair and H-K3, the blocker entry (5 rows):** R70c, R77b, R134b, R174b, R184a.
- **Item 8, `task` on evidence (4 rows):** R86a, R88c, R136a, R175b.
- **Item 14's execute part, the result vocabulary:** R174b and R284 (blocked; the live-check verdicts pass, fail, invalid (setup), not reproduced); R283 names it.
- **The live behaviour check's method (14 rows):** R271–R293 (`review:rule:evidence.least-elaborate-method`): the rule says only "the claim gets a live behaviour check". R288 (`review:route:blocked`): the standard returns an exhausted batch to the owner, but `change.execute` escalates only to `review.dispose`.
- **One kind of plan (3 rows):** R86e, R165, R166, the repository-wide verification cleanup; it may be the plan's tasks instead of a rule.
- **No rule states it (2 rows):** R298 (short build-check loops), R299 (isolating deterministic checks).

**`step:*` rows: 5.** R20b, R25, R26, R188b: proposed `correct-archived-delivery`. R64d: proposed `re-entry`.

**Item 43 (b).** No execute source row holds a template line or the tasks template's Documentation section; the evidence template's fields appear only in R88c's Note.

**Hardest sources.** The execute skill's Procedure steps 2–4 and 6 (R65–R84): Apply's pause classes, the envelope, recovery and progress lines are folded into single paragraphs. The archived-correction section (KM-11). The live behaviour check section of `testing-and-evidence.md`, new since the change ledger and with no rule text.

**Ids used most.** `action:change.execute` 71 (`plan-executable/blocked` the largest), `rule:recovery.bounded` 44, `rule:evidence.experiments` 39, `rule:evidence.least-elaborate-method` 31, `rule:verification.proportionate-tests` 30. Among `review:` rows: `action:change.execute` 21, `rule:owner.clear-communication` 14, `rule:evidence.least-elaborate-method` 13. No new ids; `review:command:` is used only with `admission`.

**Unplaced.** None. Every row has a destination.

**Tooling.**
- `information:change-ledger.evidence` does not parse as an id (the checker reads `change-ledger.evidence` as the item). The evidence entry is written `information:change-ledger` with the entry named in the Note, as the review ledger does.
- The checker reads only this workflow's `catalogue-additions.md`, so `command:integration-check` is redeclared there with a pointer to the frame, change and review declarations. The distiller owns that file from S2.

### S2 → S3 (distiller, Claude Fable 5.1 high, 2026-11-09)

**Where things are.** Passes 2b, 3, 4a and 4b are done, one commit each: `fa5e5b52`, `9e9fa4a3`, `a0008c14`, `113723f7`. Ledger 662 rows (658 plus R436–R439), 0 problems, 0 warnings, strict 0. The other four ledgers are at D6 for problems (planning 7/7, frame 11/11, change 0/0, review 0/0). Warnings, corrected in R1 (AF-11; S2 had called all 32 change warnings pre-existing and given review as 0/0): change 0 problems / 32 warnings, of which 7 are new with this change (R209b, R210, R211, R212, R213, R214, R268a, execute rows held at `change.write` › `write-plan`, for A4b: the mapping's held-rows table) and 25 pre-existing; review 0 problems / 9 warnings, all new with this change (R76c, R95b, R99c, R114, R133c, R142, R143c, R148a, R250c, execute rows held at A1a's `review.delivery` and `review.dispose` steps). K unchanged from `d4fadebb`.

**What to audit (pass 5a, a fresh converter).** The brief's pass 5a as written, over `drafts/execute.md`, `drafts/execute.mapping.md`, `conversion/execute/distillation.md`, `catalogue-additions.md`, `for-owner.md` and the six files under `drafts/templates/` named in the 4a row. The places this sitting judged, where an auditor's second reading is worth most:

- the 77 `review:` resolutions (`2b:` Notes) and the 10 pass 3 re-pointings (`3:` Notes), especially the M6 rows read as "the executor never changes the plan" (for-owner, apparent conflicts) and the 17 task-progress-line rows read as step text (Q1);
- departures D1–D9 in the mapping, each against the schema rule it names; D9 (the conditional review entry) is the one this sitting was least sure of (Q2);
- `plan-executable`'s Blocked if: a list of causes gathered from 23 rows in G3; check that none widens or narrows a row;
- the new rule `evidence.live-behaviour-check` against the kit's "Check agent behaviour live" section (G22's rows): the rule compresses nine paragraphs; check that no condition was lost, in particular the budget defaults and the regression-recreation rule;
- the held rows (Part C, the mapping's table): each named an existing step of an adopted or drafted action; check the choice for the seven `change.write` rows (R209b–R214, R268a), which the change checker still warns on, and the KM-11 rows for A1c;
- the 24 re-labelled change and frame rows: Notes only, destination labels as Part F lists them; nothing else in those ledgers changed (`git diff 9657d093 --stat` on the two files shows 24 lines);
- the templates: the evidence template's result vocabulary against items 14 and 43 (b); the blocker template's sections against H-I2; the tasks template's Documentation section against the packet's design task D2; the run example's entry 7 (now the pre-integration check entry) against KM-11.

**Not done here, on purpose.** No `tasks.md` tick, no `evidence.md` entry, no handoff launch: the change's own lifecycle is the planner's. Nothing in `openspec-kit2/`, `bin/`, A1a's drafts and templates, or `history/` was edited. The scratch scripts in `/tmp/a1b/` are one-offs (the sample, the pass 2b and 3 relabelling, the held-row relabelling, the cross-check); their results are in the files, and the sample's seed and method are in the section above, so nothing depends on them.

**Open for the owner (pass 5b).** `for-owner.md`: Q1, Q2 (added in 4b: the conditional review entry, D9), assumptions A1 (the new rule), A2 (the archived correction as a scope condition), A3 (no re-entry step), tooling T1; the mapping's Q3–Q6 are C1's and A1c's.

## S3: passes 5a and 5b (converter, Claude Opus 5.5 high, fresh, 2026-11-09)

**Done.** Pass 5a wrote `audit.md` (sections 1–11 and the remediation list); pass 5b rewrote `for-owner.md`. Nothing else in the drafts, distillation, ledgers, templates or `openspec-kit2/` was edited: the audit fixes nothing. No `tasks.md` tick, no `evidence.md` entry, no launch or handoff.

**Seeds and method.** Sample: mulberry32 with a Fisher–Yates shuffle, seed `20261109`, over the 437 rows whose destination is `action:`, `rule:`, `fact:`, `information:`, `command:`, `profile:` or `preamble:`; k = 44 (1 in 10). This eligible set is narrower than the review audit's, which also sampled `left-to:` and `superseded:` rows.

**Counts.** Checker, the same at the start and the end of S3 (`--strict` matches the normal run): execute 0/0 (662 rows), planning 7 problems / 3 warnings, frame 11/42, change 0/32, review 0/9. The S2 paragraph above calls the 32 change warnings pre-existing and gives review as 0/0; 16 of the warnings (review 9, change 7) are execute rows cited into review and `change.write` steps (AF-11). Audit: 1 miss in 44 (2.3%), 3 conditions lost, 2 replay differences.

**Remediation totals.** 11 findings: 6 material (AF-1 to AF-6), 5 minor (AF-7 to AF-11); 8 mechanical, 3 judgment (AF-3, AF-5, AF-6); AF-5 and AF-6 need the owner's answers to Q3 and Q4.

**Handoff.** For remediation: the findings include material ones. The remediation sitting applies AF-1, AF-2, AF-3, AF-4 and AF-7 to AF-11 from `audit.md`'s list, restoring the owner's Note and `plan-executable` wording first. It applies AF-5 and AF-6 as the owner answers Q3 and Q4 in `for-owner.md` (the recommendations are written there). The owner then answers Q1–Q4 under **Owner answers**. The change's lifecycle (tasks, evidence, Change Review) stays with the planner.


## R1: remediation (distiller, Claude Fable 5.1 high, work session, 2026-11-09)

**Done.** The audit's remediation list applied in order, one commit per finding on `change/draft-execute-workflow`: AF-1 (`02adc30d`), AF-2 (`87e7f9bf`), AF-3 (`8644b922`), AF-4 (`7e057c19`), AF-7 (`ad7e97f3`), AF-8 (`8fa591df`), AF-9 (`e2c43b5a`, order fix `c2d9eeb3`), AF-10 (`2f212ee0`), AF-11 (`ffb212c4`). Each finding's `Remediated:` or `Left:` line is under the audit's remediation list (`audit.md`, section "Remediation R1"), with its files and commit. Beyond the audit's fix text: AF-9 also restored the card's "A self-check: …" sentence exactly (the clause S2 had added inside it is now its own sentence), since design D4 says nothing is added inside an approved sentence; AF-4 also carried the alias to H-I3, the worker's `is-each-task-done` entry fields and G22's Cut pointers, for the D4 cross-check; AF-8 added a held-rows line for the archived-admission rows. The owner wording of both cards was re-checked by script after the fixes: the two Notes, the Purposes, `plan-executable`'s first sentence and recovery paragraph, `next-tasks`' text and Options, `verify-units`' three card sentences, the tasks done Information line and the return route's Information are byte-equal to `framework.md` at `d4fadebb`.

**Left.** AF-5 (a worker session that stops without returning) and AF-6 (a stopped unit's uncommitted work under a revised plan): both need an owner decision the plan does not give; they are Q3 and Q4 in `for-owner.md`, where R1's recommendation now sits under each (agree with the audit's; for AF-6, `execution-stop` leaving the worktree at its last commit as a held addition to A1a's command, and no new outcome value). R2 applies the answers.

**Counts.** Checker at the end of R1, normal and `--strict` identical: execute 0 problems, 0 warnings (662 rows); change 0 / 32 warnings; frame 11 / 42; planning 7 / 3; review 0 / 9 (design D6's expected counts). `git diff --quiet d4fadebb -- openspec-kit2/` exits 0. `drafts/review.md`, `drafts/review.mapping.md`, `bin/`, `docs/` and `history/` untouched (`git diff 9657d093 --stat` on them is empty). Nothing in the change's `tasks.md`, `evidence.md` or lifecycle was touched; no agent launched.

**Handoff (for the owner's answers).** The owner answers Q1–Q4 under **Owner answers** in `for-owner.md`. Q1 and Q2: a yes changes nothing. Q3 (AF-5) and Q4 (AF-6): R2 drafts the answer into `delegate-tasks`' Blocked if and the loop (Q3) and into `are-the-tasks-done`'s revised-plan sentence plus a held addition to `execution-stop` (Q4), adds the departure and mapping rows, and brings `for-owner.md` up to date so no pre-answer position remains (design D5, A1a's CR4). If an answer rejects a recommendation that the drafts already carry (Q1, Q2) or chooses the alternative at Q3 or Q4, R2 re-drafts that element and its mapping row; A3 (no re-entry step) stays an assumption until the owner confirms it, and the restored "Open for … pass 0" sentence in the 2026-10-26 Note stays until then. The change's lifecycle (tasks, evidence, Change Review) is the planner's.
