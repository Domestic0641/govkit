# New tests are small by default; the check flags those that aren't

## Why
The testing standard already asks for small tests, but nothing checks it, it says nothing about how code should be shaped so a small test is possible, and agents copy the nearest existing test. So every change adds slow tests, here and in projects like dagster-etl.

## Contributes to
- review: the delivery check reports what each test file costs, so a slow new test is seen and settled at review instead of later.
- Objective: Self-improvement and Cost: test suites stay proportional in every project on the kit (priority 1).

## What changes
- The delivery check reports each test file's time against its limit, where the project's test runner gives it, and the report to you shows how much time the change added or saved.
- A new or changed test file over its limit is a point the reviewer must settle, not only a note for later.
- The testing standard gains three short rules: a decision that can be a plain function is one, with file, git and clock work kept at the edge; a test does not sleep on the real clock; a test that needs a real repository or service says why. Wording that repeats them is removed, so the standard does not grow on balance.
- Agents get a working example and a helper to copy for the cheap kind of test.

## Why this is the least
The evidence says agents follow a check far more reliably than prose, and a short rule only for what needs judgment; three rules plus one report is the fewest that covers speed, structure and setup.

## You will see
- In the report of a change: the check's time, the seconds added or saved, and any file over its limit.
- The testing standard no longer than before, with the three rules in it.

## Not included
- Failing or stopping a change for being over a time limit: it is settled at review.
- Choosing tests by which files changed, or new test lanes.
- Reworking existing code or tests to the new rules: the items `kit-suite-within-budget` and `kit-logic-testable-in-memory`.
- Code-quality rules beyond what makes tests small (size of files, layering).

## Depends on
- `kit-suite-within-budget`: the kit's limits are agreed and met first, so the new report starts from a clean baseline.

## Capability: review

### Added requirements

#### Requirement: The delivery check shows what the tests cost
The delivery check reports the project's check time and each test file over its limit, and a new or changed test file over its limit is settled at review.

##### Scenario: Each file is timed
- WHEN the project's check runs at a delivery and the project's test runner reports each file's time
- THEN the record gives each file over its limit with its time, and the check's time against the project's target

##### Scenario: The change's cost is shown
- WHEN the owner is asked to accept a change or is given the report of simple work
- THEN the text shows the check's time and how many seconds the change added or saved against the default branch

##### Scenario: A new test file over its limit
- WHEN a test file the change added or changed is over its limit
- THEN it is a finding of the delivery review, settled by trimming it or by the owner allowing it

##### Scenario: An old file over its limit
- WHEN a file the change did not touch is over its limit
- THEN the change is not held for it, and a follow-up is offered naming the file and its time

##### Scenario: No times reported
- WHEN the project's test runner gives no time per file, or the project sets no limit
- THEN the check's whole time is reported against its expected time, as today

## Follow-ups taken up
- the-testing-standard-is-distilled-what-t-20261207
- the-everyday-test-run-was-over-its-180-s-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-09
- session: 01a258ea-2891-7389-a047-b58d16c08701
- authority: Yes and keep the follow ups
- base: 029ea74bff23c4ea103f13c53d1ad148a2141c1f
- summary: New tests are small by default, and the check shows when they are not
- status: wanted
- note:
