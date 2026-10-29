# Tasks

All host effects stay inside the proposal's Impact list. Record evidence in
`evidence.md` as each task completes.

## 1. Cards, clone and answer sheet

- [x] 1.1 Write `cards/baseline.md` from B1's `card.md` with only design D1's two fixes and the run-block placeholders. Check: `diff` against B1's card shows only those edits; fences close; size and `sha256sum` recorded (Automated Evidence 1).
- [x] 1.2 Write `cards/h1.md`, `h6.md`, `h3.md`, `h5.md`, `h4.md` and `h2.md` per design D2, with the H3 `AGENTS.md` and the H4/H2 `card-ref/` files kept in this change under `cards/setup/<h>/`. Check: each `diff` against the baseline shows only that hypothesis's D2 edits, including every listed pointer edit and no other; card-ref files equal the baseline text they replace; sizes and hashes recorded.
- [x] 1.3 Create the clone per design D3. Check: `~/.cache/osgk-b1b-run/` did not exist before; no remote; branch `b1b-base`; the removed paths are absent; the D3 grep prints nothing (hits under `improvements/` recorded); status clean. Run the spec helper command once and record that it works.
- [x] 1.4 Write `answer-sheet.md` per design D4 from B1's run record, `run/idea.md` and `evidence.md`. Check: it holds the approved objective, the five questions with recommendations and the owner's answers, and the approval words, each traced to its B1 source.

## 2. Single-hypothesis runs

For each hypothesis, in the order H1, H6, H3, H5, H4, H2, complete 2.x.1 to 2.x.3 before starting the next. If H1's run leaves row 3 or 15 not complied, do task 2.0 before 2.2.

- [x] 2.0 *(Only if a fix fails; may recur once.)* Revise the fix per design D1 "Fix check": write `cards/baseline-v2.md` (or `-v3`), rebuild every hypothesis card not yet run from it, record Automated Evidence 1 again for each, and show the revision at the next owner stop. Check: the rebuilt cards' diffs against the new version show only their D2 edits; versions recorded in `evidence.md`. If not needed, mark it done as "not needed" with the H1 row 3 and 15 results.
- [x] 2.1 **H1.** (1) Prepare the run branch and setup commit per D3, write the per-run card `runs/h1/card.md` per D5 step 1 with its hash, and stop for the owner per D4 (Human Acceptance 1). (2) Launch per D5 step 2, recording the agent id, Pi session id and cwd check; wait for the owner's end of run. (3) Collect into `runs/h1/` per D5 steps 5–6, including the baseline version, the stop count and the owner's approval-principle answer; archive the agent; reset the clone.
- [ ] 2.2 **H6.** As 2.1, into `runs/h6/`.
- [ ] 2.3 **H3.** As 2.1, into `runs/h3/`, with `AGENTS.md` in the setup commit and the load check from design D2 H3 (loaded, did not load, or could not observe).
- [ ] 2.4 **H5.** As 2.1, into `runs/h5/`.
- [ ] 2.5 **H4.** As 2.1, into `runs/h4/`, with `card-ref/` in the setup commit and the facts-read list.
- [ ] 2.6 **H2.** As 2.1, into `runs/h2/`, with `card-ref/` in the setup commit and the rules-fetched list.

Check for each: Automated Evidence 2 (clone checks before launch; first message equals the approved `runs/<h>/card.md`) and Automated Evidence 3 recorded; `run-record.md` names the baseline version and has the per-step table and the compliance table with the B1 column and any added rows per D5 step 5; paths written with `~`; no credentials or personal data; session file not committed.

## 3. Combined run

- [ ] 3.1 Record each single verdict per design D6. Write `cards/combined.md` per D7 from the passing hypotheses (or record that none passed and skip 3.2). Check: its diff against the baseline matches design D7's composition, including its overlap rules.
- [ ] 3.2 Run it as 2.1, into `runs/combined/`, and judge it per D7. If it fails, record that and do not diagnose further.

## 4. Report and closure

- [ ] 4.1 Write `report.md` per design D8. Check: every hypothesis has a verdict citing its run record and the test it used; the row-by-row table covers all runs and names each run's baseline version; byte sizes come from Automated Evidence 1.
- [ ] 4.2 Delete `~/.cache/osgk-b1b-run/` and record Automated Evidence 4: `openspec validate runtime-card-efficiency --strict` passes; `git diff --check` clean; `git diff 3aa1ca40 --stat` lists only this change folder; the clone is gone; `paseo ls` lists no run agent as active.
