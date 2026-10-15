## ADDED Requirements

### Requirement: Compaction does not by itself disqualify the current state
When native history shows that a compaction summarized the current validated
state's tool result, the Pi integration SHALL qualify that state from its single
matching native action record, provided all other existing checks still pass.
Compaction summary text SHALL NOT qualify state, scope or permission.

#### Scenario: Compaction summarized the current state's result
- **WHEN** a later request in the same turn follows a compaction that summarized the validated state's tool result, and the native record and all other checks still qualify
- **THEN** the request receives exactly one compact qualified mode/frame reminder for that state, with no failure notice and no new preparation, action, receipt or failure entry

#### Scenario: Native record does not qualify after compaction
- **WHEN** compaction summarized the result, but the matching native action record is missing, duplicated or uncertain, or records a different state
- **THEN** no reminder is shown as qualified and affected work stops as it does for any other missing current state

#### Scenario: Other qualification fails after compaction
- **WHEN** compaction summarized the result and the session, worktree, source identity, loaded kernel, delivery entry or branch result no longer qualifies
- **THEN** no reminder is shown as qualified and the existing failure and recovery behavior applies

#### Scenario: Result is missing without a covering compaction
- **WHEN** the current-state result is absent from the outgoing messages but no compaction summarized it
- **THEN** affected work stops exactly as before this change

#### Scenario: Owner message after compaction
- **WHEN** a new owner message arrives after a compaction that summarized a still-qualified current state
- **THEN** it receives one ordinary Continue preparation for that state, and later requests in the turn receive at most one compact qualified reminder
