## Context

The test runner (`scripts/test-rules.mjs`) writes full logs to
`$TMPDIR/osgk-test-logs/<run>/` (`/tmp` on `ubuntu-latest`). Heavy runs take
`/tmp/host-test.lock` through `flock`, which `ubuntu-latest` provides, so CI
needs no special case. The kit requires OpenSpec 1.14.1 exactly. Dev
dependencies are pinned in `package-lock.json`. The repository has no
`.github/` directory.

## Decisions

- **Triggers: `push` on `main` and `workflow_dispatch` only.** This follows
  Item 5a. Branch and PR triggers raise the publication-policy decision that
  Item 5b owns.
- **Runner: `ubuntu-latest`, Node 22 via `actions/setup-node` with npm cache.**
  The local host uses Node 22, and one version is enough for a report. A
  matrix is excluded.
- **OpenSpec: `npm install -g @fission-ai/openspec@1.14.1`.** The pin matches
  the kit's required version. A global install is the simplest way to put it
  on `PATH`. If preflight on the runner needs a different placement, the
  Execute fix stays in this change.
- **Host facts step:** print `nproc`, `free -m` and `node --version` before
  the tests, so the hosted runner's CPU count and memory can be recorded next
  to the lane numbers.
- **Two steps in a fixed order:** `./osgk-test`, then
  `./osgk-test --integration`. The second step runs only if the first passes
  (the default), which matches local practice.
- **Logs:** an `actions/upload-artifact@v4` step with `if: always()` uploads
  `/tmp/osgk-test-logs/` with `if-no-files-found: ignore` and 14-day
  retention.
- **Limits:** `timeout-minutes: 15` for the job, `permissions: contents: read`,
  no secrets. `concurrency` cancels an older run of the same ref, so pushes in
  quick succession do not pile up.
- **Git identity:** tests preload `tests/support/git-isolation.mjs`. If a test
  still needs a global identity on the runner, set it in a workflow step,
  not in the tests.

## Alternatives rejected

- `act`, self-hosted runner, local forge: rejected by the roadmap (same host,
  so the same CPU contention, or a service to maintain).
- Running only `--integration`: the fast tier is cheap and separates static
  failures from timing failures.

## Risks

- **A hosted runner may have only 2 vCPUs, so the 120 s lane budget could be
  exceeded.** A run over budget is only reported. One over the 240 s timeout
  fails and becomes a measurement for Item 5b. Fixes that make tests portable
  belong here; raising limits does not, unless the numbers justify it and
  Plan Review agrees.
- **Tests that depend on the environment** (paths, `pi` binary, network) may
  fail on the runner. Each one gets a minimal fix in this change, recorded
  in evidence.

## Evidence and Acceptance Plan

- **E1 (workflow file):** `.github/workflows/tests.yml` has the triggers,
  steps, timeout and permissions above. Check it by reading the file, and with
  `actionlint` only if it is already installed (nothing is installed for this).
- **E2 (hosted run):** a push of `change/report-only-ci` with a temporary
  branch trigger (removed before integration; `workflow_dispatch` needs the
  file on the default branch) produces a run that passes both
  tiers. Record the run URL, the `nproc` and memory output, the fast-tier and
  change-lane totals, and the presence of the artifact in
  `evidence/ci-run.md`. If a run fails, record it, fix it in this change and
  dispatch again.
- **E3 (local suite):** `./osgk-test` and `./osgk-test --integration` still
  pass locally after any fixes.
- **E4 (not a gate):** no lifecycle file, skill or branch-protection setting
  changes. `git diff --stat` against the base shows only the planned paths
  plus any recorded fixes.
- **E5 (docs and spec):** `openspec validate report-only-ci --strict`
  passes, and the docs section matches the workflow.
- **`act`:** skipped; it is not installed on this host, and the approval
  allows no install.
- **Agent-behaviour surfaces:** none change. The docs addition describes CI
  for humans and gives no agent instruction, so no live check is needed.
- **Tests:** no new tests. The workflow is configuration, and the hosted run
  (E2) is its faithful proof.

## Documentation Plan

- `docs/testing.md`: add a short `### CI on GitHub Actions` section after
  "One test run at a time per host". It covers the triggers, what runs, the
  report-only status (not required, local results decide; Item 5b), where the
  logs are, and the first hosted measurement once E2 has it.
