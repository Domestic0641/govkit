# Timings (task 5.1)

Two measurements follow: the current one after Change Review round 1 correction (owner decision (a),
2026-11-16), then the first delivery's, kept as history.

Baselines (task 0.1): fast tier 14.8 s, integration 52.5 s, both without the paused files.
`pi-extension` 18.1 s alone, `agent-action-runtime` 84.1 s alone.

## Current: after correction round 1 (VPS, 4 CPUs, Linux, Node 22.23)

- `./osgk-test`: `lane: 2.1 s of 15 s budget, 30 s timeout`, passes, no over-budget line.
- `./osgk-test --integration`: `lane: 118.1 s of 120 s budget, 240 s timeout`, passes, no over-budget line
  (first delivery: 120.2 s, over budget).

Files alone (wall clock, `node --test` of one file; all pass):

| File | Alone s | In the integration lane s |
| --- | --- | --- |
| agent-action-runtime | 9.1 | 9.9 |
| -bash | 9.6 | 10.1 |
| -bash-interruption | 8.0 | 6.6 |
| -bash-settings | 7.5 | 6.2 |
| -bash-turns | 8.9 | 9.0 |
| -compaction | 7.2 | 7.0 |
| -confirmation | 8.9 | 8.9 |
| -failures | 9.3 | 9.7 |
| -history | 8.9 | 10.3 |
| -overflow | 8.5 | 8.5 |
| -routing | 8.4 | 8.9 |
| -targets | 6.7 | 7.4 |
| pi-extension | 2.4 | 2.4 |
| pi-extension-delivery | 5.3 | 6.7 |
| pi-extension-recovery | 6.4 | 8.3 |
| pi-extension-restoration | 8.0 | 9.6 |

- Summed file time alone: about 123 s (first delivery: about 130 s node time); in the lane: 129.5 s
  (first delivery: about 165 s lane time), against about 60 s targeted for the two original files
  (84.1 s + 18.1 s = 102.2 s alone at the task 0.1 baseline). Not met.
- Lane share, as the design states it: lane 118.1 s minus the 52.5 s baseline = 65.6 s, of which
  `session-handoff` (moved from the fast tier, 14.1 s in this lane) is a separate line, leaving about 51.5 s
  for the two original files and their splits. This is under the 60 s target; it is shorter than the summed
  file time because files run in parallel on 4 CPUs.
- Slowest single test is under 10 s in every file; no file is near the 60 s per-file limit.

Why the summed file time stays above 60 s: the split into 16 files is what keeps every file under the 20 s
whole-file timeout under lane load, and each of the 12 Pi-fixture files starts in about 2.1 s (Pi SDK import
about 1.2 s) before its first test, about 25 s of the sum. Within the files, the 244 real `./osgk` calls fell
by about 37 in the 15 call-heavy tests and the resume test (per-test assessment in `profile.md`); the rest are claim steps. A
further cut would need a faster `confirm-frame` or fewer, larger files, both outside this change.

Tier moves (unchanged): `session-handoff` fast to integration (fast tier 2.1 s against 15 s); the two original
files and their splits entered the integration tier.

## First delivery (history; superseded by the figures above)

Measured at the first delivery (`7561c4b86`).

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
