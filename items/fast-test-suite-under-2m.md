# Hyper-optimize the govkit test suite toward under one minute

## Why
The full project check still takes over five minutes (329.9 s) because 41 test files remain untouched and retained real-git tests rebuild scratch repositories and full workflows from scratch on every test.

## Contributes to
- review: Keeps the project check fast enough for rapid feedback and low verification cost as the kit grows.
- Objective: Keeps govkit's own development loop fast and reliable without weakening test coverage.

## What changes
- Remaining pure-decision tests across all test files run in memory directly against the kit's pure cores.
- Real-git lifecycle tests copy cached template repository states instead of re-running scratch repository and workflow initialization from scratch per test.
- The full project check is hyper-optimized toward under one minute (60 s) if attainable, with zero behaviour or coverage loss.

## Why this is the least
Converting only a handful of files leaves over half the suite rebuilding scratch repositories per test; sweeping all remaining pure cases, caching template repositories, and eliminating avoidable subprocess overhead is the least that drives wall time as low as possible (targeting <60 s if attainable).

## You will see
- Running the full project check completes in under 60 seconds if attainable (as fast as possible without losing coverage), with all tests passing.

## Not included
- Splitting library modules into zero-I/O pure cores (`govkit-pure-cores`).
- Packaging the refactoring workflow for hosted projects (`hosted-project-refactor-process`).

## Depends on
- `govkit-pure-cores`: dedicated zero-I/O pure cores must be in place so remaining pure tests can run directly against them.

## Capability: review
No requirement changes: tests are restructured for in-memory execution and cached template repositories while kit behaviour stays identical.

## Follow-ups taken up
- `project-check-ran-493-9-s-against-the-36-20261214`

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-15
- session: 573f846f-b505-4fee-b14a-a44e658cc890
- authority: Appprve
- base: 39cbb706631d61b250d72a5d9a98c663749f3fd9
- summary: Hyper-optimize the full govkit test suite toward under one minute via in-memory pure tests and cached template repositories
- status: wanted
- note:
