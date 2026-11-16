# Proposal: runner-file-timeout

## Why

`scripts/test-rules.mjs` runs one `node --test` per size with
`--test-timeout` set to the per-test timeout (2 s small, 20 s medium). On
Node 22.23.3 that flag does not stop individual tests; it stops each whole
test file. The planner confirmed this on 2026-11-16:

- four 0.8 s tests under `--test-timeout=2000` were stopped together at
  2.0 s (`testTimeoutFailure`) and the remaining tests were cancelled;
- with the flag passed to the per-file process, a single 3 s test under a
  2.5 s timeout still passed.

So a small file is stopped at 2 s and a medium file at 20 s. The 60 s file
budget, its 120 s timeout and `TEST_LIMITS` `fileSeconds` can never apply,
although the accepted `repository-test-limits` specification requires them
(earlier evidence:
`openspec/changes/archive/2026-11-16-fix-archive-integration-tests/evidence/timings.md:47`).
The per-test timeout is already enforced after the run: `evaluateTimings`
fails the run and names any test over twice its budget.

## Origin and roadmap trace

- **Owner direction:** "just go directly to a change to fix it" (no
  improvement capture), then "ok approve." to the protected planning meaning
  below, 2026-11-16, in source Pi session
  `01a1e628-3246-7367-94db-cf743af65c69`.
- **Roadmap:** standalone fix to `test-suite-standards` Item 3a (`test-rules`,
  already Done), made at the owner's direction. It changes no item's status,
  order or dependencies, and writes no roadmap file. Item 4b's planned Kit
  timeout ceiling is unaffected.
- **Overlap:** none with the active changes `design-planner-session-and-launches`
  and `kit-test-contract`.
- **Improvement packets:** scanned; none relate to the runner timeout. No
  packet is used or dispositioned.

## Confirmed meaning

Restore the accepted specification; the code changes to match it.

1. Keep one `node --test` run per size. Set its `--test-timeout` to the
   group's file timeout: the largest `2 x fileLimit` among the group's files
   (`fileSeconds` when set, else 60 s), capped at the lane timeout (30 s fast
   tier, 240 s change lane).
2. Per-test timeouts stay enforced after the run by `evaluateTimings`, as
   today. A file whose own limit is below the group maximum is still failed
   and named after the run; it is just not stopped before the group timeout.
3. A new pure helper computes the group timeout and has a unit test.
4. `docs/testing.md` describes the real behaviour: the "Known runner defect"
   paragraph and the "fails a test over 2 s / 20 s" wording are replaced, and
   three split-reason entries say the split happened under the old timeout.
5. Proof: the unit test, a temporary real-runner run (not committed) and full
   runs of `./osgk-test`, `./osgk-test --integration` and the pre-integration
   check.
6. Change Execute starts automatically once Plan Review finds the plan stable.

**Outcome baseline:** the smallest complete outcome is "files can use their
60 s budget and `fileSeconds`; a hung test still fails the run". **Plan
baseline:** one computed timeout per existing size group. Rejected: one run
per distinct file limit (more grouping and log changes, and no `fileSeconds`
entries exist today); a real per-test stop inside files (Node 22 has no
setting; a `test()` wrapper preload would be fragile); changing the
specification instead (owner chose to fix the code). The only retained
complexity is the lane cap, which keeps a hung fast-tier test from running
past 30 s.

## What Changes

- `scripts/test-rules.mjs`: new exported pure `groupTimeout`; `runTests`
  uses it for `--test-timeout`; the "running N file(s)" line and the comment
  above `runTests` describe the file timeout and the after-run per-test
  check.
- `tests/test-rules.test.mjs`: one unit test for `groupTimeout`.
- `docs/testing.md`: corrected runner behaviour and split reasons.

## Boundaries and non-goals

- No merging of previously split test files and no limit changes.
- The lane timeout stays an after-run check; the run is not killed when it
  passes.
- No Kit payload change. The Kit standard's warning that Node's
  `--test-timeout` "also bounds each file" is right that it bounds files,
  though on Node 22 it does not bound individual tests; correcting that Kit
  text is out of scope.
- No specification delta (`skip_specs: true`; see design).
- No roadmap edits and no Windows host action.

**Trade-off:** a hung test is stopped at its group's file timeout (at most
120 s in the change lane, 30 s in the fast tier) instead of 2 s or 20 s. It
still fails the run and is named.

## Impact

Repository-only (OSGK source tooling and its testing guide). Test runs can
now use the documented per-file budget.
