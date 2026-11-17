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

## Blocker: hosted dispatch needs the workflow on the default branch (task 3.2)

- Readiness passed: `gh auth status` ok (scopes include `workflow`); `gh api repos/Domestic0641/openspec-governance-kit/actions/permissions` → `enabled: true, allowed_actions: all`.
- Pushed `change/report-only-ci` to `origin` (owner-approved; new branch at `7f1119631`). `origin/main` is `9c653ad`, which has no `.github/`.
- `gh workflow run tests.yml --ref change/report-only-ci` → `HTTP 404: workflow tests.yml not found on the default branch`. `gh api .../actions/workflows` lists no workflows, so GitHub has not registered the file from the branch. This is not a failed run, so the 3.3 fix cycles do not apply (no fix cycle used).
- Options (each goes beyond the approved plan or envelope):
  1. Add a temporary `push: branches: [change/report-only-ci]` trigger to the workflow for the proof, then remove it. A push to the branch would run it (branch-push triggers are a stated non-goal; the plan lists only `main` + dispatch, and the effect is a branch trigger the plan did not approve). The final file would match the plan; the proof run would be of a temporary variant.
  2. Land the workflow on `main` first (a push or merge to `main` is outside the approval: integration only at Change Complete), then dispatch on the branch.
  3. Accept E2 as post-integration evidence: the first push-to-`main` run after Change Complete supplies the run URL, `nproc`/memory and lane totals, recorded by a follow-up; this changes the plan's E2 and 3.2–3.4.
- Recommendation: option 1 is the smallest proof but needs the owner's approval of the temporary trigger and a plan amendment (spec/design say "no other triggers"); otherwise option 3 with a planned post-integration evidence step.
- Independent work done: tasks 1.1–3.1; `openspec validate report-only-ci --strict` passes. Tasks 3.2 (dispatch part), 3.3, 3.4 and 4.1 wait on the decision.

## Hosted run 1 and fix cycle 1 (tasks 3.2, 3.3)

- Temporary trigger `push: branches: [main, change/report-only-ci]` pushed at `HEAD` after `48e6200a1`. Run https://github.com/Domestic0641/openspec-governance-kit/actions/runs/44015956304: Fast tier passed; Change lane failed (exit 1); artifact step ran.
- Cause 1: `actions/checkout` is shallow, so tests needing history/tags failed (`v1.10.0^{commit}`, `v1.12.0^{commit}` unknown; `ratchet-base-unresolved`). Cause 2: the pinned OpenSpec runtime store was absent (`runtime_store_unavailable: /home/runner/.local/share/osgk/rt`), failing the archive-rehearsal tests as `setup-failed`.
- Fix (fix cycle 1 of 3): `fetch-depth: 0` on checkout, and a step `./osgk runtime prepare --approve` before the tests. Checked locally: the prepare command succeeds into an empty temporary HOME. No change to limits, lifecycle or lock contract.

## Hosted proof complete (tasks 3.2-3.4)

- Run 2 (44016439409) passed; temporary trigger removed and pushed; details in `evidence/ci-run.md`; docs section carries the hosted measurement line. Blocker above resolved by option 1.

## E4 scope (task 4.1)

- `openspec validate report-only-ci --strict`: valid. `git diff --stat $(git merge-base HEAD main)` lists only `.github/workflows/tests.yml`, `docs/testing.md` and the change's own files; no lifecycle, skill, lock or limits changes. Whitespace check clean. Local `./osgk-test` passes (2.3 s of 15 s).

## Change Review round 1 correction (F1, F3)

- F1: added one sentence to the `docs/testing.md` CI section and a matching note to `evidence/ci-run.md`: hosted runs print `ratchet-base-unresolved` and do not check the limits ratchet; local runs and the pre-integration check still enforce it. Rewrite check: two plain sentences restating the planner's check; no new meaning. No workflow, limits, lifecycle or lock change.
- F3: local fast-tier re-observed on the correction: `./osgk-test` pass, lane 3.0 s of 15 s budget (log `/tmp/osgk-test-logs/2026-11-17T04-32-16-216Z-2895445`).
- F2: no correction (evidence note in `findings.md`).

## Pre-integration check

```
pre-integration check: pass
tree: df9e42391bd7a0d0cbed4c3c91b2104b635da6b4
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 134848ms
```

## Pre-integration check (correction, round 1 F1/F3)

Run on the staged correction; the tree excludes this record.

```
pre-integration check: pass
tree: 67eeb362e2088f7354100a416d8c8cecfb59043f
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 248040ms
```

## Change Complete: practice archive (step 5)

- **Accepted checkpoint A:** `816d044cf58b99d99f444bb00abbdbf864a51602`. Target T: `9c653adef8240737a071c8c64c9d852d328442a2` (`origin/main`, same as local `main`). Owner acceptance: "Accept and complete".
- **Origin item:** `roadmaps/test-suite-standards/roadmap.md` Item 5a, Status line edited at T's bytes to `Done; [report-only-ci](../../openspec/changes/archive/2026-11-17-report-only-ci/).` The preparation-entry file matched T (clean worktree).
- **Link inventory:** the active change has no Markdown links, and nothing outside it links to its path. No link rewrites are needed.
- **Rehearsal result:** `passed`, no paths, no whitespace findings (whitespace tree `7989cddb614631707980ef3b2489310a2d1e54f9`). `specCombination` passed for `openspec/specs/repository-test-limits/spec.md` (digest `b62b8632f1a35aa9c1b5c5cc243b998da739e62c1bd6bd6fcd1d142a54848707`). Saved outside the repository at `/tmp/rpci/step5-rehearsal.json`.
- **Pre-integration check (step 5, tree X):** `pass`, tree `7989cddb614631707980ef3b2489310a2d1e54f9`, T `9c653adef`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0, 855411 ms.

## Change Complete: archive and checkpoint

- **Archive:** `openspec archive report-only-ci --json --yes` succeeded once with no warnings. Archived as `openspec/changes/archive/2026-11-17-report-only-ci`; totals added 1, modified 0, removed 0, renamed 0. The active change path no longer exists.
- **Divergence comparison:** `--compare-synced /tmp/rpci/step5-rehearsal.json` returned `passed` with no paths, so the accepted spec matches the rehearsal. `openspec/specs/repository-test-limits/spec.md` gained the "CI reports the change lane on main" requirement (+15 lines).
- **Strict spec validation:** passed after the archive.
- **Links:** none to rewrite (see the practice archive entry above).
- **Roadmap effect:** only Item 5a's Status line in `roadmaps/test-suite-standards/roadmap.md` (now `Done; [report-only-ci](../../openspec/changes/archive/2026-11-17-report-only-ci/).`). Reconciliation: the Done edit alone is not material. No other item is Done, and no priority, sequence, dependency or boundary changed, so no Roadmap Develop entry follows. Item 5b may now use the recorded hosted numbers (2 vCPUs; change lane 204.4 s against its 120 s budget).
- **Paseo workspace:** `wks_945db79f3633e094`, retained by default.
- **Limitation:** hosted CI does not check the limits ratchet; the final workflow file, without the temporary trigger, first runs on the first push to `main` after integration.

## Change Complete: pre-integration gate before integration (step 11)

- T rechecked: `9c653adef8240737a071c8c64c9d852d328442a2`, unchanged; it is not an ancestor of the completion tip, so the integrated tree I is the conflict-free `git merge-tree --write-tree T C` result.
- X (step 5 checked tree): `7989cddb614631707980ef3b2489310a2d1e54f9`. I: `7516d6b4fa7f1ab65fb76b97fd318f165ea73cae`, computed for completion tip `5f9231aa8` (this evidence entry, committed afterwards, differs only in this change's archived `evidence.md`).
- Result: `pre-integration check: reused from 7989cddb614631707980ef3b2489310a2d1e54f9`, reason `only-evidence-differs`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d` (unchanged between T and the change). Reused, not a fresh pass.
