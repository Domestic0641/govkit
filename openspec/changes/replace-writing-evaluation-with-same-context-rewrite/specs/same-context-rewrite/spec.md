## Purpose

Defines the explicit same-context producer operation that turns qualifying writing into a simpler faithful result before its parent workflow continues.

## ADDED Requirements

### Requirement: Same-context rewrite performs a bounded transformation
The operation SHALL run in the producing agent's current conversation with the
relevant context available and SHALL NOT dispatch another agent, select a
model, create lifecycle state, grant authority, or perform an external effect.

It SHALL identify the intended reader, purpose, and material targets; actually
rewrite every target in simpler and more direct language; preserve necessary
meaning; flag any ambiguity that cannot be simplified safely; and reconcile
the targets processed, materially simplified, substantially retained with a
reason, and left unresolved. It SHALL NOT return PASS, decide that rewriting
is unnecessary, or substitute an assessment for the rewrite attempt.

#### Scenario: Dense passage is rewritten
- **WHEN** a material target can be stated more simply without losing necessary meaning
- **THEN** the operation returns the materially simplified text and records that target as simplified

#### Scenario: Necessary technical language is retained
- **WHEN** changing a precise passage would reduce accuracy or remove a required identifier
- **THEN** the operation makes a genuine rewrite attempt, substantially retains the necessary language, and states the reason

#### Scenario: Meaning is ambiguous
- **WHEN** simplification would require guessing a permission, condition, exception, safeguard, uncertainty, or stop
- **THEN** the operation flags the issue for the parent workflow and does not invent a simpler rule

### Requirement: Parent workflows retain ownership and consequences
The invoking workflow SHALL select the authorized target and timing and SHALL
retain responsibility for authority, lifecycle, durable edits, confirmation,
review, evidence, and unresolved meaning. Rewrite completion SHALL return
immediately to that workflow and SHALL NOT establish approval, review success,
stability, acceptance, or completion.

#### Scenario: Rewrite exposes protected-meaning uncertainty
- **WHEN** rewriting a protected-meaning preview exposes a consequential ambiguity
- **THEN** the parent planning or Explore route resolves it before the existing owner confirmation
