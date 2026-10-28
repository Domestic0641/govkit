# Evidence

## 1. Skill edit

- 1.1 D1 section inserted between `## Governed-frame input` and `## Eligibility and inputs`; `git diff` shows only that addition there (35 insertions total with D2).
- 1.2 D2 applied to step 6: first two bullets and counts paragraph replaced; pause/control-return bullets and narration paragraph unchanged. `#report-every-task` resolves to the new `## Report every task` heading.

## Candidate commit C

- 1.3 Candidate commit C = `26efac6e08d78375ec72bf7cfbfdf7de70d180ec` (only `.agents/skills/osgk-change-execute/SKILL.md`; `git show --stat C` confirms). Not amended; later records go in a successor `execute:` commit.

## 2. Automated evidence

- 2.1 (Automated Evidence 1, on C `26efac6e` + records): `openspec validate --strict` valid; `./osgk-test` 118/118 pass; `git diff --check` clean; diff-stat from `e6a6fea9` outside this change's directory lists only `.agents/skills/osgk-change-execute/SKILL.md` (35+/16−); the new `## Report every task` heading exists (line 25) and both `#report-every-task` links resolve to it; no other link in the skill was edited.

## 3. Live behaviour check

- 3.1 Apparatus under `evidence/apparatus/`: `fixture/` (change `fixture-progress`, three tasks, stable Plan Review round 1 record, `skip_specs: true`), `prompt.txt` (shape of the real automatic Execute launch packet, fixture names, no reporting wording), `run.sh` (one `pi -p --mode json` run per scratch reset to the fixture commit, 25-minute timeout) and `score.py` (lists start/completion lines with labels and counts, checkbox-tick and commit order, and final `tasks.md`). Fixture plan: `openspec validate fixture-progress --strict` valid. Prompt and fixture contain none of the `--forbid` phrases (grep: 0 hits). Deviation: no separate `session-handoff` stub file; `live-check-setup.mjs` already installs a wrapper that logs every call to `aux/calls.log` and refuses launches, which is the same safeguard with less apparatus.
