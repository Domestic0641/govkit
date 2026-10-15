## ADDED Requirements

### Requirement: Source-change resets are reported plainly
When Governance discards a saved working state only because the kit source
identity changed, the next Governance result SHALL say so plainly, naming the
earlier and current source identities, and SHALL state that the change grants
no permission. No state SHALL be carried across the source change.

#### Scenario: Source changes between owner messages
- **WHEN** a working state was established under source A and the next owner message is prepared under source B
- **THEN** the result reports no working state and states that it was cleared because the kit source changed from A to B
- **AND** it directs re-establishment from the owner's still-applicable authority without granting permission
- **AND** a result with no source change shows no such reason

### Requirement: An in-turn source change stops once
When the kit source identity changes within a turn, automatic context SHALL
report one distinct source-changed failure that tells the agent not to
re-establish in that turn and to stop dependent work and return control. It
SHALL NOT produce repeated generic binding failures or confirmation-retry
instructions for the rest of that turn, and SHALL NOT silently rebind to the
new source.

#### Scenario: Source changes within a turn followed by re-establish
- **WHEN** Governance was delivered under source A, the source changes to B during the same turn, and the agent then re-establishes a working state
- **THEN** automatic context reports one source-changed failure telling the agent not to re-establish now and to return control
- **AND** later requests in that turn produce no repeated binding failure or confirmation-retry instruction
- **AND** the next genuinely new delivered owner occurrence receives fresh instructions under the then-current source, for both ordinary and steering/follow-up input
- **AND** this recovery holds if the source changes again before that occurrence, without carrying the old determination across or weakening session, worktree or occurrence checks
