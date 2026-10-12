## Context

See [proposal](proposal.md) for the problem, approved outcome and evidence obligations. The ordinary `registerActionBash` tool creates a native tool per call with only `spawnHook`; that hook injects invocation transport and the pinned OpenSpec guard. Keep that structure.

Inspected local Pi 0.84.4 exports public `SettingsManager.create(cwd, agentDir, options)`, `getAgentDir()` and `getShellPath()`. Its ExtensionContext exposes `isProjectTrusted()`, not settingsManager. SettingsManager loads global settings and excludes project settings when projectTrusted is false. Pi's native agent-session builds Bash with the settingsManager shell path. Native shell resolution throws for a missing explicit path rather than discovering another shell. The Windows handoff reports compatible APIs in 0.85.1, but that installed source is unverified here. Numeric version eligibility alone is insufficient; see [research](research.md).

## Goals / Non-Goals

**Goals:** Compose public settings resolution with the existing per-call Bash wrapper; preserve native failures and every existing hook. Confirm API availability at the declared minimum and qualify the actual laptop version before claiming cross-host delivery.

**Non-Goals:** No PowerShell support, new shell lookup, hard-coded host paths, runtime upgrades, consumer patches, host configuration, custom settings merger, launcher normalization or roadmap effects. No access to private session settings internals.

## Decisions

### Resolve settings at the native tool construction boundary

The supported configuration is ordinary Pi-through-Paseo persisted global and trusted-project settings, with the actual launch's agent directory and trust qualified before claiming restored parity. Inspect the public launch/configuration route and compare its settings source with the wrapper's reconstruction. This is a source-applicability prerequisite, not another exploratory programme or permission to start Pi. If a supported launch uses parent-only overrides, a different supplied manager/directory, or stale cached selection that prevents equivalence, return to Plan Review/Change Update; do not claim universal parity or access private fields.

Inside the existing cleanup-protected per-call boundary, create SettingsManager.create(ctx.cwd, getAgentDir(), {projectTrusted: ctx.isProjectTrusted()}) only for the qualified matching directory/source. Check its public drainErrors() before obtaining getShellPath() and constructing native Bash. On any applicable settings read/parse error, refuse the requested command with a bounded scope/error-class diagnostic, without raw contents, credentials or unnecessary private paths. This deliberate owner-approved OSGK safety rule is stricter than the locally inspected native warning path; do not label it native parity. Missing files with no load error and no selected path retain native discovery. Untrusted project settings are not loaded and do not cause an applicable project-read refusal.

Forward getShellPath() alongside the unchanged spawnHook. Resolve on each call so current persisted cwd/settings/trust are used, without a cache, settings write, trust grant, custom parser/merge/path resolver or invalid-path retry. Fresh file reads do not prove equivalence with an unreloaded parent manager. Missing required public APIs remain a compatibility failure. Update synthetic contexts to supply actual trust callbacks and isolate the agent directory to prevent reading developer settings.

The public extension context exposes no arbitrary parent settings manager or SDK-selected agent-directory accessor. The approved boundary is therefore qualified persisted configuration, not every SDK-created session. Future public parent-setting exposure is a reconsideration trigger, not an adapter task in this change.

### Preserve native execution and transport

Leave command parameters, toolCallId, abort signal, update callback and native execute return/error handling unchanged. Keep transport creation, bounded source/native envelope checks, environment cleanup, BASH_ENV plus explicit runtime guard sourcing, attempt enumeration and final directory removal in their current ownership/order. Construct the tool inside cleanup protection so missing configuration/API or invalid shell selection does not leak the call directory or leave the overlap flag set. No protocol/profile revision is necessary: no transport shape changes.

### Smallest complete result and alternatives

Objective baseline: restore explicit Bash configuration while retaining default/refusal/trust and hooks. A PATH-only operational workaround is incomplete because it does not restore configured-path selection. A direct settings JSON read appears smaller but duplicates trust and precedence and can execute an untrusted project setting. Reuse public Pi SettingsManager instead.

Plan baseline: one production call-site correction, existing focused SDK checks, concise owner guidance and actual corrected laptop qualification. Retain trust/precedence cases because the configured executable is security-relevant; retain native proof because aliases cannot prove loading or Windows execution. Do not add a new fixture framework, version adapter, host administration, broad parity matrix or scored experiment. PowerShell and discovery redesign are separate outcomes, excluded rather than adopted as future work.

### Specification impact and archive applicability

Use one ADDED requirement in [runtime-integration delta](specs/openspec-runtime-integration/spec.md); omit skip_specs. No accepted requirement explicitly owns supported shellPath forwarding or indeterminate-settings refusal, so this adds an observable configuration contract rather than partially replacing existing wording.

Affected accepted owners remain compatible unchanged:

- `openspec-runtime-integration`: Project-local Pi discovery remains independent from OpenSpec selection; Bundled Pi diagnostics separate source preparation from loading; Legacy OSGK selections have one bounded owner-authorized transition. Public configuration reuse changes no resource/provider/source admission or transition authority. Required API mismatch remains explicit, with no upgrade.
- `project-runtime-selection`: Native command selection has a bounded honest support contract; Project pin selects one exact shared generation; Incomplete or inconsistent runtime refuses without fallback. The same guard selects by invocation PWD and preserves call/output/cancellation; shell selection adds no global package fallback.
- `agent-action-runtime`: Confirmation invocation outcomes are independent of shell output visibility. No attempt/receipt/history rule changes. Preserve all accepted scenarios in place.

The ADDED title is absent from the accepted runtime-integration spec; no rename/remove/modify operation or scenario omission is intended. Completion may append this requirement only after authorized acceptance/archive. Strict validation and structured Show must agree with this direct comparison before checkpoint/review.

## Risks / Trade-offs

- [Parent-only in-memory settings are not exposed] → Qualify matching persisted sources/directory for the actual launch before parity claims; return to planning on material mismatch.
- [Read/parse error looks like no configured path] → Inspect public drainErrors and use approved bounded refusal; prove no execution/fallback and next-call cleanup. Do not report this stricter rule as native Pi error parity.
- [Trust/configuration API differs on a supported installation] → Inspect applicable public declarations and source before qualification; refuse unavailable interfaces without version-specific adapters or upgrade.
- [Per-call reads differ from a parent's stale cache] → Current persisted configuration is deliberate; prove refresh and trust behavior in the fixture. Do not invent a live settings override API.
- [Invalid paths fail during execution] → Retain native diagnostic/exception and all finally cleanup; prove that another default is not run.
- [Historical temporary-PATH success is mistaken for corrected proof] → Keep it investigative and laptop files unverified; require fresh corrected-source evidence.
- [Concurrent source changes invalidate a check] → Requalify overlap and repeat only affected proof before execution/review.

## Migration Plan

No settings or consumer migration is required. Later authorized delivery updates the bundled source through the normal lifecycle. New native sessions and host setup require separately qualified authority; do not start Pi in this inherited legacy-config worktree. Recovery is ordinary source restoration to the reviewed plan base, not settings deletion, global package removal or runtime replacement. A fresh corrected laptop session is a delivery dependency; inability to obtain it leaves delivery unfinished.

## Documentation Plan

### Canonical Bash configuration guidance

Audience: users and operators who configure Pi. Add a short “Bash configuration” subsection to `.openspec-kit/pi/package/README.md` near installation/loading. Explain the qualified ordinary persisted-source boundary, global/project precedence and actual trust; genuinely absent settings keep native discovery, invalid explicit paths refuse, and applicable load errors cause approved bounded refusal. No arbitrary SDK parent/cache parity is promised. Identify Bash-only automatic integration, distinguish discovery from configuration and link to the existing integration runbook for safe qualification. Do not embed laptop paths or prescribe permanent PATH/package/trust changes. This is a bounded local addition, not a full-document replacement; its section-support draft is in Accepted documentation realization below. Proof: source/API comparison and fresh-reader inspection of the installed-user path, plus focused link checks.

### Testing rationale

Audience: maintainers. Update `docs/testing.md`'s existing agent-action-runtime group with the configured-shell/trust/default/refusal regression purpose, reused isolated agent-directory/global/project settings/native apparatus, settings-error refusal and recovery, source-equivalence and Windows limitations, trigger and public-parent-API reconsideration. Keep executable membership in `scripts/test-inventory.mjs` unchanged because the existing test file owns the checks. Proof: compare cases with rationale and inventory; no new group or duplicated test list.

### Unchanged consumers

`.openspec-kit/docs/pi-integration-agent.md`, root README source setup and installation guidance: NONE. They remain authoritative for qualification, dependencies, legacy conflicts and effect permission; the new short subsection links to the runbook instead of copying its procedure. Shared runtime docs: NONE, because routing/prepare/support remain unchanged. Accepted specifications are governed by the delta and later completion, not a documentation-edit task.

Every required documentation action and its proof is in tasks.md. Preserve proposal/design/research as planning records; record actual delivery observations and material limitations in evidence.md after execution begins. No raw credentials or unrelated session transcript is retained.

## Accepted documentation realization

Section-support draft for task 3.1, target `.openspec-kit/pi/package/README.md`, subsection “Bash configuration” near loading: In qualified ordinary Pi-through-Paseo sessions, OSGK forwards the configured Bash path from the matching persisted global and trusted-project settings. A trusted project setting can override the global setting. OSGK neither grants trust nor writes settings. A genuinely absent configured path keeps Pi's native Bash discovery; an invalid explicit path retains native refusal. If applicable settings cannot be read or parsed reliably, OSGK refuses execution with a bounded diagnostic rather than silently choosing another shell. This is Bash-only automatic integration and does not promise equivalence with arbitrary SDK parent overrides. Follow the existing Pi integration runbook for source/session/trust qualification. Task 3.1 may adapt wording and links, but must preserve these distinctions; broader promises return to planning. Source/code comparison and fresh-reader/link inspection are delivery proof.

Task 3.2's testing-guide section support: existing agent-action-runtime group protects configured executable selection, actual trust, readable absence versus invalid/error refusal, correlation/guard and cleanup. Reuse disposable Git/SDK fixture with isolated agent directory and settings, no model/new framework. Trigger on Bash registration/settings/trust/action/native boundaries; represented fixture behavior is not real Paseo loading or arbitrary SDK parity, and Linux alone is not Windows missing-PATH proof. Reconsider when public Pi APIs expose effective parent settings. Keep inventory membership and unrelated guidance unchanged.
