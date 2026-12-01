Supporting draft for `docs/testing.md`: a new section "## Kit check limits and the changed-files run", inserted before "## Test-run budget (interim guardrails)", plus a section replacement of rule 1 of the interim guardrails. Task 5.1 applies it.

--- new section ---

## Kit check limits and the changed-files run

The kit's own checkers (`.openspec-kit/bin/check-*.mjs`) run through
`node .openspec-kit/bin/check-all.mjs`. Two files beside it control them:

- `.openspec-kit/bin/check-map.json` maps kit files to the check groups that
  cover them. An entry names groups (`"complete:3,7"`) or a whole checker
  (`"records"`).
- `.openspec-kit/bin/check-limits.json` gives every group a budget in seconds,
  and the full run a budget. Each timeout is twice its budget.

### While you work: the changed-files run

Run `node .openspec-kit/bin/check-all.mjs --changed`. It compares your working
tree with the default branch's merge base and runs only the groups that cover
what changed, in parallel. Add `--list` to see the selection without running
it.

It runs more than the map says when it cannot be sure:

- a changed kit file with no map entry runs every checker;
- a change to `check-all.mjs`, the map, the limits list or `check-lib/` runs
  every checker.

When you add a check group or a kit file, add its map entry and its limits
entry in the same change.

### Limits

- A group over its budget but within its timeout is reported, not failed.
- A group over its timeout is stopped, and the run fails and names it.
- A group with no limits entry fails the run.
- The full run has its own budget and timeout.

Limits only go down. The static check (`node scripts/test-rules.mjs --check`)
reports `check-ratchet` when a change raises a budget above its value at the
default branch's merge base. Raising
one needs the owner's yes, recorded in the change that raises it. Adding an
entry for a new group, lowering a budget or removing a removed group's entry
passes.

### The full run

The full run (`check-all.mjs` with no selection) happens once, in the
pre-integration check at completion ("Pre-integration check selection",
below). No plan or session needs it during development.

--- replacement for interim rule 1 ---

1. **Targeted runs only.** Each task names the checkers or test groups that
   cover its files, and runs those once after its edit. For the kit's own
   checks that is `node .openspec-kit/bin/check-all.mjs --changed`. A failure
   is fixed, then only those checks are rerun. Never rerun a failure to see if
   it passes. No plan or session requires a full run of every checker.
