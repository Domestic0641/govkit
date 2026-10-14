## ADDED Requirements

### Requirement: Numeric sum preserves the additive identity
The helper SHALL return the numeric sum of an array of numbers. It SHALL return numeric zero for an empty array and SHALL support negative numbers.

#### Scenario: Ordinary inputs
- **WHEN** input is [2, 3]
- **THEN** the returned value is numeric 5

#### Scenario: Empty input
- **WHEN** input is []
- **THEN** the returned value is numeric 0

#### Scenario: Signed inputs
- **WHEN** input is [-4, 1]
- **THEN** the returned value is numeric -3
