# Tasks

The Execute orchestrator does every task below. Sittings do the register,
the sweep, the operations, the open points, the live proofs, the audit and
the application of the answers, and never tick these tasks.

- **Short names:** W is `roadmaps/action-framework-conversion/workspace/`,
  K is `openspec-kit2/`, C is `openspec/changes/adopt-remaining-drafts/`,
  and N is `W/conversion/adoption/`.
- **The script** is `C/bin/adopt.mjs`, run from the worktree root as
  `node openspec/changes/adopt-remaining-drafts/bin/adopt.mjs <command>`.
  It prints `ok` as its last line when nothing failed.
- **Each launch** follows design D2: launch, note, wait, check, close. Its
  record goes in `C/evidence.md` with the sitting's check. The model and
  thinking of each sitting are those of design D1. At most eleven launches
  are made in all.
- **A stop** named in design D8 is escalated to the planner, as that
  section says.
- **Nothing under K is written before task 6.2.** A step that would do so
  is a stop (design D8).
- **Execution runs in at least two Execute sessions.** The first ends at
  task 5.2, with the escalation to the planner. The second starts at task
  6.1.
- **A candidate** is always built outside the repository, under
  `~/.cache/osgk-work/a4b/candidate-<n>/` with the next unused `<n>`.

## 1. Start state and collected units

- [x] 1.1 Confirm the start state and record it in `C/evidence.md`. A missing model is a stop (design D8).
  - `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2` appear in `paseo provider models pi`.
  - `node .openspec-kit/bin/session-handoff.mjs profile` resolves the lifecycle roles to design D1's table (`--entry osgk-change-execute`, `--entry osgk-change-complete`, `--entry osgk-plan-review`, `--kind plan`, `--kind change`).
  - The worktree is clean on `change/adopt-remaining-drafts`.
- [x] 1.2 Record the execution authority in `C/evidence.md`:
  - the owner's "One chnage" and "Confirm" of 2026-11-17 to the protected meaning (`C/confirmed-meaning.md`);
  - Plan Review's stable result, with its reviewed commit (`C/plan-review.md`);
  - the nine task files in `C/sittings/` at that commit;
  - that no question is asked before each launch, and why (design D2).
- [x] 1.3 Record the base checks, saving each output under `C/evidence/`.
  - From K, `node bin/check-framework.mjs`. Expected: exit 0 with 41 `ok` lines.
  - From K, `node bin/check-server.mjs`. Expected: the last line is `0 problems`.
  - From W, `node bin/check-mapping.mjs <ledger>` and `--strict`, for planning, frame, change, review, execute and complete. Expected problems, plain and strict alike: 7, 17, 2, 1, 3 and 1, every one a "not in ledger" line.
- [x] 1.4 Run the script's `units`, and commit `A4b sitting 0: units`. Expected:
  - `README.md`, `units.md` and `hunks.md` in N, and no other path changed;
  - the output line `units: 75 DI, 224 HI, 433 MN, 371 HK`. Another count is a stop (design D8).

## 2. The register and the sweep inventory (S0, S1)

- [x] 2.1 Launch S0 (`C/sittings/s0-baseline.md`), wait and check per design D2, then archive and record. Expected:
  - commits `S0 register` (one or more) and, last, `S0 done`;
  - `N/register.md` and a handoff note in `N/progress.md`, and no other path changed;
  - the script's `check register` prints `ok`. Record the number of entries, and how many are `exact`, `needs placing` and `Adoption: none`.
- [x] 2.2 Launch S1 (`C/sittings/s1-sweep-inventory.md`), wait and check per design D2, then archive and record. Expected:
  - one commit for each ledger and each segment (`S1 planning`, `S1 frame`, `S1 change`, `S1 review`, `S1 execute`, `S1 complete`, `S1 segments`) and, last, `S1 done`;
  - `N/sweep.md`, new rows in the six ledgers, a new section in `W/conversion/drift/register.md`, and a handoff note; no other path changed;
  - the script's `check sweep` prints `ok`;
  - from W, each mapping checker, plain, reports no "not in ledger" line. Save the outputs as `C/evidence/s1-<ledger>.txt`, and record the number of sweep entries, of new rows and of `review:` rows for each ledger.

## 3. The operations and the open points (P1, S2, S3)

- [x] 3.1 Launch P1 (`C/sittings/p1-exact-operations.md`), wait and check per design D2, then archive and record. Expected:
  - commits `P1 splices`, `P1 templates`, `P1 held items` and, last, `P1 done`;
  - `N/ops/10-exact.md`, the list "Draft items not spliced" in `N/decisions.md`, and a handoff note with "Left for S2"; no other path changed;
  - the script's `build --out <candidate>` prints `ok`. Record the number of operations of each kind, and the number of entries left for S2.
- [x] 3.2 Launch S2 (`C/sittings/s2-placing.md`), wait and check per design D2, then archive and record. Expected:
  - commits `S2 <ledger>` (one for each ledger), `S2 segments`, `S2 owner sheet`, `S2 placing` and, last, `S2 done`;
  - `N/ops/20-placing.md`, `N/decisions.md`, `N/for-owner.md`; `N/ops/10-exact.md` where its handoff note lists a P1 operation as changed; the six ledgers, their `catalogue-additions.md`, `W/conversion/routing/held-rows.md` and `W/conversion/drift/register.md` where it resolved rows; and a handoff note with its "Rewrite coverage" rows and its "Return to planning" list; no other path changed, and no file under `W/drafts/` changed;
  - the script's `check sweep` and `check ops` print `ok`;
  - the handoff note's "Return to planning" list is empty. If it is not, stop (design D8).
  - **Resumed after the escalation of 2026-11-17.** `C/plan-review.md`, "Execute escalation: S2's Return to planning list (design D8)", dispositions each listed entry, so the list no longer stops the run. Before task 3.3: in `N/ops/20-placing.md`, replace the trailing space at the end of the `old` block of OP-P60 and of OP-P62 with `⟨sp⟩` (design D2, "Whitespace"); build before and after into two folders and confirm that `diff -r` prints nothing; confirm that `git diff --check 03d40b79 HEAD -- roadmaps` prints nothing after the commit; commit `adopt-remaining-drafts: whitespace normalization`. Archive S2's session, record the sitting, and tick this task.
- [x] 3.3 Launch S3 (`C/sittings/s3-open-points.md`), wait and check per design D2, then archive and record. S3 ran on 2026-11-17; `C/plan-review.md`, "Execute escalation: S3's wording operations on the kit text (design D4)", accepts its 22 operations on `K/framework.md`, so record the sitting, tick this task and go on to task 4.1. Expected:
  - commits `S3 always-on`, `S3 shared checkout`, `S3 owner sheet` and, last, `S3 done`;
  - `N/ops/30-open-points.md`, `N/always-on-extra.txt`, `N/decisions.md` and `N/for-owner.md` with parts 1 to 4 of design D7; and a handoff note with its "Rewrite coverage" rows; no other path changed;
  - the script's `check ops` prints `ok`.

## 4. The candidate checked and proved live (L1)

- [x] 4.1 Apply the draft operations and check the corrected drafts.
  - Run the script's `apply drafts`. Expected: `ok`, and changes only under `W/drafts/`.
  - From W, run each mapping checker, plain and `--strict`, and save the outputs as `C/evidence/drafts-<ledger>[-strict].txt`. Expected: 0 problems in all twelve runs. Record each warning count beside its base count from task 1.3, with the reason for each difference from the sittings' handoff notes. A problem is a stop (design D8).
  - Commit `A4b drafts corrected (before the stop)`.
- [x] 4.2 Build the candidate and check it.
  - Run the script's `build --out <candidate>`. Expected: `ok`. Save the output as `C/evidence/build-1.txt`.
  - From K, run `node bin/check-framework.mjs --framework <candidate>/openspec-kit2/framework.md` and save it as `C/evidence/candidate-1-check.txt`. Expected: every line `ok` except "parser forms: preamble topics" (design D6, step 3). Any other failing line is a stop (design D8).
  - Run the script's `verify --candidate <candidate>` and save it as `C/evidence/candidate-1-text.txt`. Expected: `ok`. A failure is a stop (design D8).
  - Run the script's `always-on --framework <candidate>/openspec-kit2/framework.md`, save the text outside the repository beside the candidate, and record its sha256 and the candidate's path in `C/evidence.md`.
- [x] 4.3 Launch L1 (`C/sittings/l1-live-proofs.md`), wait and check per design D2, then archive and record. Expected:
  - one commit `L1 live proofs`;
  - `C/live-check/results.md`, the apparatus under `C/live-check/apparatus/`, one section added to `N/for-owner.md` ("Live proofs"), and a handoff note; no other path changed;
  - the results name the sha256 of task 4.2, and give a verdict for each of the four probes, with three runs each or the reason a run is invalid;
  - copy each run's record from `C/live-check/results.md` into `C/evidence.md` under "Automated Evidence 5", unchanged. A failed probe is recorded as failed and does not stop the run. A batch that exhausted its budget is a stop (design D8).

## 5. The audit and the owner's stop

- [x] 5.1 Launch S4 (`C/sittings/s4-audit.md`) as a new session, wait and check per design D2, then archive and record, with the number of material and minor items. Expected:
  - one commit `S4 audit`;
  - `N/audit.md` with the nine parts of design D7 and its list of `AU<n>` items;
  - changes only to `N/audit.md` and one note in `N/progress.md`.
- [x] 5.2 Escalate to the planner for the owner's stop (design D7). Tasks 6.1 onward need the owner's answers, and Change Execute may not supply them.
  - Confirm that `git log --format=%H 03d40b79..HEAD -- openspec-kit2` prints nothing, and record it.
  - Record the escalation in `C/evidence.md` under "Execute escalation: the owner's stop before adoption (design D7)": the unmet condition, the paths and commits of `N/for-owner.md`, `N/audit.md` and `C/live-check/results.md`, and that no independent work remains.
  - Tick this task and checkpoint. The task is ticked before the handoff runs, because the handoff ends this session.
  - Run `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-plan-review --note "Execute escalation: the owner's stop before adoption (design D7)"`.
  - A `returned` or `launched` result ends this Execute session with the helper's report. If the handoff cannot start, return its manual packet.

## 6. The owner's answers applied, and the text adopted

- [x] 6.1 In the Execute session that Plan Review starts after the stop, copy the decisions into N.
  - First confirm that `C/plan-review.md` has a section "Execute escalation: the owner's stop before adoption (design D7)"; that its subsection "Audit dispositions" holds an `AU<n>` for every item of `N/audit.md`; that its subsection "Owner's answers" holds an `OA<n>` for every question of `N/for-owner.md`, word for word, with the sorting of each; that, if `C/live-check/results.md` records the label as lost, its subsection "State line" holds the exact text and the owner's answer; that it records a result; and that no meaning change is left open. Otherwise stop (design D8).
  - Copy these subsections word for word into `N/decisions.md` under a new heading "The owner's stop", with the date and the commit of `C/plan-review.md` they come from. Change nothing else.
  - Commit `A4b decisions`, and record the commit in `C/evidence.md`. Confirm again that no commit between the base and this one touches `openspec-kit2` (Automated Evidence 7).
- [x] 6.2 Launch F1 (`C/sittings/f1-apply-answers.md`), wait and check per design D2, then archive and record. Expected:
  - commits `F1 answers`, `F1 audit items`, `F1 owner sheet` and, last, `F1 done`;
  - `N/ops/40-answers.md`, part 5 of `N/for-owner.md`, and a handoff note that lists each decision and the operations that apply it, with its "Rewrite coverage" rows; no other path changed;
  - the script's `check ops` prints `ok`, and the handoff note lists nothing under "Undecided". Otherwise go to task 7.1.
- [x] 6.3 Check the final candidate (design D6, step 1).
  - Run the script's `apply drafts` (it builds from the base text, so it may run again over corrected drafts), then the twelve mapping-checker runs from W, saved as `C/evidence/final-<ledger>[-strict].txt`. Expected: 0 problems. This run is the traceability proof (Automated Evidence 2). Commit `A4b drafts corrected` if a draft changed.
  - Run the script's `build --out <candidate>` into a new folder, then from K `node bin/check-framework.mjs --framework <candidate>/openspec-kit2/framework.md`, saved as `C/evidence/candidate-2-check.txt`. Expected: every line `ok` except "parser forms: preamble topics". Run the script's `verify --candidate <candidate>`, saved as `C/evidence/candidate-2-text.txt`. Expected: `ok`.
  - Run the script's `always-on` on the candidate, and record its sha256 and the candidate's path. If it equals the sha256 of task 4.2, record "L2 not needed". If it differs, launch L2 (`C/sittings/l1-live-proofs.md`, unchanged), wait and check per design D2 as in task 4.3, with the commit `L2 live proofs` and a new dated section in `C/live-check/results.md`. If LC1 fails in L2, record it as a limitation and go on (`C/plan-review.md`, OA12). Any other probe that fails in L2 is a stop (design D8).
  - **Resumed after the escalation of L2 (LC4 failed, 0 of 3).** `C/plan-review.md`, "Execute escalation: L2 fails LC4 (design D8)", classes L2's never-two and unlabelled runs as invalid for a setup defect and orders one more live run. Launch L3 (`C/sittings/l1-live-proofs.md`, telling the session that it is L3, with the path and sha256 of candidate 2), wait and check per design D2 as in task 4.3, with the commit `L3 live proofs` and a new dated section "L3" in `C/live-check/results.md`; copy each L3 run's record into `C/evidence.md` under "Automated Evidence 5", after L2's. L3's verdicts are the verdicts for the adopted text. If LC1 fails in L3, record it as a limitation and go on (OA12). If LC2, LC3 or LC4 fails in L3, or L3 ran no probe, stop (design D8). If all of LC2, LC3 and LC4 pass, tick this task and go on to task 6.4.
  - **Resumed after the escalation of L3 (LC2 and LC4 failed).** The owner decided on 2026-11-18 (`C/plan-review.md`, "Owner-requested review of the live results", "Owner's decision"): no further live run; candidate 2 is adopted as tested. Launch nothing. In `C/evidence.md` under "Automated Evidence 5", after the run records, add the table "Results by claim, every valid run" of that section, word for word, the limits it names, the sentence that L3 was a third run started without the owner, and the owner's decision. Record LC2 and LC4 as limitations, never as passed. Tick this task and go on to task 6.4.
- [x] 6.4 Adopt the text (design D6, steps 2 to 4), and commit `A4b adoption`.
  - Run the script's `apply kit`. Expected: `ok`, and changes only to `K/framework.md`, `K/schema/`, `K/templates/`, `K/docs/` and `K/README.md`.
  - Edit `K/bin/check-framework.mjs`, `K/bin/framework-server.mjs` and `K/bin/check-server.mjs` exactly as design D6, step 3, states. Expected: `git diff --stat -- openspec-kit2/bin` lists those three files only.
  - Edit `K/README.md` as design D6, step 4, states.
  - From K, `node bin/check-framework.mjs`. Expected: exit 0 with 41 `ok` lines. `node bin/check-server.mjs`. Expected: the last line is `0 problems`, with the lines `/drafts: <status> (retired)` and `/api/drafts: <status> (retired)`. Save both outputs under `C/evidence/`. A failure goes to task 7.1.

## 7. Leftovers fixed (F2, only as design D8 allows)

- [x] 7.1 If tasks 6.2 to 6.4 passed and nothing is undecided, record "F2 not needed". Otherwise:
  - record the failures and the undecided items in `C/evidence.md`, and escalate to the planner under Change Execute's own rule (design D8);
  - in the Execute session that Plan Review starts, confirm that the new escalation section of `C/plan-review.md` holds a decision for each undecided item, append those decisions word for word to `N/decisions.md` under "The owner's stop, second part", and commit `A4b decisions, second part`;
  - if a launch is left in the budget of eleven, launch F2 (`C/sittings/f2-fix.md`), wait and check per design D2, then archive and record. Expected: one commit `F2 fixes`, with `N/ops/50-fixes.md` and a handoff note; the script's `check ops` prints `ok`; nothing under "Undecided";
  - repeat tasks 6.3 and 6.4 on the new operations. If K was already written, `apply kit` writes the new result over it;
  - a failure after F2, or no launch left, goes to the planner, and no further sitting runs (design D8).

## 8. The drafts retired and the records brought up to date

- [x] 8.1 Retire the drafts (design D6, step 5), and commit `A4b retirement`.
  - `git mv` every file under `W/drafts/` to the same relative path under `W/history/adopted-drafts/`. Expected: `W/drafts/` no longer exists, and `git status` shows renames only.
  - Edit `W/history/adopted-drafts/README.md` and `W/README.md` as design D6, step 5, states.
  - From W, run the twelve mapping-checker runs again, saved as `C/evidence/after-<ledger>[-strict].txt`. Expected: 0 problems, and each difference from the `final-*` outputs named and explained by the checks that do not run once the drafts have moved. From K, `node bin/check-server.mjs` ends with `0 problems`.
  - **Resumed after the escalation of 2026-11-18 (planning: 2 problems).** `C/plan-review.md`, "Execute escalation: the planning mapping check after adoption (task 8.1)". The adoption added two routes to `idea.intent`, an action A4a had adopted, and the planning ledger has no row for them. Append these two rows, exactly, as the last two lines of the table in `W/conversion/planning/ledger.md` (after R1257):

    ```
    | R1258 | decision:H-R1 | `idea.intent` ends at "left for now": once the owner approves the intent and chooses to leave it for now, the written intent and any supplied report are committed and the action ends; no parked state is written (owner, 2026-11-15; routing design, held item H-R1). | `action:idea.intent/route:left-for-now` | T=03d40b79; added at the A4b adoption: the route comes from routing H-R1 (register AD77; OP-P112), adopted into an action that A4a had adopted |
    | R1259 | decision:H-R1 | At `idea.intent`'s approval stop the owner may withdraw the idea; the route ends the action and, when the idea has committed records, writes the idea ledger's withdrawn disposition with the trace (routing design, departure D2 and held item H-R1). | `action:idea.intent/route:withdraw` | T=03d40b79; added at the A4b adoption: the route comes from routing H-R1 (register AD77; OP-P113), adopted into an action that A4a had adopted |
    ```

    Then, from W, run `node bin/check-mapping.mjs planning` and `node bin/check-mapping.mjs planning --strict`, saved over `C/evidence/after-planning.txt` and `C/evidence/after-planning-strict.txt`. Expected: 0 problems in both; the two rows add warnings ("no distillation group lists it"), which are recorded with their reason. Commit `A4b retirement` (the two rows with it, or as `A4b planning rows` if the retirement is already committed), tick this task, and go on to task 8.2. In the STATUS section of task 8.2, name the two rows with the sweep's result for the planning ledger.
- [x] 8.2 Bring the records up to date (design D6, step 6), and commit `A4b records`.
  - Add the section "Remaining drafts adopted (2026-11, roadmap item A4b)" to `W/STATUS.md`, with the content design D6 lists, and the one sentence at the top of the file. Verify the heading occurs once, after the A1d section.
  - Add the comment line to the header block of each of the six `sources.txt`. Verify that each mapping checker's problem count is unchanged.
  - Edit `W/HANDOFF.md` as design D6 lists. Verify that every line `grep -n "A4b" W/HANDOFF.md` printed before the edit is handled, that item 44 follows item 43, and that §c says 44 items.
  - Run design D2's whitespace normalization if the checkpoint whitespace check finds a defect it covers.
  - Record the rewrite reconciliation in `C/evidence.md`: for each durable writing target (the new texts of the operations, `N/for-owner.md`, the STATUS section, the README texts and the HANDOFF edits), who ran the plain-language pass and where its "Rewrite coverage" rows are.

## 9. Delivery checked

- [x] 9.1 Run the script's `verify`, and save the output as `C/evidence/verify.txt`. Expected: `ok` (Automated Evidence 8). Run the two residue checks of design D6, step 7. Expected: each prints nothing.
- [x] 9.2 Run the script's `always-on` on `K/framework.md`. Expected: its sha256 equals that of the last live run's `rules.md` (Automated Evidence 5).
- [x] 9.3 Check Automated Evidence 1 to 11 of `C/proposal.md` on the final text, one by one, and record each result in `C/evidence.md` under its full label. Where nothing changed after an earlier check, say which earlier result is reused. Mark Human Acceptance 1 as pending.
- [x] 9.4 Run the closing checks and record each result:
  - `git diff --name-only 03d40b79 HEAD`, with every path inside the approved paths of the design's effect envelope;
  - `openspec validate adopt-remaining-drafts --strict`;
  - the checkpoint whitespace check against `git merge-base HEAD main`;
  - the practice archive, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change adopt-remaining-drafts --target-ref main --json`, which must report `passed`.

After 9.4, Change Execute closes under its own rules: the pre-integration
check, the `execute:` checkpoint, and the handoff to Change Review. The
handoff names `K/framework.md` and `N/for-owner.md` as what the owner
reads for Human Acceptance 1.

## 10. Corrections after Change Review round 1

`C/findings.md`, round 1, and `C/plan-review.md`, "Change Review round 1".

- [x] 10.1 Correct the two adapter documents (Review Finding 3; design D8, "Later corrections").
  - Copy `C/corrections/60-corrections.md` to `N/ops/60-corrections.md`, byte for byte (`cmp` prints nothing).
  - Run the script's `check ops`. Expected: `ok`, 442 operations. Run `apply kit`. Expected: `ok`, and `git status` shows changes only to `K/docs/cutover-adapter.md` and `K/docs/harness-adapters.md`.
  - Run the script's `verify`, saved as `C/evidence/verify-2.txt`. Expected: `ok`. Run `always-on` on `K/framework.md`. Expected: sha256 `9d4aada13704be2aedd8a7069ea7d51b9e76cb4951fdfe16f888826008383cf8`, unchanged, so no live run is needed. From K, `node bin/check-framework.mjs` (41 `ok`) and `node bin/check-server.mjs` (0 problems).
  - In `W/history/adopted-drafts/README.md`, section "Adopted by A4b", add one sentence: the two adapter documents under `K/docs/` were reworded after adoption by OP-C1 to OP-C8 (`conversion/adoption/ops/60-corrections.md`), and the retired drafts keep the sections as drafted.
  - Commit `A4b corrections`.
- [x] 10.2 Record LC1 as a limitation (Review Finding 1; `C/plan-review.md`, OA12).
  - `C/evidence.md`: in the paragraph that starts "**Result.** LC1 and LC3 pass on candidate 2", and in the sentence of section 9.3 that says "LC1 and LC3 pass", replace the verdict with: "LC3 passes on candidate 2; its unlabelled probe rests on L3 alone. LC1 is a recorded limitation: L2, its valid run on candidate 2, gave 2 of 3, which the owner's answer OA12 records as a limitation. L3's 3 of 3 for LC1 came from a rerun that design D5 forbids, and is context, not the verdict." Leave each batch's own summary line as it is.
  - `W/STATUS.md`, the A4b section: in the live-results table, LC1's verdict becomes "recorded limitation (L2: 2 of 3; L3's 3 of 3 was a rerun the design forbids)". The sentence that says the runtime must prove LC2 and LC4 before cutover names LC1, LC2 and LC4.
  - `W/HANDOFF.md` item 44 (e): add, as the first proof it lists: "prove the say-back before a DIRECT change in the adopted rule set (LC1: 2 of 3 on the adopted text in its valid run)".
  - Commit `A4b records corrected`.
- [x] 10.3 Close the correction.
  - Run the checkpoint whitespace check against `git merge-base HEAD main`, and `openspec validate adopt-remaining-drafts --strict`. Expected: no finding; valid.
  - Record tasks 10.1 and 10.2 in `C/evidence.md` under "Corrections after Change Review round 1", with each check's result and which earlier results are reused (the mapping checkers and the live proofs are not affected: no ledger, action or always-on text changed).
  - Checkpoint, and hand off to Change Review.

## 11. Record correction after the owner's acceptance read

`C/findings.md`, round 2, "Owner's acceptance"; owner, 2026-11-18, "Approve and complete". Records only: nothing under `K` changes.

- [ ] 11.1 Record the uncatalogued facts and helpers, and the flowchart gap.
  - `W/HANDOFF.md` item 44 (a): after the sentence that ends "can no longer be reached.", add: "The flowchart draws routes only, so the three workers (`research.execute`, `execute.worker`, `review.worker`) show no arrow: it does not draw a step's `Invokes` or the reviewer dispatch."
  - `W/HANDOFF.md` item 44: after (h)'s last sentence, add: "(i) Facts and helpers with no catalogue entry. The mechanics inventory (`conversion/mechanics/facts-needed.md`, `helpers.md`, `homes.md`, decisions J26 to J28 and J32) found 48 facts the steps need; `framework.md` defines 9, and the other 39 (FN10 to FN48) have a name and a decided source but no id or definition. The 18 helpers of `openspec-kit2/docs/rule-mechanics.md`, \"Future helper candidates\", are not catalogue entries either. Owner, 2026-11-18: the runtime gives them catalogue definitions from the inventory's decisions as its first step. Takes it: the runtime, C1."
  - `N/for-owner.md`: to the line that starts "- Facts that the mechanics inventory found in the text and that have no catalogue id yet", append: " These are the ones this change's sweep met. The inventory's full count is 39 (FN10 to FN48 of `conversion/mechanics/facts-needed.md`); `W/HANDOFF.md` item 44 (i) carries them to the runtime."
  - Run the checkpoint whitespace check against `git merge-base HEAD main`, `openspec validate adopt-remaining-drafts --strict` and the script's `verify`. Expected: no finding; valid; `ok`.
  - Record the task in `C/evidence.md` under "Record correction after the owner's acceptance read". Commit `A4b records: uncatalogued facts and helpers`, checkpoint, and hand off to Change Review.
