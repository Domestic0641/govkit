# Hosted CI proof (E2)

Both runs used the temporary `push` trigger on `change/report-only-ci` (owner-approved, plan-review round 3), now removed.

| Run | Commit | Result |
| --- | --- | --- |
| https://github.com/Domestic0641/openspec-governance-kit/actions/runs/44015956304 | temporary trigger only | failure: Fast tier passed; Change lane failed |
| https://github.com/Domestic0641/openspec-governance-kit/actions/runs/44016439409 | fix cycle 1 | success, job 3 m 55 s |

## Passing run 44016439409

- Host: `nproc` 2; memory 7931 MiB total, 5914 MiB free; Node v22.23.4; OpenSpec 1.14.1.
- Fast tier: 3.9 s of 15 s budget (30 s timeout).
- Change lane: 204.4 s of 120 s budget, under the 240 s timeout; reported as over budget, not a failure.
- Artifact `osgk-test-logs` present, 23996 bytes, not expired.
- Warning on both lanes: `ratchet-base-unresolved; the limits ratchet was not checked` (no local `main` ref on a branch-push checkout). Not investigated; limits are unchanged by this change.
- Review finding F1 (limits ratchet): the warning is not a branch-push artifact. `resolveBaseLimits` (`scripts/test-rules.mjs:163`) needs `refs/remotes/origin/HEAD`, which `actions/checkout` does not create, and on a push to `main` the base would be `HEAD` itself. Hosted runs on any ref therefore never check the ratchet; `./osgk-test` treats it as a warning, so runs still pass. Local runs and the pre-integration check still enforce it. Fixing it in CI is out of scope (Item 5b); `docs/testing.md` now states the limitation.

## Fix cycle 1 (of 3 allowed)

Run 1 failed from two hosted-environment causes: a shallow checkout (tags and history missing) and an absent pinned OpenSpec runtime store. Fixes in `.github/workflows/tests.yml`: `fetch-depth: 0` on checkout and a `./osgk runtime prepare --approve` step before the tests. The final file therefore differs from task 1.1's step list by these two recorded fixes; triggers are `main` push and `workflow_dispatch` only.
