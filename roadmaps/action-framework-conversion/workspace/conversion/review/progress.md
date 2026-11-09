# Progress: review

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs review`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | `sources.txt`: 6 whole files (brief §5's review row) and 2 `agent-action-runtime` requirement headings named by the drift register (design D3); skeleton 774 rows (plan-review skill 83, change-review skill 96, plan-review spec 112, change-review spec 105, governed-review spec 155, `review-and-response.md` 221, `agent-action-runtime` 2); 165 rows carry `carry:` pointers. Skeleton generated against the worktree tip `59875002`; its kit sources are identical to `9fd9aedd` (`git diff --quiet 9fd9aedd HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f`: one hunk, `review-and-response.md` line 327 |
| 1 inventory | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | 774 skeleton rows; 505 split rows added, 0 appended; 1,279 rows. Log below |
| 2a classify (plain) | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | every row has a destination; checker 0 problems, 1 warning (R211); 91 `review:` rows. Handoff note below |
| 2b classify (rest) | distiller | not started | |
| 3 distill | distiller | not started | |
| 4a catalogue drafts | converter | not started | |
| 4b action drafts | distiller | not started | |
| 5a audit | converter (fresh) | not started | |
| 5b for-owner | distiller | not started | |
| owner review | owner | not started | |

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
