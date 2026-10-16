# Tasks

## 1. Bounded attestation retry

- [ ] 1.1 In `scripts/release.mjs`, add `verifyPublished` exactly as in design Decision 1. It uses the retryable pattern `/no attestations? (?:found )?for/iu` on `stderr`/`stdout`, `attempts = 6`, `delayMs = 5000` and an injectable `sleep`, and returns `published-verification-unresolved` with the exact `verify` commands. Keep `stdout` on the `execute` error. Replace the two direct verify calls in `publishCandidate` with it. Make the CLI exit with code 2 for `published-verification-unresolved`. Proof: 1.2.
- [ ] 1.2 In `tests/osgk-release-bundle.test.mjs`, add the three retry cases from design Decision 3: delayed then success; limit exhausted, with no create, edit or upload call after publication; non-retryable error thrown on the first attempt. Keep the existing publication-sequence test passing.

## 2. Self-selected, isolated source

- [ ] 2.1 In `scripts/release.mjs`, add `prepareCanonicalSource` and the worktree-hosted `buildCandidate` exactly as in design Decision 2, steps 1–5: `gh api` default branch, `--no-tags` branch fetch, `v*` tag fetch, detached worktree in the temp directory, the spawned `scripts/osgk-release-bundle.mjs` CLI with `cwd` set to the worktree, `release-candidate-output-invalid`, and `finally` cleanup with `release-source-cleanup-failed`. Inject `gh`, `git`, the spawn function and `remoteUrl`. Wire it into `main()`. Do not edit `scripts/osgk-release-bundle.mjs`. Keep every existing gate unchanged. If the design proves unworkable, return to planning rather than switching to a clone.
- [ ] 2.2 In `tests/osgk-release-bundle.test.mjs`, add the source cases from design Decision 3 against a temporary repository and a local bare remote. Assert that the selected commit is the remote default-branch commit, and that the caller's branch, `HEAD`, `git status --porcelain` output and `git worktree list` are unchanged after both success and a forced failure. Update the existing predecessor-propagation test to the injected spawn interface.

## 3. Documentation

- [ ] 3.1 Update `docs/release-readiness.md` per the design's Documentation Plan row. Change only the candidate-source and publication/verification paragraphs, then run the same-context rewrite over them.

## 4. Validation and evidence

- [ ] 4.1 Native Windows run, on the `work-laptop` MCP host if it is available and otherwise on `rdp`. Stage `scripts/release.mjs`, `scripts/osgk-release-bundle.mjs`, `tests/osgk-release-bundle.test.mjs` and their imported repository files through `~/.cache/paseo-windows/<server>/in`. Run only `node --test tests/osgk-release-bundle.test.mjs` there, using the host's existing Node and Git. Collect the output through `/out`, then run `windows_cleanup`. Do not install anything, release, publish or change settings. If neither host is reachable, stop and ask the owner; do not mark the evidence waived without the owner's decision.
- [ ] 4.2 On Linux, run `node --test tests/osgk-release-bundle.test.mjs`, `./osgk-test`, `openspec validate harden-release-command --strict` and `git diff --check`. Record those results and the Windows result from 4.1 in `evidence.md`, including the `v1.13.0`-shaped delayed-attestation case as the regression for the source report. Run no real release.
