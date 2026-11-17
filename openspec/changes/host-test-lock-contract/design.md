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

`osgk-test` gets its tier settings from a new export in
`scripts/test-rules.mjs`, `tierOptions(integration)`, which returns
`{files, laneBudget, hostLock}`: the fast tier gets `FAST_TEST_FILES`,
`BUDGETS.fastLane`, `hostLock: false`; `--integration` gets
`INTEGRATION_TEST_FILES`, `BUDGETS.lane`, `hostLock: true`. `osgk-test`
passes these with its existing `preload` and `failOnUnresolvedBase`. The file
list stays as in the proposal.

### D3: Proof of "the fast tier never waits"

One new test in `tests/host-test-lock.test.mjs` (already medium; under the
existing `flockSkip` and `withLockPath` helpers), with `OSGK_HOST_TEST_LOCK`
removed from `process.env` for the calls and restored afterwards:

1. Hold the lock at a temporary `lockPath` with `acquireHostTestLock` (clean
   environment).
2. **Positive control:** start `runTests({files: [], hostLock: {lockPath},
   resolveBase})`, where `resolveBase` returns the current `TEST_LIMITS` (an empty base fails the ratchet check) so no
   `git` runs. Assert it has not settled after about 1 s and that stderr got
   the `waiting for the host test lock` line.
3. **Claim:** call `runTests({files: [], hostLock: false, resolveBase})`
   while the lock is still held. Assert it resolves 0 within a few seconds
   and wrote no waiting line.
4. Release the lock; assert the step 2 call then resolves.
5. Assert `tierOptions(false).hostLock === false` and
   `tierOptions(true).hostLock === true`.

Capture stderr by wrapping `process.stderr.write` for the calls. The calls
also write to stdout and create and prune a run folder in the shared
`osgk-test-logs` directory; this is accepted (the runner keeps recent
folders). The executor records the test's measured time; it must fit the
file's medium limit in `scripts/test-inventory.mjs` without raising any
limit. Raising a limit returns to planning.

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

This applies when a project's heavy test runs share a host with other
projects. A project that never shares a host need not add the lock. On a host
without `flock` (for example Windows or macOS) the run warns once and
continues uncoordinated. Like the contract, this is guidance the project's
own runner enforces; the Kit source repository's
`scripts/host-test-lock.mjs` is a design reference, not Kit payload.

- **Heavy runs only.** The change lane, the integration check and completion
  or slow-lane checks take the host lock `/tmp/host-test.lock`. Fast tiers,
  single files and ad-hoc runs do not. Agents never wrap a command in `flock`
  by hand.
- **Short holds.** A test group is one runner invocation bounded by its own
  declared timeout. One hold covers at most one test-group run. A check made
  of several groups releases the lock between groups. Holds never expire
  automatically.
- **Blocking waits.** A run waits for the lock by blocking, never by polling.
  Waiting, including between a check's groups, never counts toward lane or
  group time.
- **Shared details.** A separate holder process, which test processes do not
  inherit, holds the lock with `flock`. The holder writes
  `/tmp/host-test.lock.note` as JSON with `checkout`, `branch` and
  `startedAt`, which a waiting run names. A holding run sets
  `OSGK_HOST_TEST_LOCK=held` for its children, and a nested run that sees it
  does not wait again.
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
  timeout) unchanged. Add one sentence that each OSGK heavy run is one test
  group in the standard's sense: one `runTests` call (which itself starts a
  `node --test` process per size) bounded by its 240 s lane timeout.

## Risks

- A fast-tier run may now overlap a heavy run on this host. Accepted: the
  fast tier is 15 s of small tests; the owner chose this in Item 3f.
- An unlocked fast tier that overlaps a heavy run counts that contention
  against its own 30 s lane timeout, where before it waited outside the
  timer; several agents' fast tiers can also add load to a heavy run.
  Accepted with the overlap above.
- The pre-integration check's skip mode (only planning paths changed) runs
  two small files and still takes the lock, because the confirmed meaning
  keeps the lock on the pre-integration check. Accepted.
- The rule binds other projects only when they adopt it; dagster-etl does so
  in its own change.
