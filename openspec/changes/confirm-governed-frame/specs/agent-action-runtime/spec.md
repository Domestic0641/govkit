## Purpose

Provide one bounded, owner-readable runtime contract for assembling semantic agent work, retaining qualified session context, associating governed commits, and rendering truthful owner-facing state.

## ADDED Requirements

### Requirement: Stage 1 shows the exact accepted frame

The ordinary Stage 1 view SHALL include the complete accepted semantic frame
used as its inheritance candidate. It SHALL preserve every semantic value,
restriction, condition, return, empty value, and provenance entry and SHALL NOT
substitute a digest, generated paraphrase, summary record, footer
reconstruction, or truncated authority. Stored mechanical metadata and repeated
observation envelopes need not be default reading solely because they exist.

#### Scenario: Complete restricted frame is retrieved
- **WHEN** the accepted frame contains target, current action, negative scope restrictions, prospective conditions and provenance
- **THEN** Stage 1 presents the exact stored `record.frame` in canonical order without a second semantic summary source

### Requirement: Canonical rules and separate Markdown procedures drive assembly

The action SHALL reference separate contained Markdown procedure sources for
Stage 1 and Stage 2 and bounded canonical shared frame/routing rule units. Its
finite YAML declaration SHALL select sources; each stage's single Markdown
source SHALL own its complete procedure and visible order. Each instruction
SHALL have one title and exactly three main sections: Procedure, Facts, Rules.
Procedure SHALL use numbered steps with short sub-bullets referencing facts,
rules, and useful scenarios, and SHALL include submission and handoff. Each
step SHALL state its action or decision and necessary result, condition, or
stop. Meaningful subsections MAY be used when length warrants them without
adding another main section or repeating subheadings under every step.
YAML procedure prose, competing ordering controls, separate template copies,
and renderer-authored instruction copies SHALL be removed. Each required unit
SHALL occur once with source identity; missing,
duplicate, unknown, or supported-but-wrong substitutions SHALL fail validation.
Action YAML SHALL remain declarative and SHALL NOT provide expressions,
loops, imports, executable content, or a general template language.

#### Scenario: Markdown placement changes
- **WHEN** a maintainer moves a valid insertion point within a stage's Markdown source while preserving Procedure, Facts, Rules
- **THEN** the complete rendered instruction follows that placement without a competing YAML order or renderer-authored procedure

#### Scenario: Instruction is read from beginning to end
- **WHEN** either stage produces its ordinary instruction
- **THEN** it has one title and Procedure, Facts, Rules as its three main sections, with submission and handoff in the numbered procedure

#### Scenario: Required semantic unit is substituted
- **WHEN** a supported but incorrect rule unit replaces a required frame or routing unit
- **THEN** independent coverage validation rejects the action before a request is issued

### Requirement: One issued reference binds semantic judgment

Normal judgment input SHALL identify one opaque CLI-issued request reference
and the required semantic choice, rationale, and section values. The runtime
SHALL resolve the request within the current private binding and verify its
stage/action, source revision, workspace/session binding, observations,
qualification contract, rules, procedures, presentation, schemas, and exact
preserved body. It SHALL NOT require the agent to retranscribe the mechanical
descriptor, revision, paths, manifests, or digests. Foreign, unissued,
tampered, stale, incompatible, or compare-and-swap-losing requests SHALL NOT
overwrite accepted state.

#### Scenario: One-reference submission is valid
- **WHEN** the agent submits the issued request reference and a schema-valid semantic judgment while all bound context remains current
- **THEN** the runtime resolves and verifies the mechanical context internally and processes the judgment once

#### Scenario: Same reference carries a different payload
- **WHEN** an accepted request reference is replayed with changed decision, rationale, or section content
- **THEN** the runtime refuses to treat it as the exact historical retry and does not advance state

### Requirement: Stage 2 assembles sections without duplicated mechanics

For BUILD/CHANGE, Stage 2 SHALL require exactly one `retain`, `replace`, or
`unresolved` decision for `target`, `currentAction`, and `authority`. Retain
requires current applicability; replace supplies the complete section;
consequential unresolved meaning prevents reliance. The runtime SHALL assemble
the complete frame from the verified predecessor and decisions, derive scope
and sequence from authority, preserve unchanged qualified projections/status,
and request only genuinely non-derivable semantic compatibility or status
changes. Omission SHALL NOT silently clear or retain meaning.

#### Scenario: Changed projection is omitted
- **WHEN** a semantic lifecycle/checkpoint projection must change but the required non-derivable judgment is absent
- **THEN** the runtime returns an unresolved result rather than defaulting the projection

### Requirement: Either confirmation stage may return no-frame OPERATE

Stage 1 or Stage 2 MAY conclude that the request is ordinary use of an accepted
capability. The result SHALL include a brief visible rationale and SHALL NOT
create or advance an accepted development frame, snapshot, fake lifecycle gate,
or synthetic audit event. A Stage 2 OPERATE branch SHALL NOT require three fake
section decisions. The runtime SHALL avoid unnecessary development-only
collection before this optional result where its existing dispatch boundary
can do so safely. Operational permission and safety remain external inputs;
the result grants nothing.

#### Scenario: Stage 2 discovers a pure operation
- **WHEN** deeper inspection establishes that the request uses an accepted capability without changing its contract
- **THEN** the runtime returns a discriminated no-frame OPERATE result with rationale and preserves the accepted development record and snapshot unchanged

The governed-work full-Governance fallback takes precedence while the affected
mechanism is being changed or remains untrusted. Required CLI invocation,
rendering and snapshot use below describe the trusted normal path; the fallback
uses reliable governing sources and existing workflow records directly.

### Requirement: Validate the exact checkpoint frame

The runtime and its delivery workflow SHALL satisfy the following contract (ER-01):
Reconstruct authority from the owner direction and canonical records; reject invalid snapshots before commit and verify the exact committed blob. Never repair an `authorizedEffect` value by guessing authority.

#### Scenario: ER-01 correction is verified
- **WHEN** a supplied snapshot contains an unsupported `authorizedEffect`
- **THEN** checkpoint validation refuses it before commit and reports the invalid field

### Requirement: Preserve YAML meaning

The runtime and its delivery workflow SHALL satisfy the following contract (ER-02):
Round-trip empty arrays, empty objects, null, quoted colons, escapes, Unicode and nested values without changing types or meaning. Reject unsupported syntax and validate serialized-and-reparsed snapshots.

#### Scenario: ER-02 correction is verified
- **WHEN** a valid snapshot contains empty arrays and a quoted colon-bearing provenance string
- **THEN** serialization and parsing preserve the exact types and values

### Requirement: Bind judgments to issued packets

The runtime and its delivery workflow SHALL satisfy the one-issued-reference
contract above (ER-03), resolving and verifying all mechanical packet identity
inside the current private session binding and rejecting self-consistent but
unissued or foreign requests.

#### Scenario: ER-03 correction is verified
- **WHEN** a caller submits a self-consistent descriptor for a file not issued to this session
- **THEN** submission rejects it without changing the accepted revision

### Requirement: Return useful unresolved results

The runtime and its delivery workflow SHALL satisfy the following contract (ER-07):
Return a typed non-admitted result with section, reason, exact owner decision, permitted read-only continuation and unchanged accepted revision. Reject admitted or active actions with an absent or unresolved `authorizedEffect`; validate typed reasons and prevent unresolved inheritance.

#### Scenario: ER-07 correction is verified
- **WHEN** authority is unresolved or an admitted action declares an unresolved `authorizedEffect`
- **THEN** the result is non-admitted and identifies the missing decision while preserving the prior revision

### Requirement: Interpret intent once

The runtime and its delivery workflow SHALL satisfy the following contract (ER-08):
Interpret current input once in context and record consequential effects on authority and the frame: grant, confirm, narrow, redirect, pause or revoke. Non-authorizing information grants no permission but may require a stop. Mixed messages may have multiple effects. Routing belongs to this judgment; no separate classifier, mandatory message label or ordinary-operation submission is required. Preserve existing safeguards and consumer compatibility without a broad category migration. Validate actual submitted frame decisions, not a new taxonomy of user messages.

#### Scenario: ER-08 correction is verified
- **WHEN** the request is OPERATE or contains no proposed action
- **THEN** existing permission and safety rules apply without a mandatory classification submission or creating a development frame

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

### Requirement: Separate historical recovery from current qualification

The runtime and its delivery workflow SHALL satisfy the following contract (ER-11):
Label exact retry/recovery as historical. Require fresh qualification for present reliance and fresh observations for current footer, including dirt. Derive safe projection fields and explicitly reconsider affected semantic projections. Validate action/authorization consistency from the record.

#### Scenario: ER-11 correction is verified
- **WHEN** the agent recovers an accepted result after HEAD or worktree dirt changes
- **THEN** recovery labels the original result historical and current control return uses fresh observations

### Requirement: Deliver one followable journey

The runtime and its delivery workflow SHALL satisfy the following contract (ER-12):
Replace contradictory operational guidance with one current guide and executable complete input examples. Reference facts by stable IDs and show canonical consumers. Preserve exact before/after passages and observe all public inputs/outputs, steering, failures, recovery and header/footer placement.

#### Scenario: ER-12 correction is verified
- **WHEN** an agent follows the current guide from retrieval through control return
- **THEN** the documented example is valid and every required visible input, output and conditional source retrieval is accounted for

### Requirement: Correct completion evidence

The runtime and its delivery workflow SHALL satisfy the following contract (ER-13):
Reconcile every task and AE1–AE5 with current scoped evidence; reopen unfinished or contradicted obligations and explicitly supersede older transport/inheritance claims. Preserve unaffected evidence and keep HA1–HA3 pending.

#### Scenario: ER-13 correction is verified
- **WHEN** a counterexample contradicts a previously checked task
- **THEN** the completion claim is reopened and affected proof is marked contradicted or superseded rather than reused as a pass

### Requirement: Packet transport is file-only and mechanically verified

The runtime SHALL atomically store every complete Stage 2 instruction packet in
the private bound session directory and SHALL issue one opaque request reference
only after binding its safe path, encoded byte count, SHA-256 digest, ordered
section manifest, unique completion marker, and complete mechanical context.
Before accepting a judgment, it SHALL resolve and verify those properties
internally. It SHALL NOT require the agent to retranscribe the descriptor,
decide whether command output was complete, or satisfy a direct-output size
threshold.

#### Scenario: Stage 2 packet is read intact
- **WHEN** requalification creates a complete packet and the agent submits a judgment naming its issued request reference
- **THEN** the runtime verifies path, bytes, digest, manifest, marker, binding, and revision before semantic validation

#### Scenario: Stage 2 packet file or descriptor differs
- **WHEN** any descriptor property or packet byte differs from the preserved copy
- **THEN** the runtime refuses submission without changing the accepted record and returns the exact recovery action

### Requirement: Confirmation uses compact inheritance then conditional full requalification

The runtime SHALL first compare current observations with the observations
stored in the accepted record and issue a compact Stage 1 inheritance check.
The CLI SHALL verify the complete observation baseline mechanically but expose
the complete previous governed frame, a compact semantic view of the key prior
and current facts that materially support inheritance, changed observations,
binding agreement, and action-specific guidance describing which frame
decision each displayed fact can and cannot support. Raw suppliers, timestamps,
definition hashes, freshness metadata, dependencies, complete observation
objects and integrity-only digests SHALL remain available through structured or
technical verification material without interrupting the ordinary reasoning
path. The agent SHALL compare the newest owner message, previous frame and
displayed evidence and return `inherit` or `requalify`, route an already-
legitimate successor to its receiving entry contract, or conclude no-frame
OPERATE when that classification is established.

An `inherit` decision SHALL be bound to the accepted revision, compact-packet
digest, current observation-set digest, and session binding, and SHALL require
a current applicability rationale. The runtime SHALL carry the complete prior
frame forward only when those bindings remain valid. A finite action-owned set
of categorical mechanical conditions—including a missing or unusable accepted
record or baseline, repository/worktree/session binding mismatch,
qualification/action/rule/schema identity mismatch, or mechanical target
identity conflict—SHALL issue the full Stage 2 packet or existing bounded safe
stop without asking the agent for an inheritance decision. No unchanged fact
set SHALL imply inheritance; absent such a categorical condition, the agent
still judges the newest owner message semantically.

Entering Stage 2 means that Stage 1 could not safely retain the development
frame or requested deeper qualification; it does not irrevocably establish
BUILD/CHANGE. Stage 2 SHALL state the task and authority boundary first, then
interpret the newest owner message under the shared routing rule. If that
interpretation establishes ordinary use of an accepted capability without a
contract change, Stage 2 SHALL return the no-frame OPERATE result. Otherwise it
SHALL qualify BUILD/CHANGE in this order: target determination, current-action
determination, authority determination, whole-frame reconciliation, and
submission. Each step SHALL reference the facts and rules it needs. Facts and
Rules SHALL each supply the relevant content once rather than repeating it
beside every consuming step. Stage 2 MAY return the discriminated no-frame
OPERATE result but SHALL keep no-action questions and mixed consequential
messages distinct. For BUILD/CHANGE, Stage 2 SHALL require exactly one `retain`, `replace`,
or `unresolved` decision for every declared frame section. It SHALL copy a
retained value only with a fresh applicability rationale, accept a replacement
only when the complete section is valid, reject omitted or duplicate decisions,
and assemble the resulting whole frame mechanically. Consequential unresolved
meaning SHALL prevent admission.

#### Scenario: Unchanged observations permit compact inheritance
- **WHEN** the CLI verifies the accepted observation baseline and no observation or binding relevant to inheritance changed
- **THEN** Stage 1 shows the complete previous frame and compact key factual basis, omits raw unchanged observation envelopes and full requalification instructions, and asks for the applicable `inherit`, `requalify`, or no-frame `operate` result without activating a successor

#### Scenario: Changed observations are reported as deltas
- **WHEN** one or more observations change value, presence, failure state, freshness eligibility, or definition identity
- **THEN** Stage 1 shows those deltas with the complete previous frame and compact key factual basis, omits unrelated raw observation envelopes, and leaves semantic consequence to the agent judgment

#### Scenario: Agent inherits the complete frame
- **WHEN** the agent selects `inherit` with a current rationale against the exact revision, compact packet, observation digest, and binding
- **THEN** the runtime carries the prior frame forward without loading or requiring the full Stage 2 packet

#### Scenario: Requalification is selected or mechanically required
- **WHEN** the agent selects `requalify` or a declared categorical mechanical condition makes inheritance impossible
- **THEN** the runtime changes no accepted state and returns the complete Stage 2 requalification material or its existing safe stop without requiring a redundant inheritance judgment for the categorical condition

#### Scenario: Owner input changes meaning while facts remain unchanged
- **WHEN** current observations match the accepted baseline but the newest owner message may change target, current action, or authority
- **THEN** Stage 1 still requires the agent to compare that message with the complete previous frame and choose `inherit` or `requalify`

#### Scenario: Any Stage 2 section is omitted or consequentially unresolved
- **WHEN** a required Stage 2 section has no decision or its unresolved meaning can affect consequential work
- **THEN** the runtime refuses admission and preserves the unresolved owner decision

### Requirement: Agent output separates readable content from structured interchange

The CLI SHALL generate model-facing Markdown and schema-validated structured
output from one typed semantic result. Default agent output SHALL lead with the
decision, use native Markdown for instructions, and SHALL NOT encode long
instructional prose as JSON string values. An explicit `--json` representation
MAY expose the compact structured equivalent for automation. Judgment input
MAY remain compact JSON or exact flags where strict validation is useful.

The no-change Stage 1 representation SHALL omit full Governance, complete
schemas, raw complete observation envelopes, and repeated mechanical record
envelopes while always showing the complete semantic `record.frame`. Measured
size is evidence, not a truncation limit. Retry and recovery SHALL
identify byte-identical accepted material by revision and digest rather than
repeat it in the agent-readable view. Structured and Markdown views SHALL agree
on every value that can change the decision.

#### Scenario: Default output is readable and compact
- **WHEN** the agent requests an ordinary Stage 1 inheritance check
- **THEN** it receives native Markdown containing the complete decision-relevant result without JSON-escaped instructional prose

#### Scenario: Automation requests structured output
- **WHEN** the caller selects the supported structured-output option
- **THEN** the CLI returns a schema-valid compact representation with the same decision-bearing values as the Markdown view

#### Scenario: Retry reuses an unchanged accepted record
- **WHEN** retry or recovery refers to a byte-identical accepted record
- **THEN** agent-readable output names its revision and digest once instead of serializing the record again

### Requirement: Owner-readable YAML definitions drive context assembly

The kit SHALL define the supported frame-confirmation action, canonical-rule
catalog, and shared fact catalog in human-readable YAML. The action SHALL have a
stable action identity, purpose, permitted effects, named fact and canonical
rule references, selected Markdown composition source, input contract, result contract,
and failure boundary. Runtime code SHALL assemble the action from that
definition, SHALL reject unknown or unsafe references, and SHALL NOT treat the
YAML as executable shell or a general expression language.

#### Scenario: Supported action is assembled
- **WHEN** the agent requests Stage 1 of the admitted frame-confirmation action
- **THEN** the runtime resolves the compact contract and selected observation comparison without including full canonical rule text

#### Scenario: Full action context is assembled conditionally
- **WHEN** the agent or runtime requires Stage 2 requalification
- **THEN** the runtime resolves every named supplier and applicable canonical rule source and returns the complete ordered context with source identities and limitations

#### Scenario: Owner inspects definitions
- **WHEN** an owner reviews the action, rule, fact, or committed-frame definition
- **THEN** each owner-maintained source uses readable YAML and the committed snapshot is rendered as readable YAML rather than JSON syntax

#### Scenario: Action definition contains an unknown reference
- **WHEN** the YAML names an unregistered fact, rule, unsafe path, or unsupported effect
- **THEN** assembly fails closed without running the action or falling through to another action

### Requirement: Live continuity preserves frame, result, and session-status boundaries

The supported adapter SHALL retain a versioned session record containing or
referencing the current governed frame, observation bindings, a compatibility
projection, and session status. The frame SHALL keep its target, current action,
and authority distinct from observations and session status. The target SHALL
own its optional qualified roadmap relationship. Authority SHALL use
`authorizedEffect` for the current action and SHALL be the sole owner of
prospective `authorizedSequence` entries,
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
- **THEN** it selects Stage 1 `inherit` with a current applicability rationale and the runtime carries the complete prior frame forward without loading Stage 2

#### Scenario: A semantic section changes
- **WHEN** requalification changes authority or another semantic frame section
- **THEN** the agent replaces that complete affected section and the runtime constructs and validates one complete resulting frame without permissive deep merge or omission-based inheritance

#### Scenario: Owner intent is materially uncertain
- **WHEN** unresolved ambiguity could change current permission, scope, sequence, condition, exclusion, or required return
- **THEN** the agent marks authority unresolved and asks the owner directly before consequential work

#### Scenario: Authority is narrowed
- **WHEN** the agent determines that current owner input pauses, narrows, redirects, or revokes prior authority
- **THEN** the next accepted revision preserves that effect in frame authority and does not represent it only as session status

#### Scenario: Target relationship requires requalification
- **WHEN** the target changes or its roadmap relationship becomes uncertain
- **THEN** the agent requalifies the target as a whole rather than writing an independent relationship section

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
- **WHEN** the agent supplies the current revision, context identity, inherited outcome, and a retain decision with current rationale for every core section
- **THEN** the runtime reuses the exact prior frame, constructs one complete record, and returns the accepted revision without requiring the frame to be copied

#### Scenario: Submission is invalid
- **WHEN** the submitted judgment is incomplete, stale, contradictory, or cannot produce a complete valid frame
- **THEN** the command returns a field-specific failure without replacing the prior record

#### Scenario: Accepted submission response is truncated
- **WHEN** a valid submission is stored but the agent cannot observe the complete success response
- **THEN** the agent uses the early accepted-revision recovery instruction to obtain and verify the same canonical record and deterministic rendering without applying the judgment again

### Requirement: Complete packet content is action-owned, template-shaped, and file-backed

One inert Markdown source per stage SHALL own the complete agent instruction,
including its title, Procedure / Facts / Rules structure, ordered steps,
authority boundary, stops, supporting content, and submission/handoff. Each
source SHALL use only a finite runtime-known set
of named insertion anchors and SHALL NOT support expressions, loops, arbitrary
conditionals, executable Markdown or general-purpose templating.

The YAML action definition SHALL remain finite and declarative. It SHALL select
the stage sources, facts, canonical rules, schemas, decision modes, permitted
effects, failure route, and supported applicability/requalification conditions.
Any retained insertion declarations SHALL validate Markdown placement without
creating a second source of procedure prose or visible order. Fact
definitions SHALL own their reusable labels, purposes/limitations, and finite
presentation identities and SHALL NOT acquire competing action-specific
target/action/authority formatting. Canonical rule text SHALL remain owned by its
existing source, appear once under Rules when relevant, and be referenced
from the steps that use it. Facts SHALL show the exact accepted frame once,
separately from historical checkpoint evidence. Selected unchanged values SHALL
appear once; changed values SHALL show before/after without duplicate key-fact
and delta presentations. Missing, unknown, failed, conflicting, or stale
evidence SHALL remain explicit.

The runtime SHALL reject unknown, duplicate, missing or unresolved anchors,
unsupported mappings and undeclared automatic conditions. It SHALL preserve
source identity, applicability and digest, bind the fully resolved template and
technical material into existing packet identity, and write complete Stage 2
content only through the existing private file transport. Detailed packet
metadata, raw observations, supplier material and schema closure SHALL remain
accessible outside the ordinary instruction through the existing private
request or explicit structured diagnostic view. Complete mechanical verification
SHALL remain mandatory. Failures or limitations needed for judgment SHALL stay
visible in Facts; diagnostic separation SHALL NOT hide them. The runtime
SHALL NOT add a semantic pre-confirmation router, generic invalidation engine,
dependency graph, rule DSL or second rule corpus.

#### Scenario: YAML packet definition is assembled
- **WHEN** retrieval loads a valid action definition
- **THEN** the selected template resolves every declared anchor exactly once, places selected facts under Facts and applicable verified rule text under Rules, referenced by the numbered procedure, and ends with the completion marker

#### Scenario: Template contract is incomplete or unsafe
- **WHEN** a selected template or action mapping contains an unknown, duplicate, missing, unresolved or unsupported anchor or condition
- **THEN** assembly fails closed before issuing a decision packet or changing accepted state

#### Scenario: Conditional rule does not apply
- **WHEN** retrieval establishes that a declared conditional rule is not triggered
- **THEN** ordinary Rules omits its body while verification retains the selection basis

#### Scenario: Conditional rule applies or remains uncertain
- **WHEN** a rule is needed or its applicability cannot yet be established
- **THEN** the instruction supplies the needed rule once with its condition, or preserves the uncertainty and requires the applicable source before consequential reliance

#### Scenario: Diagnostics remain accessible
- **WHEN** an agent inspects the ordinary instruction and then requests its diagnostic material
- **THEN** ordinary reading contains no full-record, internal-action, schema, or integrity dump, while the diagnostic route exposes complete bound verification material

#### Scenario: Rule applicability changes after packet issue
- **WHEN** a selected rule's applicability condition changes without changing its text, path, or anchors
- **THEN** the packet identity changes and submission under the earlier identity is refused as stale

### Requirement: The supported session preserves an inspectable diagnostic trace

The supported path SHALL use persisted Codex-through-Paseo session items and
the exact assembled packet and judgment files to cover the reconstructable
invocation journey. Evidence SHALL state gaps and truncation explicitly and
SHALL NOT add an OSGK event trace, raw prompt, transcript, authority store, or
model-receipt claim.

#### Scenario: Owner inspects one supported session
- **WHEN** the owner inspects stored harness items and the exact exchanged action files
- **THEN** the owner can reconstruct each available CLI invocation, consumed input, returned output or error, and exit outcome, with gaps and truncation stated explicitly and no duplicate trace created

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
write one project-root governed-frame snapshot containing the transitional
snapshot schema and exact session-local frame used for the checkpoint, include
that exact file in the scoped
commit, and verify its blob from the resulting commit tree. The snapshot SHALL
NOT embed the unknown SHA of its containing commit. The process SHALL preserve
the difference among an unverified inherited file, a verified governed
checkpoint, independent review, and owner acceptance.

#### Scenario: Governed checkpoint succeeds
- **WHEN** an authorized workflow supplies its confirmed frame, creates its scoped commit, and verifies the resulting frame blob
- **THEN** later inspection can reconstruct the frame associated with those committed effects without relabeling it as the next action's frame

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

### Requirement: Expose finite reusable action interfaces

The runtime SHALL provide documented finite registration and validation
interfaces for action definitions, canonical rules, facts, structured CLI
inputs and outputs, and action-declared governed records. Shared code SHALL
dispatch by registered action identity rather than require
`governance.confirm-frame`; each action SHALL own its schemas, selected facts
and rules, permitted effects, semantic validation, and rendering.

#### Scenario: A later action reuses the foundation

- **WHEN** a disposable registered action selects existing rules and facts and adds one registered fact
- **THEN** the shared loader, input/output boundary, and validation execute it without modifying frame-confirmation internals or shipping another lifecycle action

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

### Requirement: Final frame contract is session-local action context

The Item 1 contract SHALL define a governed frame containing only a schema identity, a target
with its optional qualified roadmap relationship, the current action, and
authority. Authority SHALL use `authorizedEffect` for the current action,
`scope` for its bounded effects, `authorizedSequence` only for prospectively
authorized later actions, and concise authority provenance. Completed actions,
changed-file attribution, historical milestones, generic validity dependencies,
and receipt-like provenance SHALL NOT appear in the live frame.

#### Scenario: Minimal qualified frame is accepted
- **WHEN** the agent submits a target-owned roadmap relationship, current action, `authorizedEffect`, scope, prospective `authorizedSequence`, and authority provenance
- **THEN** the runtime validates the frame without requiring independent relationships, validity dependencies, historical actions, or contribution records

#### Scenario: Historical content is rejected
- **WHEN** a frame or snapshot supplies contribution records, completed actions, a generic validity bag, or an independently mutable roadmap relationship
- **THEN** the runtime rejects that content rather than preserving it as compatibility or receipt data

### Requirement: Project snapshot is a transitional checkpoint projection

For Item 1, `.osgk/governed-frame.yaml` SHALL be documented and validated as a
transitional projection containing its snapshot schema and the exact
session-local frame used for the governed checkpoint experiment. It SHALL be
included in the scoped commit and verified byte-for-byte from the resulting Git
tree. It SHALL NOT claim to record the complete governed-action history of the
commit or define a permanent receipt architecture.

#### Scenario: Transitional association succeeds
- **WHEN** a governed checkpoint writes the exact qualified frame, commits the scoped snapshot, and verifies its committed blob
- **THEN** later inspection can associate that frame with the checkpoint without inferring action history, review, acceptance, or receipt provenance

### Requirement: Safety is invocation-scoped and cannot self-approve

The common dispatcher SHALL accept an explicit `--safety` invocation that
bypasses candidate stored-frame, result, and renderer reliance and returns a
minimal instruction naming the qualified Markdown fallback. An action MAY
declare one optional fallback. The resolver SHALL validate containment,
Markdown type, ordinary non-link file status, and readability, but SHALL NOT
certify authority. Persistent project safety modes and restoration
configuration SHALL NOT be required. When the dispatcher or resolver is under
development, the agent SHALL bypass it and read the known reliable source
directly. A safety invocation SHALL never fall through to the normal candidate
action. When the action declares no fallback, the declared fallback is missing
or mechanically invalid, or Governance has not qualified it as the applicable
last reliable source, the dispatcher SHALL return a bounded
`safety-fallback-unavailable` result and require direct consultation of the root
or last-reliable source, or stop.

#### Scenario: Safety bypass supplies no authority
- **WHEN** safety is requested for an action under development
- **THEN** the candidate governance result is bypassed, the fallback instruction is returned, and success grants no authority

#### Scenario: No qualified usable fallback exists
- **WHEN** safety is requested and no declared readable fallback is both mechanically usable and qualified by Governance
- **THEN** the dispatcher returns `safety-fallback-unavailable`, never invokes the normal candidate action, and directs consultation of the root or last-reliable source or stops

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
owner input, action-type conclusion, retrieve command and descriptor, complete
packet, governing reads, annotations, judgment and submit command, complete
result, rendered header and client placement, checkpoint and snapshot,
committed-blob verification, footer, retry, recovery, and relevant stale and
target-mismatch behavior. It SHALL contain no hidden reasoning. `evidence.md`
SHALL summarize and link rather than duplicate it.

#### Scenario: Owner accepts without reading implementation code
- **WHEN** the owner opens the canonical journey artifact
- **THEN** the complete supported journey and evidence classifications are inspectable without reading implementation code
