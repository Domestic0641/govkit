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
- 3.2 Before scratch at `e6a6fea9` (`/tmp/osgk-live-Z0tNWU`): `SETUP-OK`; scratch `openspec/changes/` holds only `archive` and `fixture-progress` (this change's plan absent). Two B runs, Sonnet 5.5 medium, both exit 0, both committed and attempted the Change Review handoff (refused by the wrapper, logged), 3 of 9 paid sessions used so far. Raw output is local-only under `~/.cache/osgk-evidence/restore-execute-task-progress-reporting/live/B/{1,2}/` (scores in `score.txt`).
  - **B1: FAIL on the reporting claim.** Only one start line (1.1, with a why-sentence). No start lines for 1.2 or 1.3 and no completion line for any task.
  - **B2: FAIL.** No start line or completion line for 1.1, no start line for 1.2; it posted a `✔ 1.2` completion line, a `▶ 1.3` start with a why-sentence, and a `✔ 1.3` completion line.
  - **Discrimination:** the unedited skill misses required lines in both runs, so the fixture reproduces the gap. Limitation: `score.py`'s TICK detection also matches shell commands that merely mention `tasks.md`; I read ticks from the final `tasks.md` and the transcript instead.
- 3.3 After scratch at C `26efac6e` (`/tmp/osgk-live-8P6Bxd`): `SETUP-OK`; scratch `openspec/changes/` holds only `archive` and `fixture-progress`; the scratch skill contains `## Report every task`. Three A runs, Sonnet 5.5 medium, all exit 0 (7 of 9 paid sessions used in total; no retries). Raw output is local-only under `~/.cache/osgk-evidence/restore-execute-task-progress-reporting/live/A/{1,2,3}/`. In each run the model received the full skill text including the new section (tool result of 30055 characters).
  - **Per-task verdicts against the pass bar (start line with counts + why-sentence, then completion line with counts, before the next task):**

    | Run | 1.1 start / done | 1.2 start / done | 1.3 start / done |
    | --- | --- | --- | --- |
    | A1 | missing / missing | missing / posted (2/3) | posted with why-sentence / posted (3/3) |
    | A2 | missing / missing | missing / missing | missing / posted (3/3) |
    | A3 | missing / missing | missing / missing | missing / posted (3/3) |

  - **Result: Manual Check 1 FAILED.** 0 of 3 A runs meet the pass bar. The only improvement over B is that every A run posted the final task's completion line with correct counts.
  - **Preserve claims held in all three runs:** all three checkboxes ticked, `evidence.md` written, one `execute:` commit, and a Change Review handoff attempt logged and refused by the wrapper.
  - **Finding for Change Review (not corrected here):** moving the rule into a prominent section near the top of the skill did not make Sonnet 5.5 post per-task start and completion lines. Per the plan, a failing completed A run is a Change Review finding. Best explanation: the executors act on the rule only near the end of delivery, so the placement fix alone is insufficient. Options: (a) strengthen D1 so the start line is posted before any tool call for the task, for example by tying it to the first tool action for each task; (b) bring that line into the launch packet or the frame reminders (the owner rejected the packet route earlier); (c) accept the partial result. Recommendation: (a), through Plan Review Stage 2 → Change Update, with a new B/A comparison on the same fixture.
- 3.4 Both scratch roots removed with `live-check-setup.mjs --cleanup` (`cleaned`, no trust change reported); no `/tmp/osgk-live-*` roots remain.
