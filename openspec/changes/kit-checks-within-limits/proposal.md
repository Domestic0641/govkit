## Why

Changing the kit is slow because its own checks are slow and have no limits. The checkers in `.openspec-kit/bin/check-*.mjs` take about 1,460 s of work across 124 groups (about 6 minutes on this 4-CPU host); `check-complete` alone is 825 s. During work the interim rules allow only "targeted" runs, but a target is a whole checker, so one-line fixes still cost about 3 minutes per run (session 01a22eb3 spent about 18 of its 61 minutes in six `check-actions` runs). The `tests/` suite is under budgets and timeouts; the checkers are not, so nothing stops them growing.

## What Changes

- A changed-files run of the checkers: from the changed files it selects the check groups that cover them and runs only those, in parallel. A changed file it cannot map runs its whole checker, so no changed file goes unchecked. The kit's guidance points working agents to it.
- Speed the slowest checkers (`complete`, `session`, `actions`, `interface`) by removing measured overhead (unneeded process starts, repeated git reads, including batching the kit's own git reads in `bin/lib/git-store.mjs` and `bin/lib/records.mjs`, reading the real session folder) without dropping any assertion.
- Put the checkers under declared limits: a budget and timeout per check group and for the full run, measured once at the start of the work and allowed only to go down, as `tests/` already are.
- The full run stays where it is: once, in the completion step's pre-integration check.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `repository-test-limits`: the kit's own checkers get per-group and full-run budgets and timeouts, enforced, which only go down; a changed-files run selects groups with a fallback to the whole checker.

## Impact

- `.openspec-kit/bin/check-*.mjs`, `.openspec-kit/bin/check-all.mjs`, `.openspec-kit/bin/check-lib/`, and the shared test helpers they use.
- `docs/testing.md` (test rules and the interim test-run budget), `.openspec-kit/docs/changing-the-kit.md`, the guidance in `.openspec-kit/framework.md` for the tests entry before `tasks done`.
- `.openspec-kit/bin/lib/git-store.mjs`, `lib/records.mjs` and their callers: git reads batched.
- No change to what the kit's commands do for a project; they only get faster.
