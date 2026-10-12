## Why

OSGK replaces Pi's Bash tool to carry Governance correlation and project-pinned OpenSpec routing, but omits Pi's configured `shellPath`. A Bash path that works in ordinary Pi can therefore fail with OSGK. Forward that configuration without expanding shell support.

## What Changes

- Forward Bash `shellPath` through Pi's public persisted-settings API for the qualified ordinary Pi-through-Paseo route, preserving global/project precedence and actual trust. Qualify that the selected agent directory and settings source match the running session; inaccessible parent-only overrides require planning reconsideration, not a parity claim.
- Refuse command execution with a bounded diagnostic if applicable settings cannot be read or parsed reliably. This is an approved OSGK selection-safety rule, not a claim that Pi natively refuses every settings-load error.
- Keep native default discovery when no path is configured and native refusal when an explicit path is invalid.
- Preserve Governance/session/source correlation, pinned-runtime guard, output, cancellation and temporary transport cleanup.
- Add focused regression checks and concise configuration guidance; require corrected native laptop qualification before delivery is accepted.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: add an explicit requirement that the ordinary OSGK Bash wrapper preserves supported persisted shell configuration and refuses indeterminate settings selection. Existing requirements protect loading and runtime behavior but do not specify this forwarding contract.

## Impact

Delivery targets the ordinary Bash registration in `.openspec-kit/pi/package/extensions/index.ts`, existing native SDK fixtures in `tests/agent-action-runtime.test.mjs`, `.openspec-kit/pi/package/README.md` and, for the added risk rationale, `docs/testing.md`. No new dependency, version pin, discovery mechanism or PowerShell adapter is needed. Accepted specs are synchronized only by later authorized completion.

This is the owner's standalone corrective objective. Both active roadmaps were inspected: CLI-agent-actions Items 2–4 concern action-mediated planning, and openspec-and-governed-workflows Items 2–5 concern migration/upgrade/planning/execution. Neither owns this shell-setting defect. Their sequence and lifecycle effects remain unchanged. The telemetry branch has no branch-relative changes to the inspected Pi source/fixture surfaces; recheck before execution because concurrent work is not locked.

## Authority and planning boundary

The owner authorized planning and required Plan Review, explicitly excluding implementation. The producing conversation presented this realization: resolve shellPath through Pi's public settings API/current agent directory/actual project trust; forward it to createBashTool; retain upstream discovery/refusal and existing hooks; reuse focused fixtures; require corrected native Windows proof later; add an explicit runtime-integration requirement; leave laptop evidence unverified. The owner replied “Approve” to that explanation and sequence. Intended planning files are proposal, design, tasks, the runtime-integration delta and planning support under this change, followed by plan-review.md.

Authorized sequence: admitted scaffold → complete plan → validation/checkpoint → automatic Plan Review Preflight. No implementation, host configuration, package acquisition, publication, consumer patches, roadmap changes or live model runs are authorized. Preserve the Windows workspace/evidence and inherited legacy package declaration. Do not start Pi or acquire that package in this worktree without separate qualification and authority.

## Evidence and Acceptance Plan

Primary real-use scenario: a freshly qualified laptop Pi session loads the corrected bundled source and executes its Bash tool with a valid configured shellPath while Bash is absent from inherited PATH. It must record a real native Governance result and run project-selected OpenSpec without a custom command prelude. Setup/trust/session effects require separate authority; the wrapper must do configuration forwarding and runtime routing, not ask the user to repeat launch workarounds.

### Automated Evidence 1: Effective shell configuration reaches the native tool

Extend the existing no-model SDK fixture with disposable global/project settings and current context trust. Observe distinguishable real executables under disposable agent-directory/global/project settings to prove global-only selection, trusted project precedence, untrusted-project exclusion and readable no-setting selection. Restore the environment afterward. Compare with Pi's public SettingsManager under the same isolated configuration, not a copied merge algorithm. Separately inspect the actual ordinary Paseo launch's settings provenance and agent directory: fresh-manager agreement alone is not running-parent parity. Include current persisted cwd/settings/trust refresh without claiming parity with an unreloaded parent cache. Expect only the selected path to execute; no settings write or trust grant.

### Automated Evidence 2: Native discovery and explicit refusal remain intact

Exercise the wrapped native tool with a readable genuinely absent shellPath, a nonexistent explicit path while a discoverable default Bash exists, and an applicable settings-load error. Expect native default behavior in the first case and native explicit-path refusal without command execution/fallback in the second. For the load error, expect approved bounded refusal before execution, no fallback, no transport leak, and a subsequent successful call proving overlap release. For configured valid-path proof on Windows remove Bash from the test process PATH; Linux default /bin/bash means PATH removal alone cannot prove the Windows discovery contrast.

### Automated Evidence 3: Governance and runtime behavior survives configured execution

Include one configuration-construction failure followed by successful execution, proving no requested-command execution or leaked call state/transport. Reuse actual Bash/SessionManager fixture coverage for correlated confirmation, unchanged-output tee, refusal/uncertainty, ordinary errors, output overflow, cancellation and cleanup. Exercise a configured executable through the wrapper, checking native call identity and temporary transport removal, and run bare openspec against the qualified generation through the existing guard. Preserve runtime missing-guard/shadow refusal. SDK assertions prove represented mechanics, not authentic owner authority or live loading. Run the affected runtime fixture file and the Pi adapter fixture when its shared context/API assumptions change; no blanket release suite.

### Automated Evidence 4: Planning and delivered documentation remain coherent

Strictly validate deltas, inspect their accepted-owner applicability, check links and git diff whitespace. At delivery inspect the canonical shell guidance and testing rationale against actual code/API behavior; prose searches alone are insufficient. Record exact commands and limits in evidence.md after execution starts.

### Human Acceptance 1: Corrected laptop Pi uses the configured Bash normally

After independent Change Review and remediation, the owner observes the primary real-use scenario on the actual Windows laptop: intended bundled source/trust/resource provenance, valid explicit shellPath without Bash on PATH, actual Bash marker, native Governance correlation, and project-selected OpenSpec 1.8.0. First qualify the actual launch's persisted settings source, selected agent directory and trust against the wrapper's source. If parent-only values prevent equivalence, return for plan correction. Use an authorized fresh normal Paseo launch for the supported-route claim; standalone pi.cmd or a matched SDK loader is narrower evidence and cannot silently substitute. Retain launch/process boundaries, relevant tool results, stopReason/errorMessage and source identity; exit code zero alone is not success. Invalid-path and no-setting behavior may be established by focused automated evidence rather than extra model runs. If configuration/model/guardrails block tools, record incomplete and leave this outcome unfinished; do not change them silently.

### Human Acceptance 2: Bounded behavior and instructions meet the owner's need

Following Change Review, present the evidence summary and concise configuration guidance for owner satisfaction. Expect an intelligible distinction between explicit configuration and host discovery, preserved trust/default/invalid-path behavior, explicit settings-load refusal and no arbitrary SDK parity, and no PowerShell or host-administration expansion. This planning approval is not Human Acceptance.

Historical Windows observations are investigative input only. The full handoff was inspected in local Codex session 01a1302f-70f8-7801-af87-045b5307c310; laptop-local raw files were not inspected here. Temporary-PATH success and SDK comparisons do not prove the proposed correction. See [research and limits](research.md).

## Approved review correction

Following external Stage 1 at 2eb3ab34 and local Stage 2, the owner approved PR-01–03 correction meaning after a plain-language explanation. Supported persisted-source qualification and bounded load-error refusal replace the earlier broad effective-settings promise. Change Update → Plan Review is authorized; implementation remains excluded. See plan-review.md for exact realization and the preserved predecessor.
