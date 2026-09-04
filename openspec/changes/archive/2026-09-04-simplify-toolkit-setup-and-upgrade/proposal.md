## Why

OSGK's supported setup path has become slower, less portable, and harder to maintain because routine upgrade authorization reconstructs installation history, bootstrap manually reproduces GitHub release discovery and verification, and overlapping suites repeatedly exercise the same composed journey. Native Windows evidence progressed from several platform-specific failures to minutes-long assessment, `ENOBUFS`, and a still-slow 18.63-second read-only result, while recurring source-free verification journeys reached roughly 451–455 seconds.

The owner confirmed one standalone outcome: make installation and upgrades materially simpler, faster, clearer, and more reliable on Windows and Linux while retaining only the integrity controls needed to manage OSGK-owned repository surfaces. This plan is authorized by the owner's 2026-09-03 direction and has no roadmap relationship.

## What Changes

- Replace routine checkpoint and ancestry reconstruction with bounded current-state recognition of OSGK-owned files and the marked OSGK block in `AGENTS.md`.
- Distribute one exact updater, payload, and manifest as one GitHub Release bundle, using authenticated GitHub CLI acquisition and native immutable-release protection where available.
- Make existing-repository upgrade prepare and validate an isolated Git branch/worktree, then ask once before pushing that branch and opening an ordinary pull request.
- Allow staged or unstaged project-owned `AGENTS.md` prefix/suffix edits while refusing only managed-block or marker overlap, and regenerate project-owned OpenSpec integration during upgrade only when declared integration inputs changed.
- Permit the active checkout to contain unrelated uncommitted work when the updater can bind an exact committed base and prove that its isolated worktree leaves the active checkout unchanged.
- Give repositories without a usable launcher one short recovery/install command that downloads and invokes the same release-bundled updater.
- Provide first-class Bash and Windows command entry points for release construction and publication, installation/recovery, and installed upgrade. Both platforms use the same Node engine, release tuple, approval boundary, and recovery contract; neither platform relies on invoking another platform's wrapper or translating undocumented commands.
- Migrate the frozen published `v0.3.0`–`v1.9.7` predecessor range and accepted pre-tag v1 identities through precomputed compatibility manifests keyed by recorded source identity; isolate any exact irreducible class as a temporary one-time adapter with an explicit retirement condition.
- Keep upstream OpenSpec generation as one narrow integration boundary and stop treating generated `openspec-*` integration as an OSGK-owned managed surface.
- Replace overlapping bootstrap, acquisition, release, Toolkit Sync, and first-usable-release composed coverage with focused contracts plus one Linux and one native Windows end-to-end journey.
- Delete superseded history, replay, bootstrap traversal, credential-pipe, active-branch mutation, plan, wrapper, fixture, and integration machinery rather than leaving the new route beside it.
- Reject Copier for production after the authorized proof-of-fit showed that it can update ordinary template-owned files but would still require OSGK-specific strict drift recognition, partial-block handling, OpenSpec integration, release acquisition, Git/PR orchestration, and migration logic. Reject Cruft as a less active Cookiecutter/Python alternative with no compensating fit advantage.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `toolkit-installation`: Replace source-checkout/bootstrap ceremony with release-bundle installation and the smallest current-state manifest.
- `toolkit-upgrade`: Replace historical checkpoint authorization and active-branch mutation with current-state recognition and deterministic PR-first upgrade.
- `private-release-acquisition`: Replace bounded predecessor-object acquisition and custom credential transport with one authenticated, verified GitHub Release bundle.
- `release-readiness`: Publish and verify the updater bundle through GitHub Releases and use a proportional nonduplicative release evidence portfolio.
- `distribution-boundary`: Add the release bundle/manifest/updater relationship while keeping maintenance content and generated upstream integration outside OSGK ownership.

## Impact

The eventual delivery will replace substantial portions of `toolkit-sync.mjs`, `osgk.mjs`, private acquisition, bootstrap, release, state, documentation, and their tests. It will introduce one release manifest, one deliberately small Node updater, a compatibility-manifest catalog for supported historical source identities, and an installed launcher or command shim. It changes normal upgrade authorization and Git topology, but does not add a package registry, Python runtime, Copier/Cruft dependency, GitHub App, hosted service, reusable-workflow platform, fleet manager, generic merge engine, or generalized state database.

The plan preserves exact incoming release authority, strict OSGK ownership and drift checks, project-owned `AGENTS.md` bytes, safe path/type/link handling, callback-neutral execution, deterministic transformation, explicit approval before remote effects, appropriate provenance, and useful failures. Production implementation, release publication, external target mutation, and deletion of the old machinery remain outside initiation authority.

## Evidence and Acceptance Plan

- **Automated Evidence 1 — current-state authority:** Focused tests prove manifest validation, bounded managed-file and block recognition, exact drift refusal, history independence, and `already-current` without invoking Git ancestry.
- **Automated Evidence 2 — deterministic transformation:** Fixture tests prove identical operations for identical inputs, additions/replacements/removals, block preservation, safe path/type/link handling, new-state-last behavior, and exact staging.
- **Automated Evidence 3 — acquisition and isolation:** Focused adapter tests prove exact immutable-release selection and asset verification, worktree/branch isolation from a dirty unrelated checkout, prepare-only behavior, the one publication disclosure, and truthful partial-effect recovery.
- **Automated Evidence 4 — finite migration:** Mechanically generated compatibility fixtures prove every declared supported v1/v2 source identity, identify any exact legacy-adapter class, and reject unlisted identities without generic archaeology.
- **Automated Evidence 5 — proportional platform journeys:** One Linux and one native Windows journey each start at the documented external or installed command and finish with a validated local PR branch; controlled GitHub boundaries prove remote calls without publishing a stable release during execution.
- **Automated Evidence 6 — subtraction and performance:** Repository evidence proves the retired paths and duplicate journeys are gone, the net production and test reductions meet the stated targets, recognition launches no ancestry subprocess, and the Linux/Windows timing targets are met.
- **Human Acceptance 1 — setup/recovery usability:** After independent Change Review, an authorized owner uses the reviewed local candidate bundle and the documented platform-native entry point on a new representative repository lacking a launcher, then confirms that target/release disclosure, failure guidance, and resulting branch are understandable. This pre-publication check performs no stable-release effect.
- **Human Acceptance 2 — upgrade/PR usability:** After independent Change Review, an authorized owner uses the same reviewed candidate through the installed Windows entry point on the Dagster ETL repository, inspects the concise summary and exact final publication prompt, confirms once, and verifies that the returned ordinary pull request is sufficient to merge, decline, or later revert the upgrade. This acceptance requires separate authority for its real remote effects.
- **Human Acceptance 3 — maintainer release usability:** After Human Acceptance 1 and 2 pass and before stable rollout, an authorized maintainer performs the documented Windows or Linux draft-bundle upload, exact release-tuple qualification, immutable publication, and post-publication verification route. The two platform entry points SHALL expose equivalent effects and recovery information. Stable publication and repository-setting changes remain separately authorized operations.

Each evidence label has one owning proof. Implementation must not add a second composed journey merely to repeat a guarantee already owned by a focused test or one of the two platform journeys.
