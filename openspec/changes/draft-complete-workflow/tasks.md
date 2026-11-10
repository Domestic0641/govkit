# Tasks

The Execute orchestrator does every task below. The sittings do the mapping
work and never tick these tasks (design D2). Each launch task runs one
sitting through design D2 steps 1 to 3, and each check task runs D2 steps 4
to 6, ending with the archive of the checked sitting (D2 step 6). Before each launch, the orchestrator commits its own records (D2 step
1). It writes each launch record into `evidence.md` with that sitting's
check, never while the sitting runs (D2 step 3).

## 1. Start state recorded

- [x] 1.1 Confirm that both D1 slugs (`claude-bridge/claude-opus-5-5`, `claude-bridge/claude-fable-5-2`) appear in `paseo provider models pi`, and that the worktree is clean on `change/draft-complete-workflow`. Record both in `evidence.md`. A missing slug stops the run (design D5).
- [x] 1.2 From W, run `node bin/check-mapping.mjs <ledger>` and `--strict` for planning, frame, change, review and execute. From K, run `node bin/check-framework.mjs` and `node bin/check-server.mjs`. Record the outputs under `evidence/base/`, and in `evidence.md` either "equal to design D6" or each difference. A difference stops the run.
- [x] 1.3 Record in `evidence.md` the task approval from `plan-review.md`: the owner's execution words, the reviewed commit and the five task files, as passed (design D2). Record the separate ask before each launch as waived, with the owner's words.

## 2. S1: complete source set and classified ledger

- [x] 2.1 Launch S1 per design D2 (`sittings/s1-converter.md`, `claude-bridge/claude-opus-5-5`, medium). Note the exact command, the helper result, the session id and the observed model outside the repository (D2 step 3). Expected: `launched`, and the observed pair equals the requested one.
- [x] 2.2 Wait per D2 step 4 and check per D2 step 5. Expected:
  - commits `S1 pass 0`, `S1 pass 1-2a` (one per source file) and `S1 done`;
  - `W/conversion/complete/sources.txt`, `ledger.md` and `progress.md`, with S1's handoff note;
  - one Note on each of the three register entries of design D3, and nothing else in the register changed;
  - the register-named `agent-action-runtime` requirement in `sources.txt` with its entry comment, or named in its entry's Note for another workflow (design D3);
  - complete normal at 0 problems, and the other five ledgers equal to D6;
  - the K checks of D2 step 5, with `/api/drafts` still at 6 actions;
  - `git diff --name-only` within S1's permitted paths;
  - S1 archived per D2 step 6.

  Record in `evidence.md` the launch record from 2.1, the commits, the counts, the number of wait calls and the archive record.

## 3. S2: drafts, templates, held rows and mapping

- [x] 3.1 Launch S2 per D2 (`sittings/s2-distiller.md`, `claude-bridge/claude-fable-5-2`, medium). Record as in 2.1.
- [x] 3.2 Wait and check per D2. Expected:
  - commits `S2 pass 2b`, `pass 3`, `pass 4a`, `pass 4b` and `S2 done`, in that order;
  - `W/drafts/complete.md` with `change.complete` and any new catalogue items or whole-drafted Information items, and `W/drafts/complete.mapping.md` with held items, departures and the pending-question table;
  - the drafted templates and examples of design D4 under `W/drafts/templates/`, each a held item in the mapping;
  - the 53 held rows cited or absorbed in `W/conversion/complete/distillation.md`, by ledger, and `git diff d359e0e3 --` the five other ledgers touching only those rows' destination and Note cells (possibly nothing);
  - the consistency cross-check recorded in `progress.md` (design D4);
  - complete normal and strict at 0 problems; the other five ledgers at D6's problem counts, each changed warning count named in S2's handoff note;
  - the K checks of D2 step 5, with `/api/drafts` at 7 actions and 0 problems;
  - paths within S2's permission;
  - S2 archived per D2 step 6.

  Record as in 2.2.

## 4. S3: independent audit and owner sheet

- [x] 4.1 Launch S3 per D2 (`sittings/s3-audit.md`, `claude-bridge/claude-opus-5-5`, high), as a new session. Record as in 2.1.
- [x] 4.2 Wait and check per D2. Expected:
  - one commit, `S3 audit and owner sheet`;
  - `W/conversion/complete/audit.md` with all its parts, including the replay of A1b's Change Complete run (design D7), and a remediation list labelled by weight and kind;
  - `for-owner.md` with **Questions for the owner** and an empty **Owner answers**;
  - `git diff --name-only` limited to `audit.md`, `for-owner.md`, `progress.md` and `STATUS.md`;
  - strict counts unchanged;
  - S3 archived per D2 step 6.

  Record as in 2.2.

## 5. Material audit findings remediated

- [x] 5.1 If the audit's list has no material finding, record "R1 not needed" in `evidence.md`. Otherwise launch, wait for and check R1 per D2 (`sittings/r1-audit-remediation.md`, `claude-bridge/claude-fable-5-2`, medium), recording as in 2.1 and 2.2. Expected:
  - every material finding marked `Remediated:`, or left for an owner decision and added to `for-owner.md`'s **Questions for the owner** with a recommendation, so that the owner stop in 6.1 covers it;
  - complete normal and strict at 0 problems;
  - the other ledgers at their D6 problem counts.

## 6. Owner answers applied

- [x] 6.1 Apply D5's owner stop. If `for-owner.md` has questions for the owner, stop and present them with their recommendations. Then append the owner's answers verbatim under **Owner answers** and commit `draft-complete-workflow: owner answers`. Expected: every question answered, or deferred by the owner in their own words. If there are no questions, record "no owner stop needed" with the sheet's locator.
- [x] 6.2 If every answer accepts a recommendation the drafts already carry, record "R2 not needed" with the sheet's locators. Otherwise launch, wait for and check R2 per D2 (`sittings/r2-owner-answers.md`, `claude-bridge/claude-fable-5-2`, low). Expected:
  - every question marked `Applied:`;
  - `for-owner.md` brought up to date, with no pre-answer position left as current;
  - the checkers as in 5.1.

## 7. Records and verification

Each task records its result, with outputs under `evidence/`, in
`evidence.md`. A failed check stops the run (design D5).

- [x] 7.1 Mark HANDOFF §c item 32, and item 34's A1c part, in `W/HANDOFF.md` with their locators; item 34 stays C2's for the helper. Add the A1c section to `W/STATUS.md`: the sittings, their models, the commits and the counts. Check: Automated Evidence 5 passes.
- [x] 7.2 Run Automated Evidence 8. Compare each owner-approved sentence the drafts carry with the owner's recorded words, by exact match. Then read the consistency cross-check and the current `for-owner.md`. Expected: no wording difference, no unrecorded contradiction, and no pre-answer position left as current.
- [x] 7.3 Run Automated Evidence 1 and 2: the complete checker in both modes, the other five ledgers in both modes, and the ledger diff of the 53 rows. Expected: complete 0 and 0, the other ledgers at D6's problem counts, and only the 53 rows' destination and Note cells changed.
- [x] 7.4 Run Automated Evidence 3: the K checks. Expected: no change under `openspec-kit2/`, `check-framework.mjs` exit 0 with 41 `ok` lines, and `check-server.mjs` with 0 problems and 7 actions under `/api/drafts`.
- [x] 7.5 Check Automated Evidence 4 and 6 against `W/conversion/complete/audit.md` and the sitting records in `evidence.md`. Expected: the replay covers design D7's five points, and every sitting has its command, result, observed model, commits, counts and wait calls.
- [x] 7.6 Record in `evidence.md` how each session this run launched ended: each sitting and remediation session by id, archived (with its D2 step 6 record) or left open with the reason, and each session a packet listed that `close-source` refused, with the reason (design D2, "Closing sessions"). Expected: every sitting that passed its check is archived, or listed for the owner with the reason its archive failed.
- [x] 7.7 Normalize the sittings' whitespace, then run Automated Evidence 7 (design D2, "Whitespace normalization"; Plan Review, escalation E1, W1).
  - Run `git diff --check $(git merge-base HEAD main) HEAD`. Remove only blank lines at end of file and trailing whitespace that it reports in files under `W/conversion/complete/` or `W/drafts/`. Any other finding, or one in another path, stops the run (design D5). Known now: `W/conversion/complete/catalogue-additions.md:18`, a blank line at end of file.
  - Prove the edit is whitespace-only: `git diff --ignore-all-space --ignore-blank-lines` between the commits before and after shows nothing. Commit `draft-complete-workflow: whitespace normalization`, and record each finding, the fix and the proof in `evidence.md`. With no finding, record "no whitespace normalization needed".
  - Run Automated Evidence 7: the changed paths against the merge base with `main`, `openspec validate draft-complete-workflow --strict` and the staged whitespace check against the merge base. Expected: only permitted paths changed, validation passes, and the whitespace check is clean.
- [x] 7.8 Run the project's declared pre-integration check on the staged delivery, writing its log under the system temporary directory, not the repository (design D2). Record the status, the tree checked, the command, the exit code and the duration. Expected: `pass`, on the tree of the delivery checkpoint.

## 8. Change Review round 1 corrections

The owner chose option 1 ("i choose 1", 2026-11-10). The exact edits are in
`plan-review.md`, "Change Review round 1 findings", "Correction packet
(option 1)". Apply them verbatim (design D2 and D5).

- [x] 8.1 Apply the packet's delivery edits verbatim, in one commit `draft-complete-workflow: Change Review round 1 corrections (CR1-CR3)`:
  - CR1: H-K1's tip clause in `W/drafts/complete.mapping.md` and G24 in `W/conversion/complete/distillation.md`;
  - CR2: the A1 line and the "Remediation needed first" sentence in `W/conversion/complete/for-owner.md`, and the A1c Next step in `W/STATUS.md`;
  - CR3: R2's row and the "Change Review corrections" section in `W/conversion/complete/progress.md`.

  If a quoted text to be replaced is not found exactly once, stop (design D5); do not adapt the wording. Expected: `git diff --name-only` of the commit lists only those five files, and `git diff` shows only the packet's text.
- [x] 8.2 Rerun and record the proofs in a new `evidence.md` section. That section also records CR3's verification miss: R2's `progress.md` row was missing when §6.2 recorded step 5 as passed. Do not edit §6.2. Expected:
  - complete normal and strict at 0 problems;
  - the other five ledgers at D6's problem counts;
  - the K checks as in 7.4;
  - `openspec validate draft-complete-workflow --strict` passes;
  - the whitespace check against the merge base is clean;
  - the declared pre-integration check passes on the corrected tree (as 7.8, log under the temporary directory).

## 9. Step restructure on the owner's feedback FB1

The owner agreed to split `archive-change` and to move the mechanical-merge
and spec-restore text into rules, with no divergence from the kit's
behaviour and no helper work (`plan-review.md`, "Owner feedback FB1";
design D4, "Restructure on owner feedback (R3)").

- [x] 9.1 Launch, wait for and check R3 per design D2 (`sittings/r3-step-density.md`, `claude-bridge/claude-fable-5-2`, medium), recording as in 2.1 and 2.2, then archive it (D2 step 6). Expected:
  - commits `R3 split archive-change`, `R3 rules` and `R3 done`;
  - only the paths and cells the task permits, by D2 step 5;
  - complete normal and strict at 0 problems, and the other ledgers at D6's problem counts;
  - the K checks as in 7.4.
- [x] 9.2 Run Automated Evidence 10, design D4's conservation check, and keep the script and its output under `evidence/r3/`. Also diff the six ledgers from R3's start, and record the words per step before and after. Expected: every reported clause is listed in `W/conversion/complete/restructure.md` with a counterpart and class a, b or c; the unchanged steps and the Records show no difference; only the permitted ledger cells changed; complete still has 534 rows. A failure stops the run (design D5).
- [x] 9.3 Rerun and record the proofs in a new `evidence.md` section:
  - Automated Evidence 8's exact-match comparison of the owner-approved sentences;
  - the whitespace normalization and Automated Evidence 7, as in 7.7;
  - `openspec validate draft-complete-workflow --strict`;
  - the declared pre-integration check on the staged delivery, as in 7.8.

  Expected: no wording difference; only permitted paths changed; validation passes; the whitespace check is clean; the pre-integration check passes on the tree of the delivery checkpoint.

## 10. Change Review FB1 corrections

The owner chose revised option 1 ("approve 1", 2026-11-10; `findings.md`,
"Change Review round 1 of the FB1 count"). FB1-CR1: the paragraph "For an
archived change: …" becomes the `pasted` rule `recovery.archived-change`,
cited by the three act steps. FB1-CR2: the `integration-check` Definition
names `links-and-integration-check`. The exact text is in three scripts
under `corrections/fb1-cr/`, with the expected result in
`expected-blobs.txt` (design D2 and D5).

- [x] 10.1 From the worktree root, at a clean tree, run `python3 -I openspec/changes/draft-complete-workflow/corrections/fb1-cr/<script> .` for `1-drafts-and-ledger.py`, `2-provenance.py` and `3-records.py`, in that order. Expected:
  - every script exits 0; a failed assertion stops the run (design D5), and nothing is adapted;
  - `git status --porcelain` lists exactly the nine files of `expected-blobs.txt`, and `git hash-object` of each equals its listed blob;
  - one commit, `draft-complete-workflow: Change Review FB1 corrections (FB1-CR1, FB1-CR2)`.
- [x] 10.2 Rerun and record the proofs in a new `evidence.md` section, with outputs under `evidence/fb1-cr/`:
  - Automated Evidence 10 with `evidence/r3/conservation-check.mjs ca511dbf <10.1 commit>`: pass, 219 and 286 clauses, 7 gone and 74 new, all listed;
  - complete normal and strict at 0 problems, the other five ledgers at D6's problem counts, and complete still at 534 rows;
  - Automated Evidence 8 with `evidence/r3/owner-wording-check.mjs 5745132a <10.1 commit>`: pass;
  - the K checks as in 7.4, and `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  - `openspec validate draft-complete-workflow --strict` passes;
  - the whitespace check against the merge base is clean;
  - the declared pre-integration check passes on the tree of the delivery checkpoint, as in 7.8.

## 11. Paragraph layout (owner feedback FB2)

The owner found `owner-acceptance` and `ready-to-archive` too long as
unbroken paragraphs and chose option 2 ("apporve.", 2026-11-10;
`findings.md`, "Owner feedback FB2"). Each paragraph of those two steps and
of `links-and-integration-check` becomes a list item with a bold lead
phrase, and each paragraph of the three rules' Statements opens with one.
Layout only. The exact text is in two scripts under `corrections/fb2/`,
with the expected result in `expected-blobs.txt` (design D2 and D5).
The owner approved on condition that the layout is verified not to change
the meaning of the kit source ("ok approve AS LONG AS THIS IS VERIFIED AS
NOT CHANING HTE MEANING FROM THE OSGK SOURCE REFERENCE"). Plan Review
checked each lead and split point against the complete ledger rows it
carries (`plan-review.md`, "FB2 meaning check against the kit source"),
and the following Change Review checks the applied text the same way.

- [x] 11.1 From the worktree root, at a clean tree, run `python3 -I openspec/changes/draft-complete-workflow/corrections/fb2/<script> .` for `1-drafts.py` and then `2-records.py`. Expected:
  - both scripts exit 0; a failed assertion stops the run (design D5), and nothing is adapted;
  - `git status --porcelain` lists exactly the five files of `expected-blobs.txt`, and `git hash-object` of each equals its listed blob;
  - one commit, `draft-complete-workflow: paragraph layout (FB2)`.
- [x] 11.2 Rerun and record the proofs in a new `evidence.md` section, with outputs under `evidence/fb2/`:
  - Automated Evidence 11 with `corrections/fb2/layout-check.mjs 641bf122 <11.1 commit>`: pass;
  - Automated Evidence 8 with `evidence/r3/owner-wording-check.mjs 5745132a <11.1 commit>`: pass;
  - complete normal and strict at 0 problems, the other five ledgers at D6's problem counts, and no ledger file changed since `641bf122`;
  - the K checks as in 7.4, and `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  - `openspec validate draft-complete-workflow --strict` passes;
  - the whitespace check against the merge base is clean;
  - the declared pre-integration check passes on the tree of the delivery checkpoint, as in 7.8.

## 12. Paragraph lines (owner feedback FB3)

The owner found the paragraph bullets indistinguishable from the steps'
parts (`findings.md`, "Owner feedback FB3"). In `owner-acceptance`,
`ready-to-archive` and `links-and-integration-check` each paragraph loses
its list marker; every line of the step's text but the last ends with a
Markdown line break. Leads, split points and wording are FB2's, unchanged,
so FB2's check against the kit source still holds. The exact text is in two
scripts under `corrections/fb3/`, with the expected result in
`expected-blobs.txt` (design D2 and D5).

- [ ] 12.1 From the worktree root, at a clean tree, run `python3 -I openspec/changes/draft-complete-workflow/corrections/fb3/<script> .` for `1-drafts.py` and then `2-records.py`. Expected:
  - both scripts exit 0; a failed assertion stops the run (design D5), and nothing is adapted;
  - `git status --porcelain` lists exactly the five files of `expected-blobs.txt`, and `git hash-object` of each equals its listed blob;
  - one commit, `draft-complete-workflow: paragraph lines (FB3)`.
- [ ] 12.2 Rerun and record the proofs in a new `evidence.md` section, with outputs under `evidence/fb3/`:
  - Automated Evidence 12 with `corrections/fb3/layout-check.mjs fc3fd078 <12.1 commit>`: pass;
  - Automated Evidence 8 with `evidence/r3/owner-wording-check.mjs 5745132a <12.1 commit>`: pass;
  - complete normal and strict at 0 problems, the other five ledgers at D6's problem counts, and no ledger file changed since `641bf122`;
  - the K checks as in 7.4, and `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  - `openspec validate draft-complete-workflow --strict` passes;
  - the whitespace check against the merge base is clean;
  - the declared pre-integration check passes on the tree of the delivery checkpoint, as in 7.8.

## Workflow follow-up

- Change Review: the Stage 1 launch passes `--baseline <approved-plan commit>` (design D9).
- Change Complete: before the real archive, record Automated Evidence 9, the cost record, by design D8's method.
- Human Acceptance 1: the owner's read of the drafts, after independent review. Execution prepares the drafts and their locators for it, and does not request or record it.
