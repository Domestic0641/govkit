## Purpose

Provide bounded per-turn confirmation using private session action results and fresh agent judgment, with one shared serving path, truthful effects and qualified Pi-through-Paseo identity, while canonical workflows own authority and lifecycle evidence.

## ADDED Requirements

### Requirement: Current working state has a strict four-mode union

A successfully resolved agent determination SHALL contain exactly governed, operate, direct or read-only workingMode with CLI-owned semantic schema. GOVERNED alone SHALL contain the strict target/authorized-entry/provenance frame; non-governed payloads SHALL reject frame, scope, target, task and authority fields. Modes are descriptions, not effect permission. Changed meaning SHALL be recorded as a new determination; there SHALL be no reset/clear operation, cleared semantic state or automatic restoration. Missing history, unanswered confirmation and interrupted invocation SHALL be knowledge conditions, not a fifth mode.

#### Scenario: Each mode can be initially established
- **WHEN** authentic direction and independent gates qualify a mode
- **THEN** submission records a complete GOVERNED frame or only the non-governed semantic mode

#### Scenario: Illegal non-governed frame or scope
- **WHEN** non-governed input carries arbitrary authority or scope
- **THEN** validation refuses and records no successful determination

#### Scenario: Changed determination supersedes prior mode
- **WHEN** the owner qualifies departure from GOVERNED to OPERATE
- **THEN** a new non-governed determination supersedes the old result without reset or dormant frame

#### Scenario: Returning after departure
- **WHEN** the owner returns to a formerly governed target
- **THEN** new establishment uses still-applicable authentic grants and never revives revoked permission from history

### Requirement: The governed frame contains target and owner-authorized entry
The v5 frame SHALL contain only schema identity, exact governed target with required kind (`roadmap`, `improvement`, or `change`) and identity plus optional qualified roadmap relationship, and authority consisting of `authorizedEntry` and authentic provenance. `authorizedEntry` SHALL identify the authorized compatible workflow. Null or absent authorizedEntry SHALL be rejected; standalone discussion without workflow authorization SHALL use READ-ONLY. No legacy nullable compatibility is supported. It SHALL identify the workflow the owner authorized entering, not the current workflow phase. The frame SHALL contain no direct-work or standalone-documentation target or entry, free-text continuing grant, derived new/existing state, placement, current action, status, phase, sequence, directive, handoff, or `Next`. Facts, schema validity, stored bytes, and a branch candidate SHALL NOT grant permission. A receiving workflow SHALL apply its independent gate.

#### Scenario: Owner authorizes workflow entry
- **WHEN** the owner authorizes Change Initiate for target X
- **THEN** the frame records `kind = change`, identity X and `authorizedEntry = osgk-change-initiate` with owner provenance

#### Scenario: Discussion authorizes no lifecycle entry
- **WHEN** the owner requests only discussion of target X
- **THEN** standalone discussion uses READ-ONLY with no frame and does not admit a workflow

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

#### Scenario: Additional Governance approval supports the frame
- **WHEN** the user supplies additional approval needed for the selected mode, target or entry
- **THEN** the agent preserves relevant authentic direction and appends that actual approval to authority.provenance; CLI success and authored examples are not approval

### Requirement: Target acquisition enforces owner-entry compatibility without workflow admission
Governance SHALL derive target kind and new/existing state from current evidence and validate the owner-facing entry against one canonical table: roadmap permits Roadmap Develop; improvement permits Improvement Capture; new change permits Change Initiate; existing change permits Change Initiate, Plan Review, Change Execute, Change Review or Change Complete. Null entry SHALL be rejected; standalone discussion SHALL use READ-ONLY. No obsolete-state migration is supported. Change Update SHALL remain a workflow-internal correction successor. Direct work and standalone Manage Documentation SHALL remain non-frame paths. Governance SHALL NOT decide plan readiness or delivery status to determine semantic compatibility.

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
- **THEN** normal entry or the current pending-answer exception applies; after any required explicit departure approval new determination records DIRECT without a fake target, while informed current-request scope, declaration and qualified default placement govern the edit

#### Scenario: Standalone documentation outside the frame
- **WHEN** the owner requests standalone documentation outside a governed target
- **THEN** after any required approved departure, a new determination records DIRECT with no fake target and Manage Documentation applies its own admission and scope on qualified default placement; no fifth mode or documentation entry is stored

#### Scenario: Reviewer choice after automatic handoff
- **WHEN** automatic Plan Review asks the owner for a reviewer model after Change Initiate
- **THEN** the selection configures Review without amending the originating Change Initiate entry

### Requirement: Confirmation leaves immediate action to the agent and workflow
Confirmation SHALL NOT persist or require a transient `Next` frame field or store current workflow phase. Successful initial GOVERNED establishment SHALL render the shared selected-entry handoff required below; this is not arbitrary continuing-workflow next-action selection. The agent and applicable workflow SHALL use the newest request, confirmed target and authorized entry, active workflow state, and workflow contract to choose immediate actions. Governance's Entry routes table SHALL be the sole canonical non-null route inventory; target-kind compatibility SHALL remain independently validated. An entry SHALL NOT by itself admit a workflow or authorize its effects. A canonical automatic successor SHALL use its predecessor result and receiving gate under the unchanged originating frame. Reviewer-model or other workflow configuration SHALL NOT itself change entry authority.

#### Scenario: Discussion needs no lifecycle entry
- **WHEN** the owner asks a question about a BUILD/CHANGE target without requesting a lifecycle entry
- **THEN** standalone discussion uses READ-ONLY, while related ongoing work retains an applicable authorized entry; null entry is rejected rather than accepted as compatibility state

#### Scenario: Current workflow differs from authorized entry
- **WHEN** Change Initiate completes and canonically hands a valid result to Plan Review
- **THEN** Plan Review applies its own gate under the unchanged Change Initiate entry without authority mismatch or establishment solely for the handoff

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
partial-persistence recovery without storing workflow progress in the semantic frame.

#### Scenario: Every canonical route receives the shared handoff
- **WHEN** an initial or genuinely new GOVERNED destination with compatible non-null entry from the canonical Entry routes table is established successfully
- **THEN** the declared post-establishment procedure names the validated route/skill and conditionally instructs initial admission without granting readiness or effects

#### Scenario: Null entry has no lifecycle handoff
- **WHEN** legacy-compatible GOVERNED input has null authorizedEntry
- **THEN** rendering explicitly enters no lifecycle skill and continues discussion/inspection of the confirmed target only

#### Scenario: Selected route or skill is invalid
- **WHEN** the route is outside the canonical inventory or the skill file is missing, unsafe, linked or has mismatched frontmatter
- **THEN** establishment refuses with the specific recovery before accepting state and does not render a successful workflow handoff

#### Scenario: Initial handoff does not control every later phase
- **WHEN** a later canonical automatic workflow handoff differs from originating authorizedEntry
- **THEN** the receiver's independent gate applies under unchanged originating entry and no new initial establishment handoff is forced solely for that phase


#### Scenario: Identical frame establishment protects later continuation
- **WHEN** Execute entry has advanced through an authentic handoff to Review outside the frame, then fresh same-work establishment occurs for the same continuing work
- **THEN** rendered guidance explicitly resumes the applicable current workflow/gate and does not unconditionally instruct Execute restart; no persistent workflow/restoration/history field is added

#### Scenario: Confirmed state includes provenance before next action
- **WHEN** GOVERNED establishment or unchanged confirmation renders current state
- **THEN** mode, target, authorized workflow and concise provenance precede conditional entry/restoration or unchanged resume guidance, with workflow position separately owned

### Requirement: Per-turn confirmation and genuine native sessions preserve semantic judgment

For each new owner message the runtime SHALL serve applicable bounded confirmation context, except a reconstructable direct answer properly continuing unfinished frame confirmation without changed intent or unrelated direction. The agent SHALL interpret authentic current direction, restrictions and evidence to judge applicability or re-establishment. A verified native Pi resume in the same repository/worktree and matching active conversation branch MAY use matching history as context. New sessions, forks/tree branches, changed worktrees or unverified bindings SHALL establish their own determination. Old logs, tracked files and Phoenix SHALL NOT activate a frame. Authentic durable records MAY evidence an already sufficient grant; a new session SHALL NOT automatically force repetition of that grant.

#### Scenario: Matching genuine resume
- **WHEN** native session and active branch anchors and canonical repository/worktree are verified
- **THEN** bounded same-session prior results may supply context, with fresh agent judgment and independent gates

#### Scenario: New or forked context
- **WHEN** a session is new, forked, rewound, tree-switched or its binding is unverified
- **THEN** no former determination is activated and the context requires its own authentic establishment

#### Scenario: Durable grant is sufficient
- **WHEN** a new session can inspect an authentic unrevoked grant whose scope remains sufficient
- **THEN** the agent may use it as evidence while establishing, without asking again solely because the session is new

#### Scenario: Durable grant is absent or revoked
- **WHEN** a file or old result exists but authentic applicable authority is absent, revoked or insufficient
- **THEN** no record presence or content digest permits the effect

### Requirement: History is session context rather than authority

The supported harness adapter SHALL make bounded OSGK invocation/result records available as context on the current native session/branch. The generic action contract SHALL remain harness-neutral. Pi SHALL use its qualified extension custom-entry mechanism unless a concrete incompatibility is dispositioned by Stage 2; no separate OSGK store is selected. It SHALL NOT maintain a separate accepted-frame database, mutable current-state cache, observation note, semantic generation, cross-session registry or authority replay engine. On-demand projections SHALL distinguish submitted determinations from instructions, observations, errors and missing results. No repository, task or log status or content digest SHALL certify permission, applicability, execution, review or acceptance. Lookup SHALL use the latest relevant determination with later relevant uncertainty, not search backward past non-governed determinations for a GOVERNED frame.

#### Scenario: Later non-governed result
- **WHEN** GOVERNED is followed by a successful READ-ONLY determination
- **THEN** lookup presents READ-ONLY and cannot resurrect the old frame

#### Scenario: Unrelated action and incomplete relevant result
- **WHEN** an unrelated action and a later interrupted Governance call exist
- **THEN** unrelated action does not replace Governance context; incomplete relevant result remains uncertainty, not old permission

#### Scenario: Projection is requested
- **WHEN** a consumer requests relevant prior outcomes
- **THEN** the bounded projection is computed without writing a semantic cache or duplicating native transcripts

### Requirement: Ordinary healthy confirmation uses one actual invocation

An unchanged healthy continuation SHALL remain one normal command invocation producing requested-command, resolved-action and immediate-result metadata for native recording, with disclosed recording availability. There SHALL be no logging-only confirm/complete/acknowledge/result/receipt call on each turn. Absence of later establishment SHALL NOT prove inheritance, compliance, work or workflow completion. Initial or changed determinations MAY use separate preparation and submission; each actual invocation has its own result and separately disclosed recording status. After-establishment instructions SHALL be part of the submission result, not require another logging invocation. Direct clarification answers continuing unfinished confirmation SHALL NOT create synthetic invocations.

#### Scenario: Healthy continuation
- **WHEN** prior context is healthy and the agent judges current input unchanged
- **THEN** one served-instructions record is completed with semanticApplicability not-recorded and no claimed subsequent work

#### Scenario: Changed determination
- **WHEN** the agent prepares and submits a qualified new determination
- **THEN** two actual calls produce their immediate results and truthful native recording status and no second accepted-state write

#### Scenario: Pending clarification answer
- **WHEN** a direct answer properly continues unfinished confirmation
- **THEN** the same procedure continues without a synthetic record or automatic extra call

### Requirement: Reuse a finite declarative action foundation

One common runtime SHALL load finite safe definitions, validate supported input/result contracts, resolve declared facts/rules, render readable and structured results, assign local invocation identity and expose immediate outcomes to the supported adapter for contextual recording. Governance SHALL own finite selection policy, mode/frame semantics, payload validation and source-owned procedures. Instruction delivery SHALL NOT require a second Governance-owned serving engine. The existing public family MAY remain the front door; no public generic executor, dynamic plugin loader or executable YAML is required.

#### Scenario: Disposable alternate action
- **WHEN** a bounded test-only action uses the shared structural contract and renderer
- **THEN** it serves through the same loader/transport/record path without changing Governance policy or shipping another lifecycle action

#### Scenario: Unsafe definition
- **WHEN** a declaration has an unknown ID/schema/fact/rule, executable field or unsafe child path
- **THEN** validation refuses before operational effects

### Requirement: Invocation and pure rendering have distinct truthful effects

Pure rendering of supplied context SHALL have no operational effects. An ordinary invocation MAY read facts/history and write its private record; project-read-only effect does not make it wholly read-only. Result effects SHALL identify actual writes/reads/partial outcomes, separately from permitted effects and later agent actions. Catalog and owner preview SHALL have no session-directory/history/lock/model/network/project effects.

#### Scenario: READ-ONLY context is served
- **WHEN** an operational invocation serves READ-ONLY instructions
- **THEN** actual private history IO is disclosed without claiming project mutation or semantic authority

#### Scenario: Pure catalog or preview
- **WHEN** an owner inspects definitions or renders supplied synthetic context
- **THEN** only source reads/pure rendering occur and no operational storage/lock is created

#### Scenario: Partial effect
- **WHEN** native entry append throws after partial IO
- **THEN** the result reports actual partial IO and unknown history availability separately from a valid current semantic result, not permitted effects as accomplished work

### Requirement: Session history is bounded safe and sequential

The supported adapter SHALL use Pi custom entries with native IDs/parent ordering
under sequential invocation. It SHALL append only bounded declared OSGK data and
retrieve only OSGK custom entries from the active branch, not arbitrary native
transcript bodies. Each serialized entry and relevant projection SHALL be at most
64 KiB. An oversize or incomplete projection SHALL be disclosed as unusable, not
silently truncated into complete context. Pi SHALL own persistence/session lifetime;
OSGK SHALL NOT add history expiry, aggregate quotas, cleanup locks or a second
session file without a separately dispositioned concrete native gap. The retired
confirmFrameAudit/OSGK_CONFIRM_FRAME_AUDIT facility SHALL remain absent.

History availability SHALL NOT be permission or a prerequisite to fresh semantic
confirmation. Missing, malformed, unavailable, unrecorded or ambiguous history SHALL
disable reuse/recovery and require fresh determination from current input, required
facts and canonical evidence. If current semantic/fact/source checks succeed,
history-write failure SHALL NOT invalidate that determination. Recording status,
including unknown or deferred durability, SHALL be disclosed; later calls SHALL NOT
claim reuse from an unavailable result. No automatic effect replay is permitted.

#### Scenario: Lost stdout with available native result
- **WHEN** stdout is lost but a matching structured result exists on the current branch
- **THEN** explicit recovery may inspect it without replay; if no result is available recovery is unknown and confirmation establishes fresh

#### Scenario: Interrupted invocation
- **WHEN** an invocation has no safely recoverable immediate result
- **THEN** its outcome remains unknown, history reuse is omitted and fresh confirmation never revives prior authority

#### Scenario: Malformed full or unavailable history
- **WHEN** history is malformed, unavailable, oversize or cannot safely be associated
- **THEN** the condition is disclosed and otherwise sufficient current facts/input permit fresh determination without history

#### Scenario: Native write fails after valid determination
- **WHEN** current semantic/input/fact/source validation succeeds but append fails or durability is ambiguous
- **THEN** the valid current result is returned with false/unknown recording status and no guaranteed later recovery

#### Scenario: Unsupported overlap
- **WHEN** same-session calls overlap a pending determination
- **THEN** association is disclosed as unsupported and no concurrency or exactly-once protection is claimed; current confirmation uses complete fresh checks or stops for an actually missing required fact

### Requirement: Preparation and submission reuse actual records with fresh facts

Preparation SHOULD expose declared facts/source identity for optional native
recording. Submission SHALL validate complete current semantic input, repository/
worktree/branch facts, selected target/entry compatibility and loaded source
integrity directly. An available preparation reference MAY aid diagnostics and
stale comparisons, but SHALL NOT be an authority or transaction token. Known stale
or conflicting preparation SHALL be rejected without silent rebase. Missing or
unverified preparation SHALL cause fresh preparation or full current validation,
not a claim of absent owner authority. No model-copied generation/hash token,
separate observation note, semantic cache or log-driven workflow scheduling is added.

#### Scenario: Preparation becomes stale
- **WHEN** available preparation demonstrates changed relevant facts/source/target
- **THEN** stale submission refuses and fresh confirmation can re-establish from current facts

#### Scenario: Competing pending preparations
- **WHEN** pending preparation references conflict or cannot safely be associated
- **THEN** the receiver does not choose an arbitrary latest record; it serves fresh preparation or performs complete current checks

#### Scenario: Preparation record unavailable
- **WHEN** no safely associated preparation entry exists
- **THEN** fresh preparation or complete current validation can establish a valid determination without a durable history token

### Requirement: Confirmation and checkpoints have different owners

Confirmation SHALL NOT write, require, verify, refresh or discover .osgk/governed-frame.yaml or a replacement receipt as session input/authority. Governed workflows SHALL keep normal scope/authority, canonical durable evidence, trusted checkpoint, review and acceptance obligations. Historical committed snapshots SHALL remain historical evidence; removal of the source obsolete tracked file SHALL occur only at qualified cutover, without automatic deletion of installed owner files or history.

#### Scenario: Ordinary confirmation and checkpoint
- **WHEN** a qualified workflow confirms and checkpoints authorized work
- **THEN** confirmation records private immediate results and the lifecycle checkpoints its canonical records without a mandatory frame receipt

#### Scenario: Old tracked frame exists
- **WHEN** the repository contains an old frame file
- **THEN** new confirmation does not use it as current context or authority and installed owner files are not silently purged

### Requirement: Pi through Paseo is the sole initial qualification target

The supported target harness SHALL be pinned Pi, initially through the owner’s actual Paseo route. Native session/call/active-branch identity SHALL be supplied and verified through the pinned public interface, distinguished from orchestration/process and runtime invocation identities. Restart alone SHALL NOT invent a session or prove resume. Unverified native identity SHALL visibly disable same-session reuse/correlation and require fresh context. Only inability to establish a fact required for current confirmation SHALL stop it; no unsupported route is thereby qualified. Semantic contracts SHALL remain harness-neutral; private adapter data MAY name Pi. No Codex parity, standalone-Pi or platform matrix is introduced; maintenance under old qualified rules is not Pi proof.

#### Scenario: Orchestrator restart
- **WHEN** Paseo restarts while a genuine same-Pi-session resume is verified
- **THEN** actual orchestrator identity is recorded separately and restart itself supplies no semantic-session conclusion

#### Scenario: Unsupported identity
- **WHEN** a direct call has only fabricated or unverified harness/environment identity
- **THEN** history reuse is visibly unavailable and fresh current confirmation is permitted only with sufficient required facts; it cannot fabricate Pi IDs or claim qualified resume/support

#### Scenario: Native tree changes
- **WHEN** the public native interface exposes fork or tree navigation
- **THEN** the receiver establishes fresh context and does not use an off-branch determination

### Requirement: Optional telemetry consumes a versioned observational seam

The runtime SHALL expose its versioned structured invocation/result projection to separately owned optional telemetry, without exporting, network queueing or duplicating native transcripts. Projection failure SHALL NOT invalidate a successful operational action; native history-write failure SHALL be reported separately without invalidating a valid current determination. Private determination/invocation reference is observational correlation; digest equality SHALL NOT equate approval, validity or anonymity. The runtime SHALL never read Phoenix to select a frame.

#### Scenario: Telemetry is unavailable
- **WHEN** local recording/action succeed but telemetry projection or consumer fails
- **THEN** operational success remains valid and observational availability is reported separately

#### Scenario: Local recording fails
- **WHEN** native contextual recording fails or is ambiguous
- **THEN** a valid current determination is returned with false/unknown recording availability; stdout/telemetry do not prove durable history

### Requirement: Instructions contain only referenced facts and rules

Each selected action SHALL deliver its complete declared source/section, only
visible facts with an actual decision purpose, and explicitly included rule bodies
once. Reference-only links SHALL resolve without body injection. Healthy mode
actions SHALL not acquire catalog/readiness or append full qualification/transition/
Continue or stop/initial-entry/completion bodies. The original clarification reminder SHALL appear once after the establishment
opening paragraph, not in healthy, after-establishment or recovery output. Acquisition and establishment
preparation SHALL expose qualified target catalog/coverage; preparation supplies prior determinations as comparison context. Unsafe paths, unknown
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

### Requirement: Individually inspectable Governance action family

A small authoritative family index SHALL identify its command and member actions. Each materially distinct Governance instruction contract SHALL have a separately editable action declaration and procedure. Mode-specific continuation and post-establishment SHALL use separate actions, not finite section variants. Actions SHALL own requested facts, actual supplied data and canonical rule references; agent intent/workflow/scope SHALL remain procedure judgment, not runtime pseudo-inputs. Runtime SHALL NOT solely own substantive
normal-path or prescriptive recovery instructions, except minimal manifest-unavailable
stop. Catalog SHALL expose inventory, complete sections, inputs/provenance, rules,
command routes/edges, effect contracts and implementation locators without operational session, lock, history, model, daemon or target qualification. No new public executable
is required per semantic action.

#### Scenario: Owner inspects post-establishment guidance
- **WHEN** an owner inspects a mode-specific post-establishment action in the shared catalog
- **THEN** its complete procedure and actual-data provenance are available without evaluating a variant matrix or creating session state

#### Scenario: Resolver is metadata only
- **WHEN** a compatible entry resolves to a skill
- **THEN** validated route/path/display/purpose feed declared source guidance and no hidden receiving-skill sentence is appended

#### Scenario: No undeclared completion
- **WHEN** a healthy selected source renders
- **THEN** no undeclared completion or reminder follows it

### Requirement: Parameterization preserves the decision contract

Actions MAY use typed factual scalars and direct shared source references. Materially distinct instruction contracts SHALL use separate actions, not a variant/section matrix.
Runtime selectors SHALL use validated actual state/result. Unknown, missing,
unsafe or contradictory combinations SHALL fail closed. Parameters SHALL NOT
carry arbitrary replacement instructions, authority, caller-selected state/action,
inferred restoration or workflow progress. A new action requires a materially
different decision/effect contract, not wording or target identity alone.

#### Scenario: Target values share instructions
- **WHEN** different validated target identities use the same mode and entry kind
- **THEN** the same action renders actual values without another action definition

#### Scenario: Null governed entry is invalid
- **WHEN** submitted governed state has a null entry
- **THEN** it is rejected and no compatibility discussion action is served

#### Scenario: Untrusted restoration override
- **WHEN** a caller supplies restoration/current-workflow/action override
- **THEN** strict input rejects it and cannot bypass initial admission

#### Scenario: Unknown action selection refuses
- **WHEN** a command selects an unknown action or contradicts validated state
- **THEN** serving fails closed rather than permissive fallback

### Requirement: Preserve YAML meaning

Owner-readable action/fact definitions SHALL preserve empty arrays/objects, null, quoted colons, escapes, Unicode and nested types/values. Unsupported syntax SHALL be rejected with the affected contract. No retired snapshot serializer is required for this purpose.

#### Scenario: Quoted definition values
- **WHEN** a declaration contains empty arrays and colon-bearing strings
- **THEN** loader/render preserve declared types and exact meaning

### Requirement: Stable session rules and valid sources

Supported sessions SHALL use stable canonical rules and safe resolvable source/anchor locators. Bounded loaded-family/child/procedure/mechanical/whole-rule source integrity MAY guard preparation/submission; it SHALL NOT imply body delivery, consent or live update orchestration. Relevant facts/native bindings SHALL remain fresh. No per-section/transitive invalidation, semantic hot reload or persistent source-version service is introduced.

#### Scenario: Changed child source
- **WHEN** a loaded child changes after preparation
- **THEN** submission refuses stale source context without claiming that hash certifies authority

#### Scenario: Reference-only rule
- **WHEN** a canonical file participates in source integrity
- **THEN** its body is not included merely because it was hashed

### Requirement: Owner inspection preserves writing and proof distinctions

Each materially distinct semantic action SHALL have one manageable declaration and procedure under a small family index, with shared schema/fact/rule ownership. No fixed seven-action or variant-count constraint remains. The pure review projection SHALL expose exact produced/captured instructions, declared/actual inputs/results, sources, fact suppliers, included/reference-only rules and actual/permitted effects. Synthetic previews SHALL never be labelled live captures. Settled instruction obligations SHALL be preserved; owner-authorized action splitting, utility separation, routing clarity and null-entry removal MAY reorganize affected text without changing permission or workflow safeguards. Exact-output regression SHALL NOT prove comprehension. Historical authored/live evidence and failures SHALL retain original labels; changed Pi/history/removal claims require new applicable proof.

#### Scenario: Owner inspects a result
- **WHEN** an owner opens the source-grounded review projection
- **THEN** all source/result/effect associations and preview/capture distinctions are inspectable without false semantic-success claims

#### Scenario: Unchanged procedure
- **WHEN** a settled Governance passage has no correction-caused contradiction
- **THEN** it is preserved rather than globally rewritten or given universal healthy reminders

#### Scenario: Changed proof claim
- **WHEN** an old state/note/reset/snapshot/Codex result is considered for new history/Pi delivery
- **THEN** it is historical/superseded unless an exact unchanged-assumption explanation supports the reused claim


### Requirement: Commands and actions are adjacent and routing is auditable

Governance command definitions and implementing code SHALL be adjacent to the actions they route to. Shared machinery SHALL own fact collection, assembly, validation and host integration. Routing SHALL depend only on validated mechanical observations/result context, not inferred owner intent, workflow readiness or permission. The owner projection SHALL expose exact conditions in execution order, guards, destinations, inputs, implementation locators/source identity and captured route evidence. Descriptive declarations SHALL NOT be presented as proof of executable reachability. Catalog and formatting utilities SHALL remain distinct from operational governance routing; the redundant standalone partial-header operation SHALL be retired while complete declaration/footer obligations remain.

#### Scenario: Owner audits a route
- **WHEN** an owner inspects confirmation routing
- **THEN** the projection explains conditions, precedence and the actual destination and links the code/checkpoint without requiring interpretation of an elaborate family schema

#### Scenario: Unreachable declaration is discovered
- **WHEN** a declared recovery route has no runtime selection path
- **THEN** it is removed or implemented under reviewed scope and is not labelled exercised from a synthetic preview

#### Scenario: Utility is inspected
- **WHEN** catalog or supplied-data formatting is invoked
- **THEN** it performs no determination, session recording or workflow admission

### Requirement: Mechanical effects have one catalog and truthful outcomes

One shared finite effect catalog SHALL define each effect's meaning, implementation owner, applicability and outcome evidence. Operations SHALL reference allowed capabilities; actual invocation/adapter results SHALL separately report attempts and performed, skipped/unavailable, failed or uncertain outcomes. Native append pending, memory visibility and disk durability SHALL remain distinct. An effect declaration SHALL NOT claim a sandbox or authorize later agent work. Source-only inspection SHALL distinguish its source reads from operational writes. Empty effect metadata SHALL NOT obscure actual operational IO.

#### Scenario: Append is unavailable
- **WHEN** invocation validates a determination without a qualified native append route
- **THEN** allowed append capability is not reported as a performed write and semantic validation remains separately described

#### Scenario: Append result is uncertain
- **WHEN** append throws or persistence is not established
- **THEN** adapter result reports the actual uncertainty and no exactly-once or durable-write claim is made

### Requirement: Undeployed formats receive no legacy execution support

Strict GOVERNED state SHALL require a compatible non-null entry with provenance. Null-entry discussion actions, variants and old-state migration SHALL be absent. Unsupported historical session records SHALL disable reuse and require fresh establishment; historical evidence and owner files SHALL remain preserved without importing permission.

#### Scenario: Old record is encountered
- **WHEN** a history record carries an obsolete/null-entry state
- **THEN** reuse is disabled and current authority is freshly qualified without a compatibility action

### Requirement: The owner can manage the essential action model

Documentation and management projection SHALL explain commands, actions and pure utilities, show a bounded fact/rule edit and route/effect inspection, and expose internal implementation detail on demand. Owner comprehension SHALL be demonstrated through independent explanation and management, not inferred from source-byte equality or successful generation. Agent-context responsibilities SHALL be expressed in procedures/rules rather than fictitious data-input declarations.

#### Scenario: Owner manages an action
- **WHEN** the owner follows the documented bounded editing example
- **THEN** required procedure/fact/rule owners and validation steps are discoverable without reading runtime code to reconstruct the model
