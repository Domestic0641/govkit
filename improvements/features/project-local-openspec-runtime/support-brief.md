# Project-local OpenSpec — alternatives, boundaries, and sequencing

## Why assess this before the two proposed OSGK workflow improvements

The owner-supplied external packet describes the workflow improvements below. This capture preserves their proposed relationship; it does not establish approved plans or choose an implementation sequence. The [evidence record](evidence.md) identifies the source and inspected checkpoints.

The proposed planning change aims to make change objectives smaller and complete, group independently verifiable tasks into meaningful working increments, state task-specific verification, sequence cheap faithful checks before costly qualification, and anticipate bounded effects. OpenSpec 1.14.1 already provides much of the native task-authoring guidance. If an upgrade is later approved, trim the overlapping `rules.tasks` guidance for 1.8.0 through that work, while retaining OSGK's outcome, evidence, owner-decision and lifecycle rules.

The proposed subsequent Change Execute change aims to keep ordinary implementation/test/fixture/debug fixes autonomous within a stable reviewed scope, prevent an upstream Apply pause from automatically becoming an owner-facing escalation, limit repeated Plan Review/Change Update cycles for incidental corrections, and consider one bounded effect envelope approved at Execute entry. A meaningful design/permission expansion still requires its proper review and owner decision. Both upstream Apply versions pause generically on errors and design issues; neither supplies OSGK's governance. A newer pinned runtime may reduce CLI integration rework, but does not itself solve execution interruption.

If the runtime upgrade is small and passes host qualification, recommend delivering it first so both workflow changes target the settled OpenSpec version. If cross-host qualification reveals genuine blockers, recommend deferring the runtime change without making either workflow improvement depend on an unproven local integration. The owner must separately approve the eventual sequence.

## Minimal implementation alternatives to investigate

**A. Global exact pin.** Retain preflight and generated skills. This is today's known basis and lowest development effort. Its weakness is machine-wide coupling and per-user provisioning. It is a legitimate fallback, not a failure.

**B. Local npm dependency per project (preferred candidate).** Commit one OSGK-managed manifest/lock in a small tooling directory. Install exact dependencies there as a qualified operation, rather than adding to the application's `package.json` or vendoring `node_modules`. Deliver reliable CLI resolution and immutable identity through normal OSGK entry points, including the bare `openspec` command that upstream skills produce. Qualify that approach on both hosts and separate worktrees. Do not assume `npm exec` or `npx` can never download a different version or fall back globally; inspect their exact semantics before selecting them.

**C. Reuse a versioned user-local install or npm cache across worktrees.** Potentially cheaper, but shared install ownership, version selection, cleanup and concurrent worktree consistency can outweigh savings. Do not build an independent cache daemon or registry without measured need. Existing npm content caches are not equivalent to a governed install identity.

**D. Vendor an OpenSpec tree or packaged dependencies in the OSGK release.** Adds bundle size, license/provenance review, patching and maintenance work. Reject unless B cannot satisfy an essential offline/distribution requirement.

**E. Upgrade first, localize later.** May reduce the immediate breadth of change when host dependencies prevent safe localization. It still requires the separately qualified global version and subsequent resolution migration.

## Architectural questions the two hosts must settle

1. **Where should the manifest, lock and executable live?** The source `package.json` is not distributed. `.openspec-kit/` is distributed but currently source-owned/managed. Consumer application manifests should remain untouched. Decide exact managed paths only after reviewing updater ownership and recovery.
2. **How does a generated bare `openspec` invocation use the right binary?** CLI wrappers or scoped PATH injection must apply to shell commands dispatched by both supported agent clients as well as OSGK's own spawned processes; matching preflight alone is insufficient. Avoid a machine-wide PATH change and silent fallback.
3. **What persists across Git worktrees?** Fresh linked checkouts may have no installed packages. A pinned lock alone is insufficient unless a correctly versioned local install can be restored or reused predictably in each worktree, without refreshing the whole package on every agent task.
4. **Can a qualified installed version survive partial failure?** Consider missing/corrupt local binary, lock mismatch, package download failure, interrupted setup, multiple worktrees and upgrade rollback; distinguish recoverable setup from governed project mutation.
5. **Does the new version respect existing OSGK CLI and generated-skill contracts?** Compare exact `status`, `instructions apply`, `doctor`, schemas/templates, version/provenance and `skip_specs`; preserve task path/line and nested progress. Evaluate `--strict` rule-length warnings separately from genuine contract breakage.
6. **How does setup work on both hosts?** Measure Node >=20.19.0 and npm prerequisites; Windows `openspec.cmd`, PowerShell/CMD, path spaces and long paths; Linux shebang, permissions, symlinks and noninteractive agents. Do not promise one OS based on a fixture run from the other.
7. **How does OSGK's own installation pipeline handle this?** Current updater runs upstream `init/update` with a global command while installing kit-managed files on isolated branches/worktrees. Preserve exact release signature/provenance and managed-file collision rules. Determine whether the tooling install belongs before, within or after the qualified project setup transaction; do not hide effects in a release script.

## Provisional test and decision threshold

The **smallest sufficient positive case** is a reproducible, exact-version OpenSpec CLI in an isolated Linux project and Windows project; the same selected CLI handles normal OSGK preflight, upstream generated skills and installer use; one fresh and one reused worktree can operate without global OpenSpec; existing project files and global settings remain unaffected; failures produce clear recovery; normal setup overhead is acceptable to the owner.

An optional broader integration check is justified only if the smaller case cannot expose a material conflict. Avoid production deployment, live model dispatch, remote branch publication, unrelated tests, or full historical spec migration solely to prove feasibility.

**GO:** Both hosts demonstrate that outcome with bounded changes and manageable strict-validation remediation; recommend one governed local-runtime + version-upgrade change, then planning and execution.

**CONDITIONAL:** One host is unverified or one integration assumption fails without clear material impact; specify exactly which additional test or redesign is needed. Do not claim full cross-host viability.

**NO-GO FOR NOW:** Local resolution requires invasive tool/agent rewrites, repeated expensive bootstrap per worktree, global state mutation, trust/security compromises or extensive unrelated spec rewrite. Retain global pin and proceed with version-neutral planning/execute improvements; revisit localization with evidence.

## Changes and file owners likely affected, not an authorized manifest

- `.openspec-kit/config/openspec-compatibility.json` — supported version/structured contract
- `.openspec-kit/bin/openspec-preflight.mjs` — exact executable selection and proof
- `.openspec-kit/bin/osgk-updater.mjs` — install/update invocation and qualifying transaction
- `.openspec-kit/distribution.txt` and release tooling — managed tooling layout and release input
- `.openspec-kit/docs/install-or-upgrade.md` and `openspec-integration.md` — operator journey and compatible runtime description
- `.openspec-kit/config/openspec-generation/` and generated upstream skills — regeneration from upstream, never hand-edit generated output
- OSGK package/version-specific tests — Linux/Windows, worktrees, pin identity, failed provisioning and integration contracts
- A minimal managed local tooling manifest, lockfile and ignored installation path if proven necessary

Do not edit accepted specifications, planning or execution instructions, default branch, or any listed file in the feasibility phase.

## Host assessment assignments and comparison

Give each assessor its own full assignment: [Linux feasibility](linux-feasibility.md) or [Windows feasibility](windows-feasibility.md). Each document contains the host-specific read-only inspections, optional separately approved disposable tests, F01–F10 evidence requirements and report format. Neither assignment authorizes installation, test writes, agent dispatch, implementation or publication.

After both reports return, use the [assessment comparison guide](assessment-comparison.md) to compare their evidence and recommend the next owner decision. Do not treat these preserved instructions as host results or an approved implementation sequence.

## Reconsideration conditions

Reconsider the preferred sequence if both host results contradict the same assumption, if the upstream stable version changes before implementation, if the new validator would force extensive reauthoring of accepted canonical specifications, if installing locally materially slows every new worktree, or if a simpler supported per-project invocation becomes available. The eventual owner decision controls scope and sequence.
