## MODIFIED Requirements

### Requirement: Isolated plan review maps rigor to requested reasoning
When Stage 1 is isolated, the selected rigor SHALL inform the agent's reviewer-escalation judgment and, when the owner is asked, the reasoning level the agent recommends. It SHALL remain distinct from model availability and context independence. Rigor SHALL NOT select a pair or a tier; Deep challenge and Adversarial premise review SHOULD lead the agent to recommend reviewer escalation or high reasoning, and any escalation needs owner approval.

#### Scenario: Deep challenge selects a stronger reasoning setting
- **WHEN** Plan Review selects Deep challenge and the reviewer pair is not already fixed by the plan or Direction
- **THEN** the agent recommends escalation or a high-reasoning pair, only the owner's approval or selection is dispatched, and requested and actual settings are recorded when known
