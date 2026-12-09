# The kit's own tests run within the limits its guide already sets

## Why
The kit's check takes 6 to 8 minutes on every change, against its guide's 3 minutes and 1 minute per file; six files are over. Most of the time is the same scratch repository rebuilt for each test, real waits, and cases that only check wording.

## Contributes to
- review: the check the delivery review runs is short again, so a change is not held up waiting for it.
- Objective: Cost and Owner's time: every change pays the check, so a shorter one saves on every change (priority 1).

## What changes
- A costly starting state is built once per run and copied for each test, instead of rebuilt each time.
- Tests no longer wait on the real clock.
- Tests that only check the exact wording of cards or messages, and cases that repeat another's proof, are removed; every behaviour that had a test still has one.
- The settings and the testing guide give the same time limits.
- Files whose tests truly need real merges and clones, and still exceed their limit, are put to you with their times: trim them, or allow them over the limit.

## Why this is the least
It changes only test helpers and tests, not the kit's code; a smaller version (one file) would leave the check over its limit.

## You will see
- The report of this change gives the check's time and each file's time against the limits.
- A list of the tests removed and, for each, the test that still covers its behaviour.

## Not included
- Reworking the kit's code so tests run in memory: the item `kit-logic-testable-in-memory`.
- New rules or checks for how tests are written: the item `small-tests-by-default`.
- Test suites of hosted projects.

## Depends on
none

## Capability: review
No requirement changes: only the kit's own tests, their helpers and its testing guide change.

## Follow-ups taken up
- case-tests-pin-prose-headings-of-rules-t-20261207
- the-project-s-check-ran-long-in-plan-sim-20261209
- the-project-s-check-ran-long-in-plan-gen-20261209
- the-project-s-check-ran-long-in-plan-mov-20261208
- the-project-s-check-ran-long-in-plan-car-20261208
- proof-node-test-tests-govkit-action-corr-20261209
- proof-node-test-tests-govkit-test-mjs-of-20261208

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
- summary: The kit's own tests run within the limits its guide already sets
- status: wanted
- note:
