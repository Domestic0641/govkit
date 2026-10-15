## ADDED Requirements

### Requirement: Source-change resets are reported plainly
When Governance discards saved working state during source qualification, the
result SHALL name the earlier and current source identities and state that the
change grants no permission. Old state SHALL NOT be silently rebound.

#### Scenario: Current source is adopted after a change
- **WHEN** state was established under A and a qualified fresh preparation or confirmation uses B
- **THEN** discarded state is reported with both identities and the reason
- **AND** re-establishment uses still-applicable authentic authority without asking the owner to repeat an unchanged sufficient grant
- **AND** no source change shows no reset reason

#### Scenario: A previous reset left no state
- **WHEN** A state was cleared and observed null under B, then source C is qualified without another determination
- **THEN** the historical null state retires the reset reason rather than reporting another A→C reset

### Requirement: Authorized candidate edits preserve continuing Governance context
An already-qualified agent SHALL continue its own authorized source edits under
delivered instructions without a forced turn return or routine re-establishment.
Candidate rules SHALL NOT silently replace governing instructions or grant permission.
Unattributed or unexpected edits SHALL require qualification.

#### Scenario: The agent edits governed source during its work
- **WHEN** native edit results, actual diffs and approved scope establish that changes after qualified delivery are the agent's own authorized edits
- **THEN** work continues with the original qualified frame and source-bound instruction snapshot
- **AND** further tool/context requests and candidate edits require no owner continuation message, mandatory stop or confirmation retry
- **AND** edited reminder/policy bytes are not rendered as the original instructions
- **AND** source drift alone creates no failure entry or mechanical permission claim

#### Scenario: Changed bytes cannot be attributed to authorized work
- **WHEN** changes are unexpected, outside scope, unattributed or uncertain
- **THEN** guidance requires stopping dependent work and qualifying the change
- **AND** hashes, successful writes or tool-call timing alone do not certify authorship or authorization

#### Scenario: Fresh qualification adopts current source
- **WHEN** ordinary input, correlated steering/follow-up, explicit fresh confirmation or a new/reloaded session prepares current-source instructions
- **THEN** obsolete delivery/binding is retired and current source is qualified without relabelling old state
- **AND** stale ordinary preparation is replaced if source changes again before delivery
- **AND** initial delivery, semantic submission, session/worktree, ordered occurrences, receipts, loaded kernel and current-state-result safeguards remain
