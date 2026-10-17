# Tasks

## 1. Implementation

- [ ] 1.1 In `.openspec-kit/lib/branch-cleanup.mjs`, add `localDefault:null` to `cleanupResult()` and implement `advanceLocalDefault` exactly as in design Decision 1: steps 1–6, the quoted reason strings, the `not-applicable` handling for `dryRun`/`localOnly`, the `partial` status only for failed or uncertain effects, and the call placed after the candidate loop and before the final status assignment. Add the one `CLEANUP_HELP` line from the Documentation Plan. Do not edit `integrate.mjs`. Add the one human-output line from Decision 3 to `.openspec-kit/bin/branch-cleanup.mjs`. Return to planning if the design proves unworkable. Proof: 1.2.
- [ ] 1.2 In `tests/branch-cleanup.test.mjs`, add one test covering the eight outcomes listed in design Decision 4, plus a human-output (no `--json`) check that the `local default:` line appears. Assert `localDefault.status`, `before`/`after` and `reason` for each, plus the unchanged refs and files where stated.

## 2. Documentation

- [ ] 2.1 Apply the three Documentation Plan rows in `design.md` to `.openspec-kit/standards/operations-and-handoffs.md` and `CLEANUP_HELP`. Change only those places, then run the same-context rewrite over the edited paragraphs.

## 3. Validation and evidence

- [ ] 3.1 Run `node --test tests/branch-cleanup.test.mjs tests/default-branch-integration.test.mjs`, `./osgk-test`, `openspec validate fast-forward-local-default-after-integration --strict` and `git diff --check`. Record the results in `evidence.md`, mapping each spec scenario to its test step.
