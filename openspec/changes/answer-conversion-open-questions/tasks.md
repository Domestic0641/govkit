Governing text: `drafts/settled-realization.md` (SR) in this change. W is
`roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`.
Apply SR mechanically. An edit SR cannot place exactly returns to the
planner (design D4). Run the checkers from W unless stated otherwise.

## 1. Baseline recorded

- [x] 1.1 Before any edit, run `node bin/check-mapping.mjs <ledger>` and `--strict` for planning, frame and change, saving each with `2>&1` to `openspec/changes/answer-conversion-open-questions/evidence/before-<ledger>[-strict].txt`. Verify the counts equal design D3. If any differ, return to the planner before editing.

## 2. Planning drafts

- [x] 2.1 Apply SR §1 (`idea.intent`: §1.1 steps 2, 4 and 5 and the Ask, with §3.1 inserted in step 4, the protected-meaning sentence, the Blocked if line and step 6's sentence; §1.2; §1.3; §1.4's Notes replacement and provenance) and SR §2 with §3.2 (`change.propose`: step 5, its Ask, the Notes replacement and the provenance line) in `W/drafts/planning.md`. Verify each NEW string occurs once and each REPLACEd OLD string no longer occurs.
- [x] 2.2 Apply SR §3.3 (the `idea` Write rule and the `idea.propose-sequence` Notes line), §4's `idea-ledger` edit, §5 and §10.2's `research` Kit source edit in `W/drafts/planning.md`. Verify as in 2.1.
- [x] 2.3 Run the planning checker, normal and strict. Expected: 0 problems, 0 warnings.

## 3. Frame drafts and catalogue

- [x] 3.1 Apply SR §6 (`blocked-route`, its Statement mapping row and the PA14 row), §7 (`worker`) and §8's `change-ledger` and mapping edits in `W/drafts/frame.md` and `W/drafts/frame.mapping.md`.
- [x] 3.2 Apply SR §9.1: the `integrate-paths` command in `W/drafts/frame.md` between `integrate` and `model-roles`, the catalogue entry in `W/conversion/frame/catalogue-additions.md`, and in `W/drafts/frame.mapping.md` the new Commands row, the `integrate` row note and the whole Q2 bullet. Verify that `grep -n "^## integrate-paths"` in `frame.md` hits once, under `# Commands`.
- [x] 3.3 Apply SR §11.1 to §11.4 for the frame (with `delegate` and its four fields in `how-to-read-a-step`): the `blocked-route` layout row, the preamble intro lines, three Summary fields, the three new topics before `# Rules`, and the Preamble mapping rows. Verify that `grep -n "^## \|^# "` shows the six preamble topics between `# Preamble` and `# Rules`, and that the six `**Summary:**` lines lie there too and none under `# Commands`.
- [x] 3.4 Run the frame checker, normal and strict. Expected: the problem counts equal design D3. Name and explain every changed warning count in `evidence.md`. An unexplained difference returns to the planner.

## 4. Change drafts, rules and ledger

- [x] 4.1 Apply SR §9.3 (R44: the `change` specs sentence and the ledger row note), §10.1 (PA33: two Write rules sentences and the Kit source) and SR §11.1 and §11.2 for `W/drafts/change.md` (the layout line, the six-topic sentence and the `open-items` Summary).
- [x] 4.2 Apply SR §10.2's `records.privacy` Kit source edit and SR §1.1's `planning.protected-meaning` Kit source sentence in `W/drafts/rules.md`.
- [x] 4.3 Run the change checker, normal and strict. Expected: the counts equal design D3, or each difference is named and explained.
- [x] 4.4 Apply SR §12a: one A3 note in `W/drafts/planning.mapping.md` and one in `W/drafts/change.mapping.md`. Verify that each note occurs once and that the planning and change checker counts are unchanged from 2.3 and 4.3.

## 5. Templates and infrastructure doc

- [x] 5.1 Apply SR §3.3a's three example edits, SR §4's template edits (line 16 and the leading comment) and two example edits, and SR §8's evidence template and evidence example edits, under `K/templates/`. Verify that `grep -rn "subject: meaning\|sequence | meaning)" K/templates` returns nothing, that `grep -rn "superseded sequence entry is an open question" K/templates` returns nothing, and that `## Verification` occurs once in `K/templates/change-ledger/evidence.md` and once in `K/templates/examples/change-ledger/evidence.md`.
- [x] 5.2 Apply SR §12 and §12b to `K/docs/infrastructure-requirements.md` and SR §12b to `K/docs/context-transitions.md`. Verify that the section heading is unchanged and the three answers are present.

## 6. Records

- [x] 6.1 Apply SR §13.1 to `W/STATUS.md`: the decision-log entry, the Q6 line, and the A3 section after the Remediation R3 section.
- [x] 6.2 Apply SR §13.2 to `W/HANDOFF.md` (the §c marks, the §b Frame line and item 41) and SR §13.3 to the three for-owner sheets (including frame templates question 2 and propagation item 7) and frame mapping Q6. Verify that items 11 and 14 in HANDOFF §c are unchanged.

## 7. Verified and recorded

- [x] 7.1 Run Automated Evidence 1 to 4: save the after checker runs under `evidence/`, run the `framework.md` check and `node bin/check-server.mjs` from `openspec-kit2/`, run the landing checks as Automated Evidence 3 defines them (one-line strings by `grep -cF`; multi-line blocks by heading or first line plus heading counts), and run the hygiene grep.
- [x] 7.2 Run Automated Evidence 5: check the boundary diff, run `openspec validate answer-conversion-open-questions --strict`, and run the staged whitespace check against the base.
- [x] 7.3 Write `evidence.md` with Automated Evidence 1 to 5 (commands, counts and limitations) and Human Acceptance 1 to 4 marked pending. Checkpoint with an `execute:` commit and hand to Change Review.

## 8. Change Review round 1 corrections

- [ ] 8.1 Apply SR §15.1 to §15.4. Verify that each NEW string occurs once and each OLD string returns 0, then run the planning and frame checkers, normal and strict, from W. Expected: output byte-identical to the round 1 after runs under `evidence/`.
- [ ] 8.2 In `evidence.md`, correct task 3.2's line numbers to the final checkpoint (`# Commands`, `## integrate-paths`, `# Profiles`), and add the §15 landing, hygiene (no new agent-read text) and checker results.
- [ ] 8.3 Run Automated Evidence 5 again (boundaries, strict validation, staged whitespace check). Tick 8.1 to 8.3 before the pre-integration check, so that the recorded tree differs from the checkpoint only in `evidence.md`. Then record the check result, checkpoint with an `execute:` commit and hand to Change Review.
