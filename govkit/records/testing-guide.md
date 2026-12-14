<!-- Copy this template to make a project testing guide; terms and level rules are in `govkit/standards/test-operations.md` and `govkit/standards/testing.md`. Replace each placeholder with this project's measured values, keep only the project's level and below, and name any runner or check that enforces an item. -->

# Testing guide

## Level

<`check.level` value; above Start: the owner's decision, change, and measurement.>

## Every level

- **Sizes.** <Small, medium, and large in this project's terms, and how size is seen.>
- **Lanes.** <What the everyday and slow lanes run, how each starts, and who runs the slow lane.>
- **Budgets and timeouts.** <Per-test and per-lane budgets and timeouts, and whether timeouts bound a test or file.>
- **Time target.** <Everyday run time target on the lowest supported runtime.>
- **Failure reporting.** <Test command, failure summary in tail output, and full log path.>
- **Limits list.** <Checked-in exceptions over defaults, with measured limits, reasons, and owner-approved long tests.>
- **Quarantine.** <How the runner skips a flaky test.>

## Growing

- **Time classes.** <Time classes per size and their bounds.>
- **Limits check.** <Check comparing the limits list against the merge base.>
- **Tests by changed path.** <Path-to-test mapping, fallback for unmapped paths, and sample proving it or "not yet proven".>
- **Lane time.** <Where runs print lane time and where the trend is kept.>
- **Slow-lane record.** <If large tests exist: where runs record commit, result, duration, machine, and known failures; cadence; who files follow-ups.>
- **Cost review.** <Threshold above which delivery review does a cost review.>
- **Changed lines.** <How delivery review sees untested changed lines, or "not yet measured".>

## Large

- **Processor-time budgets.** <Per-suite budget in processor seconds, measured noise, and block/report mode.>
- **Reference machine.** <Machine lane timings are judged on.>
- **Size enforcement.** <How the runner enforces sizes mechanically.>
