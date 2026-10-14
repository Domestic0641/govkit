# same-context-rewrite Specification

## Purpose
Defines the explicit same-context producer operation that turns qualifying writing into a simpler faithful result before its parent workflow continues.
## Requirements
### Requirement: Same-context rewrite performs a bounded transformation
The operation SHALL run in the producing agent's current conversation with the
relevant context available and SHALL NOT dispatch another agent, select a
model, create lifecycle state, grant authority, or perform an external effect.

#### Scenario: Dense passage is rewritten
- **WHEN** a material target can be stated more simply without losing necessary meaning
- **THEN** the operation returns the materially simplified text and records that target as simplified

#### Scenario: Necessary technical language is retained
- **WHEN** changing a precise passage would reduce accuracy or remove a required identifier
- **THEN** the operation makes a genuine rewrite attempt, substantially retains the necessary language, and states the reason

#### Scenario: Meaning is ambiguous
- **WHEN** simplification would require guessing a permission, condition, exception, safeguard, uncertainty, or stop
- **THEN** the operation flags the issue for the parent workflow and does not invent a simpler rule

#### Scenario: Durable passages have different audiences
- **WHEN** one invocation covers passages for different readers or purposes
- **THEN** the operation lists the passages first and maps each one to its supplied reader and purpose

#### Scenario: Reconciliation remains separate
- **WHEN** rewritten content will be presented or applied to a durable document
- **THEN** the parent uses only the rewritten content there and keeps required reconciliation in its owning record

#### Scenario: Clear approved wording survives an attempt
- **WHEN** an actual rewrite attempt offers no clearer faithful alternative to clear owner-approved wording
- **THEN** the operation returns the source wording and separately explains why retaining it preserves clarity and meaning

#### Scenario: Candidate adds unnecessary abstraction
- **WHEN** a candidate replaces a concrete source explanation with jargon or abstraction that adds difficulty without necessary precision
- **THEN** the operation rejects that candidate and returns a clearer faithful result or retains the source with a reason

### Requirement: Parent workflows retain ownership and consequences
The invoking workflow SHALL select the authorized target and timing and SHALL
retain responsibility for authority, lifecycle, durable edits, confirmation,
review, evidence, and unresolved meaning. Rewrite completion SHALL return
immediately to that workflow and SHALL NOT establish approval, review success,
stability, acceptance, or completion.

#### Scenario: Rewrite exposes protected-meaning uncertainty
- **WHEN** rewriting a protected-meaning preview exposes a consequential ambiguity
- **THEN** the parent planning or Explore route resolves it before the existing owner confirmation

### Requirement: Same-context rewrite maps each passage to its reader before rewriting
The operation SHALL first list each passage to rewrite and then associate each
passage with the intended reader and what that reader needs to understand or
do, using the audience and purpose supplied by the parent workflow.

#### Scenario: Durable passages have different audiences
- **WHEN** one invocation covers passages for different readers or purposes
- **THEN** the operation lists the passages first and maps each one to its supplied reader and purpose

### Requirement: Same-context rewrite attempts every passage and reconciles the result
The operation SHALL attempt to rewrite every passage, compare the candidate
with its source, preserve necessary meaning, flag ambiguity, and reconcile
what was simplified, retained with a reason, or left unresolved. It SHALL NOT
return PASS or substitute assessment for a rewrite attempt.

#### Scenario: Dense passage is rewritten
- **WHEN** a material target can be stated more simply without losing necessary meaning
- **THEN** the operation returns the materially simplified text and records that target as simplified

### Requirement: Same-context rewrite rejects added abstraction and retains clear approved wording only with a reason
The operation SHALL reject added jargon or abstraction that makes the result
harder to understand without necessary precision. If an attempt produces no
clearer faithful alternative, it SHALL retain clear owner-approved source
wording and state that concrete reason in its separate reconciliation.
Retention for clarity SHALL NOT exempt a target from the attempt or source
comparison.

#### Scenario: Candidate adds unnecessary abstraction
- **WHEN** a candidate replaces a concrete source explanation with jargon or abstraction that adds difficulty without necessary precision
- **THEN** the operation rejects that candidate and returns a clearer faithful result or retains the source with a reason

#### Scenario: Clear approved wording survives an attempt
- **WHEN** an actual rewrite attempt offers no clearer faithful alternative to clear owner-approved wording
- **THEN** the operation returns the source wording and separately explains why retaining it preserves clarity and meaning

### Requirement: Same-context rewrite preserves required precision and leaves protected meaning to the parent
Required metadata, quotations, identifiers, safeguards, and necessary
technical precision SHALL remain intact. A possible change to protected
meaning SHALL remain unresolved for the parent workflow rather than being
guessed.

#### Scenario: Necessary technical language is retained
- **WHEN** changing a precise passage would reduce accuracy or remove a required identifier
- **THEN** the operation makes a genuine rewrite attempt, substantially retains the necessary language, and states the reason

#### Scenario: Meaning is ambiguous
- **WHEN** simplification would require guessing a permission, condition, exception, safeguard, uncertainty, or stop
- **THEN** the operation flags the issue for the parent workflow and does not invent a simpler rule

### Requirement: Durable documentation decisions remain with the parent workflow
For durable documentation, the parent workflow SHALL separately apply the
Documentation requirements. The operation SHALL NOT decide completeness,
accuracy, placement, navigation, canonical ownership, or readiness.

#### Scenario: Rewritten passage is durable documentation
- **WHEN** the parent workflow uses the operation for durable documentation
- **THEN** the parent workflow separately applies the Documentation requirements and the operation does not decide completeness, accuracy, placement, navigation, canonical ownership, or readiness

### Requirement: Rewrite output keeps content and reconciliation separate
The operation SHALL return rewritten content and reconciliation separately.
The parent SHALL apply or present the rewritten content normally and record
reconciliation only where required. It SHALL NOT insert operation names,
stages, inventory, classifications, reconciliation, or completion reporting
into the rewritten content unless the operation itself is the subject.

#### Scenario: Reconciliation remains separate
- **WHEN** rewritten content will be presented or applied to a durable document
- **THEN** the parent uses only the rewritten content there and keeps required reconciliation in its owning record

