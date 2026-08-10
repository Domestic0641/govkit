## ADDED Requirements

### Requirement: Review findings do not promote themselves into active scope

Stage 2 SHALL explicitly disposition a useful nonblocking opportunity as
rejected, deferred, or eligible for a separately authorized later preservation
route. A finding SHALL NOT by itself create implementation scope, active-roadmap
scope, a new change, or an external action. Existing complete-pass,
consolidated-return, bounded-recheck, and follow-up-cycle behavior remains
unchanged.

#### Scenario: Review identifies a useful later idea
- **WHEN** a valid opportunity is unnecessary for the current target and does not block its claims
- **THEN** Stage 2 records a nonblocking disposition and the opportunity changes no active scope unless an owner authorizes a dated improvement packet or its later roadmap/change adoption

### Requirement: Protected planning meaning requires one canonical pre-write confirmation

The planning standard SHALL own one canonical confirmation rule used by the
three workflows that write protected planning meaning: Roadmap Develop,
Change Initiate, and Change Update. Before the first roadmap/support write,
change scaffold or planning-artifact write, or complete-plan correction, the
applicable workflow SHALL present an owner-visible summary containing:

- the proposed protected meaning and intended outcome;
- the protected meaning, boundaries, and non-goals that remain unchanged;
- the governing roadmap objective/item or standalone owner objective;
- affected artifacts and direct roadmap, dependency, risk, evidence, and
  acceptance consequences; and
- the exact planning effects and proposed lifecycle sequence.

The workflow SHALL stop for owner confirmation or revision unless an earlier
exact Direction already confirms that complete summary and sequence. Approval
of the summary authorizes only its stated planning writes and SHALL NOT
authorize implementation, external effects, acceptance, or a later unnamed
phase. The workflow SHALL preserve the exact summary, confirmation source, and
authorized sequence in its existing lifecycle-appropriate record and frozen
scope packet; it SHALL NOT create a separate confirmation artifact. Each of
the three skills SHALL link to this canonical planning-standard rule and state
only its phase-specific timing and consequence.

When Feedback, a broad correction request, or an agent interpretation could
change protected meaning, Stage 2 SHALL assemble this same summary before
routing Change Update. Feedback or general direction such as “address these
comments” SHALL NOT by itself approve the interpreted result.

#### Scenario: Broad feedback has consequential interpretations
- **WHEN** addressing owner feedback requires the agent to choose new protected behavior, ownership, authority, architecture, or lifecycle meaning
- **THEN** Stage 2 presents the canonical pre-write summary and stops before Change Update until the owner approves or revises it

#### Scenario: Change initiation would establish protected meaning
- **WHEN** Change Initiate has completed read-only outcome and roadmap qualification but has not run mutation admission, created a change scaffold, or written a planning artifact
- **THEN** it presents the canonical change-framing summary and stops for owner confirmation unless exact prior Direction already covers the complete summary and sequence; after confirmation it runs the required admission immediately before its admitted mutation

#### Scenario: Roadmap authoring would establish protected strategy
- **WHEN** Roadmap Develop is ready to write new or corrected protected roadmap meaning
- **THEN** it presents the same canonical summary at the strategy boundary before the first roadmap or support-surface write

#### Scenario: Owner approves an exact correction sequence
- **WHEN** the owner confirms the proposed protected meaning and explicitly authorizes named later workflow steps
- **THEN** review records only that exact meaning and sequence without requesting redundant approval while no new material choice appears
