## Context

The shared-runtime capability from Item 1 already supports per-version descriptors, user-scoped generations and package-bound invocation. Item 2 made every accepted spec pass strict 1.14.1 validation. What remains is switching the source pin, regenerating workflows, adjusting the consumers that hard-code 1.8.0 expectations, and protecting projects that are not ready. The roadmap realization is `roadmaps/openspec-and-governed-workflows/references/initial-advisory/support/03-openspec-upgrade-transition.md`.

The version differences that matter are known from that support record. 1.14.1 Apply uses task `sourcePath` and one-based `line`, rechecks the checkbox and refreshes progress. Blocked states are split into missing artifacts and tracking repair. Completion points to review/verification. Generation also follows user-global profile preferences unless tracked configuration drives it.

## Goals / Non-Goals

**Goals:** the source runs on 1.14.1 for preflight, generated workflows, installer/updater, release bundle and a fresh agent session on Linux and Windows. Older consumers keep working, and unready targets are refused safely.

**Non-Goals:** the Apply pause-wording fix (Item 5); `rules.tasks` or authoring instructions (Item 4); Dagster or any consumer migration; a version manager or migration tool; global PATH or install changes; publishing a release; host extension activation.

## Decisions

1. **Add a descriptor; keep the old one.** Create `openspec-runtimes/1.14.1/` with a manifest pinning `@fission-ai/openspec` 1.14.1 and an `npm`-generated lock. Compute digests by the existing `hashInputs` rule. Keep `openspec-runtimes/1.8.0/` because older bundles and tests reference it. *Alternative rejected:* replacing it in place breaks rollback and old-consumer tests.
2. **Change the contract in one place.** Update `requiredOpenSpecVersion`, `runtimeDescriptor`, `generatedShapeRevision` (`openspec-1.14.1-skills-v1`) and only those `structuredContracts` entries whose 1.14.1 output actually differs. Find these by running preflight against the 1.14.1 CLI, not by guessing.
3. **Regenerate through the public route with isolated configuration.** Generation must read only `.openspec-kit/config/openspec-generation/openspec/config.json`, with isolated OpenSpec and Codex configuration roots, as the updater's `runOpenSpecIntegration` already does. `./osgk runtime exec` passes the caller's environment through, so set the roots explicitly, for example `XDG_CONFIG_HOME=<tmp>/config CODEX_HOME=<tmp>/codex ./osgk runtime exec -- update --force` with the tracked `config.json` copied to `<tmp>/config/openspec/`. Required result: exactly the ten tracked skills (`openspec-propose`, `openspec-explore`, `openspec-new-change`, `openspec-continue-change`, `openspec-apply-change`, `openspec-update-change`, `openspec-ff-change`, `openspec-sync-specs`, `openspec-archive-change`, `openspec-verify-change`); no `.codex/skills` or `.pi/skills` output; changes confined to `.agents/skills/openspec-*`; bare `openspec` commands kept. Never hand-edit; fix omissions only through tracked configuration.
4. **Upgrade guard.** When the installed and incoming `requiredOpenSpecVersion` differ, the updater strictly validates the target's accepted specs with the incoming runtime in the isolated upgrade worktree. Required properties:
   - It runs once per upgrade, after the isolated worktree exists and before any incoming file is written.
   - The installed version comes from the target's base commit; the incoming runtime is the one `runUpgradeCli` already qualifies.
   - A refusal is a distinct coded result that survives the updater's error wrapping and reaches `updaterFailureResult`, carrying each failing spec's id and issues, both versions, and the preparation guidance: prepare those specs in a separate governed change on the target, then rerun the upgrade; the updater never edits specs.
   - Unreadable or unlaunchable validator output fails closed.
   - The target checkout's branch, HEAD, files, installed state and selected runtime are unchanged; the existing retained-worktree report still applies.
   - Legacy incoming contracts, a target with no accepted specs, and install keep their current behavior.

   Names and internal structure are the executor's choice. *Alternatives rejected:* placing it inside `validatePreparedRuntime`, which lacks the installed version once files are overwritten, runs twice (once without isolation), also runs during install, and has non-`incoming-` codes rewritten to `openspec-update-failed`; a separate migration command, which the roadmap excludes.
5. **Codex boundary (owner decision D1, Option A).** Pi is the supported harness for running the generated workflows. The `codex` generator setting is retained only as the `.agents/skills` output location, which Pi also discovers. In a 1.14.1 project, Codex bare `openspec` resolves to global 1.8.0, which lacks 1.14.1 Apply's `sourcePath`/`line`; that route is not claimed, and docs direct Codex users to `./osgk runtime exec`. Codex stays selected after 1.14.1 generation and a fresh Codex session's discovery of the generated skills pass. If either fails, stop for Change Update: OpenSpec's `pi` tool writes `.pi/skills`, so switching is not a configuration swap.
6. **Purpose text (owner decision D2).** A delta cannot change a Purpose. The owner approved a completion-time exception for `openspec-runtime-integration` only. After archive, Change Complete records the pre-replacement Purpose body hash, replaces only that body with exactly:

   > Define OSGK's accepted OpenSpec runtime qualification, structured preflight, generated-skill integration and supported agent invocation contracts, including the project-selected shared runtime named by each kit's required OpenSpec version and the retained legacy global route for older kits.

   It then verifies that the surrounding bytes are unchanged and strict 1.14.1 validation passes. This is not a delivery task.
7. **Release-bundle trigger.** `scripts/osgk-release-bundle.mjs` derives `compatibilityContract.openSpec` from the bundled contract's `requiredOpenSpecVersion` and sets `integrationRevision` to `openspec-1.14.1/codex-custom-v1`. The updater regenerates a target's skills only when that revision changes.
8. **Self-hosting switch.** After the contract edit this change's own preflight requires 1.14.1. Edit the contract and prepare the runtime with no governed OpenSpec mutation in between. Afterwards this change's own Apply runs on 1.14.1, which is the earliest smoke check.

## Bounded execution authorization (A1, owner-approved at Plan Review Stage 2)

Takes effect only in Change Execute for this change. Covered routine effects:

1. One npm registry read to produce the 1.14.1 lock, in a temporary directory with scripts disabled.
2. `./osgk runtime prepare --approve` for the 1.14.1 generation, once on Linux and once on the RDP host, in the user-scoped store only.
3. Downloading published release assets `v2.0.0` and `v1.17.0` from the canonical repository into temporary directories.
4. Creating and removing scratch Git repositories with no remotes, under temporary directories, on both hosts.
5. Fresh Pi sessions (at most two per host) and one fresh Codex session on Linux, using the owner's existing credentials; one extra session of each kind after an ordinary fix.
6. Ordinary non-force pushes of `change/adopt-qualified-openspec-upgrade` when the RDP host needs a delivery checkpoint, or an equivalent verified file transfer through the MCP tools.
7. Remote-development MCP commands on the RDP host, limited to a checkout of this repository, scratch directories and the user runtime store.

Stop and ask if: a global OpenSpec or PATH change is needed; host Pi extension activation; a release, tag or upload; any real consumer project (including Dagster); a force push or push to another branch; deleting or replacing the 1.8.0 generation or descriptor; a Codex generation or discovery failure (Change Update); unexpected changes outside a task's paths; the session limit is exceeded.

Not covered (consequential): release publication, live activation, and the Purpose write (Change Complete).

### Test-only duplication prerequisite exception (A2)

The owner approved A2 after Finding 2: creation of `scratch-openspec-smoke` in the disposable candidate proof repositories on Linux and Windows may proceed without an owning GitHub repository or GitHub-wide duplication checks. Record those prerequisites as **waived**, never passed. This exception does not alter production rules or the candidate bundle.

Before creation, check local target collisions and qualify branch/worktree placement. Preserve plan review, implementation admission, strict validation, review handoff, no publication and all platform safeguards. Carry the exact owner-approved exception into each fresh session rather than editing installed kit instructions or adding a synthetic remote. This proof does not test GitHub duplication coverage.

A2 changes no A1 effect or session limit. Qualify actual session usage before launch; stop if the remaining budget cannot support the proof. Runtime preparation, discovery, installation and refusal evidence already recorded remain valid. Lifecycle tasks remain open until actual evidence satisfies them.

### Disposable candidate fixture correction (A3)

The owner approved local fixture integration and one ordinary-fix retry per host after Finding 3. This is test setup only, not production integration or acceptance. GitHub PR/integration coverage is **waived**, not passed; A2 remains unchanged.

Before launching either retry:

1. Requalify clean default and prepared candidate worktrees, exact repository/common directory, branch occupancy, absence of active Git operations, local target collisions, and fast-forward ancestry. Stop on dirt, collision, divergence or unresolved placement; never force a ref or invent remote/policy evidence.
2. Fast-forward only disposable Linux `ready/main` from `3abb592bb773ecf03abeaca400d1bde7e6d7eb67` to prepared candidate `a1f102e59e4c52e934f66c648260208807775c05`, and Windows MCP-session `candidate-target/main` from `d5bc8fa1dd8bf6aa010f699e4d6b58ae7e662139` to `f7ce62d5c31f796fb88694d15b80bfdad2e182b8`. No GitHub publication or pull request is authorized or required for this exact fixture-only integration exception.
3. Create or reuse the unique native `change/scratch-openspec-smoke` branch/worktree from that qualified local default. Start the proof in this canonical worktree, with smoke target / `osgk-change-initiate`, not parent target / Execute. Do not scaffold before the owning workflow admits it.
4. Use one A1 extra-after-ordinary-fix fresh Pi session on each host for this fixture/invocation correction. Two regular sessions per host are already used; these retries consume the existing extra allowance and grant no further launches. Preserve bare-command runtime proof, plan review, implementation admission, strict validation, review handoff and all platform safeguards. Missing authority, loading qualification or reviewer configuration still stops.

The candidate archive/source and all earlier successful evidence remain unchanged. No source default, real consumer, SDK dependency, host activation, acceptance, release or publication effect is authorized. This setup and A2 do not qualify GitHub duplication or PR/integration behavior. Tasks 5.1/5.4 remain open until actual lifecycle evidence exists.

### Bounded lifecycle recovery (A4)

After Finding 4, the owner approved **at most one additional Pi session per host** to correct the Linux scratch plan's 20→22-byte error through Update/Review and deliver the full Windows prompt. This adds only those two launches; it does not renew A1 or A3 allowances. All other restrictions and A2/A3 waivers remain unchanged.

1. Requalify the existing canonical smoke worktrees, exact candidate defaults and current smoke checkpoints. Do not recreate fixtures or move defaults. Preserve known Linux partial delivery (`smoke.txt` and change-local `evidence.md`) and reviewed plan/review commits; stop on unexpected dirt or changed identities. Windows must still have no smoke scaffold and be clean before launch.
2. Linux: resume existing `scratch-openspec-smoke` through its owning Stage 2 → Change Update → bounded Plan Review. Correct only numeric statements that the exact requested UTF-8 string is 20 bytes to 22 bytes; preserve the exact string, final LF, single-file behavior, task/evidence obligations and historical record of the missed error. Preserve the pending task and related partial delivery until admitted Execute. Do not amend reviewed commits. After stable review and Execute admission, perform and verify the task, update the returned checkbox, refresh progress, strictly validate and reach Change Review Preflight.
3. Windows: use a UTF-8 file-backed prompt passed by `@path`, not multiline text through the command-script argument boundary. Verify staged prompt byte count and SHA-256 before launch; inspect the actual recorded user input afterward before representing authority or lifecycle coverage. The fresh session owns the original smoke planning → Plan Review → admitted Apply → strict validation → Change Review Preflight journey in the existing clean canonical worktree.
4. Each launch consumes that host's single A4 allowance, regardless of outcome. No further launch, continuation process or changed proof method is authorized. Stop for a new contradiction, missing permission/configuration or unreached required gate; record partial observations without marking the full task passed. Process-only trust and existing credentials remain covered by A1; no global configuration, installed-kit instruction, runtime prelude, explicit extension injection, candidate or production-rule change is permitted.

Reuse valid earlier runtime/install/refusal/discovery evidence; do not rebuild or rerun it without a changed basis. Linux recovery necessarily builds on its retained A3 plan and partial Apply; disclose that provenance rather than claim a new from-empty journey. Task completion still requires actual corrected-plan execution and review handoff. No SDK installation, legacy-task session, publication or acceptance is added.

### Manual legacy runtime proof (A5)

After Finding 5, the owner approved replacing task 4.1's unsupported current-extension/change-status promise with the documented **manual legacy runtime route**, through Change Update → bounded Plan Review → admitted Execute. This is narrower coverage, not equivalent automatic integration. The v4/project-source compatibility guards remain unchanged; the old consumer is not upgraded or patched.

1. Preserve `/tmp/osgk-upgrade-proof-Qimx9g/legacy`, published `v1.17.0`, on clean `main` at `5a3af1cd30748615563e265d22af8de5d7e795c9`. Recheck its 1.8.0-generated skills, legacy runtime contract, actual global 1.8.0 executable, Git state, files and installed state before launch. There is no active change: use project inventory, not a fabricated successful change-scoped status result. Do not create a scaffold or move a ref.
2. After stable review and Execute admission, use at most **one additional Linux Pi session** in that fixture, with supported process-only extension disablement, offline resource acquisition, native read/bash tools, existing owner credentials, no persisted session and exact-folder process-only trust if needed. Qualify the current CLI flags and intended resource selection first. Do not load/inject the current or old OSGK extension, activate host integration, acquire packages, change global/project settings or broaden trust.
3. Deliver a complete UTF-8 file-backed prompt via `@path`; record staged bytes/hash and verify actual recorded user input. The session inspects the installed generated skills and runs unchanged bare `openspec --version`, `openspec list --json`, and `openspec validate --specs --strict --json`. Require actual version 1.8.0, successful inventory and all accepted specs valid, plus unchanged fixture HEAD/branch/status/files/installed state. No runtime prelude or explicit runtime-exec substitution. This is a read-only observation, not a governed project mutation, new target, workflow delivery or acceptance.
4. The launch consumes the single allowance regardless of result; no automatic retry or continuation process. Missing authority, unsupported flags, prerequisite, containment, input or qualifying results stop. This adds no Windows session and does not renew A1/A3/A4. Process exit 0 alone cannot complete the task. Record failures/limits honestly; no current-extension compatibility, automatic Governance or session-continuity claim is allowed for this fixture.

The approved claim is retained global 1.8.0 manual use. Backporting integration would add a production compatibility mechanism; upgrading the fixture would erase the old-consumer control. Both are outside this correction. Keep all prior source/candidate/runtime/install/refusal/discovery/lifecycle evidence and immutable identities; rerun only invalidated proof. Human Acceptance must assess the narrower manual-only legacy coverage separately from the completed new-kit automatic workflows.

## Risks / Trade-offs

- **User-global generation preferences silently omit skills.** Mitigation: isolated configuration roots and exact inventory check in Decision 3.
- **Upgraded targets keep stale skills.** Mitigation: the `integrationRevision` bump in Decision 7.
- **Runtime adoption could disrupt either route.** Mitigation: focused source/native-boundary tests and the fresh candidate workflows in Evidence 4 qualify the current integration. Automated Evidence 3/A5 checks manual global 1.8.0 use in the unchanged older kit; current-extension loading and automatic Governance/session continuity are deliberately not claimed there.
- **Windows host access depends on the remote-development MCP tools and the owner's connection instructions.** If access is unavailable, Evidence 4 for Windows stays open, and Execute stops before claiming completion.
- **Rollback.** Revert the compatibility contract and the generated skills together; the 1.8.0 generation and descriptor remain. Changing only the version string is not a complete rollback.

## Migration Plan

Follow the task groups in order: source runs on 1.14.1 (descriptor → contract → prepare, Decision 8) → generated workflows → upgrade trigger and guard → older consumers → agent sessions on Linux, then Windows. Each group carries its own tests and documentation. Later live activation in other projects is not part of this change.

## Documentation Plan

- Group 1: `.openspec-kit/docs/openspec-integration.md` runtime-check and shared-runtime sections, `.openspec-kit/README.md`, root `README.md`, `docs/toolkit-setup.md` state 1.14.1 for this source and the retained 1.8.0 route for older kits.
- Group 2: `.openspec-kit/docs/openspec-integration.md` replaces the regeneration instruction with the isolated procedure of Decision 3, changes "OpenSpec 1.8 generates" to "OpenSpec generates", and states the D1 Codex boundary.
- Group 3: `.openspec-kit/docs/install-or-upgrade.md` "Step 5 — Check OpenSpec" and "Understand refusals and recovery" describe the strict-spec refusal, the preparation path, and that install and active changes are outside the guard.

## Open Questions

None blocking. RDP connection details come from the owner before Windows evidence. Host checks deferred to early Execute under A1: 1.14.1 honors the isolated generation config and maps `codex` to `.agents` (else stop for Change Update); 1.14.1 `validate --specs --strict --json` reports per-item validity (else adapt parsing); an overlong-requirement fixture passes strict 1.8.0 and fails strict 1.14.1 (else choose another fixture); a supported route installs `v1.17.0`/`v2.0.0` and builds a local candidate (else stop if it needs effects outside A1).
