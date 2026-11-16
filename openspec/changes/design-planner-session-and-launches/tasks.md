# Tasks

The Execute orchestrator does every task below. Sittings do the drafting,
audit and fix work, and never tick these tasks.

- **Short names:** W is `roadmaps/action-framework-conversion/workspace/`,
  K is `openspec-kit2/`, and C is
  `openspec/changes/design-planner-session-and-launches/`.
- **The script** is `C/bin/collect-session-inputs.mjs`, run from the
  worktree root.
- **Each launch** follows design D2: launch, note, wait, check, close. Its
  record goes in `C/evidence.md` with the sitting's check.
- **A stop** named in design D8 is escalated to the planner, as that
  section says.
- **Execution runs in two Execute sessions.** The first ends at task 3.1,
  when it escalates the owner's read to the planner. The second starts at
  task 3.2.

## 1. Start state and collected inputs

- [x] 1.1 Confirm the start state and record it in `C/evidence.md`. A missing model is a stop (design D8).
  - `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2` appear in `paseo provider models pi`.
  - `node .openspec-kit/bin/session-handoff.mjs profile` resolves the lifecycle roles to design D1's table (`--entry osgk-change-execute`, `--entry osgk-change-complete`, `--kind plan`, `--kind change`).
  - The worktree is clean on `change/design-planner-session-and-launches`.
- [x] 1.2 Record the execution authority in `C/evidence.md`:
  - the owner's "approve" of 2026-11-16 to the protected meaning (`C/confirmed-meaning.md`);
  - Plan Review's stable result, with its reviewed commit (`C/plan-review.md`);
  - the four task files in `C/sittings/` at that commit, with their D1 pairs;
  - that no question is asked before each launch, and why (design D2).
- [x] 1.3 Record the base checks.
  - From K, `node bin/check-framework.mjs`. Expected: exit 0 with 41 `ok` lines.
  - From K, `node bin/check-server.mjs`. Expected: the last line is `0 problems`.
  - The script with `--drafts-problems`, saved as `C/evidence/drafts-problems-base.txt`. Expected: 8 actions and 5 problems.
- [x] 1.4 Run the script with no option (design D3), and commit `A6b sitting 0: session inputs`. Expected:
  - `README.md`, `rows.md`, `mentions.md` and `sources.md` in `W/conversion/sessions/`;
  - the counts of design D3 (34 rows, 31 mentions, 37 sources of which 30 changed, no changed kit file outside the list, 26 archived changes), or each difference recorded.

## 2. Drafted session design (S1)

- [x] 2.1 Launch S1 per design D2 (`C/sittings/s1-drafting.md`, `claude-bridge/claude-fable-5-2`, high). Record the command, the helper's result, the session id and the observed pair.
- [x] 2.2 Wait and check per design D2, then archive S1 and record in `C/evidence.md`. Expected:
  - commits `S1 drift`, `S1 drafts`, `S1 mapping`, `S1 rows`, `S1 owner sheet`, `S1 plain language` and, last, `S1 done`;
  - `W/drafts/sessions.md` with a `# Harness adapters` section, and `W/drafts/sessions.mapping.md`;
  - in `W/conversion/sessions/`: `drift.md`, filled `rows.md` and `mentions.md`, `for-owner.md` with the four parts of design D6, and `progress.md` with its "Rewrite coverage" table (design D5);
  - one new A6b section in `W/STATUS.md`;
  - `git diff --name-only B HEAD` lists only those files;
  - the script with `--check` exits 0, with no failure in any of its five sections;
  - from K, `node bin/check-framework.mjs` exits 0 with 41 `ok` lines, and `node bin/check-server.mjs` ends with `0 problems`;
  - the script with `--drafts-problems`, saved as `C/evidence/drafts-problems-after-s1.txt`. A difference from the base file is recorded and is not a stop, because S2 reads the file.

## 3. Owner's read applied

- [x] 3.1 Escalate the owner's read to the planner (design D6). Tasks 3.2 onward need the owner's answers, which Change Execute may not ask for.
  - Record the escalation in `C/evidence.md` under "Execute escalation: owner's read (design D6)": the unmet condition, the path of `W/conversion/sessions/for-owner.md` and its commit, and that no independent work remains.
  - Tick this task and checkpoint. The task is ticked before the handoff runs, because the handoff ends this session.
  - Run `node .openspec-kit/bin/session-handoff.mjs start --entry osgk-plan-review --note "Execute escalation: owner's read (design D6)"`.
  - A `returned` or `launched` result ends this Execute session with the helper's report. If the handoff cannot start, return its manual packet.
- [x] 3.2 In the Execute session that Plan Review starts after the read, copy the owner's answers into the sheet.
  - First confirm that `C/plan-review.md` has a section "Execute escalation: owner's read (design D6)" with the owner's answers word for word, the sorting of each one (no change, text change or meaning change) and a result, and that no meaning change is left open there. Otherwise stop (design D8).
  - Copy the owner's three messages of that section word for word, in order, into "Owner answers" of `W/conversion/sessions/for-owner.md`, each with its date and the subsection it comes from ("Owner's answers", "Owner's reply to the proposed correction", "Owner's confirmation"). Change nothing else.
  - Commit `A6b owner read: answers`, and record the commit in `C/evidence.md`.
- [x] 3.3 If the planner sorted any answer as a text change or a meaning change, launch F1 per design D2 (`C/sittings/f1-owner-answers.md`, `claude-bridge/claude-fable-5-2`, high), wait and check, then archive and record. Otherwise record "F1 not needed" with the reason. At the read of 2026-11-16 the planner sorted four text changes and three confirmed meaning changes, so F1 runs. Expected from F1:
  - commits `F1 rules`, `F1 held text` and, last, `F1 owner answers`, with paths inside S1's list;
  - the script with `--check` exits 0; from K, `check-framework.mjs` exits 0 with 41 `ok` lines and `check-server.mjs` ends with `0 problems`;
  - the script with `--drafts-problems`, saved as `C/evidence/drafts-problems-after-f1.txt`. A difference from the base file is recorded and is not a stop, because S2 reads the file;
  - F1's handoff note in `progress.md` names each of the owner's points A1 to A12 and where it was applied, and its rows are in the "Rewrite coverage" table;
  - the note names no conflict with the confirmed meaning as corrected (design D5, "Owner corrections at the early read"). A named conflict is a stop (design D8).

## 4. Independent audit (S2)

- [x] 4.1 Launch S2 per design D2 (`C/sittings/s2-audit.md`, `claude-bridge/claude-opus-5-5`, high) as a new session. Record as in 2.1.
- [x] 4.2 Wait and check per design D2, then archive S2 and record in `C/evidence.md`, with the number of material and minor items. Expected:
  - one commit `S2 audit`;
  - `W/conversion/sessions/audit.md` with the ten parts of design D7, including replays (a) to (e) on the named real cases;
  - changes only to `audit.md`, appended owner questions in `for-owner.md`, and in `progress.md` one handoff note and S2's two rows in the "Rewrite coverage" table (part 10 of `audit.md`, and the questions added to `for-owner.md`).

## 5. Audit list fixed (F2, only if the list has an item)

- [x] 5.1 If part 10 of `audit.md` lists any item, launch F2 per design D2 (`C/sittings/f2-audit-fixes.md`, `claude-bridge/claude-fable-5-2`, high), wait and check, then archive and record. Otherwise record "F2 not needed". Expected from F2:
  - one commit `F2 fixes`, with paths inside S1's list;
  - in `progress.md`, each listed item marked fixed, with its place; or not fixed because the audit is wrong, with the reason; or sent to `for-owner.md`, with the reason;
  - F2's rows in the "Rewrite coverage" table;
  - the script with `--check` exits 0;
  - from K, `check-framework.mjs` exits 0 with 41 `ok` lines, and `check-server.mjs` ends with `0 problems`;
  - the script with `--drafts-problems`, saved as `C/evidence/drafts-problems-final.txt`.

  A material item that F2 reports as not fixed, or a failed check, goes to the planner, and no further sitting runs (design D8).
- [x] 5.2 Launch F3 per design D2 (`C/sittings/f3-owner-decisions.md`, `claude-bridge/claude-fable-5-2`, high), wait and check, then archive and record. Launch it only when the section "Execute escalation: SA-4 not fixed (design D8)" of `C/plan-review.md` records the owner's yes to the fifth work session; without it, stop and escalate. In the launch approval, name the owner's answers after the audit and that yes, and the reviewed commit of the task file. Expected from F3:
  - one commit `F3 owner decisions`, with paths inside S1's list, and `audit.md` unchanged;
  - "Owner answers" in `for-owner.md` gains each owner message recorded in that section of `C/plan-review.md`, word for word, and the earlier messages there are byte-identical;
  - in `progress.md`, one result for each point of design D5, "Owner's answers after the audit" (N2 items 1 to 6, the five points of the condition, and N1): applied, with the place; or not applied, with the reason;
  - F3's rows in the "Rewrite coverage" table;
  - the script with `--check` exits 0;
  - from K, `check-framework.mjs` exits 0 with 41 `ok` lines, and `check-server.mjs` ends with `0 problems`;
  - the script with `--drafts-problems`, saved as `C/evidence/drafts-problems-after-f3.txt`. A difference from the base file is recorded.

  A point that F3 reports as not applied, or a failed check, goes to the planner, and no further sitting runs (design D8).

## 6. Delivery checked

- [x] 6.1 Complete the sitting table of the A6b section in `W/STATUS.md` with facts only: one row for each sitting that ran or was not needed, with its model, commits and result. Run design D2's whitespace normalization if the checkpoint whitespace check finds a defect it covers. Commit, and record in `C/evidence.md`.
- [x] 6.2 Record the rewrite reconciliation in `C/evidence.md` (design D5, "The plain-language pass"). For each durable writing target, name the sitting that ran the pass and its rows in the "Rewrite coverage" table of `progress.md`. The targets are `W/drafts/sessions.md`, `W/drafts/sessions.mapping.md`, `W/conversion/sessions/for-owner.md`, the A6b section of `W/STATUS.md`, and part 10 of `W/conversion/sessions/audit.md`. A target that a sitting changed after its last recorded pass is a stop (design D8). Design D2's whitespace normalization does not count as a change, and the rows task 6.1 adds to the sitting table are facts in a table that need no pass.
- [x] 6.3 Check Automated Evidence 1 to 8 of `C/proposal.md` on the final text, one by one, and record each result in `C/evidence.md` under its full label. Where no sitting changed the text after an earlier check, say which earlier result is reused.
- [x] 6.4 Run the closing checks and record each result:
  - `openspec validate design-planner-session-and-launches --strict`;
  - the checkpoint whitespace check against `git merge-base HEAD main`;
  - the practice archive, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change design-planner-session-and-launches --target-ref main --json`, which must report `passed`.

After 6.4, Change Execute closes under its own rules: the pre-integration
check, the `execute:` checkpoint, and the handoff to Change Review. The
handoff names `W/conversion/sessions/for-owner.md` as the sheet the owner
reads for Human Acceptance 1.

## 7. Corrections after Change Review round 1

- [x] 7.1 Launch F4 per design D2 (`C/sittings/f4-review-fixes.md`, `claude-bridge/claude-fable-5-2`, high), wait and check, then archive and record. Before the launch, confirm that `C/plan-review.md`, "Change Review round 1: possible plan change", "Owner's answer", records the owner's "approve." to point D; without it, stop and escalate. In the launch approval, name that answer and the reviewed commit of the task file. Expected from F4:
  - one commit `F4 review fixes`, with paths inside S1's list, and `audit.md` unchanged;
  - "Owner answers" in `for-owner.md` gains the owner's answer of that section, word for word, with the question it answers, and the earlier messages there are byte-identical;
  - in `progress.md`, one result for each point of design D5, "After Change Review round 1" (A, B, C items 1 to 4, and D items 1 to 4): applied, with the place; or not applied, with the reason;
  - F4's rows in the "Rewrite coverage" table;
  - the script with `--check` exits 0;
  - from K, `check-framework.mjs` exits 0 with 41 `ok` lines, and `check-server.mjs` ends with `0 problems`;
  - the script with `--drafts-problems`, saved as `C/evidence/drafts-problems-after-f4.txt`. A difference from the base file is recorded.

  A point that F4 reports as not applied, or a failed check, goes to the planner, and no further sitting runs (design D8).
- [x] 7.2 Bring the records up to date on F4's text, and record each in `C/evidence.md`:
  - add F4's row to the sitting table of the A6b section in `W/STATUS.md`, with facts only;
  - the rewrite reconciliation (as task 6.2) for each target F4 changed;
  - for each of Automated Evidence 1 to 8, say whether F4 changed anything it rests on, and check again those it did. Labels 5 and 6 name the text written after the audit as checked by Change Review, and not by the audit.
- [ ] 7.3 Run the closing checks of task 6.4 again on the final text, and record each result.

After 7.3, Change Execute closes under its own rules: the pre-integration
check, the `execute:` checkpoint, and the handoff to Change Review, which
runs round 2 in the planner session.
