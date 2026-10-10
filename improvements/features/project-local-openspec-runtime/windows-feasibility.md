# Windows host feasibility assignment — Project-local OpenSpec for OSGK

## Assignment

Independently assess whether **OpenSpec 1.14.1 (or a newer verified stable successor)** can be supplied as a **project-local, version-pinned CLI** in a Windows OSGK-enabled project, preserving reproducible installation, exact CLI identity, generated upstream skills, independent Git/Paseo worktrees, PowerShell/CMD invocation, and existing governance. The accepted Kit currently pins 1.8.0 globally. This is a feasibility investigation, **not** upgrade or implementation authority. Do not invoke Codex or ChatGPT Work or delegate to another agent without the owner's express permission.

Use the same F01–F10 evidence claims as the separately assigned Linux assessor, including real observations and limitations. The decisive question is whether *ordinary noninteractive Windows agent calls* reach one qualified local version—not merely whether `node node_modules/.../bin/openspec.js --version` works in an interactive shell.

## Inspection basis and safety

- Repository: `Domestic0641/openspec-governance-kit`. Begin with the current root `AGENTS.md`, relevant governance/operations/workspace rules and the OSGK OpenSpec integration and installation guidance.
- Reference source checkpoint: `b62412d08a1814bde9fa20f4359113f9c8baa2c0` on `change/confirm-governed-frame`. Record actual checked-out, current remote and working state; a remote reference is not proof of the active local checkout.
- Inspect `.openspec-kit/config/openspec-compatibility.json`, `.openspec-kit/bin/openspec-preflight.mjs`, `.openspec-kit/bin/osgk-updater.mjs`, `.openspec-kit/distribution.txt`, `.openspec-kit/config/openspec-generation/` and Windows/worktree tests.
- Upstream source: OpenSpec `v1.8.0` and `v1.14.1` (verify whether newer stable exists). 1.14.1 needs Node `>=20.19.0`, publishes `@fission-ai/openspec` with a Node CLI.
- **Initial mode: READ-ONLY.** Do not install, write scratch tests, modify repository or `node_modules`, change PATH/npm/Git/Windows settings, create worktrees, restart Paseo, invoke models, publish a branch/PR or use a live service under this authority. Even disposable filesystem/npm test effects require one separate bounded owner approval.

## Read-only assessment

1. Record sanitized Windows version/build/architecture, shell and process context (PowerShell/CMD/Paseo), Node/npm/Git/Git-for-Windows/OpenSpec version and exact executable origin. Use `Get-Command openspec -All`, `where.exe openspec`, and safe path/command inventory; **do not** print environment secrets or full private PATH. Determine whether an existing global `.cmd` launcher shadows the intended local CLI.
2. Trace `.openspec-kit/bin/openspec-preflight.mjs` command resolution, use of `realpath`, `PATHEXT`/`ComSpec`, its deterministic `.cmd` serialization, and how `runOpenSpecIntegration()` invokes bare `openspec`. Identify how to make installer, preflight, generated skills and normal agent invocation select one local version without a global or per-user configuration change.
3. Inspect actual Git worktree and Paseo placement constraints read-only. Assess the managed root/path length, spaces, mixed separators, Unicode, CRLF, symlinks/junctions, process cwd inheritance and untracked `node_modules`. Evaluate the existing `preflight-windows-paseo-worktree-paths` improvement as an adjacent risk, not a requirement to modify Git config.
4. Assess an OSGK-managed, exact manifest/lock and local executable vs using a shared scoped install or retaining a global pin. Preserve application root manifests, global npm state, other repositories' versions, prior installation provenance and managed-file collision checks. A local install in one worktree must not be assumed available to another.
5. Inspect compatibility differences: schema/Templates/Doctor/Status/Apply/Archive contracts, nested tasks and sourcePath/line handling, generated skills, strict spec validation including long requirement-body warnings. Determine whether known OSGK native Windows tests can be reused without running unrelated expensive live/Power BI work.
6. Distinguish what can be proven through code inspection, a non-effect shell command, a disposable smoke test, and actual Paseo-bound invocation; do not represent a simulated process as native runtime evidence.

## Optional one-envelope disposable smoke test (only after separate owner approval)

If necessary, show one exact test preview with scratch path, package/version, allowed local writes/downloads, shell commands, effect boundaries, cleanup/stop criteria and possible non-project npm cache effects. Request one bounded approval for the entire test—not approval for each action. If approval is absent, report the exact unknowns as untested; do not improvise a DIRECT or OPERATE route.

With approval, create only a disposable test tree and a separate scratch npm cache. Do not mutate the OSGK or application checkout, recognized installations, Git/Paseo worktrees, user/home/npm config, Windows registry, trust, service, authentication, telemetry or current global PATH. Use a pinned lockfile, no global installs, and disable optional install scripts/telemetry when compatible.

Minimal relevant checks:

- Execute exact local pinned CLI via direct Node path and, when the candidate design needs it, via a **process-scoped** Windows shim (`.cmd`/PowerShell) with PATH shadowing intentionally controlled. Check version/package path before and after. No silent global fallback.
- Qualify quoted Windows paths (including spaces) and supported argument forms. Assess interactions with OSGK's restricted `.cmd` argument serializer; ensure required OpenSpec commands actually launch. Verify ordinary console and noninteractive subprocess results separately when possible.
- Generate and use upstream skills only inside a disposable OpenSpec project, and test that a bare `openspec` command resolves to the pinned local tool **in the agent's actual invocation model**. If that needs a real Paseo launch, leave it separately qualified rather than pretending a synthetic shell proves it.
- Qualify simple spec-driven Status/Apply task parsing and missing-artifact behaviour; local copy of a sanitized OSGK spec sample for strict-validation comparison if authorized. Record new warnings, preserve accepted source unchanged.
- Exercise **one** fresh and **one** reused disposable worktree, if permitted, and measure cold versus normal access, including missing `node_modules`, install interruption and recovery. Do not create or attach a real managed Paseo worktree. Note core.longpaths without changing its value.
- Test contained failures: local package absent, lock mismatch, wrong version, executable shadow and no-global-fallback refusal, only in scratch.

## Required F01–F10 return

For each item state **Observed / Source-supported only / Proposed-not-tested / Blocked-unsafe / N/A**, actual command/inspection, sanitized output, host/repository checkpoint, residual state and uncertainty:

- **F01:** Windows build, shell/agent context, Node/npm/Git/OpenSpec versions and path identity.
- **F02:** Local exact-version npm installation, lock and package provenance.
- **F03:** Consistent CLI executable in PowerShell/CMD and subprocesses without global fallback.
- **F04:** Generated bare `openspec` commands using local version in realistic agent context.
- **F05:** Minimal OSGK updater/preflight adaptation including `.cmd` / `PATHEXT` / `ComSpec`.
- **F06:** Windows Git/Paseo worktree footprint, fresh/reused startup cost, path and recovery issues.
- **F07:** Version-upgrade contracts, generated shape and task/Apply behaviour.
- **F08:** Strict-validation report and bounded remediation assessment.
- **F09:** Failure recovery with no permanent PATH, registry, credential or global config change.
- **F10:** Practical operator journey and maintenance burden vs global pin.

## Report format

Return: exact inspected project/remote/local commits, sanitized Windows host environment, F01–F10 evidence table, actual contained test effects and cleanup (or untested reasons), confirmed compatibility/adaptation/blocker matrix, preferred smallest viable resolution and install path, candidate exact OSGK file-owner mutations **as advice**, setup and worktree timing, material limitations, and **GO / CONDITIONAL / NO-GO** for Windows.

Explain whether a change to this runtime should precede the planning and Change Execute improvements or remain separate. If real Paseo or managed worktree proof is unavailable under present authority, identify the smallest remaining qualification and its required approval without initiating it. Do not mutate source, capture a packet, create a change, alter global settings, issue live-model activity, push or open a PR.
