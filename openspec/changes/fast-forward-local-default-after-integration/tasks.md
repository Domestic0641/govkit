# Tasks

## 1. Implementation

- [x] 1.1 In `.openspec-kit/lib/branch-cleanup.mjs`, add `localDefault` to `cleanupResult()` (`not-applicable` for dry-run/local-only options, otherwise `null`, per design "Not-applicable modes") and implement `advanceLocalDefault` exactly as in design Decision 1: steps 1–6, the quoted reason strings, the `not-applicable` handling for `dryRun`/`localOnly`, the never-blocking rule (no `localDefault` outcome sets `result.status`), the early `not-applicable` assignment, realpath comparison, `--no-overwrite-ignore` with the unchanged-state refusal reason, and the call placed after the candidate loop and before the final status assignment. Add the one `CLEANUP_HELP` line from the Documentation Plan. Do not edit `integrate.mjs`. Add the one human-output line from Decision 3 to `.openspec-kit/bin/branch-cleanup.mjs`. Return to planning if the design proves unworkable. Proof: 1.2.
- [x] 1.2 In `tests/branch-cleanup.test.mjs`, add one test covering every outcome listed in design Decision 4, including the files-in-the-way, default-moved, failed-update (status and exit code unchanged) and local-only cases and the human-output line. Assert `localDefault.status`, `before`/`after` and `reason` for each, plus the unchanged refs and files where stated.

- [x] 1.3 In `tests/default-branch-integration.test.mjs`, add the integrate-route test from design Decision 4 ("Integrate route"), with the primary clone clean on `main`, the caller in a separate topic worktree, and the five listed assertions.

## 2. Documentation

- [x] 2.1 Apply the five Documentation Plan rows in `design.md` to `.openspec-kit/standards/operations-and-handoffs.md` and `CLEANUP_HELP`. Change only those places, then run the same-context rewrite over the edited paragraphs.

## 3. Validation and evidence

- [x] 3.1 Run `node --test tests/branch-cleanup.test.mjs tests/default-branch-integration.test.mjs`, `./osgk-test`, `openspec validate fast-forward-local-default-after-integration --strict` and `git diff --check`. Record the results in `evidence.md`, mapping each spec scenario to its test step.
- [ ] 3.2 After 1.1–2.1 are committed, run the live check exactly as in design Decision 5: setup script and fake tools, exact model and flags, exact prompt, the four pre-fixed pass conditions, the owner-approved three-additional-retries-for-invalid-runs limit and the claim limit. Keep the setup script, the transcript(s) and a results JSON under `evidence/`, and record the verdict for each pass condition in `evidence.md`. No GitHub contact, no publication outside the scratch directory, and no installation.
