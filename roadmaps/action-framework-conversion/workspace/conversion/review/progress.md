# Progress: review

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs review`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | `sources.txt`: 6 whole files (brief §5's review row) and 2 `agent-action-runtime` requirement headings named by the drift register (design D3); skeleton 774 rows (plan-review skill 83, change-review skill 96, plan-review spec 112, change-review spec 105, governed-review spec 155, `review-and-response.md` 221, `agent-action-runtime` 2); 165 rows carry `carry:` pointers. Skeleton generated against the worktree tip `59875002`; its kit sources are identical to `9fd9aedd` (`git diff --quiet 9fd9aedd HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f`: one hunk, `review-and-response.md` line 327 |
| 1 inventory | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | 774 skeleton rows; 505 split rows added, 0 appended; 1,279 rows. Log below |
| 2a classify (plain) | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | every row has a destination; checker 0 problems, 1 warning (R211); 91 `review:` rows. Handoff note below |
| 2b classify (rest) | distiller | done (distiller, Claude Fable 5.1 high, S2, 2026-11-09) | 91 `review:` rows resolved (0 remain) and 10 rows re-pointed (the sample's R273; the converter's placement questions R58b, R201, R71, R234a, R355b, R742b, R312, R83a, R214b, R179a), each Note prefixed `2b:`. `catalogue-additions.md`: `command:execution-stop` (route command, item 30), `command:integration-check` (redeclared for KM-11), `information:change-ledger` and `information:idea-ledger` (the `review disposition` entry and the review entry's `of` property). `for-owner.md`: 0 conflicts, Q1–Q3, assumptions A1–A3, tooling T1–T2. Sample below. Checker 0 problems, 0 warnings |
| 3 distill | distiller | done (distiller, Claude Fable 5.1 high, S2, 2026-11-09; after the pass 2b commit) | `distillation.md`: 753 rows in 72 groups (G1–G72; G19 points at G2) plus 24 `routing-layer:` rows held in G35 and 5 appended decision rows (R775–R779: `objective-sound`, the `resume`, `revise objective` and `more research` routes, the idea ledger's disposition record). 40 rows re-pointed for the delivery split (`documents-match-plan`, `outcome-evidenced`), the worker's `read-product`, `return` and purpose, and the `revise meaning` route, each Note prefixed `3:`. Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7 (five shared rules), H-I1–H-I4 (the two ledger items). Part H cites or absorbs every held group of the planning (18 rows), frame (81) and change (36) distillations. Departures D1–D7. Checker 0 problems, 0 warnings; planning 7 / frame 3 / change 0 unchanged |
| 4a catalogue drafts | converter | done (distiller in the converter's place, Claude Fable 5.1 high, S2, 2026-11-09; after the pass 3 commit) | `drafts/review.md`: Information `change-ledger` and `idea-ledger` copied whole from `framework.md` with the `of` property on the review entry, the `review disposition` entry (no Template field) and the write-rules sentences merged in (G31, G56, G57; design D4); Command `execution-stop` (Kind route; G30). Templates drafted whole under `drafts/templates/`: `change-ledger/review.md` and `idea-ledger/review.md` (item 7's `of:` lines, item 11's sentence replaced), `change-ledger/review-disposition.md` and `idea-ledger/review-disposition.md` (new). Replacement examples under `drafts/templates/examples/`: `change-ledger/review.md`, `idea-ledger/review.md`, `change-ledger-run.md`, `idea-ledger-run.md` (the `of` lines; the delivery review's three lines) and a new `change-ledger/review-disposition.md`. No fact and no profile to draft. Checker 0 problems, 0 warnings (strict 36, the undrafted actions, until 4b); planning 7 / frame 3 (strict 4) / change 0 (strict 23) unchanged; `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0 |
| 4b action drafts | distiller | done (distiller, Claude Fable 5.1 high, S2, 2026-11-09; after the pass 4a commit) | `drafts/review.md`: `review.planning` (eight steps as the card, the preview at `execute-now-or-hold`, a Blocked if on `read-plan`, routes plan passed, hold and an explicit blocked), `review.delivery` (`read-delivery` with a Blocked if; three review steps: `review-delivery`, `documents-match-plan`, `outcome-evidenced`; delivery passed and an explicit blocked), `review.worker` (the card, the packet check as text), `review.dispose` (three steps; Records the two `review disposition` entries; seven routes: five with `execution-stop`, rework, and `resume` to the raising action; the round-limit Stop at `correction-reach`). `drafts/review.mapping.md`: element tables, the four regression scenarios, held items H-R1–H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K3, the item 7 pairs, departures D1–D9 with their schema rules, the rows held for A1b, A1c, A6 and `change.write`, Q1–Q6. Ledger: R52e, R97 re-pointed to the explicit blocked routes (`4b:`). Checker: review 0 problems, 0 warnings, normal and strict; planning 7 / 7, frame 3 / 4, change 0 / 23 (D6; 25 warnings, T3); the server's `/api/drafts` computation replayed offline, 0 problems on 4 actions; `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0 |
| 5a audit | converter (fresh) | done (converter, Claude Opus 5.5 high, fresh, S3, 2026-11-09) | `audit.md`: seed 20261109, 74 of 734 in-scope rows, 2 misses (R94b condition lost, material; R518 record error, minor); 73 drafted elements checked, 0 unsupported; 2 conditions lost (G65 store handling, G66 per-round whitespace policy); 8 rows in two groups' Rows lines; cross-ledger check clean (135 held rows cited or absorbed; 134 `review.*` rows elsewhere, 0 uncited, 0 bad labels); A1a items 7, 11, 14, 29, 30 and 43(a) located and judged; the 4 regression scenarios pass; replay of `2026-11-03-adopt-planning-frame-change-drafts`: 7 points, 3 differences with no departure. Remediation list AF-1 to AF-7: 3 material, 4 minor; 3 judgment, 4 mechanical; 1 needs the owner (AF-3). Checker unchanged: review 0 / 0; planning 7 / 7, frame 3 / 4, change 0 / 23 (25 warnings, T3); `openspec-kit2/` unchanged |
| 5b for-owner | converter (in the distiller's place, as the S3 task assigns) | done (converter, Claude Opus 5.5 high, fresh, S3, 2026-11-09) | `for-owner.md` rewritten as the one-page sheet: the distiller's two classified conflicts and R717, material drops AF-1 and AF-2, superseded rows to reconsider (R75b, R222b, R519, R520), D1–D9 plus the missing D10, A1–A3, questions for the owner 1–4 (item 29 first; the round count, AF-3; the disposition name; where effectively new is asked), T1–T6 and one new tooling note, counts, remediation first; empty "Owner answers" |
| R1 remediation | distiller-side fixer (work session) | done (Claude Fable 5.1 high, R1, 2026-11-09) | Fixed AF-1 (held item H-K4, `openspec-archive-rehearsal`: the full-tree whitespace policy on every run; G66 corrected; `636936e7`), AF-2 (held item H-K5, `openspec-apply-instructions`: store support verified, `--store` propagated, fail closed, the local-root limitation recorded; stores judged inside the design, R94b/R347/R348 keep their destination; G65 corrected; `925fb8a3`, `080e69d0`), AF-4 (departure D10, `8942a610`), AF-5 and AF-7 (G64 corrected; the eight rows kept in their destination's group and "also cited" in the other; `0fc64fd3`), AF-6 (the example comment; `b280c126`). Left: AF-3, the owner's question 2. `audit.md` gained one line per finding under the remediation list; `for-owner.md` counts and the remediation line updated, questions unchanged. Checker: review 0 / 0 normal and strict; planning 7 / 7, frame 3 / 4, change 0 / 23 (D6; 25 warnings, T3); `openspec-kit2/` unchanged. Handoff note below |
| owner review | owner | done (2026-11-09, design D5's stop; answers recorded verbatim by the Execute orchestrator under "Owner answers" in `for-owner.md`, `894d23e0`) | Question 1 (item 29): the owner's own task standard, not option (a), decided in this change; question 2 (the round count, AF-3): (a); question 3 (the entry's name): (a); question 4 (where effectively new is asked): approve |
| R2 apply the answers | distiller-side fixer (work session) | done (Claude Fable 5.1 high, R2, 2026-11-09; design D1: question 1 carries new wording) | Question 1 applied: the approved task standard at `review.planning` › `plan-faithful` (citing `work.delegation`), G8 and the mapping updated, the pending mark cleared, held items H-K6–H-K8 for A4b (`e6f65317`). Question 2 applied: H-R1's delivery-count sentence in the mapping and G36, the change-ledger review and review-disposition templates and the disposition example, AF-3 remediated (`af27343f`). Questions 3 and 4: no draft change; decisions recorded on their rows and the mapping's Q1 and Q2 (`ecea0efe`). Nothing left open. Checker: review 0 / 0 normal and strict; planning 7 / 7, frame 3 / 4, change 0 / 23 (D6; 25 warnings, T3); `openspec-kit2/` unchanged. Handoff note below |

## Pass 1-2a log

Rows = the file's rows after the pass, split rows (`R<n>a`…) included. `review:` counts every row marked for the distiller. Checker problems are on this file's rows.

| # | File | Rows | Split rows | Appended | `review:` | Checker problems on these rows |
|---|---|---|---|---|---|---|
| 1 | `.agents/skills/osgk-plan-review/SKILL.md` | 188 | 105 | 0 | 19 | 0 (ledger: 644 problems, 0 warnings) |
| 2 | `.agents/skills/osgk-change-review/SKILL.md` | 193 | 97 | 0 | 23 | 0 (ledger: 565 problems, 0 warnings) |
| 3 | `openspec/specs/plan-review/spec.md` | 185 | 73 | 0 | 18 | 0; 1 warning (R211, `review:` with out-of-scope) (ledger: 455 problems, 1 warnings) |
| 4 | `openspec/specs/change-review/spec.md` | 154 | 49 | 0 | 16 | 0 (ledger: 352 problems, 1 warnings) |
| 5 | `openspec/specs/governed-review/spec.md` | 224 | 69 | 0 | 4 | 0 (ledger: 199 problems, 1 warnings) |
| 6 | `.openspec-kit/standards/review-and-response.md` | 333 | 112 | 0 | 10 | 0 (ledger: 2 problems, 1 warnings) |
| 7 | `openspec/specs/agent-action-runtime/spec.md` | 2 | 0 | 0 | 1 | 0 (ledger: 0 problems, 1 warnings) |

## Pass 2b sample (distiller, Claude Fable 5.1 high, 2026-11-09)

Seeded random sample of the converter's unmarked rows: eligible rows are every row except `review:` rows, `out-of-scope:split` parents, section-heading rows (`§ …`) and frontmatter rows (934 of 1,279); seed `20261109` with a mulberry32 generator and a Fisher–Yates shuffle over the eligible ids in ledger order, first `round(934/20) = 47`. Each was read against the kit source at `9fd9aedd`.

| Rows | Result |
|---|---|
| R9a, R29a, R51a, R57, R66a, R72d, R83a, R83c, R137, R146n, R149b, R175a, R175b, R179c, R186c, R209a, R219, R254, R257a, R273, R333, R339b, R346b, R373, R374, R381, R382, R419b, R440a, R443a, R451, R468, R486, R487, R490a, R495a, R515c, R554a, R566, R587b, R634b, R651a, R712, R744a, R747d, R761a, R773 | 47 read, **1 destination correction**: R273 (`superseded:M10` → `command:admission`; verifying the destination session's placement before mutation is admission mechanics, not the branch-and-worktree timing M10 decides; its change-review twin R377, a `review:` row, resolved the same way). Light notes, no change: R57 (the review's check of a missing behaviour claim sits on the rule `evidence.least-elaborate-method`, which `done-items-reached` cites, as the converter placed all four such rows); R339b (`tool:role-separation` for "grants no mutation authority", where `owner.authority` "A request to review" also states it; kept as the frame read R135b). R83a, a `route:*` placeholder in the sample, is resolved to `action:review.planning/notes`. |

Judgment calls the converter named, checked separately: R644–R646 and R58b, R201 placed once on `rule:planning.outcome-fidelity` ("What a review checks"; R58b and R201 re-pointed from `planning.change-boundaries`, whose "A finding creates no scope" keeps R271 and R516); the acceptance preview placed once on `execute-now-or-hold` (R71, R234a, R355b, R742b re-pointed from `done-items-reached`, which keeps the assessment of the planned proof: a review step cannot address the owner, the execution stop can); R495b (`superseded:M14`) and R727 (`rule:review.correction-routing`) confirmed: the meaning briefing is the proposing action's ("The proposing action asks"), never Stage 2's or Update's.

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

### S1 → S2 (converter, Claude Opus 5.5, medium, 2026-11-09)

**Ledger.** 1,279 rows from 7 source files at `9fd9aedd`: 774 skeleton rows, 505 split rows, 0 appended. Checker: 0 problems and 1 warning. The other ledgers have the same problem counts as D6: planning 7 (strict 7), frame 3 (strict 4), change 0 (strict 23). Change has 25 warnings rather than D6's 20 (see tooling, item 5).

**Warning kinds.**
- review: "`review:` with out-of-scope/dropped" (R211 only).
- planning: "preamble topic not a topic of framework.md" (3).
- frame: "goes to X but no distillation group lists it" (36).
- change: the same "no distillation group lists it" kind (20, the D6 base), plus 5 cross-ledger warnings: "review Rn goes to `action:change.write/route:plan-written`, an action change drafts, and change's distillation does not cite it" (R4e, R186a, R187a, R584, R585).

**`review:` rows: 91.** Some rows touch two items; each is counted once below.
- **Item 30's open parts (29 rows):** the round limit and count reset, coverage set on correction routes, disposition values (defer, pending owner decision) and owner-request correction approval.
  - Rows: R53a, R53c, R65c, R67c, R69b, R69e, R73, R146h, R146j, R161c, R162c, R210, R258, R287, R289, R340b, R344a, R390, R423a, R458, R547, R608b, R608c, R717, R738c, R770, R771b, R772a, R772c.
  - The framework rule now has "The round count" and "The limit stops for the owner". The kit counts cycles after the initial inspection and resets the count across both records. Reconcile the two.
  - R161c and R340b read `route:rework`; R423a reads `superseded:M14`. Reconcile these too.
- **KM-11 (19 rows):** the archived-correction review and Review's pre-integration record check.
  - Rows: R96–R104, R105b, R155a–d, R394a, R394b, R395, R396, R774.
  - `matchesCheckpoint` (R155b) goes to `review:left-to:kit-mechanics`. `command:integration-check` is not loaded for review.
- **Item 7's `of:` line (6 rows):** where the evidence per done item is presented for acceptance. Rows: R66c, R165b, R171, R285b, R319, R743b.
- **Isolation conflicts (5 rows):** the kit specs either tell the owner to open a fresh session or keep owner-requested review in context, while the skills dispatch from the current session. Rows: R238, R239, R301b, R358, R359. The rule follows the skills.
- **Explore stance in review (5 rows):** R30, R53h, R226, R441, R622a.
- **Which `review.planning` judgment re-reads the documentation decision (5 rows):** R58e, R60, R200, R268, R270.
- **Research-evidence judgment (5 rows):** `research-settled` or `solution-follows`. Rows: R38a, R194, R248, R249, R360 (delivery).
- **Worktree transfer to the reviewer (M10, 4 rows):** R134a, R312, R376, R377.
- **Two rows each:**
  - admission: R51b, R146f;
  - whether one yes carries both meaning and execution approval: R75b, R222b;
  - origin and strategy fit read, not re-decided: R62a, R205a;
  - `solution-follows` or `rule:planning.minimum-sufficiency`: R58m, R241.
- **One row each:**
  - R65e: the prompt owner return outside the round limit;
  - R79a: the review entry's completeness;
  - R211: roadmap review (see Unplaceable).
- **Item 43 (a):** routing an owner need to the earliest action whose stop can ask. Named in R65e, R69e and R608c.
- **Item 14:** R167 and R305 (the result vocabulary has no Information item).
- **Item 29:** no `review:` rows. R117b and R371 name it as not touched, because they cover task decomposition only as a correction route.

**Hardest sources.**
- `review-and-response.md` Stage 2 through the round limit (R700–R772). The kit's response classes and round sections overlap the rule's round count and `review.dispose`'s routes.
- The governed-review spec's frame carries. They were updated to the current names, and every reuse is noted with "as frame R…".
- The change-review skill's archived-correction section (KM-11).
- The kit specs and skills disagree on isolation for owner requests.

**Ids used most.**
- Overall: `rule:review.correction-routing` 103, `superseded:M7` 66, `rule:review.rigor` 62, `review.delivery/step:review-delivery` 50, `rule:review.isolation` 46, `command:reviewer-dispatch` 41.
- Among `review:` rows: `review.dispose/step:correction-reach` 19, `review.delivery/step:review-delivery` 14.
- No new ids were proposed. `review:command:` is used only with existing ids (admission, worktree).

**Placements for the distiller.**
- R644–R646 read `rule:planning.outcome-fidelity`, where the framework puts "What a review checks". R201 and R58b read `planning.change-boundaries`. Place it once.
- The acceptance preview is read three ways: `done-items-reached` (R71, R234a, R742b) and `execute-now-or-hold` (R408b). Place it once.
- R495b and R727 put the meaning briefing in the proposing action ("The proposing action asks"), where the kit gives it to Stage 2.

**Unplaceable.** Only R211 (`review:out-of-scope:other workflow`): the roadmap's internal review. Its Note names the alternative. R698a's `Feedback Item` and `Review Finding` labels have no vocabulary counterpart; they are placed as `information:change-ledger`'s numbered open lines.

**Line 327 hunk.** Checked on R530, R534, R551, R631 and R632, and on R54 and R147. Every reading is unchanged. The one rerun after `handoff-authority-or-identity-missing` or `model-choice-required` belongs to `command:reviewer-dispatch`.

**Tooling defects.**
1. Path slip: `W/docs/principles.md` does not exist; the file is `openspec-kit2/docs/principles.md`.
2. `check-mapping.mjs` writes its report to stderr, so run it with `2>&1`.
3. The sitting's helper `log.py` reordered rows and overwrote file 1's count. It is fixed: it sorts by row number and counts problems only after "N problems:". File 1's log row was corrected.
4. The R211 warning stays even after the alternative is named. Check line 118 is structural and does not read the Note.
5. The checker's cross-ledger check raises change's warnings from 20 to 25 once a review ledger exists. The new warnings come from review rows, not the change ledger. D6 records only the base 20. Problem counts are unaffected, so D5 does not stop.
6. The sitting's `apply.py` does not check a split statement against its source text. Statements were cut verbatim by hand.

### S2 → S3 (distiller, Claude Fable 5.1 high, 2026-11-09)

**Commits.** `9bb33e6e` pass 2b, `a55d6282` pass 3, `9935d08e` pass 4a, `05328d69` pass 4b, then the closing commit of this sitting. Each pass committed before the next began; passes 3 and 4b were written from the rows, not from the earlier passes' text.

**Counts.** Review: 1,284 rows (1,279 plus the five decision rows R775–R779), 0 `review:`, 0 problems and 0 warnings in normal and `--strict` mode. Planning 7 problems (strict 7), frame 3 (strict 4), change 0 (strict 23): design D6's counts; change warnings 25, not 20 (tooling T3, five review rows held for `change.write`'s plan written route). `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0 after every pass. The server's `/api/drafts` computation was replayed offline (parse, merge, check as `framework-server.mjs` does, no server started): 4 actions, 0 problems.

**The departures** (`drafts/review.mapping.md`, Departures, each with the schema rule and knock-on). D1 `review.delivery` reviews in three steps; D2 the kit's Preflight owner stop is a Blocked if on the read steps; D3 the acceptance preview is presented at the execution stop; D4 `review.dispose` has a `resume` route to the raising action, reach `none`; D5 the archived-correction review is a scope condition pending A1c; D6 effectively new is proposed by `review.dispose` and asked by the proposing action; D7 `review.dispose` writes its own `review disposition` entry; D8 `review.worker`'s packet check is text, since a returning action has one route; D9 (tooling) two explicit `blocked` routes repeating the default. Check D1, D4 and D7 first: they change the shape of two cards.

**Open questions and item 29.** `for-owner.md` Q1 (the entry's name, `review disposition` in both ledgers), Q2 (where effectively new is asked; knock-on H-K1, the Context contingencies of `change.propose` and `idea.intent` should read the disposition entry's coverage), Q3 (item 29). **Item 29 recommendation:** leave `change.write`'s task decomposition, order and proof to `review.planning`'s judgments as they stand, with one sentence at `plan-faithful` naming them as the writer's choices judged against the design and the tasks entry's rules; the execution approval after independent review is the owner's acceptance of those choices, a separate judgment would repeat two existing ones, and fixing them in the design would put execution detail into the frozen meaning. Drafted so; marked pending the owner in the mapping. No conflicts were raised (two apparent ones are owner-decided, classified `superseded:M3` and `review.dispose › correction-reach`). Mapping Q4–Q6 are tooling questions for C1.

**Hardest groups.** G29 (`correction-reach`: 24 rows from four sources with the kit's per-blocker count, batches and `--owner-decision` folded into one count, one route, the waiting lines and the owner-need sentence; the longest step text in the drafts, worth the auditor's conditions-lost check); G15–G17 (splitting the kit's one delivery check into three steps while keeping the frame's 71 held rows traceable; the frame's delta-section reading absorbed into `review-delivery`); G3 and G14 (the owner's Preflight stop turned into a Blocked if, and what the read steps read now that the disposition is its own entry); G31 and G56 (the disposition entry's properties and its relation to the review line's `of`, with no kit record to copy: the kit wrote dispositions into the review record); Part H (135 held rows cited or absorbed by hand).

**Shortened or for another sitting.** (1) The `review disposition` example (`drafts/templates/examples/change-ledger/review-disposition.md`) is one imagined run; a second example for the idea ledger and a run showing a round-limit stop were not written. (2) `templates/examples/timeline.md` was not replaced; its entry 12 phrase is listed under H-T5. (3) The G63 absorption into `review-delivery` compresses 40 skill lines into one delta-section sentence; the auditor should check the removed, renamed and removal-only cases survive. (4) The `of` values in the replacement runs are my reading of the imagined change's entry numbers (research entries 1–4, idea versions 1–3); the auditor may find one off by one. (5) `review.dispose › read-open-items` cites `review.rigor` only for the round and coverage read; whether it should cite the open-items fact by id is mapping Q4. (6) I did not re-read `framework.md`'s six `review.planning` judgments word by word against the planning ledger's rows that fed them (planning G92, G93 and the review-objective rows): the card's sentences were taken as the owner's and extended only where review rows add a condition. (7) KM-11: the pre-integration record check and the archived-correction scope are drafted on `review.delivery` as text conditioned on A1c; if A1c retires the archived-change recovery, the sentences at `read-delivery` and `review-delivery` and the Note go.

**Tooling.** T1–T6 in `for-owner.md`. The checker and the server merge no preamble topics for the drafts check (T4) and resolve no "raising action" target (T5); both are C1's. The sample's generator is recorded above (seed 20261109); the auditor's second sample should exclude those 47 rows.

### S3 → R1 (converter, Claude Opus 5.5 high, fresh, 2026-11-09)

**What S3 did.** S3 wrote `audit.md` (pass 5a) and rewrote `for-owner.md` (pass 5b). It changed no ledger, distillation, draft, mapping, template or catalogue file. The review checker gives the same result before and after: 0 problems, 0 warnings, normal and `--strict`. Planning 7 / 7, frame 3 / 4 and change 0 / 23 match D6; change has 25 warnings, not D6's 20 (T3). `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0.

**The sample.**
- Seed 20261109; mulberry32 with a Fisher–Yates shuffle over the in-scope ids in ledger order.
- 74 of 734 in-scope rows; the overlap with the 2b sample is R146n only.
- 2 misses: R94b (condition lost, material) and R518 (record error, minor).

**Other counts.**
- 73 drafted elements checked, 0 without support.
- 2 conditions lost, both material.
- 3 replay differences with no departure.

**Remediation list: 7 findings.**
- 3 material: AF-1, AF-2, AF-3.
- 4 minor: AF-4 to AF-7.
- 3 judgment (AF-1 to AF-3) and 4 mechanical.
- 1 needs the owner: AF-3.

Design D1 therefore puts R1 on Claude Fable 5.1 high.

**For R1, in order.**
1. **AF-1.** Add held item H-K4 (`openspec-archive-rehearsal`: the full-tree whitespace policy on every run; preserved-evidence findings are non-blocking, never clean; missing proof blocks). Correct G66's "Already stated".
2. **AF-2.** Add held item H-K5 (`openspec-apply-instructions`: store support check, `--store` propagation, fail closed for a required store, the local-root limitation recorded). Correct G65. Re-point R94b, R347 and R348 only if you judge stores outside the design, with the reason.
3. **AF-3. Leave open:** it needs the owner's answer to sheet question 2, recommended (a), a new count at the first delivery review. Do not draft H-R1's sentence before the answer.
4. **Minor findings, mechanical, touching no other finding:**
   - **AF-4:** D10, the in-round correction departure. Its knock-on names AF-3.
   - **AF-5:** G64's "Already stated", cut by M3.
   - **AF-6:** the comment in the idea-ledger review example.
   - **AF-7:** the 8 rows in two groups' Rows lines.

**Where to start reading.** `audit.md` parts 3 and 7 carry the evidence for AF-1 and AF-3:
- `framework.md:2548` (the rehearsal runs the whitespace policy only at completion);
- `framework.md:1750–1752` and `:2641` (the count, the limit, the dispatch guard);
- the archived `plan-review.md:115–117` (CR4).

**Withdrawn during the audit.** The suspected G10 loss (advance execution approval) is not a finding. `framework.md:66` carries it as `execution-approved`.

**After R1.** Under design D5, the orchestrator stops for the owner. The sheet holds four questions:
1. item 29;
2. the round count (AF-3);
3. the disposition entry's name;
4. where "effectively new" is asked.

Then the owner's answers go under "Owner answers", and R2 follows, applying AF-3 if the owner chooses (a).

### R1 → owner stop (Claude Fable 5.1 high, 2026-11-09)

**What R1 did.** Six of the audit's seven findings are fixed, one commit per finding or group (`636936e7` AF-1, `925fb8a3` and `080e69d0` AF-2, `8942a610` AF-4, `0fc64fd3` AF-5 and AF-7, `b280c126` AF-6), then the closing commit with the audit lines, this note, `for-owner.md` and `STATUS.md`. No ledger row changed destination, no draft action text changed, nothing under `openspec-kit2/` changed. The audit's remediation list now ends with one `Remediated:` or `Left:` line per finding, naming the file and commit; the lines sit after the table because a table row cannot hold a second line.

**Judgments made.**
- **AF-1.** H-K4 is held on the `openspec-archive-rehearsal` Definition, not on `plan-readiness`: the kit puts the policy on the rehearsal (R52a, R283a), the item's completion sentence is where the policy is misplaced, and `read-plan` already treats an unlabelled whitespace finding as a readiness defect (G3). Change row 141a carried the same duty and change G35 read it as stated; it is cited in G66, not edited.
- **AF-2.** Stores are inside the design. The frame's `left-to:openspec` rows (frame rows 828, 925, 968, 1057, 1138) are the OpenSpec skills' store *selection*, CLI usage dropped with the skills (M12); R94b, R347 and R348 are the kit's guard around that usage, which no register decision removes. A `superseded:` destination would have had no decision to name. H-K5 sits on `openspec-apply-instructions`; the propagation to status also reaches `openspec-preflight`, which A4b places.
- **AF-4.** D10 is recorded with its knock-on naming question 2 but deciding nothing about the count.
- **AF-5.** R518 and R539 keep `command:model-roles` for the role default and the owner question; only their controlling-plan clause is recorded as cut by M3, as frame rows 1841 and 1842 are.

**Left open.** AF-3 only: H-R1's one count across both ledgers. The audit's replay shows the first delivery review refused as round 4. The sheet's question 2 asks the owner; recommended (a), a new count at the first review of a complete delivery, with a plan review entered for a delivery finding carrying that count. R2 writes H-R1's sentence (mapping and G36) if the owner chooses (a); if (b), R2 records a departure D11 naming the extra owner stop.

**For the owner stop (design D5).** `for-owner.md` holds four questions, unchanged by R1: item 29; the round count (AF-3); the disposition entry's name; where effectively new is asked. R1 answered none. After the answers go under "Owner answers", R2 runs if any answer changes the drafts; every recommendation except question 2's is already drafted, so R2 is needed only for question 2 or for an answer that rejects a recommendation.

**Counts after R1.** Review 1,284 rows, 0 problems, 0 warnings, normal and `--strict`. Planning 7 / 7, frame 3 / 4, change 0 / 23 problems (design D6); change 25 warnings (T3). `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0. Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K5. Departures D1–D10.

**Tooling.** The checker matches every `R<n>` token in `distillation.md` against the review ledger, so another ledger's rows must be cited as "frame rows n" (the mapping's form), never as `R<n>`; R1 tripped on this once (`080e69d0`).

### R2 → owner read of the drafts (Claude Fable 5.1 high, 2026-11-09)

**What R2 did.** The owner's four answers are applied, one commit per question (`e6f65317` question 1, `af27343f` question 2, `ecea0efe` questions 3 and 4), then this closing commit with the `Applied:` lines in `for-owner.md`, this note and `STATUS.md`. No ledger row changed destination. Nothing under `openspec-kit2/`, `W/bin/`, `W/docs/`, `W/history/` or another workflow's folder changed.

**Question 1, item 29: the owner's standard, not the sheet's option (a).** `review.planning` › `plan-faithful` carries the approved sentences verbatim in place of the distiller's "writer's choices" sentence, and cites `work.delegation` for the sizing criterion. G8 and the mapping record the decision; no "pending the owner" mark remains. The writer's side is held for A4b: H-K6 (`change.write`'s Purpose stops handing decomposition to the executor; `write-plan` writes the tasks to the standard), H-K7 (`review-plan-fidelity` checks the same) and H-K8 (a "One task, one worker" paragraph on `work.delegation`, cited by `change.write`, `review.planning` and `change.execute` › `next-tasks`). The exact text of H-K6 to H-K8 is agent wording of the approved standard, marked draft; A4b puts it to the owner, with the rule's Intent, when it edits `framework.md`.

**Question 2, the round count: (a).** H-R1 (mapping and G36) now reads: the first review of a complete delivery starts a new count at round 1; a plan review entered for a delivery finding carries that delivery count and is one correction round of that delivery, not a count of its own. The change-ledger review and review-disposition templates and the disposition example name the delivery's count. The idea-ledger templates are unchanged, since no delivery review is written there. Audit AF-3 is marked remediated; in the replay, the first delivery review becomes round 1 and runs unattended, as the kit did.

**Questions 3 and 4.** Accepted as drafted; no draft text changed. The decisions are recorded on R66c, R67c, R285b and R779 (the entry's name) and on R53c, R146j and R608b (effectively new), and the mapping's Q1 and Q2 read as decided.

**Left.** Nothing. No answer was unclear or needed a decision the owner did not give.

**For the owner's read of the drafts** (Human Acceptance 1, after Change Review). Read in this order: `drafts/review.md`, `review.planning` step 6 (`plan-faithful`), where the task standard now sits; `review.dispose` (`correction-reach`, the routes, the round-limit stop); `review.delivery`'s three review steps; `review.worker`. Then `drafts/review.mapping.md`: the held items (H-R1's new sentence; H-K6 to H-K8) and departures D1–D10. The templates under `drafts/templates/` and the disposition example show the entry shape. H-K6 to H-K8 are proposals for A4b, not adopted text.

**Counts after R2.** Review 1,284 rows, 0 problems, 0 warnings, normal and `--strict`. Planning 7 / 7, frame 3 / 4, change 0 / 23 problems (design D6); change 25 warnings (T3). `git diff --quiet 9fd9aedd -- openspec-kit2/` exits 0. Held items for A4b: H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K8. Departures D1–D10.

## Sitting commits (added by the Execute orchestrator, 2026-11-09)

No sitting task asked for commit hashes, and a commit cannot name itself, so
the Execute orchestrator lists each sitting's commits here from `git log`
(Automated Evidence 6 of change `draft-review-workflow`).

| Sitting | Commits |
| --- | --- |
| S1 | `8d46c355` S1 pass 0, review source set and skeleton; `52f11f92` S1 pass 1-2a, .agents/skills/osgk-plan-review/SKILL.md; `b229b6bc` S1 pass 1-2a, .agents/skills/osgk-change-review/SKILL.md; `6d120b9d` S1 pass 1-2a, openspec/specs/plan-review/spec.md; `cbe94c39` S1 pass 1-2a, openspec/specs/change-review/spec.md; `1f03d816` S1 pass 1-2a, openspec/specs/governed-review/spec.md; `7a149756` S1 pass 1-2a, .openspec-kit/standards/review-and-response.md; `39ca5b3a` S1 pass 1-2a, openspec/specs/agent-action-runtime/spec.md; `1dda7b9d` S1 done, passes 0-2a |
| S2 | `9bb33e6e` S2 pass 2b; `a55d6282` S2 pass 3; `9935d08e` S2 pass 4a; `05328d69` S2 pass 4b; `3210ae0c` S2 done, passes 2b-4b |
| S3 | `368c3b2e` S3 audit and owner sheet |
| R1 | `636936e7` R1 AF-1; `925fb8a3` R1 AF-2; `080e69d0` R1 AF-2 (row citation form); `8942a610` R1 AF-4; `0fc64fd3` R1 AF-5 AF-7; `b280c126` R1 AF-6; `bd494ec3` R1 done |
| R2 | `e6f65317` R2 question 1; `af27343f` R2 question 2; `ecea0efe` R2 questions 3 and 4; `50a267ed` R2 done |
