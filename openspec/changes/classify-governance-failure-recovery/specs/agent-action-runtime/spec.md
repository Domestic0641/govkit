## MODIFIED Requirements

### Requirement: Generated stable rules preserve complete effective instructions
Stable Frame Decision Rules and Working Mode Guidance SHALL be maintained together in .openspec-kit/templates/agents-block.md and generated into root AGENTS.md without a second authored policy copy. Mutable state, approvals, target evidence and workflow position SHALL remain outside the stable kernel. The selected Establish/Continue procedure and needed current facts SHALL be delivered once per eligible human input.

#### Scenario: Matching generated rules are actually loaded
- **WHEN** supported actual current context contains matching generated policy
- **THEN** complete initial and continuing instructions retain common/mode/receiving/permission safeguards without another dynamic packet on internal requests

#### Scenario: Kernel is absent or loading is unqualified
- **WHEN** essential matching loaded policy cannot be established
- **THEN** existing qualified self-contained initial/manual instructions may be used, but absent essential later context blocks affected work rather than normal repeated injection

#### Scenario: Loaded rules A differ from current source B
- **WHEN** the session loaded the OSGK managed block but its kernel sections differ from current template source B
- **THEN** the session continues, and each delivery carries a warning that the loaded rules diverge and that the template holds the latest instructions; permission and source-identity gates are unchanged

#### Scenario: New delivered input with matching kernel
- **WHEN** a new ordinary input, clarification answer or supported steering arrives
- **THEN** it receives one ordinary qualified preparation/projection and kernel presence supplies no approval or state

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** a necessary decision or essential context remains unresolved
- **THEN** dependent effects stop and existing qualified sources/recovery apply without replaying uncertain effects or importing historical question authority

### Requirement: Essential later context comes from loaded policy or qualified recovery
Actual qualified loaded policy, conversation/results and applicable workflow
instructions SHALL supply essential later context; missing/stale essential
context SHALL stop affected work or use existing qualified recovery. Loaded
Governance rules that differ from the current rules template are not stale
essential context: delivery continues with the divergence warning. Existing
self-contained initial/manual serving MAY supply missing instructions when
qualified, but SHALL NOT authorize repetitive automatic packets, source hot
reload or stale reliance.

#### Scenario: Kernel is absent or loading is unqualified
- **WHEN** essential matching loaded policy cannot be established
- **THEN** existing qualified self-contained initial/manual instructions may be used, but absent essential later context blocks affected work rather than normal repeated injection

#### Scenario: Loaded rules differ from the current template
- **WHEN** the session loaded the OSGK managed block, including a cut-off one, and its rules differ from the current template
- **THEN** work continues with the divergence warning pointing to the template; no module is reloaded and the warning grants no permission

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** a necessary decision or essential context remains unresolved
- **THEN** dependent effects stop and existing qualified sources/recovery apply without replaying uncertain effects or importing historical question authority

## ADDED Requirements

### Requirement: Binding failures name their cause and every failure names its class
Every automatic Governance failure the Pi extension delivers SHALL name its
diagnostic code, one recovery class (`retry-safe`, `re-establish`,
`new-session`, `owner-action` or `stop`) and a fix. An
`osgk-context-binding-changed` failure SHALL also name its cause from a finite
set. One finite table SHALL own the mapping, and an unmapped failure SHALL
default to `stop`.

#### Scenario: Governance rules absent from the session
- **WHEN** the loaded system prompt doesn't contain the OSGK managed block
- **THEN** the delivered failure names `osgk-context-binding-changed`, cause `system-prompt-missing`, class `new-session` and a fix that checks `AGENTS.md`, and reuse stays suppressed

#### Scenario: Failure recoverable in-session
- **WHEN** a binding failure is caused by rewritten history, a missing retained entry or a changed state result
- **THEN** it names that cause and class `re-establish`, and its fix says to re-establish once and to treat a recurrence as `stop`

#### Scenario: Tool-level failure
- **WHEN** overlapping native Bash calls, unreadable Bash settings or an input-rejection context mismatch stop a command
- **THEN** the error states class `retry-safe`, `owner-action` or `re-establish` respectively, with its fix

#### Scenario: Unmapped or bounded failure
- **WHEN** a failure has no mapping, history exceeds its bound, or delivery exceeds its size bound
- **THEN** the class is `stop`, under the existing privacy requirement

### Requirement: Recovery classes are guidance only
A recovery class SHALL grant no permission, SHALL trigger no automatic retry
or re-establishment, and SHALL leave reuse suppression and every other
existing safeguard unchanged.

#### Scenario: Agent receives a classed failure
- **WHEN** any classed failure is delivered
- **THEN** reuse suppression and `osgk.cgf-failed` recording behave as before and no command runs automatically

### Requirement: Follow-on failures name their origin
A receipt-uncertainty failure that follows an earlier recorded failure SHALL
name the first such failure's code and cause and take its class, until a recorded determination
or session reset clears the uncertainty.

#### Scenario: Follow-on failure
- **WHEN** a receipt-uncertainty failure follows an earlier recorded failure with no recorded determination between them, including after other follow-ons
- **THEN** the delivered text names the first failure's code and cause and gives its class; an exact repeat of the same code and cause names no separate origin

#### Scenario: Failure after recovery
- **WHEN** a failure follows a re-establishment that recorded a determination
- **THEN** it names no stale origin
