# Design: shared host test lock contract

## Context

`scripts/host-test-lock.mjs` (Item 3e) holds `/tmp/host-test.lock` through a
separate `flock` holder process, writes a holder note, sets
`OSGK_HOST_TEST_LOCK=held` for nested runs, and warns and continues when
`flock` is missing. `runTests` in `scripts/test-rules.mjs` takes it for every
run, after the static check and before the lane timer. Three entry points
call `runTests`: `./osgk-test` (fast tier), `./osgk-test --integration` and
`scripts/pre-integration-check.mjs`. dagster-etl uses the same lock file with
its own rules.

## Decisions

### D1: The rule lives in the Kit standard, as guidance

The rule goes in `.openspec-kit/standards/testing-and-evidence.md`, as a new
subsection right after "Declare a test-suite contract", because every project
on a shared host must follow the same rule for the lock to help. Like the
contract, it is guidance each project enforces with its own runner. The
helper stays outside Kit payload (rejected: shipping it).

### D2: OSGK changes only the fast tier

`runTests({..., hostLock = true})`: when `hostLock` is `false`, `runTests`
does not call `acquireHostTestLock` and the run proceeds exactly as now
otherwise. Only the `./osgk-test` fast tier passes `false`. OSGK's heavy runs
(`--integration`, the pre-integration check) each run the small and medium
groups inside one bounded lane (240 s timeout), so each counts as one bounded
group run and keeps one hold. No per-group lock code (rejected).

To let the test in D3 run without touching `/tmp/host-test.lock`, a
`hostLock` value that is an object is passed to `acquireHostTestLock` as its
options (for example `{lockPath}`); `true` means `{}`. Nothing else uses the
object form.

### D3: Proof of "the fast tier never waits"

One new test in `tests/host-test-lock.test.mjs` (already medium; it uses the
existing `flockSkip` and `withLockPath` helpers):

1. Hold the lock at a temporary `lockPath` with `acquireHostTestLock` (clean
   environment).
2. Call `runTests({files: [], hostLock: false, ...})` with the marker removed
   from `process.env` for the call, capturing stderr writes, and assert it
   resolves 0 within a few seconds and printed no `waiting for the host test
   lock` line.
3. Assert the fast-tier call in `osgk-test` passes `hostLock: false` and the
   `--integration` call does not. Prefer importing a small exported value or
   function over reading source text; if `osgk-test` must stay a plain
   script, a single source assertion on that line is acceptable because the
   entry point's options are a stable machine-consumed interface.
4. Release the lock.

If `runTests` with `files: []` proves slow (its static check reads every test
file), the executor records the measured time; it must fit the file's medium
limit in `scripts/test-inventory.mjs` without raising any limit. Raising a
limit returns to planning.

### D4: Specification deltas

- `repository-test-limits`, "Test runs on one host do not overlap": narrowed
  to heavy runs (`./osgk-test --integration`, the pre-integration check),
  with a new scenario "Fast tier does not wait". Other scenarios unchanged.
- `test-suite-contract`: new requirement "Projects that share a host share
  one test lock", including a no-`flock` scenario. Existing requirements are
  unchanged and compatible: the lock rule is a separate, conditional part,
  not one of the contract's listed limits.

Other owners checked: `change-execution`, `change-review`,
`change-completion` and the integration-check specs refer to the declared
check and its 900 s timeout, not to the lock; unchanged-compatible.

## Draft section text

Insert after the last bullet of "Declare a test-suite contract" (before
`### Run the project's declared pre-integration check`), with one blank line
on each side. Permitted: editorial and mechanical edits that keep each rule.
Return to planning before adding, dropping or weakening a rule.

```markdown
### Share the host test lock

This applies only when a project's heavy test runs share a host with other
projects and the host has `flock`. A project that never shares a host need
not add the lock. Like the contract, this is guidance the project's own
runner enforces.

- **Heavy runs only.** The change lane, the integration check and completion
  or slow-lane checks take the host lock `/tmp/host-test.lock`. Fast tiers,
  single files and ad-hoc runs do not. Agents never wrap a command in `flock`
  by hand.
- **Short holds.** One hold covers at most one test-group run. A check made
  of several groups releases the lock between groups. Holds never expire
  automatically.
- **Blocking waits.** A run waits for the lock by blocking, never by polling.
  Waiting, including between a check's groups, never counts toward lane or
  group time.
- **Shared details.** Keep the lock file, the holder note
  (`/tmp/host-test.lock.note`: checkout, branch, start time), the
  `OSGK_HOST_TEST_LOCK=held` marker that nested runs honour, and the warning
  when `flock` is missing.
- **No `flock`.** On a host without `flock` (for example Windows or macOS)
  the run warns once and continues uncoordinated.
```

## Documentation Plan

- `.openspec-kit/standards/testing-and-evidence.md`: the subsection above
  (task 1.1). Kit-owned standard; new anchor `#share-the-host-test-lock`.
- `docs/testing.md`, "One test run at a time per host" (task 2.2): replace
  the first paragraph so it says heavy runs (`./osgk-test --integration`,
  the pre-integration check and the practice archive) hold the lock and the
  fast tier does not; remove "The fast tier waits behind an integration run
  too."; link the new standard subsection as the shared rule. Keep the
  bullets (holder note, holder process, marker, warnings, holder line limits,
  timeout) unchanged.

## Risks

- A fast-tier run may now overlap a heavy run on this host. Accepted: the
  fast tier is 15 s of small tests; the owner chose this in Item 3f.
- The rule binds other projects only when they adopt it; dagster-etl does so
  in its own change.
