# Tasks

The Execute orchestrator does every task below. Sittings do the reading,
the join, the audit and the application, and never tick these tasks.

- **Short names:** W is `roadmaps/action-framework-conversion/workspace/`,
  K is `openspec-kit2/`, C is
  `openspec/changes/account-for-mechanics-and-code/`, and M is
  `W/conversion/mechanics/`.
- **The script** is `C/bin/mechanics-inventory.mjs`, run from the worktree
  root.
- **Each launch** follows design D2: launch, note, wait, check, close. Its
  record goes in `C/evidence.md` with the sitting's check. Every launch is
  `claude-bridge/claude-opus-5-5` at high. At most seven launches are made
  in all (design D1).
- **A stop** named in design D8 is escalated to the planner, as that
  section says.
- **Execution runs in at least two Execute sessions.** The first ends at
  task 5.1, with the escalation to the planner. The second starts at task
  5.2.

## 1. Start state and collected units

- [x] 1.1 Confirm the start state and record it in `C/evidence.md`. A missing model is a stop (design D8).
  - `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2` appear in `paseo provider models pi`.
  - `node .openspec-kit/bin/session-handoff.mjs profile` resolves the lifecycle roles to design D1's table (`--entry osgk-change-execute`, `--entry osgk-change-complete`, `--entry osgk-plan-review`, `--kind plan`, `--kind change`).
  - The worktree is clean on `change/account-for-mechanics-and-code`.
- [x] 1.2 Record the execution authority in `C/evidence.md`:
  - the owner's "Please go ahead and approve" of 2026-11-17 to the protected meaning (`C/confirmed-meaning.md`);
  - Plan Review's stable result, with its reviewed commit (`C/plan-review.md`);
  - the seven task files in `C/sittings/` at that commit;
  - that no question is asked before each launch, and why (design D2).
- [x] 1.3 Record the base checks.
  - From K, `node bin/check-framework.mjs`. Expected: exit 0 with 41 `ok` lines.
  - From K, `node bin/check-server.mjs`. Expected: the last line is `0 problems`.
- [x] 1.4 Run the script with no option (design D3), and commit `A1d sitting 0: units`. Expected:
  - `README.md`, `units.md` and `units-tests.md` in M;
  - the counts of design D3, or each difference recorded.

## 2. The three sides catalogued (S1, S2, S3)

- [x] 2.1 Launch S1 (`C/sittings/s1-design-side.md`), wait and check per design D2, then archive and record. Expected:
  - commits `S1 steps`, `S1 facts` and, last, `S1 done`;
  - `M/steps.md`, `M/facts-needed.md` and a handoff note in `M/progress.md`, and no other path changed;
  - the script with `--check facts` reports no failure in `steps` or `facts`.
- [x] 2.2 Launch S2 (`C/sittings/s2-code-side.md`), wait and check per design D2, then archive and record. Expected:
  - commits `S2 extension`, `S2 lib`, `S2 bin`, `S2 parts` and, last, `S2 done`;
  - `M/code-behaviours.md`, `M/code-exports.md`, `M/code-observers.md`, `M/code-parts.md` and a handoff note, and no other path changed;
  - the script with `--check facts` reports no failure in `code`.
- [x] 2.3 Launch S3 (`C/sittings/s3-tests.md`), wait and check per design D2, then archive and record. Expected:
  - one commit `S3 tests`;
  - `M/tests.md` and a handoff note, and no other path changed;
  - the script with `--check facts` exits 0. Save its output as `C/evidence/check-facts.txt`, and record the number of rows of each kind.

## 3. Candidates and the brief (S4)

- [x] 3.1 Launch S4 (`C/sittings/s4-join.md`), wait and check per design D2, then archive and record. Expected:
  - commits `S4 candidates`, `S4 helpers`, `S4 held candidates`, `S4 brief` and, last, `S4 done`;
  - `M/candidates.md`, `M/brief.md`, `M/opinions.md`, `M/helpers.md`, `M/for-owner.md` with the five parts of design D5, `W/drafts/mechanics.mapping.md`, and a handoff note with its "Rewrite coverage" rows, and no other path changed;
  - the script with `--check join` exits 0. Save its output as `C/evidence/check-join.txt`, and record the number of `single` and `open` rows and of questions;
  - the handoff note does not say that the join could not be done in one sitting. If it does, stop (design D8, "Too large to join").

## 4. Independent audit and replay (S5)

- [x] 4.1 Launch S5 (`C/sittings/s5-audit.md`) as a new session, wait and check per design D2, then archive and record, with the number of material and minor items. Expected:
  - one commit `S5 audit`;
  - `M/audit.md` with the ten parts of design D7, and `M/replay.md` with the replay of the named run;
  - changes only to `audit.md`, `replay.md` and one note in `progress.md`.

## 5. The planner's judgments and the owner's read applied

- [x] 5.1 Escalate to the planner for its judgments and the owner's read (design D6). Tasks 5.2 onward need them, and Change Execute may supply neither.
  - Record the escalation in `C/evidence.md` under "Execute escalation: planner judgments and owner's read (design D6)": the unmet condition, the paths and commits of `M/brief.md`, `M/audit.md` and `M/for-owner.md`, and that no independent work remains.
  - Tick this task and checkpoint. The task is ticked before the handoff runs, because the handoff ends this session.
  - Run `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-plan-review --note "Execute escalation: planner judgments and owner's read (design D6)"`.
  - A `returned` or `launched` result ends this Execute session with the helper's report. If the handoff cannot start, return its manual packet.
- [x] 5.2 In the Execute session that Plan Review starts after the escalation, copy the decisions into M.
  - First confirm that `C/plan-review.md` has a section "Execute escalation: planner judgments and owner's read (design D6)"; that its subsection "Planner judgments" holds a `J<n>` for every question of `M/brief.md`, one for the `single` rows and an `AU<n>` for every item of `M/audit.md`; that its subsection "Owner's answers" holds the owner's answers word for word with the sorting of each; that it records a result; and that no meaning change is left open. Otherwise stop (design D8).
  - Copy the two subsections word for word into a new `M/decisions.md`, with the date and the commit of `C/plan-review.md` they come from. Change nothing else.
  - Commit `A1d decisions`, and record the commit in `C/evidence.md`.
- [x] 5.3 Launch F1 (`C/sittings/f1-apply.md`), wait and check per design D2, then archive and record. Expected:
  - commits `F1 homes`, `F1 held items`, `F1 owner sheet` and, last, `F1 done`;
  - `M/homes.md`; `W/drafts/mechanics.mapping.md` with no candidate left; `M/helpers.md` and `M/for-owner.md` completed; one new A1d section in `W/STATUS.md`; and a handoff note that lists each decision and where it was applied, with its "Rewrite coverage" rows;
  - changes only within M, `W/drafts/mechanics.mapping.md` and `W/STATUS.md`, with `units.md`, `units-tests.md`, `brief.md`, `opinions.md`, `audit.md`, `replay.md` and `decisions.md` unchanged;
  - the script with `--check final` exits 0, and the handoff note lists nothing under "Undecided". Save the output as `C/evidence/check-final.txt`;
  - from K, `check-framework.mjs` exits 0 with 41 `ok` lines, and `check-server.mjs` ends with `0 problems`.

## 6. Leftovers fixed (F2, only as design D8 allows)

- [x] 6.1 If F1's text passes `--check final` and nothing is undecided, record "F2 not needed". Otherwise:
  - record the failures and the undecided rows in `C/evidence.md`, and escalate to the planner under Change Execute's own rule (design D8);
  - in the Execute session that Plan Review starts, confirm that the new escalation section of `C/plan-review.md` holds a judgment for each undecided row, append those judgments word for word to `M/decisions.md` under a heading that names them as the second part, and commit `A1d decisions, second part`;
  - if a launch is left in the budget of seven, launch F2 (`C/sittings/f2-fix.md`), wait and check per design D2, then archive and record. Expected: one commit `F2 fixes`, with paths inside F1's list; `--check final` exits 0, saved over `C/evidence/check-final.txt`; nothing under "Undecided"; and both front-end checks as in 5.3;
  - a failure after F2, or no launch left, goes to the planner, and no further sitting runs (design D8).

## 7. Delivery checked

- [x] 7.1 Complete the sitting table of the A1d section in `W/STATUS.md` with facts only: one row for each sitting that ran or was not needed, with its model, commits and result. Run design D2's whitespace normalization if the checkpoint whitespace check finds a defect it covers. Commit, and record in `C/evidence.md`.
- [x] 7.2 Record the rewrite reconciliation in `C/evidence.md`: for each durable writing target (the held texts of `W/drafts/mechanics.mapping.md`, `M/brief.md`, `M/for-owner.md` and the A1d section of `W/STATUS.md`), the sitting that ran the plain-language pass and its "Rewrite coverage" rows in `M/progress.md`. The rows the orchestrator added to the sitting table are facts in a table, with no prose.
- [ ] 7.3 Check Automated Evidence 1 to 8 of `C/proposal.md` on the final text, one by one, and record each result in `C/evidence.md` under its full label. Where no sitting changed the text after an earlier check, say which earlier result is reused.
- [ ] 7.4 Run the closing checks and record each result:
  - `openspec validate account-for-mechanics-and-code --strict`;
  - the checkpoint whitespace check against `git merge-base HEAD main`;
  - the practice archive, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change account-for-mechanics-and-code --target-ref main --json`, which must report `passed`.

After 7.4, Change Execute closes under its own rules: the pre-integration
check, the `execute:` checkpoint, and the handoff to Change Review. The
handoff names `M/for-owner.md` as the sheet the owner reads for Human
Acceptance 1.
