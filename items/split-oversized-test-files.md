# Split oversized govkit test files into focused unit and integration suites

## Why
Seven test files exceed 850 lines and mix fast pure unit tests with heavy git-repository integration tests, slowing targeted runs and creating tail bottlenecks in parallel execution. Several integration suites also rebuild repeated starting states per test instead of copying cached stages.

## Contributes to
- review: Aligns test files with the testing standard's test-separation and copied-starting-state rules.
- Objective: Cost and Owner's time — reduces full test suite wall-clock time as much as possible while keeping coverage easy to locate.

## What changes
- Full test suite wall-clock time is reduced as much as possible through parallel-friendly file splits, cached starting states, and replacing redundant slow integration tests with fast pure-unit tests.
- Pure in-memory unit tests are separated from git-repository integration tests across the seven largest test files.
- Large multi-feature integration suites are split by domain so each file stays focused and avoids parallel tail bottlenecks.
- Integration tests that repeatedly build the same starting state reuse cached stage copies.
- Total test coverage is preserved with no behaviour changes.

## Why this is the least
Splitting the seven oversized mixed-concern files, replacing redundant slow cases, and caching repeated starting states is the least that drives down full-suite wall-clock time without changing test-lane policy.

## You will see
- Measured full test suite wall-clock time is substantially lower than the pre-refactor baseline, with no oversized mixed-concern test file remaining.
- Pure unit tests run independently without git setup, and the full govkit test suite passes with preserved coverage.

## Not included
- Fast/slow test lane split and path-based test selection (remains a separate follow-up).
- Changes to production library code.

## Depends on
- deduplicate-test-helpers: Shared fixtures and stubs should be consolidated before splitting the files that use them.

## Capability: review
No requirement changes: aligns test file organization and caching with `review` R10 and R11.

## Follow-ups taken up
- the-simple-work-cases-in-complete-merge-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-15
- session: 845bf8ae-a35e-4552-8dcb-85586dbb026b
- authority: Yes
- base: 3445e4a0411600ccc6e3359e4da74f1c069e5556
- summary: Split oversized govkit test files into focused unit and integration suites
- status: wanted


