# Break circular imports across govkit library modules and guard acyclicity

## Why
Circular imports across the kit's library modules tie low-level storage to high-level commands and make routine edits risky. Nothing in the test suite currently stops new import cycles from being added.

## Contributes to
- review: Enforces the code-design standard's one-way import invariant mechanically in the project's structural checks.
- Objective: Self-improvement — leaves the kit's codebase cleaner, safer to change, and mechanically guarded against regressions.

## What changes
- Every library module imports only lower-layer modules, with zero circular dependency chains.
- Shared read-only plan-state queries and duplicated draft-file patterns live in single lower-layer owners instead of being re-exported through top-level orchestrators.
- A fast structural test fails automatically if any new circular import is introduced in the library.
- Existing CLI behaviour and governance rules remain unchanged.

## Why this is the least
Breaking the cycles and adding the acyclicity guard together is the minimum that both removes the current tangle and prevents it from returning; leaving out the guard would let cycles creep back in.

## You will see
- The structural boundary test suite passes with a new one-way import acyclicity check covering all library modules.
- The full govkit test suite passes with no behaviour changes.

## Not included
- Splitting large single-file orchestrators into smaller modules (handled in `split-oversized-bin-modules`).
- Deduplicating or splitting test files (handled in `deduplicate-test-helpers` and `split-oversized-test-files`).

## Depends on
none

## Capability: review
No requirement changes: aligns the existing library with `review` R11 and enforces the one-way import invariant already required by `code-design.md` Rule 5.

## Follow-ups taken up
- add-a-one-way-import-acyclicity-structur-20261215
- consolidate-the-draft-file-regex-current-20261215
- the-draft-file-filename-regex-is-defined-20261215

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
- summary: Break circular imports across govkit library modules and guard acyclicity
- status: wanted


