## MODIFIED Requirements

### Requirement: Owner controls post-execution feedback handling
After execution has completed and checkpointed a change, the agent SHALL
interpret material owner input as feedback, direction, or ambiguous material
input from the requested result:

- **Feedback** asks for assessment of an observation, concern, or suggestion.
  The agent SHALL route it to `change-review`, which assesses it against the
  approved plan, delivered result, standards, tests, and evidence without
  editing planning or implementation.
- **Direction** clearly identifies a correction or result to apply. The agent
  SHALL treat it as bounded correction authority and select the smallest
  correct route without asking whether to assess or implement it.
- **Ambiguous material input** could reasonably be feedback or direction and
  either interpretation could materially change planning or implementation.
  The agent SHALL explain the interpretations and ask the owner which result
  is intended before mutating.

Direction MAY authorize direct remediation, required `change-update` followed
by remediation, or another bounded correction route. It SHALL NOT authorize
an unclear intended result, a new material consequence, expanded scope,
important risk, destructive effect, external effect, changed strategy, or an
independent outcome outside the input and existing approval boundary.

When review or correction encounters possible human judgment, the governing
agent SHALL investigate first. It SHALL request an owner decision only when
evidence, applicable requirements and standards, and existing owner decisions
do not determine one authorized response and the remaining choice can
materially affect the outcome, scope, architecture, behavior, permissions,
risk treatment, external effects, proof, acceptance, or another consequential
boundary. The request SHALL identify the exact decision, credible options,
material consequences, evidence and uncertainty, the agent's recommendation
and reason, and what remains blocked without an answer.

Ordinary completed execution with no new owner feedback SHALL continue to
fresh independent review under the existing lifecycle contract.

#### Scenario: Owner requests assessment
- **WHEN** completed execution receives material owner feedback that asks for assessment
- **THEN** the agent invokes `change-review`, traces every supplied feedback item to evidence and a disposition, makes no planning or implementation edits, and returns recommendations

#### Scenario: Owner directs a correction
- **WHEN** completed execution receives a clear owner instruction identifying the correction or result to apply
- **THEN** the agent selects and performs the smallest authorized remediation route without asking the owner to choose assessment or internal wrapper mechanics

#### Scenario: Material intent is ambiguous
- **WHEN** completed execution receives material owner input that could reasonably request assessment or correction
- **THEN** the agent explains both interpretations and obtains the intended result before editing planning or implementation

#### Scenario: Direction leaves an important consequence unresolved
- **WHEN** implementation of owner direction would require an unclear result, expanded scope, important new effect, or materially different risk
- **THEN** the agent leaves that consequence unapplied and requests the exact missing decision

#### Scenario: Evidence resolves a possible human decision
- **WHEN** focused investigation, an applicable requirement or standard, or an existing owner decision determines one authorized response
- **THEN** the governing agent records its recommendation and does not ask the owner to decide the resolved question

#### Scenario: Completed execution receives no feedback
- **WHEN** execution completes and no material owner feedback changes the delivered result
- **THEN** the normal next action remains fresh `change-review`
