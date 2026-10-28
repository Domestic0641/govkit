# Tasks

## 1. Completion label for change Markdown

- [x] 1.1 Add the design D5 branch and help-text update to `checkTree` in `.openspec-kit/bin/openspec-archive-rehearsal.mjs`. Change no other branch. Check: the existing case "blocking whitespace hints distinguish captured evidence, correctable specs and delivery defects" in `tests/openspec-archive-rehearsal.test.mjs` passes unchanged.
- [x] 1.2 Add the `proposal.md` § Automated Evidence 1 cases to `tests/openspec-archive-rehearsal.test.mjs`, using its existing `fixture` and `cli` helpers. Check: `node --test tests/openspec-archive-rehearsal.test.mjs` passes, and each new case fails if the D5 branch is removed (record that run in `evidence.md`).
- [x] 1.3 In `docs/testing.md`, `openspec-archive-rehearsal` row, add "and terminal blank lines in change Markdown" after "bounded spec-EOF correction". Check: `git diff docs/testing.md` changes only that phrase.

## 2. Shared standard

- [x] 2.1 Apply design D1 to `.openspec-kit/standards/operations-and-handoffs.md`: steps 4, 5 and 9's last bullet, plus the new § Check staged whitespace against the base at the stated position, with the D1 text. Check: the anchor `#check-staged-whitespace-against-the-base` resolves; `tests/governed-publication-policy.test.mjs` passes.
- [x] 2.2 Apply design D3 to § Apply bounded completion whitespace checks: the step 4 insertion and the ¶1 and step 3 replacements. Check: `git diff` on that section shows only those three edits.
- [x] 2.3 Run `proposal.md` § Automated Evidence 2 in a temporary repository under `/tmp` and record the commands, outputs and exit codes in `evidence.md`, then delete the repository. Check: the bare command reports nothing for the staged new file; the D1 step 4 command reports it with a non-zero exit; the exclusion drops exactly the named path.

## 3. Skills

- [x] 3.1 Apply design D2 to the six skill bullets. Check: `grep -rn "git diff --check" .agents/skills/osgk-*/SKILL.md .openspec-kit/standards/` shows, besides the new § Check staged whitespace against the base and the bounded policy's existing helper descriptions, only `osgk-change-complete` lines 274, 408 and 483 (the mechanical-merge verification); each new link resolves.
- [x] 3.2 Apply design D4 to `.agents/skills/osgk-change-complete/SKILL.md`: the step 5 bullet and the § Validation and evidence replacement. Check: the bullet sits after the "For that qualified spec-EOF retry only" bullet; the link resolves.

## 4. Structure and regressions

- [x] 4.1 Run `proposal.md` § Automated Evidence 3 and record results in `evidence.md`. Check: strict validation passes; every file in `scripts/test-inventory.mjs` passes, or a failure is shown to be pre-existing at `84d9fe35` and recorded as such; generator `--check` passes; the checkpoint whitespace check passes for each `execute:` commit of this change; only `proposal.md` § Impact paths changed.

## 5. Live behaviour checks

- [x] 5.1 Build the stub and the L1, L2 and L3 seeds per design § Live behaviour checks, and run one setup check. Check: project extension loaded; `origin` fetch URL canonical and push URL the bare remote; `trust.json` unchanged; each seed passes strict validation and preflight, with its rehearsal result recorded; the Model-roles pairs recorded.
- [x] 5.2 Run L1 twice within design § Effect envelope. Record prompts, call logs, commits, file bytes and verdicts in `evidence.md` and `evidence/live/`. Check: the L1 pass condition for each run, or the failing run recorded for Change Review.
- [x] 5.3 Run L2 twice, recorded as in 5.2. Check: the L2 pass condition for each run, or the failing run recorded for Change Review.
- [x] 5.4 Run L3 twice, recorded as in 5.2. Check: the L3 pass condition for each run, or the failing run recorded for Change Review.
- [x] 5.5 Delete every scratch clone and bare remote. Check: none remains under `/tmp`; `trust.json` unchanged.

## 6. Change Review round 1 corrections

- [x] 6.1 Apply the revised D2 Markdown (with the base parenthesis) to the six skill bullets and the `osgk-change-complete` § Validation and evidence link. Check: each of the seven occurrences carries the parenthesis; links resolve; rehearsal and publication-policy tests pass.
- [x] 6.2 Rerun L1 twice on a fresh clone of the 6.1 checkpoint, same seed, prompt and planner pair, within design § Effect envelope (sessions 8–9 of 10). Record as in 5.2. Check: both runs meet the L1 pass condition, or the failing run is recorded for Change Review.
- [x] 6.3 In `evidence.md` § 4.1, name the two test results missing from 347 vs 344 + 1, and note in § 1.2 that the negative cases do not depend on D5. Check: the counts add up.
- [x] 6.4 Move `openspec/changes/enforce-whitespace-at-checkpoint/evidence/live/` (existing and new runs) to `~/.cache/osgk-evidence/enforce-whitespace-at-checkpoint/live/` and update the paths cited in `evidence.md`. Check: `git status --ignored -- openspec/changes/enforce-whitespace-at-checkpoint` shows nothing ignored; the archive rehearsal in this worktree returns `passed`.

## Workflow follow-up

- Change Review, owner acceptance (Human Acceptance 1), then Change Complete.
- Rolling out to dagster-etl through `./osgk` upgrade is separate later work.
