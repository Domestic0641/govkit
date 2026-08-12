## 1. Establish the direct-source entry point

- [ ] 1.1 Add the executable repository-root `osgk` entry point, require one explicit target, resolve its containing canonical Git root without a caller-supplied source, forward optional worktree arguments exactly, and expose no current-directory default or blanket-approval option.
- [ ] 1.2 Refactor `.openspec-kit/bin/osgk.mjs` to use the containing source checkout directly while preserving the existing coordinator, interaction adapter, canonical disclosure, route selection, Toolkit Sync delegation, checkpoint creation, and public failure-ledger projection.
- [ ] 1.3 Implement fail-closed source qualification for canonical remote identity, exact clean commit/tree, tracked and untracked dirt, shallow and partial/promisor state before object traversal, distribution paths, release-evidence shape, required source/predecessor objects, submodules, callback-capable Git mechanisms, and unsafe source/target equality or nesting; prevent lazy object acquisition.
- [ ] 1.4 Return privacy-safe, actionable diagnostics for wrong/ambiguous source identity and incomplete or shallow history; direct the maintainer to use a normal full clone without fetching, repairing, or mutating source automatically.
- [ ] 1.5 Retain identity-bound temporary isolation and no-follow cleanup only for the supported-generation canary and absent-project sibling staging, removing source-clone cleanup and npm-cache behavior after their last consumer disappears.

## 2. Remove the portable package boundary

- [ ] 2.1 Delete `.openspec-kit/bin/pack-osgk.mjs` and `.openspec-kit/package/package.json` after the root path proves all retained routes; remove package inventory, manifest, Git-bundle, tarball digest, size/mode, npm metadata, and package acquisition code from the coordinator.
- [ ] 2.2 Remove live configuration or distribution references whose only consumer was package construction while preserving `.openspec-kit/distribution.txt`, the predecessor release-evidence graph, installed-state v1/v2 compatibility, and archived historical records.
- [ ] 2.3 Search current implementation, configuration, tests, and user documentation for `pack-osgk`, `@domestic0641/osgk`, `source.bundle`, package manifests, tarballs, and supported `npm exec` setup; remove or replace each operational dependency while recording accepted specs pending completion sync plus active and archived records as intentional lifecycle/history exceptions.
- [ ] 2.4 Verify that the remaining coordinator and Toolkit Sync contain one source qualification path and one target mutation engine, with no undocumented package fallback or duplicate install/upgrade behavior.

## 3. Prove source qualification and retained safety

- [ ] 3.1 Replace package-inventory and bundle tests in `tests/osgk-bootstrap.test.mjs` with direct-source cases for a canonical clean full clone, dirty/untracked source, wrong or ambiguous remote identity, shallow state, partial/promisor configuration rejected before traversal, missing predecessor objects, submodules/callbacks, source-equals-target, and unsafe nesting; use a recording promisor fixture to prove no remote contact, lazy fetch, source object growth, or target inspection.
- [ ] 3.2 Exercise the actual root command and coordinator in disposable repositories for successful create-and-install, clean existing-project install, recognized-current v1/v2 upgrade, the exact-source `already-current` no-op, and one optional-worktree operation; verify expected parents, path sets, installed-state blobs, clean statuses, argument forwarding, replay, checkpoint location, primary checkout and registration preservation, cleanup ownership, and `HEAD` checkpoints.
- [ ] 3.3 Retain or adapt tests for unsupported target classification, project-only commits after installation, cancellation at both mutation gates, noninteractive and blanket approval refusal, plan/source/target drift, runtime-preflight failure, terminal escaping, and allowlisted failure diagnostics.
- [ ] 3.4 Adapt the representative after-write failure fixture to run from a committed direct source and prove the dirty target, completed operations, changed paths, missing successful checkpoint, recovery choices, and privacy boundary remain observable without a packaged PTY path.
- [ ] 3.5 Prove source qualification and assessment do not mutate the source, do not fetch or contact a package registry, do not open unrelated target product sentinels, and do not weaken predecessor recognition when history is missing.

## 4. Replace setup and release documentation

- [ ] 4.1 UPDATE `.openspec-kit/docs/getting-started.md` with the canonical clone prerequisite and one `./osgk /absolute/path/to/project` command for create-and-install, existing clean install, recognized-current upgrade, and `already-current`, including approval, full-history, failure, and next-step guidance.
- [ ] 4.2 UPDATE `.openspec-kit/docs/toolkit-installation.md` and `.openspec-kit/docs/toolkit-upgrade.md` to explain direct-source qualification, missing-history refusal, retained target guarantees, and the explicit loss of portable artifact/digest/registry behavior.
- [ ] 4.3 UPDATE `README.md`, `.openspec-kit/README.md`, and `docs/README.md` so every primary entry point routes to clone-and-run and none implies a locally published or packed npm identity.
- [ ] 4.4 UPDATE `docs/release-readiness.md` to verify the exact clean source commit/tree and real root command without a package build, tarball digest, embedded bundle, or second package checkpoint.
- [ ] 4.5 DELETE package-only current operational guidance and cross-references, preserve the active change and archived OpenSpec evidence unchanged, record accepted specs as pending completion synchronization, and run focused documentation, link, and distribution-boundary checks proving the supported front door is coherent.
- [ ] 4.6 Run the documentation standard's restricted-packet fresh-reader check over the rewritten entry path and record its result, comments, dispositions, and limitations separately from Plan/Change Review and Human Acceptance.

## 5. Complete evidence and delivery checks

- [ ] 5.1 Record `Automated Evidence 1: Direct source qualification is exact and read-only`, including accepted clean full-clone evidence and every specified fail-closed source case with no network, source growth, target inspection, or target write.
- [ ] 5.2 Record `Automated Evidence 2: The root command produces every supported outcome` for create/install/upgrade/already-current and actual-root optional-worktree behavior with exact Git, topology, and installed-state results.
- [ ] 5.3 Record `Automated Evidence 3: Retained approval and failure safeguards still hold` for replay, unsupported, cancellation, failure, recovery, privacy, and non-mutation guarantees.
- [ ] 5.4 Record `Automated Evidence 4: Package retirement and documentation are coherent`, including the restricted fresh-reader result, current operational-reference removal, explicit lifecycle/history exceptions, required predecessor evidence, links, and untouched archives; require Change Complete to record the post-sync accepted-spec check.
- [ ] 5.5 Run all focused bootstrap, Toolkit Sync, documentation, distribution, release-readiness, and OpenSpec-integration tests, then the complete source suite, strict OpenSpec validation, delta archive-applicability comparison, and `git diff --check`; record exact commands, results, limitations, and the immutable source checkpoint.
- [ ] 5.6 Prepare `Human Acceptance 1: The clone-and-run workflow is usable and safe` from a normal clean clone for one absent disposable project, one recognized-current disposable project, representative cancellation, and representative safe failure, including safe alternatives and cleanup ownership; do not infer acceptance from automated or fresh-reader evidence or perform it without separate target authority.
