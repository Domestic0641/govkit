## Purpose

Provide one bounded, owner-readable runtime contract for invoking confirmation at the start of every user turn, acquiring a governed target and compatible owner-authorized entry, reusing a still-applicable frame without mutation, amending entry authority only from authentic owner meaning, associating governed checkpoints, and rendering truthful owner-facing results. Workflow progression, directives, placement and immediate actions remain outside the frame. The current Issue #99 correction controls older incompatible scenarios; the [local packet](../../evidence/issue99-advisory-packet.md) preserves its exact realization.

## ADDED Requirements

### Requirement: The governed frame contains target and owner-authorized entry
The v5 frame SHALL contain only schema identity, exact governed target with required kind (`roadmap`, `improvement`, or `change`) and identity plus optional qualified roadmap relationship, and authority consisting of `authorizedEntry` and authentic provenance. `authorizedEntry` SHALL be null for discussion/inspection without lifecycle entry or a non-null identifier compatible with the target kind and derived new/existing state. It SHALL identify the workflow the owner authorized entering, not the current workflow phase. The frame SHALL contain no direct-work or standalone-documentation target or entry, free-text continuing grant, derived new/existing state, placement, current action, status, phase, sequence, directive, handoff, or `Next`. Facts, schema validity, stored bytes, and a branch candidate SHALL NOT grant permission. A receiving workflow SHALL apply its independent gate.

#### Scenario: Owner authorizes workflow entry
- **WHEN** the owner authorizes Change Initiate for target X
- **THEN** the frame records `kind = change`, identity X and `authorizedEntry = osgk-change-initiate` with owner provenance

#### Scenario: Discussion authorizes no lifecycle entry
- **WHEN** the owner requests only discussion of target X
- **THEN** the frame records target X with `authorizedEntry = null` and does not admit a workflow

#### Scenario: A legacy lifecycle field is supplied
- **WHEN** a v5 frame includes currentAction, status, route, authorizedSequence, grant, directive, placement, new/existing state, or Next
- **THEN** validation rejects it rather than silently preserving it elsewhere

#### Scenario: Question reuses authorized entry
- **WHEN** the owner asks a question without changing target or lifecycle-entry authority
- **THEN** the frame is reused without amendment or other frame write

#### Scenario: Standing workflow restriction does not change entry
- **WHEN** the owner says no edits are allowed from now on but does not revoke lifecycle entry
- **THEN** the current session/workflow enforces the restriction without changing the frame or requiring durable directive storage

#### Scenario: Return to a previously authorized target
- **WHEN** target A had an authentic owner-authorized lifecycle entry, the owner temporarily switches to B without revoking A's entry authority, and later returns to A
- **THEN** requalification may restore A's prior entry only from trustworthy, still-applicable owner/workflow evidence and SHALL NOT default from branch or target history alone

#### Scenario: Prior target authority was revoked
- **WHEN** target A previously had lifecycle-entry authority but authentic owner input revoked or superseded it before or during another target
- **THEN** returning to A SHALL NOT revive that old entry authority

### Requirement: Target acquisition enforces owner-entry compatibility without workflow admission
Governance SHALL derive target kind and new/existing state from current evidence and validate the owner-facing entry against one canonical table: roadmap permits Roadmap Develop; improvement permits Improvement Capture; new change permits Change Initiate; existing change permits Change Initiate, Plan Review, Change Execute, Change Review or Change Complete. Each governed target permits null discussion. Change Update SHALL remain a workflow-internal correction successor. Direct work and standalone Manage Documentation SHALL remain non-frame paths. Governance SHALL NOT decide plan readiness or delivery status to determine semantic compatibility.

An authentic request for a clearly identified new target MAY acquire an absent roadmap, improvement or change when its compatible owner-facing creation workflow is respectively Roadmap Develop, Improvement Capture or Change Initiate. Catalog absence alone SHALL NOT make that request unresolved; a matching canonical existing target SHALL NOT be reinvented as new.

#### Scenario: New roadmap absent from catalog
- **WHEN** authentic owner meaning clearly starts a new roadmap and no matching canonical roadmap exists
- **THEN** Governance acquires a roadmap target, derives newness, and accepts Roadmap Develop as compatible subject to its independent gate

#### Scenario: New improvement absent from catalog
- **WHEN** authentic owner meaning clearly starts a new improvement and no matching canonical improvement exists
- **THEN** Governance acquires an improvement target, derives newness, and accepts Improvement Capture as compatible subject to its independent gate

#### Scenario: Incompatible roadmap entry
- **WHEN** an owner asks to execute an acquired roadmap target
- **THEN** Governance refuses the incompatible entry without inventing a change target

#### Scenario: Existing incomplete change requests Execute
- **WHEN** the owner names an existing change with an incomplete plan and authorizes Execute
- **THEN** Governance accepts the semantic target/entry pairing and the Execute gate independently rejects plan readiness

#### Scenario: Ambiguous candidate names
- **WHEN** one owner reference plausibly matches more than one governed kind or identity
- **THEN** qualification returns unresolved without using the current branch to choose

#### Scenario: Non-frame direct work
- **WHEN** the owner requests one bounded direct edit outside a governed target
- **THEN** universal awaited entry runs, no target-acquiring requalification or semantic submission occurs, the existing frame stays unchanged, and current-request permission, declaration and qualified default/main placement govern the edit

#### Scenario: Standalone documentation outside the frame
- **WHEN** the owner requests standalone documentation outside a governed target
- **THEN** universal awaited entry runs, no fake target, target-acquiring requalification or semantic submission occurs, the existing frame stays unchanged, and Manage Documentation applies its own admission on qualified default/main

#### Scenario: Reviewer choice after automatic handoff
- **WHEN** automatic Plan Review asks the owner for a reviewer model after Change Initiate
- **THEN** the selection configures Review without amending the originating Change Initiate entry

### Requirement: Confirmation leaves immediate action to the agent and workflow
Confirmation SHALL NOT select, persist, generate, or require a transient `Next`. The agent and applicable workflow SHALL use the newest request, confirmed target and authorized entry, active workflow state, and workflow contract to choose immediate actions. Governance's target-kind compatibility table SHALL be the canonical namespace for non-null owner entries. An entry SHALL NOT by itself admit a workflow or authorize its effects. A canonical automatic successor SHALL use its predecessor result and receiving gate under the unchanged originating frame. Reviewer-model or other workflow configuration SHALL NOT itself change entry authority.

#### Scenario: Discussion needs no lifecycle entry
- **WHEN** the owner asks a question about a BUILD/CHANGE target without requesting a lifecycle entry
- **THEN** the frame records null entry or reuses an applicable existing entry, and confirmation invents no `Next` or route

#### Scenario: Current workflow differs from authorized entry
- **WHEN** Change Initiate completes and canonically hands a valid result to Plan Review
- **THEN** Plan Review applies its own gate under the unchanged Change Initiate entry without authority mismatch, amendment, or requalification solely for the handoff

#### Scenario: A support skill is considered as an entry
- **WHEN** an owner requests an entry absent from the compatible owner-facing table, including Change Update or direct-work
- **THEN** confirmation refuses the unknown identifier rather than inventing an entry

#### Scenario: Workflow recommends a next action
- **WHEN** a workflow returns control after its own gate
- **THEN** it may report a recommended next action separate from the frame and confirmation result

### Requirement: Ordinary retrieval returns a candidate before target-specific facts
The runtime SHALL locate the session candidate before selecting target-acquisition facts. Ordinary retrieve and no-argument entry SHALL always be read-only and SHALL never create or replace a qualification packet. Actual mutation SHALL NOT require repeated target input. A `change/<id>` branch MAY expose kind `change` and identity `<id>` as candidate evidence but SHALL NOT decide the frame target or issue a packet. Full no-argument `requalify` SHALL create or replace one current packet and SHALL instruct the agent to acquire the governed target by interpreting the newest authentic owner request already present in its conversation, using prior candidate, compact repository-derived inventory, current/default branch and worktree, repository identity and genuine session binding. The runtime SHALL NOT copy raw owner-message bytes into qualification packet, session or audit state merely for acquisition. It SHALL NOT require `--change '<target>'` preselection. An optional supplied hint SHALL remain candidate evidence only. Wrong-target, ambiguous or stale judgment SHALL be refused without changing accepted state and direct a fresh target-acquiring requalification. `retrieve --change` remains removed. Observations for candidate A SHALL NOT be treated as observations for newly acquired B. The inventory SHALL include identity/kind and derived existence/branch evidence needed for acquisition and SHALL exclude plan or delivery readiness.

#### Scenario: Normal continuation omits a change argument
- **WHEN** a usable session contains an exact governed target
- **THEN** retrieval selects only its cheap core facts and validates the bound frame
  without requiring the agent to retranscribe the target

#### Scenario: A supplied hint conflicts with the established target
- **WHEN** a requalification hint identifies different work
- **THEN** the runtime creates or replaces one target-acquisition packet with the hint labelled as evidence, and the agent still decides the frame target from the newest request

#### Scenario: A new session starts on a change branch
- **WHEN** no session record exists and the branch is `change/<id>` for an
  existing change
- **THEN** ordinary entry exposes `<id>` only as a read-only candidate;
  no-argument `requalify` creates the current target-acquisition packet before a valid
  semantic submission can establish the frame

#### Scenario: The agent chooses a target other than the candidate
- **WHEN** a current acquisition packet contains a branch candidate but authentic owner meaning selects another catalogued governed roadmap, improvement or change
- **THEN** submission can establish that owner-selected target after current fact, binding and compatibility checks; the branch candidate does not cause refusal merely because it differs

### Requirement: Universal entry and three confirmation paths have explicit effects
At the start of every new user turn, including a question, the agent SHALL invoke and await read-only confirmation entry before dependent task operations and SHALL NOT dispatch them in parallel. The agent SHALL compare the newest authentic owner message with governed target and authorized lifecycle entry only. A changed target SHALL use target-acquiring `requalify`; a same-target owner change to entry SHALL use generated guarded `amend-authority --if-generation N --amendment -` with `authorizedEntry` and provenance only; neither change SHALL reuse the frame without an OSGK write. Current workflow phase, normal progression, canonical automatic handoff, reviewer choice, ordinary operation, and immediate command choice SHALL NOT trigger an amendment or requalification. A consequential contradiction MAY still stop reliance without creating authority. A direct-work or standalone-documentation request SHALL leave an existing governed frame untouched and use its own prompt-driven/admission path.

Full `requalify` SHALL issue one current complete integrity-bound qualification for the bound session, replacing an unfinished one on explicit invocation. `submit --judgment -` SHALL accept qualified, operate, or unresolved semantic JSON without request, hash, generation, revision, route-for-immediate-action, or frame-schema fields. The CLI SHALL resolve the current packet, validate acquired target and decision-bearing context, derive new/existing state, check kind/entry compatibility, construct the v5 frame when qualified, and reject unknown input fields. Operate/unresolved SHALL consume the current packet without rewriting the frame. Fresh successful Markdown and JSON SHALL express the same accepted frame without a confirmation-owned `Next`. Default structured retrieval SHALL be compact. After an ambiguous response, ordinary entry SHALL be the sole recovery path and SHALL not invent a result it cannot reconstruct.

Healthy entry SHALL remain read-only and report the current candidate/frame, small core comparison, short target/entry procedure, and unfinished qualification without treating it as authority. The private record SHALL use one current packet and an internal generation guard checked with binding/core and current schema under the existing lock. Old v4 private records SHALL be incompatible and reconstructed from newest owner input and applicable historical evidence; no migration reader SHALL be added. A pure accepted OPERATE SHALL follow its own contract without creating a development frame. New governed BUILD/CHANGE discussion without owner-authorized lifecycle entry SHALL establish an acquired target with null entry before presenting the frame. Missing or unsafe meaning SHALL stop dependent work. Current frame schema SHALL be v5; new checkpoint snapshots SHALL use envelope v3 validated against v5, preserving historical snapshot bytes and Operations ownership. Current runtime validators need not parse superseded frame or snapshot schemas. Snapshot command results SHALL report path and SHA-256 without ephemeral generation.

#### Scenario: Question preserves authorized entry
- **WHEN** the owner asks a read-only question without changing target or lifecycle-entry authority
- **THEN** entry is awaited, the frame is reused, and no authority write occurs

#### Scenario: Fresh qualification succeeds
- **WHEN** a current packet and valid semantic qualified judgment match binding, target, context and generation
- **THEN** the CLI accepts the v5 frame, increments generation, consumes the packet, and returns equivalent fresh Markdown and JSON meaning

#### Scenario: Entry authority alone changes
- **WHEN** the owner directly authorizes another entry for the same target
- **THEN** the generated guarded command accepts entry/provenance only and atomically advances generation or refuses stale/incompatible input

#### Scenario: Ambiguous response
- **WHEN** a submit or amendment response is lost or truncated
- **THEN** ordinary read-only entry reports the current frame and any unfinished packet; no replay or revision-recovery interface is required

#### Scenario: Current phase does not invalidate entry
- **WHEN** Plan Review is current after a canonical Change Initiate handoff while the frame still says Change Initiate
- **THEN** healthy continuation does not report an authority mismatch or rewrite the frame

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
  action under the applicable workflow, and stop without reconstructing a schema dump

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

### Requirement: Accepted session updates are isolated and conflict-safe
The private bound session SHALL hold one ephemeral accepted frame, small core baseline, one internal generation guard, and at most one current qualification packet. It SHALL NOT hold a pending registry, `lastMutation`, semantic payload digest history, consumed-request identity, stored route/workflow history, or revision-recovery state. The current packet SHALL be replaced only by explicit requalification. Frame mutation SHALL compare generation under the existing lock, write atomically, advance generation, and consume the packet when applicable. An unfinished packet SHALL not grant authority. An installed change that makes an old ephemeral frame unsafe SHALL change the current private-record schema identifier or shape; current validation SHALL refuse the old record as unusable at entry. Reconstruction SHALL use current owner input and applicable historical snapshot evidence before requalification. Amendment SHALL accept only a current-schema-valid record. No separate contract counter, compatibility history, or transient-schema migration reader is required.

#### Scenario: Two writers race from one generation
- **WHEN** two incompatible frame updates start from the same generation
- **THEN** only one advances the frame and the other cannot overwrite it

#### Scenario: Old private state is read
- **WHEN** an incompatible installed change updates the current private-record schema identifier or shape and old state fails validation
- **THEN** entry reports unusable state; ordinary reuse and amendment are refused until reconstruction and requalification

### Requirement: Confirmation and checkpoints have different owners
Only actual frame qualification, authority amendment, or the explicitly
requested current qualification replacement SHALL update private
session state; healthy retrieval and inheritance SHALL create no OSGK state. The authorized workflow
checkpoint SHALL project the exact versioned frame, stage its owned paths,
create its permitted coherent commit, and verify the resulting blob. No frame
update SHALL independently create a Git commit or a lifecycle history.
The runtime's snapshot operation SHALL write the projection from the accepted
session frame without staging or committing.
Public snapshot help SHALL identify `.osgk/governed-frame.yaml` as a repository
write for an authorized workflow checkpoint and SHALL distinguish it from
ordinary read-only entry. The snapshot command result SHALL report only the durable/useful path and SHA-256, without accepted revision or generation; historical snapshot bytes SHALL remain unchanged; new frame-v5 checkpoints SHALL use snapshot v3. Operations snapshot-before-staging and committed-blob verification SHALL remain unchanged.

#### Scenario: Qualification succeeds without checkpointing
- **WHEN** a frame is accepted, amended, or inherited
- **THEN** tracked files, the Git index, and HEAD remain unchanged

#### Scenario: A governed checkpoint succeeds or fails
- **WHEN** the wrapper performs the authorized checkpoint operation
- **THEN** exact committed bytes are verified on success, or actual failure and
  residual state are reported without inventing a successful association

#### Scenario: The snapshot result carries no private version
- **WHEN** a current accepted frame is projected by `snapshot`
- **THEN** its command result reports path and SHA-256 only, while the snapshot v3 file contains the exact v5 frame and Operations verifies the committed blob; historical snapshots remain unchanged

#### Scenario: The snapshot is written without hand-built input
- **WHEN** a workflow checkpoint needs the frame file
- **THEN** the snapshot operation writes it from the accepted session frame,
  refuses when none exists, and leaves the index and HEAD unchanged

#### Scenario: Snapshot help is read before a no-edit response
- **WHEN** an agent asks for `snapshot --help` while recovering an ambiguous amendment result
- **THEN** help states the repository write effect and checkpoint purpose so the agent selects ordinary read-only entry instead

### Requirement: Instructions contain only referenced facts and rules
A full qualification instruction SHALL include a rule section only when one of its
procedure steps links to that heading, and SHALL show a standing fact only
when one of its steps names the fact ID. Conditional rules SHALL be named by
path and anchor for reading only when their condition applies. The action
definition SHALL declare the facts it observes and SHALL mark facts used only
by the CLI as mechanical; a mechanical fact SHALL NOT be shown as a standing
fact. Full qualification MAY list selected changed facts; healthy retrieval SHALL NOT diff all declared facts against the accepted frame. When a named fact cannot be observed for the current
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
For full requalification, the runtime SHALL atomically store one complete Stage 2 instruction packet in the private bound session directory. Its safe path, byte count, SHA-256 digest, ordered section manifest, completion marker, binding, selected context, target and frame generation SHALL be checked internally at semantic submission. Explicit requalification SHALL replace an unfinished current packet under the existing lock; old packet meaning SHALL not be accepted under the new current packet. The agent SHALL not copy request identity, descriptor, digest, generation, or frame schema into judgment JSON.

#### Scenario: Requalification replaces unfinished meaning
- **WHEN** the agent explicitly requalifies from target A to target B before submitting A
- **THEN** B becomes the only current packet and A cannot establish A under B's bound target and context

#### Scenario: Packet differs or context is stale
- **WHEN** packet integrity, target, binding, context, or generation fails validation
- **THEN** submission refuses persistence and requires current requalification

#### Scenario: Malformed judgment
- **WHEN** judgment input is missing or malformed and the current packet remains valid
- **THEN** the runtime refuses that input and retains the packet for corrected submission

#### Scenario: Unfinished packet at new entry
- **WHEN** a turn ends before current qualification is submitted
- **THEN** read-only entry reports unfinished, non-authorizing qualification and the agent chooses completion or explicit requalification

#### Scenario: Operate or unresolved judgment
- **WHEN** a valid current packet receives an operate or unresolved semantic judgment
- **THEN** the packet is consumed and the accepted frame remains unchanged

### Requirement: Agent output separates readable content from structured interchange

The CLI SHALL generate model-facing Markdown and schema-validated structured
output from one typed semantic result. Default agent output SHALL lead with the
decision, use native Markdown for instructions, and SHALL NOT encode long
instructional prose as JSON string values. An explicit `--json` representation
SHALL expose bounded machine state without the full normal prose procedure.
Judgment input SHALL remain strict semantic JSON; transport identity and
mechanical generation belongs to the CLI.

The no-change retrieval representation SHALL omit full Governance, complete schemas, raw observation envelopes, and repeated mechanical record envelopes while showing the complete semantic `record.frame` and optional concise basis. It SHALL NOT create an issued inheritance reference. Measured
size is evidence, not a truncation limit. After an ambiguous command result,
ordinary entry SHALL report the current accepted frame and optional unfinished qualification without claiming replay. Structured and Markdown views SHALL agree
on every value that can change the decision. Fresh accepted results SHALL share
one semantic result and SHALL NOT contain an unconditional retrieve-again
instruction. Historical checkpoint evidence SHALL remain labelled historical; current reliance requires ordinary entry.
One pure formatter SHALL render concise target and authorized-entry text for candidate
material, fresh amendment, successful submission, and ordinary opening and
control return. Candidate text SHALL remain labelled candidate. Rendering
SHALL NOT qualify, persist, admit, or collect broad observations. Ordinary
presentation SHALL omit revision, core-pass, provenance-array, and workspace diagnostic noise while preserving the owner-authorized entry and its source. For BUILD/CHANGE, the assistant SHALL place established Target and Authorized workflow before substantive content; CLI tool output alone does not satisfy this duty. Confirmation SHALL NOT add `Next`. Pure OPERATE SHALL show its operation without inventing a development frame. Control return MAY give a workflow-owned next recommendation alongside its reason and lifecycle metadata.

#### Scenario: Default output is readable and compact
- **WHEN** the agent requests an ordinary retrieval
- **THEN** it receives native Markdown containing the complete decision-relevant result without JSON-escaped instructional prose

#### Scenario: Automation requests structured output
- **WHEN** the caller selects the supported structured-output option
- **THEN** the CLI returns schema-valid bounded machine state without the full prose procedure and with the same decision-bearing values as the Markdown view

#### Scenario: Fresh success has representation parity
- **WHEN** amendment or full submission freshly accepts a frame
- **THEN** Markdown and JSON return the same accepted target and authorized entry without unconditional retrieval or a confirmation-owned `Next`

#### Scenario: Assistant answers after discussion confirmation
- **WHEN** a BUILD/CHANGE question inherits an applicable frame or establishes null entry for discussion
- **THEN** the assistant visibly presents established Target and Authorized workflow before answering without inventing a confirmation-owned `Next`

#### Scenario: Confirmation-result schema is version coherent
- **WHEN** the public result schema and runtime validator are checked together
- **THEN** the schema ID, required `schema` literal, runtime constant, generated catalog, and tests agree on one current version

#### Scenario: Entry follows an ambiguous result
- **WHEN** ordinary entry follows an ambiguous prior response
- **THEN** it reports only the current accepted frame and optional unfinished qualification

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
The supported adapter SHALL keep private state outside tracked project files, restrict access to the current user, and bind it to exact user, repository, worktree, Codex thread, and Paseo agent. It SHALL use the existing session lock and atomic private write for current-packet replacement and generation-guarded frame updates. A stored frame or successful update SHALL not by itself grant current permission or activate an action.

#### Scenario: Concurrent update uses stale generation
- **WHEN** an update names an older frame generation
- **THEN** it is refused without overwriting the newer frame

#### Scenario: Another session attempts adoption
- **WHEN** agent or thread binding differs
- **THEN** ordinary inheritance is refused and current owner input plus historical evidence is required for reconstruction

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
separation, generation and lock behavior, atomic replacement where applicable,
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
- **WHEN** the owner inspects retrieval, submission, rendering, checkpoint, and ordinary-entry recovery behavior
- **THEN** evidence identifies Generated, Diagnostic, Client-observed, and Owner acceptance: unfinished qualification without an OSGK audit configuration or event file

### Requirement: One canonical Human Acceptance journey is complete

The change SHALL provide one chronological Markdown journey containing actual
owner input, action-type conclusion, retrieve command, complete instruction,
governing reads, annotations, judgment and submission, complete result,
rendered header and actual client placement, checkpoint and snapshot,
committed-blob verification, footer, ordinary-entry recovery, and relevant stale and
target-mismatch behavior. It SHALL contain no hidden reasoning. `evidence.md`
SHALL summarize and link rather than duplicate it. The corrected journey SHALL
also cover universal entry, discussion with null entry, unchanged entry across
questions and operations, workflow-owned restrictions and hold, target switch
without old-target facts, evidence-based return to a still-authorized target
and refusal after revocation, direct fresh
results, and consistent opening/control-return presentation. Historical
grant-based captures SHALL remain clearly labelled historical.

#### Scenario: Owner accepts without reading implementation code
- **WHEN** the owner opens the canonical journey artifact
- **THEN** the complete supported journey and evidence classifications are inspectable without reading implementation code
