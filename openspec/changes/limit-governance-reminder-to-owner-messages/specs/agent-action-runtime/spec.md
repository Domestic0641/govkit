## ADDED Requirements

### Requirement: Later requests in a turn receive no injected Governance reminder
After the complete Governance projection for an owner message, later model
requests in the same owner turn SHALL receive no injected user-role Governance
reminder or candidate-source notice while qualification passes. Source,
session, worktree, ancestry, system-prompt and native result/receipt checks
SHALL continue at each later context boundary, and a failed check SHALL still
deliver its existing failure notice and recovery.

#### Scenario: Tool follow-ups carry no reminder
- **WHEN** one owner message causes several tool/model cycles and every qualification check passes
- **THEN** no follow-up request contains a "Governance context for this response" message and the outgoing messages equal the native conversation messages

#### Scenario: Hook execution grants nothing
- **WHEN** the context hook runs for a follow-up request
- **THEN** no extra semantic delivery or permission is inferred from it, and preparation, native receipts, complete procedure projection, semantic determination and provider-token processing remain distinct

#### Scenario: Failed check still reports
- **WHEN** a follow-up request fails a qualification check
- **THEN** the existing failure notice is delivered and reuse is disabled as before

#### Scenario: Authorized candidate edits
- **WHEN** the agent makes authorized edits to kit source within the turn
- **THEN** no mid-turn candidate notice is delivered, candidate rules are not adopted, and the next owner message prepares from current source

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
- **THEN** the context hook emits no additional preparation, action/receipt or complete work body, and injects no Governance reminder; needed source/native checks continue and a failed check still delivers its failure notice

#### Scenario: Several tool calls do not restart Governance
- **WHEN** one input causes several internal tool/model cycles
- **THEN** none causes another automatic preparation or complete procedure projection, no later request receives an injected Governance reminder, and hook counts are not counted as human turns or semantic injections

#### Scenario: Valid determination retires prior contextual guidance
- **WHEN** a new complete determination semantically validates, even with uncertain later recording
- **THEN** it supersedes obsolete contextual state and reminder immediately without claiming reusable history, provider acceptance or persistence; later requests in the turn continue under the newly qualified state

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
- **THEN** affected work stops or follows one existing qualified source/manual recovery without assuming model memory or automatically repeating the full packet

#### Scenario: Source changes after body retirement
- **WHEN** governing source A becomes inconsistent with adopted source B, source changes are unexpected or unattributed, or required source qualification is uncertain after initial projection
- **THEN** within the turn no mid-turn notice is delivered; at the next owner message stale reliance refuses or requires qualified reconstruction; source correlation remains independent of dynamic body residency

#### Scenario: Authorized candidate edits after body retirement
- **WHEN** native edit results, actual diffs and approved scope establish authorized self-edits to candidate source B while delivered-source A context remains qualified
- **THEN** the agent continues that work with its original frame and delivered instructions, without a mid-turn notice, forced return, routine re-establishment or another owner message
- **AND** candidate instructions are not silently adopted, native safeguards remain, and fresh semantic submission still requires applicable source qualification

#### Scenario: Ordered batching and canceled input
- **WHEN** several native human inputs are delivered in order or queued input is canceled before delivery
- **THEN** each eligible delivered occurrence and restriction retains its own one-preparation/one-projection evidence, while undelivered input creates no assessment or success receipt and no newest-only collapse is claimed

#### Scenario: Unchanged frame requires no completion acknowledgment
- **WHEN** existing state remains applicable during normal internal continuation
- **THEN** neither semantic resubmission nor a completion acknowledgment is required; unresolved assessment still blocks dependent effects and transport observations grant no permission

#### Scenario: Source-owned within-turn reminder guidance
- **WHEN** the qualified Pi integration renders the passive within-turn reminder source for an established state or the pending Establish procedure
- **THEN** its wording comes from one declared and source-identity-bound Governance action-family instruction source with only validated current fields substituted, the rendered text is not delivered on follow-up requests, and rendering creates no new semantic confirmation, preparation, native action, receipt, persistent context or effect permission

### Requirement: Compaction does not by itself disqualify the current state
When native history shows that a compaction summarized the current validated
state's tool result, the Pi integration SHALL qualify that state from its single
matching native action record, provided all other existing checks still pass.
Compaction summary text SHALL NOT qualify state, scope or permission.

#### Scenario: Compaction summarized the current state's result
- **WHEN** a later request in the same turn follows a compaction that summarized the validated state's tool result, and the native record and all other checks still qualify
- **THEN** the request continues under that state with no injected reminder, no failure notice and no new preparation, action, receipt or failure entry

#### Scenario: Native record does not qualify after compaction
- **WHEN** compaction summarized the result, but the matching native action record is missing, duplicated or uncertain, or records a different state
- **THEN** affected work stops as it does for any other missing current state

#### Scenario: Other qualification fails after compaction
- **WHEN** compaction summarized the result and the session, worktree, source identity, loaded kernel, delivery entry or branch result no longer qualifies
- **THEN** the existing failure and recovery behavior applies

#### Scenario: Result is missing without a covering compaction
- **WHEN** the current-state result is absent from the outgoing messages but no compaction summarized it
- **THEN** affected work stops exactly as before this change

#### Scenario: Owner message after compaction
- **WHEN** a new owner message arrives after a compaction that summarized a still-qualified current state
- **THEN** it receives one ordinary Continue preparation for that state, and later requests in the turn receive no injected reminder

### Requirement: Target refusals preserve the earlier qualified state
A confirmation refused with `archived-target-requires-owning-route`,
`frame-target-invalid`, `target-entry-incompatible`,
`establishment-entry-invalid` or `foreign-target-worktree`, whose native
correlation is verified, SHALL NOT record a failure marker or an invocation
entry, and SHALL NOT invalidate the earlier qualified working state. All other failures SHALL keep invalidating reuse. A later successful
determination SHALL be retained for the next owner message.

#### Scenario: Refused establish keeps prior state
- **WHEN** a valid working state exists and a later establish is refused with one of the named target-refusal codes
- **THEN** no `osgk.cgf-failed` or `osgk.action` entry is recorded for the refusal and the next owner message receives the earlier state

#### Scenario: Valid establish after a refusal survives
- **WHEN** an establish is refused and a later establish in the same session succeeds and is recorded
- **THEN** the next owner message receives the new state without a binding-changed or other failure

#### Scenario: Other failures and uncertain outcomes still invalidate
- **WHEN** a confirmation fails with any other code, or its attempt is interrupted, mismatched, unverified, unrecorded or too large to record
- **THEN** reuse is disabled as before

### Requirement: Essential later context comes from stable sources rather than repeated packets
Stable loaded policy, actual conversation/results and applicable workflow
instructions SHALL supply essential later context; absence/uncertainty SHALL
stop affected work or use one existing qualified recovery, not routine
full-packet repetition.

#### Scenario: Required continuing context is unavailable
- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or applicable workflow instructions
- **THEN** affected work stops or follows one existing qualified source/manual recovery without assuming model memory or automatically repeating the full packet

#### Scenario: Unchanged frame requires no completion acknowledgment
- **WHEN** existing state remains applicable during normal internal continuation
- **THEN** neither semantic resubmission nor a completion acknowledgment is required; unresolved assessment still blocks dependent effects and transport observations grant no permission

### Requirement: Authorized candidate edits preserve continuing Governance context
An already-qualified agent SHALL continue its own authorized source edits under
delivered instructions without a forced turn return or routine re-establishment.
Candidate rules SHALL NOT silently replace governing instructions or grant permission.
Unattributed or unexpected edits SHALL require qualification; within a turn the
agent applies this from the delivered rules, and the next owner message's
preparation reports the source change.

#### Scenario: The agent edits governed source during its work
- **WHEN** native edit results, actual diffs and approved scope establish that changes after qualified delivery are the agent's own authorized edits
- **THEN** work continues with the original qualified frame and source-bound instruction snapshot
- **AND** further tool/context requests and candidate edits require no owner continuation message, mandatory stop or confirmation retry
- **AND** edited policy bytes are not rendered as the original instructions
- **AND** source drift alone creates no failure entry or mechanical permission claim

#### Scenario: Changed bytes cannot be attributed to authorized work
- **WHEN** changes are unexpected, outside scope, unattributed or uncertain
- **THEN** the delivered rules require stopping dependent work and qualifying the change, and no mid-turn notice is delivered
- **AND** hashes, successful writes or tool-call timing alone do not certify authorship or authorization

#### Scenario: Fresh qualification adopts current source
- **WHEN** ordinary input, correlated steering/follow-up, explicit fresh confirmation or a new/reloaded session prepares current-source instructions
- **THEN** obsolete delivery/binding is retired and current source is qualified without relabelling old state
- **AND** stale ordinary preparation is replaced if source changes again before delivery
- **AND** initial delivery, semantic submission, session/worktree, ordered occurrences, receipts, loaded kernel and current-state-result safeguards remain

## REMOVED Requirements

### Requirement: Later requests in a turn receive at most one compact qualified reminder
**Reason**: The per-tool-call reminder is replaced by no reminder on follow-up requests.
**Migration**: See "Later requests in a turn receive no injected Governance reminder".

### Requirement: The within-turn reminder identifies the current frame without granting permission
**Reason**: The within-turn reminder is no longer delivered.
**Migration**: The frame comes from the owner-message projection; the passive source stays unused until the runtime rebuild.

### Requirement: Within-turn reminders are ephemeral and distinct from delivery evidence
**Reason**: No within-turn reminder is delivered.
**Migration**: Preparation, receipts and projection remain distinct under the existing projection requirements.
