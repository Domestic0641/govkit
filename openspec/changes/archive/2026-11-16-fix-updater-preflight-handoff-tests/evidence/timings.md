# Timings (task 5.1)

Same host as `profile.md` (4-core Linux). Each file alone:
`node --import ./tests/support/git-isolation.mjs --test --test-reporter=spec <file>`.

| File | Tests | Before (task 0.1) | After | Slowest test after |
| --- | --- | --- | --- | --- |
| `tests/osgk-updater.test.mjs` | 37 | 32.5 s | 9.3 s | 5.6 s |
| `tests/openspec-preflight.test.mjs` | 36 | 24.8 s | 6.2 s | 0.7 s |
| `tests/session-handoff.test.mjs` | 139 | 13.5 s | 13.5 s | 1.3 s |
| **Sum** | 212 | **70.8 s** | **29.0 s** | |

Summed file time 29.0 s against the target of about 40 s: met. Every test is
under 10 s and every file under 60 s; no `TEST_LIMITS` entry was added.

## Lane lines (wall-clock reported per entry point; no target)

| Entry point | Before (paused files skipped) | After |
| --- | --- | --- |
| `./osgk-test` | `lane: 2.1 s of 300 s budget` (wall 2.2 s) | `lane: 14.1 s of 300 s budget` (wall 14.2 s); `tests/session-handoff.test.mjs: 13.0 s of 60 s` |
| `./osgk-test --integration` | `lane: 45.3 s of 300 s budget` (wall 45.4 s) | `lane: 51.9 s of 300 s budget` (wall 52.0 s); `osgk-updater` 9.5 s, `openspec-preflight` 6.8 s |

Both runs exit 0 and print no over-budget line for these files. The lane rise
is the three files now run (14.1 s and 51.9 s) and is set by Item 3c's new
limits, not by this change.
