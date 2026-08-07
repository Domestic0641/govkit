## MODIFIED Requirements

### Requirement: Upstream workflow composition and non-duplication
Toolkit workflows that wrap or extend OpenSpec SHALL inspect the current
applicable upstream skills, supported CLI and instruction outputs, artifacts,
and primary documentation during planning. They SHALL run those mechanics
through the minimum-version- and feature-contract-preflighted global runtime
and maintain an explicit
responsibility map that distinguishes:

- behavior delegated to upstream unchanged;
- the smallest governance-specific behavior added by the kit;
- any upstream gap that prevents the approved outcome; and
- every proposed custom implementation of behavior adjacent to an upstream
  workflow.

During implementation, a wrapper SHALL invoke, reference, or compose supported
upstream artifact discovery, generation, schema-reported paths and action
context, planning completion, task progress and execution, verification,
validation, specification merge, capability retirement, archive, and other
lifecycle functionality when upstream already satisfies the requirement. It
SHALL retrieve applicable project context and operation guidance through
supported instructions while preserving Governance, owner direction, the
approved plan, and CLI-controlled state as controlling inputs. It SHALL NOT
copy or create a competing implementation merely for convenience,
customization, or apparent control.

Custom duplication SHALL require an evidenced upstream gap, the rejected
composition alternatives, the smallest necessary duplicated surface, its
maintenance and divergence risk, focused validation, a reconsideration
trigger, and explicit owner approval in the plan. Review SHALL compare the
result against the responsibility map and resolved runtime contract, identify
unapproved overlap, and require removal or an approved correction. An upstream
version change that can close a recorded gap SHALL trigger reassessment.

This behavioral rule SHALL complement, not duplicate, the documentation
standard's canonical instruction-ownership rule.

#### Scenario: Upstream already owns the function
- **WHEN** a planned wrapper function is provided by supported behavior in the qualified resolved OpenSpec runtime
- **THEN** the wrapper delegates that function and implements only its approved governance-specific delta

#### Scenario: Operation guidance is supplied
- **WHEN** supported instructions return project context or operation guidance
- **THEN** the wrapper considers the inputs without treating them as authority, CLI state, task completion, validation, or evidence

#### Scenario: Composition exposes a genuine gap
- **WHEN** supported upstream behavior cannot satisfy a required governed outcome through configuration, invocation, or composition
- **THEN** the plan records and obtains approval for the smallest evidenced exception before custom implementation

#### Scenario: Implementation duplicates upstream behavior
- **WHEN** review finds copied or competing upstream mechanics without an approved gap exception
- **THEN** the duplication is an actionable finding and the implementation is simplified to composition or routed through an exact planning correction

#### Scenario: Upstream closes an approved gap
- **WHEN** the adopted OpenSpec version supplies behavior previously implemented under an exception
- **THEN** implementation removes the custom path when migration is safe and proportionate and records the remaining governance-specific responsibility
