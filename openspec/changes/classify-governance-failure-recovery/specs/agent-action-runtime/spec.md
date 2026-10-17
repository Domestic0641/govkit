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
- **WHEN** the session's loaded context contains a complete, unambiguous earlier version A of both kernel sections and current source has B
- **THEN** the session continues under loaded rules A, each delivery carries a notice that the rules on disk changed and a new session adopts them, and B is never adopted as governing rules in that session

#### Scenario: New delivered input with matching kernel
- **WHEN** a new ordinary input, clarification answer or supported steering arrives
- **THEN** it receives one ordinary qualified preparation/projection and kernel presence supplies no approval or state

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
- **WHEN** the kernel sections cannot be found exactly once in the loaded system prompt
- **THEN** the delivered failure names `osgk-context-binding-changed`, cause `system-prompt-missing`, class `new-session` and a fix that first checks `AGENTS.md` against the template, and reuse stays suppressed

#### Scenario: Failure recoverable in-session
- **WHEN** a binding failure is caused by rewritten history, a missing retained entry, a changed state result or a changed session or worktree
- **THEN** it names that cause and class `re-establish`, its fix says to re-establish once and to treat a recurrence as `stop`, and one re-establishment is proven to restore delivery

#### Scenario: Tool-level failure
- **WHEN** overlapping native Bash calls or unreadable Bash settings stop a command
- **THEN** the error states class `retry-safe` or `owner-action` respectively, with its fix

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
A failure that follows an earlier recorded failure SHALL name that earlier code
and cause, until a successful determination or session reset clears the
uncertainty.

#### Scenario: Follow-on failure
- **WHEN** a later failure follows an earlier recorded failure with no successful recovery between them
- **THEN** the delivered text names the earlier code and cause

#### Scenario: Failure after recovery
- **WHEN** a failure follows a successful re-establishment
- **THEN** it names no stale origin
