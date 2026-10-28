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

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
