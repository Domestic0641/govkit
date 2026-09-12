## Purpose

Provide one bounded, owner-readable runtime contract for assembling semantic agent work, retaining qualified session context, associating governed commits, and rendering truthful owner-facing state.

## ADDED Requirements

### Requirement: An owner-readable action definition drives context assembly

The kit SHALL define the supported frame-confirmation action in YAML with a
stable action identity, purpose, permitted effects, named fact and canonical
rule references, ordered context composition, input contract, result contract,
and failure boundary. Runtime code SHALL assemble the action from that
definition, SHALL reject unknown or unsafe references, and SHALL NOT treat the
YAML as executable shell or a general expression language.

#### Scenario: Supported action is assembled
- **WHEN** the agent requests the admitted frame-confirmation action
- **THEN** the runtime resolves every named supplier and canonical rule source and returns the complete ordered context with source identities and limitations

#### Scenario: Action definition contains an unknown reference
- **WHEN** the YAML names an unregistered fact, rule, unsafe path, or unsupported effect
- **THEN** assembly fails closed without running the action or falling through to another action

### Requirement: Live continuity preserves frame, result, and session-status boundaries

The supported adapter SHALL retain a versioned session record containing or
referencing the current governed frame, qualification provenance, observation
bindings, and session status. The frame SHALL keep target, active action,
authority, qualified relationships, and validity dependencies distinct from
observations and provenance. Outstanding decisions, blockers, recommended next
action, and control-return reason SHALL remain session status unless their
normative effect is also represented in authority or its canonical owner.

#### Scenario: Later input inherits an applicable frame
- **WHEN** the same supported repository, worktree, Codex thread, and Paseo agent submit a new current-input reference against the latest record revision and no relevant validity dependency changed
- **THEN** the adapter returns the prior frame as reusable input while requiring a new semantic applicability result for the current input

#### Scenario: Authority is narrowed
- **WHEN** the agent determines that current owner input pauses, narrows, redirects, or revokes prior authority
- **THEN** the next accepted revision preserves that effect in frame authority and does not represent it only as session status

#### Scenario: Relationship is unresolved
- **WHEN** the agent has not qualified whether a roadmap or change relationship exists
- **THEN** the result records that relationship as unknown rather than using the representation reserved for qualified absence

### Requirement: Session state is isolated and conflict-safe

The initial supported adapter SHALL store local session state outside tracked
project files, restrict access to the current user, bind the record to exact
repository, worktree, Codex-thread, Paseo-agent, and agent-supplied current-input
references, and accept updates only against the latest revision. A stored frame
or successful update SHALL NOT grant authority, prove current applicability, or
activate an action.

#### Scenario: Concurrent update uses a stale revision
- **WHEN** an update names a revision older than the current session record
- **THEN** the adapter rejects it without overwriting the newer record

#### Scenario: Another session attempts adoption
- **WHEN** an agent or thread identity differs from the record binding
- **THEN** the adapter refuses ordinary inheritance and returns the exact reconstruction or explicit-adoption requirement

#### Scenario: Conversational input needs no durable checkpoint
- **WHEN** frame continuity changes without a governed project checkpoint
- **THEN** the adapter may update untracked session state without dirtying tracked project files

### Requirement: Governed commits retain truthful frame association

The kit SHALL support one project-root governed-frame snapshot describing the
frame that governed the effects being committed and an explicit association
between the resulting commit and the exact snapshot blob. The snapshot SHALL
NOT embed the unknown SHA of its containing commit. Association SHALL preserve
the difference among an unverified inherited file, a verified governed
checkpoint, independent review, and owner acceptance.

#### Scenario: Governed checkpoint succeeds
- **WHEN** an authorized workflow snapshots its governing frame, creates its scoped commit, and verifies the resulting commit-to-blob association
- **THEN** later inspection can reconstruct the frame associated with those committed effects without relabeling it as the next action's frame

#### Scenario: Ordinary commit inherits a frame file
- **WHEN** a commit contains an unchanged snapshot but lacks the required verified checkpoint association
- **THEN** the kit reports only an unverified file association and does not claim a governed event

#### Scenario: Commit creation fails
- **WHEN** the governed checkpoint command does not create the expected commit
- **THEN** the kit preserves the prior session truth and does not report a successful frame publication or association

### Requirement: Footer output is a deterministic projection

The renderer SHALL accept a currently qualified frame, fresh relevant
workspace observations, and agent-supplied session disposition. It SHALL render
the canonical owner-facing footer without selecting semantic values, and the
supported integration SHALL require the agent to place the exact rendered
output in the assistant response. The renderer SHALL distinguish recommended,
preauthorized subject to retained gates, eligible, and active actions.

#### Scenario: Complete valid inputs are rendered
- **WHEN** the agent supplies a qualified frame and disposition and the runtime supplies fresh workspace observations
- **THEN** the renderer returns the canonical ordered footer with provenance sufficient to identify its inputs

#### Scenario: Authority and status contradict
- **WHEN** session status calls an action active or authorized while frame authority does not support that representation
- **THEN** rendering fails closed and identifies the contradiction for semantic correction
