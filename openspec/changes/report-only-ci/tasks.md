## 1. Workflow

- [x] 1.1 Create `.github/workflows/tests.yml` as specified in design.md "Decisions": `name: tests`; `on: push: branches: [main]` and `workflow_dispatch`; `permissions: contents: read`; `concurrency` group per ref with cancel-in-progress; one `ubuntu-latest` job with `timeout-minutes: 15`; steps `actions/checkout@v4`, `actions/setup-node@v4` (node-version 22, cache npm), `npm ci`, `npm install -g @fission-ai/openspec@1.14.1`, host facts (`nproc`, `free -m`, `node --version`, `openspec --version`), `./osgk-test`, `./osgk-test --integration`, `actions/upload-artifact@v4` with `if: always()`, path `/tmp/osgk-test-logs/`, `if-no-files-found: ignore`, `retention-days: 14`. No other triggers, no matrix, no secrets.
- [x] 1.2 Confirm `.github/` is outside `.openspec-kit/distribution.txt`'s payload. Run `actionlint` only if it is already installed.

## 2. Documentation

- [x] 2.1 Add a `### CI on GitHub Actions` section to `docs/testing.md` after "One test run at a time per host", as described in the design's Documentation Plan.

## 3. Hosted proof

- [x] 3.1 Run `./osgk-test` and `./osgk-test --integration` locally, and commit the work.
- [ ] 3.2 Check that the environment is ready: `gh auth status` succeeds and `gh api repos/{owner}/{repo}/actions/permissions` shows Actions enabled. If either fails, stop and report to the owner; do not change repository settings. Then, because `workflow_dispatch` only works once the file is on the default branch, add a temporary `push: branches: [change/report-only-ci]` trigger (owner-approved, round 3 of `plan-review.md`), commit it separately, push `change/report-only-ci` to `origin`, and wait for the run with `gh run watch`. Further pushes of this branch for 3.3 fixes are covered.
- [ ] 3.3 If the run fails, diagnose it from the run log and artifact, apply the smallest fix in this change (workflow step or test portability), record it, re-run locally, push and dispatch again. Allow at most 3 fix-and-dispatch cycles; a run cancelled or failed for a GitHub infrastructure reason may be re-run without counting. If the run still fails after the third fix, escalate to the planner with the run evidence. If a fix would change limits, lifecycle or the lock contract, stop and return it to planning.
- [ ] 3.4 Remove the temporary branch trigger so the file matches 1.1 exactly (only `main` push and `workflow_dispatch`), commit and push. Then write `evidence/ci-run.md` with the run URLs, results, `nproc`/memory, fast-tier and change-lane totals, the artifact's presence, and any fixes. Add the hosted measurement line to the docs section.

## 4. Verify

- [ ] 4.1 Run `openspec validate report-only-ci --strict`, then check that `git diff --stat $(git merge-base HEAD main)` shows only the planned paths and any recorded fixes, with no lifecycle, skill or lock changes (E4).
