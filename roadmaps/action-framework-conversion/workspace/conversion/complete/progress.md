# Progress: complete

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs complete`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-10) | `sources.txt`: 4 whole files (the complete skill; the `change-completion`, `default-branch-integration` and `live-behaviour-checks` specs), 11 `operations-and-handoffs.md` sections ("Publish reviewed roadmap-only work" left out as Roadmap Develop's), 1 `agent-action-runtime` requirement heading named by the drift register (design D3); skeleton 323 rows (skill 141, `change-completion` 76, `default-branch-integration` 22, `live-behaviour-checks` 16, operations 67, `agent-action-runtime` 1); 12 heading rows carry `carry:` pointers (the operations sections, frame ledger; the runtime heading, review R774 / execute R435). Skeleton generated against the worktree tip `255b6185`; its kit sources are identical to `d359e0e3` (`git diff --quiet d359e0e3 HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f` over the set: `operations-and-handoffs.md` and `default-branch-integration/spec.md` (sources.txt header) |
| 1 inventory | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-10) | skeleton: 323 rows (137 headings/items, 186 prefilled paragraphs); 207 split rows, 0 appended; per-file log below |
| 2a classify (plain) | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-10) | 530 rows, 0 problems, 0 warnings; 85 `review:` (7 `action:change.complete/step:*`); one commit per file (`1bbc153c`, `e11fa1a7`, `e2f9569f`, `acd4f319`, `d175b3bc`, `6fb5374d`) |
| 2b classify (rest) | distiller | done (distiller, Claude Fable 5.2 medium, S2, 2026-11-10) | 530 rows, 0 problems, 0 warnings; 0 `review:` rows and 0 `step:*` (85 settled, the 7 `step:*` labelled); 122 rows changed (`2b` in the Note): the 85 `review:` rows and 37 unmarked rows re-pointed for the two drafted steps; 1 id declared (`command:openspec-archive`); 0 conflicts; sample and judgment calls below |
| 3 distill | distiller | done (distiller, Claude Fable 5.2 medium, S2, 2026-11-10) | `distillation.md`: 41 groups (G1 to G41) in Parts A to D, Part E for the held rows and pending questions; 534 rows, 0 problems, 0 warnings; 356 rows grouped, each in exactly one group, plus 6 `routing-layer:` rows (G12); 17 rows held for other workflows' actions (Part B); 4 decision rows appended (R324 to R327) and 5 re-pointed (`3:` Notes); 9 held items named (H-K1 to H-K4, H-I1 to H-I3, H-D1, H-D2); 7 departures (D1 to D7); Part E cites or absorbs the 53 held rows and names the 19 pending-question rows |
| 4a catalogue drafts | converter | done (distiller, Claude Fable 5.2 medium, S2, 2026-11-10; the compressed shape gives 4a to the distiller) | `drafts/complete.md`: 2 new commands (`integration-check`, `openspec-archive`) and the `change-ledger` item drafted whole from `drafts/review.md`'s text with 2 additions merged (the acceptance and completion entries: Write rules and Properties); templates drafted whole: `change-ledger/acceptance.md`, `change-ledger/completion.md`; examples: `examples/change-ledger/acceptance.md`, `examples/change-ledger/completion.md` (new drafts), `examples/change-ledger-run.md` and `examples/timeline.md` (edited; no entry renumbered); `idea-ledger/disposition.md`, its example and `examples/idea-ledger-run.md` checked and left unchanged (the realized outcome is already in the template; the example idea is a single change); checker 0 problems; kit diff against `d359e0e3` exits 0; `node bin/check-server.mjs` 0 problems |
| 4b action drafts | distiller | not started | |
| 5a audit | converter (fresh) | not started | |
| 5b for-owner | distiller | not started | |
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

