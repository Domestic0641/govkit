Governing text: `drafts/settled-realization.md` (SR) in this change. W is
`roadmaps/action-framework-conversion/workspace/`. Apply SR mechanically; a
row or line that SR's text cannot place returns to the planner (design D4).
Checker runs are from W unless stated.

## 1. Baseline recorded

- [x] 1.1 Before any edit, run `node bin/check-mapping.mjs <ledger>` and `... --strict` for planning, frame and change, each saved with `2>&1` to `openspec/changes/clean-planning-mapping/evidence/before-<ledger>.txt` and `before-<ledger>-strict.txt`. Verify the counts equal design D3. Record any difference in `evidence.md`; if the planning counts differ, return to the planner before editing.

## 2. Ledger and distillation: the planning checker is clean

- [x] 2.1 Apply SR §1.1 to §1.4 in `W/conversion/planning/ledger.md`: re-point R140b, R944, R983 and R601c; append R1221 after R1220; append the `prop:` and `; A2:` notes to the nine review-sequence rows and the three re-pointed rows. Verify with `grep -nE "^\| R(140b|944|983|601c|1221|140c|143|144|480|483|484|953|975|1001) "` that each row carries its new destination or note and that no row was deleted or renumbered (row count rises by exactly one).
- [x] 2.2 Apply SR §2.1, §2.2 and §2.4 as overridden by corrections C1, C4 and C5 in `W/conversion/planning/distillation.md`: the G31 Rows line; G91 at the end of Part A `### idea.propose-sequence` (after G21), G92 and G93 at the end of Part A `### change.propose` (after G26); Part F inserted immediately before `## Awaiting the owner`; the A2 paragraph appended to `## Counts`. Verify with `grep -n "^## \|^### \|^#### G9[123]"` that G91 to G93 sit between the `## Part A` and `## Part B` headings and Part F sits between Part E and "Awaiting the owner".
- [x] 2.3 Apply SR §2.3 as overridden by corrections C2 and C3: rewrite the Part B headings G28, G34 to G39; append the G86 note and the G87 note from C2 (one each, different text); move the whole G28 group to immediately before G34 under "### Held for review"; regroup G37's Rows by current destination; set G36's Rows to "none"; append the Part B intro sentence. Verify every Rows line in Part B still lists the same row ids as before except R601c (moved to G92) and the nine review-sequence rows (moved to G91).
- [x] 2.4 Run `node bin/check-mapping.mjs planning` and `--strict`. Expected: 0 problems, 0 warnings in both (design D2 step 2). If a warning remains, name it in `evidence.md` and return to the planner. Do not add a group only to silence it.

## 3. Drafts carry the moved conditions

- [x] 3.1 Apply SR §3.1 to §3.5 in `W/drafts/planning.md` using the OLD/NEW strings: `review-sequence` step 5 text and Ref line; `review-solution` text and Ref line; the `what-solution` sentence (line 259's occurrence only, not the fact Definition at line 498); the `change.propose` Purpose sentence (line 250's occurrence only, not line 186); the two Notes appends. Verify each NEW string occurs exactly once and each OLD string no longer occurs.
- [x] 3.2 Apply SR §4.1 to §4.4: `W/drafts/rules.md` (`planning.explore-stance` "In a review" paragraph and Kit source; `review.isolation` Kit source, the "No planning group." under `## review.isolation · Isolation` only), `W/drafts/rules.mapping.md` (dated head line), `W/drafts/frame.md` (profile `reviewer` Kit source append). Verify the two other "No planning group." occurrences (`build.coding`, `docs.agent-instructions`) are untouched.
- [x] 3.3 Apply SR §5 in `W/drafts/planning.mapping.md`: the new rows for idea.intent, idea.research, idea.propose-sequence and change.propose; rename the "Review on `what-solution`" row; the dated head paragraph. Verify the table column count matches the existing rows.
- [x] 3.4 Run the planning checker, normal and strict. Expected: still 0 problems, 0 warnings.

## 4. `command:record-header` declared (PA29)

- [x] 4.1 Apply SR §6.1 to §6.4: append `## command:record-header` to `W/conversion/frame/catalogue-additions.md`; insert the `## record-header · Record header` command entry in `W/drafts/frame.md` under `# Commands` between `plan-readiness` and `reviewer-dispatch`; replace "through its helper;" with "through the `record-header` helper;" in the preamble Statement; add the Commands table row to `W/drafts/frame.mapping.md`. Verify `grep -n "^## record-header"` in `frame.md` shows exactly two hits, one under `# Preamble` and one under `# Commands`.
- [x] 4.2 Run `node bin/check-mapping.mjs frame` and `--strict`, saved to `evidence/after-frame.txt` and `after-frame-strict.txt`. Expected: counts equal design D3 (0 problems / 36 warnings; strict 1 problem / 36 warnings), or each difference is named by row in `evidence.md` and explained by the new command. An unexplained difference returns to the planner.

## 5. Records written

- [x] 5.1 Write `W/conversion/propagation/launch-prompt-remediation-r3.md` per SR §7: head note (R3 ran as governed change clean-planning-mapping, roadmap A2, judgments settled by the planner Fable 5.1 medium and applied by Change Execute Opus 5.5 medium, so no session was launched from it), the same working-tree audit.md warning as `launch-prompt-remediation-r2-r4.md`, then one fenced prompt block with "Read only", "Apply" (SR §1 to §6 condensed to the same instructions), "Check" (SR §9) and "Commit" parts. Verify the block's Apply part names every file SR §1 to §6 write and no other, and its Commit part names `STATUS.md`, `progress.md` and the prompt file itself.
- [x] 5.2 Apply SR §8 to `W/STATUS.md` (the R3 line and the new "## Remediation R3 (2026-11, roadmap item A2)" section after "## Checkpoint move fdc4dc43 → 64424a6f (2026-11-02)", five to eight lines) and append the dated A2 entry to `W/conversion/planning/progress.md`, including the before and after checker counts. Verify `grep -n "R3: done 2026-11" W/STATUS.md` hits once.

## 6. Verified and recorded

- [x] 6.1 Run Automated Evidence 1 to 3: planning and change checkers after (normal and strict, saved under `evidence/`), the framework.md check and `node bin/check-server.mjs` from `openspec-kit2/`. Expected per the proposal; change counts equal design D3 (0 / 19; strict 23 / 19).
- [x] 6.2 Run Automated Evidence 4 and 5: the ten-row Part A grep and the SR §9 hygiene grep over the edited drafts. Record every hit with its reason in `evidence.md`; a hit that is a retired term in agent-read text and that SR does not explain returns to the planner.
- [x] 6.3 Run Automated Evidence 6: `git diff --name-only $(git merge-base HEAD main)` shows only the Boundaries paths; `openspec validate clean-planning-mapping --strict` passes; the staged whitespace check against the merge-base exits 0.
- [x] 6.4 Write `evidence.md` with every stable label (Automated Evidence 1 to 6, Human Acceptance 1 as pending), the commands, observed counts, limitations, and the rerun dispositions from the proposal's Origin. Checkpoint per Operations with an `execute:` commit and hand to Change Review.

## 7. Remediation after Change Review round 1 (CR-1 to CR-4)

- [ ] 7.1 Apply SR correction C6: replace the G38 and G39 `**Rows.**` lines in `W/conversion/planning/distillation.md` with C6's two lines (row ids unchanged). Verify the row-id set on each line is unchanged and `node bin/check-mapping.mjs planning` and `--strict` still report 0 problems, 0 warnings.
- [ ] 7.2 Apply SR correction C7 to `W/conversion/propagation/launch-prompt-remediation-r3.md` (head note and prompt block). Verify `grep -c "has uncommitted changes"` on the file returns 0.
- [ ] 7.3 Record the CR-2 attribution in `evidence.md` (Rerun dispositions: "absorbed: PA35's planning part"). Then, as the last step before the checkpoint and after staging everything else, run `./osgk integration-check run` and record its result block in `evidence.md` only; do not add or update a capture file. Verify, after committing, that `git diff --name-only <recorded tree> HEAD` lists only `openspec/changes/clean-planning-mapping/evidence.md`. Checkpoint with an `execute:` successor to `047662f4` and hand to Change Review.
