## Why

One mutable global OpenSpec command cannot independently serve projects with different accepted pins. Roadmap Item 1 establishes a shared, project-selected runtime now, while real OSGK and older consumers retain 1.8.0; candidate adoption remains Item 3.

## What Changes

- **BREAKING for new-kit admission:** replace global-only resolution with the exact project-selected external package/dependency generation; missing or inconsistent state refuses without fallback or downloads.
- Retain Codex generated bare calls as legacy/global 1.8.0 operation without a shared-generation guarantee; no Codex interceptor or automatic newer-version support is added.
- Provide a verified incoming-bundle preparer before blank/old-target installation, with separate approval and fresh admission.
- Share one resolver across preflight, updater, direct Status/Apply suppliers and the supported native Pi Bash boundary, including cwd changes; leave upstream-generated bare commands unchanged.
- Add separately approved user-scoped preparation/recovery, preserving complete generations and the existing global installation. Keep otherwise qualified older-kit operation usable.
- Require actual package identity and a complete structured preflight result, not dispatcher identity or exit zero alone.

## Capabilities

### New Capabilities

- `project-runtime-selection`: exact generation selection, explicit preparation/recovery, supported invocation boundary and older-consumer coexistence.

### Modified Capabilities

- `openspec-runtime-integration`: replace global-only prerequisites and ordinary execution wording, preserving bootstrap, schema, Windows safety and generated ownership.
- `toolkit-installation`: replace external global setup guidance with explicit shared preparation; retain approval separation and all unrelated installation safeguards.
- `toolkit-upgrade`: distinguish incoming runtime selection from installed-state recognition.
- `distribution-boundary`: ship runtime source/metadata, never installed dependency trees or host receipts.

## Impact

Expected delivery owners: compatibility metadata, a small kit runtime resolver/setup module and root command entry, preflight, updater, governance-qualification suppliers, native Pi extension, payload metadata, existing scoped tests and operator guides. No application dependency, global PATH change, global uninstall, Dagster write, generated-skill fork, runtime engine, telemetry implementation or broad specification cleanup.

### Roadmap, authority and admission

Selected roadmap: [OpenSpec foundation](../../../../roadmaps/openspec-and-governed-workflows/roadmap.md), Item 1 `select-project-openspec-runtime`, review-stable and Ready at base `9ee7b5d3bd60e72301ae80d044ad526b13539b16`. The owner requested the first complete plan through Plan Review only, confirmed the disclosed interpretation with “Approve”, then expressly waived the mandatory new-session placement/restart rule for this already-correct workspace. Restart is **waived**, not passed; no placement rule is changed durably. Same-session generic Git and PASEO_AGENT_CWD verification passed. Risk: no fresh-context reset; repository/source checks remain mandatory.

The confirmed explanation and authorized sequence are retained in [planning context](planning-context.md#binding-and-confirmed-planning-meaning). Confirmation authorizes plan/support writes and only Item 1's mechanical Ready-to-Active transition/execution pointer, not implementation or any test effects. Bootstrap and immediately post-scaffold ordinary admission used actual global `@fission-ai/openspec@1.8.0`; current policy governs this plan until the change is accepted.

## Evidence and Acceptance Plan

Primary real-use scenario: after separately approved preparation, an owner opens a fresh supported Pi/Paseo session in a project worktree and uses unchanged generated bare OpenSpec commands. Changing cwd to another qualified project selects its pin; fresh/reused worktrees reuse the same external package, and an unavailable runtime refuses despite a global alternative.

### Automated Evidence 1: Exact shared selection and thin preflight path

Run a harmless real CLI command and ordinary/bootstrap preflight through candidate source. Observe project pin, actual Node/package/CLI and generation identity; multiple roots and fresh/reused linked worktrees select the same external package for a matching generation, with no per-worktree extraction. Reuse unchanged F01–F10 package/CLI/schema evidence; do not claim prototype passes apply to new code.

### Automated Evidence 2: Refusal and complete admission

Focused tests and actual negative controls cover wrong/missing/incomplete package, descriptor/lock disagreement and missing guard, with a different global runtime still available. Expected: no fallback/download, actionable diagnosis and no mutation; complete package-aware reports are required and exit-zero empty output is rejected. Preserve root-alias and Windows shadowing caveats. For Windows privacy, check the fixed PowerShell ACL prerequisite, missing/unusable refusal and preservation of unsafe existing permissions without implicit repair; CLI transport remains Node argv or restricted CMD, never PowerShell.

### Automated Evidence 3: Caller and incoming-contract integration

Exercise real suppliers and preflight against the selected package, then full disposable candidate installer and recognized-current upgrade transactions. Expected: exact verified incoming contract and tracked custom skills-only profile govern generation, unchanged integration inputs preserve generated content, failed preparation is recoverable, active target/global tooling remain unchanged and no remote effect occurs. Missing generation must stop before a blank/old target needs new commands; after separately approved verified-bundle preparation, qualify the incoming package before isolated setup. For a genuinely blank root only, prove separately authorized root-only init --tools none creates no tool workflows/change; then require complete bootstrap preflight against that actual root before selected-tool generation and final successful admission before state/commit. Existing roots require full admission before public update/generation; ambiguous/partial/pointer-backed/unhealthy roots refuse rather than use the first-root exception. Preserve exact isolated failure residue. Ordinary Doctor and both change-admission modes remain unchanged. Observe subprocess cwd/env and CLI-reported target root, not exit status alone.

### Automated Evidence 4: Preparation, interruption and concurrent use

Within an approved isolated store/cache, qualify staged npm ci with scripts disabled, one writer, interrupted preparation and explicit recovery. Expected: incomplete generation never becomes eligible, concurrent readers of complete generations work, repair of one generation leaves another usable, no automatic shared retirement. Preserve both historical interruption attempts honestly.

### Automated Evidence 5: Fresh supported agent and older-kit coexistence

After separate session/effect approval, run the production-intended OSGK native Bash route on Linux and Windows without environment preludes. Observe version/Status/Apply, changed project cwd, a refusal control and retained Governance tool-call/context/cancellation semantics. Qualify a faithful old-kit/1.8.0 consumer against the new user-level extension; no Dagster write. Inspect a faithful retained Codex/old-contract generated-command route and record its actual package identity: legacy/global 1.8.0 admission is preserved, not shared-generation binding. Explicit runtime exec provides package-bound maintenance outside Pi Bash. No automatic Codex interception or cross-version safety is claimed.

### Automated Evidence 6: Payload and operator documentation

Run focused bundle/inventory/links checks and follow the documented setup/use/recovery route against candidate source. Expected: source/descriptors only in payload, no node_modules or host receipts, one complete operator path, unchanged generated skills and honest supported-boundary limits.

### Human Acceptance 1: Useful selection without repeated setup

After independent Change Review, the owner observes the fresh supported journey and shared worktree reuse on the claimed hosts. Expected: no manual per-task prelude/extraction, known-good global and older-kit use remain available; no real 1.14.1 activation is implied.

### Human Acceptance 2: Understandable refusal and recovery

After review, present concrete missing-runtime and interrupted-preparation results with safe next steps and preserved versions. The owner decides whether setup, diagnostics, recovery and support limits satisfy the promised outcome. This is a later acceptance decision, not a delivery checkbox.

### Proof Method Gate and proportional retention

Cheapest faithful method: reuse unchanged source evidence, focused deterministic checks, then actual bounded operator/installer/agent integration. Mocks cannot prove cold extension loading or an installer transaction. Reuse existing preflight/updater/native SDK fixtures; temporary repository shape is justified only for placement, incoming generation and recovery. No new scorer, benchmark, checklist or test platform. Run expensive groups only for changed runtime, installer or host boundaries; their lifecycle cost includes setup, credentials/trust, capture, diagnosis and cleanup. Update docs/testing.md and the existing executable inventory for changed group purpose/membership. Narrow or retire duplicate cases when the real route protects the same risk. Stop/reframe proof if setup-only repairs cease advancing a named claim.

### Proposed delivery effect envelope — not authorized

Propose isolated Linux and Windows scratch roots with private stores, npm caches/HOME/config, disposable Git projects/worktrees and local verified candidate bundles. Package effects are exact 1.8.0 and 1.14.1 descriptor/lock preparation and pinned registry downloads, scripts disabled; 1.14.1 runs only in disposable fixtures. Suggested initial ceiling per host: 2 hours and 1 GiB scratch allocation, separately agreed before use; exceeding it stops for an envelope decision, not automatic expansion. Fresh Linux/Windows Pi/Paseo sessions, exact provider/model/reasoning, paid-call ceilings, project trust scope and credential handling require explicit later approval. No credential export or auth copy by default. No new Codex/ChatGPT Work session is authorized. Cleanup deletes only owned scratch state after processes terminate and results are sanitized; retain failed/ambiguous recovery state. No real user store activation, live extension replacement, release acquisition/publication, network service, global default or Dagster effect is granted.
