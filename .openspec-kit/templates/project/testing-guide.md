<!-- The shape of a project's testing guide under rule `verification.testing-standard` (change testing-standard, 2026-12-03). Replace each instruction line with the project's own content and numbers, measured on the machine it names. Keep the sections of the project's level and of the levels below it, and leave out the rest. Where the project's runner or a check enforces an item, name it. -->

# Testing guide

## Level

<Start, Growing or Large. Above Start: the owner's decision that set it, with the change and the measurement it rests on.>

## Every level

- **Sizes.** <What makes a test small (in-process), medium (local processes, temporary folders or repositories) and large (network, real services, a whole system), in this project's terms, and how a test's size is seen.>
- **Lanes.** <The everyday run every change runs, and the slow lane: what each runs, how each is started, and who starts the slow lane.>
- **Budgets and timeouts.** <Each size's budget per test and each lane's budget, and each timeout: about twice its budget, or a floor for each size if that is higher. What the runner's timeout bounds: one test, or a whole file.>
- **Time target.** <The everyday run's time target, run on the lowest runtime version the project supports.>
- **Failure reporting.** <The test command, and how it names each failure in its last output lines and prints the path of its full log.>
- **Limits list.** <The checked-in list of each test or file allowed over a default, with its measured limit and the reason, including each long test the owner allowed.>
- **Quarantine.** <How this project's runner skips a flaky test.>

## Growing

- **Time classes.** <The time classes this project uses within each size and their bounds; a test over its size's budget is long.>
- **Limits check.** <The check that compares the limits list with the merge base.>
- **Tests by changed path.** <What each kind of changed path must prove and which tests cover it; what runs for a path no test is mapped to; the sample of real changes that proved the selection, or "not yet proven".>
- **Lane time.** <Where each run prints its lane time, and where the trend is kept.>
- **Slow-lane record.** <Only when the project has large tests: where each slow-lane run records its commit, result, duration, machine and known failures; when it runs, and before each release when the project has a release process; who turns a failed run into a follow-up.>
- **Cost review.** <The threshold above which the delivery review does a cost review of a test.>
- **Changed lines.** <How the delivery review sees the changed lines no test runs, or "not yet measured".>

## Large

- **Processor-time budgets.** <Each suite's budget in processor seconds, its measured noise, and whether it blocks or only reports.>
- **Reference machine.** <The machine lane timings are judged on.>
- **Size enforcement.** <How the runner enforces sizes mechanically.>
