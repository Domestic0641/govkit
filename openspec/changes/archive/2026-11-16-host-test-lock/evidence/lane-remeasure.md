# Quiet-host lane re-measure (2026-11-16)

- **Date:** 2026-11-16, run ended about 17:58 UTC.
- **Command:** `./osgk-test --integration` (exit 0; no lock wait).
- **Load average before start:** 0.92 / 1.72 / 1.44 (1, 5, 15 min). The 1-minute value was below 1 and falling after earlier runs, so the host was quiet by the task's test, though the 5-minute average was still 1.72.
- **Lane:** 120.2 s of the 120 s budget (reported "over budget"; the 240 s timeout was not reached). An earlier run in this change at load 2.36 gave 110.0 s.
- **Load average after the run:** 4.01 / 2.78 / 1.87 (the run itself raised it).

## Follow-up for the roadmap

The serialised lane is not below about 100 s on this host (110–120 s measured). Reported only; budgets are not changed here. Runs vary by about 10 s, so a single measurement does not decide whether the 120 s budget needs review under roadmap `test-suite-standards`.
