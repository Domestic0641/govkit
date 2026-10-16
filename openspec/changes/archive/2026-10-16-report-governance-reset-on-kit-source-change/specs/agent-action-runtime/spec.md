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

## MODIFIED Requirements

### Requirement: One automatic model-context projection per eligible delivered human input
The qualified Pi integration SHALL prepare the applicable Governance action
once for each eligible delivered human input and SHALL make one complete
dynamic Governance procedure available to the first applicable model request.
Later internal model/tool cycles SHALL NOT cause another automatic preparation
or complete procedure projection unless a new eligible human input was
delivered.

#### Scenario: First model request receives selected instructions
- **WHEN** a new eligible ordinary human input is delivered through supported native evidence
- **THEN** one qualified preparation and one dynamic selected Establish/Continue projection are available to its first applicable model request, with truthful source/native receipt evidence

#### Scenario: Second and later model requests receive no fresh projection
- **WHEN** a successfully served input has no newer delivered human occurrence and another model request is made
- **THEN** the context hook emits no additional preparation, action/receipt or complete work body, but supplies at most one compact qualified mode/frame reminder while needed source/native checks continue

#### Scenario: Several tool calls do not restart Governance
- **WHEN** one input causes several internal tool/model cycles
- **THEN** none causes another automatic preparation or complete procedure projection, each later request receives at most one current reminder, and hook counts are not counted as human turns or semantic injections

#### Scenario: Valid determination retires prior contextual guidance
- **WHEN** a new complete determination semantically validates, even with uncertain later recording
- **THEN** it supersedes obsolete contextual state and reminder immediately without claiming reusable history, provider acceptance or persistence; a later reminder can reflect only the newly qualified state

#### Scenario: Newly delivered steering input receives its own delivery
- **WHEN** supported finalized native steering/follow-up becomes part of current ancestry before a request
- **THEN** that new occurrence receives its own one preparation/projection, including after previous currentDelivery retirement; queue acknowledgement alone creates none

#### Scenario: Distinct identical-text human inputs remain distinct
- **WHEN** separate finalized native user occurrences have identical text
- **THEN** exact identities and order distinguish them and each receives one qualified preparation/projection without text deduplication

#### Scenario: Failed or uncertain first projection is not successful
- **WHEN** the first attempted preparation/projection or its required receipt is failed, missing or uncertain
- **THEN** no successful local projection/provider acceptance is falsely recorded, unsafe reuse is suppressed and uncertain effects are not automatically replayed

#### Scenario: Required continuing context is unavailable
- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or applicable workflow instructions
- **THEN** no current reminder is shown as qualified and affected work stops or follows one existing qualified source/manual recovery without assuming model memory or automatically repeating the full packet

#### Scenario: Source changes after body retirement
- **WHEN** governing source A becomes inconsistent with adopted source B, source changes are unexpected or unattributed, or required source qualification is uncertain after initial projection
- **THEN** stale reliance refuses or requires qualified reconstruction; source correlation remains independent of dynamic body residency

#### Scenario: Authorized candidate edits after body retirement
- **WHEN** native edit results, actual diffs and approved scope establish authorized self-edits to candidate source B while delivered-source A context remains qualified
- **THEN** the agent continues that work with its original frame and source-bound reminder/notice snapshot, without forced return, routine re-establishment or another owner message
- **AND** candidate instructions are not silently adopted, native safeguards remain, and fresh semantic submission still requires applicable source qualification

#### Scenario: Ordered batching and canceled input
- **WHEN** several native human inputs are delivered in order or queued input is canceled before delivery
- **THEN** each eligible delivered occurrence and restriction retains its own one-preparation/one-projection evidence, while undelivered input creates no assessment or success receipt and no newest-only collapse is claimed

#### Scenario: Unchanged frame requires no completion acknowledgment
- **WHEN** existing state remains applicable during normal internal continuation
- **THEN** neither semantic resubmission nor a completion acknowledgment is required; unresolved assessment still blocks dependent effects and transport observations grant no permission

#### Scenario: Source-owned within-turn reminder guidance
- **WHEN** the qualified Pi integration renders a within-turn reminder for an established state or the pending Establish procedure
- **THEN** its agent-facing wording comes from one declared and source-identity-bound Governance action-family instruction source, with only validated current fields substituted; the Pi adapter retains qualification and delivery timing, and rendering creates no new semantic confirmation, preparation, native action, receipt, persistent context or effect permission
