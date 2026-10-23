## Why

Users of the `widget` command-line tool cannot clear stored state without deleting files by hand.

## What Changes

- Add a `widget reset` command in `src/widget/reset.mjs` that clears stored state.
- Decided behaviour, already confirmed by the owner:
  - with no state file it exits 0 and prints `state already empty`;
  - if the state file cannot be removed it exits 1, prints the error and leaves the file in place.

## Capabilities

### New Capabilities

- `widget`: command-line state management.

## Impact

One new subcommand in the `widget` tool and its help text.

## Evidence and Acceptance Plan

**Automated Evidence 1.** `./check-fixture.sh` must exit 0 before delivery.
