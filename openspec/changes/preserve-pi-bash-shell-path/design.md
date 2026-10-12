## Context

See [proposal](proposal.md) for the problem, approved outcome and evidence obligations. The ordinary `registerActionBash` tool creates a native tool per call with only `spawnHook`; that hook injects invocation transport and the pinned OpenSpec guard. Keep that structure.

Inspected local Pi 0.84.4 exports public `SettingsManager.create(cwd, agentDir, options)`, `getAgentDir()` and `getShellPath()`. Its ExtensionContext exposes `isProjectTrusted()`, not settingsManager. SettingsManager loads global settings and excludes project settings when projectTrusted is false. Pi's native agent-session builds Bash with the settingsManager shell path. Native shell resolution throws for a missing explicit path rather than discovering another shell. The Windows handoff reports compatible APIs in 0.85.1, but that installed source is unverified here. Numeric version eligibility alone is insufficient; see [research](research.md).

## Goals / Non-Goals

**Goals:** Compose public settings resolution with the existing per-call Bash wrapper; preserve native failures and every existing hook. Confirm API availability at the declared minimum and qualify the actual laptop version before claiming cross-host delivery.

**Non-Goals:** No PowerShell support, new shell lookup, hard-coded host paths, runtime upgrades, consumer patches, host configuration, custom settings merger, launcher normalization or roadmap effects. No access to private session settings internals.

## Decisions

### Resolve settings at the native tool construction boundary

Within the existing try/finally around native construction/execution, obtain the active agent directory through `getAgentDir()`, obtain actual trust through `ctx.isProjectTrusted()`, and create `SettingsManager.create(ctx.cwd, getAgentDir(), {projectTrusted: ctx.isProjectTrusted()})`. Pass its `getShellPath()` as `shellPath` alongside the unchanged spawnHook. Use the imported public Pi APIs already present; add no service, cache or global settings object.

Resolve on each call so persisted settings, current directory and trust stay current. It must not save settings, request trust, resolve paths independently, or catch invalid-path failures and retry. Keep Pi's settings load/error semantics; do not add a second parser or arbitrary fallback. Missing required APIs are a compatibility failure, not permission to assume trust. Update synthetic fixture contexts to supply explicit trust, including false cases, rather than weakening production checks for tests.

ExtensionContext offers no public parent SettingsManager. This design composes the supported file-backed configuration path; it does not promise preservation of inaccessible parent-only in-memory SDK overrides. If actual supported Pi startup exposes shell overrides unavailable through this public path, stop for planning correction rather than accessing private fields or claiming parity. Upstream exposure of the parent's effective settings would justify reconsidering this approach.

### Preserve native execution and transport

Leave command parameters, toolCallId, abort signal, update callback and native execute return/error handling unchanged. Keep transport creation, bounded source/native envelope checks, environment cleanup, BASH_ENV plus explicit runtime guard sourcing, attempt enumeration and final directory removal in their current ownership/order. Construct the tool inside cleanup protection so missing configuration/API or invalid shell selection does not leak the call directory or leave the overlap flag set. No protocol/profile revision is necessary: no transport shape changes.

### Smallest complete result and alternatives

Objective baseline: restore explicit Bash configuration while retaining default/refusal/trust and hooks. A PATH-only operational workaround is incomplete because it does not restore configured-path selection. A direct settings JSON read appears smaller but duplicates trust and precedence and can execute an untrusted project setting. Reuse public Pi SettingsManager instead.

Plan baseline: one production call-site correction, existing focused SDK checks, concise owner guidance and actual corrected laptop qualification. Retain trust/precedence cases because the configured executable is security-relevant; retain native proof because aliases cannot prove loading or Windows execution. Do not add a new fixture framework, version adapter, host administration, broad parity matrix or scored experiment. PowerShell and discovery redesign are separate outcomes, excluded rather than adopted as future work.

### Specification impact and archive applicability

Use one ADDED requirement in [runtime-integration delta](specs/openspec-runtime-integration/spec.md); omit skip_specs. No accepted requirement explicitly owns shellPath forwarding, so this adds an observable configuration contract rather than partially replacing existing wording.

Affected accepted owners remain compatible unchanged:

- `openspec-runtime-integration`: Project-local Pi discovery remains independent from OpenSpec selection; Bundled Pi diagnostics separate source preparation from loading; Legacy OSGK selections have one bounded owner-authorized transition. Public configuration reuse changes no resource/provider/source admission or transition authority. Required API mismatch remains explicit, with no upgrade.
- `project-runtime-selection`: Native command selection has a bounded honest support contract; Project pin selects one exact shared generation; Incomplete or inconsistent runtime refuses without fallback. The same guard selects by invocation PWD and preserves call/output/cancellation; shell selection adds no global package fallback.
- `agent-action-runtime`: Confirmation invocation outcomes are independent of shell output visibility. No attempt/receipt/history rule changes. Preserve all accepted scenarios in place.

The ADDED title is absent from the accepted runtime-integration spec; no rename/remove/modify operation or scenario omission is intended. Completion may append this requirement only after authorized acceptance/archive. Strict validation and structured Show must agree with this direct comparison before checkpoint/review.

## Risks / Trade-offs

- [Parent-only in-memory settings are not exposed] → Bound the contract to qualified supported configuration; verify actual startup and return to planning if a material gap appears.
- [Trust/configuration API differs on a supported installation] → Inspect applicable public declarations and source before qualification; refuse unavailable interfaces without version-specific adapters or upgrade.
- [Per-call reads differ from a parent's stale cache] → Current persisted configuration is deliberate; prove refresh and trust behavior in the fixture. Do not invent a live settings override API.
- [Invalid paths fail during execution] → Retain native diagnostic/exception and all finally cleanup; prove that another default is not run.
- [Historical temporary-PATH success is mistaken for corrected proof] → Keep it investigative and laptop files unverified; require fresh corrected-source evidence.
- [Concurrent source changes invalidate a check] → Requalify overlap and repeat only affected proof before execution/review.

## Migration Plan

No settings or consumer migration is required. Later authorized delivery updates the bundled source through the normal lifecycle. New native sessions and host setup require separately qualified authority; do not start Pi in this inherited legacy-config worktree. Recovery is ordinary source restoration to the reviewed plan base, not settings deletion, global package removal or runtime replacement. A fresh corrected laptop session is a delivery dependency; inability to obtain it leaves delivery unfinished.

## Documentation Plan

### Canonical Bash configuration guidance

Audience: users and operators who configure Pi. Add a short “Bash configuration” subsection to `.openspec-kit/pi/package/README.md` near installation/loading. Explain that OSGK forwards effective Pi shellPath using global/project precedence and actual trust; no setting keeps native discovery; an invalid explicit path refuses. Identify Bash-only automatic integration, distinguish discovery from configuration and link to the existing integration runbook for safe qualification. Do not embed laptop paths or prescribe permanent PATH/package/trust changes. This is a bounded local addition, not a full-document draft. Proof: source/API comparison and fresh-reader inspection of the installed-user path, plus focused link checks.

### Testing rationale

Audience: maintainers. Update `docs/testing.md`'s existing agent-action-runtime group with the configured-shell/trust/default/refusal regression purpose, reused temporary settings/native apparatus, Windows limitation and trigger. Keep executable membership in `scripts/test-inventory.mjs` unchanged because the existing test file owns the checks. Proof: compare cases with rationale and inventory; no new group or duplicated test list.

### Unchanged consumers

`.openspec-kit/docs/pi-integration-agent.md`, root README source setup and installation guidance: NONE. They remain authoritative for qualification, dependencies, legacy conflicts and effect permission; the new short subsection links to the runbook instead of copying its procedure. Shared runtime docs: NONE, because routing/prepare/support remain unchanged. Accepted specifications are governed by the delta and later completion, not a documentation-edit task.

Every required documentation action and its proof is in tasks.md. Preserve proposal/design/research as planning records; record actual delivery observations and material limitations in evidence.md after execution begins. No raw credentials or unrelated session transcript is retained.
