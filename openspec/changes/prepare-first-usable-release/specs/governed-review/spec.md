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

### Requirement: Protected-meaning feedback requires owner confirmation before correction

When Feedback, a broad correction request, or an agent interpretation could
change protected meaning, Stage 2 SHALL return one confirmation packet before
Change Update or another mutation. The packet SHALL state the agent's
understanding, proposed new meaning, preserved meaning, affected artifacts and
roadmap consequences, invalidated proof, and proposed lifecycle sequence.
Feedback or general direction such as “address these comments” SHALL NOT by
itself approve that interpreted result.

An exact owner confirmation MAY authorize the protected-meaning correction and
a named later sequence. Without that confirmation, review SHALL stop before
plan, roadmap, implementation, or external mutation.

#### Scenario: Broad feedback has consequential interpretations
- **WHEN** addressing owner feedback requires the agent to choose new protected behavior, ownership, authority, architecture, or lifecycle meaning
- **THEN** Stage 2 presents the exact confirmation packet and stops before Change Update until the owner approves or revises it

#### Scenario: Owner approves an exact correction sequence
- **WHEN** the owner confirms the proposed protected meaning and explicitly authorizes named later workflow steps
- **THEN** review records only that exact meaning and sequence without requesting redundant approval while no new material choice appears
