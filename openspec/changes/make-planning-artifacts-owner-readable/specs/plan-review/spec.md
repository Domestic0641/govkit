## ADDED Requirements

### Requirement: Plan Review assesses owner comprehension

Plan Review SHALL assess whether the intended owner can understand the complete
plan's practical outcome, important boundaries, authority, material risks,
acceptance approach, and next decision. It SHALL ground a readability finding
in an observable comprehension failure or a violated shared writing rule.

Plan Review SHALL route a warranted planning correction through Change Update.
It SHALL NOT treat personal style preference, a readability score, a banned-
word list, or the mere presence of technical language as a defect. This check
SHALL use the existing proportional review and writing-evaluation routes and
SHALL NOT create another review phase or mandatory isolated reviewer.

#### Scenario: Owner cannot identify the plan's practical meaning
- **WHEN** the plan is formally complete but its intended owner cannot identify the proposed result, a consequential boundary, their decision, or what later acceptance will establish because the artifacts rely on unexplained abstraction
- **THEN** Plan Review records a material readability finding and routes the exact warranted correction through Change Update

#### Scenario: Finding is only stylistic preference
- **WHEN** a reviewer prefers different wording but identifies no comprehension failure, violated writing rule, or risk to the owner's decision
- **THEN** Plan Review does not block the plan or require a correction for that preference

#### Scenario: Existing review context is sufficient
- **WHEN** the presiding review can assess owner readability from the stable plan, owner feedback, and existing writing evidence
- **THEN** Plan Review completes the proportional check without dispatching an isolated reviewer solely for readability
