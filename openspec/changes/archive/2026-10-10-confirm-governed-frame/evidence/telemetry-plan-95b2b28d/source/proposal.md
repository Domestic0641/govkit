## Why

Understanding agent work currently requires repeated transcript exports and manual checks to match related records. The owner needs a service they can manage alone on their VPS to show full observable session detail for opted-in projects, with operational and review views that remain checkable against retained evidence.

## What Changes

- Qualify Phoenix as preferred and MLflow as fallback. Support both Pi and Codex through direct agent integrations; verify the owner's ordinary Paseo launch/resume route without requiring Paseo modifications. Add only missing project/change correlation, source preservation and evidence export.
- Make product approval conditional on all six [design gates](design.md#1a-six-product-qualification-gates), tested during later execution. Preference is not a passed qualification.
- Capture observable messages, tool inputs/results, failures, session and delegated-agent relationships, available model settings, usage, and timing. Show missing, filtered, interrupted, or incomplete capture explicitly.
- Provide operational views by change, model, and agent role, including retries, review, remediation, and owner intervention through accepted outcomes; provide review views of selected turns and call/result pairs and concise evidence-linked summaries.
- Preserve exact factual session-to-commit provenance for every successful commit created through an observed permitted agent/source path, independently of later authoritative governance interpretation. Support reconstruction from sessions to commits and from commits to the activity that produced them.
- Preserve credential-filtered source records outside Git. Produce separately sanitized, independently readable evidence only through an explicit export action.
- Keep collection disabled until a project opts in and supplies its content and retention policy. The owner's full-detail choice is project-specific.
- Qualify VPS capacity, both actual agents, unpaid self-hosted retention/deletion and backup/restore before live activation. A failed prerequisite leaves the intended outcome unfinished.

## Capabilities

### New Capabilities

- `agent-session-telemetry`: optional capture, correlation, preservation, operational/review views, and evidence export.
- `self-hosted-telemetry-operations`: qualification and safe operation of this owner's selected deployment, including retention and recovery.

### Modified Capabilities

None. Existing lifecycle authority, review, evidence, installation, and distribution contracts remain compatible. [Design](design.md#accepted-contract-reconciliation) records the affected-owner comparison. This is new behavior, so `skip_specs` is not used.

## Impact

Planned delivery adds reusable optional helpers and guidance inside `.openspec-kit/`, source-owned deployment material under `deploy/telemetry/`, focused tests, and maintainer guidance. The selected product owns ingestion, storage, UI and its APIs; Pi/Codex own agent events and source sessions. Paseo remains the user's orchestrator, without a new telemetry relay or service dependency. OSGK adds no backend, semantic scorer, automatic acceptance, or mandatory telemetry dependency. Exact delivery responsibilities are in [design](design.md) and [tasks](tasks.md).

Only this change directory may be written during the current approval. Implementation, deployment, live collection, historical-log upload, paid experiments, publication, and changes to global agent settings are not authorized now.

## Confirmed outcome and authority

The owner-provided continuation preserves a prior **“yes”** to this exact question:

> May I now write the complete OpenSpec plan with these revised boundaries and carry it through validation and Plan Review Preflight? This covers planning artifacts and the required workspace/checkpoint steps; deployment and live collection remain later work.

The original explanation remains historical in [planning basis](planning-basis.md#owner-confirmed-planning-scope). The current 2026-10-02 Direction, preserved verbatim in [Plan Review](plan-review.md#owner-direction-2--conditional-phoenix-selection-and-both-agents), supersedes Langfuse-only selection and Pi deferral: Phoenix first, MLflow fallback, both Pi and Codex required, and product approval conditional on specific gates. Full observable detail does not promise unavailable internal reasoning, omitted upstream output, or billing data the provider does not expose.

- **Scope:** revise this complete plan for conditional Phoenix/MLflow selection, both agents, and explicit qualification gates while preserving evidence quality and solo manageability.
- **Authority:** the carried-forward first-plan approval plus the current explicit candidate/gates/two-agent Direction. All six technical gates passing approves product selection without another tool-choice decision; it does not authorize current installation or constitute formal delivery acceptance.
- **Intended mutation surfaces:** only `openspec/changes/collect-agent-session-telemetry/` planning artifacts and support.
- **Excluded authority:** implementation, deployment, live collection, historical upload, paid experiments, publication, acceptance, completion, and roadmap or improvement disposition.
- **Authorized sequence:** ordinary admission/workspace verification → coherent Change Update → validate and local `update:` successor → automatic Plan Review Preflight. Preserve prior reviewed commits and all independent review/Human Acceptance gates.

The owner subsequently approved the [external-review correction](plan-review.md#external-stage-1-dispositions-and-approved-correction), including factual Git provenance, early integration boundaries and qualitative maintenance assessment. That exact planning correction supersedes contrary assumptions about ready-made collectors and hard numerical upkeep budgets; it does not authorize replacement collector ownership or execution.

### Standalone relationship and smallest sufficient result

The active [CLI agent-actions roadmap](../../../roadmaps/cli-agent-actions/roadmap.md) improves governed action execution and retains its own sequence and prerequisites. This standalone outcome helps inspect such work but neither implements that roadmap nor becomes its prerequisite. The owner explicitly retained that separation and left both relevant improvement packets intact and advisory.

Manual source exports and manually reconciled reports are a credible complete low-frequency alternative, but recurring use would leave routine transcript handling with the owner. The smallest reusable result is one selected application with SQLite, one private credential-filtered evidence archive, qualified Pi and Codex capture paths, native views and on-demand reports, and one operating routine using existing host facilities.

Qualify public collection, pre-copy filtering, complete permitted retention, stable replay, a useful report and authenticated source retrieval before substantial custom integration. Product selection does not establish collector suitability. Reuse upstream IDs and delivery state only when their behavior is demonstrated. OSGK will not grow a second ingestion service, independently maintained delivery queue, continuous governance-reconstruction engine or evidence web application to make a candidate qualify. Material new collector responsibility must be disclosed as code the owner would maintain and requires a concrete ownership decision.

Successful observed commits retain exact session/source provenance even while governance meaning is unknown. Later authoritative OSGK evidence adds meaning without rewriting the original factual association. Many-to-many creation/contribution relationships and superseded commits remain reconstructable within the finite retained period. Full permitted evidence may reside in the archive while the dashboard shows labelled previews with a working authenticated route to full source; discarding full source cannot pass.

Use 30 minutes/month routine hands-on maintenance and one hour per normal planned upgrade/rollback as working targets. The owner makes a qualitative assessment from actual responsibility, effort and rehearsal facts; these are not hard pass/fail limits or proof of future monthly burden. No implementation-hour limit is assumed. Disclose anticipated implementation/diagnosis effort before substantial custom work and return material new ownership or burden for decision. Existing finite candidate/repair limits remain in force. Two agent paths remain necessary; a generic adapter platform, dual production backends, custom UI, semantic scoring and Paseo modifications remain excluded.

Phoenix has the owner's preference, not a compatibility guarantee. The same gates qualify an eligible MLflow fallback where its different composition can address the recorded Phoenix failure. [Design](design.md#1a-six-product-qualification-gates) bounds repair/recheck, operating footprint and fallback; if neither qualifies, preserve evidence and leave the outcome unfinished. [Planning basis](planning-basis.md) separates documented capabilities from unproved local behavior.

## Evidence and Acceptance Plan

The primary real-use scenario starts with the owner selecting one project and its policy, then launching Pi and Codex using the ordinary Paseo workflow. A session includes a failed tool call, a retry, delegation where observable, and a later resumed turn. The owner can find the resulting change/model/role usage, open selected call/result pairs, resolve an exact commit to its creating session/source cutoff and later evidenced checkpoint meaning, and read an evidence-linked summary. Native source identity and factual commit creation remain distinct from governance interpretation. An excluded project sends nothing. First exercise the path with synthetic content; use real session content only under separately qualified collection authority.

### Automated Evidence 1: Collection obeys project scope and protects credentials

Focused tests exercise disabled, metadata, and full modes; canonical project/worktree binding; inherited global enablement; credential-bearing nested tool text and metadata; unsupported records; revocation; and diagnostics. Expected: disabled projects neither copy nor send content, secrets are removed before telemetry persistence or transport, and uncertain filtering stops affected export with a visible gap. A pattern scan alone is not proof that arbitrary secrets are absent.

### Automated Evidence 2: Observable records survive capture and retry without invented completeness

Compare bounded synthetic Pi and Codex sessions with native source records and selected-product observations. Verify the installed Pi distribution; Oh My Pi support is not substitute evidence. Cover resume, interruption, Pi branch/fork, final turn without a following prompt, duplicate delivery, uncertain-send retry with original identity, bounded unavailable/unresponsive endpoint, oversized permitted content, missing result, and observable delegation. Include successful and failed Git commit results linked to exact native session/source cutoffs, including a resumed session creating two commits across distinct intervals. Expected: stable identities, preserved failures, explicit gaps, matched call/results where present, and no double-counted usage. Prove the public event/hook/transcript path in direct agents and the actual Paseo launch/resume route without requiring a relay.

### Automated Evidence 3: Evidence exports preserve source identity and readable equivalence

Freeze a source prefix, export selected turns and their call/results, and verify hashes, source ordinals, cutoff, incomplete-turn labels, redaction report, and byte equivalence between canonical JSONL, ordered text parts, and decompressed archive. Test tampering, expired source, and absent pairs. Expected: independent retrieval succeeds or the dependent claim is blocked; exported line numbers never replace source ordinals.

### Automated Evidence 4: Views and summaries report whole-outcome effort honestly

Acquire and reconcile a small known set of sessions, retries, review, remediation and owner interventions using design Decision 4's source table. Include a resumed session across two phase/checkpoint intervals and later explicit acceptance: acquire labels from ordinary retained records rather than preloading expected associations. Expected: known token and time totals reconcile; unknowns remain unknown; cumulative usage is not summed repeatedly; parallel durations are not presented as elapsed wall time; unaccepted and failed outcomes remain visible; summary claims resolve to source evidence. Reuse AE2/3 to show later authoritative governance enrichment of an initially unknown commit, reconstructable superseded/intermediate commits and two sessions contributing to one later checkpoint without invented ownership. Acquire the ordinary report from retained sources and demonstrate its authenticated source-access journey. No semantic correctness or model-superiority score is generated.

### Automated Evidence 5: The selected deployment passes capacity and recovery gates

After separately qualified execution/deployment/synthetic-observation authority, qualify ARM64 dependencies and current resources against G5. Follow design Decision 6's bounded smoke, private access, whole-copy expiry, encrypted backup and sequential isolated restore. Reuse that smoke for a large permitted record, representative deterministic retained data, export/backup overlap and quota exhaustion with ceiling calculations. Retry/restore preserve the lifetime anchor; reconcile current policy and deletion state before restored serving/resend. Name the finite policies, independent backup destination and recovery objectives before running; preserve failures and use the same gates for fallback. Expected: all declared capacity, retention, recovery, and privacy criteria pass on the selected versions. Capacity or deletion failure blocks live collection; an operational test is not a performance experiment or general reliability claim.

### Automated Evidence 6: The delivered integration remains optional and maintainable

Run focused helper tests, applicable distribution/installation checks, documentation links, and strict OpenSpec validation. Exercise the runbook from a clean off project plus G6's setup/off, upgrade/rollback and restore paths. Record hands-on time separately from machine elapsed time, responsibility owners, recurring work and remaining uncertainty. Use the working targets and qualitative assessment in G6; a rehearsal cannot prove a future monthly rate. Task 5.3 is a prerequisite of final qualification and live activation; routine capture/retry/expiry/backup require no repeated transcript handling or per-turn tagging. Expected: installing/upgrading the kit creates no service, credential, hook enablement, historical upload, or global setting change; delivered documentation matches actual commands and failure behavior. Update the existing test guide and inventory for retained tests.

### Human Acceptance 1: Operational views answer the owner's usage questions

After independent Change Review and remediation, the owner uses the primary scenario to compare change/model/role usage and account for retries, review, remediation, and intervention through an accepted outcome. Expected: useful totals, bidirectional session/commit reconstruction with evidenced many-to-many contributions and interval-bounded governance meaning, clear unknowns, and no claim of improvement based on execution cost alone.

### Human Acceptance 2: Review evidence and summaries are independently useful

After independent review, the owner opens a selected turn, its call/result evidence and source cutoff, then checks a concise summary's supporting links. Expected: readable, sufficient evidence through an existing authenticated retrieval route, exact commit/source boundaries and later enrichment without factual rewrites; clear omissions; no dependence on compressed-only or unavailable private files for a shared claim.

### Human Acceptance 3: The owner can operate the service within the chosen policy

After independent review, the owner confirms the selected product's six-gate evidence, observed VPS headroom, project policy and recovery results, and judges the disclosed setup, code ownership, recurring maintenance and upgrade/recovery work manageable alone using the working targets and facts, rather than automatic numerical acceptance. Expected: the full-detail project works without imposing that policy on other projects. A failed qualification or a disabled-only prototype cannot satisfy this outcome. No acceptance is inferred from planning approval or automated results.

### Proof Method Gate

Use direct source inspection, focused deterministic checks, and one bounded integration/operations smoke sequence. Existing history identifies risks but cannot prove this integration. Unit tests alone cannot prove event delivery for both agents in ordinary Paseo use, final-turn capture or recovery, so a disposable synthetic dataset and isolated restore destination are necessary. No scored experiment, model comparison harness, permanent test service or historical-log import is planned. Design Decision 1a fixes finite candidate/repair limits and pass/fail/fallback meaning; restore uses the same host sequentially. Stop and reframe proof if it repeatedly tests setup rather than the integration, requires unsafe data, or expands beyond the stated outcome. The [testing standard](../../../.openspec-kit/standards/testing-and-evidence.md#select-the-least-elaborate-faithful-method) owns method selection and any later experiment gate.
