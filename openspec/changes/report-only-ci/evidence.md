# Evidence: report-only-ci

## E1 workflow file (tasks 1.1, 1.2)

- 1.1: `.github/workflows/tests.yml` written as specified in design.md "Decisions". YAML parses (python yaml); triggers `push: main` + `workflow_dispatch`, `permissions: contents: read`, per-ref concurrency with cancel-in-progress, one `ubuntu-latest` job, `timeout-minutes: 15`, steps as planned; artifact name `osgk-test-logs`.
- 1.2: `.openspec-kit/distribution.txt` lists `.openspec-kit/`, `.agents/skills/osgk-*/`, `osgk`, `osgk.cmd`, `.pi/extensions/osgk.ts`; `.github/` is not in the payload. `actionlint` is not installed, so it was not run (plan: only if already installed).

## E5 docs (task 2.1)

- `docs/testing.md` gained `### CI on GitHub Actions` after "One test run at a time per host" (triggers, what runs, report-only status, artifact, limits). Hosted measurement line is added in task 3.4. Rewrite check: new section is short plain prose that restates the workflow file and plan; no meaning beyond design.md "Documentation Plan" was added.

## E3 local suite (task 3.1)

- Worktree had no `node_modules` (git-ignored); ran `npm ci` first (the same step CI runs). A first `--integration` run before that failed 7+ files with `ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`: local setup, not a defect.
- `./osgk-test`: pass, lane 2.4 s of 15 s budget.
- `./osgk-test --integration`: pass, lane 126.3 s of 120 s budget (over budget, reported only), 240 s timeout not reached. Log: `/tmp/osgk-test-logs/2026-11-17T04-08-32-960Z-2761129`.
