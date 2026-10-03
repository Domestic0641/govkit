## Purpose

Provide a bounded current working-state interface with four modes, a governed frame only for current GOVERNED work, tailored confirmation, approved reset and complete semantic establishment, truthful private-note effects, generation-based stale-state protection within sequential sessions, and separately owned historical checkpoints. Workflow readiness, scope and effect permission remain with their canonical owners.
## ADDED Requirements

### Requirement: Current working state has a strict four-mode union

Current semantic working state SHALL have exactly workingMode governed, operate, direct or read-only, with CLI-owned schema. Only governed contains a current v5 frame. Non-governed records SHALL reject frame, target, task, scope and authority fields. No current state is absence, not a fifth mode; unresolved meaning is procedural stop. Only current GOVERNED frame may be inherited; approved departure clears it and returning requires fresh authentic establishment. Modes are continuity labels, not effect permission.

#### Scenario: Each mode can be initially established
- **WHEN** current state is absent and owner meaning/approval qualifies a mode
- **THEN** complete semantic establishment accepts governed with full frame or operate/direct/read-only without a frame

#### Scenario: Illegal non-governed frame or scope
- **WHEN** non-governed input contains frame, target, task, scope or authority
- **THEN** validation refuses without accepted-state mutation

#### Scenario: Unknown mode or extra field
- **WHEN** input names another mode or unknown semantic field
- **THEN** validation refuses rather than inventing a mode

#### Scenario: Leaving governed clears current frame
- **WHEN** the owner approves departure to a qualified non-governed activity
- **THEN** reset clears mode/frame and fresh establishment carries no frame

#### Scenario: Returning after departure
- **WHEN** the owner returns to former governed work
- **THEN** A re-establishes from still-applicable authentic evidence and cannot revive revoked entry or a historical frame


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
- **THEN** fresh complete establishment may use A's entry only from trustworthy, still-applicable owner/workflow evidence and SHALL NOT default from branch or target history alone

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
- **THEN** normal entry or the current pending-answer exception applies; after any required explicit departure approval reset clears the old frame and A establishes DIRECT without a fake target, while informed current-request scope, declaration and qualified default placement govern the edit

#### Scenario: Standalone documentation outside the frame
- **WHEN** the owner requests standalone documentation outside a governed target
- **THEN** after any required approved departure/reset, A establishes DIRECT with no fake target and Manage Documentation applies its own admission and scope on qualified default placement; no fifth mode or documentation entry is stored

#### Scenario: Reviewer choice after automatic handoff
- **WHEN** automatic Plan Review asks the owner for a reviewer model after Change Initiate
- **THEN** the selection configures Review without amending the originating Change Initiate entry

### Requirement: Confirmation leaves immediate action to the agent and workflow
Confirmation SHALL NOT persist or require a transient `Next` frame field or store current workflow phase. Successful initial GOVERNED establishment SHALL render the shared selected-entry handoff required below; this is not arbitrary continuing-workflow next-action selection. The agent and applicable workflow SHALL use the newest request, confirmed target and authorized entry, active workflow state, and workflow contract to choose immediate actions. Governance's Entry routes table SHALL be the sole canonical non-null route inventory; target-kind compatibility SHALL remain independently validated. An entry SHALL NOT by itself admit a workflow or authorize its effects. A canonical automatic successor SHALL use its predecessor result and receiving gate under the unchanged originating frame. Reviewer-model or other workflow configuration SHALL NOT itself change entry authority.

#### Scenario: Discussion needs no lifecycle entry
- **WHEN** the owner asks a question about a BUILD/CHANGE target without requesting a lifecycle entry
- **THEN** the frame records null entry or reuses an applicable existing entry; newly established null-entry output explicitly enters no lifecycle skill and invents no route

#### Scenario: Current workflow differs from authorized entry
- **WHEN** Change Initiate completes and canonically hands a valid result to Plan Review
- **THEN** Plan Review applies its own gate under the unchanged Change Initiate entry without authority mismatch, reset or establishment solely for the handoff

#### Scenario: A support skill is considered as an entry
- **WHEN** an owner requests an entry absent from the compatible owner-facing table, including Change Update or direct-work
- **THEN** confirmation refuses the unknown identifier rather than inventing an entry

#### Scenario: Workflow recommends a next action
- **WHEN** a workflow returns control after its own gate
- **THEN** it may report a recommended next action separate from the frame and confirmation result

### Requirement: Successful establishment renders one canonical initial handoff

Successful establishment SHALL select the declared governance.after-establishment
procedure, with mode/entry/qualified placement sections derived from validated
results. Its complete source-owned guidance SHALL present conditional genuine
initial/new skill admission, same-continuing-work current-gate restoration and
uncertain-position reconstruction. The agent SHALL qualify these branches from
authentic conversation and workflow-owned records/predecessor results/direction;
the runtime SHALL NOT infer them from entry or accept a trusted restoration flag.
Entry routes SHALL remain the sole inventory; resolution SHALL validate member,
route naming, safe real skill path/file/frontmatter and return route/path/display/
purpose metadata. Substantive receiving instructions SHALL belong to the declared
procedure, not resolver code. Non-null output SHALL show validated entry/skill,
target/provenance and independent receiver gate; null SHALL admit no lifecycle.
Preserve current structured/readable values/effects and truthful actual placement/
partial-persistence recovery without new frame/action/workflow state.

#### Scenario: Every canonical route receives the shared handoff
- **WHEN** an initial or genuinely new GOVERNED destination with compatible non-null entry from the canonical Entry routes table is established successfully
- **THEN** the declared post-establishment procedure names the validated route/skill and conditionally instructs initial admission without granting readiness or effects

#### Scenario: Null entry has no lifecycle handoff
- **WHEN** new GOVERNED state establishes with null authorizedEntry
- **THEN** rendering explicitly enters no lifecycle skill and continues discussion/inspection of the confirmed target only

#### Scenario: Selected route or skill is invalid
- **WHEN** the route is outside the canonical inventory or the skill file is missing, unsafe, linked or has mismatched frontmatter
- **THEN** establishment refuses with the specific recovery before accepting state and does not render a successful workflow handoff

#### Scenario: Initial handoff does not control every later phase
- **WHEN** a later canonical automatic workflow handoff differs from originating authorizedEntry
- **THEN** the receiver's independent gate applies under unchanged originating entry and no new initial establishment handoff is forced solely for that phase


#### Scenario: Identical frame establishment protects later continuation
- **WHEN** Execute entry has advanced through an authentic handoff to Review outside the frame, then reset and identical-frame establishment occur for the same continuing work
- **THEN** rendered guidance explicitly resumes the applicable current workflow/gate and does not unconditionally instruct Execute restart; no persistent workflow/restoration/history field is added

#### Scenario: Confirmed state includes provenance before next action
- **WHEN** GOVERNED establishment or unchanged confirmation renders current state
- **THEN** mode, target, authorized workflow and concise provenance precede conditional entry/restoration or unchanged resume guidance, with workflow position separately owned

### Requirement: Mode instructions accompany establishment and confirmed continuation

Every supported healthy mode SHALL have a complete compact action procedure;
successful establishment SHALL have its distinct complete after-establishment
procedure. Full canonical mode/workflow rules remain authoritative, but neither
result SHALL require universal shared-rule/completion/reminder assembly. Output
SHALL include applicable actual mode and GOVERNED target/entry/provenance, current
mode meaning, immediate restrictions, safe continuation and precise qualification
route. GOVERNED entry is not workflow position; READ-ONLY completes standalone
inspection without effects; DIRECT exact scope/protected implications remain
separate; OPERATE preserves accepted-purpose boundary. Agent judgment qualifies
applicability, not action selection. Reset returns full acquisition directly;
no extra confirmation is required for post-establishment guidance. Rules/sources
SHALL be safe/resolvable under stable-session integrity compatibility, not live
per-section invalidation. No semantic workflow/restoration field is added.

#### Scenario: Establishment and continuation have complete distinct instructions
- **WHEN** any of the four modes is established and later confirmed unchanged
- **THEN** both outputs deliver their distinct full selected source with actual state and applicable mode boundaries, without overlapping completion instructions; initial/new entry, unchanged continuation and same-work restoration are distinct, and unchanged continuation writes no accepted state

#### Scenario: Selection precedes mode instructions
- **WHEN** state is absent or reset
- **THEN** the agent receives a concise selection procedure with clarification guidance, one absence statement, and a terminal governed establishment step; mode instructions follow successful establishment

### Requirement: Ordinary retrieval selects the current-state procedure before target-specific facts

The runtime SHALL distinguish valid current state, absence and unusable state before selecting instructions. No-argument confirmation SHALL use declared finite routes to select establish-frame for absence/empty, qualify-continuation for valid branch drift, recover-result for unusable state, or the corresponding compact continue action for healthy mode. A–E remain internal observation-profile/result compatibility identifiers, separate from semantic actions. One shared declared mapping SHALL serve observation selection and validation. Unchanged continuation SHALL terminate with no accepted-state/frame/provenance or project write. Confirmation MAY write the owner-approved sole private observation note; structured effects and maintainer documentation SHALL disclose it without routine bookkeeping in normal text. Unusable old/schema/binding state SHALL not be inherited or called absent without truthful recovery. A branch is candidate evidence only. A/reset obtains the compact qualified target/source/coverage catalog; B–E SHALL not fetch a full catalog or lifecycle readiness. The agent interprets the authentic message already in its conversation; the runtime SHALL NOT ingest raw user messages. No mandatory target argument, invented absence or branch-selected intent is allowed.

#### Scenario: Each starting condition selects its procedure
- **WHEN** state is absent, GOVERNED, OPERATE, DIRECT or READ-ONLY
- **THEN** the output selects establishment or the corresponding complete compact mode action with actual applicable values, while retaining A, B, C, D or E observation compatibility respectively

#### Scenario: Unchanged continuation
- **WHEN** the current activity, target and entry as applicable remain unchanged
- **THEN** the procedure terminates without accepted-state/frame/provenance write or establishment response

#### Scenario: Candidate differs from owner target
- **WHEN** current branch suggests A but authentic owner meaning selects B
- **THEN** A is only evidence and the agent acquires B using qualified sources and compatible entry

#### Scenario: Unusable state
- **WHEN** an old private schema or binding cannot be validated
- **THEN** ordinary inheritance fails truthfully and cannot revive historical authority

#### Scenario: Incompatible private record recovery
- **WHEN** the bound session contains an incompatible old private record
- **THEN** its record/note bytes remain unchanged and the agent stops dependent work, returning an owner-started fresh supported-session handoff for the same workspace without mutation, migration or identity spoofing

#### Scenario: Fresh session establishes normally
- **WHEN** the owner starts a genuinely fresh supported session with current context and applicable permission evidence
- **THEN** that receiver independently confirms binding/state and follows A to establish under ordinary gates without inheriting old private authority

### Requirement: Confirmation, reset and establishment have explicit effects

A new user message SHALL invoke and await no-argument confirmation before dependent work except a response to a reconstructable question or clarification within unfinished frame confirmation that neither materially changes intent nor introduces unrelated direction. That answer resumes the same confirmation; exemption expires on consumption, supersession, confirmation completion or control passing elsewhere. Lifecycle, operational, DIRECT and other non-confirmation questions SHALL NOT qualify: their owner answers invoke ordinary confirmation. Replies materially changing intent or introducing unrelated direction SHALL be reconciled as a whole through ordinary entry; related clarification alone SHALL resume the pending step. A genuine reassessment of established mode or governed target SHALL run guarded `./osgk governance.confirm-frame reset` before full destination assessment and any missing destination approval, then follow the returned complete no-state Procedure A. User approval is required before different destination establishment; exact current direction already supplies it. Same-target authority-entry reconciliation reflecting user instructions uses reset/A without extra mode/target approval. After successful reset, pending decisions and interruption SHALL leave accepted state empty; rejection SHALL reconstruct applicable unrevoked state through A, never automatically roll back. Reset SHALL really clear semantic state under lock; returning record:null from the existing helper is not clearing. Complete semantic JSON SHALL be submitted only to `./osgk governance.confirm-frame establish --state -` while state is absent. GOVERNED input contains workingMode and complete frame target/authority; non-governed input contains only workingMode. The CLI supplies schema identity and rejects unknown fields/tokens. Establishment SHALL refuse nonempty state and validate binding, privately observed generation, selected context/evidence and entry compatibility under lock before atomic complete persistence. No normal requalify/amend/submit/retarget or copied-token journey SHALL remain. No speculative legacy alias SHALL be retained without a named supported consumer and qualified retirement plan. Snapshot is separate and checkpoint-owned. No task effect is permitted in the empty interval except authorized clarification/inspection needed for establishment.

#### Scenario: Approved departure returns complete establishment procedure
- **WHEN** the owner explicitly directed or approved departure
- **THEN** reset clears mode/frame and returns the same complete A with actual facts/rules, without requiring a second call

#### Scenario: Entry changes on the same target
- **WHEN** the owner grants or revokes lifecycle entry
- **THEN** after reset the agent follows A and establishes the complete target/entry, applying revocation immediately even if reconciliation fails

#### Scenario: No nonempty overwrite
- **WHEN** establishment is submitted while accepted current state exists
- **THEN** it refuses without changing state and directs ordinary confirmation

#### Scenario: Malformed semantic input
- **WHEN** JSON is malformed, has unknown fields, invalid mode/frame or unsupported entry
- **THEN** no accepted state changes and the specific error gives exact recovery

#### Scenario: Lost mutation result
- **WHEN** reset or establishment output is lost or truncated
- **THEN** ordinary confirmation reports actual state without replay history or automatic restoration

#### Scenario: Reset output fails after clearing
- **WHEN** clearing succeeded but later note preparation, context collection or rendering fails
- **THEN** the result reports cleared state and unavailable establishment context separately and does not imply rollback

#### Scenario: Persisted establishment cannot refresh continuation context
- **WHEN** complete state persistence succeeds but refreshing its note or rendering fails
- **THEN** report actual persisted state and unavailable continuation context, stop dependent transitions, and recover by ordinary confirmation without rollback, replay or reuse of the consumed empty context

#### Scenario: Already empty reset
- **WHEN** a current fresh observation sees absent state and reset repeats
- **THEN** it is a truthful semantic no-op with A, not generation-zero restart

### Requirement: The human request precedes governance machinery

The managed trigger SHALL await ordinary confirmation before dependent work,
except the bounded unfinished-confirmation answer exception. Agent interpretation
uses authentic messages in conversation; runtime SHALL NOT claim to read them
or add raw-message transport. Default output SHALL be readable full selected
action instructions with actual values, necessary commands/examples on the
consuming path, and exact qualification/recovery. Its source SHALL own order
and explicit rule inclusion/reference; canonical links SHALL not automatically
inject bodies. Healthy output SHALL have no universal introduction/completion/
reminder layer, unrelated modes or acquisition facts. Action ID may be visible;
private generation/binding/hash/lock details remain diagnostic only. Standing
owner reporting remains independent of tool presentation.

#### Scenario: Followable instruction
- **WHEN** the agent reads output without implementation knowledge
- **THEN** it can identify its decision, exact payload/command, receiving gate, recovery and stop

#### Scenario: Current pending answer
- **WHEN** the owner answers only the still-current specific question asked by unfinished frame confirmation
- **THEN** the agent resumes that same confirmation without a top-level call, still performing required reset/establishment for an entry change

#### Scenario: Mixed pending answer
- **WHEN** the answer includes extra scope, a target change or conflicting restriction
- **THEN** ordinary confirmation considers the entire message and cannot extract yes while ignoring the restriction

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

The private session SHALL contain one current strict working state or explicit empty semantic state, small core, qualified binding and monotonic generation, with at most one current observation context. It SHALL NOT contain target/mode/workflow histories, scopes, directive ledger, consumed-request/replay history or transcript. Support SHALL be restricted to one active governance decision per qualified agent session with ordinary separate CLI calls. Confirmation writes the sole note; reset/establish compare its binding and observed generation/context under the existing short lock before atomic state write, then refresh that same note to the resulting empty or established generation/core and finite continuation context. Establishment consumes the prior empty context without leaving the session without a current observation. New confirmation supersedes the prior pending decision; the agent SHALL finish/abandon it before another decision. No lock or authorization lease spans human waiting. Overlapping decisions within one session with unchanged accepted generation are unsupported and SHALL be disclosed: an older semantic command can consume a replacement note, so the runtime SHALL NOT claim per-decision stale-caller detection. Distinct qualified sessions remain isolated. Unsupported private schemas SHALL be unusable. Their record and note SHALL remain untouched: no reset, deletion, repair, migration, overwrite or inheritance. Recovery SHALL return an owner-started genuinely fresh supported-session handoff in the same qualified workspace. The receiver SHALL independently confirm actual session binding and current context, then follow A and normal gates to establish. The current agent SHALL NOT launch a replacement or spoof session identity. Unavailable fresh-session recovery SHALL stop dependent work.

#### Scenario: Two writers race from one empty observation
- **WHEN** two establishment writers depend on the same observed empty generation
- **THEN** at most one writes accepted state; the other refuses rather than overwriting or silently rebasing

#### Scenario: Absent present absent cannot reuse generation
- **WHEN** state is absent, established and reset
- **THEN** generation advances and the old empty observation cannot establish

#### Scenario: Stale reset or establishment
- **WHEN** current generation differs from the recorded observation
- **THEN** mutation refuses with Current governance state changed. Run `./osgk governance.confirm-frame` again.

#### Scenario: Sequential decision supersession
- **WHEN** the agent starts a new confirmation before completing a prior pending decision
- **THEN** the old decision is abandoned and its answer/queued mutation cannot be resumed by the agent using the new note

#### Scenario: Unsupported overlapping decisions
- **WHEN** a newer same-session confirmation replaced the note without changing accepted generation while an old decision remains outstanding
- **THEN** evidence reports this unsupported limitation and does not claim mechanical detection or guaranteed refusal

#### Scenario: Old private state
- **WHEN** current wrapper/private schema validation fails for predecessor state
- **THEN** inheritance and mutation refuse until authentic current reconstruction; no legacy authority is granted

### Requirement: Confirmation and checkpoints have different owners

Ordinary confirmation SHALL leave accepted state/frame/provenance, tracked project files, index and HEAD unchanged while declaring its bounded private observation-note write. Reset and establishment alone change accepted working state in the normal journey. Only an authorized workflow checkpoint SHALL request `snapshot` of a valid live GOVERNED frame. Snapshot SHALL refuse absence and all non-governed modes without manufacturing or reviving a frame. Reset SHALL NOT alter a tracked historical snapshot. Legitimate direct/operational checkpoint callers SHALL not require snapshot merely because an older tracked frame exists. Snapshot writes the contained v3 projection of current inner v5 frame, reports path/SHA-256 without private generation, and neither stages nor commits. Operations owns scoped staging/commit/blob verification. Historical snapshot bytes SHALL stay unchanged and confer no current permission.

#### Scenario: Qualification succeeds without checkpointing
- **WHEN** working state is confirmed, reset or established
- **THEN** the private effects are reported truthfully while tracked files, index and HEAD remain unchanged

#### Scenario: Snapshot refuses non-governed state
- **WHEN** snapshot is requested in OPERATE, DIRECT, READ-ONLY or absence
- **THEN** it refuses with no snapshot change or old-frame restoration

#### Scenario: Historical snapshot survives departure
- **WHEN** approved departure clears GOVERNED state
- **THEN** the historical tracked file remains unchanged but cannot serve as a live frame

#### Scenario: Governed checkpoint succeeds or fails
- **WHEN** Operations performs the authorized live GOVERNED checkpoint
- **THEN** success verifies exact committed bytes and failure reports actual residual state

#### Scenario: Snapshot result carries no private version
- **WHEN** snapshot projects current GOVERNED
- **THEN** result reports path and SHA-256 and uses current v3/v5 file contract

### Requirement: Instructions contain only referenced facts and rules

Each selected action SHALL deliver its complete declared source/section, only
visible facts with an actual decision purpose, and explicitly included rule bodies
once. Reference-only links SHALL resolve without body injection. Healthy mode
actions SHALL not acquire catalog/readiness or append full qualification/transition/
Continue or stop/initial-entry/completion/reminder. Acquisition SHALL expose
qualified target catalog/coverage; branch qualification SHALL guard reset before
acquisition even if A-compatible facts exist internally. Unsafe paths, unknown
facts/presenters/IDs/sections or missing/duplicate anchors SHALL fail closed.
Unavailable/failed context SHALL be truthful, never an invented placeholder.

#### Scenario: Unavailable catalog source
- **WHEN** a selected target source cannot be inspected
- **THEN** A names the actual coverage limitation and cannot claim target absence

#### Scenario: Instruction authoring defect
- **WHEN** a source names unknown facts or missing/duplicate rule headings
- **THEN** validation refuses the defect before delivery

#### Scenario: Narrow mode continuation
- **WHEN** B–E is selected
- **THEN** only the complete compact action, actual values and declared references render; no catalog, other-mode or full qualification/completion bodies

### Requirement: Every failure states its fix
Every failure the CLI prints SHALL include a `fix` line naming the exact next
command or decision. The declared recovery action SHALL own prescriptive fixes and finite known-outcome sections for agent-facing failures; diagnostic codes/details may remain factual runtime output. A broken-manifest bootstrap SHALL stop dependent work and state only actual known effects. Any other coded failure SHALL keep its code and
receive a general fix that says to report it and not to retry blindly or
loosen file protections; an uncoded exception SHALL be reported as
`internal-error` with that general fix. Every operation SHALL accept `--help`,
standard input SHALL be available as `-`, and printed commands SHALL name the
repository-root launcher.

#### Scenario: A judgment does not match the printed shape
- **WHEN** the submitted JSON has an unknown field or lacks a required one
- **THEN** the failure keeps `establishment-schema-invalid` and its fix says to submit exactly the semantic fields shown in the instruction's example

#### Scenario: The agent passes standard input as a dash
- **WHEN** the agent runs establishment with `--state -` and JSON on standard input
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

OPERATE SHALL use an accepted capability under its own permission/safety rules and carry no governed frame. Switching from GOVERNED requires applicable explicit departure approval, reset and fresh establishment; related operational questions retain OPERATE. Operational writes are not automatically behavior changes. Mixed revocation or contract-changing intent SHALL not disappear through an operational exit. Working mode supplies no effect authority.

#### Scenario: Operation also narrows development permission
- **WHEN** a request combines an operation with revocation
- **THEN** the restriction applies immediately and the operation still requires its own permission and any approved mode transition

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

### Requirement: Private observation transport is bounded and mechanically verified

The supported runtime SHALL use at most one private observation note per exact qualified session. The note SHALL bind observed accepted generation/core and bounded sourceIdentity compatibility context; stable canonical rules do not require per-section live invalidation; no model-authored request ID/hash/generation is accepted. Confirmation SHALL atomically write/replace it with private-file protections. Reset/establish SHALL validate its binding, current schema/integrity and relevant selected sources under lock. Reset SHALL refresh the sole note to empty-state A context; successful establishment SHALL replace consumed empty context with a fresh observation of the established generation/core and finite continuation context, disclosing that private write in structured effects. This refreshed observation SHALL preserve sequential binding, generation and applicable-source freshness. It SHALL NOT extend the confirmation-response exception beyond completed establishment: a later workflow-question answer normally invokes confirmation. A direct answer to an unfinished active frame-confirmation question may resume required reset without recursion. New confirmation cancels previous pending decisions procedurally. Mechanical protection SHALL be generation-based within the sequential-session contract, not guaranteed identity of overlapping same-session decisions. There SHALL be no receipt/replay history, raw-message ingestion or parallel event store.

#### Scenario: Established state leaves a current observation
- **WHEN** sequential confirmation, optional approved reset and establishment succeed, then a lifecycle workflow asks an entry-change question and the owner answers
- **THEN** the answer normally confirms first; note freshness permits only qualified generation/binding/context-checked reset and establishment, without implying a workflow-answer exception

#### Scenario: Changed state invalidates observation
- **WHEN** reset/establish compares a note against changed accepted generation
- **THEN** it refuses without reinterpreting against the newest note or silently rebasing the submitted decision

#### Scenario: Wrong or unsafe observation
- **WHEN** binding, schema, integrity or private-path safety fails
- **THEN** accepted state is unchanged and exact recovery is reported; another session is not cleared

#### Scenario: Bounded source integrity differs
- **WHEN** the existing bounded sourceIdentity compatibility check differs at establishment
- **THEN** the guarded command refuses stale context without source hot reload, new version state or silent decision regeneration

#### Scenario: Single session overlap limitation
- **WHEN** a newer confirmation replaced the same-session note without generation change
- **THEN** the contract states this cannot identify a previous semantic decision and supports only sequential agent use

### Requirement: Agent output separates readable content from structured interchange

Markdown and explicit bounded JSON SHALL derive from one typed result and agree on decision-bearing values. Native output SHALL show actual mode and GOVERNED-only target/entry, with null rendered as None — discussion/inspection only. Complete procedure text SHALL not be escaped as JSON strings. Fresh establishment results SHALL state actual state, refreshed private-note effect, independent receiving gate and no project-file effect, without claiming no private files changed. Unchanged continuation has no establishment response. Private generation/core/IDs/provenance-array noise SHALL be omitted from ordinary text. After confirmation completes, returned instructions SHALL require the assistant to report the working mode and, for GOVERNED, Target and Authorized workflow (including null as discussion/inspection only), then follow the mode instructions. CLI output alone does not satisfy assistant placement. Non-governed modes SHALL not fabricate a frame or grant effects. Confirmation SHALL not generate Next; workflow-qualified footer/declaration fields remain separate.

#### Scenario: Default output is readable
- **WHEN** ordinary confirmation renders the applicable procedure
- **THEN** actual mode and complete selected action instructions with declared values/inclusions/references are readable Markdown; private effects remain truthfully disclosed in structured output and maintainer guidance

#### Scenario: Representation parity
- **WHEN** explicit JSON and Markdown report establishment
- **THEN** working mode, frame or absence and effect status agree without unconditional retrieve-again ritual

#### Scenario: Discussion header
- **WHEN** GOVERNED discussion has null or still-applicable entry
- **THEN** assistant presents exact Target/Authorized workflow before the answer without invented Next

#### Scenario: Result schema is coherent
- **WHEN** schema, runtime, generated references and tests are compared
- **THEN** they agree on one current result contract

#### Scenario: Recovery after ambiguous result
- **WHEN** ordinary confirmation follows lost mutation output
- **THEN** it reports actual current state and truthful available context, not historical authority or replay

### Requirement: Owner-readable YAML definitions drive context assembly

One owner-readable YAML Governance family and the shared fact catalog SHALL
remain authoritative. The family SHALL declare operations, finite result routes,
semantic instruction actions, typed inputs, bounded sections, explicit rule
inclusions/references, outgoing edges, named effect contracts, supported input/
result contracts and failure boundaries. Markdown sources SHALL own full ordered
procedure text and visible presentation. A–E SHALL remain compatibility profiles,
not the complete instruction inventory. Loading SHALL reject unknown/unsafe
entries and executable configuration; it SHALL not become a general expression
or workflow language. Healthy retrieval obtains cheap core facts with no target
catalog/readiness; necessary bounded source integrity is independent of visible
instruction delivery. Catalog inspection SHALL require only source reads.

#### Scenario: Supported action is assembled
- **WHEN** the agent requests healthy retrieval of the admitted frame-confirmation action
- **THEN** the runtime resolves the finite family route, cheap core comparison and complete compact source without full canonical-body rendering, target acquisition, OpenSpec or unrelated suppliers; any retained bounded integrity calculation does not append text

#### Scenario: Full action context is assembled conditionally
- **WHEN** the agent or runtime requires no-state/reset acquisition
- **THEN** the runtime resolves only applicable acquisition suppliers and explicitly included rule sections, and returns the complete acquisition procedure with actual values/limitations; links alone do not imply inclusion

#### Scenario: Owner inspects definitions
- **WHEN** an owner reviews the action, fact, or committed-frame definition
- **THEN** each owner-maintained definition uses readable YAML, rules are read in their canonical Markdown documents, and the committed snapshot is rendered as readable YAML rather than JSON syntax

#### Scenario: Action definition contains an unknown entry
- **WHEN** the YAML names an unregistered fact, unsafe path, or unsupported effect
- **THEN** assembly fails closed without running the action or falling through to another action

### Requirement: Session state is isolated and conflict-safe

The supported adapter SHALL bind private state/note to exact user, repository, worktree, Codex thread and Paseo agent outside tracked project files. Generation comparison and atomic state/note changes SHALL use the existing short lock. Stored state and successful update grant no permission. One active decision per session is required; same-session overlapping observations are unsupported, distinct sessions isolated. There SHALL be no retained terminal or cross-human-wait lock.

#### Scenario: Concurrent update uses stale generation
- **WHEN** an update relies on an older observed generation
- **THEN** it refuses without overwriting current state

#### Scenario: Another session attempts adoption
- **WHEN** agent/thread/worktree binding differs
- **THEN** ordinary inheritance or mutation refuses; current authentic evidence is needed and foreign state is not cleared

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
non-creation for genuinely read-only diagnostic operations, and operation-owned cleanup. It SHALL NOT require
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
- **WHEN** the owner inspects confirmation, reset, establishment, rendering, checkpoint, and ordinary-entry recovery behavior
- **THEN** evidence identifies Generated, Diagnostic, Client-observed, and Owner acceptance: unfinished qualification without an OSGK audit configuration or event file

### Requirement: One canonical Human Acceptance journey is complete

The change SHALL provide one chronological Markdown evidence journey that links retained observations, focused probes and the short integration smoke, containing actual
owner input, action-type conclusion, confirmation command, complete instruction,
governing reads, annotations, semantic establishment input and command, complete result,
rendered header and actual client placement, checkpoint and snapshot,
committed-blob verification, footer, ordinary-entry recovery, and relevant stale and
target-mismatch behavior. It SHALL contain no hidden reasoning. `evidence.md`
SHALL summarize and link rather than duplicate it. The corrected journey SHALL
also cover normal entry with the frame-confirmation-only answer exception and normally confirmed workflow answers, initial selected-entry handoff and its independent gate, all four working modes, discussion with null entry, unchanged entry across related governed questions and approved clearing on departure to operations, workflow-owned restrictions and hold, target switch
without old-target facts, evidence-based return to a still-authorized target
and refusal after revocation, direct fresh
results, and consistent opening/control-return presentation. Historical
grant-based captures SHALL remain clearly labelled historical.

#### Scenario: Owner accepts without reading implementation code
- **WHEN** the owner opens the canonical journey artifact
- **THEN** the complete supported journey and evidence classifications are inspectable without reading implementation code

### Requirement: Valid branch drift returns guarded reassessment

When only branch context differs within a valid bound repository/worktree/session,
confirmation SHALL select governance.qualify-continuation branch-drift guidance with status
`reassessment-required` and internal A observation profile, prior state and previous/current branches. It SHALL
preserve accepted bytes and refresh only its existing private observation.
The agent SHALL retain previous mode/target and current workflow/gate only as transient non-authoritative comparison/continuation context, guarded-reset first, then use A with fresh facts for full destination assessment and any missing approval. Same-target restoration SHALL resume applicable current workflow/gate without restarting entry. Establishment SHALL still refuse nonempty
state. Reset SHALL verify current branch, bound observation, generation and
selected sources under lock before clearing state and adopting current core.
Snapshots SHALL refuse unresolved drift. Invalid storage, inconsistent core or
unverifiable binding SHALL retain their concrete blocker/recovery paths.
No recovery history, new recovery command or automatic accepted-state write on retrieval
SHALL be introduced.

#### Scenario: Branch drift retains comparison context
- **WHEN** a supported session changes branch after establishing a mode
- **THEN** confirmation returns branch qualification and prior mode/target with A-compatible observation, without changing accepted state; recorded bytes are comparison only; the agent guarded-resets before full destination assessment/missing approval and then establishes applicable state, preserving same-work continuation

#### Scenario: Recovery note becomes stale
- **WHEN** branch, generation or selected source changes after reassessment
- **THEN** reset refuses without clearing state and directs fresh confirmation

#### Scenario: Drift cannot checkpoint or overwrite authority
- **WHEN** snapshot or nonempty establishment is attempted before branch recovery
- **THEN** the operation refuses without changing accepted state or the historical snapshot

#### Scenario: Branch returns before reset
- **WHEN** the branch returns to the recorded context after a recovery observation
- **THEN** pending reset refuses its stale observation and fresh confirmation selects normal continuation


### Requirement: Individually inspectable Governance action family

One authoritative family definition SHALL identify every materially distinct
Governance instruction contract: acquisition, healthy modes, qualification,
post-establishment and recovery. Each SHALL resolve to complete editable source,
declared inputs/rules and finite variants. Runtime SHALL NOT solely own substantive
normal-path or prescriptive recovery instructions, except minimal manifest-unavailable
stop. Catalog SHALL expose inventory, complete sections, inputs/provenance, rules,
command routes/edges, effect contracts and implementation locators without session,
lock, record, note, model, daemon or target qualification. No new public executable
is required per semantic action.

#### Scenario: Owner inspects post-establishment guidance
- **WHEN** an owner uses catalog --action governance.after-establishment
- **THEN** every instruction variant and validated-input provenance is available without reading JavaScript or creating session state

#### Scenario: Resolver is metadata only
- **WHEN** a compatible entry resolves to a skill
- **THEN** validated route/path/display/purpose feed declared source guidance and no hidden receiving-skill sentence is appended

#### Scenario: No undeclared completion
- **WHEN** a healthy selected source renders
- **THEN** no undeclared completion or reminder follows it


### Requirement: Routing and command relationships are declared

The family SHALL map named finite validated mechanical outcomes to action IDs/
variants and declare possible semantic outgoing command/action edges. Incoming
views SHALL derive from those routes/edges. Mechanical selection SHALL not certify
intent/approval/progress/admission. Invalid/unknown state cannot fall through to
healthy action. Validation failure precedes healthy routing, branch drift precedes
recorded-mode reuse, and successful establishment selects after-establishment.
Reading an action executes no edge and grants no permission.

#### Scenario: Branch route precedence
- **WHEN** valid same-binding state has branch drift
- **THEN** qualifier requires guarded reset before destination classification; no healthy mode reuse

#### Scenario: Establishment route precedence
- **WHEN** complete validated state actually persists
- **THEN** after-establishment is returned rather than ordinary healthy continuation

#### Scenario: Absent state and invalid state differ
- **WHEN** one result is absent and another is invalid
- **THEN** absent selects acquisition while invalid selects truthful recovery

#### Scenario: DIRECT semantic scope question
- **WHEN** added DIRECT scope is not a mode change
- **THEN** scope qualification has no automatic reset edge


### Requirement: Parameterization preserves the decision contract

Actions MAY use typed factual scalars and declared finite source sections.
Runtime selectors SHALL use validated actual state/result. Unknown, missing,
unsafe or contradictory combinations SHALL fail closed. Parameters SHALL NOT
carry arbitrary replacement instructions, authority, caller-selected state/action,
inferred restoration or workflow progress. A new action requires a materially
different decision/effect contract, not wording or target identity alone.

#### Scenario: Target values share instructions
- **WHEN** different validated target identities use the same mode and entry kind
- **THEN** the same action renders actual values without another action definition

#### Scenario: Governed entry variants
- **WHEN** validated governed entry is null or non-null
- **THEN** only the declared discussion or entry section is selected

#### Scenario: Untrusted restoration override
- **WHEN** a caller supplies restoration/current-workflow/action override
- **THEN** strict input rejects it and cannot bypass initial admission

#### Scenario: Unknown variant refuses
- **WHEN** selector is unsupported or contradicts validated state
- **THEN** rendering fails closed rather than permissive fallback


### Requirement: Session effects are explicit and truthful

Every operation SHALL declare relevant state surfaces, reads/writes/guards,
field changes, no-op, failure boundary and implementation locators. Effects SHALL
conform: retrieval never writes accepted frame/provenance; reset clears only under
guard and no-op absent/empty without drift preserves absence/generation; establish
requires empty complete input; note refresh is separate. Snapshot writes only
historical projection. Catalog/header/footer create no session state. Accepted
record/note writes remain individually atomic, not a multi-file transaction.
Partial-success recovery SHALL preserve actual successful state, never rollback.

#### Scenario: Empty reset has no write
- **WHEN** state is already absent/empty without branch adoption
- **THEN** reset preserves accepted generation/absence and creates no bookkeeping record

#### Scenario: Actual reset advances generation
- **WHEN** nonempty accepted state is guarded-cleared
- **THEN** state becomes null and generation advances; note refresh remains a separate effect

#### Scenario: Pre-write refusal
- **WHEN** establishment fails before accepted-state write
- **THEN** accepted bytes are unchanged and recovery reports only qualified knowledge

#### Scenario: Post-write failure
- **WHEN** state persists before note/context/output failure
- **THEN** known cleared or established recovery reports partial success without rollback or replay

#### Scenario: Catalog is pure
- **WHEN** family or action catalog is inspected
- **THEN** no session directory/lock/record/note is created or replaced


### Requirement: Stable session rules and valid sources

Supported active sessions SHALL use stable canonical Governance/action rules.
This correction SHALL NOT introduce semantic hot reload, per-section invalidation
or persistent source-version management. Safe unique source/anchor locators SHALL
remain resolvable. Existing opaque sourceIdentity schema/equality guard MAY remain
with bounded mechanical/family/procedure and whole canonical rule files; it is
compatibility integrity, not live-update orchestration. Binding, branch, state
generation and relevant target-evidence safeguards SHALL remain effective.

#### Scenario: Qualification source is real
- **WHEN** healthy action supplies a fuller qualification locator
- **THEN** it resolves to a different complete source without circular pointer or extra confirmation requirement

#### Scenario: Operational context still changes
- **WHEN** branch or accepted generation differs at a guarded command
- **THEN** the stale decision refuses despite stable rules

#### Scenario: Integrity does not enlarge output
- **WHEN** a whole canonical file participates in the bounded digest
- **THEN** its bodies are not rendered merely because they were hashed


### Requirement: Proportional delivery and proof

Implementation SHALL remain a finite Governance extension of existing command,
loader/sources/facts/storage. A generic engine, unrelated migration or new private
state architecture dependency SHALL stop that portion for separate disposition
without abandoning useful bounded work. Evidence SHALL distinguish actual bytes,
estimated tokenization, fixture output, semantic observation and Human Acceptance.
Structural tests SHALL NOT alone prove model understanding; required residual
semantic decisions need actual applicable separately authorized observations.

#### Scenario: General engine dependency
- **WHEN** a required implementation choice would need arbitrary expression/graph execution or persistent workflow/version state
- **THEN** stop that expansion, state exact dependency and completed bounded work, and return separate scope

#### Scenario: Draft output measurements
- **WHEN** literal proposed instructions are measured
- **THEN** record draft bytes and provenance without claiming implemented tokens, billing or semantic reliability

#### Scenario: Residual semantic proof
- **WHEN** deterministic routing/source checks pass but boundary recognition lacks applicable real-agent evidence
- **THEN** the claim remains open until its smallest separately authorized observation
