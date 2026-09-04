## Context

See [proposal.md](proposal.md) for the confirmed outcome and [research.md](research.md) for the repository baseline, failure history, migration inspection, Copier spike, Cruft disposition, and native GitHub capability research.

The existing architecture makes a local mutation safe by proving how the installation arrived at its current commit, constructing private and public plans, rerunning assessment before apply, and maintaining bespoke recovery evidence. The new architecture instead proposes a normal Git branch and pull request. That changes which facts are necessary: current OSGK ownership, exact incoming release, deterministic output, target-base identity, and remote-effect approval remain necessary; arrival history and active-branch rollback do not.

## Goals / Non-Goals

**Goals:**

- Make `osgk upgrade` a concise current-state check followed by isolated preparation and one confirmed branch/PR publication.
- Make external install and recovery a short invocation of the same release-bundled updater.
- Delete more production and test complexity than the replacement introduces.
- Preserve exact release authority, strict managed drift, partial `AGENTS.md` ownership, safe paths/types/links, callback-neutral operation, and useful failure state.
- Migrate the finite supported v1/v2 population without making legacy archaeology steady-state architecture.

**Non-Goals:**

- Repair an installation whose OSGK-owned bytes have drifted.
- Merge arbitrary project changes, manage fleets, install a GitHub App, host an updater service, or create a reusable-workflow platform.
- Add Copier, Cruft, Python, a package registry, a custom signature framework, or a generic updater/transaction/migration framework.
- Treat project-owned generated OpenSpec integration as OSGK-managed content.
- Guarantee automatic migration of every development-era or locally divergent installation.

## Decisions

### Ship one boring Node updater in one immutable release bundle

The release asset is a deterministic archive containing one Node entry point, its small internal modules only where a stable boundary warrants them, the canonical OSGK payload, one current manifest, finite compatibility manifests, and compatibility metadata. Node remains the only application runtime because it is already required by OSGK and OpenSpec.

The external route binds the credential-free canonical GitHub host/repository before using GitHub CLI to inspect the latest stable release, require immutable/non-draft/non-prerelease status, download its one named bundle, and verify the local asset with `gh release verify-asset` before extraction or execution. Release qualification first binds the independently reviewed source commit, proposed tag, candidate bundle digest, and internal manifest digest as one approved tuple; after publication it verifies immutable status and native release/asset attestation against that same tuple. Native attestation proves what GitHub published, while the reviewed tuple proves that asset is the qualified build. Thin Bash and Windows launchers only bind the repository root and invoke the same acquisition/updater contract. Release construction and publication likewise expose platform-native Bash and Windows commands over one Node implementation. Exact-version selection may be supported for recovery; `latest` is frozen to a concrete release before target inspection.

Pre-publication acceptance supplies the candidate archive path together with the reviewed canonical repository, proposed tag, source commit, bundle digest, and internal manifest digest. The updater verifies that complete tuple and archive containment before target inspection, labels the source as an unpublished candidate, and never falls back from a failed candidate check to a published release. Ordinary install and upgrade continue to require native immutable-release verification when no exact candidate tuple is supplied.

The release manifest and installed state include the root `osgk` and
`osgk.cmd` launchers as managed files. The human-auditable distribution
declaration names both exceptions alongside the namespace payload. Historical
compatibility manifests retain their historical namespace boundary; ordinary
migration adds the two current launchers from the incoming manifest.

Rejected alternatives:

- Copier failed the authorized net-maintainability threshold.
- Cruft has no compensating fit and weaker maintenance evidence.
- npm adds a second release identity, authentication route, and package lifecycle.
- a GitHub App, hosted service, or reusable workflow adds infrastructure unnecessary for an owner-triggered PR.
- tag/source-object traversal rebuilds release integrity already supplied by GitHub Releases.

### Use a complete current-state manifest, not a history ledger

The installed state has one schema and these required fields:

- `schema`;
- `release`: immutable GitHub Release tag plus attested bundle digest and manifest digest;
- `compatibility`: updater/state protocol and minimum Node, Git, GitHub CLI, and OpenSpec versions actually required;
- `managedFiles`: sorted entries containing normalized repository-relative destination, entry type `regular-file`, content SHA-256, and executable bit only where it affects use; and
- `agentsBlock`: marker revision and content SHA-256.

All projected `osgk-*` skills are ordinary `managedFiles`. Their canonical source-to-destination mappings belong to release and compatibility manifests, not installed state. The installed list contains current destinations only. Removal is `old.managedFiles - incoming.managedFiles`, so no tombstones are needed. Audit-only source commit/tree, build workflow, release URL, migration origin, and prior state may appear in release evidence or commit/PR text but do not authorize a future update and do not belong in installed state unless later implementation proves one is needed for exact release lookup.

Before preparation, recognition checks:

1. the state and incoming manifests are structurally valid and internally unique;
2. each managed destination is within an allowlisted OSGK namespace or qualified skill-projection root;
3. each current managed destination is a no-follow regular file with the expected digest and relevant executable bit;
4. one marked OSGK block exists in `AGENTS.md` and has the expected digest;
5. no active-checkout change overlaps a managed destination, managed-block bytes, or marker structure; project-owned `AGENTS.md` prefix/suffix changes are allowed; and
6. the exact committed base and repository topology are safe for an isolated worktree.

It does not walk history, locate a checkpoint, read unrelated product files, compare project-owned generated integration, or prove how current bytes arrived.

### Make one deterministic transformation

Given recognized old state and one exact incoming bundle, the updater mechanically builds an operation list:

- remove destinations present only in the old managed inventory;
- create or replace every incoming managed file from verified bundle bytes;
- replace only the marked block in `AGENTS.md`, preserving surrounding bytes exactly;
- invoke admitted OpenSpec setup for installation, or update only when declared incoming integration inputs differ from installed inputs;
- validate the generated shape and OSGK-owned result;
- write the new state last; and
- stage and commit exactly the resulting paths.

The implementation needs no arbitrary three-way merge. Any current managed mismatch is a refusal, not input to reconciliation. Git supplies isolation, diff, commit, review, rejection, merge, and post-merge revert.

### Make PR preparation the default without requiring a clean active checkout

The command resolves the containing repository and exact active `HEAD`. It reads status paths and only the bounded block bytes needed to resolve overlap, not unrelated file contents. Uncommitted changes outside the managed set are allowed, including staged or unstaged edits confined to project-owned `AGENTS.md` prefix/suffix content. A dirty managed path, changed managed-block bytes, or changed/ambiguous marker structure stops because the user would otherwise have two competing versions of OSGK-owned state.

For an available update, the updater:

1. selects exactly one credential-free canonical repository/remote and PR base, rejects conflicting fetch/push topology or an existing local/remote head, and derives a collision-free branch name from the release;
2. creates a temporary linked worktree at exact `HEAD` without changing the active branch, index, or files;
3. applies and validates the deterministic transformation;
4. stages only the disclosed diff and creates one commit;
5. displays release, base, branch, commit, changed-path summary, validation, remote, and proposed PR;
6. asks one final `Push this branch and open the pull request? [yes/no]:` question;
7. on exact `yes`, uses contained callback-neutral Git to push one explicit non-force source-to-destination refspec, then invokes `gh pr create` with explicit repository, base, and head arguments; and
8. returns the PR URL.

Blank, `no`, or other input causes no remote effect and reports the prepared local branch. `--prepare` performs the same flow but stops before the prompt. Headless invocation defaults to prepare-only unless explicit publish options and credentials are present; those inputs do not bypass the same exact remote disclosure.

If preparation fails before commit, the updater removes the worktree only when its identity and unchanged cleanup boundary are certain; otherwise it reports the retained location. After a nonzero or interrupted push/PR command, it queries the exact remote ref or PR identity before reporting the outcome. If push succeeds but PR creation fails or remains absent, it reports the pushed branch as an exact completed external effect and provides the explicit recovery command. If the remote result remains ambiguous, it reports that uncertainty and performs no compensating deletion. It never force-pushes or deletes the remote branch automatically.

### Keep installation and recovery on the same path

The intended normal install journeys are:

- **Absent target:** acquire and verify the bundle, disclose the absent target and release, create the repository, install/validate, and create its initial OSGK commit after the existing local confirmation required for creating the target.
- **Existing repository without OSGK:** acquire and verify the bundle, bind exact `HEAD`, prepare installation in an isolated branch/worktree, validate and commit, then use the same one remote-effect confirmation and PR route when a suitable GitHub remote exists. `--prepare` remains available.
- **Missing/obsolete launcher:** run the short external GitHub Release command with the explicit target; it immediately enters the same updater.

The installed stable entry point should be one platform-neutral command surface. Implementation may choose a small Node shim plus optional shell command wrappers, but the wrappers may not repeat acquisition or release logic.

### Precompute finite compatibility manifests for v1 and v2

The compatibility promise covers every canonical published stable tag from `v0.3.0` through `v1.9.7` whose peeled source commit appears in valid v1/v2 installed state, plus accepted pre-tag installed source identities `a893484a8bb4a88b427b722dde9ab64fd0b5aa12`, `92e7de84c4ecc36d3c4f617346e5fbc816edc1e8`, and `ea1847e349ae540bc2b724ea8c759840e93134f6`. Untagged development commits outside that finite list and damaged or locally divergent installations are unsupported/manual migration. Planning-time inventory must list the exact peeled commits and projection classes before stability; implementation may mechanically generate and verify the catalog but may not narrow this promise.

For each promised identity, release construction reads the canonical distribution boundary and `osgk-*` skills at that commit, maps the projection roots recorded by the valid old state, derives the managed block, and emits one release-bundled compatibility manifest. The current v1/v2 state `source.commit` selects that manifest.

Migration recognition compares current OSGK-owned surfaces with the selected compatibility manifest and the known historical block. On match it prepares the ordinary transformation and emits only the new state. V2's incomplete operation-relative `managedIdentities` may corroborate the result but do not define the complete future inventory. Target baseline, checkpoint, applied-from, public-plan, predecessor graph, and ancestry are audit evidence and are not consulted.

The planning compatibility inventory names the exact tag/commit set and records separately evidenced pre-tag v1 identities. If a promised identity cannot produce an exact installed OSGK-owned result—for example because target-specific generated content was incorrectly treated as managed—Plan Review must receive that exact exception before stability and either name one isolated adapter class or obtain an owner decision to change support. Any adapter runs once before steady-state recognition, is excluded from normal updater modules, and is retired when the last declared predecessor support window ends. Uncataloged development commits and damaged/variant installations receive a manual-migration message rather than permanent generic archaeology.

### Keep OpenSpec as one explicit integration boundary

The updater owns OSGK bytes and the marked block. It calls the exact admitted OpenSpec executable inside the isolated worktree for installation setup. During upgrade it calls OpenSpec update only when the incoming release changes declared tool/profile/OpenSpec integration inputs; otherwise it preserves project-owned generated content and performs only the cheapest applicable compatibility validation. The adapter passes only the supported tool/profile configuration, validates the expected generated shape when generation runs, and includes that generated diff in the PR.

The generated `openspec-*` files and `openspec/config.yaml` remain project-owned. Their hashes are not installed-state authorization facts, and independent later edits do not invalidate OSGK recognition. Installed state records only the minimal integration-input revision needed to decide whether regeneration is required. Executable resolution belongs in this adapter only; release discovery, manifest comparison, and file transformation must not import it. This removes the current bootstrap's early dependency on broader OpenSpec modules and avoids invoking OpenSpec during read-only recognition or an upgrade whose integration inputs are unchanged.

### Design the tests around unique risks and delete the overlapping journeys

Retained automated families are:

- pure manifest parsing, normalization, uniqueness, compatibility, and current-state classification;
- managed-path, mode, type, link, collision, and exact drift refusal;
- managed-block replacement with arbitrary preserved prefix/suffix;
- deterministic old/incoming inventory transformation;
- native GitHub Release adapter parsing and verification failure handling;
- Git worktree/branch isolation, managed-path overlap, staging, commit, partial remote effect, and prepare-only behavior;
- v1/v2 compatibility-manifest generation and selection, plus only any proven irreducible legacy case;
- the narrow OpenSpec adapter; and
- one complete Linux and one complete native Windows install/upgrade/PR-preparation journey, with remote calls represented by the smallest faithful controlled GitHub boundary unless separately authorized real observation is required.

Each claim has one owning level. Bootstrap, acquisition, release, Toolkit Sync, and first-usable-release may not each replay the full lifecycle. Test infrastructure for the Copier spike is disposable and does not enter production.

### Delete the old architecture in the same delivery

The implementation is not accepted while the new path merely coexists with the old. After the compatibility inventory proves which bridge is needed, execution removes or collapses:

- steady-state v1/v2 checkpoint search, 10,000-commit ancestry walk, rebase-gap proof, and predecessor-object/source comparison;
- minimal Git predecessor acquisition and release-evidence closure used only by that recognition;
- full assessment replay before apply;
- duplicate private/public plan payloads and digests not needed by isolated preparation;
- active-branch and bespoke mutation-recovery paths;
- copied Bash/PowerShell tag/commit/tree/blob bootstrap programs;
- credential server/responder code and its platform transport tests when native `gh release` operations replace authenticated Git;
- the five-file early bootstrap module graph;
- redundant source qualifiers, wrappers, forwarding modules, state fields, documentation, and accepted requirements;
- duplicate complete journeys and their fixtures across the five measured integration files; and
- compatibility code immediately after its declared support window ends.

Every retained old component must name one supported installation class that cannot use the replacement. Sunk implementation effort is not a reason to retain it.

### Use quantitative outcomes as architecture checks, not arbitrary quotas

At the baseline, the directly relevant machinery is approximately 1,991 production lines plus 1,537 lines in five overlapping integration files. Delivery should demonstrate:

- at least 1,000 net production lines removed from those machinery surfaces after counting replacement updater/release/launcher code;
- at least 40% fewer lines across those five integration families, with at most two complete cross-platform journey implementations rather than five overlapping families;
- steady-state managed-state recognition under 2 seconds on the reference Linux repository and under 5 seconds on the native Windows Dagster-scale repository, measured from target inspection start to recognized/drift result and excluding network download;
- no Git ancestry command or per-history-commit subprocess in steady-state recognition;
- a default focused test tier under 30 seconds, preserving the accepted repository target, and intentionally triggered platform journeys with recorded elapsed time rather than inclusion in every focused correction;
- one short documented external install/recovery sequence using native `gh release` commands instead of the current manually copied release traversal; and
- one installed user command, one release bundle, one transformation engine, and one state manifest.

If implementation cannot meet the net deletion or architecture constraints, execution must stop for plan correction rather than relax the targets by adding another layer. Exact line counts are diagnostic; a small justified deviation may be assessed in review when all architectural simplification outcomes are directly demonstrated.

## Risks / Trade-offs

- **Immutable GitHub Releases are currently disabled in the canonical repository** → Enable them only under separate exact external-effect authority before the first supported bundle publication; do not publish the new route without native attestation.
- **A current GitHub CLI feature may be absent on an older machine** → The bundle compatibility contract declares the minimum version that supplies `release verify-asset`; the short path fails with one upgrade instruction rather than recreating verification.
- **Allowing unrelated active-checkout dirt could hide overlap** → Inspect status names and compare only the marked block/markers when `AGENTS.md` is dirty; reject managed destinations or actual block overlap and prove the active checkout is unchanged before and after preparation.
- **Project-owned generated OpenSpec changes may conflict with project edits** → Surface the conflict in the isolated branch/PR; do not treat generated content as OSGK-owned or silently repair it.
- **Compatibility manifests may not reproduce unusual historical installations** → Support only mechanically proved identities, isolate one-time legacy recognition by named class, and route other cases to explicit manual migration.
- **A push can succeed before PR creation fails** → Report the exact remote branch and retry command; never claim atomic remote effects or delete the branch automatically.
- **One large architecture change has broad deletion risk** → Sequence delivery through characterization, new engine, migration proof, route cutover, and deletion while keeping one coherent outcome and one final reviewed checkpoint.

## Migration Plan

1. Generate and verify the historical compatibility inventory before changing production recognition. Classify each known supported v1/v2 source identity as current-state migratable, named legacy-adapter, or unsupported/manual.
2. Implement the manifest model and pure current-state recognition independently of release acquisition or Git mutation.
3. Build the deterministic transformation and narrow OpenSpec adapter, then prove them in isolated local worktrees.
4. Build the deterministic release bundle and native GitHub CLI acquisition/verification adapter. Under separate publication authority, enable immutable releases only when the candidate is ready; no planning or ordinary execution step changes repository settings.
5. Route Bash and Windows installed launchers and short external install/recovery commands to the same updater. Add `--prepare`, then add the one confirmed push/PR boundary with equivalent prompts, effects, and recovery on both platforms.
6. Exercise supported v1/v2 migration into the new state and the two platform journeys.
7. Remove the superseded code, state fields, specifications, documentation, tests, and fixtures in the same delivery. Retain a legacy adapter only for the exact class proven necessary in step 1 and record its release-window retirement condition.
8. Publish no stable release during Change Execute. Use the reviewed local candidate bundle for pre-publication setup and upgrade acceptance. After independent Change Review and explicit Human Acceptance 1 and 2, release publication remains a separately authorized operation under the changed release contract and must pass the equivalent Windows or Linux publication entry point plus post-publication verification.

Rollback before merge is ordinary Git restoration to this plan's base. During later production rollout, a declined/closed upgrade PR leaves the installed repository unchanged; a merged upgrade uses ordinary Git revert. A published immutable OSGK release is never mutated or deleted; a defect requires a superseding release.

## Documentation Plan

- **Canonical user installation and upgrade:** Human users need one complete route from prerequisites to a prepared installation or upgrade. `ADD` `.openspec-kit/docs/install-or-upgrade.md` as the sole canonical user procedure. It identifies Codex and Pi as compatible harnesses; states Git, Node, GitHub CLI, authentication, OpenSpec, committed-baseline, remote, Pi extension, trust, and provider prerequisites; and routes new-repository installation, existing uninstalled repository installation, ordinary launcher-based upgrade, missing/obsolete-launcher recovery through the downloaded bundle's `upgrade` action, and managed-drift or unsupported-state refusal. It provides paired Bash and PowerShell commands, `--prepare`, remote-confirmation, retained-worktree, and safe recovery meaning without copied version ownership. Proof: semantic documentation/link checks and the completed Linux/Windows entry-path evidence.
- **User onboarding and entry points:** Human users need a short path after installation, while maintainers need an unambiguous source-repository front door. `UPDATE` `.openspec-kit/docs/getting-started.md` to explain first use after installation rather than setup; `UPDATE` `.openspec-kit/README.md` to link the canonical install/upgrade and post-install guides; `UPDATE` root `README.md` as a concise overview and audience router; and `DELETE` `docs/getting-started.md` so maintainer documentation cannot compete with the installed user guide. All other README, Pi, setup, and index references route to the one canonical user procedure rather than reproducing its commands. Proof: in-context writing evaluation, link checks, and focused ownership assertions.
- **Maintainer setup architecture:** Maintainers need current-state recognition, managed-drift refusal, isolation, release acquisition, and recovery ownership without a second user procedure. `UPDATE` `docs/toolkit-setup.md` as maintainer-only architecture and maintenance guidance and `UPDATE` `docs/README.md` to distinguish user documentation under `.openspec-kit/` from maintainer documentation under `docs/`. Proof: documentation-neighborhood inspection and focused link/ownership checks.
- **Release operation:** Maintainers need Bash and Windows entry points for candidate assembly, draft upload, native immutability/attestation verification, publication authority, and superseding-release recovery. `UPDATE` `docs/release-readiness.md`. Proof: focused release-adapter tests plus non-publishing Linux and Windows candidate dry runs; actual publication requires later authority.
- **Architecture and ownership:** Maintainers and agents need the release bundle, installed manifest, deterministic transform, OpenSpec boundary, compatibility window, and deletion decisions. `ADD` or `UPDATE` the focused architecture explanation selected from the project documentation map and link it from `docs/README.md`. Proof: in-context writing evaluation, link checks, and independent review.
- **Removed routes:** Users must not discover obsolete source-clone, PowerShell/Bash traversal, active-branch mutation, or ancestry-repair guidance. `DELETE` or `UPDATE` those commands and troubleshooting sections across directly linked setup/release documentation. Proof: repository search for retired command fragments and route assertions.

## Open Questions

- The implementation may choose ZIP or tar-compatible deterministic bundle packaging after measuring the smallest cross-platform extraction boundary; this does not change the one-bundle manifest or trust contract.
- The exact minimum GitHub CLI version will be set from the first version that reliably supplies `release view --json isImmutable` and `release verify-asset` on supported Windows and Linux systems.
