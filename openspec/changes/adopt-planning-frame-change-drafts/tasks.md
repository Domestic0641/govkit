Governing text: `drafts/settled-realization.md` (SR) in this change. W is
`roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`;
T is `openspec/changes/adopt-planning-frame-change-drafts/tools/assemble.mjs`;
E is this change's `evidence/` folder. Apply SR mechanically. Anything SR
cannot place exactly returns to the planner (design D5). Run the mapping
checkers from W, and the framework checks from K.

## 1. Baseline recorded

- [ ] 1.1 Before any edit, run `node bin/check-mapping.mjs <ledger>` and `--strict` for planning, frame and change, saving each with `2>&1` to `E/before-<ledger>[-strict].txt`, and `node bin/check-server.mjs` to `E/before-check-server.txt`. Verify the counts equal design D6. If any differ, return to the planner before editing.

## 2. Retired names and the drafts' edits

- [ ] 2.1 Apply SR §1 to the planning and frame distillations. Verify each NEW string occurs once and each OLD string returns 0.
- [ ] 2.2 Apply SR §2 to `W/drafts/change.md`. Verify `grep -c "the target document's own form" W/drafts/change.md` returns 0 for the Template line and the entry keeps `  - Write: rewrite`.
- [ ] 2.3 Apply the drafts' edits of SR §4.2, §4.3, §4.4 (the `open-items` part), §4.5, §5, §7, §8.2 and §8.3, in that order. Verify as in 2.1.
- [ ] 2.4 Run the planning, frame and change mapping checkers, normal and strict, with the drafts still in place, saving each to `E/drafts-<ledger>[-strict].txt`; this run is the traceability proof of the adopted text (design D3). Expected: problem counts equal design D6; each changed warning count is named in `evidence.md` and explained by an SR item, otherwise return to the planner.

## 3. Schema wording

- [ ] 3.1 Apply SR §3.1, §3.2, §4.1, §4.4 (the §6b part), §6.1 to §6.4 and §8.1 to `K/schema/action-schema.md`, in that order (§6.4 replaces §11 whole). Verify as in 2.1; that `grep -c "draft wording" K/schema/action-schema.md` is 0; that invariants 4, 5a, 12 and 17 carry their new text; and that `grep -n "A4a's\|for A4a" K/schema/action-schema.md` returns nothing.

## 4. Assembly

- [ ] 4.1 From the repository root, run T with `--check`, saving the output to `E/assembly-check.txt`. Expected: exit 0 and no `ERROR` line; otherwise return to the planner.
- [ ] 4.2 Copy the four drafts to a scratch folder outside the worktree (they are the pre-assembly text for Automated Evidence 2). Run T without `--check`, saving the output to `E/assembly.txt`.
- [ ] 4.3 Run `check()` on `framework.md` from K and save it to `E/after-framework-check.txt`. Expected: 0 problems. Any problem returns to the planner.
- [ ] 4.4 Run Automated Evidence 2: for every `##` item in the scratch drafts, find its text once in `K/framework.md`, after the SR §9 pointer rewrite. Save the result, one line per item with the `framework.md` section and id it went to, to `E/adoption-map.txt`, and list every item whose `Status` changed, before and after. Expected: every item found once; the status changes are exactly the ten rules the proposal names.

## 5. Drafts retired

- [ ] 5.1 Apply SR §10.1 (one A4a line in each of the four mapping files), then §10.2 (the `git mv` of the eight files) and §10.3 (the history README). Verify each A4a line occurs once, `W/drafts/` holds no file and `W/history/adopted-drafts/` holds nine.
- [ ] 5.2 Apply SR §10.4 to `W/README.md` and `K/README.md`, and SR §10.5 to `K/docs/infrastructure-requirements.md`. Verify each NEW occurs once and `grep -c "drafts/change.md\|drafts/frame.md" K/docs/infrastructure-requirements.md` is 0.
- [ ] 5.3 Run the mapping checkers again, normal and strict, saving to `E/after-<ledger>[-strict].txt`, and `node bin/check-server.mjs` to `E/after-check-server.txt`. Expected: Automated Evidence 1 and 3 as stated in the proposal.

## 6. Records

- [ ] 6.1 Apply SR §11.1, §11.2 and §11.2a to `W/HANDOFF.md`. Verify each mark occurs once, on its item's line, the count reads 43 items, and item 43 follows item 42.
- [ ] 6.2 Apply SR §11.3 to `W/STATUS.md`. Verify the section heading occurs once, between the A3 section and the checkpoint-move section.

## 7. Verified and recorded

- [ ] 7.1 Run Automated Evidence 4 (landing and residue greps) and save the output to `E/after-landing.txt`.
- [ ] 7.2 Run Automated Evidence 5 (boundary diff, `openspec validate adopt-planning-frame-change-drafts --strict`, staged whitespace check against the base).
- [ ] 7.3 Write `evidence.md` with Automated Evidence 1 to 5 (commands, counts, limitations, and that task 2.4's run is the traceability proof), Human Acceptance 1 and 2 marked pending, and the renderer proof recorded as C1's. Checkpoint with an `execute:` commit and hand to Change Review.
