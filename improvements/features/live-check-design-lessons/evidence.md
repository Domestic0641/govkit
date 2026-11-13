# Evidence: live-check design lessons

Sources are in
`openspec/changes/archive/2026-11-09-reduce-session-launch-friction/`.
Raw transcripts were host-local and are not cited.

| Lesson | Source | Observation |
| --- | --- | --- |
| 1 Model role in plan | `findings.md` round 3, CR3-1 | The evidence plan named `claude-bridge/claude-opus-5-5` / `low` instead of the `live-check` role. |
| 2 Prompt as first owner message | `findings.md` round 4, CR4-1, CR4-2; `evidence.md` tasks 6.2-6.3 | Agents started with `start --work` read the prompt as an approved task; S1 executed the fixture change itself and S2-S3 were invalid. |
| 3 Clean environment | `evidence.md` task 6.4, apparatus defects pass 1 | The Pi process inherited `PASEO_AGENT_ID`, `PASEO_AGENT_CWD` and `OSGK_*`; agents found the plan and apparatus. Fixed with `env -i`. Task 6.1 also notes the source-session paragraph exposed the canonical path. |
| 4 Apparatus dry run | `evidence.md` task 6.4, passes 1-3 | Wrong workspace kind, stale colliding project names, two workspaces with one title. Each invalidated runs. |
| 5 Fixture premise | `evidence.md` task 6.4, S2; `findings.md` round 5 | The agent asked instead of launching because the fixture had nothing to list; C2 not shown live. |
| 6 First logged launch | `evidence.md` task 6.4, S1 after and S3 after | The shim's refusal made outcomes `ambiguous`; the verdict came from the first logged `run`. |
| 7 Reproducibility first | `evidence.md` task 6.4, S1 before; `findings.md` round 4 | C1 base not reproduced; C7 base not reproduced. |
| 8 Apparatus-invalid reruns | `evidence.md` task 6.4 | Three passes of invalid runs were kept and recorded, outside the failed-run no-retry rule. |
| 9 Unchanged-surface failure | `findings.md` round 4, CR4-3 | S4 after failed from a misreading of an unchanged standard; a single run was inconclusive. |
| 10 Keep transcripts | `findings.md` round 4; `evidence.md` task 6.4 | Review relied on transcripts in `/tmp/lc/out/` and `/tmp/lc2/`, outside the records. |
| 11 Paseo cleanup | `evidence.md` task 6.4, cleanup and apparatus defects pass 2 | "Paseo project records for the scratch names remain on the host"; stale `lc2-s1-*` records made the helper refuse `ambiguous-project-name`. |

## Downstream change lessons

Sources are in a downstream project's change `add-approved-job-runs-and-ledger`
(`findings.md`, `evidence.md` and `plan-review.md`), cited by section label.
Host paths and transcripts are not cited.

| Lesson | Source | Observation |
| --- | --- | --- |
| 1 Child-session models | `findings.md` RF1; `plan-review.md` round 6 | A test reviewer ran on Opus medium, outside the approved roles; the run was kept with an owner-approved exception. |
| 5 Gates accept pre-approval state | `evidence.md` 8.2 runs 3-4 | The plan reviewer failed a plan holding a unit for an owner decision; setup, not the behaviour, failed. |
| 9 Environment noise | `evidence.md` 11.7, 11.8; `findings.md` N6 | A millisecond timing band failed on tiny synthetic tables and caused escalations. |
| 12 Owner replies | `evidence.md` "Escalation to Plan Review (task 8.2)" | Scripted replies needed `paseo send`, which agents may not use; a split into two sessions was improvised. |
| 13 Real launches | `evidence.md` 8.2, 11.7 cleanup notes | Launching was under test, so real sessions ran and had to be stopped by hand. |
| 14 Proof point | `findings.md` CR-7; `evidence.md` 11.8 | The end-of-job criterion named a session that stopped at the briefing; an extra check was needed. |
| 15 Fixes inside a budget | `evidence.md` 8.2 runs 3-4, 11.7, 11.7a | Skill fixes after failed runs used up two three-run budgets and led to escalations. |
| 16 Run limits | `evidence.md` 11.7 run 2 | An agent polled in its own loop for 20 minutes after its review had failed. |

Lessons 17-19 come from the change `test-sonnet-progress-reporting-mechanisms`
(2026-11-12), in `openspec/changes/test-sonnet-progress-reporting-mechanisms/`
until it is archived.

| Lesson | Source | Observation |
| --- | --- | --- |
| 17 Proportionate route | `design.md` § Evidence design; `proposal.md` § Origin | The owner asked for "a very light change". The plan still built a fixture, scratch repositories, a scoring script and a control arm, following "Realistic design". Watching the real executor on the change branch would have answered the same question. |
| 18 Decidability check | `plan-review.md` round 1, F3; `evidence.md` 2.1-2.2 | 1 control run against 3 candidate runs, with an extra commit in the control. Plan Review accepted the difference as a limitation. After one run per arm both scored 3 of 6 lines; 4 of 5 paid sessions were used and the question stayed open. |
| 19 Pre-integration gate | `evidence.md` 1.3, 2.2 | `./osgk-test` passed at the candidate commit, but its skill link broke `tests/osgk-release-bundle.test.mjs`, which the executor's pre-integration check runs. That failure ended the candidate run before its Change Review handoff. |

Lessons 20-25 come from the dagster-etl change `simplify-etl-change-to-toolkit`
(2026-11-13), in that repository's
`openspec/changes/simplify-etl-change-to-toolkit/` until it is archived.

| Lesson | Source | Observation |
| --- | --- | --- |
| 20 Spend ladder | `evidence.md` § Change Review round 1; `proof/report.md` | The first live run was the full six-job batch (1.46 h, paid). No dry run or single-job probe came first. Run 2 was replanned as preflight, rehearsal, one-job probe, then one full run (`design.md` D14). |
| 21 Plan Review proportion | `plan-review.md` round 1, F1-F10 | Every round 1 finding added apparatus: integrity hashes, a disclosure scan, message-count criteria, a no-op launch, session records. No finding asked for a cheaper first failure, and no Proof Method Gate was recorded. |
| 22 Measured sources | `findings.md` RF3 | The no-owner-contact criterion read a windowed session log, so it was unverifiable. The fault criterion read copied input paths, so it could not pass. The checker had only run on hand-made records. |
| 23 Setup versus counted run | `findings.md` RF2, owner decision after round 1 | Three planted faults never reached a frozen plan, so the proof was invalid for criterion 4, but it was scored as a failure under a no-fix-round rule. Continuing needed an owner override. |
| 24 Early real use | `tasks.md` sections 1-10 | The proof was the last task, after all 30 implementation tasks. Toolkit defects found by the run (RF4) would have shown on one real job early. |
| 25 Trust through openness | `proposal.md` § Proof; `design.md` D10 | The owner's distrust of earlier results was met with hidden fault files, hashes and scans, which added more places for the proof to break. |
