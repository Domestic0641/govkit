# Project-local OpenSpec — source evidence and feasibility requirements

This file preserves read-only source observations. It is **not** evidence that a local OpenSpec runtime has passed on either host.

## Provenance

- **OSGK repository:** `Domestic0641/openspec-governance-kit`
- **Inspected remote change branch:** `change/confirm-governed-frame`
- **Inspected exact commit:** `b62412d08a1814bde9fa20f4359113f9c8baa2c0`
- **Canonical main commit inspected for related active improvement packets:** `a78eeff78fee987cce610a730775bcf48774a460`
- **Upstream baseline:** `Fission-AI/OpenSpec` tag `v1.8.0`
- **Upstream candidate:** `Fission-AI/OpenSpec` tag `v1.14.1`, published 2026-10-06; latest verified GitHub release at review time (2026-10-10)
- **Inspection method:** GitHub remote source and release API, not host execution
- **External attribution:** Owner-supplied `OSGK_Project_Local_OpenSpec_Improvement_Handoff_Pack.zip`, prepared 2026-10-10; its `candidate/` documents and `handoffs/00-external-governed-work-packet.md` supplied the research and drafted realization. The advisor's model and identity were not specified.
- **Receiver verification:** On 2026-10-10, the governed receiver independently confirmed the canonical updater identity, matching checkout remote, default `main` and capture baseline `a78eeff78fee987cce610a730775bcf48774a460`. It inspected the complete canonical tree, active proposal summaries, four related packets, active roadmap, open PR list and proposed branch identity. No duplicate or matching intake was found. Local `main` was not used as the capture base.
- **Source recheck:** At that canonical baseline, the receiver confirmed the 1.8.0 manifest, global-runtime integration guidance, distribution boundary, preflight executable resolution and updater invocation. GitHub's upstream release API still returned 1.14.1 as latest; its package metadata, schema and Apply skill support the candidate's stated Node and task guidance. Access date: 2026-10-10. These checks do not establish host feasibility.
- **Local capture authority:** The owner approved the three-file capture and `improvement: project-local OpenSpec runtime` checkpoint, then explicitly waived workspace-placement prerequisites for a temporary Git worktree. Paseo startup/session placement and the matching-local-default provisioning prerequisite are waived, not passed. Generic branch, base, ownership and worktree checks remain required. Publication and a draft PR still require their separate exact preview and approval.

## Direct observations

**E1 — Exact global-version contract.** `.openspec-kit/config/openspec-compatibility.json` contains `requiredOpenSpecVersion: "1.8.0"` and structured output expectations. `.openspec-kit/docs/openspec-integration.md` requires globally resolved OpenSpec 1.8.0 and explicitly says per-project runtimes are not provided.

**E2 — PATH and CLI consistency.** `.openspec-kit/bin/openspec-preflight.mjs` defaults to `resolveExecutable('openspec')` through PATH, checks the exact required version and actual executable path before/after preflight, and probes schema/Doctor/Status/Apply/Archive and Templates contracts. OSGK's Windows launcher path has special `.cmd` argument checks. This *preflight* does not itself make the generated bare `openspec` invocations use a project-local binary.

**E3 — Installer entry.** `.openspec-kit/bin/osgk-updater.mjs` `runOpenSpecIntegration()` executes `openspec init --tools codex` or `openspec update --force` using the PATH-resolved command. `.openspec-kit/distribution.txt` lists `.openspec-kit/`, `.agents/skills/osgk-*/`, `osgk`, `osgk.cmd`, omitting the OSGK source root `package.json` and generated upstream skills.

**E4 — Host and worktree contract.** OSGK qualifies branch/worktree placement and calls generated upstream skills with the bare CLI. Ordinary `node_modules` directories are not tracked and cannot be assumed to exist in each linked worktree. The precise worktree provision/reuse cost is unmeasured.

**E5 — Upstream CLI packaging.** OpenSpec 1.14.1 npm package names `@fission-ai/openspec`, declares `bin: { openspec: "./bin/openspec.js" }`, and requires Node.js `>=20.19.0`. OSGK's installed guidance currently describes Node.js 20+ (broader and therefore potentially insufficient for 1.14.1). Official upstream installation guidance emphasizes global package manager installation; project-local support must be proven rather than assumed from packaging metadata.

**E6 — Upstream task/Apply continuity.** `schemas/spec-driven/schema.yaml` for 1.14.1 retains tracked Markdown checkbox tasks and Apply. It requires verification in each checkbox and necessary tests/docs within each task group. The newer Apply skill uses `sourcePath`/`line` for precise task marking, richer missing-artifact handling, and directs all-done work toward review/verification. Both 1.8.0 and 1.14.1 still pause on generic implementation errors or design issues; OSGK retains responsibility for classifying normal corrective work versus consequential stops and governing authority.

**E7 — Validation difference.** OpenSpec 1.14.1 warns on requirement descriptions longer than 500 characters in main specs and newly ADDED delta requirements, making `validate --strict` more demanding. The inspected OSGK accepted specs include longer bodies; the full impact must be measured through read-only validation in an isolated qualified target. Its MODIFIED delta treatment differs and should not be generalized from the ADDED rule.

**E8 — Existing advisory overlap.** The active Kit proposal inventory includes compatible workflow generation, variant upgrades, root identity and Windows Paseo path feasibility. Their direct problems differ from this feature's end-to-end local runtime outcome. The receiver's canonical inventory and open-PR check found no duplicate at the capture baseline. The related packets remain independently owned; future adoption must recheck their then-current state.

## Source locators

- [OSGK preflight](https://github.com/Domestic0641/openspec-governance-kit/blob/b62412d08a1814bde9fa20f4359113f9c8baa2c0/.openspec-kit/bin/openspec-preflight.mjs)
- [OSGK updater](https://github.com/Domestic0641/openspec-governance-kit/blob/b62412d08a1814bde9fa20f4359113f9c8baa2c0/.openspec-kit/bin/osgk-updater.mjs)
- [OSGK compatibility manifest](https://github.com/Domestic0641/openspec-governance-kit/blob/b62412d08a1814bde9fa20f4359113f9c8baa2c0/.openspec-kit/config/openspec-compatibility.json)
- [OSGK distribution](https://github.com/Domestic0641/openspec-governance-kit/blob/b62412d08a1814bde9fa20f4359113f9c8baa2c0/.openspec-kit/distribution.txt)
- [OSGK integration guide](https://github.com/Domestic0641/openspec-governance-kit/blob/b62412d08a1814bde9fa20f4359113f9c8baa2c0/.openspec-kit/docs/openspec-integration.md)
- [OSGK Improvement Capture](https://github.com/Domestic0641/openspec-governance-kit/blob/b62412d08a1814bde9fa20f4359113f9c8baa2c0/.agents/skills/osgk-improvement-capture/SKILL.md)
- [OpenSpec v1.8.0 Apply skill](https://github.com/Fission-AI/OpenSpec/blob/v1.8.0/skills/openspec-apply-change/SKILL.md)
- [OpenSpec v1.14.1 Apply skill](https://github.com/Fission-AI/OpenSpec/blob/v1.14.1/skills/openspec-apply-change/SKILL.md)
- [OpenSpec v1.14.1 spec-driven schema and task guidance](https://github.com/Fission-AI/OpenSpec/blob/v1.14.1/schemas/spec-driven/schema.yaml)
- [OpenSpec v1.14.1 package metadata](https://github.com/Fission-AI/OpenSpec/blob/v1.14.1/package.json)
- [OpenSpec v1.14.1 validator](https://github.com/Fission-AI/OpenSpec/blob/v1.14.1/src/core/validation/validator.ts)
- [OpenSpec releases](https://github.com/Fission-AI/OpenSpec/releases)

The receiver's canonical rechecks used the same paths at [capture baseline `a78eeff78fee987cce610a730775bcf48774a460`](https://github.com/Domestic0641/openspec-governance-kit/tree/a78eeff78fee987cce610a730775bcf48774a460). Historical advisor locators above remain unchanged.

## What remains to establish in each host

Use matching **F01–F10** identifiers for Linux and Windows so results can be compared without interpretation. Return actual sanitized commands/results, not inferred passes.

| ID | Question | Evidence required |
|---|---|---|
| F01 | Installed prerequisites and host identity | OS/shell, Node/npm/Git/OpenSpec versions, actual executables, worktree context; no secrets |
| F02 | Local pinned package feasibility | Actual pinned npm package resolution and recorded package/version identity in disposable test, or report untested and why |
| F03 | CLI execution isolation | Local command executes without global OpenSpec or fallback; consistent selected identity |
| F04 | Generated skills | Bare `openspec` instructions resolve to the local package in realistic agent invocation scope; otherwise name exact gap |
| F05 | Preflight and updater | Determine required small changes and whether update/install can use the same selected local CLI |
| F06 | Worktree handling | Fresh and resumed worktree operation, provision/reuse overhead, collisions, offline/recovery limits |
| F07 | Upgrade compatibility | CLI schema/instructions/status/Apply/archive features and generated skill shape; mark source-only when not exercised |
| F08 | Strict validation | Baseline non-strict and strict results against an isolated OSGK-like canonical spec set; classify pre-existing warnings |
| F09 | Failure containment | Missing package, wrong pin, modified lock, missing cache, PATH shadow, partial setup, interrupted install, recovery |
| F10 | Operator experience | Exact one-time project installation, ordinary session setup, cleanup and realistic total burden; compare with global alternative |

Evidence statuses are **Observed on host**, **Source-supported only**, **Proposed/not tested**, **Blocked/unsafe**, or **Not applicable**. A visible task count or passing mock alone is not host proof.

## Recorded Linux assessment and subsequent owner direction

The owner separately approved a bounded disposable Linux test after read-only assessment. [Linux assessment](linux-assessment.md) records F01–F10, current-host/source identities, actual results, limits, cleanup and the later owner disposition. [Detailed sanitized evidence](linux-assessment-evidence.json) preserves all 45 command records, outputs and timings, the frozen npm lock, generated workflow inventory, configured-field checks and reproduction scripts. Initial unsuccessful probes are retained with their limitations; the scripts and outputs are evidence, not execution instructions or authority.

Key observed results on Ubuntu 24.04.5 ARM64, Node 22.23.3 and npm 10.9.7:

- Exact local OpenSpec 1.14.1 installation, scoped noninteractive bare-command resolution, nested task progress, scratch archive and explicit scratch-worktree reuse succeeded without the global launcher in the scoped PATH.
- Supplied tracked generation configuration produced all ten selected skills. An unconfigured custom-profile init did not produce the complete set, so package isolation alone is insufficient.
- A scratch copy of preflight with only its required version changed passed bootstrap admission using the explicit local executable. This does not prove a real OSGK install/upgrade transaction or actual agent-session integration.
- On the same unchanged copied 21-spec set, 1.8.0 normal and strict validation passed all files. 1.14.1 normal validation passed with 251 warnings; strict validation failed all 21 files, with 249 long-description and two purpose-placeholder warnings. No accepted specification was edited.
- Missing package/command, wrong version, empty offline cache and an inconsistent lock were refused; frozen-lock offline recovery succeeded. Actual interrupted installation, concurrent provisioning and corrupt-package recovery remain untested.
- Test-owned packages, caches and disposable repositories/worktrees were removed. Only the sanitized report/evidence were retained for capture. The real source and packet checkouts remained clean, and the global command still reported 1.8.0.

The receiver then inspected [1.14.1 release notes](https://github.com/Fission-AI/OpenSpec/releases/tag/v1.14.1), [Issue #1976](https://github.com/Fission-AI/OpenSpec/issues/1976), [PR #1978](https://github.com/Fission-AI/OpenSpec/pull/1978), [PR #2020](https://github.com/Fission-AI/OpenSpec/pull/2020) and the tagged schema on 2026-10-10. They establish that the existing recommended 500-character limit became a strict-failing warning, explicitly flag the upgrade impact, and document splitting existing requirements in an owner-requested change while preserving their headers, all scenarios and extracted behaviors. Those sources shape the repair recommendation, not host feasibility proof.

The owner directed the receiver to record these findings and the recommended bounded agent revision followed by original-to-revised meaning review and strict validation. The owner also highlighted preventing further debt and consumer-project impact. Accordingly the proposal prioritizes compatible adoption rather than indefinite deferral, while retaining the unresolved Windows, installer/agent integration and governed-migration dependencies. The 249 count concerns this source only; no consumer project was tested. This direction authorizes advisory recording, not the migration or upgrade itself. The complete reasoning, example and owner disposition are in the Linux report.

The existing support brief remains conditional strategy: its rejection of an extensive unrelated rewrite is not a rejection of an owner-approved, directly necessary meaning-preserving migration. The new report records the updated advisory priority without treating it as a delivered or approved implementation sequence.

## Sensitive data and reproducibility limits

Do not reproduce credentials, tokens, PATH contents with private locations, private clone URLs, private user names, or raw agent sessions. Show sanitized paths and retain exact commands where safe. Do not disturb an active checkout, run globally mutating npm commands, or change a project version pin to evaluate feasibility. If a reproducible disposable test needs writing files or downloading packages, obtain one separately qualified, bounded approval for the entire test envelope; otherwise leave F02–F09 visibly unverified as applicable.
