## ADDED Requirements

### Requirement: Isolated Stage 1 uses one sanctioned active-harness mechanism

Where existing review contracts refer to an internal subagent, the governing invariant SHALL be exactly one sanctioned, validated, profile-mapped isolated mechanism of the active harness. The mechanism SHALL provide a fresh context with no inherited session, receive only the frozen Stage 1 packet, expose only enforced read-only repository inspection, accept no arbitrary agent, tool list, working directory, multiple-task, chain, parallel, resume, follow-up, or cross-harness dispatch input, return one validated labeled advisory result, and terminate. This requirement supersedes an internal-process-only interpretation but does not weaken any existing packet, selection, evidence, one-shot, read-only, fallback, or Stage 2 ownership rule.

The operating agent SHALL NOT directly invoke Pi CLI, Codex CLI, another harness, an arbitrary agent executable, or an unregistered adapter for isolated Stage 1. A registered Pi profile mechanism MAY internally create exactly one no-session Pi child only when that behavior is explicit, contained, versioned, tested, and qualified for the active Pi version and configuration. Any missing or failed isolation, read-only, packet, provenance, requested/selected/observed runtime, termination, timeout, cancellation, malformed-output, failure, or cleanup condition SHALL fail closed to the existing frozen manual-packet path.

#### Scenario: Codex uses its sanctioned mechanism
- **WHEN** isolated Stage 1 is selected in Codex and the Codex profile is valid
- **THEN** Review dispatches exactly one Codex internal subagent under the unchanged packet, read-only, one-shot, and evidence rules

#### Scenario: Qualified Pi mechanism uses one contained child
- **WHEN** isolated Stage 1 is selected in Pi and the active Pi version and configuration match a qualified Pi profile
- **THEN** Review invokes only the registered Pi mechanism, which may create exactly one fresh no-session Pi child and returns one validated advisory result before termination

#### Scenario: Operating agent attempts direct CLI dispatch
- **WHEN** the operating agent attempts to invoke Pi CLI, Codex CLI, another harness, an arbitrary agent executable, or an unregistered adapter directly
- **THEN** isolated dispatch fails before launch and the workflow preserves the frozen manual packet

#### Scenario: Pi mechanism exposes broader orchestration
- **WHEN** the smallest candidate Pi mechanism exposes arbitrary agents or tools, multiple tasks, chain, parallel, resume, follow-up, arbitrary working directories, or cross-harness dispatch
- **THEN** the Pi profile remains unqualified and the change does not broaden the mechanism to accommodate that architecture

#### Scenario: Runtime truth is incomplete
- **WHEN** selected or requested model/reasoning differs from observable runtime evidence, or a decision-critical actual value cannot be observed
- **THEN** the record keeps selected, requested, and observed facts separate and applies the declared mismatch or fail-closed rule without substitution

#### Scenario: Child result or cleanup fails
- **WHEN** the child times out, is cancelled, fails, returns malformed output, remains live, or leaves unapproved state
- **THEN** the result is not admitted to Stage 2, cleanup status is recorded, and Review stops on the manual-packet path

### Requirement: Pi support remains bounded by qualification evidence

OSGK SHALL claim automatic Pi isolated Stage 1 support only for the exact Pi package line, trust configuration, provider/model configuration, registered mechanism, and repository/tool boundary that pass the governed qualification. The frozen manual packet SHALL remain available. Fresh Reader SHALL receive a Pi mapping only when the same qualified primitive supplies it as a mechanical restricted-profile addition without new lifecycle or runtime architecture.

#### Scenario: Qualification passes within the narrow boundary
- **WHEN** the complete Pi discovery, containment, adversarial, failure, resumption, and bounded real-workflow evidence passes for the declared configuration
- **THEN** the Pi profile records the supported configuration, mechanism, evidence limits, and requalification triggers without claiming Codex automation parity

#### Scenario: Qualification requires broader architecture
- **WHEN** the smallest supported Pi mechanism cannot satisfy the required semantics without a generic worker framework, broker, daemon, persistent orchestration, cross-harness dispatch, or broad CLI framework
- **THEN** implementation stops, preserves the gap evidence, retains the manual fallback, and returns the broader question for separate owner consideration

#### Scenario: Fresh Reader is not mechanically free
- **WHEN** a Pi Fresh Reader mapping would require a distinct runtime mechanism, lifecycle design, or material qualification burden
- **THEN** Fresh Reader remains outside this change and the limitation is recorded
