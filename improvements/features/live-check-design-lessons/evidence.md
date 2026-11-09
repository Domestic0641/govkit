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
