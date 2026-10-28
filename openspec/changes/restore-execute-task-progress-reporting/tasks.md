# Tasks

## 1. Skill edit

- [x] 1.1 Insert design D1's `## Report every task` section into `.agents/skills/osgk-change-execute/SKILL.md` between `## Governed-frame input` and `## Eligibility and inputs`, exactly as written. Check: `git diff` shows only the D1 section added there.
- [x] 1.2 Apply design D2 to step 6: replace its first two bullets and its counts paragraph with D2's text; leave the rest of step 6 unchanged. Check: `git diff` on step 6 shows only those two replacements; `#report-every-task` resolves.
- [x] 1.3 Create candidate commit C, this run's `execute:` working commit containing only the skill edit, and record its SHA in `evidence.md` (design § Evidence design, Candidate commit C). Check: `git show --stat C` lists only `.agents/skills/osgk-change-execute/SKILL.md`.

## 2. Automated evidence

- [x] 2.1 Run proposal § Automated Evidence 1 and record the results in `evidence.md`. Check: all pass; the diff-stat lists only the skill and this change's directory.

## 3. Live behaviour check

- [x] 3.1 Build the fixture, stub, prompt and scoring script under `evidence/apparatus/` per design § Evidence design. Check: the fixture plan validates strictly; the prompt contains no progress-reporting wording and none of the design's `--forbid` phrases.
- [x] 3.2 Set up the before scratch at `e6a6fea9` with `scripts/live-check-setup.mjs` and run B twice within design § Effect envelope; record verdicts in `evidence.md`. Check: `SETUP-OK`; the scratch has no `openspec/changes/restore-execute-task-progress-reporting/`; both runs recorded; a non-discriminating result is recorded for Change Review.
- [x] 3.3 Set up the after scratch at candidate commit C and run A three times within design § Effect envelope; record per-task verdicts and preserve-claim results in `evidence.md`. Check: `SETUP-OK`; the scratch has no `openspec/changes/restore-execute-task-progress-reporting/`; proposal § Manual Check 1 pass bar, or failing runs recorded as Change Review findings.
- [x] 3.4 Remove both scratch roots with `live-check-setup.mjs --cleanup`. Check: none remain; `trust.json` unchanged.

## 4. Correction after Change Review round 1 (F1, F3)

- [x] 4.1 Apply design D4 to the `## Report every task` section of `.agents/skills/osgk-change-execute/SKILL.md`. Check: `git diff 26efac6e` on the skill shows only the D4 edits.
- [x] 4.2 Create candidate commit C2, an `execute:` commit containing only the skill edit, and record its SHA in `evidence.md`. Check: `git show --stat C2` lists only the skill file.
- [x] 4.3 Rerun proposal § Automated Evidence 1 on C2 and record the results. Check: all pass.
- [x] 4.4 Tighten the tick detection in `evidence/apparatus/score.py` per design § Evidence design (Rerun after D4). Check: rescoring a stored A run counts exactly 3 ticks.
- [x] 4.5 Set up the scratch at C2 and run A three times within the extended envelope in design § Effect envelope; record per-task verdicts and the preserve claims in `evidence.md`. Check: `SETUP-OK`; this change's plan is absent from the scratch; proposal § Manual Check 1 pass bar, or a failure recorded for Change Review.
- [x] 4.6 Remove the scratch root with `live-check-setup.mjs --cleanup`. Check: no `/tmp/osgk-live-*` root remains; `trust.json` unchanged.

## 5. Launch-packet line after Change Review round 2 (owner option 2)

- [x] 5.1 Apply design D5 to `composeLifecyclePacket` in `.openspec-kit/lib/session-handoff/paseo.mjs` and update `tests/session-handoff.test.mjs` per D5. Check: `node --test tests/session-handoff.test.mjs` passes; an Execute packet contains the line and an Initiate packet does not.
- [x] 5.2 Create candidate commit C3, an `execute:` commit containing only the 5.1 files, and record its SHA. Check: `git show --stat C3` lists only those two files.
- [x] 5.3 Rerun Automated Evidence 1 on C3, including the `governed-work` delta in strict validation, and record the results. Check: all pass; the diff-stat outside this change's directory lists only the skill, `paseo.mjs` and the test.
- [x] 5.4 Generate the A3 prompt per design § Evidence design (Rerun after D5), set up the scratch at C3, and run D6 once and A3 three times within the design § Effect envelope; record the D6 lines and the A3 per-task verdicts and preserve claims in `evidence.md`. Check: `SETUP-OK`; this change's plan is absent from the scratch; the A3 prompt contains the D5 line; proposal § Manual Check 1 pass bar for A3, or a failure recorded for Change Review.
- [x] 5.5 Remove the scratch root with `live-check-setup.mjs --cleanup`. Check: no `/tmp/osgk-live-*` root remains; `trust.json` unchanged.

## 6. Withdraw D5 after Change Review round 3 (owner option 1)

- [ ] 6.1 Restore `.openspec-kit/lib/session-handoff/paseo.mjs` and `tests/session-handoff.test.mjs` to `e6a6fea9` per design D7 in one `execute:` commit. Check: `git diff e6a6fea9 -- <both files>` is empty.
- [ ] 6.2 Rerun Automated Evidence 1 and record it, with no paid sessions. Check: strict validation, `./osgk-test`, `git diff --check` pass; the diff-stat outside this change's directory lists only the skill file.
- [ ] 6.3 Record the accepted limitation from design D7 in `evidence.md`. Check: the limitation states the B, A, A2, A3 and D6 results.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
