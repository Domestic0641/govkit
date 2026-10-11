# Linux host feasibility assignment — Project-local OpenSpec for OSGK

## Assignment

Independently assess whether **OpenSpec 1.14.1 (or a newer verified stable successor)** can be provided as a **project-local, version-pinned CLI** in a Linux OSGK-enabled project, while preserving reproducible installs, OSGK's exact CLI contract, generated upstream skills, normal linked worktrees and existing governance boundaries. The current accepted Kit pins 1.8.0 globally. This is a feasibility assessment **only**, not an instruction to upgrade or implement. Do not invoke Codex or ChatGPT Work or delegate to another agent without the owner's express permission.

This assignment is intended to be comparable with an independent Windows host assessment. Return F01–F10 with direct observed evidence, a precise smallest viable design and a candid GO / CONDITIONAL / NO-GO recommendation. Do not assume that an OSGK source-root npm dependency is distributed to consumer projects.

## Inspection basis and safety

- Repository: `Domestic0641/openspec-governance-kit`; inspect root `AGENTS.md` and relevant governance/operations standards before actions.
- Reference source checkpoint: `b62412d08a1814bde9fa20f4359113f9c8baa2c0` on `change/confirm-governed-frame`; verify current checked-out and remote identities and note any differences. Accepted/default branch may be different.
- Primary sources: `.openspec-kit/config/openspec-compatibility.json`, `.openspec-kit/bin/openspec-preflight.mjs`, `.openspec-kit/bin/osgk-updater.mjs`, `.openspec-kit/distribution.txt`, `.openspec-kit/docs/openspec-integration.md`, `.openspec-kit/docs/install-or-upgrade.md`, `.openspec-kit/config/openspec-generation/` and relevant tests.
- Upstream: compare `Fission-AI/OpenSpec` `v1.8.0` and `v1.14.1`, verify most recent stable release before any optional test. The 1.14.1 published package declares `@fission-ai/openspec`, CLI `bin/openspec.js` and Node `>=20.19.0`.
- **Initial authority: READ-ONLY.** Inspect and report; no package install, file-writing test, worktree creation, `init/update`, repo or branch mutation, npm/global settings change, live model dispatch, authentication change, push or PR under READ-ONLY. A test creating temporary files or downloading a package is an effect and needs a separate, precisely bounded approval.

## Read-only assessment

1. Identify OS distribution/kernel/architecture, actual non-sensitive Node/npm/Git versions and executables, `openspec` command versions/locations (`command -v`, `type -a`, `readlink -f` where safe), current repository and registered worktree topology. Record only sanitized path identities; do not show private PATH contents, tokens or user homes.
2. Inspect the current Kit global-PATH preflight and how generated skills issue bare `openspec` commands. Decide whether a small OSGK-managed tooling folder containing an exact manifest/lock, and a process-scoped executable route, can make **all** calls use the same local package without editing the application manifest or permanently changing PATH.
3. Compare installation options: local dependency in the project's checkout; package installation per worktree; safe reuse of existing npm cache or a qualified versioned local path; continuation with global pin. Avoid a daemon, vendor tree or generic version registry without a proven necessity. Identify dependency downloads, npm lifecycle script controls, offline and partial-install recovery.
4. Inspect upgrade contract drift: Doctor/Status/Instructions/Archive/schema/templates, generated profile and Apply; nested tasks, sourcePath/line, `skip_specs`, strict validation (including requirement-text warnings), CLI completion states, and the Kit's `--strict` policy. Identify work required without changing accepted spec meaning.
5. Identify concrete realistic Linux failure modes: shell login vs noninteractive agents, PATH inheritance, direct `node .../bin/openspec.js` invocation, executable permission/shebang, symlink/realpath aliases, path spaces/unicode, missing `node_modules`, version shadowing, process-scoped environment not inherited by agents, concurrent worktrees, package cache unavailability, failed download and interrupted provisioning.

## Optional one-envelope disposable smoke test (only after separate owner approval)

If read-only inspection cannot answer F02–F09, first show **one** bounded test preview: exact scratch root, proposed commands, pinned version/package source, effect types (npm network/cache and temporary files), private/provenance data avoided, budget/stop conditions and cleanup plan. Obtain one explicit approval for the complete envelope rather than approval for each mundane command. If no approval, mark the relevant items **Proposed/not tested** and stop there.

Once approved, prefer a new disposable scratch project and a scratch npm cache. Do not touch the active OSGK or application checkout, real Git worktrees, accepted specs, global npm installation/config, login profiles, service processes or live model sessions. Pin the manifest and lock; use package-manager flags that suppress audits, telemetry and scripts where appropriate and verify the published CLI still works with those settings. No `latest`, silent fallback to a global CLI or implicit network installation during normal task execution.

Test proportionately:

- Exact package/version identity by direct local CLI invocation (not merely package metadata), with global OpenSpec unavailable in the scoped test process.
- One small `spec-driven` disposable project using the pinned CLI; status, schema/template, Apply task progress and nested checkbox behaviour. Verify generated skills' bare `openspec` call resolves to the same tested package **in the intended agent execution scope** or report that actual agent integration remains unverified.
- Disposable analogue of fresh and resumed Git worktrees: show how the package and lock are found or installed; measure ordinary startup, cold setup and repeat setup costs. Do not launch Paseo or real agents for this test.
- Missing binary, wrong version, wrong/corrupt pin, unavailable cache, interrupted provisioning and no-global-fallback refusal. Simulate only inside scratch; don't create damage in the real checkout.
- Strict validation on a sanitized representative OSGK spec sample when locally available and authorized; distinguish new long-text warnings from actual format/contract failures. Don't rewrite any canonical spec.

## Required F01–F10 return

For each item state **Observed / Source-supported only / Proposed-not-tested / Blocked-unsafe / N/A**, the inspection or command, sanitized actual output, source/host checkpoint and remaining uncertainty:

- **F01:** Linux OS, process/agent context, Node/npm/Git/OpenSpec executable/version inventory.
- **F02:** Exact local npm package install/lock/version and package provenance.
- **F03:** End-to-end local CLI identity, no global fallback and subprocess executable equality.
- **F04:** Bare generated-skill commands using the same local CLI in realistic agent context.
- **F05:** Minimal changes to OSGK preflight/updater and compatibility contract.
- **F06:** Worktree fresh/reused behaviour, timing/overhead and absent-package recovery.
- **F07:** v1.8 → v1.14.1 CLI, schema, task, Apply and generated-shape compatibility.
- **F08:** Exact strict-validation findings and whether their remediation is bounded.
- **F09:** Reproducible refusal/recovery without leaking state or changing global tools.
- **F10:** Whole operator/install/normal-use burden vs retaining global OpenSpec.

## Report format

Return: inspected repository/commit and Linux environment, an F01–F10 evidence table, exact practical experiment effects (if any) and residual files, compatible/adapt/blocking matrix, preferred minimum viable execution route, proposed precise OSGK file-owner mutations (advisory only), costs/maintenance burden, unknowns, and **GO / CONDITIONAL / NO-GO** for Linux. Explain how evidence should affect the timing of the separate planning and Change Execute improvements. Distinguish direct host results from source-only inference. Use no credentials, unrelated logs, raw transcript or unverifiable success claims.

Do not implement, capture an improvement, alter a roadmap or change, publish, merge, or grant future permissions. Return a portable text report for the owner to compare with the Windows result.
