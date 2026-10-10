# Project-local, pinned OpenSpec runtime and compatible upgrade

This is an advisory improvement proposal. Capture does not grant roadmap, change, implementation, acceptance, publication, or deployment authority.

- **Title:** Project-local, pinned OpenSpec runtime and compatible upgrade
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

OSGK currently requires a globally available, exact OpenSpec 1.8.0 command. The same host may serve OSGK source development and several OSGK-enabled application projects, potentially from distinct Git worktrees. A shared global executable can be missing, shadowed, at the wrong version, or unintentionally changed while another project is using it. It makes otherwise independent projects depend on machine-wide setup, and creates avoidable friction when qualifying a newer OpenSpec release.

The desired result is an **independently reproducible, version-pinned OpenSpec CLI for each OSGK-enabled project**, installed and resolved through a small supported OSGK workflow without needing the user to install or change OpenSpec globally. The existing governance, OpenSpec lifecycle semantics, source integrity and independent project ownership must remain intact. Worktree and Windows behaviour must be practical for normal use.

## Current understanding and evidence

Read-only inspection of `Domestic0641/openspec-governance-kit` at remote checkpoint `b62412d08a1814bde9fa20f4359113f9c8baa2c0` identified:

- `.openspec-kit/config/openspec-compatibility.json` requires exact `1.8.0` and defines structured CLI, schema and generated-workflow expectations.
- `.openspec-kit/bin/openspec-preflight.mjs` resolves `openspec` from PATH, checks the version and executable identity, and probes Doctor, Status, Apply Instructions, schemas and templates. Its Windows `.cmd` launch path receives special treatment.
- `.openspec-kit/bin/osgk-updater.mjs` calls PATH-resolved `openspec init` and `openspec update` in consumer repositories. Upstream-generated `openspec-*` skills also use the bare `openspec` command.
- The distribution includes `.openspec-kit/`, `osgk*` launchers and `osgk-*` skills, **not** OSGK source `package.json` dependencies or generated upstream skills. Adding a dependency only to the OSGK source root would not install OpenSpec in consumer projects.
- OSGK currently has no per-project OpenSpec runtime and explicitly treats global OpenSpec as a separate prerequisite. Independent worktrees do not automatically share untracked `node_modules`.

Upstream OpenSpec **1.14.1** was the latest verified release on 2026-10-10. Its npm package declares a CLI (`bin/openspec.js`) and Node.js `>=20.19.0`. Compared with 1.8.0, it preserves the essential `spec-driven` and Apply mechanics while adding clearer per-task verification, task-group-owned tests/docs, task source path/line handling and blocked/completed-state guidance. New strict warnings for requirement bodies over 500 characters may affect OSGK's existing accepted specifications. The original advisory findings were **source-level only**. The subsequent [Linux assessment](linux-assessment.md) now supplies bounded host observations: pinned local execution and core CLI checks passed, but strict validation failed for all 21 copied canonical specs. Real-agent/installer integration and Windows feasibility remain unqualified.

Related active packets cover compatible OpenSpec workflow generation, variant installations, root/path preflight and Windows Paseo worktree paths. They are relevant dependencies or adjacent defects, but the inspected canonical `main` packet inventory contained no exact duplicate of this per-project runtime outcome. The receiving agent reconfirmed the canonical repository, unique packet identity and absence of a matching open intake PR on 2026-10-10 at `main` commit `a78eeff78fee987cce610a730775bcf48774a460`.

See [evidence.md](evidence.md) for direct source locations and limitations.

## Exploration, ideas, and options

1. **Remain global and pin the version.** Lowest immediate implementation cost, but leaves cross-project coupling and global-tool maintenance with the user.
2. **Project-local npm installation, manifest and lockfile (leading candidate).** Place the managed tooling contract under a small OSGK-owned path, not in each application's root dependency manifest. Resolve and qualify one exact CLI for installation, preflight and all generated workflow calls. Commit only the manifest/lockfile and managed source; ignore installed package files. Test per-worktree installation and reuse before selecting it.
3. **Versioned user-level shared runtime or package cache.** Could reduce worktree provisioning, but adds resolution/ownership complexity. Choose only if measurements justify it; a normal npm download/cache is not a reason to build a new service or registry.
4. **Vendor/bundle OpenSpec source or `node_modules` into the OSGK release.** Reduces dependence on remote package acquisition but enlarges distribution, audit and upgrade responsibility. Not preferred without proof that a pinned local npm package is insufficient.
5. **Upgrade OpenSpec but retain the global runtime.** An acceptable fallback if local installation is not viable; it does not solve the cross-project dependency.

A project-local pin must not be treated as sufficient on its own. The decisive question is whether *every* actual invocation—including upstream skills calling bare `openspec`, the Kit updater, preflight and detached worktrees—uses the same, verified local version on both Linux and Windows without a silent global fallback.

## Recommendation and likely value

Complete comparable Linux and Windows feasibility assessments first, combining current-host inspection with **separately authorized, isolated disposable smoke tests** only if necessary. Prefer the smallest project-local, exact-version installation and executable-resolution path that preserves OSGK's managed distribution, upgrade and source-trust contracts. Avoid modifying project application manifests or global user tooling.

Prioritize a compatible upgrade and prevent additional oversized requirement descriptions rather than letting specification debt grow. The owner requested preservation of a bounded agent revision followed by a check that meaning is unchanged: preserve every obligation, condition, exception and existing scenario; add scenarios for extracted requirements; compare original and revised meaning, then validate structure and delta/archive applicability. Stop for genuine ambiguity or material scope changes, not for each mechanical revision already covered by approval.

If both hosts establish reliable local resolution, acceptable worktree cost and a qualified meaning-preserving migration, recommend the local runtime and upgrade as a coherent transition before the proposed planning and Change Execute improvements when that sequence is justified. The Linux strict findings mean the transition is not yet ready, not that the upgrade should be abandoned. Keep the existing 1.8.0 runtime until separately approved delivery. If remaining evidence instead supports a narrower transition, state the concrete reason without making workflow improvements depend on unproven integration.

OSGK-enabled consumer projects can encounter the same strict-validation change when their runtime advances. Their specifications were not included in the 249 Linux findings. Cleaning this source repository does not migrate consumer projects; a later upgrade design must qualify target-owned inspection, repair, approvals and recovery.

The external advisory packet describes a planning draft and proposed Change Execute corrections; their approval or readiness is not established by this capture. If the upgrade is later adopted, avoid reimplementing upstream task or Apply mechanics. Retire overlapping `rules.tasks` prompts only through that separately approved work, while retaining OSGK-specific governing requirements. Preserve independent review, execution authority and proper distinction between routine within-scope fixes and genuinely owner-facing stops.

Likely value: project isolation, repeatable onboarding and upgrades, fewer global-version conflicts, safer multi-project operation, and a stable runtime foundation for the planning and execution improvements.

## Related proposals and roadmap fit

This is **Governance Kit-owned**, not an application-project feature. Related active Kit improvements include `force-compatible-openspec-workflow-generation`, `variant-upgrades`, `canonicalize-openspec-preflight-root-identity`, and `preflight-windows-paseo-worktree-paths`. Reuse applicable findings; do not absorb their independently owned defects automatically. The receiver inspected the active `cli-agent-actions` roadmap at the canonical capture baseline. Its frame, placement and Change Initiate outcomes do not own this runtime capability. This remains a separate advisory proposal; it starts no roadmap item or change.

## Optional supporting material

- Detailed current source findings and host evidence requirements: [evidence.md](evidence.md)
- Linux results, migration guidance and remaining gaps: [linux-assessment.md](linux-assessment.md)
- Full sanitized commands, outputs, timings, lock and fixture scripts: [linux-assessment-evidence.json](linux-assessment-evidence.json)
- Alternatives, design boundary, sequence and feasibility thresholds: [support-brief.md](support-brief.md)
- Complete Linux assessment assignment: [linux-feasibility.md](linux-feasibility.md)
- Complete Windows assessment assignment: [windows-feasibility.md](windows-feasibility.md)
- Independent Windows Option 3 S1–S7 report and Dagster strict-validation inventory: [Windows shared-version follow-up](windows-version-selection-followup.md)
- Recovered Windows test sources, corrections, command outputs and explicit missing-evidence disclosure: [Windows source evidence](windows-version-selection-evidence.json)
- Complete preserved PR #106 comment 6099071900: [previous Windows feasibility report](windows-previous-feasibility-report.md)
- Compare the two returned reports: [assessment-comparison.md](assessment-comparison.md)

These documents preserve the full host-specific inspection, evidence-gathering, optional test-approval and report instructions from the owner's advisory ZIP. They are assignments, not completed assessments. F01–F10 remain the shared evidence contract. Bounded Linux findings are recorded separately; Windows findings remain pending. Each assessor starts read-only and must obtain separate approval before any disposable test writes or package downloads.

## Boundaries and limitations

No local Linux or Windows installation, worktree, agent subprocess, npm command or OpenSpec 1.14.1 validator was run in this external assessment. Neither feasibility nor final design is proven. No existing active worktree, accepted change, credentials, global environment, generated skills, source content, release, or live agent may be modified by capturing this proposal. Test-only local writes and package downloads require their own bounded approval and containment. No automatic user-global PATH or npm configuration changes, new daemon, task framework, package registry, credential handling, unrelated protocol redesign, or broad specification rewrite is requested. Exact capture, branch, commit, push and draft PR effects remain separately gated.
