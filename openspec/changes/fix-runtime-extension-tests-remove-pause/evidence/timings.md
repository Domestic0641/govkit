# Timings (task 5.1)

Baselines (task 0.1): fast tier 14.8 s, integration 52.5 s, both without the paused files.
`pi-extension` 18.1 s alone, `agent-action-runtime` 84.1 s alone.

## After the change (VPS, 4 CPUs)

- `./osgk-test`: `lane: 2.1 s of 15 s budget, 30 s timeout`, passes.
- `./osgk-test --integration`: `lane: 120.2 s of 120 s budget, 240 s timeout (over budget)`, rc 0.
  Over budget only, within the 240 s timeout, which is report-only.

Integration-lane per-file times, from the lane's last run (seconds of test time):

| File | s |
| --- | --- |
| agent-action-runtime | 9.1 |
| -bash | 13.1 |
| -bash-interruption | 8.9 |
| -bash-settings | 10.3 |
| -bash-turns | 13.3 |
| -compaction | 13.1 |
| -confirmation | 12.7 |
| -failures | 11.1 |
| -history | 9.7 |
| -overflow | 10.2 |
| -routing | 8.5 |
| -targets | 6.3 |
| pi-extension | 1.0 |
| pi-extension-delivery | 6.0 |
| pi-extension-recovery | 7.4 |
| pi-extension-restoration | 8.5 |
| session-handoff | 14.5 |

Alone (node wall time): the action-runtime files 9-13 s; pi-extension files 2.4, 5.4, 6.6, 7.9 s.
Summed file time is about 165 s in the lane against the about 60 s target for the two original files
(about 84 s + 18 s alone). Lane share of the two original files: lane 120.2 s versus the 52.5 s baseline,
so they now account for about 68 s of it.

Tier moves: `session-handoff` fast to integration (fast tier now 2.1 s against the 15 s budget); the two
original files and their splits entered the integration tier. The lane is 0.2 s over its 120 s budget:
reported for Human Acceptance, as in the 3a/3b precedent.
