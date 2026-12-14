# Reuse passing project checks across re-checks, record updates, and merges

## Why
A small change currently runs the seven-minute full test suite multiple times unnecessarily: a short re-check omits the mechanical check so merge re-runs the whole suite, a ledger-only planning commit invalidates the project check key, and a stale active background run cannot be cancelled when new commits land.

## Contributes to
- review: enforces that the project check runs once for unchanged code across in-context re-checks, ledger-only planning updates, and merge.
- sessions: lets a stale owned background check be safely stopped and invalidated when newer inputs or a fresh check are requested.
- Objective: Cost and Owner's time: cuts repeated seven-minute full-suite waits by 50–75% on every change immediately.

## What changes
- An in-context delivery re-check preserves the passing mechanical check in the ledger so completion and merge reuse it instead of re-running the full project check on unchanged code.
- A ledger-only planning commit that does not change the code, plan content, settings, or default branch reuses the existing passing project check instead of invalidating it.
- When a background delivery check is running on stale inputs (or a fresh check is explicitly requested), an owned live run is safely stopped, marked invalidated, and replaced by the new run; unowned or uncertain runs stay blocked.

## Why this is the least
Fixing all three reuse breaks together eliminates the 2–5× redundant full-suite runs on every change without waiting for the larger verification-integrity overhaul or rewriting the test suite.

## You will see
- Completing a change after an in-context delivery re-check merges immediately without re-running the seven-minute project check.
- Updating only a plan's ledger or item records reuses the passing project check on the next delivery review.
- Requesting a delivery check after a new commit (or with `--fresh`) stops a stale owned background run and starts the new check immediately.

## Not included
- Refactoring the test suite to run in memory (stays in `kit-logic-testable-in-memory` after `code-design-and-test-separation-standard`).
- Independent re-review policy, seam-test standards, and live trials (stay in `verification-integrity`).
- Automatic in-place execution and scoped owner waivers (stay in `automatic-in-place`).

## Depends on
none

## Capability: review
No requirement changes: enforces existing `review` R4 scenarios ("The project's check runs once" and "A correction is checked again") across re-check ledger entries and ledger-only planning commits.

## Capability: sessions
No requirement changes: implements safe invalidation of a stale owned background check under existing `sessions` R12 (which already provides for `invalidated` status while preserving exclusive access and ownership rules).

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-14
- session: 56692bf1-5ca7-42f0-b138-62f3b1989c37
- authority: yes
- base: b78335112bd72883623e9343e5f8512263797ce3
- summary: Reuse passing project checks across re-checks, ledger-only updates, and merges, and cancel stale owned background runs
- status: wanted
- note:
