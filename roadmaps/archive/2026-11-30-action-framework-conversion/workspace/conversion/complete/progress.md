# Progress: complete

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs complete`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-10) | `sources.txt`: 4 whole files (the complete skill; the `change-completion`, `default-branch-integration` and `live-behaviour-checks` specs), 11 `operations-and-handoffs.md` sections ("Publish reviewed roadmap-only work" left out as Roadmap Develop's), 1 `agent-action-runtime` requirement heading named by the drift register (design D3); skeleton 323 rows (skill 141, `change-completion` 76, `default-branch-integration` 22, `live-behaviour-checks` 16, operations 67, `agent-action-runtime` 1); 12 heading rows carry `carry:` pointers (the operations sections, frame ledger; the runtime heading, review R774 / execute R435). Skeleton generated against the worktree tip `255b6185`; its kit sources are identical to `d359e0e3` (`git diff --quiet d359e0e3 HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f` over the set: `operations-and-handoffs.md` and `default-branch-integration/spec.md` (sources.txt header) |
| 1 inventory | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-10) | skeleton: 323 rows (137 headings/items, 186 prefilled paragraphs); 207 split rows, 0 appended; per-file log below |
| 2a classify (plain) | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-10) | 530 rows, 0 problems, 0 warnings; 85 `review:` (7 `action:change.complete/step:*`); one commit per file (`1bbc153c`, `e11fa1a7`, `e2f9569f`, `acd4f319`, `d175b3bc`, `6fb5374d`) |
| 2b classify (rest) | distiller | done (distiller, Claude Fable 5.2 medium, S2, 2026-11-10) | 530 rows, 0 problems, 0 warnings; 0 `review:` rows and 0 `step:*` (85 settled, the 7 `step:*` labelled); 122 rows changed (`2b` in the Note): the 85 `review:` rows and 37 unmarked rows re-pointed for the two drafted steps; 1 id declared (`command:openspec-archive`); 0 conflicts; sample and judgment calls below |
| 3 distill | distiller | done (distiller, Claude Fable 5.2 medium, S2, 2026-11-10) | `distillation.md`: 41 groups (G1 to G41) in Parts A to D, Part E for the held rows and pending questions; 534 rows, 0 problems, 0 warnings; 356 rows grouped, each in exactly one group, plus 6 `routing-layer:` rows (G12); 17 rows held for other workflows' actions (Part B); 4 decision rows appended (R324 to R327) and 5 re-pointed (`3:` Notes); 9 held items named (H-K1 to H-K4, H-I1 to H-I3, H-D1, H-D2); 6 departures (D1 to D6; a seventh, a `Blocked if` on the judge step, was withdrawn in pass 4b because the schema does not allow it); Part E cites or absorbs the 53 held rows and names the 19 pending-question rows |
| 4a catalogue drafts | converter | done (distiller, Claude Fable 5.2 medium, S2, 2026-11-10; the compressed shape gives 4a to the distiller) | `drafts/complete.md`: 2 new commands (`integration-check`, `openspec-archive`) and the `change-ledger` item drafted whole from `drafts/review.md`'s text with 2 additions merged (the acceptance and completion entries: Write rules and Properties); templates drafted whole: `change-ledger/acceptance.md`, `change-ledger/completion.md`; examples: `examples/change-ledger/acceptance.md`, `examples/change-ledger/completion.md` (new drafts), `examples/change-ledger-run.md` and `examples/timeline.md` (edited; no entry renumbered); `idea-ledger/disposition.md`, its example and `examples/idea-ledger-run.md` checked and left unchanged (the realized outcome is already in the template; the example idea is a single change); checker 0 problems; kit diff against `d359e0e3` exits 0; `node bin/check-server.mjs` 0 problems |
| 4b action drafts | distiller | done (distiller, Claude Fable 5.2 medium, S2, 2026-11-10) | `change.complete` drafted in `drafts/complete.md`: 4 steps, 2 records, 3 routes (`archived` with `Command: integrate`, `not accepted`, `blocked` explicit); `drafts/complete.mapping.md` written; `for-owner.md`: 0 conflicts, 1 assumption, 7 questions; 6 departures (D1 to D6); 18 held items (H-K1 to H-K4, H-I1 to H-I3, H-D1, H-D2, H-E1, H-E2, H-T1 to H-T7); 16 Note cells changed in the other ledgers (change 5, execute 5, frame 5, planning 1), no destination; checker: complete 0 problems and 0 warnings, strict and non-strict; planning 7, frame 16, change 0, review 0, execute 0 problems, strict and non-strict, as D6; kit diff against `d359e0e3` exits 0; `check-server.mjs`: `/api/drafts` 7 actions, 0 problems |
| 5a audit | converter (fresh) | done (converter, Claude Opus 5.5, high, fresh, S3, 2026-11-10) | `audit.md`: sample 36 of 356 rows, seed 20261110, 1 miss (R36a, material); 40 drafted elements, 1 without support; 18 held items; 53 held rows, 16 Notes changed, 0 destinations; 2 replay differences with no departure; 7 findings AF-1 to AF-7 (3 material, 4 minor; 4 judgment, 3 mechanical; 1 needs the owner, Q8); checker identical at start and end |
| 5b for-owner | converter (fresh; the compressed shape gives 5b to the audit sitting) | done (converter, Claude Opus 5.5, high, fresh, S3, 2026-11-10) | `for-owner.md` rewritten: 0 conflicts, 1 assumption (A1), 8 questions (Q1 to Q7 drafted as recommended, Q8 open), remediation needed first |
| R1 remediation | distiller (work session) | done (distiller, Claude Fable 5.2 medium, work session R1, 2026-11-10) | 5 of the audit's 7 findings fixed, one commit each (`1ba5c83b` AF-1, `3f964ecb` AF-3, `55ea50ba` AF-4, `82e24bd3` AF-5, `5e5f71ad` AF-6); AF-2 left for the owner's Q8, AF-7 left (no draft edit); 11 rows re-pointed, none added; G42 and held item H-F1 added (19 held items); checker 0 problems, 0 warnings, strict and non-strict; record below |
| R2 owner answers | distiller (work session) | done (distiller, Claude Fable 5.2 low, work session R2, 2026-11-10; row added by the orchestrator for Change Review CR3) | Q1 to Q8 applied: `152ae650`, `b71cf24a`, `b0ec26e1`, `40e6a509`, `2a26c071`; see the R2 handoff note |
| R3 step restructure | distiller (work session) | done (distiller, Claude Fable 5.2 medium, work session R3, 2026-11-10) | `archive-change` split into three steps and two `pasted` rules, layout only, on the owner's feedback: `49933124` (the split), `ec32d404` (the rules), `42752102` (22 destinations re-pointed, 2 Notes), `c5f0fb95` (6 held-row Notes), `b387d6ab` (mapping D7, distillation, catalogue additions), `08ef6d1c` (`restructure.md`); 534 rows, checker 0 problems, 0 warnings, strict and non-strict; see the R3 handoff note |
| owner review | owner | not started | |

## Pass 1-2a log

Rows = the file's rows after the pass, split rows (`R<n>a`…) included. `review:` counts every row marked for the distiller. Checker problems are on this file's rows.

| # | File | Rows | Split rows | Appended | `review:` | Checker problems on these rows |
|---|---|---|---|---|---|---|
| 1 | `.agents/skills/osgk-change-complete/SKILL.md` | 270 | 129 | 0 | 48 | 0 (ledger: 182 problems, 0 warnings); `command:integration-check` redeclared in the new `catalogue-additions.md`; no kit drift in this file since `64424a6f`, so no re-read |
| 2 | `openspec/specs/change-completion/spec.md` | 145 | 69 | 0 | 33 | 0 (ledger: 106 problems, 0 warnings); the skeleton holds each requirement's statement only; no kit drift since `64424a6f`, so no re-read |
| 3 | `openspec/specs/default-branch-integration/spec.md` | 22 | 0 | 0 | 0 | 0 (ledger: 84 problems, 0 warnings); R224, R238 and R239 changed since `64424a6f` (`--eligible-prefix`, literal paths) and were re-read at `d359e0e3`; the commands' own mechanics |
| 4 | `openspec/specs/live-behaviour-checks/spec.md` | 23 | 7 | 0 | 0 | 0 (ledger: 68 problems, 0 warnings); read as execute read the testing standard's live-check sections (R268–R295); no kit drift since `64424a6f` |
| 5 | `.openspec-kit/standards/operations-and-handoffs.md` (11 sections) | 69 | 2 | 0 | 3 | 0 (ledger: 1 problem, 0 warnings); every paragraph carries the frame ledger's reading (R486–R565, R2329–R2331), translated and named in the Note; R271, R272 and R283 changed since `64424a6f` (`--eligible-prefix`) and were re-read at `d359e0e3`; R272 is new, with no frame row; the 3 `review:` rows are publication-policy rows (M16) |
| 6 | `openspec/specs/agent-action-runtime/spec.md` (1 requirement) | 1 | 0 | 0 | 1 | 0 (ledger: 0 problems, 0 warnings); carries execute R435 and review R774; `review:` for the archived-change recovery; unchanged since `64424a6f` |

## Pass 2b record (distiller, S2)

**What was settled.** Every `review:` row has a destination and a `2b` Note saying why.
- **The archived-change recovery (27 rows): it remains.** The rerun of the pre-integration check runs on a tree that already contains the real archive, so a failure can only be found after the archive. There is no `resume-archived` step: the whole procedure runs on re-entry (schema §6b), and the archived state is a scope condition on the steps, as in the execute and review drafts.
  - Admission of the archived own-branch case: R14, R29b, R107 to R111, R205, R323 (`command:admission`, a held addition); R112 (`preamble:blocked-route`).
  - The recovery checkpoint is the blocked route's one commit after the archive: R74i, R74l, R105a, R126, R177, R203d, R212b, R217a (`change.complete` route `blocked`).
  - Post-archive corrections and the restoration of divergent specs: R66o, R68b, R68f, R95, R113 to R116, R118, R217b (`archive-change`); R117 (`ready-to-archive`).
- **Items 32 and 34:** R69b, R195a (`owner-acceptance`).
- **Item 7's acceptance pair:** R9b, R130a, R148b, R155a, R160b, R170b (`owner-acceptance`; the acceptance entry's `of`).
- **Recorded review blockers:** R8c, R30b, R32a, R37c, R38, R39, R139b, R145b, R148c, R155b, R157c, R158b, R161b, R171b stay with `review.dispose` › `correction-reach` (14 rows, held for the review draft; for-owner Q2).
- **The judged stop's choices and the owner-only stops** are this action's blocker entry: R101 to R104, R203c, R66h, R215d (route `blocked`). An owner-granted non-serious resolution is applied in `archive-change`: R105c.
- **Publication policy (M16):** R75, R76, R77, R180, R184, R185, R201b, R74e, R259 (`command:integrate`); R183 (`command:github-repository-policy`); R257, R258 (`left-to:kit-mechanics`).
- **Others:** R30d, R145d (`rule:roadmap.relationship`); R74d (`ready-to-archive`); the archive links as step text, no command id: R53, R54, R149, R152, R172 to R175 (`ready-to-archive`), R68e, R74a, R176 (`archive-change`).

**Steps.** The card has two steps. The draft adds two between them: the observe step `ready-to-archive` (the guards and the practice archive, with the blocked causes) and the act step `archive-change` (the corrections proved mechanical, the real archive, its verification and the link rewrites). The route `archived` keeps its label; its command makes the one commit and integrates. 37 unmarked rows the converter had placed on the route are re-pointed to these steps, to `record-completion`, to the route `blocked` or to the new command (each Note says "re-pointed for the drafted step"); this is the draft's shape, not a converter error.

**Id declared.** `command:openspec-archive`, the real archive transaction (R146). No id for the archive links: the kit has no such helper.

**Sample.** Seed 20261111. Eligible rows: the converter's 348 unmarked rows (530, less the 85 `review:` rows, the 66 split parents and the 31 heading rows). Drawn with Python's `random.Random(20261111).sample(rows in ledger order, 17)`, read against the kit at `d359e0e3`: R15b, R30c, R43, R59, R61a, R66f, R81, R90a, R99, R131a, R146, R195b, R201c, R208, R209b, R265, R308. Corrections: 0. Every statement matches its source and every destination fits the vocabulary and the card as it stood. Two of the 17 (R131a, R146) are among the rows re-pointed for the drafted steps.

**The converter's judgment calls, each checked.**
1. Recorded review blockers at completion: confirmed as placed, and put to the owner (for-owner Q2).
2. A project-configuration stop held only by the default branch (R66h, R215d): a blocker, since no step but the acceptance stop may ask the owner; `review.dispose` returns it to that stop (for-owner Q3). HANDOFF item 18 was answered on 2026-11-02, so the question KM-11 left open is closed.
3. A non-serious judged-stop grant (R105c): applied inside `change.complete`, after the owner grants it at the acceptance stop.
4. The real archive's command id: declared. The archive links: no id, step text.
5. `rule:roadmap.sequencing` for "dependencies are closed" (R30d, R145d): changed to `rule:roadmap.relationship`, which holds the dependency rule.
6. `superseded:M16` for the route selection and the policy values (R75, R184, R185): changed to `command:integrate`, which reads the policy; M16 covers asking for or explaining the policy, not what the command does under each value.

## Pass 4b record (distiller, S2)

**Checker counts** (from W, strict and non-strict the same in every ledger):

| Ledger | Problems | Warnings | D6 | Changed warnings and the element |
|---|---|---|---|---|
| complete | 0 | 0 | no ledger | new |
| planning | 7 | 3 | 7, 3 | none |
| frame | 16 | 42 | 16, 42 | none |
| change | 0 | 33 | 0, 32 | +1: complete R243a goes to `change.write` › `write-plan` and the change distillation does not cite it (S1's row) |
| review | 0 | 25 | 0, 9 | +16: 14 complete rows go to `review.dispose` › `correction-reach` (R8c, R30b, R32a, R37c, R38, R39, R139b, R145b, R148c, R155b, R157c, R158b, R161b, R171b) and 2 to `review.delivery` › `outcome-evidenced` (R9a, R160a); S1 left 31, and pass 2b took 6 rows off `correction-reach` (R101 to R104, R105c, R203c) |
| execute | 0 | 0 | 0, 0 | none |

`git diff --quiet d359e0e3 -- openspec-kit2/` exits 0. `node openspec-kit2/bin/check-server.mjs`: `/api/data` 13 actions, `/api/drafts` 7 actions, 0 problems each (the check binds a local port for its own requests and exits; no service was started or left running).

**Consistency cross-check** (templates and examples against each other, against the drafted actions and against the ledger Write rules). Result: 7 points found; 4 fixed in this workflow's drafts, 3 recorded as held items; none left open without a home.
1. *Completion entry against the one commit.* The adopted Write rule and K's example put the merge, push and cleanup results in the completion entry, which the route commits before integration. Fixed in the drafts: the item's sentence, the template and the example (departure D3; H-I2, H-T2, H-T4; for-owner Q1).
2. *K's completion example against the drafted action.* It archived on the default branch after a fast-forward merge. Fixed: the archive is in the route's one commit on the change branch and the merge is the command's (H-T4, H-T5, H-T6).
3. *Success measures.* K's acceptance example carried them; the card has `record-completion` mark them pending. Fixed: they are the completion entry's, with the `pending` property (H-T1 to H-T4).
4. *Properties against templates.* The item's Properties (`of`, `approved`, `realized`; `pending`) match the two templates and both examples; the entry kinds, the route names (`archived`, `not accepted`, `blocked`) and the action name in every header match the draft. No entry was renumbered, so the review and evidence examples' references (entries 4 to 8) stand.
5. *`drafts/execute.md` against the blocked route.* It reads a failed check after the archive "from the archived ledger's evidence entry"; this action records it on the blocker entry. Held, not edited: H-E1 (and H-E2 for the Note's "pending A1c").
6. *The drafted blocker template (A1b) against this action's blocker.* It has no place for the stop's kind or the three default-branch options. Held, not edited: H-T7.
7. *`framework.md`'s helper callers.* `openspec-archive-rehearsal`, `plan-readiness` and `branch-cleanup` name "the archived route command", "the archive route" and "the local-only route". Held: H-K2, H-K4 (with H-K3).
Checked and consistent, no change: `drafts/review.md`'s delivery passed route (passes the evidence per done item and the intent) and its archived-correction sentences; `sequence.item-status` and `roadmap.relationship` (the realized question at `owner-acceptance`); the idea ledger's disposition template (`realized`, written by the `archived` route); the evidence example's entry 7 ("change.complete records the same line at the archive"); the reach list (a not-accepted answer is an open line routed by review.dispose).

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

### S1 → S2 (converter, Claude Opus 5.5, medium, 2026-11-10)

**Ledger.** 530 rows at `d359e0e3`: 323 skeleton rows, 207 split rows, 0 appended. Checker: 0 problems, 0 warnings (strict: 92 problems, the 85 `review:` rows and the 7 `step:*` rows). The other ledgers' problem counts equal D6: planning 7 (strict 7), frame 16 (strict 16), change 0 (strict 0), review 0 (strict 0), execute 0 (strict 0).
- Warnings that the complete ledger adds to the other ledgers (cross-ledger checks; problem counts unchanged):
  - change: 32 → 33 (R243a, `action:change.write/step:write-plan`, as execute R268a);
  - review: 9 → 31, all "goes to an action review drafts, and review's distillation does not cite it": 20 rows to `review.dispose` › `correction-reach` (R8c, R30b, R32a, R37c, R38, R39, R101–R104, R105c, R139b, R145b, R148c, R155b, R157c, R158b, R161b, R171b, R203c) and 2 to `review.delivery` › `outcome-evidenced` (R9a, R160a).

**Carried readings.** The 11 operations sections carry the frame ledger's readings (R486–R565, R2329–R2331, R564a/b for R321a/b), named in each Note. R272 (integrate's `--eligible-prefix`) is new since `64424a6f` and has no frame row. R323 carries execute R435 and review R774. No `carry:` pointer is in the skill or the three whole specs.

**Drift re-read at `d359e0e3`.** Only `operations-and-handoffs.md` (R271, R272, R283) and `default-branch-integration/spec.md` (R224, R238, R239) changed in this set since `64424a6f`; all six are `--eligible-prefix` or literal-path mechanics (`command:integrate`, `command:branch-cleanup`, `left-to:kit-mechanics`).

**`review:` rows, by kind.**
- The archived-change recovery (execute Q6, review departure D5), undecided for A1c: R14, R29b, R66o, R68b, R68f, R74i, R74l, R95, R105a, R107–R118, R126, R177, R203d, R205, R212b, R217a, R217b, R323. R113–R118 and R217b are `action:change.complete/step:*` with the proposed step `resume-archived`.
- HANDOFF item 32 and item 34 (A1c's part): R69b, R195a (the realized question and the material-consequence check at the acceptance stop; carry planning R697).
- Item 7's acceptance pair: R9b, R130a, R148b, R155a, R160b, R170b.
- Blocker disposition (the skill has the owner decide recorded review blockers at Complete; in the framework `delivery passed` leaves only with no open line, so `review.dispose` decides), all `review:action:review.dispose/step:correction-reach`: R8c, R30b, R32a, R37c, R38, R39, R101–R104, R105c, R139b, R145b, R148c, R155b, R157c, R158b, R161b, R171b, R203c.
- Publication policy (M16): R75–R77, R180, R183–R185, R201b, R74e, R257–R259.
- Others: R30d and R145d (dependencies, `rule:roadmap.sequencing`), R74d (strategy-only drift), R53, R54, R68e, R74a, R149, R152, R172–R176 (archive link rewriting: no command id; proposed `archive-links`), R66h and R215d (the project-configuration stop for the owner).

**Ids not created.** The real OpenSpec archive has no command id (proposed `openspec-archive` in R67b's Note); archive link rewriting has none (proposed `archive-links`). Both rows go to `action:change.complete/route:archived`, so the checker stays at 0. `command:integration-check` is redeclared in `catalogue-additions.md`.

**Owner decisions (not asked, not guessed).**
1. Recorded review blockers at completion: the kit lets the owner proceed past a recorded blocker at Complete (skill R8c, R38, R101–R105; spec R145b, R155b, R157c, R158b, R161b, R203c). The framework sends every open line to `review.dispose`, whose only owner stop is the round limit. Whether a waiver at completion survives is an owner decision.
2. A project-configuration stop (an `invalid-declaration` held only by T): the kit stops for the owner (R66h, R215d); the framework's blocked route goes to `review.dispose`.
3. A non-serious judged-stop grant that stays inside Completion (R105c): a `change.complete` step, or `review.dispose`'s disposition.

### S2 → S3 (distiller, Claude Fable 5.2 medium, 2026-11-10)

**State.** 534 rows, 0 problems and 0 warnings, strict and non-strict. No `review:` row, no conflict. `drafts/complete.md`: `change.complete`, `integration-check`, `openspec-archive`, `change-ledger` whole. Mapping: `drafts/complete.mapping.md`. Sheet: `for-owner.md`.

**Departures (mapping, "Departures").**
- D1: four steps where the card has two (`ready-to-archive`, `archive-change` added). The gate and the rerun of the pre-integration check are called from these steps, not run by the route's command.
- D2: no `resume-archived` step; the archived-change recovery remains as scope conditions.
- D3: the completion entry records nothing after the route's commit.
- D4: completing past a recorded review blocker is decided at review.dispose's stop.
- D5: an owner need this action's blocker raises is asked at `owner-acceptance` on re-entry.
- D6: the blocked route is explicit (tooling).

**Open questions and recommendations (`for-owner.md`).** A1 recovery remains. Q1 completion entry without integration results (recommended). Q2 review blockers decided at review.dispose (recommended). Q3 owner-only decisions return to the acceptance stop (recommended). Q4 "(a kit helper, M5)" in the copied owner sentence (keep until adoption). Q5 the mechanical default update is a merge before the route's commit (accept as helper mechanics). Q6 no link helper (leave as text). Q7 plain acceptance result words (recommended).

**The 53 rows.** All cited or absorbed in distillation Part E, on lines naming each ledger. No destination changed. Note cells changed: change rows 436, 438, 442, 444, 446; execute rows 247, 249, 253, 255, 257; frame rows 1481, 1611, 1672, 1711, 1712; planning row 565b. The table is in the mapping.

**Pending questions.** Archived-change recovery: remains (execute A2 and review A3 keep their sentences). Archived own-branch admission: H-K1. Item 7's pair: settled (H-I1). KM-11's default-only invalid declaration: a blocked cause asked at the acceptance stop.

**Hardest groups, worth the audit's time.**
- G4 (`archive-change`): 34 rows in one act step; the order of the comparison, restoration, verification, link rewrites and the last check; the two mechanical default updates.
- G8 with G11 (the blocked route, H-D1, H-D2): the kit's judged stop spread over the blocker entry, review.dispose and the acceptance stop. Check that R101 to R105 lose nothing.
- G5 and G39 (the completion entry, D3): R164a against R90d and R186.
- G2: 20 rows plus 22 held rows of other ledgers in one step; check the acceptance results wording (Q7) against frame row 1996 and review rows 170, 324.
- G27 (H-K3): the local-only mode and the "integrates only a checked tree" sentence are new text for an adopted command.

**Shortened or not done.**
- The sample was 17 of 348 rows; the 37 rows re-pointed in 2b and the 5 in pass 3 were not sampled again after the move.
- Command groups (G24 to G37) say "already stated" from a reading of each item's Definition against the rows' statements; the 53 `integrate` rows and 24 rehearsal rows were read at 230 characters each in pass 3, not in full.
- No scenario table or replay was written (the execute mapping has both); the audit's replay is D7's.
- The `idea-ledger` item was not drafted whole: nothing in it changes.
- `integration-check` was drafted here although four earlier workflows declared it; `drafts/execute.md` does not hold it.
- One point for the audit to judge: `owner-acceptance` is the first step, so the guards run after the owner's yes, as in the kit. A guard that fails then blocks after acceptance.

### S3 → remediation (converter, Claude Opus 5.5, high, fresh, 2026-11-10)

**State.** S3 fixed nothing. `audit.md` and `for-owner.md` written; checker identical at start and end (complete 0/0; planning 7/3, frame 16/42, change 0/33, review 0/25, execute 0/0; strict the same). K diff against `d359e0e3`: exit 0.

**Remediation first, before the owner reads the drafts.**
- AF-1 (material): completion's eligibility guard (review currency with the record-only exception, stale or missing review, tasks done) goes into `ready-to-archive`; G24 and G40 corrected.
- AF-3 (material): H-K1's tip and acceptance conditions admit the corrected change after a pre-integration-check stop.
- AF-2 (material): waits on the owner's Q8 (which tree the last check covers); recommended: the integrated tree with the change's ledger excluded.
- AF-4 to AF-7 (minor): the closing report sentence in the Notes; the Recovery section's source; G36's wording; A1b's missing integrated-tree check, for A1c's own completion (no draft edit).

**Sample seed.** 20261110, mulberry32 with Fisher–Yates, eligible destinations `action|rule|fact|information|command|profile|preamble`, k = 36.

### R1 → the owner's answers (distiller, Claude Fable 5.2 medium, work session, 2026-11-10)

**State.** R1 ran on Claude Fable 5.2 at medium reasoning. Checker after R1: complete 0 problems and 0 warnings, strict the same; planning 7 / 3, frame 16 / 42, change 0 / 33, review 0 / 25, execute 0 / 0 (problems / warnings), strict the same, all as before R1. `git diff --quiet d359e0e3 -- openspec-kit2/`: exit 0. No other ledger, no held row's cell and no template or example changed.

**Fixed.**
- AF-1 (material, `1ba5c83b`): `ready-to-archive` opens with the review-and-tasks guard and has two new Blocked if causes; `plan.progress` is in its Ref. R30a, R31a, R36a, R145a, R157a and R171a moved from `command:admission` to the step; R36b and R157b from `preamble:blocked-route` to the step's Blocked if. G3 holds them; G24 and G40 no longer claim the text. New: G42 and held item H-F1 (the fact and its helper name this action as a reader).
- AF-3 (material, `3f964ecb`): H-K1's tip and acceptance conditions, in the mapping and G24, worded as the audit gives them.
- AF-4 (minor, `55ea50ba`): the audit's sentence on the report to the owner, in the action's Notes. R90c, R128 and R136 moved to `action:change.complete/notes`; G14 reads "adds".
- AF-5 (minor, `82e24bd3`): the re-entry sentence in `record-completion`, the `change-ledger` Completion entry rule, H-I2, G5 and G39. The template's Recovery section is unchanged and now has text behind it.
- AF-6 (minor, `5e5f71ad`): G36 reads "holds by absence".

**Left.**
- AF-2 (material): needs the owner's answer to Q8. Nothing is drafted either way: `archive-change` still runs the last check before `record-completion` writes, and H-K3 still asks for a pass "on the tree it is about to produce". R2 applies the answer in `integration-check`'s Definition, `archive-change`, `record-completion`, the completion template's Pre-integration check section, H-K3 and departure D1's knock-on.
- AF-7 (minor): no draft edit is due. A1c's own Change Complete should run and record the check on the integrated tree (`for-owner.md` T3).

**Two things R1 added beyond the audit's wording, both agent wording.**
- AF-1's guard has a clause for a change already archived on its own branch: the branch may also differ from the delivery commit "in what this action's earlier run applied". Without it the guard would refuse every re-entry after the archive, since the archive itself changes the branch.
- H-F1. `plan.progress` is an always fact, so the action command must observe it for the step that cites it (schema invariant 10). K's fact and helper name three other actions as readers.

**Not changed, for the owner or R2 to weigh.** After an owner-only blocker (D5), review.dispose's `resume` returns to change.complete. If its route's commit lands before `admission` runs, the tip is that commit and not "a committed blocked-route commit of this action", as H-K1 says. The audit did not raise it and R1 did not reword H-K1 beyond AF-3.

**For R2.** Apply the owner's answers to Q1 to Q8 from "Owner answers" in `for-owner.md`. Q1 to Q7 are drafted as recommended, so only a no changes the drafts. Q8 always needs an edit (AF-2). Then bring `for-owner.md` up to date, add AF-2's `Remediated:` line to `audit.md`, and rerun the checks.

### R2 → the owner's read of the drafts (distiller, Claude Fable 5.2 low, work session, 2026-11-10)

**State.** R2 ran on Claude Fable 5.2 at low reasoning and applied the owner's answers of 2026-11-10 to Q1 to Q8 (`for-owner.md`, "Owner answers"). Checker after R2: complete 0 problems and 0 warnings, strict the same; planning 7 / 3, frame 16 / 42, change 0 / 33, review 0 / 25, execute 0 / 0 (problems / warnings), strict the same, all as before R2. `git diff --quiet d359e0e3 -- openspec-kit2/`: exit 0.

**Applied.**
- Q1, Q2, Q3, Q5, Q7 (`152ae650`): each accepts the recommendation the drafts already carry. No draft changed; the decision is recorded in the Notes of the 33 rows the questions name.
- Q4 (`b71cf24a`): the owner did not know "M5" and then approved the orchestrator's option (a). "(a kit helper, M5)" reads "(a kit helper)" in `owner-acceptance` and in G2. No other word of the owner's four sentences changed. The mapping's wording table and O3 record it.
- Q6 (`b0ec26e1`): step text stays. The owner's identification of a link helper as a candidate for the tooling roadmap item is recorded in O7, in the 8 rows' Notes and in `for-owner.md` T4.
- Q8 (`40e6a509`), which fixes AF-2: the last check runs from `archive-change` before the completion entry is written and covers everything that will be integrated except the change's ledger. Changed: `integration-check`'s Definition, `archive-change`, `record-completion`, the Completion entry rule and H-I2, H-K3 (`integrate` also stops when the two trees differ outside that ledger), the completion template's Pre-integration check section, D1's knock-on, G4, G5, G27, G29, G39 and Part E, and the `A1c:` Notes of change R438 and R444 and execute R249 and R255 (Note cells only). `audit.md` has AF-2's `Remediated:` line.
- `for-owner.md` brought up to date: the opening, "Remediation needed first: none", Conflicts, D1 and D3 to D5, A1, the pending KM-11 line, T4 and the counts; an `Applied:` line under each question.

**Left.** No answer was left unapplied. AF-7 stays as R1 left it: no draft edit, and A1c's own Change Complete should run and record the check on the integrated tree (`for-owner.md` T3).

**Agent wording R2 added, for the owner's read.**
- Q8's sentences are all agent wording, in fields that held none of the owner's text. Two go beyond restating the answer: in `archive-change`, "after it only that ledger changes before the route's commit, and any other change means the check is run again"; in H-K3, `integrate` stops "when the tree it is about to produce differs from the checked tree outside that ledger".
- The example completion entry was not changed: its project declares no check, so it has nothing to say about the tree.

**Not changed, still for the owner to weigh (from R1).** After an owner-only blocker (D5), review.dispose's `resume` returns to change.complete. If its route's commit lands before `admission` runs, the tip is that commit and not "a committed blocked-route commit of this action", as H-K1 says. No answer covers it, so R2 changed nothing.

**For the owner's read of the drafts.** Read `drafts/complete.md` with `drafts/complete.mapping.md` and the six drafted files under `drafts/templates/`; `for-owner.md` now states every position as the drafts stand. Nothing waits on a further answer.

### R3 → the owner's read of the drafts (distiller, Claude Fable 5.2 medium, work session, 2026-11-10)

**State.** R3 restructured `change.complete`'s `archive-change` step on the owner's feedback of 2026-11-10. It is layout only. Checker after R3: complete 0 problems and 0 warnings, strict the same; planning 7 / 3, frame 16 / 42, change 0 / 33, review 0 / 25, execute 0 / 0 (problems / warnings), strict the same, all as before R3. `git diff --quiet d359e0e3 -- openspec-kit2/`: exit 0. The ledger still has 534 rows.

**What changed.**
- **Three steps** (`49933124`), between `ready-to-archive` and `record-completion`: `resolve-before-archive`, `archive-change` (label and header kept) and `links-and-integration-check`. The action has six steps. Both routes' "Decided by" name the three.
- **Two rules** (`ec32d404`), `Applies: pasted`, under a new `# Rules` section of `drafts/complete.md`: `recovery.mechanical-resolution` and `recovery.spec-restoration`. Each Statement is the step's own text, moved word for word.
- **Ledger** (`42752102`): 22 of the 34 destinations re-pointed (7 to the first rule, 5 to the second, 7 to `links-and-integration-check`, 2 to its `Blocked if`, 1 to `resolve-before-archive`); 12 stay on `archive-change`. Two Notes relabelled (R74k, R145a).
- **Held rows** (`c5f0fb95`): the step label in six Notes (change R438, R444, R446; execute R249, R255, R257). The five frame Notes did not change.
- **Provenance** (`b387d6ab`): the mapping's element tables, D1 and a new D7; the distillation's G4, G6, G8, G29, D1, D2 and a D7 line; two rule declarations in the catalogue additions.
- **The table** (`08ef6d1c`): `restructure.md`. Of 219 old clauses, 213 are unchanged. Six no longer appear word for word and 59 are new, each with a counterpart and a class.

**For the reviewer to judge.** These are the places where I had to choose, and none adds or drops a duty:
- **The paragraph "For an archived change: …".** Its clause on applying only what remains, or the owner's exact resolution, is in all three steps, each with the opening words. So is "never edit acceptance or review records", which goes with it. "never archive again or unarchive" is in `archive-change` only. "never implement the correction of a failed check here …" is in `links-and-integration-check` only, where the checks run. The repeats are entries N2 to N5 of the table.
- **"Only after a passing comparison:"** opened one sentence that now spans two steps. `archive-change` keeps it. `links-and-integration-check` opens with "Only after `archive-change`'s passing comparison:", a reference that names the step (N19).
- **`Ref`, `Mutates`, `Blocked if`.** Each entry is on the step it applies to and repeated where it applies to more than one. All three steps keep `recovery.bounded`, `planning.protected-meaning` and `owner.authority`.
- **One row per new step.** `resolve-before-archive`'s text is now the rule's, so it needed a row of its own for the checker. R203a ("resolve a problem itself only when a script verifies it as mechanical or when it is Completion's own invocation error") points at the step, whose header cites the rule and whose `Ref` keeps `recovery.bounded`.
- **No lead phrases.** The schema's Statement style asks for a bold lead phrase on each paragraph of a rule. I wrote none, because a lead would be a new clause.
- **One action applies both rules.** The brief's dedup rule 2 says two actions make a rule. D7 records the departure, on the owner's direction.

**Left as it was.** The `integration-check` item's Definition in `drafts/complete.md` still says the last check is called "from `archive-change`". It is now called from `links-and-integration-check`. R3 may not change a Commands item, so D7 records it for A4b. The distillation's G29 and the catalogue additions do name the new step, as the label rule requires, so they differ from the drafted item in that one label.

**Not done here.** No helper was added, designed or cited. The link-helper candidate (Q6, T4, O7) stays as recorded. I did not tick `tasks.md`, write the change's `evidence.md` or run the conservation check as evidence; that is the orchestrator's (Automated Evidence 10). My own run of the same comparison gave the table's counts.

**For the owner's read of the drafts.** Read `change.complete` in `drafts/complete.md` with its two rules, then "Step restructure" in `for-owner.md`. `restructure.md` shows where every sentence went.

### Change Review corrections (orchestrator, 2026-11-10)

Applied verbatim from `openspec/changes/draft-complete-workflow/plan-review.md`, "Change Review round 1 findings": CR1 rewords H-K1's tip clause (mapping and G24) so that `review.dispose`'s `resume` commit after an owner-only blocker is admitted; this settles R1's and R2's "Not changed" point, and R2's "Nothing waits on a further answer" now holds. CR2 adds CR1 to `for-owner.md` A1 and to the STATUS Next step. CR3 adds R2's row to the pass table.

### Change Review FB1 corrections (orchestrator, 2026-11-10)

Applied verbatim from the plan's exact patch on the owner's decision of 2026-11-10 ("approve 1"; `openspec/changes/draft-complete-workflow/findings.md`, "Change Review round 1 of the FB1 count"). FB1-CR1: the paragraph "For an archived change: …" is the rule `recovery.archived-change`, whole, cited by `resolve-before-archive`, `archive-change` and `links-and-integration-check`; R3 had left "never archive again or unarchive" and "never implement the correction of a failed check here …" on one step each. "the above" became "the citing step's work". R105c, R113, R118 and R217b point at the rule. FB1-CR2: the `integration-check` Definition names `links-and-integration-check`. The R3 note's "For the reviewer to judge" on that paragraph and its "Left as it was" are superseded; `restructure.md`, the mapping, the distillation, the catalogue additions and `for-owner.md` describe the corrected text.

### Paragraph layout FB2 (orchestrator, 2026-11-10)

Applied verbatim from the plan's exact text on the owner's feedback of 2026-11-10 (`openspec/changes/draft-complete-workflow/findings.md`, "Owner feedback FB2"). `owner-acceptance`, `ready-to-archive` and `links-and-integration-check` are split into paragraphs, each a list item with a bold lead phrase, and the three rules' Statements open each paragraph with a bold lead phrase. Layout only; `restructure.md`, "Paragraph layout", lists every lead.

### Paragraph layout FB3 (orchestrator, 2026-11-10)

Applied verbatim from the plan's exact text on the owner's feedback of 2026-11-10 that the paragraph bullets looked the same as the steps' parts (`openspec/changes/draft-complete-workflow/findings.md`, "Owner feedback FB3"). In `owner-acceptance`, `ready-to-archive` and `links-and-integration-check` the paragraphs lose their list markers and each line but the last ends with a Markdown line break. Layout only.
