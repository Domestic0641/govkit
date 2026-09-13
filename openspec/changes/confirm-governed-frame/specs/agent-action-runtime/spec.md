## Purpose

Provide one bounded, owner-readable runtime contract for assembling semantic agent work, retaining qualified session context, associating governed commits, and rendering truthful owner-facing state.

## ADDED Requirements

### Requirement: Owner-readable YAML definitions drive context assembly

The kit SHALL define the supported frame-confirmation action, canonical-rule
catalog, and shared fact catalog in human-readable YAML. The action SHALL have a
stable action identity, purpose, permitted effects, named fact and canonical
rule references, ordered context composition, input contract, result contract,
and failure boundary. Runtime code SHALL assemble the action from that
definition, SHALL reject unknown or unsafe references, and SHALL NOT treat the
YAML as executable shell or a general expression language.

#### Scenario: Supported action is assembled
- **WHEN** the agent requests the admitted frame-confirmation action
- **THEN** the runtime resolves every named supplier and applicable canonical rule source and returns the complete ordered context with source identities and limitations

#### Scenario: Owner inspects definitions
- **WHEN** an owner reviews the action, rule, fact, or committed-frame definition
- **THEN** each owner-maintained source uses readable YAML and the committed snapshot is rendered as readable YAML rather than JSON syntax

#### Scenario: Action definition contains an unknown reference
- **WHEN** the YAML names an unregistered fact, rule, unsafe path, or unsupported effect
- **THEN** assembly fails closed without running the action or falling through to another action

### Requirement: Live continuity preserves frame, result, and session-status boundaries

The supported adapter SHALL retain a versioned session record containing or
referencing the current governed frame, qualification provenance, observation
bindings, a compatibility projection, and session status. The frame SHALL keep
target, current action, authority, qualified relationships, and validity
dependencies distinct from observations and provenance. Authority SHALL be the
sole owner of current permission and prospective or preauthorized sequences,
including inherited conditions, required returns, stops, exclusions, pauses,
revocations, and provenance. A compatibility projection MAY transport these
qualified values but SHALL NOT become another semantic owner. Outstanding
decisions, blockers, recommended next
action, and control-return reason SHALL remain session status unless their
normative effect is also represented in authority or its canonical owner.

#### Scenario: Later input inherits an applicable frame
- **WHEN** the supported agent begins a governed response in the same repository, worktree, Codex thread, and Paseo agent
- **THEN** the adapter returns the prior frame as an inheritance candidate and the action requires a current semantic applicability result before consequential work

#### Scenario: New input arrives during work
- **WHEN** the agent observes intervening owner input or consequential evidence that may change applicability
- **THEN** it reconfirms the affected frame meaning before relying on it and leaves unaffected determinations available for reuse

#### Scenario: Existing frame is inherited
- **WHEN** the agent judges the complete prior frame applicable to the current owner input and current evidence
- **THEN** it submits an explicit inheritance outcome and concise whole-frame rationale without resending or reconstructing unchanged frame content

#### Scenario: A semantic section changes
- **WHEN** requalification changes authority or another semantic frame section
- **THEN** the agent replaces that complete affected section and the runtime constructs and validates one complete resulting frame without permissive deep merge or omission-based inheritance

#### Scenario: Owner intent is materially uncertain
- **WHEN** unresolved ambiguity could change current permission, scope, sequence, condition, exclusion, or required return
- **THEN** the agent marks authority unresolved and asks the owner directly before consequential work

#### Scenario: Authority is narrowed
- **WHEN** the agent determines that current owner input pauses, narrows, redirects, or revokes prior authority
- **THEN** the next accepted revision preserves that effect in frame authority and does not represent it only as session status

#### Scenario: Relationship is unresolved
- **WHEN** the agent has not qualified whether a roadmap or change relationship exists
- **THEN** the result records that relationship as unknown rather than using the representation reserved for qualified absence

### Requirement: Session state is isolated and conflict-safe

The initial supported adapter SHALL store local session state in a private,
permission-compatible temporary runtime location outside tracked project files,
restrict access to the current user, bind the record to exact user, repository,
worktree, Codex-thread, and Paseo-agent identities, and accept updates only
against the latest revision. A stored frame
or successful update SHALL NOT grant authority, prove current applicability, or
activate an action.

#### Scenario: Concurrent update uses a stale revision
- **WHEN** an update names a revision older than the current session record
- **THEN** the adapter rejects it without overwriting the newer record

#### Scenario: Successful nonzero-revision submission is replayed exactly
- **WHEN** a submission already advanced a nonzero predecessor revision and the identical judgment is retried because its response may have been lost
- **THEN** the serialized update boundary returns the exact accepted record at its existing revision without another state change, while stale or conflicting new submissions remain rejected

#### Scenario: Another session attempts adoption
- **WHEN** an agent or thread identity differs from the record binding
- **THEN** the adapter refuses ordinary inheritance and returns the exact reconstruction or explicit-adoption requirement

#### Scenario: Conversational input needs no durable checkpoint
- **WHEN** frame continuity changes without a governed project checkpoint
- **THEN** the adapter may update untracked session state without dirtying tracked project files

#### Scenario: Temporary state is missing
- **WHEN** cleanup, restart, compaction, or another supported boundary removes the live record
- **THEN** the action reconstructs from current evidence and the applicable committed frame or stops truthfully without reviving prior authority

### Requirement: One judgment submission produces one accepted record

The supported interface SHALL accept one structured agent judgment through
standard input, with an optional single-file form. It SHALL NOT require the
agent to coordinate separate result, compatibility, and session-status files.
The submission SHALL contain only semantic judgment and disposition values that
cannot be derived safely. The runtime SHALL add binding, revision, fresh
observations, storage metadata, and mechanically derivable presentation values,
validate the complete resulting record, and return the exact accepted record and
rendered governed-frame text. Before responding, it SHALL preserve an exact
recoverable accepted record inside the existing private session boundary and
place its revision and recovery instruction before potentially long response
content. If storage succeeds but the response is incomplete, recovery SHALL
return that same record and deterministic rendering. If no success response is
visible, an identical replay SHALL return the same accepted revision without
advancing session state. The recovery path SHALL NOT create a second canonical
result store.

#### Scenario: Agent submits inheritance
- **WHEN** the agent supplies the current revision, context identity, inherited outcome, and applicability rationale
- **THEN** the runtime reuses the exact prior frame, constructs one complete record, and returns the accepted revision without requiring the frame to be copied

#### Scenario: Submission is invalid
- **WHEN** the submitted judgment is incomplete, stale, contradictory, or cannot produce a complete valid frame
- **THEN** the command returns a field-specific failure without replacing the prior record

#### Scenario: Accepted submission response is truncated
- **WHEN** a valid submission is stored but the agent cannot observe the complete success response
- **THEN** the agent uses the early accepted-revision recovery instruction to obtain and verify the same canonical record and deterministic rendering without applying the judgment again

### Requirement: Complete packet delivery is explicit and recoverable

The runtime SHALL begin every packet with a compact ordered instruction that
identifies the agent's task and how to use the included rules, facts, prior
frame, the newest owner message already present in the conversation, result
contract, and failure route. It SHALL include
applicable canonical Governance and shared-rule text directly, identify each
source, refer to mechanical facts by stable identity, list every expected packet
section, and end with a unique completion marker.

The runtime SHALL atomically preserve an exact copy of every assembled packet
in the private temporary session boundary and measure the encoded packet before
output against a conservative budget qualified for the actual supported launch.
It SHALL return a complete direct packet when within that budget, with the
packet identity and forced-file recovery reference early enough to survive
unexpected downstream truncation. It SHALL return an explicit bounded-read
fallback instead of the full packet when the packet exceeds the budget. Missing
sections, a missing marker, a truncation notice, or an unverified fallback read
SHALL be treated as incomplete delivery and SHALL prevent semantic submission.

The same canonical confirmation procedure SHALL support a compact inheritance
assessment followed by full requalification only when the prior frame is
absent, changed, contradicted, or uncertain. The compact path SHALL contain
enough instruction to detect changes in owner intent, target, authority, scope,
sequence, lifecycle applicability, and volatile evidence; matching mechanical
facts SHALL NOT select inheritance.

#### Scenario: Packet fits the qualified direct limit
- **WHEN** the complete encoded packet is within the supported conservative budget
- **THEN** one response contains the early packet identity and recovery reference, every declared section, and the completion marker, while the exact packet is also available at the private recovery path

#### Scenario: Existing frame remains applicable
- **WHEN** the compact packet is complete and the agent judges the prior frame applicable to the newest owner input and current evidence
- **THEN** it may submit explicit inheritance without loading the full requalification packet

#### Scenario: Compact assessment cannot support inheritance
- **WHEN** a relevant value changed, conflicts, is absent, or remains uncertain
- **THEN** the runtime supplies the full requalification packet under the same canonical procedure before the agent submits a changed or unresolved frame

#### Scenario: Packet exceeds the qualified direct limit
- **WHEN** the complete encoded packet exceeds the supported conservative budget
- **THEN** retrieval returns the private packet identity, path, ordered manifest, bounded-read instructions, and expected completion marker without emitting a silently partial packet

#### Scenario: Downstream output is unexpectedly truncated
- **WHEN** the agent cannot observe every declared section and completion marker
- **THEN** it reads and verifies the already identified exact packet copy or stops and does not claim complete context delivery

### Requirement: Optional audit mode preserves a temporary inspectable trace

The runtime SHALL offer an opt-in audit/debug mode that stores sanitized JSONL
events and one referenced copy of the exact assembled packet inside the same
private temporary boundary as session state. Events SHALL cover retrieval,
submission, accepted result or failure, and rendering. Audit data SHALL contain
no raw prompt or transcript, SHALL NOT enter ordinary confirmation context or
Git, and SHALL NOT establish authority or model receipt.

#### Scenario: Owner enables audit mode
- **WHEN** the supported action runs with temporary audit enabled
- **THEN** the owner can inspect the exact packet and ordered operation results needed to evaluate the agent journey without creating a service or permanent archive

### Requirement: Production readiness depends on Pi-through-Paseo compatibility

This change SHALL support development and experimental acceptance on the
Codex-through-Paseo adapter. It SHALL make no production-readiness claim until a
separate reviewed change demonstrates Pi-through-Paseo invocation, identity,
private state, complete packet delivery, semantic submission, visible rendering,
recovery, and owner acceptance using the same shared contracts.

#### Scenario: Codex experiment passes before Pi qualification
- **WHEN** Codex-through-Paseo evidence and owner acceptance pass but the Pi dependency has not passed
- **THEN** Item 1 may be retained as an accepted bounded experiment but the kit does not claim production-ready multi-agent support

### Requirement: Governed commits retain truthful frame association

Every governed checkpoint SHALL take the confirmed frame as required input,
write one project-root governed-frame snapshot describing the current
checkpoint and referencing existing governed records that attribute earlier
material contributions, include that exact file in the scoped
commit, and verify its blob from the resulting commit tree. The snapshot SHALL
NOT embed the unknown SHA of its containing commit. The process SHALL preserve
the difference among an unverified inherited file, a verified governed
checkpoint, independent review, and owner acceptance.

#### Scenario: Governed checkpoint succeeds
- **WHEN** an authorized workflow supplies its confirmed frame, creates its scoped commit, and verifies the resulting frame blob
- **THEN** later inspection can reconstruct the frame associated with those committed effects without relabeling it as the next action's frame

#### Scenario: Checkpoint includes contributions from different actions
- **WHEN** a checkpoint accumulates planning, review, or correction contributions governed by materially different actions
- **THEN** its current frame references existing records that attribute those contributions and does not claim the final action authorized all predecessor effects

#### Scenario: Ordinary commit inherits a frame file
- **WHEN** an ordinary commit contains an inherited snapshot outside the governed checkpoint procedure
- **THEN** the file identifies its committed content but does not authenticate a governed event, review, or acceptance

#### Scenario: Commit creation fails
- **WHEN** the governed checkpoint command does not create the expected commit
- **THEN** the kit preserves the prior session truth and does not report a successful frame publication or association

### Requirement: Governed-frame and footer output are deterministic projections

The renderer SHALL accept an explicit semantic confirmation result with source
and revision identity, its resulting qualified frame, fresh relevant workspace
observations, and agent-supplied session disposition. It SHALL render
subtle text beginning `Governed Frame` after each frame-confirmation run and the canonical
owner-facing footer at control return without selecting semantic values. The
supported integration SHALL require the agent to place both exact rendered
outputs in the assistant response. The renderer SHALL distinguish recommended,
preauthorized subject to retained gates, eligible, and active actions.

#### Scenario: Confirmation result is rendered
- **WHEN** frame confirmation produces an inherited, requalified, or unresolved result
- **THEN** the agent places the subtle governed-frame text at the start of the governed response showing that result, the current action, applicable authority, and authorized sequence without adding a Markdown heading

#### Scenario: Identical frames have different confirmation results
- **WHEN** two supplied semantic results produce identical frame values through inheritance and requalification respectively
- **THEN** each header renders its supplied result without the renderer inferring the outcome by comparing frames

#### Scenario: Control return is rendered
- **WHEN** the agent supplies a qualified frame and disposition and the runtime supplies fresh workspace observations
- **THEN** the renderer returns the canonical ordered footer with provenance sufficient to identify its inputs

#### Scenario: Authority and status contradict
- **WHEN** session status calls an action active or authorized while frame authority does not support that representation
- **THEN** rendering fails closed and identifies the contradiction for semantic correction
