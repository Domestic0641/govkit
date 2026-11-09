## 1. Start state recorded

- [ ] 1.1 Confirm the two D1 slugs (`claude-bridge/claude-opus-5-5`, `claude-bridge/claude-fable-5-1`) appear in `paseo provider models pi`, and that the worktree is clean on `change/draft-review-workflow`. Record both in `evidence.md`. A missing slug stops the run (design D5).
- [ ] 1.2 From W, run `node bin/check-mapping.mjs <ledger>` and `--strict` for planning, frame and change. From K, run `node bin/check-framework.mjs` and `node bin/check-server.mjs`. Record the outputs under `evidence/base/`, and in `evidence.md` either "equal to design D6" or each difference. A difference stops the run.
- [ ] 1.3 Record in `evidence.md` the task approval from `plan-review.md`: the owner's execution words, the reviewed commit and the five task files, as passed (design D2); and the separate ask before each launch as waived, with the owner's words.

## 2. S1: review source set and classified ledger

- [ ] 2.1 Launch S1 once per design D2 (`sittings/s1-converter.md`, `claude-bridge/claude-opus-5-5`, medium). Record the exact command, the helper result, the session id and the observed model in `evidence.md`. Expected: `launched`, and the observed pair equals the requested one.
- [ ] 2.2 Wait and check per D2 step 5. Expected:
  - commits `S1 pass 0`, `S1 pass 1-2a` (one per source file) and `S1 done`;
  - `W/conversion/review/sources.txt`, `ledger.md` and `progress.md` with S1's handoff note;
  - seven register Notes;
  - the two register-named `agent-action-runtime` requirements in `sources.txt` with their entry comments, or named in their entries' Notes for another workflow (design D3);
  - review normal at 0 problems, and the other ledgers equal to D6;
  - the K checks of D2 step 5 (no change under `openspec-kit2/`, `check-framework.mjs` 41 `ok`, `check-server.mjs` 0 problems);
  - `git diff --name-only` within S1's permitted paths.

  Record the commits and counts in `evidence.md`.

## 3. S2: drafts, templates and mapping

- [ ] 3.1 Launch S2 once per D2 (`sittings/s2-distiller.md`, `claude-bridge/claude-fable-5-1`, high). Record as in 2.1.
- [ ] 3.2 Wait and check per D2 step 5. Expected:
  - commits `S2 pass 2b`, `pass 3`, `pass 4a`, `pass 4b` and `S2 done`, in that order;
  - `W/drafts/review.md` with the four actions and new catalogue items, and `W/drafts/review.mapping.md` with held items and the item 29 recommendation;
  - under `W/drafts/templates/`, both ledgers' drafted review templates (item 11 fixed, `of:` added) and the disposition template or templates, each a held item in the mapping (design D4);
  - the mapping's rows for the four documentation-family regression scenarios;
  - review normal and strict at 0 problems;
  - the other ledgers equal to D6;
  - the K checks of D2 step 5;
  - paths within S2's permission.

  Record as in 2.2.

## 4. S3: independent audit and owner sheet

- [ ] 4.1 Launch S3 once per D2 (`sittings/s3-audit.md`, `claude-bridge/claude-opus-5-5`, high), as a new session. Record as in 2.1.
- [ ] 4.2 Wait and check per D2 step 5. Expected:
  - one commit, `S3 audit and owner sheet`;
  - `W/conversion/review/audit.md` with all eight parts, including the replay of `2026-11-03-adopt-planning-frame-change-drafts` and a remediation list labelled by weight and kind;
  - `for-owner.md` with **Questions for the owner** and an empty **Owner answers**;
  - `git diff --name-only` limited to `audit.md`, `for-owner.md`, `progress.md` and `STATUS.md`;
  - strict counts unchanged.

  Record as in 2.2.

## 5. Material audit findings remediated

- [ ] 5.1 If the audit's list has no material finding, record "R1 not needed" in `evidence.md`. Otherwise, choose R1's pair by D1 from the audit's kind labels, record the choice and its reason, and launch and check R1 per D2 (`sittings/r1-audit-remediation.md`). Expected:
  - every material finding marked `Remediated:`, or left with an owner-decision reason that is carried to the owner stop in 6.1;
  - review normal and strict at 0 problems;
  - the other ledgers equal to D6.

## 6. Owner answers applied

- [ ] 6.1 Apply D5's owner stop. If `for-owner.md` has questions for the owner, stop and present them with their recommendations, then append the owner's answers verbatim under **Owner answers** and commit `draft-review-workflow: owner answers`. Expected: item 29 answered, with every other question either answered or deferred by the owner in their own words.
- [ ] 6.2 If every answer accepts a recommendation the drafts already carry, record "R2 not needed" with the sheet's locators. Otherwise, choose R2's pair by D1, record the choice and its reason, and launch and check R2 per D2 (`sittings/r2-owner-answers.md`). Expected: every question marked `Applied:`, item 29's decision recorded in the mapping, and the checkers as in 5.1.

## 7. Records and verification

- [ ] 7.1 Mark items 7, 11, 14 (review part), 29, 30 and 43 (a) in `W/HANDOFF.md` §c with their locators, and note there the documentation-family criterion's locator. Add the A1a section to `W/STATUS.md`: the sittings, their models, the commits and the counts. Verify with Automated Evidence 5.
- [ ] 7.2 Run Automated Evidence 1 to 4, 6 and 7 as the proposal states them. Record each result, with outputs under `evidence/`, in `evidence.md`. Record the task approval as task 1.3 recorded it (design D2), and Human Acceptance 1 as pending after independent review. Expected: every check passes. A failure stops the run.
