## MODIFIED Requirements

### Requirement: Canonical change-lifecycle phase names
Governed change-lifecycle state declarations SHALL use `planning`, `update`,
`execution`, `review`, and `completion`, matching the focused wrapper skill
purposes. The explicitly authorized composite fast lane SHALL use
`fast change` for its whole action and MAY report `planning`, `execution`,
`review`, `owner satisfaction`, or `completion` as a subordinate `Stage`.

`Apply` SHALL name the composed upstream OpenSpec mechanism, not a governed
phase. When Update is invoked within execution or review, the parent phase
SHALL remain the reported governing phase. When upstream Update, Apply, Verify,
Sync, or Archive is composed within `change-fast`, the reported phase SHALL
remain `fast change`.

#### Scenario: Standalone wrapper enters its phase
- **WHEN** a focused change wrapper enters formal state-changing work
- **THEN** its state declaration uses the corresponding canonical phase name

#### Scenario: Update is embedded in another wrapper
- **WHEN** execution or review invokes Update as an approved subordinate correction
- **THEN** the state declaration continues to report `execution` or `review` respectively

#### Scenario: Composite fast lane advances
- **WHEN** `change-fast` moves from planning through execution, review, owner satisfaction, or completion
- **THEN** the canonical phase remains `fast change` and the current subordinate stage may be reported separately
