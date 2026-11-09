# Tasks

The Execute orchestrator does every task below. The sittings do the mapping
work and never tick these tasks (design D2). Each launch task runs one
sitting through design D2 steps 1 to 3, and each check task runs D2 steps 4
to 6. Before each launch, the orchestrator commits its own records (D2 step
1). It writes each launch record into `evidence.md` with that sitting's
check, never while the sitting runs (D2 step 3).

## 1. Start state recorded

- [x] 1.1 Confirm that both D1 slugs (`claude-bridge/claude-opus-5-5`, `claude-bridge/claude-fable-5-1`) appear in `paseo provider models pi`, and that the worktree is clean on `change/draft-execute-workflow`. Record both in `evidence.md`. A missing slug stops the run (design D5).
- [x] 1.2 From W, run `node bin/check-mapping.mjs <ledger>` and `--strict` for planning, frame, change and review. From K, run `node bin/check-framework.mjs` and `node bin/check-server.mjs`. Record the outputs under `evidence/base/`, and in `evidence.md` either "equal to design D6" or each difference. A difference stops the run.
- [x] 1.3 Record in `evidence.md` the task approval from `plan-review.md`: the owner's execution words, the reviewed commit and the five task files, as passed (design D2). Record the separate ask before each launch as waived, with the owner's words.

## 2. S1: execute source set and classified ledger

- [x] 2.1 Launch S1 per design D2 (`sittings/s1-converter.md`, `claude-bridge/claude-opus-5-5`, medium). Note the exact command, the helper result, the session id and the observed model outside the repository (D2 step 3). Expected: `launched`, and the observed pair equals the requested one.
- [x] 2.2 Wait per D2 step 4 and check per D2 step 5. Expected:
  - commits `S1 pass 0`, `S1 pass 1-2a` (one per source file) and `S1 done`;
  - `W/conversion/execute/sources.txt`, `ledger.md` and `progress.md`, with S1's handoff note;
  - five register Notes;
  - the two register-named `agent-action-runtime` requirements in `sources.txt` with their entry comments, or named in their entries' Notes for another workflow (design D3);
  - execute normal at 0 problems, and the other ledgers equal to D6;
  - the K checks of D2 step 5;
  - `git diff --name-only` within S1's permitted paths.

  Record in `evidence.md` the launch record from 2.1, the commits, the counts and the number of wait calls.

## 3. S2: drafts, templates, held rows and mapping

- [x] 3.1 Launch S2 per D2 (`sittings/s2-distiller.md`, `claude-bridge/claude-fable-5-1`, high). Record as in 2.1.
- [x] 3.2 Wait and check per D2. Expected:
  - commits `S2 pass 2b`, `pass 3`, `pass 4a`, `pass 4b` and `S2 done`, in that order;
  - `W/drafts/execute.md` with the two actions and any new catalogue items, and `W/drafts/execute.mapping.md` with held items, departures and the regression-scenario table;
  - the drafted templates and examples of design D4 under `W/drafts/templates/`, each a held item in the mapping;
  - the 24 held rows each naming a drafted step, and `git diff d4fadebb -- W/conversion/change/ledger.md W/conversion/frame/ledger.md` touching only their destination and Note cells;
  - the consistency cross-check recorded in `progress.md` (design D4);
  - execute normal and strict at 0 problems; change strict 0; frame strict 11; planning and review equal to D6;
  - the K checks of D2 step 5, with `/api/drafts` at 6 actions;
  - paths within S2's permission.

  Record as in 2.2.

## 4. S3: independent audit and owner sheet

- [x] 4.1 Launch S3 per D2 (`sittings/s3-audit.md`, `claude-bridge/claude-opus-5-5`, high), as a new session. Record as in 2.1.
- [x] 4.2 Wait and check per D2. Expected:
  - one commit, `S3 audit and owner sheet`;
  - `W/conversion/execute/audit.md` with all its parts, including the replay of A1a's Execute run, the constructed item-31 case labelled as constructed (design D7), and a remediation list labelled by weight and kind;
  - `for-owner.md` with **Questions for the owner** and an empty **Owner answers**;
  - `git diff --name-only` limited to `audit.md`, `for-owner.md`, `progress.md` and `STATUS.md`;
  - strict counts unchanged.

  Record as in 2.2.

## 5. Material audit findings remediated

- [x] 5.1 If the audit's list has no material finding, record "R1 not needed" in `evidence.md`. Otherwise launch, wait for and check R1 per D2 (`sittings/r1-audit-remediation.md`, `claude-bridge/claude-fable-5-1`, high), recording as in 2.1 and 2.2. Expected:
  - every material finding marked `Remediated:`, or left for an owner decision and added to `for-owner.md`'s **Questions for the owner** with a recommendation, so that the owner stop in 6.1 covers it;
  - execute normal and strict at 0 problems;
  - the other ledgers at their post-S2 counts (design D6).

## 6. Owner answers applied

- [x] 6.1 Apply D5's owner stop. If `for-owner.md` has questions for the owner, stop and present them with their recommendations. Then append the owner's answers verbatim under **Owner answers** and commit `draft-execute-workflow: owner answers`. Expected: every question answered, or deferred by the owner in their own words. If there are no questions, record "no owner stop needed" with the sheet's locator.
- [x] 6.2 If every answer accepts a recommendation the drafts already carry, record "R2 not needed" with the sheet's locators. Otherwise launch, wait for and check R2 per D2 (`sittings/r2-owner-answers.md`, `claude-bridge/claude-fable-5-1`, medium). Expected:
  - every question marked `Applied:`;
  - `for-owner.md` brought up to date, with no pre-answer position left as current;
  - the checkers as in 5.1.

## 7. Records and verification

Each task records its result, with outputs under `evidence/`, in
`evidence.md`. A failed check stops the run (design D5).

- [ ] 7.1 Mark the items the proposal lists in `W/HANDOFF.md` §c (items 7, 8, 9, 14, 31 and 43 (b), and the documentation-family criteria) with their locators. Add the A1b section to `W/STATUS.md`: the sittings, their models, the commits and the counts. Check: Automated Evidence 5 passes.
- [ ] 7.2 Run Automated Evidence 8. Compare each owner-approved sentence the drafts carry with the owner's recorded words, by exact match. Then read the consistency cross-check and the current `for-owner.md`. Expected: no wording difference, no unrecorded contradiction, and no pre-answer position left as current.
- [ ] 7.3 Run Automated Evidence 1 and 2: the execute checker in both modes, the other four ledgers in both modes, and the ledger diff of the 24 rows. Expected: the counts in design D6 after S2, and only the 24 rows' destination and Note cells changed.
- [ ] 7.4 Run Automated Evidence 3: the K checks. Expected: no change under `openspec-kit2/`, `check-framework.mjs` exit 0 with 41 `ok` lines, and `check-server.mjs` with 0 problems and 6 actions under `/api/drafts`.
- [ ] 7.5 Check Automated Evidence 4 and 6 against `W/conversion/execute/audit.md` and the sitting records in `evidence.md`. Expected: the replay covers design D7's three points, the item-31 case is labelled constructed, and every sitting has its command, result, observed model, commits, counts and wait calls.
- [ ] 7.6 Run Automated Evidence 7: the changed paths against the merge base with `main`, `openspec validate draft-execute-workflow --strict` and the staged whitespace check against the merge base. Expected: only permitted paths changed, validation passes, and the whitespace check is clean.
- [ ] 7.7 Run the project's declared pre-integration check on the staged delivery, writing its log under the system temporary directory, not the repository (design D2). Record the status, the tree checked, the command, the exit code and the duration. Expected: `pass`, on the tree of the delivery checkpoint.

## Workflow follow-up

- Change Review: the Stage 1 launch passes `--baseline <approved-plan commit>` (design D9).
- Change Complete: before the real archive, record Automated Evidence 9, the cost record, by design D8's method.
- Human Acceptance 1: the owner's read of the drafts, after independent review. Execution prepares the drafts and their locators for it, and does not request or record it.
