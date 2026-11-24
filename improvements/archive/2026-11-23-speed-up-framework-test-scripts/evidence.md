# Evidence: openspec-kit2 checker run times

Measured on `main` at `1d78dbb70` on 2026-11-23, on a host with 4 cores. The
four longer scripts ran at the same time, and each group's time is the time
between its result lines. Running them together slows each group a little.

## Whole run

| Measure | Value |
| --- | --- |
| The six scripts one after another (earlier timing) | about 9 min |
| `check-actions`, `check-session`, `check-records` and `check-interface` at once | 296 s |
| CPU for those four | user 283 s, sys 342 s |

## Slowest groups

| Script | Group | Time (s) | Subject |
| --- | --- | --- | --- |
| check-session | 21 | 77.0 | reviewer-dispatch collects |
| check-records | 8 | 72.2 | sequence status replay |
| check-interface | 7 | 57.1 | send, wait, close |
| check-actions | 7 | 47.1 | change.propose's route |
| check-records | 10 | 39.6 | follow-ups |
| check-actions | 14 | 32.6 | the trial: empty Self-check |
| check-actions | 16 | 30.4 | the route kinds |
| check-actions | 26 | 26.1 | plan passed and hold |
| check-records | 13 | 22.2 | ledger query |
| check-interface | 4 | 20.9 | return |
| check-actions | 28 | 19.0 | B2 change.propose and change.write cases |
| check-interface | 2 | 16.4 | start |
| check-actions | 5 | 16.1 | a route |

All the other groups take under 15 s each.
