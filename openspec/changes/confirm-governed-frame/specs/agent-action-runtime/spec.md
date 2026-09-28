## Purpose

Provide one bounded, owner-readable runtime contract for invoking confirmation at the start of every user turn, establishing target and continuing owner authority, reusing a still-applicable frame without mutation, amending only authority when appropriate, selectively requalifying changed meaning, associating governed checkpoints, and rendering truthful owner-facing results. The agent chooses one transient `Next`, with a lifecycle route only when needed. The current Issue #96 correction design controls older incompatible scenarios; `evidence.md` preserves its complete local realization.

## ADDED Requirements

### Requirement: The governed frame contains target and authority
The frame SHALL contain only its schema identity, exact target with optional
qualified roadmap relationship, and authority consisting of a grant and
provenance. It SHALL preserve material limits and conditional continuation
without current action, status, phase, route, sequence, or history fields.
Facts and schema validity SHALL NOT grant permission.
The grant SHALL concisely express authorized governed work and mutations plus
material specific limits, conditions, exclusions, required returns, stopping
boundaries, and pre-authorized continuation. A question, explanation, status
request, or instruction to make no edits only during the present answer SHALL
NOT by itself narrow a broader continuing grant. The current requested action
belongs in transient `Next`. An explicit or clearly implied standing
restriction, pause, revocation, replacement, or new permission SHALL change
authority. A temporary limit SHALL retain its stated duration.
Workflow gates remain independent.

#### Scenario: Owner narrows authority without a repository change
- **WHEN** the newest owner message withdraws a previously permitted effect
- **THEN** qualification preserves the restriction before reliance and does not
  inherit the broader grant merely because repository facts are unchanged

#### Scenario: A legacy lifecycle field is supplied
- **WHEN** a v3 frame includes currentAction, status, route, or authorizedSequence
- **THEN** validation rejects it rather than silently preserving it elsewhere

#### Scenario: One direction pre-authorizes a bounded journey
- **WHEN** an authentic owner direction permits artifact creation and isolated Plan Review with a specified reviewer and requires a stop after review
- **THEN** the grant preserves that continuation and stop without claiming that artifact, reviewer, or review gates have already passed

#### Scenario: A stopping boundary is reached
- **WHEN** the grant's permitted journey ends before Execute
- **THEN** the agent stops without inferring a new grant from requalification

#### Scenario: Question reuses continuing planning authority
- **WHEN** a planning grant applies and the owner asks what artifacts are missing while prohibiting edits during that answer
- **THEN** the agent answers under the unchanged grant, chooses a read-only `Next`, and performs no authority amendment

#### Scenario: Standing restriction changes continuing authority
- **WHEN** the owner says no edits are allowed from now on until a new grant
- **THEN** the agent treats the restriction as an authority change before later development reliance

### Requirement: Confirmation leaves one transient next action to the agent
The agent SHALL choose and display one `Next` from the newest authentic
request, applicable frame, and reliable workflow evidence. `Next` SHALL name
an existing entry route only when a lifecycle workflow is required; discussion
about a BUILD/CHANGE target MAY deliberately have no route.
Ordinary inheritance SHALL require no route submission or stored route. The
route SHALL NOT become persistent lifecycle state, admit a wrapper, or
authorize its effects. Governance's entry-route table SHALL remain the only
route list. A skill route starts at the beginning of that skill.

#### Scenario: Discussion needs no lifecycle route
- **WHEN** the owner asks a question about a BUILD/CHANGE target without requesting a lifecycle action
- **THEN** the established frame is preserved, `Next` describes the discussion, and transient interchange omits a route without admitting mutation

#### Scenario: The same frame supports a later route
- **WHEN** target and authority remain applicable but workflow evidence supports
  entering Plan Review after Initiate
- **THEN** the agent may inherit the exact frame, choose Plan Review, and enter
  its gate without a successor-frame update or route transaction

#### Scenario: A normal authorized handoff occurs within a turn
- **WHEN** the admitted workflow supplies its completed result and canonical
  continuation authority remains applicable
- **THEN** the receiver applies its own gate without rewriting the frame or
  demanding redundant owner approval solely for the handoff

#### Scenario: A support skill is considered as a route
- **WHEN** the agent considers a skill that is not in Governance's entry-route table
- **THEN** it does not enter that skill as a lifecycle route

### Requirement: Ordinary retrieval returns a candidate before target-specific facts
The runtime SHALL locate the session candidate before selecting target-specific facts.
Normal retrieve and actual mutation SHALL NOT require repeated target input.
Bootstrap hints SHALL remain non-authorizing and conflicts SHALL require
requalification rather than silently changing target.
In a session without a usable accepted record, a `change/<id>` branch for an
existing change SHALL bind the issued request to that candidate; the candidate
SHALL NOT decide the frame target, and a judgment naming another target SHALL
be refused with the exact command for a fresh request bound to that target.
The agent SHALL interpret the intended target from the newest request before
requesting target-specific observations. Observations for candidate target A
SHALL NOT be treated as observations for newly intended target B.

#### Scenario: Normal continuation omits a change argument
- **WHEN** a usable session contains an exact OpenSpec target
- **THEN** retrieval selects only its cheap core facts and validates the bound frame
  without requiring the agent to retranscribe the target

#### Scenario: A supplied hint conflicts with the established target
- **WHEN** a bootstrap or retarget hint identifies different work
- **THEN** the runtime exposes the conflict and prevents silent inheritance

#### Scenario: A new session starts on a change branch
- **WHEN** no session record exists and the branch is `change/<id>` for an
  existing change
- **THEN** the first Stage 2 request carries that change's facts as a
  candidate and a valid submission for that change succeeds without a second
  retrieval

#### Scenario: The agent chooses a target other than the candidate
- **WHEN** a request is bound to a branch candidate and the submitted target is
  another existing change or a target that is not an OpenSpec change
- **THEN** submission is refused without changing state and prints the exact
  `retrieve --change` command for that target, whose fresh request accepts it

### Requirement: Universal entry and three confirmation paths have explicit effects
At the start of every new user turn, including a question, the agent SHALL
invoke the no-argument confirmation entry, await its result, and interpret it
before dispatching dependent task operations. Confirmation SHALL NOT be
batched in parallel with those operations. The agent SHALL follow the returned procedure.
The no-argument and explicit entry forms SHALL share one supported path. Healthy
entry SHALL return the candidate frame, concise optional qualification
basis, cheap core comparison, and short procedure without creating any OSGK
state or issuing an inheritance reference. The agent MAY inherit without a
second command after judging current input and context. `amend-authority`
SHALL accept only one complete replacement grant and provenance for the same
qualified target, using the exact generated `--if-revision N` command returned
at healthy entry. The agent SHALL NOT supply record or contract revision fields
in amendment JSON. The action definition SHALL own one finite
`contractRevision`; healthy retrieval SHALL return it and refuse ordinary
reuse when the stored revision is incompatible with the installed supported
revision. Direct amendment SHALL recheck binding, core, guarded record
revision, installed-versus-stored contract compatibility, schema validity,
and exact retry/change conflict before atomic replacement, without creating a Stage 2 packet.
`requalify` SHALL provide an explicit agent-requested path, including when
core checks pass but material meaning is uncertain; actual full submission
SHALL accept only semantic qualified, operate, or unresolved JSON. A qualified
judgment SHALL provide target and authority with an optional real route; it
SHALL NOT contain request identity, digest, frame-schema boilerplate, or
revision bookkeeping. The CLI SHALL construct the v3 frame and reject unknown
fields. Unsupported or unsafe state SHALL
report a bounded recovery or stop. Missing or wrong-session state SHALL NOT
create a third visibly unconfirmed success mode. A pure accepted operation
SHALL use its own capability contract without creating a development frame.
When the newest request is inspection, explanation, or discussion about a
BUILD/CHANGE target and no broader applicable grant exists, qualification
SHALL establish that target with baseline read-only inspection/discussion
authority before presenting the established frame. If required target or
authority meaning cannot be established, the action SHALL return unresolved
or the concrete failure and stop dependent work. A committed frame remains
historical evidence rather than current permission. Fresh successful amendment
and full submission SHALL return the accepted frame directly without
unconditional retrieval. Fresh Markdown and JSON SHALL derive from one
canonical semantic result; historical retry or recovery SHALL remain
distinguishable from a fresh current decision. The public result-schema ID,
required literal, runtime constant, generated catalog, and tests SHALL agree.
The short returned procedure SHALL show the exact current revision-guarded
`amend-authority --if-revision N --amendment -` command and authority-only JSON
on standard input. It SHALL NOT direct revision lookup through snapshot projection.

#### Scenario: The frame is inherited
- **WHEN** the agent confirms applicability against the current human request
- **THEN** the runtime returns the applicable frame and core result once;
  inheritance needs no submission, revision, packet, or OSGK write

#### Scenario: The baseline is unusable
- **WHEN** binding, compatibility, or usable state prevents inheritance
- **THEN** the command states the reason and selective requalification or
  bounded recovery path without silently collecting all downstream facts

#### Scenario: New BUILD/CHANGE discussion starts without a usable frame
- **WHEN** the newest request asks for inspection, explanation, or discussion about a BUILD/CHANGE target and no applicable broader grant exists
- **THEN** qualification establishes the target with baseline read-only inspection/discussion authority, selects no lifecycle route unless separately needed, and only then presents the established frame

#### Scenario: Question preserves broader authority
- **WHEN** an applicable broader grant already exists and the newest message only asks a question
- **THEN** the grant remains unchanged while `Next` is the requested discussion

#### Scenario: Missing state precedes a pure operation
- **WHEN** the newest request is a pure accepted operation and no development frame can be retrieved
- **THEN** the turn returns OPERATE under the capability's own permission contract without fabricating a BUILD/CHANGE frame

#### Scenario: Required BUILD/CHANGE meaning cannot be established
- **WHEN** target or authority needed for BUILD/CHANGE cannot be established
- **THEN** the action returns unresolved or the concrete failure and does not print an established BUILD/CHANGE frame

#### Scenario: A complete small judgment is supplied
- **WHEN** the valid Stage 2 result contains only the required current contract
- **THEN** submission succeeds without compatibility, sessionStatus, or old sections

#### Scenario: Authority alone changes
- **WHEN** an authentic owner direction changes only the grant on a valid same-target core baseline
- **THEN** guarded authority amendment replaces the complete grant and provenance, returns the accepted concise frame, and does not reconstruct the target, run OpenSpec diagnostics, or demand another retrieval solely for fresh success

#### Scenario: Amendment command carries the record guard
- **WHEN** a same-target authority change is needed during a stop-before-edit turn
- **THEN** healthy entry prints the complete `amend-authority --if-revision N --amendment -` command, and stdin contains grant and provenance only, without invoking snapshot or a second revision lookup

#### Scenario: Restriction cannot be persisted
- **WHEN** the newest owner direction narrows permission but amendment fails
- **THEN** no success is returned, dependent governed work stops, and the
  current agent does not rely on the old broad grant; later use starts from
  newest authentic owner input and ordinary retrieval/reconstruction without
  claiming durable revocation was stored

#### Scenario: Authority amendment encounters an obsolete contract
- **WHEN** the stored confirmation contract is incompatible with the installed supported revision
- **THEN** the runtime preserves the accepted record, refuses amendment, and requires fresh requalification without requiring the agent to supply a contract revision

#### Scenario: Guarded amendment loses a race
- **WHEN** another accepted update changes the record after entry printed `--if-revision N`
- **THEN** the stale guarded amendment fails without overwriting the newer grant

#### Scenario: Ordinary progress occurs
- **WHEN** HEAD or task progress changes during authorized work while core context and known meaning remain applicable
- **THEN** that change alone does not invalidate the frame

### Requirement: The human request precedes governance machinery
The managed entry SHALL require immediate command invocation after each newest
authentic human message and before any other task action. Returned action
instructions SHALL identify that message as their primary semantic input and
supply context only for the necessary judgment.
Default output SHALL be readable Markdown with exact response examples and
commands. Canonical rules SHALL occur once; non-decision-bearing mechanics
SHALL remain in private or explicit diagnostic material.

#### Scenario: The model follows an instruction from entry to continuation
- **WHEN** it reads the generated stage instruction without prior implementation
  knowledge
- **THEN** it can determine its decision, required payload, command, next
  action and route when applicable, and stop without reconstructing a schema dump

### Requirement: Reuse a finite declarative action foundation
The runtime SHALL retain registered actions, action-owned input/output,
declared facts and linked canonical rule sections, inert templates, finite
anchors, private transport, and reusable governed-record mechanics. Procedure
and display selection, observation selection, presentation, and serialization
SHALL each have one owner. Unknown references,
unsafe paths, or executable configuration SHALL fail before effects.

#### Scenario: A disposable second action exercises the shared boundary
- **WHEN** a test-only registered action uses an existing fact and one new fact
- **THEN** shared loading, validation, transport, and rendering work without
  changing confirm-frame internals or shipping another lifecycle action

### Requirement: Accepted session updates are isolated and exact
The private record SHALL contain one frame, genuine binding, small core
baseline, optional explanatory qualification basis, record revision, the
action-owned finite `contractRevision`, and only the latest actual mutation
retry identity. The bound session MAY also hold one private pending
qualification pointer; it SHALL NOT hold two live pending requests or treat a
pending request as accepted authority. The action revision SHALL change only when an installed
contract change makes an existing private record unsafe to reuse; an
incompatible record SHALL be refused and reconstructed without inventing
authority. The record SHALL NOT store an inherited result, last route, broad
normal-turn observation baseline, or per-turn qualification-source digest.
Identical accepted mutation input SHALL be historical and idempotent only when
its identity is proved. Retry identity SHALL include operation, predecessor
record revision, contract revision, semantic payload digest, and sufficient
consumed-pending identity for a lost-response submit retry. With no live
pending qualification, repeated semantic submission MAY return the immediately
preceding accepted result only as historical exact retry; changed or unrelated
input SHALL fail. Changed operation, payload, target, binding, or stale context
SHALL NOT be labelled exact retry or overwrite newer state. No transcript or
result-history service SHALL be added.

#### Scenario: An accepted submission is retried with another decision
- **WHEN** no live pending qualification exists and the new semantic payload differs from the immediately preceding accepted submit mutation
- **THEN** submission reports a conflict and preserves the existing revision

#### Scenario: Submit response is lost after persistence
- **WHEN** the caller repeats the same semantic payload after a successful submission whose response was lost
- **THEN** the runtime returns only a provably historical accepted result, without treating the retry as current qualification

#### Scenario: Two writers race from the same revision
- **WHEN** both attempt incompatible updates
- **THEN** only one can advance the record and the other cannot erase its result

### Requirement: Confirmation and checkpoints have different owners
Only actual frame qualification, authority amendment, or the explicitly
requested private pending-qualification transaction SHALL update private
session state; healthy retrieval and inheritance SHALL create no OSGK state. The authorized workflow
checkpoint SHALL project the exact versioned frame, stage its owned paths,
create its permitted coherent commit, and verify the resulting blob. No frame
update SHALL independently create a Git commit or a lifecycle history.
The runtime's snapshot operation SHALL write the projection from the accepted
session frame without staging or committing.
Public snapshot help SHALL identify `.osgk/governed-frame.yaml` as a repository
write for an authorized workflow checkpoint and SHALL distinguish it from
read-only revision lookup.

#### Scenario: Qualification succeeds without checkpointing
- **WHEN** a frame is accepted, amended, or inherited
- **THEN** tracked files, the Git index, and HEAD remain unchanged

#### Scenario: A governed checkpoint succeeds or fails
- **WHEN** the wrapper performs the authorized checkpoint operation
- **THEN** exact committed bytes are verified on success, or actual failure and
  residual state are reported without inventing a successful association

#### Scenario: The snapshot is written without hand-built input
- **WHEN** a workflow checkpoint needs the frame file
- **THEN** the snapshot operation writes it from the accepted session frame,
  refuses when none exists, and leaves the index and HEAD unchanged

#### Scenario: Snapshot help is read before a no-edit response
- **WHEN** an agent asks for `snapshot --help` while deciding how to obtain amendment revisions
- **THEN** help states the repository write effect and checkpoint purpose so the agent can select read-only structured entry instead

### Requirement: Instructions contain only referenced facts and rules
A full qualification instruction SHALL include a rule section only when one of its
procedure steps links to that heading, and SHALL show a standing fact only
when one of its steps names the fact ID. Conditional rules SHALL be named by
path and anchor for reading only when their condition applies. The action
definition SHALL declare the facts it observes and SHALL mark facts used only
by the CLI as mechanical; a mechanical fact SHALL NOT be shown as a standing
fact. Full qualification MAY list selected changed facts; healthy retrieval SHALL NOT diff all declared facts against the accepted revision. When a named fact cannot be observed for the current
request, the instruction SHALL still be issued and SHALL say that the fact is
not observable now and why. Automated tests over the shipped instruction
sources SHALL fail on an unresolved link or conditional path, a missing or
duplicate heading in a referenced file, an unknown or mechanical fact
reference, and a non-mechanical declared fact that no stage names. If a
linked rule section cannot be found at run time, the runtime SHALL refuse to
issue the instruction rather than issue it incomplete.

#### Scenario: A named fact is not observable now
- **WHEN** a stage names `plan.progress` and no change target or candidate is bound
- **THEN** the instruction is issued and says the fact is not observable now because no change is selected

#### Scenario: A shipped instruction source has an authoring mistake
- **WHEN** a shipped procedure links a missing heading or names an unknown fact, or the action declares a shown fact that no stage names
- **THEN** the instruction-source test fails before the kit is released

### Requirement: Every failure states its fix
Every failure the CLI prints SHALL include a `fix` line naming the exact next
command or decision. The owning action SHALL define fixes for its
agent-facing failure codes. Any other coded failure SHALL keep its code and
receive a general fix that says to report it and not to retry blindly or
loosen file protections; an uncoded exception SHALL be reported as
`internal-error` with that general fix. Every operation SHALL accept `--help`,
standard input SHALL be available as `-`, and printed commands SHALL name the
repository-root launcher.

#### Scenario: A judgment does not match the printed shape
- **WHEN** the submitted JSON has an unknown field or lacks a required one
- **THEN** the failure keeps `judgment-schema-invalid` and its fix says to resubmit exactly the fields shown in the instruction's example

#### Scenario: The agent passes standard input as a dash
- **WHEN** the agent runs submit with `--judgment -` and JSON on standard input
- **THEN** the submission is read from standard input

### Requirement: Confirmation failure stops dependent work without a bypass
The agent-facing contract SHALL have no alternate known-reliable-source or
trusted-source operating mode. If invocation or qualification fails, the agent
SHALL report the concrete failure, preserve newly understood restrictions, and
stop work that depends on an established frame. Candidate code, a readable
working-tree file, an earlier snapshot, or historical success SHALL NOT certify
the current result as established.

#### Scenario: Candidate confirmation fails
- **WHEN** the required entry command or qualification cannot establish a frame
- **THEN** the agent reports the failure and stops dependent work without
  invoking a renamed bypass or presenting a provisional frame as established

### Requirement: Ordinary operations remain separate from development
Either stage MAY return operate without modifying the development frame or
snapshot. Operational permissions and safety still apply. Mixed revocation or
contract-changing intent SHALL NOT disappear through an operational exit.
Mandatory Question/Feedback/Direction labels SHALL NOT be introduced.

#### Scenario: An operation also narrows development permission
- **WHEN** the newest request combines accepted operation and revocation
- **THEN** the restriction is preserved before later development reliance while
  the operation follows its own contract

### Requirement: Preserve YAML meaning

The runtime and its delivery workflow SHALL satisfy the following contract (ER-02):
Round-trip empty arrays, empty objects, null, quoted colons, escapes, Unicode and nested values without changing types or meaning. Reject unsupported syntax and validate serialized-and-reparsed snapshots.

#### Scenario: ER-02 correction is verified
- **WHEN** a valid snapshot contains empty arrays and a quoted colon-bearing provenance string
- **THEN** serialization and parsing preserve the exact types and values

### Requirement: Enforce all filesystem boundaries

The runtime and its delivery workflow SHALL satisfy the following contract (ER-09):
Apply storage-appropriate filesystem boundaries before effects. Private session
and packet state SHALL use a qualified current-user runtime boundary,
private permissions, expected object types, link and resolved-path checks, and
atomic replacement where applicable. Read-only verification SHALL create no
state, and an operation SHALL clean only temporary or lock entries it created.

The tracked project snapshot SHALL remain inside the qualified canonical
project. `.osgk` SHALL be an actual contained directory, and an existing final
snapshot target SHALL be an ordinary non-link file. Snapshot writing SHALL use
exclusive temporary creation and atomic replacement, preserve foreign temporary
entries and prior target state before replacement, and report persistence
truthfully. Normal collaborative project permissions such as `0775`
directories or `0664` files SHALL NOT be rejected solely because Unix group
write bits are present. The snapshot contract assumes the already-authorized
project workspace and does not claim protection from a hostile actor who can
otherwise modify that project.

#### Scenario: ER-09 correction is verified
- **WHEN** an existing packet or snapshot path contains a symlink escaping its allowed boundary
- **THEN** the operation refuses before writing or changing permissions

#### Scenario: The supported project snapshot uses collaborative permissions
- **WHEN** the qualified Paseo project contains a real `.osgk` directory and ordinary snapshot file with its normal collaborative permissions
- **THEN** snapshot writing succeeds without weakening the private runtime-storage policy

### Requirement: Packet transport is file-only and mechanically verified

For actual full requalification, the runtime SHALL atomically store the complete Stage 2 instruction packet in
the private bound session directory and SHALL issue one opaque request reference
internally only after binding its safe path, encoded byte count, SHA-256 digest,
ordered section manifest, unique completion marker, and complete mechanical
context. It SHALL register that packet as the sole live pending qualification.
Before accepting a semantic judgment through `submit --judgment -`, it SHALL
resolve that sole pending request and verify those properties, target binding,
prior revision, and decision-bearing context freshness internally. It SHALL
NOT require the agent to carry request identity, descriptor, digest, or frame
schema in JSON, decide whether command output was complete, or satisfy a
direct-output size threshold. A second ordinary requalification SHALL NOT
silently overwrite pending meaning. Explicit replacement SHALL invalidate the
predecessor before issuing a successor.

#### Scenario: Stage 2 packet is read intact
- **WHEN** requalification creates a complete packet and the agent submits semantic judgment JSON without a request reference
- **THEN** the runtime resolves the sole pending qualification and verifies path, bytes, digest, manifest, marker, binding, revision, and freshness before semantic validation

#### Scenario: Stage 2 packet file or descriptor differs
- **WHEN** any descriptor property or packet byte differs from the preserved copy
- **THEN** the runtime refuses submission without changing the accepted record and returns the exact recovery action

#### Scenario: Requalification collides with a pending request
- **WHEN** ordinary requalification is invoked while one live pending qualification exists
- **THEN** the runtime returns the same applicable instruction or a typed pending conflict with exact choices, without silently replacing the request

#### Scenario: New owner input supersedes pending meaning
- **WHEN** the newest authentic request makes a pending qualification obsolete
- **THEN** an explicit replacement invalidates the predecessor before creating the successor

#### Scenario: New turn starts with pending state
- **WHEN** a prior assistant turn ended with a live pending qualification
- **THEN** read-only entry reports it without presenting an established frame from pending state alone and directs the agent to complete or explicitly replace it

#### Scenario: Malformed judgment leaves pending state recoverable
- **WHEN** judgment JSON is missing or malformed while the packet and context are current
- **THEN** the runtime refuses that input and retains the pending qualification for corrected submission

#### Scenario: Pending context becomes stale
- **WHEN** a bound decision-bearing dependency changes before semantic submission
- **THEN** the runtime refuses persistence and requires fresh qualification instead of treating the pending packet as accepted permission

### Requirement: Agent output separates readable content from structured interchange

The CLI SHALL generate model-facing Markdown and schema-validated structured
output from one typed semantic result. Default agent output SHALL lead with the
decision, use native Markdown for instructions, and SHALL NOT encode long
instructional prose as JSON string values. An explicit `--json` representation
SHALL expose bounded machine state without the full normal prose procedure.
Judgment input SHALL remain strict semantic JSON; transport identity and
revisions belong to the CLI.

The no-change retrieval representation SHALL omit full Governance, complete schemas, raw observation envelopes, and repeated mechanical record envelopes while showing the complete semantic `record.frame` and optional concise basis. It SHALL NOT create an issued inheritance reference. Measured
size is evidence, not a truncation limit. Retry and recovery SHALL
identify byte-identical accepted material by revision and digest rather than
repeat it in the agent-readable view. Structured and Markdown views SHALL agree
on every value that can change the decision. Fresh accepted results SHALL share
one semantic result and SHALL NOT contain an unconditional retrieve-again
instruction. Historical results SHALL be visibly historical and MAY require
new entry before current reliance.
One pure formatter SHALL render concise target and authority text for candidate
material, fresh amendment, successful submission, and ordinary opening and
control return. Candidate text SHALL remain labelled candidate. Rendering
SHALL NOT qualify, persist, admit, or collect broad observations. Ordinary
presentation SHALL omit revision, core-pass, provenance-array, and workspace
diagnostic noise while preserving consequential authority limits. For
BUILD/CHANGE, the assistant SHALL place established Target, concise continuing
Authority, and actual `Next` before substantive content; CLI tool output alone
does not satisfy this duty. Route-free discussion SHALL show its action rather
than `Next: None`. Pure OPERATE SHALL show its operation without inventing a
development frame. Control return SHALL use the same Target/Authority meaning
alongside its reason and next recommendation while retaining lifecycle metadata.

#### Scenario: Default output is readable and compact
- **WHEN** the agent requests an ordinary retrieval
- **THEN** it receives native Markdown containing the complete decision-relevant result without JSON-escaped instructional prose

#### Scenario: Automation requests structured output
- **WHEN** the caller selects the supported structured-output option
- **THEN** the CLI returns schema-valid bounded machine state without the full prose procedure and with the same decision-bearing values as the Markdown view

#### Scenario: Fresh success has representation parity
- **WHEN** amendment or full submission freshly accepts a frame
- **THEN** Markdown and JSON return the same accepted frame and continuation meaning without unconditional retrieval

#### Scenario: Assistant answers after route-free discussion confirmation
- **WHEN** a BUILD/CHANGE question inherits an applicable frame without a lifecycle route
- **THEN** the assistant visibly presents established Target, continuing Authority, and the actual discussion `Next` before answering

#### Scenario: Confirmation-result schema is version coherent
- **WHEN** the public result schema and runtime validator are checked together
- **THEN** the schema ID, required `schema` literal, runtime constant, generated catalog, and tests agree on one current version

#### Scenario: Retry reuses an unchanged accepted record
- **WHEN** retry or recovery refers to a byte-identical accepted record
- **THEN** agent-readable output names its revision and digest once instead of serializing the record again

### Requirement: Owner-readable YAML definitions drive context assembly

The kit SHALL define the supported frame-confirmation action and the shared
fact catalog in human-readable YAML. The action SHALL have a stable action
identity, purpose, operation-selected effects and fact declarations, a short retrieval procedure and complete requalification source, input contract, result contract, and failure boundary.
Rule sections SHALL be selected only by heading links in those sources; the
kit SHALL NOT keep a separate rule catalog. Runtime code SHALL assemble the
action from the definition and its sources, SHALL reject unknown or unsafe
definition entries, and SHALL NOT treat YAML or Markdown as executable shell
or a general expression language.

Each source SHALL own that stage's procedure, visible order, and shown facts
and rules. YAML SHALL select sources and observed facts without copying
procedural prose or maintaining a competing layout.

#### Scenario: Supported action is assembled
- **WHEN** the agent requests healthy retrieval of the admitted frame-confirmation action
- **THEN** the runtime resolves only the lightweight contract, core comparison, and short referenced procedure without full rule/schema/source-identity assembly, OpenSpec, or unreferenced facts

#### Scenario: Full action context is assembled conditionally
- **WHEN** the agent or runtime requires Stage 2 requalification
- **THEN** the runtime resolves only selected additional suppliers and each rule section the qualification source links, and returns the complete readable instruction with source identities and limitations

#### Scenario: Owner inspects definitions
- **WHEN** an owner reviews the action, fact, or committed-frame definition
- **THEN** each owner-maintained definition uses readable YAML, rules are read in their canonical Markdown documents, and the committed snapshot is rendered as readable YAML rather than JSON syntax

#### Scenario: Action definition contains an unknown entry
- **WHEN** the YAML names an unregistered fact, unsafe path, or unsupported effect
- **THEN** assembly fails closed without running the action or falling through to another action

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

#### Scenario: Ordinary inheritance needs no mutation
- **WHEN** frame and authority remain applicable without a governed project checkpoint
- **THEN** the adapter reads existing state without creating or updating any OSGK file

#### Scenario: Temporary state is missing
- **WHEN** cleanup, restart, compaction, or another supported boundary removes the live record
- **THEN** the action reconstructs from current evidence and the applicable committed frame or stops truthfully without reviving prior authority

### Requirement: The supported session preserves an inspectable diagnostic trace

The supported path SHALL use persisted Codex-through-Paseo session items and
actual exchanged files, when an operation creates them, to cover the reconstructable
invocation journey. Healthy retrieval SHALL NOT create a packet merely for observability. Evidence SHALL state gaps and truncation explicitly and
SHALL NOT add an OSGK event trace, raw prompt, transcript, authority store, or
model-receipt claim.

#### Scenario: Owner inspects one supported session
- **WHEN** the owner inspects stored harness items and the exact exchanged action files
- **THEN** the owner can reconstruct each available CLI invocation, consumed input, returned output or error, and exit outcome, with gaps and truncation stated explicitly and no duplicate trace created

### Requirement: Production readiness depends on separately reviewed cross-client and platform qualification

This change SHALL support development and experimental acceptance only through
the currently qualified Codex-through-Paseo path. It SHALL make no broader
production-readiness or multi-client/platform support claim until a separately
governed and reviewed change demonstrates the owner-required compatibility
matrix: Codex and Pi on Windows and Linux, each with and without Paseo. That
later qualification SHALL establish applicable host/session identity,
platform-specific launch and path behavior, isolation, recovery, and genuine
client evidence before claiming support for a covered combination.

#### Scenario: Item 1 passes before the compatibility matrix
- **WHEN** Item 1's Codex-through-Paseo implementation, review, and applicable owner acceptance pass but the separately governed matrix has not passed
- **THEN** Item 1 may remain an accepted bounded result, while no broader production-ready Codex/Pi, Windows/Linux, or with/without-Paseo support is claimed

### Requirement: Keep governed records distinct from session observability

An action result that belongs with a Git checkpoint SHALL use its canonical
governed record owner. Shared record mechanics SHALL validate the declared
record, include its path in the scoped checkpoint, and verify its resulting Git
blob without granting authority or creating a parallel receipt ledger.

For session observability, the supported path SHALL first use persisted
Codex-through-Paseo invocation records and exact packet or judgment files
already exchanged. Evidence SHALL identify whether each invocation's command,
consumed input, returned output or error, and exit outcome can be reconstructed.
OSGK SHALL NOT add a supplemental event or audit store for missing values.

#### Scenario: Harness records satisfy an invocation

- **WHEN** stored session items and retained action files preserve a CLI invocation's command, consumed input, returned output or error, and exit outcome
- **THEN** the evidence uses those records directly and states any gap without creating a duplicate event

#### Scenario: A governed action result belongs to a checkpoint

- **WHEN** an action declares a canonical governed record for its checkpoint-producing result
- **THEN** checkpointing validates and verifies that record in the resulting commit without treating it as authority by itself

### Requirement: Use a minimum private runtime boundary

Private session and packet state SHALL reside below one
qualified current-user OSGK runtime boundary. Within it the runtime SHALL
preserve containment, private access, expected non-link object types, session
separation, revision and lock behavior, atomic replacement where applicable,
read-only non-creation, and operation-owned cleanup. It SHALL NOT require
repeated policy checks on unrelated ancestors above the qualified boundary or
change safe existing permissions solely to normalize exact owner bits.

#### Scenario: Safe private storage uses the qualified boundary

- **WHEN** the supported runtime location contains a current-user private OSGK subtree with usable owner-only state
- **THEN** session and packet operations succeed without chmod normalization or repeated policy enforcement above that boundary

### Requirement: Supplemental OSGK audit is absent

The runtime SHALL NOT provide `confirmFrameAudit`,
`OSGK_CONFIRM_FRAME_AUDIT`, or a private supplemental JSONL event facility.
Human Acceptance evidence SHALL instead use ordinary Codex/Paseo invocation
records, exact exchanged packet and judgment files, and the curated journey
artifact without adding another logger, transcript store, ledger, or service.

#### Scenario: Journey evidence is collected
- **WHEN** the owner inspects retrieval, submission, rendering, checkpoint, retry, and recovery behavior
- **THEN** evidence identifies Generated, Diagnostic, Client-observed, and Owner acceptance: pending material without an OSGK audit configuration or event file

### Requirement: One canonical Human Acceptance journey is complete

The change SHALL provide one chronological Markdown journey containing actual
owner input, action-type conclusion, retrieve command, complete instruction,
governing reads, annotations, judgment and submission, complete result,
rendered header and actual client placement, checkpoint and snapshot,
committed-blob verification, footer, retry, recovery, and relevant stale and
target-mismatch behavior. It SHALL contain no hidden reasoning. `evidence.md`
SHALL summarize and link rather than duplicate it. The corrected journey SHALL
also cover universal entry, route-free discussion, preservation of a broader
grant across questions, explicit and implied restriction, a pure operation,
target switch without old-target facts, return without revived permission,
direct fresh results, and consistent opening/control-return presentation.

#### Scenario: Owner accepts without reading implementation code
- **WHEN** the owner opens the canonical journey artifact
- **THEN** the complete supported journey and evidence classifications are inspectable without reading implementation code
