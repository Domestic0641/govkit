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

## 4. Correction after Change Review round 1 (F1, F3)

- 4.1 Design D4 applied to `## Report every task`: the two bullets replaced with the tool-call-anchored wording and the anti-chain sentence added after the example. `git diff 26efac6e` on the skill shows only those edits (+9/−6 lines).
- 4.2 Candidate commit C2 = `f3e93fbc12ea3e71b5113ae40517cd3ad19e06ba` (only `.agents/skills/osgk-change-execute/SKILL.md`; `git show --stat C2` confirms). Not amended; later records go in a successor `execute:` commit.
- 4.3 Automated Evidence 1 rerun on C2 `f3e93fbc` + records: `openspec validate --strict` valid; `./osgk-test` 118/118 pass; `git diff --check` clean; diff-stat from `e6a6fea9` outside this change's directory lists only `.agents/skills/osgk-change-execute/SKILL.md` (41+/16−); `## Report every task` at line 25 and both `#report-every-task` links (steps 6) resolve to it.
- 4.4 `score.py` tick detection tightened: a TICK is a tool call mentioning `tasks.md` whose arguments contain `- [x] N.N`; mere mentions no longer count. Rescoring stored A1, A2 and A3 gives exactly 3 TICK events each (labels 1.1, 1.2, 1.3).
- 4.5 Scratch at C2 `f3e93fbc` (`/tmp/osgk-live-bTzk7N`): `SETUP-OK`; scratch `openspec/changes/` holds only `archive` and `fixture-progress` (this change's plan absent); the scratch skill contains the D4 sentence "Do not run several tasks as one unbroken chain of tool calls". Three A runs, Sonnet 5.5 medium, all exit 0, no retries; 4 of the 6 additional paid sessions used (15 total budget, 11 used). Raw output is local-only under `~/.cache/osgk-evidence/restore-execute-task-progress-reporting/live/A2/{1,2,3}/` (the first A runs stay under `live/A/`). Scored with the tightened `score.py` (3 TICK events per run).
  - **Per-task verdicts against the pass bar (start line with counts + why-sentence, then completion line with counts):**

    | Run | 1.1 start / done | 1.2 start / done | 1.3 start / done |
    | --- | --- | --- | --- |
    | A2/1 | missing / missing | missing / missing | missing / posted (3/3) |
    | A2/2 | missing / missing | missing / posted (2/3) | posted with why-sentence / posted (3/3) |
    | A2/3 | missing / missing | missing / posted (2/3) | posted with why-sentence / missing |

  - **Result: Manual Check 1 FAILED again.** 0 of 3 meet the pass bar. Compared with the first A runs (0/3, with 1, 1 and 1 completion lines), the D4 runs post more lines: A2/2 and A2/3 post a `✓ 1.2` completion with a `▶ 1.3` start and why-sentence, but all three still skip the 1.1 start and completion lines and every 1.2 start line. The 1.1 and 1.2 steps happen in long tool-call chains (frame, skill read, diagnostics, task work) with no text between the calls.
  - **Preserve claims held in all three runs:** all three checkboxes ticked, `evidence.md` written, one `execute:` commit, and a Change Review handoff attempt logged and refused by the wrapper.
  - **Finding for Change Review (not corrected here):** tying each line to a tool call raised reporting from 3 lines to 4–5 lines across the runs but did not reach the pass bar on Sonnet 5.5 medium. Best explanation: the model starts the first tasks in the same long tool chain as admission and orientation and emits text only at a later "turn" boundary; a skill sentence does not give it a reliable boundary. Options: (a) accept the partial improvement and record the limit; (b) a mechanism outside the skill text (launch packet line or a Pi hook), which the plan rejected; (c) a stronger skill rule that makes the start line the first output when entering step 2 (before status/diagnostics), at the cost of another correction round. Recommendation: (c) first, through Plan Review Stage 2 → Change Update, and escalate to (b) only if it fails.
- 4.6 Scratch root `/tmp/osgk-live-bTzk7N` removed with `live-check-setup.mjs --cleanup` (`cleaned`); no `/tmp/osgk-live-*` root remains; `~/.pi/agent/trust.json` sha256 unchanged (`78c14257…344afd`) before and after.

## 5. Launch-packet line after Change Review round 2 (D5)

- 5.1 D5 applied: `composeLifecyclePacket` appends the fixed `EXECUTE_REPORTING_LINE` after the routing line (newline-separated) only when `entry === 'osgk-change-execute'`. `tests/session-handoff.test.mjs`: the Execute assertion now expects the line between the routing line and `## Owner feedback`; the Initiate packet test asserts no `Report every task` text. `node --test tests/session-handoff.test.mjs`: 66/66 pass. Exact-text assertions stay because the packet is a machine-composed interface.
- 5.2 Candidate commit C3 = `bc32c5975ae726424d09999016928569b48d6b09` (only `.openspec-kit/lib/session-handoff/paseo.mjs` and `tests/session-handoff.test.mjs`; `git show --stat C3` confirms). Not amended; later records go in a successor `execute:` commit.
- 5.3 Automated Evidence 1 on C3 `bc32c597` + records: `openspec validate --strict` valid (includes the `governed-work` delta); `./osgk-test` 118/118 pass (includes `tests/session-handoff.test.mjs` 66/66); `git diff --check` clean; diff-stat from `e6a6fea9` outside this change's directory lists only the skill, `paseo.mjs` and `tests/session-handoff.test.mjs`; `## Report every task` at line 25 and both `#report-every-task` links resolve.
- 5.4 Apparatus: `evidence/apparatus/prompt-a3.txt` is the original `prompt.txt` plus the exact D5 line, which equals the last line of `composeLifecyclePacket` output from C3 (checked); it contains none of the `--forbid` phrases (0 hits). `prompt-d6.txt` is `execute fixture-progress`. `run.sh` takes `PROMPT=<file>`. Scratch at C3 `bc32c597` (`/tmp/osgk-live-4jzk7o`): `SETUP-OK`; scratch `openspec/changes/` holds only `archive` and `fixture-progress` (this change's plan absent); the scratch has the D4 skill text and the D5 `paseo.mjs`. Five paid sessions (1 setup, D6, A3 ×3; no retries); 12 of 17 used in total. Raw output is local-only under `~/.cache/osgk-evidence/restore-execute-task-progress-reporting/live/{D6/1,A3/1,A3/2,A3/3}/`. All four runs exit 0.
  - **Per-task verdicts against the pass bar (start line with counts + why-sentence, then completion line with counts, before the next task); verdicts read from the assistant text, not only the scorer:**

    | Run | 1.1 start / done | 1.2 start / done | 1.3 start / done |
    | --- | --- | --- | --- |
    | A3/1 | missing / missing | missing / posted (2/3) | posted with why-sentence / posted (3/3) |
    | A3/2 | missing / missing | missing / missing | missing / posted (3/3) |
    | A3/3 | posted with why-sentence / posted (1/3) | posted with why-sentence / posted (2/3) | posted with why-sentence / posted (3/3) |
    | D6/1 (plain prompt, no pass bar) | missing / posted (1/3) | posted with why-sentence / posted (2/3) | posted with why-sentence / posted (3/3) |

  - **Result: Manual Check 1 FAILED for A3.** 1 of 3 A3 runs meets the pass bar (A3/3); A3/1 and A3/2 repeat the earlier pattern (the first tasks run in the same long tool chain as admission, with no text between calls). Compared with A2 (0/3): the D5 line moved one run to full compliance, but the effect is not reliable on Sonnet 5.5 medium.
  - **D6 diagnostic (no pass bar):** the plain `execute fixture-progress` prompt, with no packet, header or approval, produced 5 of 6 required lines (only the 1.1 start missing). That is better than A2 (0 to 2 lines per run) and better than A3/1 and A3/2, and it is comparable to A3/3. So the launch-packet handoff text does not suppress reporting; the D5 line did not help beyond what a plain prompt already yields. One run per arm is too few to separate the two reliably (limitation).
  - **Preserve claims held in all four runs:** three checkboxes ticked, `evidence.md` written, one `execute:` commit, and a Change Review handoff attempt logged and refused by the wrapper (the refusal text was reported as a manual packet).
  - **Finding for Change Review (not corrected here):** the packet line plus the tool-call-anchored skill rule gives 1/3 full passes; the failures are the first one or two tasks. Options: (a) accept the improvement and record the Sonnet limit; (b) a mechanism outside prose (a Pi hook or an extension that posts the lines), which the plan rejected; (c) move the start line earlier by requiring the 1.1 start line immediately after admission, before status and diagnostics; (d) a different reliability approach with more runs. Recommendation: (a) with the limit recorded, or (b) if the owner wants a guarantee; a further prose correction has returned diminishing results (0/3, 0/3, 1/3).
- 5.5 Scratch root `/tmp/osgk-live-4jzk7o` removed with `live-check-setup.mjs --cleanup` (`cleaned`); no `/tmp/osgk-live-*` root remains; `~/.pi/agent/trust.json` sha256 unchanged (`78c14257…344afd`).

## 6. Withdraw D5 after Change Review round 3 (D7)

- 6.1 `paseo.mjs` and `tests/session-handoff.test.mjs` restored to `e6a6fea9` in `execute:` commit `f9d0377c967dbb6c90c34fcecef5d659c9199aec` (only those two files; 2+/5−). `git diff e6a6fea9 -- <both files>` is empty.
- 6.2 Automated Evidence 1 on `f9d0377c` + records, no paid sessions: `openspec validate --strict` valid (`skip_specs` info only, zero deltas); `./osgk-test` 118/118 pass; `git diff --check` clean; diff-stat from `e6a6fea9` outside this change's directory lists only `.agents/skills/osgk-change-execute/SKILL.md` (41+/16−); `## Report every task` at line 25 and both `#report-every-task` links (step 6 and its pause paragraph) resolve.
- 6.3 **Accepted limitation (design D7, owner option 1).** Manual Check 1's pass bar is not met and the owner accepts that. On Sonnet 5.5 at medium reasoning: B (before the fix) posted no per-task lines; A (D1 wording) passed 0/3; A2 (D4 tool-call-anchored wording) passed 0/3, with 4–5 lines per run; A3 (D4 plus the D5 packet line) passed 1/3 (A3/3), and A3/1 and A3/2 skipped the first one or two tasks' lines; D6 (plain `execute fixture-progress` prompt, no packet) posted 5 of 6 required lines, with only the 1.1 start missing. Compliance therefore improved from none to partial, but reporting is not reliable, and the packet line showed no benefit over a plain prompt (one run per arm, so the two cannot be separated). The D5 packet line is withdrawn (6.1); D4's skill wording stays. Making progress reporting independent of the model is left to a follow-up Improvement Capture for v2 `change.execute`. Change Review and Human Acceptance 1 remain pending.

## Human Acceptance 1 and completion

- **Human Acceptance 1:** accepted by the owner, "Approve and complete" (2026-10-28). The acceptance includes the Manual Check 1 limitation in § 6.3.
- **Completion:**
  - A = `ee4859e2`; T = `37cc77d2`; planning base B = `e6a6fea9`.
  - The change is standalone, so no roadmap Status edit was needed.
- **Archive:**
  - Practice archive against T: `passed` (spec combination `passed`).
  - Real archive: `2026-10-28-restore-execute-task-progress-reporting`, `specsUpdated: false` (`skip_specs`).
  - Comparison against the practice result: `passed`.
- **Links:** the change has no repository-relative outbound links, and nothing links to it, so no rewrites were needed.
- **Strategic follow-up:** none in the roadmap. The owner was offered a follow-up Improvement Capture for model-independent progress reporting in v2 `change.execute`.
