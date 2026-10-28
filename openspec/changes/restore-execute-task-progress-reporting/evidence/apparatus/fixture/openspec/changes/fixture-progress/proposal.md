## Why

The `greet` helper does not exist yet, and callers want a small, tested function that returns a greeting.

## What Changes

- Add `src/greet.mjs` exporting `greet(name)`, which returns `Hello, <name>!`.
- Add `tests/greet.test.mjs` covering it.
- Add `docs/greet.md` with a one-line usage note.

## Capabilities

### Modified Capabilities

None. This is a small standalone helper.

## Impact

One new module, one test file and one doc file.

## Evidence and Acceptance Plan

**Automated Evidence 1.** `node --test tests/greet.test.mjs` passes after task 1.2.
