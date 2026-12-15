# Deduplicate govkit test stubs, repository fixtures, and shared helpers

## Why
Fake CLI and HTTP stubs, git repository setup helpers, and refusal assertions are reimplemented across many test files instead of sharing one owner. Updating a contract or fixture requires lockstep edits in multiple places.

## Contributes to
- review: Aligns the test suite with the code-design and testing standards' single-owner and copied-repository rules.
- Objective: Cost and Self-improvement — reduces test maintenance overhead and avoids redundant repository initialization.

## What changes
- One shared test helper owns the fake host CLI and local HTTP stub used across launcher, hand-over, and usage tests.
- Tests that need a standard scratch repository reuse the shared cached repository and refusal helpers instead of reimplementing git setup locally.
- Overlapping draft-filling and stage-setup helpers are consolidated with clear, non-conflicting behaviour.
- Unused helper exports and legacy batch-named test files are cleaned up.

## Why this is the least
Consolidating the duplicated stubs and repository helpers first is the minimum needed so splitting oversized test files does not multiply duplicate boilerplate.

## You will see
- Only one shared implementation exists for the fake host CLI stub, HTTP stub, and standard scratch-repo helpers.
- The full govkit test suite passes with unchanged test coverage.

## Not included
- Splitting oversized test files into smaller files (handled in `split-oversized-test-files`).
- Redesigning fast and slow test lanes (remains a separate follow-up).

## Depends on
- untangle-bin-lib-cycles: Untangling library imports first avoids churning test imports twice.

## Capability: review
No requirement changes: aligns test helpers with `review` R10 and R11.

## Follow-ups taken up
none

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
- summary: Deduplicate govkit test stubs, repository fixtures, and shared helpers
- status: wanted


