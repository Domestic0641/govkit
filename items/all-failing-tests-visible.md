# Show every failing test across delivery, merge, and release checks

## Why
When a project or release check fails, the kit prints only the tail of the log, hiding earlier failures and forcing multiple seven-minute full-suite rounds to discover them one by one. Normal delivery-review starts also omit when the background check will next be read.

## Contributes to
- review: makes every failing test visible in one mechanical check run instead of hiding earlier failures behind tail truncation.
- distribution: gives release checks the same full failing-test visibility as delivery and merge checks.
- sessions: shows when a background delivery check will next be read at the normal delivery-review entry point.
- Objective: Cost and Owner's time: stops multi-round convergence loops caused by hidden test failures and stale prose test pins.

## What changes
- Delivery, merge, and release checks report every failing test name with its file and first diagnostic lines across both supported test output formats, rather than truncating to the tail of the log.
- Incomplete, truncated, or unrecognised check output is explicitly flagged instead of presented as a complete failure list.
- Starting a delivery review prints when the background check will next be read, matching the explicit check-status command.
- The stale exact-prose regex test pin left from trimming record templates is relaxed to check structure instead of wording.
- Reusing a passed background delivery check populates `code`, `onto`, and `inputs` from the published check so `route delivery-review passed` does not refuse.

## Why this is the least
Fixing failing-test visibility across delivery, merge, and release checks together with the adjacent wake-time notice and stale prose pin immediately ends one-by-one convergence loops without waiting for the larger verification-integrity overhaul.

## You will see
- A failing delivery, merge, or release check with multiple failures across several files listing every failing test name and diagnostic in one run.
- Starting a delivery review while a background check is running showing when the next check read is scheduled.
- The project test suite passing with the relaxed template-record structure test.
- Reusing a passed background delivery check populating `code`, `onto`, and `inputs` without refusing delivery-review pass.

## Not included
- The remaining verification-integrity blind spots (proof-expectation parsing, cumulative correction reuse, review overlap, and real-topology live trials), which stay in `verification-integrity`.
- Execution-findings round counting, which is already being fixed in `simple-revision-no-extra-stop`.
- Refactoring test suites to run in memory, which stays in `kit-logic-testable-in-memory`.

## Depends on
none

## Capability: review
No requirement changes: enforces the existing `review` R4 scenario "All failures remain visible" in mechanical delivery and merge checks and relaxes one stale test assertion.

## Capability: distribution
No requirement changes: applies the same full failing-test reporting to the existing release check under `distribution` R1.

## Capability: sessions
No requirement changes: aligns the normal delivery-review start notice with the existing background check wake-time output.

## Follow-ups taken up
- show-all-failing-test-names-in-the-mecha-20261214
- the-normal-delivery-review-start-should-20261214
- relax-the-exact-prose-regex-pin-in-tests-20261214
- populate-code-onto-and-inputs-on-reused-20261214

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-14
- session: 56692bf1-5ca7-42f0-b138-62f3b1989c37
- authority: yes
- base: f19a118115f975788d2858e39984081072148350
- summary: Show every failing test across delivery, merge, and release checks and print delivery-check wake time on normal start
- status: wanted
- note:
