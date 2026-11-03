Governing text: `drafts/settled-realization.md` (SR) in this change. W is
`roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`;
T is `openspec/changes/adopt-planning-frame-change-drafts/tools/assemble.mjs`;
E is this change's `evidence/` folder. Apply SR mechanically. Anything SR
cannot place exactly returns to the planner (design D5). Run the mapping
checkers from W, and the framework checks from K.

## 1. Baseline recorded

- [x] 1.1 Before any edit, run `node bin/check-mapping.mjs <ledger>` and `--strict` for planning, frame and change, saving each with `2>&1` to `E/before-<ledger>[-strict].txt`, and `node bin/check-server.mjs` to `E/before-check-server.txt`. Verify the counts equal design D6. If any differ, return to the planner before editing.

## 2. Retired names and the drafts' edits

- [x] 2.1 Apply SR §1 to the planning and frame distillations. Verify each NEW string occurs once and each OLD string returns 0.
- [x] 2.2 Apply SR §2 to `W/drafts/change.md`. Verify `grep -c "the target document's own form" W/drafts/change.md` returns 0 for the Template line and the entry keeps `  - Write: rewrite`.
- [x] 2.3 Apply the drafts' edits of SR §4.2, §4.3, §4.4 (the `open-items` part), §4.5, §5, §7, §8.2 and §8.3, in that order. Verify as in 2.1.
- [x] 2.4 Run the planning, frame and change mapping checkers, normal and strict, with the drafts still in place, saving each to `E/drafts-<ledger>[-strict].txt`; this run is the traceability proof of the adopted text (design D3). Expected: problem counts equal design D6; each changed warning count is named in `evidence.md` and explained by an SR item, otherwise return to the planner.

## 3. Schema wording

- [x] 3.1 Apply SR §3.1, §3.2, §4.1, §4.4 (the §6b part), §6.1 to §6.4 and §8.1 to `K/schema/action-schema.md`, in that order (§6.4 replaces §11 whole). Verify as in 2.1; that `grep -c "draft wording" K/schema/action-schema.md` is 0; that invariants 4, 5a, 12 and 17 carry their new text; and that `grep -n "A4a's\|for A4a" K/schema/action-schema.md` returns nothing.

## 4. Assembly

- [x] 4.1 From the repository root, run T with `--check`, saving the output to `E/assembly-check.txt`. Expected: exit 0 and no `ERROR` line; otherwise return to the planner.
- [x] 4.2 Copy the four drafts to a scratch folder outside the worktree (they are the pre-assembly text for Automated Evidence 2). Run T without `--check`, saving the output to `E/assembly.txt`.
- [x] 4.3 Run `check()` on `framework.md` from K and save it to `E/after-framework-check.txt`. Expected: 0 problems. Any problem returns to the planner.
- [x] 4.4 Run Automated Evidence 2: for every `##` item in the scratch drafts, find its text once in `K/framework.md`, after the SR §9 pointer rewrite. Save the result, one line per item with the `framework.md` section and id it went to, to `E/adoption-map.txt`, and list every item whose `Status` changed, before and after. Expected: every item found once; the status changes are exactly the ten rules the proposal names.

## 5. Drafts retired

- [x] 5.1 Apply SR §10.1 (one A4a line in each of the four mapping files), then §10.2 (the `git mv` of the eight files) and §10.3 (the history README). Verify each A4a line occurs once, `W/drafts/` holds no file and `W/history/adopted-drafts/` holds nine.
- [x] 5.2 Apply SR §10.4 to `W/README.md` and `K/README.md`, and SR §10.5 to `K/docs/infrastructure-requirements.md`. Verify each NEW occurs once and `grep -c "drafts/change.md\|drafts/frame.md" K/docs/infrastructure-requirements.md` is 0.
- [x] 5.3 Run the mapping checkers again, normal and strict, saving to `E/after-<ledger>[-strict].txt`, and `node bin/check-server.mjs` to `E/after-check-server.txt`. Expected: Automated Evidence 1 and 3 as stated in the proposal.

## 6. Records

- [x] 6.1 Apply SR §11.1, §11.2 and §11.2a to `W/HANDOFF.md`. Verify each mark occurs once, on its item's line, the count reads 43 items, and item 43 follows item 42.
- [x] 6.2 Apply SR §11.3 to `W/STATUS.md`. Verify the section heading occurs once, between the A3 section and the checkpoint-move section.

## 7. Verified and recorded

- [x] 7.1 Run Automated Evidence 4 (landing and residue greps) and save the output to `E/after-landing.txt`.
- [x] 7.2 Run Automated Evidence 5 (boundary diff, `openspec validate adopt-planning-frame-change-drafts --strict`, staged whitespace check against the base).
- [x] 7.3 Write `evidence.md` with Automated Evidence 1 to 5 (commands, counts, limitations, and that task 2.4's run is the traceability proof), Human Acceptance 1 and 2 marked pending, and the renderer proof recorded as C1's. Checkpoint with an `execute:` commit and hand to Change Review.

## 8. Change Review round 1 corrections

- [x] 8.1 Apply SR §12.1 to §12.4, in that order. Verify that each NEW string occurs once and each replaced OLD string returns 0 (for §12.2, `grep -c "governed path; it is not a stop" K/schema/action-schema.md` is 1 and `grep -c "stops there, asks, and continues with the answer. A step whose own" K/schema/action-schema.md` is 1).
- [x] 8.2 From K, run `check()` and `node bin/check-server.mjs`, and save the output to `E/cr1-framework-check.txt` and `E/cr1-check-server.txt`. Expected: 0 problems, as in `E/after-*`. Run the mapping checkers from W, normal and strict, and save the output to `E/cr1-<ledger>[-strict].txt`. Expected: the same counts as `E/after-*`.
- [x] 8.3 Rerun Automated Evidence 2 as the proposal states for SR §12, and save the output to `E/cr1-adoption-map.txt`. In `E/ae4.py`, end the printed snippet with `.rstrip()` (line 83, `s.strip()[:70].rstrip()`): the practice archive refuses `E/after-landing.txt` for the trailing spaces that a 70-character cut leaves. Rerun Automated Evidence 4 with the §12 NEW strings added, and save the output to `E/after-landing.txt`, replacing the delivery's run. Expected: every check `ok` and no line ending in whitespace. Rerun Automated Evidence 5.
- [x] 8.4 Add a "Change Review round 1 corrections" section to `evidence.md` with these results; Human Acceptance 1 and 2 stay pending. Checkpoint with an `execute:` commit. On that commit, run `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change adopt-planning-frame-change-drafts --target-ref main --json` without `--preserved-evidence` and require `passed`; record the result in `evidence.md` and amend the commit before handing to Change Review. If it fails, correct the cause first.

## 9. The owner's blocker correction (SR §13)

- [ ] 9.1 Apply SR §13.1 to §13.6, in that order. Verify that each NEW string occurs once and each replaced OLD string returns 0. Also check that `grep -c "records the need as an\|recorded as an open line\|becomes an open line"` returns 0 on both `K/schema/action-schema.md` and `K/framework.md`.
- [ ] 9.2 Rerun task 8.2's checks, saving the output to `E/of1-framework-check.txt`, `E/of1-check-server.txt` and `E/of1-<ledger>[-strict].txt`. Expected: 0 problems, and the same mapping counts as `E/after-*`.
- [ ] 9.3 Rerun Automated Evidence 2 with SR §12.1, §12.3, §13.3, §13.4 and §13.5 applied to the scratch copy of the frozen drafts, and save the output to `E/of1-adoption-map.txt`. Expected: 82 of 82 found once; text changed in `change.propose`, `owner.continue-or-stop`, `blocked-route` and `findings-route` only. Rerun Automated Evidence 4 with the §13 NEW strings added (no line ending in whitespace) into `E/after-landing.txt`, then Automated Evidence 5.
- [ ] 9.4 Add an "Owner blocker correction" section to `evidence.md` with these results; Human Acceptance 1 and 2 stay pending. Checkpoint with an `execute:` commit, run the raw practice archive on it as in task 8.4, record the result and amend the commit, then hand to Change Review.
