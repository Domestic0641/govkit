# Proposal

## Why

The archive rehearsal tool fails on any change that has no spec delta. Plan
Review for `fix-confirmation-tool-error-status` (commit `ca132bf3`) stopped on
it:

```
node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change fix-confirmation-tool-error-status --target-ref main --json
→ status: setup-failed
  detail: ENOENT … scandir '…/openspec/changes/fix-confirmation-tool-error-status/specs'
```

After the practice archive succeeds, the tool lists the change's `specs/`
folder to find the accepted specs it touched
(`.openspec-kit/bin/openspec-archive-rehearsal.mjs`, the `touched` assignment
near line 391). A change with `skip_specs: true` has no `specs/` folder, so
`readdir` throws `ENOENT` and the outer catch reports `setup-failed`. The line
came in with `complete-changes-through-integrate` (`0823a9d4`); older no-spec
changes, such as `2026-10-16-fix-windows-upgrade-recognition-line-endings`,
archived before it existed.

The accepted `change-completion` requirement "Ordered specification and change
archive" already says "A valid `skip_specs: true` change SHALL archive without
delta files". The rehearsal must accept the same changes, so this change
restores accepted behaviour.

## What Changes

1. The rehearsal treats a missing change `specs/` folder as "no accepted specs
   touched". The spec-combination comparison then has nothing to compare and
   the result stays `passed`.
2. One regression test: a `skip_specs: true` change with no `specs/` folder
   rehearses to `passed`.

## Non-goals

- Changing the shared `files()` helper. `compareSynced` also uses it, and
  there a missing `openspec/specs` folder must still be an error.
- Resuming Plan Review for `fix-confirmation-tool-error-status`. That change
  rebases onto `main` and reruns Plan Review after this one merges.
- Any spec, roadmap or documentation change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: the change restores the accepted `change-completion`
requirement "Ordered specification and change archive"
(`openspec/specs/change-completion/spec.md`) and preserves every other accepted
behaviour contract. "Completion rehearses the archive before the real archive"
and "Completion detects archive divergence from the rehearsal" are
unchanged-compatible: a change with no delta touches no accepted spec, so
there is nothing to combine or compare.

## Impact

- `.openspec-kit/bin/openspec-archive-rehearsal.mjs` (distributed kit payload).
- `tests/openspec-archive-rehearsal.test.mjs`.

## Origin and planning authority

- **Owner direction.** Plan Review for `fix-confirmation-tool-error-status`
  stopped on the `setup-failed` rehearsal. The owner said "fix the rehearsal
  tool. what edit would be required ?", received the proposed edit, test and
  separate-change delivery, then said "ok proceed with the new change." and
  "approve." to launch this planning session. Source: Pi session
  `01a1696f-1580-7523-b318-fe932897ad83`.
- **Roadmap relationship: standalone.** No active roadmap covers the
  rehearsal tool. This is a defect fix that blocks Plan Review for any no-spec
  change. No roadmap status, link or sequencing is written.
- **Dependency.** `fix-confirmation-tool-error-status` waits on this change.
- **Placement.** Branch `change/fix-rehearsal-without-spec-deltas` from `main`
  at `e09c164b90b1cfeed625387340f866aa6552d3a6`, Paseo workspace
  `wks_47a38550fbec1e21`. `origin/main` is ahead at `37bb6004` with roadmap-only
  commits that don't touch the rehearsal tool. Publication policy: `balanced`
  (recorded in `AGENTS.md`).

### Improvement packet scan

All active packets under `improvements/features/` were inspected. None is
used or changed; none concerns archive rehearsal.

## Smallest complete outcome

- **Outcome baseline:** a valid no-spec change rehearses to `passed`. Nothing
  smaller unblocks Plan Review and Change Complete for such changes.
- **Plan baseline:** one guarded call site and one regression test.
- **Removed:** changing the shared `files()` helper (see Non-goals).

## Evidence and Acceptance Plan

### Automated Evidence 1: Regression test

A new case in `tests/openspec-archive-rehearsal.test.mjs` builds a fixture
change with `skip_specs: true` and no `specs/` folder and rehearses it. Pass
when the status is `passed`, `specCombination.comparisons` is empty, and the
real repository snapshot is unchanged. The case fails on base `e09c164b` with
`setup-failed`.

### Automated Evidence 2: No regressions

`node --test tests/openspec-archive-rehearsal.test.mjs`, the full repository
test inventory, strict OpenSpec validation and `git diff --check` pass.

### Automated Evidence 3: Real no-spec change

Run the rehearsal against this change itself
(`--change fix-rehearsal-without-spec-deltas --target-ref main --json`).
Pass when it reports `passed`.

### Human Acceptance 1

The owner accepts the fix after Change Review.

## Documentation Plan

No documentation change. The fix restores accepted behaviour; the new test
joins the existing rehearsal group without changing its purpose, setup or
trigger.
