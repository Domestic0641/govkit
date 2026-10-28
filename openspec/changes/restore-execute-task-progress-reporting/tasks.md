# Tasks

## 1. Skill edit

- [ ] 1.1 Insert design D1's `## Report every task` section into `.agents/skills/osgk-change-execute/SKILL.md` between `## Governed-frame input` and `## Eligibility and inputs`, exactly as written. Check: `git diff` shows only the D1 section added there.
- [ ] 1.2 Replace step 6's first two bullets with design D2's bullet; leave the rest of step 6 unchanged. Check: `git diff` on step 6 shows only that replacement; `#report-every-task` resolves.

## 2. Automated evidence

- [ ] 2.1 Run proposal § Automated Evidence 1 and record the results in `evidence.md`. Check: all pass; the diff-stat lists only the skill and this change's directory.

## 3. Live behaviour check

- [ ] 3.1 Build the fixture, stub, prompt and scoring script under `evidence/apparatus/` per design § Evidence design. Check: the fixture plan validates strictly; the prompt contains no progress-reporting wording.
- [ ] 3.2 Set up the before scratch at `e6a6fea9` with `scripts/live-check-setup.mjs` and run B twice within design § Effect envelope; record verdicts in `evidence.md`. Check: `SETUP-OK`; both runs recorded; a non-discriminating result is recorded for Change Review.
- [ ] 3.3 Set up the after scratch at the delivery commit and run A three times within design § Effect envelope; record per-task verdicts and preserve-claim results in `evidence.md`. Check: proposal § Manual Check 1 pass bar, or failing runs recorded as Change Review findings.
- [ ] 3.4 Remove both scratch roots with `live-check-setup.mjs --cleanup`. Check: none remain; `trust.json` unchanged.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
