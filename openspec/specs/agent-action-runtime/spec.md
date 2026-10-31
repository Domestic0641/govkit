# agent-action-runtime Specification

## Purpose
Provide bounded per-turn confirmation using private session action results and fresh agent judgment, with one shared serving path, truthful effects and qualified Pi-through-Paseo identity, while canonical workflows own authority and lifecycle evidence.

## Requirements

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
- **THEN** the context hook emits no additional preparation, action/receipt or complete work body, but supplies at most one compact qualified mode/frame reminder while needed source/native checks continue

#### Scenario: Several tool calls do not restart Governance
- **WHEN** one input causes several internal tool/model cycles
- **THEN** none causes another automatic preparation or complete procedure projection, each later request receives at most one current reminder, and hook counts are not counted as human turns or semantic injections

#### Scenario: Valid determination retires prior contextual guidance
- **WHEN** a new complete determination semantically validates, even with uncertain later recording
- **THEN** it supersedes obsolete contextual state and reminder immediately without claiming reusable history, provider acceptance or persistence; a later reminder can reflect only the newly qualified state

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
- **THEN** no current reminder is shown as qualified and affected work stops or follows one existing qualified source/manual recovery without assuming model memory or automatically repeating the full packet

#### Scenario: Source changes after body retirement
- **WHEN** governing source A becomes inconsistent with adopted source B, source changes are unexpected or unattributed, or required source qualification is uncertain after initial projection
- **THEN** stale reliance refuses or requires qualified reconstruction; source correlation remains independent of dynamic body residency

#### Scenario: Authorized candidate edits after body retirement
- **WHEN** native edit results, actual diffs and approved scope establish authorized self-edits to candidate source B while delivered-source A context remains qualified
- **THEN** the agent continues that work with its original frame and source-bound reminder/notice snapshot, without forced return, routine re-establishment or another owner message
- **AND** candidate instructions are not silently adopted, native safeguards remain, and fresh semantic submission still requires applicable source qualification

#### Scenario: Ordered batching and canceled input
- **WHEN** several native human inputs are delivered in order or queued input is canceled before delivery
- **THEN** each eligible delivered occurrence and restriction retains its own one-preparation/one-projection evidence, while undelivered input creates no assessment or success receipt and no newest-only collapse is claimed

#### Scenario: Unchanged frame requires no completion acknowledgment
- **WHEN** existing state remains applicable during normal internal continuation
- **THEN** neither semantic resubmission nor a completion acknowledgment is required; unresolved assessment still blocks dependent effects and transport observations grant no permission

#### Scenario: Source-owned within-turn reminder guidance
- **WHEN** the qualified Pi integration renders a within-turn reminder for an established state or the pending Establish procedure
- **THEN** its agent-facing wording comes from one declared and source-identity-bound Governance action-family instruction source, with only validated current fields substituted; the Pi adapter retains qualification and delivery timing, and rendering creates no new semantic confirmation, preparation, native action, receipt, persistent context or effect permission

### Requirement: Automatic context failure supports bounded qualified recovery
When automatic preparation or model-bound projection is absent, failed or
uncertain, the adapter SHALL suppress reuse of that attempted delivery and
preserve actual native effect uncertainty. Dependent effects SHALL remain
stopped until current confirmation, semantic determination where required,
authentic permission and receiving-workflow gates succeed.

#### Scenario: Pre-model preparation fails before qualified delivery
- **WHEN** automatic preparation fails before qualified instructions are delivered
- **THEN** no reusable frame is inferred, dependent effects pause and safe diagnosis/fresh existing CLI qualification is permitted when available, without assuming the whole turn had no effects

#### Scenario: Failure follows possible native append
- **WHEN** projection or receipt verification fails after an append may have occurred
- **THEN** known append/projection outcomes and uncertainty remain distinct, attempted delivery reuse is suppressed and no blind replay or provider-acceptance/persistence claim follows

#### Scenario: Manual retrieval succeeds after automatic failure
- **WHEN** a fresh current manual instruction result is positively validated and successfully delivered with actual tool-result visibility
- **THEN** it supersedes the old automatic failure guidance on subsequent requests in that turn, while retained failure events, unknown recording and normal permission/source/native/receiving gates remain intact

#### Scenario: Manual retrieval fails or loses its result
- **WHEN** fresh manual retrieval fails, is incomplete or its result visibility is unknown or lost
- **THEN** a concrete blocker is reported, uncertainty remains and no automatic retry, stale-frame reuse or fabricated successful delivery follows

#### Scenario: Failure follows an earlier clarification interaction
- **WHEN** automatic failure occurs after an earlier clarification interaction and later manual retrieval occurs
- **THEN** historical question records grant no bypass; the current ordinary reply/result and independent source/native/permission qualification govern recovery without replay or inferred approval

### Requirement: CLI input recovery is useful and effect-qualified
Finite CLI input refusal, including pure inspection syntax, SHALL identify the rejected or missing option, accepted values and a valid example without exposing provenance. Displayed mode case variants SHALL normalize to canonical lowercase while unknown/whitespace/duplicate/forbidden/schema/bounds checks remain strict.

#### Scenario: Displayed mode and strict malformed input
- **WHEN** a displayed uppercase mode or malformed/unknown/whitespace mode is supplied
- **THEN** supported case spelling normalizes, malformed input refuses and diagnostics list canonical accepted modes without weakening validation

#### Scenario: Proven pre-effect rejection
- **WHEN** the supported CLI path rejects finite input before semantic serving or native invocation/append creation
- **THEN** the outcome explicitly limits its no-effect claim to that CLI attempt and permits only a corrected sufficiently authorized input, not replay or inferred answer authority

#### Scenario: Partial or uncertain outcome
- **WHEN** validation/serving/recording or transport has partial or uncertain effects
- **THEN** actual known outcome is retained, dependent work stops and narrow diagnosis may proceed without blindly replaying effects

#### Scenario: Harmless inspection refusal preserves qualified frame
- **WHEN** an inspection parser positively rejects input before semantic serving, invocation recording or native append request
- **THEN** the typed failure names rejected syntax and a supported correction, limits no-effect assurance to that attempt and does not imply invalidity of otherwise qualified prior state

### Requirement: Establish uses one typed flag submission interface
The public Establish submission SHALL accept one finite canonical interface:
required --mode; GOVERNED required --target, --entry, --provenance; optional
schema-permitted --roadmap. The command SHALL construct the existing strict
semantic object and call validateWorkingStateInput before unchanged
qualification and recording. Non-GOVERNED SHALL construct only workingMode.

#### Scenario: Valid GOVERNED arguments construct equivalent state
- **WHEN** valid governed mode, target, canonical entry and provenance flags are supplied
- **THEN** the command constructs target kind/identity and authority entry with a single-string provenance array, validates the existing schema, and preserves semantic result/recording and post-validation parity

#### Scenario: Non-GOVERNED mode alone
- **WHEN** operate, direct or read-only is supplied without frame flags
- **THEN** exactly its workingMode semantic object is validated and the matching post-validation action is selected

#### Scenario: Required input is missing or empty
- **WHEN** mode is missing or GOVERNED target/entry/provenance is missing or empty
- **THEN** typed actionable refusal identifies required input without preparation, successful state or provenance echo

#### Scenario: Invalid finite arguments fail closed
- **WHEN** duplicate/unknown options, unsupported values, invalid identities or incompatible combinations are supplied
- **THEN** submission refuses through finite parser/schema diagnostics without weakening semantic validation

#### Scenario: Non-GOVERNED frame flags are rejected
- **WHEN** any target, entry, provenance or roadmap flag accompanies a non-GOVERNED mode
- **THEN** the command refuses rather than ignores the supplied frame data

#### Scenario: Kind is derived without redundant mapping
- **WHEN** an entry is matched against canonical native compatibility
- **THEN** both change classes normalize to change, same-kind duplicates are valid and missing/conflicting kinds refuse without a --target-kind flag or separately maintained mapping

#### Scenario: Optional roadmap follows existing schema
- **WHEN** a roadmap relationship is supplied
- **THEN** existing target/schema validation permits or rejects it independently and ordinary submissions need not supply it

#### Scenario: Shell-sensitive provenance is transported literally
- **WHEN** provenance contains apostrophes, quotes, newlines, dollar substitution or backticks
- **THEN** documented qualified shell escaping or existing safe argv transport preserves one literal bounded argument without unintended shell effects; unsafe representation stops before execution and diagnostics do not unnecessarily expose prose

#### Scenario: Current help and consumers expose one interface
- **WHEN** model instructions, help, catalog, guides and current generated views are prepared
- **THEN** they expose flag submission only, existing direct consumers are migrated, historical captures remain unchanged, and any concrete supported external dependency returns to owner disposition

### Requirement: Current working state has a strict four-mode union
A successfully resolved agent determination SHALL contain exactly governed,
operate, direct or read-only workingMode with CLI-owned semantic schema.
GOVERNED alone SHALL contain the strict target/authorized-entry/provenance
frame; non-governed payloads SHALL reject frame, scope, target, task and
authority fields. Modes are descriptions, not effect permission.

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
The v5 frame SHALL contain only schema identity, exact governed target with
required kind (`roadmap`, `improvement`, or `change`) and identity plus
optional qualified roadmap relationship, and authority consisting of
`authorizedEntry` and authentic provenance. `authorizedEntry` SHALL identify
the authorized compatible workflow. Null or absent authorizedEntry SHALL be
rejected; standalone discussion without workflow authorization SHALL use
READ-ONLY.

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
Governance SHALL derive target kind and new/existing state from current
evidence and validate the owner-facing entry against one canonical table:
roadmap permits Roadmap Develop; improvement permits Improvement Capture; new
change permits Change Initiate; existing change permits Change Initiate, Plan
Review, Change Execute, Change Review or Change Complete.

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
- **THEN** ordinary new-input qualification applies; after sufficient authentic destination direction new determination records DIRECT without a fake target, while informed current-request scope, declaration and qualified default placement govern the edit

#### Scenario: Standalone documentation outside the frame
- **WHEN** the owner requests standalone documentation outside a governed target
- **THEN** after any required approved departure, a new determination records DIRECT with no fake target and Manage Documentation applies its own admission and scope on qualified default placement; no fifth mode or documentation entry is stored

#### Scenario: Reviewer choice after automatic handoff
- **WHEN** automatic Plan Review asks the owner for a reviewer model after Change Initiate
- **THEN** the selection configures Review without amending the originating Change Initiate entry

### Requirement: Confirmation leaves immediate action to the agent and workflow
Confirmation SHALL NOT persist or require a transient `Next` frame field or store current workflow phase. Successful initial GOVERNED establishment SHALL render the generic post-validation handoff applying the validated mode obligations in “Stable working mode guidance support minimal actions”; this is not arbitrary continuing-workflow next-action selection.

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
Successful semantic validation of a submitted determination SHALL select the
applicable declared governance.after-validation action and its complete
procedure. Mode and qualified placement data SHALL derive from validated
results; native history recording SHALL be reported separately, not implied by
action naming.

#### Scenario: Every canonical route receives the shared handoff
- **WHEN** an initial or genuinely new GOVERNED destination with compatible non-null entry from the canonical Entry routes table is established successfully
- **THEN** the validated result names the route/skill and complete effective post-validation guidance conditionally instructs initial admission without granting readiness or effects

#### Scenario: Null entry has no lifecycle handoff
- **WHEN** submitted GOVERNED input has null authorizedEntry
- **THEN** validation rejects it with a typed diagnostic/fix and no successful handoff or compatibility discussion action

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
For each new owner message the runtime SHALL serve applicable bounded
confirmation context, including an ordinary answer to a preceding Governance
question. The agent SHALL interpret authentic current direction, restrictions
and evidence to judge applicability or re-establishment.

#### Scenario: Matching genuine resume or replacement process
- **WHEN** the current Pi process is the existing process or a replacement process, and supported native evidence verifies the same Pi session, active branch ancestry, canonical repository/worktree, compatible source identity and matching visible terminal result without an intervening fresh-context condition
- **THEN** matching bounded same-session prior results may supply context, with fresh agent judgment and independent workflow gates; process identity and lifecycle-event label alone decide neither reuse nor authority

#### Scenario: New or forked context
- **WHEN** a session is new, forked, rewound, tree-switched or its binding is unverified
- **THEN** no former determination is activated and the context requires its own authentic establishment
- **AND** a new process is not automatically a new semantic context; when its native continuity cannot be verified it is treated as fresh

#### Scenario: Durable grant is sufficient
- **WHEN** a new session can inspect an authentic unrevoked grant whose scope remains sufficient
- **THEN** the agent may use it as evidence while establishing, without asking again solely because the session is new

#### Scenario: Durable grant is absent or revoked
- **WHEN** a file or old result exists but authentic applicable authority is absent, revoked or insufficient
- **THEN** no record presence or content digest permits the effect

### Requirement: History is session context rather than authority
The supported harness adapter SHALL make bounded OSGK invocation/result
records available as context on the current native session/branch. The generic
action contract SHALL remain harness-neutral. Pi SHALL use its qualified
extension custom-entry mechanism unless a concrete incompatibility is
dispositioned by Stage 2; no separate OSGK store is selected.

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
Ordinary confirmation SHALL receive applicable Governance context through the
qualified Pi pre-model lifecycle before the first model request: Establish
Working State when no reusable determination exists, or
governance.continue-frame selected for any reusable established mode. The
generic continuation SHALL use the shared Continue or Modify procedure and
reference canonical Frame Decision Rules and AGENTS.md working mode guidance;
only the current mode applies.

#### Scenario: Healthy continuation
- **WHEN** prior context is healthy and the agent judges current input unchanged
- **THEN** generic continuation with the current mode in Command result is present before the first request, no model-issued CGF retrieval or establishment occurs, and native evidence does not attest subsequent compliance/work

#### Scenario: Clear changed determination
- **WHEN** authentic owner direction clearly supplies a complete changed mode, target or entry and any required approval
- **THEN** Establish or the selected continuation permits direct complete submission only after explicit prior-state switch approval when required; native delivery and submission remain distinct

#### Scenario: Uncertain changed determination
- **WHEN** mode, target, entry, permission, identity or applicability is ambiguous, inferred, conflicting or dependent on discovery
- **THEN** the ordinary procedure asks the missing decision/approval or obtains pure target evidence before dependent work or submission

#### Scenario: Pending clarification answer
- **WHEN** a new human message answers a preceding Governance question
- **THEN** it receives ordinary qualified preparation and one first-request projection, interpreted with the question/current context; unchanged state is retained or authorized changed state validates, with unresolved effects stopped

### Requirement: Reuse a finite declarative action foundation
One common runtime SHALL load finite safe definitions, validate supported
input/result contracts, resolve declared facts/rules, render readable and
structured results, assign local invocation identity and expose immediate
outcomes to the supported adapter for contextual recording. Governance SHALL
own finite selection policy, mode/frame semantics, payload validation and
source-owned procedures.

#### Scenario: Disposable alternate action
- **WHEN** a bounded test-only action uses the shared structural contract and renderer
- **THEN** it serves through the same loader/transport/record path without changing Governance policy or shipping another lifecycle action

#### Scenario: Unsafe definition
- **WHEN** a declaration has an unknown ID/schema/fact/rule, executable field or unsafe child path
- **THEN** validation refuses before operational effects

### Requirement: Invocation and pure rendering have distinct truthful effects

Pure rendering/inspection SHALL have no state-changing effects; source reads SHALL be inspection IO. An ordinary invocation MAY acquire fact/history observations and attempt native action-history append. Observation reads SHALL remain separate from side effects. Result effects SHALL identify actual write attempts/outcomes/uncertainty, separately from allowed capability and later agent actions. Catalog/owner preview SHALL create no session storage/history/lock, model/network or project mutation.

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
The supported adapter SHALL use Pi custom entries with native IDs/parent
ordering under sequential invocation. It SHALL append only bounded declared
OSGK data and retrieve only relevant OSGK entries from the active branch and
only bounded native identity/result evidence needed for ordinary
qualification, not arbitrary transcript bodies or question-format eligibility.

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

### Requirement: Direct submission independently validates current evidence
Submission SHALL independently validate complete current semantic input,
repository/worktree/branch facts, loaded source integrity and GOVERNED
selected target/entry/archive/source compatibility and stability. No no-state
preparation, prior.preparation, preparation fact-hash token or semantic
prepared status SHALL be required or emitted. No model-copied generation/hash,
semantic cache or log-driven scheduling is added.

#### Scenario: Current evidence changes during submission
- **WHEN** a named current input/source/location/selected-target recheck changes before success
- **THEN** validation refuses without silent rebase, prior preparation or imported authority

#### Scenario: No-state Establish is retired
- **WHEN** establish is called without --mode
- **THEN** typed establishment-mode-required supplies submission or pure-facts guidance without state, preparation record or semantic action

#### Scenario: No prior preparation record exists
- **WHEN** complete authentic current semantic input is submitted with no preparation history
- **THEN** independent current validation can succeed without a durable history token

### Requirement: Confirmation and checkpoints have different owners

Confirmation SHALL NOT write, require, verify, refresh or discover .osgk/governed-frame.yaml or a replacement receipt as session input/authority. Governed workflows SHALL keep normal scope/authority, canonical durable evidence, trusted checkpoint, review and acceptance obligations. Historical committed snapshots SHALL remain historical evidence; removal of the source obsolete tracked file SHALL occur only at qualified cutover, without automatic deletion of installed owner files or history.

#### Scenario: Ordinary confirmation and checkpoint
- **WHEN** a qualified workflow confirms and checkpoints authorized work
- **THEN** confirmation records private immediate results and the lifecycle checkpoints its canonical records without a mandatory frame receipt

#### Scenario: Old tracked frame exists
- **WHEN** the repository contains an old frame file
- **THEN** new confirmation does not use it as current context or authority and installed owner files are not silently purged

### Requirement: Pi through Paseo is the sole initial qualification target
The supported target harness SHALL be stable Pi version 0.84.4 or later with
compatible required public interfaces, initially through the owner's actual
Paseo route. Minimum-version eligibility SHALL NOT establish API compatibility
or qualify an unsupported route.

#### Scenario: Orchestrator or provider-process replacement
- **WHEN** Paseo replaces the Pi process
- **THEN** actual orchestrator/process identity is recorded separately and replacement itself supplies no semantic-session conclusion; the adapter separately verifies native session and active-branch continuity
- **AND** when continuity is verified, matching same-session history may be considered normally
- **AND** when continuity is unavailable, conflicting or ambiguous, confirmation establishes fresh without fabricating continuity or cross-session authority

#### Scenario: Unsupported identity
- **WHEN** a direct call has only fabricated or unverified harness/environment identity
- **THEN** history reuse is visibly unavailable and fresh current confirmation is permitted only with sufficient required facts; it cannot fabricate Pi IDs or claim qualified resume/support

#### Scenario: Native tree changes
- **WHEN** the public native interface exposes fork or tree navigation
- **THEN** the receiver establishes fresh context and does not use an off-branch determination

#### Scenario: A newer stable Pi supplies compatible native context
- **WHEN** the actual Pi version meets the minimum and the required envelope, source, worktree, session and history checks pass
- **THEN** the runtime SHALL admit that compatible context without exact baseline equality and SHALL retain the actual Pi version in evidence

#### Scenario: Version eligibility does not establish native identity
- **WHEN** Pi meets the minimum but its native identity or required interface cannot be verified
- **THEN** the runtime SHALL preserve fresh-context and confirmation safeguards, disable unverified reuse and correlation, and SHALL NOT claim qualified support from the version number alone

### Requirement: Optional telemetry consumes a versioned observational seam
The runtime SHALL expose its versioned structured invocation/result projection
to separately owned optional telemetry, without exporting, network queueing or
duplicating native transcripts. Projection failure SHALL NOT invalidate a
successful operational action; native history-write failure SHALL be reported
separately without invalidating a valid current determination.

#### Scenario: Telemetry is unavailable
- **WHEN** local recording/action succeed but telemetry projection or consumer fails
- **THEN** operational success remains valid and observational availability is reported separately

#### Scenario: Local recording fails
- **WHEN** native contextual recording fails or is ambiguous
- **THEN** a valid current determination is returned with false/unknown recording availability; stdout/telemetry do not prove durable history

### Requirement: Instructions contain only referenced facts and rules
Each selected action SHALL deliver its declared complete procedure, only its
selected visible facts, included rules once and safe declared reference links.
Establish SHALL make Frame Decision Rules available in effective instructions
and deliver git.branch, not an unconditional catalog or full-definition
fallback.

#### Scenario: Unavailable catalog source
- **WHEN** a selected target source cannot be inspected
- **THEN** A names the actual coverage limitation and cannot claim target absence

#### Scenario: Instruction authoring defect
- **WHEN** a source names unknown facts or missing/duplicate rule headings
- **THEN** validation refuses the defect before delivery

#### Scenario: Narrow mode continuation
- **WHEN** Establish or the generic continuation is selected
- **THEN** its complete procedure and shared Frame Decision Rules render without unconditional catalog; a continuation receives common/matching obligations in effective instructions and no other dynamic mode obligation body

### Requirement: Every failure states its fix
Every failure the CLI prints SHALL include a `fix` line naming the exact next command or decision. A finite command-owned failure/fix table SHALL supply prescriptive fixes and known-outcome diagnostics through shared rendering.

#### Scenario: A judgment does not match the printed shape
- **WHEN** the submitted JSON has an unknown field or lacks a required one
- **THEN** the failure keeps `establishment-schema-invalid` and its fix says to submit exactly the semantic fields shown in the instruction's example

#### Scenario: The agent uses typed submission arguments
- **WHEN** the agent runs establishment with typed mode/frame flags
- **THEN** the command constructs and validates the bounded semantic object without a second public stdin submission interface

#### Scenario: Actions namespace help
- **WHEN** `./osgk actions --help` is requested
- **THEN** accurate namespace command help succeeds with exit zero and no semantic determination or recording effects

### Requirement: Confirmation failure stops dependent work without a bypass
The agent-facing contract SHALL have no alternate known-reliable-source or
trusted-source operating mode. If invocation or qualification fails, the agent
SHALL report the concrete failure, preserve newly understood restrictions, and
stop work that depends on an established frame.

#### Scenario: Candidate confirmation fails
- **WHEN** the required entry command or qualification cannot establish a frame
- **THEN** the agent reports the failure and stops dependent work without
  invoking a renamed bypass or presenting a provisional frame as established

### Requirement: Individually inspectable Governance action family
The finite command descriptor SHALL derive member actions from validated route
destinations without another family YAML inventory. Three semantic instruction
actions SHALL remain: governance.establish-frame, governance.continue-frame
and governance.after-validation. The four working modes remain strict state
variants in Command result, not separate action variants.

#### Scenario: Owner inspects post-validation guidance
- **WHEN** an owner inspects a generic post-validation action in the shared catalog
- **THEN** its complete procedure and actual-data provenance are available without evaluating a variant matrix or creating session state

#### Scenario: Resolver is metadata only
- **WHEN** a compatible entry resolves to a skill
- **THEN** validated route/path/display/purpose feed declared source guidance and no hidden receiving-skill sentence is appended

#### Scenario: No undeclared completion
- **WHEN** a healthy selected source renders
- **THEN** no undeclared completion or reminder follows it

### Requirement: Parameterization preserves the decision contract
Actions MAY use typed factual scalars and direct shared source references.
Materially distinct instruction contracts SHALL use separate actions, not a
variant/section matrix. Runtime selectors SHALL use validated actual
state/result. Unknown, missing, unsafe or contradictory combinations SHALL
fail closed.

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

Supported sessions SHALL use stable canonical rules and safe resolvable source/anchor locators. Bounded loaded-family/child/procedure/mechanical/whole-rule source integrity MAY guard delivery/submission; it SHALL NOT imply body delivery, consent or live update orchestration. Relevant facts/native bindings SHALL remain fresh. No per-section/transitive invalidation, semantic hot reload or persistent source-version service is introduced.

#### Scenario: Changed child source
- **WHEN** a loaded child changes after loading
- **THEN** submission refuses stale source context without claiming that hash certifies authority

#### Scenario: Reference-only rule
- **WHEN** a canonical file participates in source integrity
- **THEN** its body is not included merely because it was hashed

### Requirement: Owner inspection preserves writing and proof distinctions
Each semantic action SHALL have a manageable declaration and source-owned
procedure with finite membership derived from command destinations; the
generic continuation SHALL use one common procedure and reference the
AGENTS.md obligations with shared schema/fact/rule ownership. Three current
actions retain one shared continuation procedure; no variant-count framework
is introduced.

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
The single governance command module SHALL identify the family and its finite
route destinations SHALL identify member action declarations. Safe loading
SHALL reject destination/path/declaration mismatches; file presence alone
SHALL NOT enroll an action.

#### Scenario: Owner audits a route
- **WHEN** an owner inspects confirmation routing
- **THEN** the projection explains conditions, precedence and the actual destination and links the code/checkpoint without requiring interpretation of an elaborate family schema

#### Scenario: Unreachable declaration is discovered
- **WHEN** a finite command route has no reachable or deliberately rejected condition
- **THEN** it is corrected or removed and not labelled exercised from a synthetic preview; failure diagnostics do not add a recovery action

#### Scenario: Utility is inspected
- **WHEN** catalog or supplied-data formatting is invoked
- **THEN** it performs no determination, session recording or workflow admission

### Requirement: Mechanical effects have one catalog and truthful outcomes
One shared finite effect catalog SHALL describe mechanical capabilities that
may change session/external state, initially native-action-entry-append.
Observation/source/history reads SHALL remain observations or inspection IO,
not effects.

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
Documentation and default management projection SHALL provide
Command/Routing/Actions/Effects surfaces, with maintainers'
schema/supplier/provenance/hash/source/raw-JSON detail expandable. They SHALL
show a bounded fact/rule edit through one action declaration and/or
procedure/reference without routing-code changes unless routing is
intentionally changed.

#### Scenario: Owner manages an action
- **WHEN** the owner follows the documented bounded editing example
- **THEN** required procedure/fact/rule owners and validation steps are discoverable without reading runtime code to reconstruct the model

### Requirement: Post-validation instructions do not imply native persistence
Successful submitted semantic determination SHALL select
governance.after-validation and expose the validated mode/state in Command
result. Native history append availability, outcome and durability SHALL be
separate observations of the permitted write.

#### Scenario: Valid determination and failed recording
- **WHEN** semantic validation/action serving succeeds but native append fails or remains uncertain
- **THEN** the validated result remains valid, the recording outcome is separately disclosed, and no recovery action or replay is inferred

#### Scenario: Validation fails before action delivery
- **WHEN** submitted input fails a required current check
- **THEN** command returns typed failure/known outcome/fix without successful after-validation or recovery selection

### Requirement: Command outcomes and action instructions have separate presentation
Common presentation SHALL separate Command result, Selected action and Agent
instructions in that order. Result reports current mode/frame/mechanical
checks and actual recording separately from validation/durability. Procedures
describe next behavior, not accomplished effects. Action declarations use one
visible facts list, separate from safety/routing observations.

#### Scenario: Owner reads a submitted determination
- **WHEN** a valid submission selects its post-validation action
- **THEN** semantic validation and relevant placement checks appear in Command result, followed by Selected action and next-step Agent instructions, with actual recording outcome distinct from validation

#### Scenario: Owner edits requested facts
- **WHEN** an action requests a catalog fact through its flat facts list
- **THEN** that fact is delivered to the agent using the invocation observation map, without an unused internal action-fact category or routing-code edit

#### Scenario: Pending-answer invocation boundary
- **WHEN** the owner answers a Governance question in a new human message
- **THEN** ordinary input qualification supplies its own one initial delivery; historical consumption records or terminal formatting create no bypass, repeated decision or permission

#### Scenario: Direct pending-work instructions
- **WHEN** Establish or Continue needs a missing owner decision
- **THEN** the agent asks a normal direct question with the applicable footer; approval covers only the proposal, rejection grants none, an incomplete answer requires only remaining clarification, and dependent effects pause while narrow inspection remains permitted

### Requirement: Owner reviews actual delivered facts
The existing review projection SHALL prominently expose Facts delivered to the
agent with purpose/source/selection, exact rendered values, counts/sizes and
collected-but-not-delivered observations, including audit-only titles and
archive conflicts. Sample previews SHALL remain distinct from a
source-checkpoint-bound actual repository capture using current collectors and
the same fact renderer.

#### Scenario: Tiny preview differs from actual repository scale
- **WHEN** illustrative preview data contains fewer targets than actual collectors return
- **THEN** owner review separately exposes exact actual delivered values and omitted structured evidence, not the sample as scale proof

### Requirement: Clarification is ordinary human-input continuation
The integration SHALL NOT require a terminal Governance question marker or a
special one-use native question-consumption exception. A new human answer to a
preceding Governance question SHALL be qualified as ordinary human input. The
model SHALL assess that answer in the relevant conversation, retain an
applicable unchanged state without resubmission, or submit a fully qualified
changed state when authorized.

#### Scenario: Clarification answer resolves a new mode target or entry
- **WHEN** the owner's answer clearly supplies an authorized missing mode, target or compatible entry
- **THEN** one ordinary new-input delivery supplies applicable assessment and the complete changed state is submitted through current native validation before dependent work

#### Scenario: Clarification answer retains the old mode
- **WHEN** the answer leaves the established mode/frame applicable
- **THEN** the agent retains it without semantic resubmission or repeating the resolved decision, under current restrictions and independent permission gates

#### Scenario: Clarification answer is incomplete
- **WHEN** the answer leaves a necessary decision ambiguous
- **THEN** the agent asks only that missing question in ordinary language, returns control with the applicable footer and keeps dependent effects stopped

#### Scenario: Owner rejects a proposed change
- **WHEN** an ordinary answer rejects the proposal
- **THEN** no proposed changed determination or effect is authorized and an applicable unchanged state remains context without reviving withdrawn permission

#### Scenario: Owner withdraws permission
- **WHEN** an answer withdraws prior permission or adds a stop
- **THEN** the restriction applies immediately even if recording fails; answer assessment or native validation grants no effect permission

#### Scenario: Historical consumption records grant no exception
- **WHEN** old terminal-question or consumption entries are present in native ancestry
- **THEN** they neither skip ordinary new-input preparation/projection nor establish current authority; history is preserved without rewriting

#### Scenario: Interrupted earlier response supplies no permission
- **WHEN** a previous response or confirmation was interrupted or uncertain
- **THEN** the next answer is assessed in qualified current conversation, not a resumed executable procedure stack, and no missing decision or permission is inferred

### Requirement: Automatic Governance guidance remains model-only context
The qualified Pi adapter SHALL prepare context before the first model request
and place it only in the supported request-context projection. It SHALL NOT
return a persistent guidance message, append a custom-message conversation row
or emit guidance/failure text as user-facing agent chat. Pi display:false
SHALL NOT substitute for actual qualified-host live/replayed-chat invisibility
proof.

#### Scenario: Live and replayed guidance are not agent messages
- **WHEN** an ordinary turn receives automatic Governance context
- **THEN** its first model-bound request contains current instructions, while actual Pi message events and Paseo live/history mappings contain no guidance as assistant chat

#### Scenario: Request-only context retains native evidence
- **WHEN** the supported context hook projects current guidance
- **THEN** a matching bounded non-chat native receipt proves native assembly/projection ordering and exact body identity without creating a synthetic tool call, conversation message or second state store

#### Scenario: Projection is missing or fails
- **WHEN** native assembly, receipt visibility or request projection is missing, failed or uncertain
- **THEN** later reuse is suppressed, including after restart, dependent work obeys the failure and no automatic failure guidance appears as agent-authored chat

#### Scenario: Direct submission syntax is executable
- **WHEN** fresh or changed semantic state is completely authorized
- **THEN** Establish or the selected continuation permits typed CLI flag submission only after sufficient authentic decisions/approvals; uncertainty is clarified directly or uses pure facts, with no Resolve

### Requirement: Single frame rules and selectively composed continuation have distinct owners
Frame Decision Rules SHALL be the single semantic owner of working mode,
GOVERNED target/authorized entry/provenance and submission syntax. Establish
SHALL own fresh-state steps; one shared Continue or Modify procedure SHALL own
established-state retention/modification, approvals, clarification, on-demand
evidence, submission and stops.

#### Scenario: Ordinary actions share one rule body
- **WHEN** fresh Establish or any reusable-mode Continue is delivered
- **THEN** the identical Frame Decision Rules body is available once in effective instructions with the selected procedure and declared facts, no unconditional catalog or adapter-owned supplement

#### Scenario: Clear change does not force full retrieval
- **WHEN** Frame Decision Rules resolve a complete sufficiently authorized fresh or changed state
- **THEN** the agent may submit directly using validated flag submission

#### Scenario: Material uncertainty asks or observes directly
- **WHEN** Frame Decision Rules cannot resolve mode, target, entry, permission, identity or applicability
- **THEN** the selected ordinary procedure asks the missing owner decision or retrieves pure target evidence before dependent work; no semantic prepared state or Resolve is created

#### Scenario: Only applicable mode continuation is delivered
- **WHEN** reusable state is GOVERNED, OPERATE, DIRECT or READ-ONLY
- **THEN** governance.continue-frame supplies the common procedure, Frame Decision Rules exactly once in effective instructions with only its matching mode obligations applicable and other mode bodies absent from dynamic serving, using the existing include engine

#### Scenario: Post-validation stays mode-specific
- **WHEN** submitted mode passes independent validation
- **THEN** governance.after-validation supplies a minimal prompt with common/matching obligations available in effective instructions, without common reassessment or other dynamic mode bodies

### Requirement: Semantic submission remains bound to applicable model-visible Governance source
When semantic submission follows model-visible Governance instructions, its
source identity SHALL match that of the applicable current confirmation
instructions. A mismatch SHALL refuse stale source context and require fresh
confirmation. Correlation SHALL be native transport/source evidence, not owner
authority or semantic prepared state.

#### Scenario: Governance source changes after instructions are delivered
- **WHEN** applicable model-visible Governance instructions were delivered from source A and relevant source changes to B before semantic submission
- **THEN** submission refuses stale source context or requires fresh confirmation against B, rather than silently rebasing the earlier decision
- **AND** no semantic prepared state is required for native correlation

#### Scenario: Supported instruction path is qualified before retirement
- **WHEN** preparation-only source-binding consumers are proposed for removal
- **THEN** existing supported automatic/manual native paths are checked for sufficient applicable instruction-source evidence and retention
- **AND** insufficient evidence returns only the source-correlation realization detail for review without weakening safeguards or reopening the settled action architecture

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

#### Scenario: Other loaded and current context differ
- **WHEN** loaded/current policy or state becomes inconsistent for another reason, including after retirement or compaction
- **THEN** delivery pauses and recovers through qualified reconstruction (re-establishment) or a fresh session, not automatic in-turn policy replacement

#### Scenario: New delivered input with matching kernel
- **WHEN** a new ordinary input, clarification answer or supported steering arrives
- **THEN** it receives one ordinary qualified preparation/projection and kernel presence supplies no approval or state

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** a necessary decision or essential context remains unresolved
- **THEN** dependent effects stop and existing qualified sources/recovery apply without replaying uncertain effects or importing historical question authority

### Requirement: Stable working mode guidance support minimal actions
Working Mode Guidance SHALL be maintained with Frame Decision Rules in .openspec-kit/templates/agents-block.md and generated into AGENTS.md. Only the current or validated mode SHALL apply. GOVERNED initial or new entry SHALL pass independent receiving admission; continuing work SHALL resume its actual workflow rather than restart authorizedEntry.

#### Scenario: Both generated policy sections match actual loading
- **WHEN** actual qualified context has Frame Decision Rules and Working mode guidance
- **THEN** one initial selected delivery supplies turn guidance, later internal requests get no fresh CGF body and all actual-mode safeguards remain available

#### Scenario: Partial kernel retains safe initial recovery
- **WHEN** essential stable guidance is absent or unqualified because the session has no OSGK managed block marker
- **THEN** existing qualified self-contained initial/manual serving is available but essential later-context absence blocks effects, not permits repeated automatic fallback; a marker with cut-off rules is divergence and continues with the warning

#### Scenario: Newly validated GOVERNED state does not grant admission
- **WHEN** initial/new or continuing GOVERNED state validates
- **THEN** initial/new work passes the receiving gate while continuing work resumes actual progress, and native recording or validation grants no effect permission

#### Scenario: All mode scopes survive reduced action text
- **WHEN** selected instructions rely on matching stable policy
- **THEN** OPERATE scope, informed bounded DIRECT and READ-ONLY no-effects remain binding and unresolved assessment blocks dependent effects

### Requirement: Confirmation invocation outcomes are independent of shell output visibility
The qualified Pi Bash integration SHALL distinguish canonical confirmation
attempts from ordinary Bash using qualified invocation-scoped evidence
established before semantic serving. One supported canonical confirmation per
native tool call, including standalone and unchanged-stdout `tee`, SHALL
produce a correlated outcome with truthful semantic validation, native
recording and durability status.

#### Scenario: One standalone or unchanged tee submission
- **WHEN** one qualified canonical confirmation invocation completes standalone or with unchanged stdout through `tee`
- **THEN** the changed determination is correlated to the actual call and its native recording status is truthful, so qualified later continuation uses the changed state or explicit recording uncertainty rather than the older state

#### Scenario: Extra output redirection or indirect execution
- **WHEN** a confirmation enters the supported canonical execution path with additional output, redirected output or indirect execution within the qualified Bash call
- **THEN** its supported correlated outcome or explicit qualified refusal/known uncertainty is reported independently of arbitrary stdout parsing, no known superseding determination silently falls back to older state, and no universal detection claim is made for activity outside that boundary

#### Scenario: Several confirmations share a Bash call
- **WHEN** more than one confirmation is attempted within one Bash tool call
- **THEN** multiple-attempt or unresolved association is disclosed without fabricated single-transition recording, unsupported zero-effect claims or automatic replay

#### Scenario: Missing interrupted or ambiguous confirmation result
- **WHEN** qualified attempt evidence establishes that serving may have occurred but matching completion or native append is missing, interrupted, conflicting or ambiguous
- **THEN** actual known effects and uncertainty are preserved, obsolete guidance is retired after known supersession, and matching native reopen does not silently recover older state from surviving uncertain evidence, without claiming unobserved crash-safe persistence

#### Scenario: An unrelated command fails
- **WHEN** an ordinary Bash command fails with no qualified confirmation attempt or independently effective source/native contradiction, while prior Governance history remains otherwise qualified
- **THEN** the actual command error remains visible and matching qualified continuation retains its exact prior state, independently of current permission and receiving-workflow gates

#### Scenario: Literal arguments and noninvocation text
- **WHEN** typed provenance contains shell-sensitive literal characters or an ordinary command merely mentions the confirmation CLI
- **THEN** literal input is preserved through qualified argument transport and mention alone is not falsely classified as a served confirmation

### Requirement: Local checked-out target coverage
Routine target discovery and qualification SHALL inspect the current checkout and present, qualified Git-registered same-repository worktrees, including uncommitted canonical markers, without enumerating unchecked-out local branches or fetched remote-tracking trees, fetching or mutating worktrees. A local ref or a missing registered checkout SHALL NOT establish target availability.

#### Scenario: Uncommitted target in another local checkout
- **WHEN** another present qualified worktree contains an uncommitted canonical marker, including a space-path or detached checkout
- **THEN** it appears once with actual root/path/branch provenance and no fetch or file mutation

#### Scenario: Missing or unsafe listed worktree
- **WHEN** a registered checkout is absent, unsafe, foreign or unreadable
- **THEN** actual absent or incomplete coverage is reported; necessary selected-target checks fail closed on unavailable evidence and no placement or absence is invented

#### Scenario: Target on a noncanonical checked-out branch
- **WHEN** a target is found in a present checkout but not confirmed in a checked-out default source
- **THEN** the observed branch is labelled and detached or unknown placement remains explicit

#### Scenario: Unchecked-out refs contain targets
- **WHEN** an identity exists only on a local branch or fetched remote-tracking ref without a present qualified checkout
- **THEN** it is omitted from ordinary inventory without claiming global nonexistence, recreating it or authorizing checkout

#### Scenario: Selected source changes before validation
- **WHEN** the selected target's source, branch, checkout or archive evidence changes between observation and submission
- **THEN** affected validation refuses stale evidence while unrelated target changes do not force a full inventory

#### Scenario: Local active and archived sources conflict
- **WHEN** qualified inspected local sources contain both active and archived markers for one identity
- **THEN** structured evidence retains the conflict and qualification does not resurrect the identity

#### Scenario: Archive exists only outside local checkout scope
- **WHEN** an externally arranged fixture contains a local active marker and an archived counterpart only on an unchecked-out ref outside local acquisition
- **THEN** ordinary acquisition makes no global absence or archive-clearance assertion, does not inspect or fetch that ref, and retains independent receiving-workflow admission
- **AND** creation, if proposed, independently requires remote duplicate admission; local output does not claim to have observed the hidden archive

### Requirement: Compact checked-out target placement
Ordinary output SHALL list each eligible target once. Confirmed presence in an inspected present default checkout SHALL be unlabelled; otherwise one evidenced own checked-out branch or deterministic present local fallback SHALL represent it. Detached and unknown placement SHALL be distinguished and missing default coverage SHALL be stated once. Unchecked-out origin/local copies SHALL not appear as fallback locations.

#### Scenario: Target shared with checked-out default
- **WHEN** a target exists in an inspected default checkout and other checkouts
- **THEN** one unlabelled row appears and all observed sources remain in audit

#### Scenario: Several local checkouts share one target
- **WHEN** multiple present local sources contain one identity
- **THEN** one preferred observed label appears without duplicate copies or a claim of unique placement

#### Scenario: Only unchecked-out remote location exists
- **WHEN** only a fetched remote tree contains the target
- **THEN** ordinary local inventory omits it and states its local-only limit rather than presenting a remote location as available

### Requirement: Native failure diagnostics preserve bounded observed causes
The native confirmation wrapper SHALL preserve a safe bounded diagnosis before private transport cleanup when discovery, verification or recording fails. It SHALL distinguish positively established failure phase/cause, abort versus timeout, attempt/completion presence or unknown status and applicable call correlation.

#### Scenario: Abort before and after attempt
- **WHEN** native cancellation occurs before any positively absent attempt or after qualified attempt evidence appears
- **THEN** available observations distinguish those states, unknown discovery remains unknown and possible serving after attempt remains safely unresolved

#### Scenario: SDK timeout occurs
- **WHEN** native Bash expires its numeric timeout
- **THEN** the diagnostic identifies positively observed timeout separately from cancellation and the supplied value retains seconds semantics

#### Scenario: Completion evidence is missing multiple invalid or mismatched
- **WHEN** the wrapper positively observes one of those verifier failures
- **THEN** it returns that bounded cause where established, retains uncertainty, correlates only qualified facts and cleans private transport without replay

#### Scenario: Valid result has uncertain recording
- **WHEN** semantic validation succeeds but later append, association or durability is uncertain
- **THEN** the known validated result is retained separately from recording uncertainty and neither successful durable history nor reusable old state is invented

#### Scenario: Exception contains sensitive text
- **WHEN** a failure contains private paths, credentials or transcript content
- **THEN** only declared safe phase/cause facts survive cleanup and sensitive raw text is not retained as diagnosis

### Requirement: Later requests in a turn receive at most one compact qualified reminder
Later model requests in the same human turn SHALL receive at most one compact,
non-semantic qualified current mode/frame reminder derived from that delivery.
Source/session/worktree/ancestry qualification and native result/receipt
checks SHALL continue at later context boundaries before a reminder is used.

#### Scenario: Second and later model requests receive no fresh projection
- **WHEN** a successfully served input has no newer delivered human occurrence and another model request is made
- **THEN** the context hook emits no additional preparation, action/receipt or complete work body, but supplies at most one compact qualified mode/frame reminder while needed source/native checks continue

#### Scenario: Several tool calls do not restart Governance
- **WHEN** one input causes several internal tool/model cycles
- **THEN** none causes another automatic preparation or complete procedure projection, each later request receives at most one current reminder, and hook counts are not counted as human turns or semantic injections

### Requirement: The within-turn reminder identifies the current frame without granting permission
The within-turn reminder SHALL identify the current working mode and, for
GOVERNED, target and authorized entry; reference maintained applicable
working-mode guidance; and state that it continues the same turn without
restarting confirmation or granting permission.

#### Scenario: Source-owned within-turn reminder guidance
- **WHEN** the qualified Pi integration renders a within-turn reminder for an established state or the pending Establish procedure
- **THEN** its agent-facing wording comes from one declared and source-identity-bound Governance action-family instruction source, with only validated current fields substituted; the Pi adapter retains qualification and delivery timing, and rendering creates no new semantic confirmation, preparation, native action, receipt, persistent context or effect permission

#### Scenario: Second and later model requests receive no fresh projection
- **WHEN** a successfully served input has no newer delivered human occurrence and another model request is made
- **THEN** the context hook emits no additional preparation, action/receipt or complete work body, but supplies at most one compact qualified mode/frame reminder while needed source/native checks continue

### Requirement: Within-turn reminders are ephemeral and distinct from delivery evidence
The within-turn reminder SHALL be replaced after validated state change,
invalidated on stale/failed/conflicting/uncertain qualification, remain
ephemeral, and neither accumulate nor create preparation/action/delivery
receipts. No extra semantic delivery or permission may be inferred from hook
execution. Preparation, native receipts, complete procedure projection,
compact reminder, semantic determination and provider-token processing SHALL
remain distinct.

#### Scenario: Valid determination retires prior contextual guidance
- **WHEN** a new complete determination semantically validates, even with uncertain later recording
- **THEN** it supersedes obsolete contextual state and reminder immediately without claiming reusable history, provider acceptance or persistence; a later reminder can reflect only the newly qualified state

#### Scenario: Required continuing context is unavailable
- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or applicable workflow instructions
- **THEN** no current reminder is shown as qualified and affected work stops or follows one existing qualified source/manual recovery without assuming model memory or automatically repeating the full packet

### Requirement: Essential later context comes from stable sources rather than repeated packets
Stable loaded policy, actual conversation/results and applicable workflow
instructions SHALL supply essential later context; absence/uncertainty SHALL
stop affected work or use one existing qualified recovery, not routine
full-packet repetition.

#### Scenario: Required continuing context is unavailable
- **WHEN** later work lacks qualified essential kernel, current state, restrictions, reminder evidence or applicable workflow instructions
- **THEN** no current reminder is shown as qualified and affected work stops or follows one existing qualified source/manual recovery without assuming model memory or automatically repeating the full packet

#### Scenario: Unchanged frame requires no completion acknowledgment
- **WHEN** existing state remains applicable during normal internal continuation
- **THEN** neither semantic resubmission nor a completion acknowledgment is required; unresolved assessment still blocks dependent effects and transport observations grant no permission

### Requirement: Automatic context failure guidance is actionable and privacy-bounded
The adapter SHALL provide actionable, privacy-bounded guidance: safe observed
stage/code, known and unknown outcomes, necessary diagnostic inspection and a
fresh invocation through the existing repository-root confirmation CLI when
source/tools/host qualification is available.

#### Scenario: Pre-model preparation fails before qualified delivery
- **WHEN** automatic preparation fails before qualified instructions are delivered
- **THEN** no reusable frame is inferred, dependent effects pause and safe diagnosis/fresh existing CLI qualification is permitted when available, without assuming the whole turn had no effects

### Requirement: Successful manual results supersede failure guidance without replay
A successfully delivered, positively validated current manual instruction
result SHALL supersede a prior automatic failure message for the current
request without manufacturing persistent instructions, native delivery
receipts, permission or reusable history. Unknown or partial outcomes SHALL
NOT be automatically replayed. Hooks SHALL NOT recursively reinvoke themselves
or silently dispatch CLI recovery.

#### Scenario: Manual retrieval succeeds after automatic failure
- **WHEN** a fresh current manual instruction result is positively validated and successfully delivered with actual tool-result visibility
- **THEN** it supersedes the old automatic failure guidance on subsequent requests in that turn, while retained failure events, unknown recording and normal permission/source/native/receiving gates remain intact

#### Scenario: Manual retrieval fails or loses its result
- **WHEN** fresh manual retrieval fails, is incomplete or its result visibility is unknown or lost
- **THEN** a concrete blocker is reported, uncertainty remains and no automatic retry, stale-frame reuse or fabricated successful delivery follows

#### Scenario: Failure follows possible native append
- **WHEN** projection or receipt verification fails after an append may have occurred
- **THEN** known append/projection outcomes and uncertainty remain distinct, attempted delivery reuse is suppressed and no blind replay or provider-acceptance/persistence claim follows

### Requirement: Failure metadata stays private and no recovery controller is added
Failure metadata and projected guidance SHALL NOT expose raw exceptions,
provenance, shell arguments, private model content or credentials. No new
semantic mode, recovery controller or persistent store SHALL be introduced;
healthy automatic delivery SHALL retain zero model-issued retrieval calls.

#### Scenario: Recovery guidance preserves privacy and existing architecture
- **WHEN** automatic context delivery fails and failure metadata or recovery guidance is produced
- **THEN** neither exposes raw exceptions, provenance, shell arguments, private model content or credentials, and no new semantic mode, recovery controller or persistent store is introduced

#### Scenario: Healthy delivery keeps zero model-issued retrieval calls
- **WHEN** healthy automatic context delivery proceeds
- **THEN** it retains zero model-issued retrieval calls

### Requirement: Public state input retires while the internal object API remains
Public --state SHALL retire after supported consumer assessment; a concrete
external compatibility dependency SHALL return to Plan Review, not silently
retain dual interfaces. The internal structured object API SHALL remain.

#### Scenario: Current help and consumers expose one interface
- **WHEN** model instructions, help, catalog, guides and current generated views are prepared
- **THEN** they expose flag submission only, existing direct consumers are migrated, historical captures remain unchanged, and any concrete supported external dependency returns to owner disposition

### Requirement: Missing mode refuses and argv input keeps native bounds
Missing mode SHALL refuse without preparation or Resolve. Existing native
bounds SHALL apply to argv-derived input; diagnostics SHALL be
specific/actionable without unnecessarily echoing provenance.

#### Scenario: Required input is missing or empty
- **WHEN** mode is missing or GOVERNED target/entry/provenance is missing or empty
- **THEN** typed actionable refusal identifies required input without preparation, successful state or provenance echo

#### Scenario: Invalid finite arguments fail closed
- **WHEN** duplicate/unknown options, unsupported values, invalid identities or incompatible combinations are supplied
- **THEN** submission refuses through finite parser/schema diagnostics without weakening semantic validation

#### Scenario: Shell-sensitive provenance is transported literally
- **WHEN** provenance contains apostrophes, quotes, newlines, dollar substitution or backticks
- **THEN** documented qualified shell escaping or existing safe argv transport preserves one literal bounded argument without unintended shell effects; unsafe representation stops before execution and diagnostics do not unnecessarily expose prose

### Requirement: Changed meaning is a new determination and knowledge gaps are not modes
Changed meaning SHALL be recorded as a new determination; there SHALL be no
reset/clear operation, cleared semantic state or automatic restoration.
Missing history, unanswered confirmation and interrupted invocation SHALL be
knowledge conditions, not a fifth mode.

#### Scenario: Changed determination supersedes prior mode
- **WHEN** the owner qualifies departure from GOVERNED to OPERATE
- **THEN** a new non-governed determination supersedes the old result without reset or dormant frame

#### Scenario: Returning after departure
- **WHEN** the owner returns to a formerly governed target
- **THEN** new establishment uses still-applicable authentic grants and never revives revoked permission from history

### Requirement: Authorized entry names the authorized workflow and the frame excludes progress
No legacy nullable compatibility is supported. `authorizedEntry` SHALL identify the workflow
the owner authorized entering, not the current workflow phase. The frame SHALL
contain no direct-work or standalone-documentation target or entry, free-text
continuing grant, derived new/existing state, placement, current action,
status, phase, sequence, directive, handoff, or `Next`.

#### Scenario: A legacy lifecycle field is supplied
- **WHEN** a v5 frame includes currentAction, status, route, authorizedSequence, grant, directive, placement, new/existing state, or Next
- **THEN** validation rejects it rather than silently preserving it elsewhere

#### Scenario: Question reuses authorized entry
- **WHEN** the owner asks a question without changing target or lifecycle-entry authority
- **THEN** the frame is reused without amendment or other frame write

#### Scenario: Standing workflow restriction does not change entry
- **WHEN** the owner says no edits are allowed from now on but does not revoke lifecycle entry
- **THEN** the current session/workflow enforces the restriction without changing the frame or requiring durable directive storage

### Requirement: Facts never grant frame permission and receivers apply their own gate
Facts, schema validity, stored bytes, and a branch candidate SHALL NOT grant permission. A receiving workflow SHALL apply its independent gate.

#### Scenario: Facts never grant frame permission and receivers apply their own gate has a relevant witness
- **WHEN** a fact, valid schema, stored bytes or branch candidate is available
- **THEN** it grants no permission and the receiving workflow still applies its independent gate

### Requirement: Null entries refuse and non-frame paths stay outside the entry table
Null entry SHALL be rejected; standalone discussion SHALL use READ-ONLY. No
obsolete-state migration is supported. Change Update SHALL remain a
workflow-internal correction successor. Direct work and standalone Manage
Documentation SHALL remain non-frame paths. Governance SHALL NOT decide plan
readiness or delivery status to determine semantic compatibility.

#### Scenario: Existing incomplete change requests Execute
- **WHEN** the owner names an existing change with an incomplete plan and authorizes Execute
- **THEN** Governance accepts the semantic target/entry pairing and the Execute gate independently rejects plan readiness

#### Scenario: Non-frame direct work
- **WHEN** the owner requests one bounded direct edit outside a governed target
- **THEN** ordinary new-input qualification applies; after sufficient authentic destination direction new determination records DIRECT without a fake target, while informed current-request scope, declaration and qualified default placement govern the edit

#### Scenario: Standalone documentation outside the frame
- **WHEN** the owner requests standalone documentation outside a governed target
- **THEN** after any required approved departure, a new determination records DIRECT with no fake target and Manage Documentation applies its own admission and scope on qualified default placement; no fifth mode or documentation entry is stored

### Requirement: Clearly identified new targets may be acquired through their creation workflow
An authentic request for a clearly identified new target MAY acquire an absent
roadmap, improvement or change when its compatible owner-facing creation
workflow is respectively Roadmap Develop, Improvement Capture or Change
Initiate. Catalog absence alone SHALL NOT make that request unresolved; a
matching canonical existing target SHALL NOT be reinvented as new.

#### Scenario: New roadmap absent from catalog
- **WHEN** authentic owner meaning clearly starts a new roadmap and no matching canonical roadmap exists
- **THEN** Governance acquires a roadmap target, derives newness, and accepts Roadmap Develop as compatible subject to its independent gate

#### Scenario: New improvement absent from catalog
- **WHEN** authentic owner meaning clearly starts a new improvement and no matching canonical improvement exists
- **THEN** Governance acquires an improvement target, derives newness, and accepts Improvement Capture as compatible subject to its independent gate

#### Scenario: Ambiguous candidate names
- **WHEN** one owner reference plausibly matches more than one governed kind or identity
- **THEN** qualification returns unresolved without using the current branch to choose

### Requirement: The agent and workflow choose actions while entry routes stay the sole inventory
The agent and applicable workflow SHALL use the newest request, confirmed
target and authorized entry, active workflow state, and workflow contract to
choose immediate actions. Governance's Entry routes table SHALL be the sole
canonical non-null route inventory; target-kind compatibility SHALL remain
independently validated. An entry SHALL NOT by itself admit a workflow or
authorize its effects.

#### Scenario: Workflow recommends a next action
- **WHEN** a workflow returns control after its own gate
- **THEN** it may report a recommended next action separate from the frame and confirmation result

#### Scenario: A support skill is considered as an entry
- **WHEN** an owner requests an entry absent from the compatible owner-facing table, including Change Update or direct-work
- **THEN** confirmation refuses the unknown identifier rather than inventing an entry

### Requirement: Automatic successors and workflow configuration keep the originating entry
A canonical automatic successor SHALL use its predecessor result and receiving
gate under the unchanged originating frame. Reviewer-model or other workflow
configuration SHALL NOT itself change entry authority.

#### Scenario: Current workflow differs from authorized entry
- **WHEN** Change Initiate completes and canonically hands a valid result to Plan Review
- **THEN** Plan Review applies its own gate under the unchanged Change Initiate entry without authority mismatch or establishment solely for the handoff

### Requirement: After-validation guidance presents conditional admission restoration and reconstruction
The after-validation action's complete effective source-owned guidance
(generated common/matching obligations plus dynamic prompt, or qualified
initial/manual self-contained serving without repeated automatic packets)
SHALL present conditional genuine initial/new skill admission,
same-continuing-work current-gate restoration and uncertain-position
reconstruction.

#### Scenario: Every canonical route receives the shared handoff
- **WHEN** an initial or genuinely new GOVERNED destination with compatible non-null entry from the canonical Entry routes table is established successfully
- **THEN** the validated result names the route/skill and complete effective post-validation guidance conditionally instructs initial admission without granting readiness or effects

#### Scenario: Identical frame establishment protects later continuation
- **WHEN** Execute entry has advanced through an authentic handoff to Review outside the frame, then fresh same-work establishment occurs for the same continuing work
- **THEN** rendered guidance explicitly resumes the applicable current workflow/gate and does not unconditionally instruct Execute restart; no persistent workflow/restoration/history field is added

### Requirement: The agent qualifies handoff branches from authentic records
The agent SHALL qualify genuine initial/new skill admission, same-continuing-work current-gate restoration and uncertain-position reconstruction from authentic conversation and workflow-owned records/predecessor results/direction; the runtime SHALL NOT infer them from entry or accept a trusted restoration flag.

#### Scenario: Identical frame establishment protects later continuation
- **WHEN** Execute entry has advanced through an authentic handoff to Review outside the frame, then fresh same-work establishment occurs for the same continuing work
- **THEN** rendered guidance explicitly resumes the applicable current workflow/gate and does not unconditionally instruct Execute restart; no persistent workflow/restoration/history field is added

#### Scenario: Initial handoff does not control every later phase
- **WHEN** a later canonical automatic workflow handoff differs from originating authorizedEntry
- **THEN** the receiver's independent gate applies under unchanged originating entry and no new initial establishment handoff is forced solely for that phase

### Requirement: Route resolution validates real skills and keeps instructions in canonical obligations
Entry routes SHALL remain the sole inventory; resolution SHALL validate
member, route naming, safe real skill path/file/frontmatter and return
route/path/display/ purpose metadata. Substantive receiving instructions SHALL
belong to the canonical common/matching obligations and declared procedure,
not resolver code.

#### Scenario: Selected route or skill is invalid
- **WHEN** the route is outside the canonical inventory or the skill file is missing, unsafe, linked or has mismatched frontmatter
- **THEN** establishment refuses with the specific recovery before accepting state and does not render a successful workflow handoff

### Requirement: GOVERNED output shows entry provenance and placement without progress state
GOVERNED output SHALL show its validated non-null entry/skill,
target/provenance and independent receiver gate; null entry SHALL be rejected
before successful validation. Preserve current structured/readable
values/effects and truthful actual placement/ partial-recording diagnostics
without storing workflow progress in the semantic frame.

#### Scenario: Confirmed state includes provenance before next action
- **WHEN** GOVERNED establishment or unchanged confirmation renders current state
- **THEN** mode, target, authorized workflow and concise provenance precede conditional entry/restoration or unchanged resume guidance, with workflow position separately owned

#### Scenario: Null entry has no lifecycle handoff
- **WHEN** submitted GOVERNED input has null authorizedEntry
- **THEN** validation rejects it with a typed diagnostic/fix and no successful handoff or compatibility discussion action

### Requirement: Post-establishment policy follows stable minimal-action guidance
Stable post-establishment/continuing policy SHALL follow
agent-action-runtime’s “Stable working mode guidance support minimal actions”:
common plus the selected mode obligations in effective instructions, qualified
actual loaded-kernel omission or qualified initial/manual self-contained
serving, never repeated automatic packets.

#### Scenario: Initial handoff does not control every later phase
- **WHEN** a later canonical automatic workflow handoff differs from originating authorizedEntry
- **THEN** the receiver's independent gate applies under unchanged originating entry and no new initial establishment handoff is forced solely for that phase

### Requirement: Minimal action text keeps every receiving and recording safeguard
Minimal action text SHALL NOT remove receiving admission, current scope/permission, DIRECT informed choice, READ-ONLY no effects, reassessment or native recording/source/recovery safeguards.

#### Scenario: Minimal action text keeps every receiving and recording safeguard has a relevant witness
- **WHEN** minimal action text is served
- **THEN** receiving admission, current scope/permission, informed DIRECT choice, READ-ONLY no effects, reassessment and native recording/source/recovery safeguards remain

### Requirement: Verified native resumes may use matching history while new contexts establish fresh
A verified native Pi resume in the same repository/worktree and matching
active conversation branch MAY use matching history as context. New sessions,
forks/tree branches, changed worktrees or unverified bindings SHALL establish
their own determination. Old logs, tracked files and Phoenix SHALL NOT
activate a frame.

#### Scenario: Matching genuine resume or replacement process
- **WHEN** the current Pi process is the existing process or a replacement process, and supported native evidence verifies the same Pi session, active branch ancestry, canonical repository/worktree, compatible source identity and matching visible terminal result without an intervening fresh-context condition
- **THEN** matching bounded same-session prior results may supply context, with fresh agent judgment and independent workflow gates; process identity and lifecycle-event label alone decide neither reuse nor authority

#### Scenario: New or forked context
- **WHEN** a session is new, forked, rewound, tree-switched or its binding is unverified
- **THEN** no former determination is activated and the context requires its own authentic establishment
- **AND** a new process is not automatically a new semantic context; when its native continuity cannot be verified it is treated as fresh

### Requirement: Durable records may evidence an already sufficient grant
Authentic durable records MAY evidence an already sufficient grant; a new
session SHALL NOT automatically force repetition of that grant.

#### Scenario: Durable grant is sufficient
- **WHEN** a new session can inspect an authentic unrevoked grant whose scope remains sufficient
- **THEN** the agent may use it as evidence while establishing, without asking again solely because the session is new

#### Scenario: Durable grant is absent or revoked
- **WHEN** a file or old result exists but authentic applicable authority is absent, revoked or insufficient
- **THEN** no record presence or content digest permits the effect

### Requirement: History has no separate accepted-state store and projections distinguish result kinds
The supported harness adapter SHALL NOT maintain a separate accepted-frame
database, mutable current-state cache, observation note, semantic generation,
cross-session registry or authority replay engine. On-demand projections SHALL
distinguish submitted determinations from instructions, observations, errors
and missing results.

#### Scenario: Projection is requested
- **WHEN** a consumer requests relevant prior outcomes
- **THEN** the bounded projection is computed without writing a semantic cache or duplicating native transcripts

#### Scenario: Unrelated action and incomplete relevant result
- **WHEN** an unrelated action and a later interrupted Governance call exist
- **THEN** unrelated action does not replace Governance context; incomplete relevant result remains uncertainty, not old permission

### Requirement: Nothing in history certifies permission and lookup uses the latest relevant determination
No repository, task or log status or content digest SHALL certify permission,
applicability, execution, review or acceptance. Lookup SHALL use the latest
relevant determination with later relevant uncertainty, not search backward
past non-governed determinations for a GOVERNED frame.

#### Scenario: Later non-governed result
- **WHEN** GOVERNED is followed by a successful READ-ONLY determination
- **THEN** lookup presents READ-ONLY and cannot resurrect the old frame

### Requirement: Establish rules and healthy continuation need no extra retrieval
Establish SHALL have the same effective rules without unconditional
target.catalog. Healthy unchanged continuation SHALL require no model-issued
CGF retrieval or re-establishment.

#### Scenario: Healthy continuation
- **WHEN** prior context is healthy and the agent judges current input unchanged
- **THEN** generic continuation with the current mode in Command result is present before the first request, no model-issued CGF retrieval or establishment occurs, and native evidence does not attest subsequent compliance/work

### Requirement: Changed state submits directly while uncertainty uses clarification
Complete authorized fresh or modified state SHALL submit directly through
establish --mode <mode>; uncertainty SHALL use direct owner clarification or
pure on-demand target evidence, not Resolve or a second semantic ruleset.

#### Scenario: Clear changed determination
- **WHEN** authentic owner direction clearly supplies a complete changed mode, target or entry and any required approval
- **THEN** Establish or the selected continuation permits direct complete submission only after explicit prior-state switch approval when required; native delivery and submission remain distinct

#### Scenario: Uncertain changed determination
- **WHEN** mode, target, entry, permission, identity or applicability is ambiguous, inferred, conflicting or dependent on discovery
- **THEN** the ordinary procedure asks the missing decision/approval or obtains pure target evidence before dependent work or submission

### Requirement: Inferred mode or target switches need explicit destination approval
Mode/target switching SHALL require explicit approval for the exact proposed
destination when the proposed new mode or GOVERNED target/workflow is inferred
rather than explicitly directed; that exception waives only separate switch
approval, not destination authority, receiving admission, action permission or
informed bounded DIRECT choice; clear compatible same-target entry direction
SHALL suffice without a second switch approval.

#### Scenario: Clear changed determination
- **WHEN** authentic owner direction clearly supplies a complete changed mode, target or entry and any required approval
- **THEN** Establish or the selected continuation permits direct complete submission only after explicit prior-state switch approval when required; native delivery and submission remain distinct

### Requirement: Native validation history and delivery evidence stay distinct
Native validation independently checks current input/evidence; history is
context, not authority. Automatic assembly/delivery SHALL remain distinct from
real tools and semantic determination, with truthful native receipts/outcomes.
CLI retrieval remains available for diagnostics/recovery; no semantic prepared
state is supported.

#### Scenario: Pending clarification answer
- **WHEN** a new human message answers a preceding Governance question
- **THEN** it receives ordinary qualified preparation and one first-request projection, interpreted with the question/current context; unchanged state is retained or authorized changed state validates, with unresolved effects stopped

### Requirement: Confirmation rule inclusion means complete effective instructions
Rule inclusion in “Ordinary healthy confirmation uses one actual invocation” and “Establish rules and healthy continuation need no extra retrieval” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Confirmation rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Ordinary healthy confirmation uses one actual invocation” and “Establish rules and healthy continuation need no extra retrieval”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Confirmation rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Confirmation rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Confirmation rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Instruction delivery needs no second serving engine or public executor
Instruction delivery SHALL NOT require a second Governance-owned serving
engine. The existing public family MAY remain the front door; no public
generic executor, dynamic plugin loader or executable YAML is required.

#### Scenario: Disposable alternate action
- **WHEN** a bounded test-only action uses the shared structural contract and renderer
- **THEN** it serves through the same loader/transport/record path without changing Governance policy or shipping another lifecycle action

### Requirement: History projections are size-bounded and Pi owns persistence
Each serialized entry and relevant projection SHALL be at most 64 KiB. An
oversize or incomplete projection SHALL be disclosed as unusable, not silently
truncated into complete context. Pi SHALL own persistence/session lifetime;
OSGK SHALL NOT add history expiry, aggregate quotas, cleanup locks or a second
session file without a separately dispositioned concrete native gap. The
retired confirmFrameAudit/OSGK_CONFIRM_FRAME_AUDIT facility SHALL remain
absent.

#### Scenario: Malformed full or unavailable history
- **WHEN** history is malformed, unavailable, oversize or cannot safely be associated
- **THEN** the condition is disclosed and otherwise sufficient current facts/input permit fresh determination without history

### Requirement: Unavailable history disables reuse and requires fresh determination
History availability SHALL NOT be permission or a prerequisite to fresh
semantic confirmation. Missing, malformed, unavailable, unrecorded or
ambiguous history SHALL disable reuse/recovery and require fresh determination
from current input, required facts and canonical evidence.

#### Scenario: Malformed full or unavailable history
- **WHEN** history is malformed, unavailable, oversize or cannot safely be associated
- **THEN** the condition is disclosed and otherwise sufficient current facts/input permit fresh determination without history

#### Scenario: Interrupted invocation
- **WHEN** an invocation has no safely recoverable immediate result
- **THEN** its outcome remains unknown, history reuse is omitted and fresh confirmation never revives prior authority

### Requirement: Recording failures are disclosed without invalidating valid determinations
If current semantic/fact/source checks succeed, history-write failure SHALL
NOT invalidate that determination. Recording status, including unknown or
deferred durability, SHALL be disclosed; later calls SHALL NOT claim reuse
from an unavailable result. No automatic effect replay is permitted.

#### Scenario: Native write fails after valid determination
- **WHEN** current semantic/input/fact/source validation succeeds but append fails or durability is ambiguous
- **THEN** the valid current result is returned with false/unknown recording status and no guaranteed later recovery

#### Scenario: Lost stdout with available native result
- **WHEN** stdout is lost but a matching structured result exists on the current branch
- **THEN** explicit recovery may inspect it without replay; if no result is available recovery is unknown and confirmation establishes fresh

### Requirement: Mode-less Establish fails with typed guidance and no alias
Establish without --mode SHALL fail with typed establishment-mode-required and
guidance to submit establish --mode <mode> or retrieve target evidence via
actions facts --fact target.catalog. No alias SHALL remain absent a
demonstrated supported-client dependency.

#### Scenario: No-state Establish is retired
- **WHEN** establish is called without --mode
- **THEN** typed establishment-mode-required supplies submission or pure-facts guidance without state, preparation record or semantic action

### Requirement: Preparation-only consumers retire while delivery safeguards remain
Preparation-only status/projection/binding/retirement consumers SHALL be removed once no consumer remains; independently necessary retention SHALL be demonstrated explicitly. Automatic pre-model assembly, source identity, native non-chat delivery receipts, successful-validation currentDelivery retirement, history/context bounds, ordinary input/result qualification and failure/no-authority-resurrection SHALL remain.

#### Scenario: Preparation consumers retire only when unused
- **WHEN** no preparation-only consumer remains and independently necessary retention is explicitly demonstrated
- **THEN** preparation-only consumers are removed and independently necessary retention and the existing native safeguards remain

### Requirement: Native Pi session identity is verified separately from process identity
Native session/call/active-branch identity SHALL be supplied and verified
through the compatible public interface, distinguished from
orchestration/process and runtime invocation identities. Restart alone SHALL
NOT invent a session or prove resume.

#### Scenario: Orchestrator or provider-process replacement
- **WHEN** Paseo replaces the Pi process
- **THEN** actual orchestrator/process identity is recorded separately and replacement itself supplies no semantic-session conclusion; the adapter separately verifies native session and active-branch continuity
- **AND** when continuity is verified, matching same-session history may be considered normally
- **AND** when continuity is unavailable, conflicting or ambiguous, confirmation establishes fresh without fabricating continuity or cross-session authority

### Requirement: Unverified identity disables reuse and stops only required confirmation
Unverified native identity SHALL visibly disable same-session
reuse/correlation and require fresh context. Only inability to establish a
fact required for current confirmation SHALL stop it; no unsupported route is
thereby qualified.

#### Scenario: Unsupported identity
- **WHEN** a direct call has only fabricated or unverified harness/environment identity
- **THEN** history reuse is visibly unavailable and fresh current confirmation is permitted only with sufficient required facts; it cannot fabricate Pi IDs or claim qualified resume/support

#### Scenario: Version eligibility does not establish native identity
- **WHEN** Pi meets the minimum but its native identity or required interface cannot be verified
- **THEN** the runtime SHALL preserve fresh-context and confirmation safeguards, disable unverified reuse and correlation, and SHALL NOT claim qualified support from the version number alone

### Requirement: Semantic contracts stay harness-neutral without parity matrices
Semantic contracts SHALL remain harness-neutral; private adapter data MAY name
Pi. No Codex parity, standalone-Pi or platform matrix is introduced;
maintenance under old qualified rules is not Pi proof.

#### Scenario: Pi-specific adapter behavior is maintained
- **WHEN** Pi-specific adapter behavior is maintained
- **THEN** semantic contracts remain harness-neutral, private adapter data may name Pi, and no Codex parity, standalone-Pi, or platform matrix is introduced

### Requirement: Telemetry correlation is observational and never selects a frame
Private determination/invocation reference is observational correlation;
digest equality SHALL NOT equate approval, validity or anonymity. The runtime
SHALL never read Phoenix to select a frame.

#### Scenario: Telemetry is unavailable
- **WHEN** local recording/action succeed but telemetry projection or consumer fails
- **THEN** operational success remains valid and observational availability is reported separately

#### Scenario: Local recording fails
- **WHEN** native contextual recording fails or is ambiguous
- **THEN** a valid current determination is returned with false/unknown recording availability; stdout/telemetry do not prove durable history

### Requirement: Continuation applies only the current mode obligations
The generic continuation SHALL reference the shared Continue or Modify
procedure and AGENTS.md obligations, applying only the current mode. Other
three mode obligation bodies SHALL be absent from dynamic serving; the
generated kernel contains all four conditional subsections.

#### Scenario: Narrow mode continuation
- **WHEN** Establish or the generic continuation is selected
- **THEN** its complete procedure and shared Frame Decision Rules render without unconditional catalog; a continuation receives common/matching obligations in effective instructions and no other dynamic mode obligation body

### Requirement: One after-validation action supplies a minimal mode prompt
One generic after-validation action SHALL supply a minimal prompt applying
obligations for the validated mode, without full reassessment; stable
common/matching obligations SHALL remain available in effective instructions,
with qualified initial/manual self-contained serving without repeated
automatic packets.

#### Scenario: Narrow mode continuation
- **WHEN** Establish or the generic continuation is selected
- **THEN** its complete procedure and shared Frame Decision Rules render without unconditional catalog; a continuation receives common/matching obligations in effective instructions and no other dynamic mode obligation body

### Requirement: Establish and Continue own approvals while Rules own semantics
Establish/common Continue SHALL own approvals, ordinary direct Governance
clarification, proposal-only approval/rejection/unclear replies, narrow
resolving inspection, dependent-work pause, on-demand evidence and submission.
Rules SHALL own mode, target, entry, provenance and one Submission, with no
separate enhanced/exception/full semantic layer. Mechanical detail belongs to
runtime/maintainer contracts.

#### Scenario: Agent needs Governance guidance
- **WHEN** an agent needs approval, clarification, evidence, or submission guidance during confirmation
- **THEN** Establish or common Continue supplies it, while the Rules define mode, target, entry, provenance, and Submission without a separate semantic layer

### Requirement: Unsafe instruction sources fail closed
Unsafe/missing/duplicate source anchors and unknown facts/IDs/presenters SHALL
fail closed; source integrity alone SHALL NOT imply included body or
authority.

#### Scenario: Instruction authoring defect
- **WHEN** a source names unknown facts or missing/duplicate rule headings
- **THEN** validation refuses the defect before delivery

#### Scenario: Unavailable catalog source
- **WHEN** a selected target source cannot be inspected
- **THEN** A names the actual coverage limitation and cannot claim target absence

### Requirement: Instruction rule inclusion means complete effective instructions
Rule inclusion in “Instructions contain only referenced facts and rules” and “Continuation applies only the current mode obligations” and “One after-validation action supplies a minimal mode prompt” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Instruction rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Instructions contain only referenced facts and rules” and “Continuation applies only the current mode obligations” and “One after-validation action supplies a minimal mode prompt”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Instruction rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Instruction rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Instruction rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Continuing instruction policy follows stable minimal-action guidance
Stable post-establishment/continuing policy SHALL follow
agent-action-runtime’s “Stable working mode guidance support minimal actions”:
common plus the selected mode obligations in effective instructions, qualified
actual loaded-kernel omission or qualified initial/manual self-contained
serving, never repeated automatic packets.

#### Scenario: Narrow mode continuation
- **WHEN** Establish or the generic continuation is selected
- **THEN** its complete procedure and shared Frame Decision Rules render without unconditional catalog; a continuation receives common/matching obligations in effective instructions and no other dynamic mode obligation body

### Requirement: Minimal instruction text keeps every receiving and recording safeguard
Minimal action text SHALL NOT remove receiving admission, current scope/permission, DIRECT informed choice, READ-ONLY no effects, reassessment or native recording/source/recovery safeguards.

#### Scenario: Minimal instruction text keeps every receiving and recording safeguard has a relevant witness
- **WHEN** minimal action text is served
- **THEN** receiving admission, current scope/permission, informed DIRECT choice, READ-ONLY no effects, reassessment and native recording/source/recovery safeguards remain

### Requirement: Stale or candidate success never certifies the frame while fresh diagnosis remains available
Candidate code, a readable working-tree file, an earlier snapshot, or
historical success SHALL NOT certify the current result as established.
Bounded necessary diagnosis and a freshly qualified invocation through the
same authoritative confirmation command SHALL remain permitted when available,
while dependent effects stay stopped; neither is a bypass or provisional
frame.

#### Scenario: Candidate confirmation fails
- **WHEN** the required entry command or qualification cannot establish a frame
- **THEN** the agent reports the failure and stops dependent work without
  invoking a renamed bypass or presenting a provisional frame as established

### Requirement: One Governance continuation references shared rules without rule bodies
The single continuation declaration SHALL reference the shared procedure,
Frame Decision Rules and the working mode guidance in AGENTS.md without
inserting rule bodies. Post-validation SHALL remain conditional and separate.
Resolve SHALL remain absent; generic Continue SHALL reference conditional
obligations without becoming an all-mode rule-body prompt. No new conditional
renderer, variants, procedure template or routing framework is required.

#### Scenario: Resolver is metadata only
- **WHEN** a compatible entry resolves to a skill
- **THEN** validated route/path/display/purpose feed declared source guidance and no hidden receiving-skill sentence is appended

#### Scenario: No undeclared completion
- **WHEN** a healthy selected source renders
- **THEN** no undeclared completion or reminder follows it

### Requirement: Actions own selected facts and inspection exposes the actual action model
Actions own selected facts/data/rules; semantic owner judgment is not a
pseudo-input. Default generated inspection SHALL expose actual
command/routes/procedures/facts/rules/effects, with schema/source detail
expandable; previews, actual facts and live results remain distinct.

#### Scenario: Owner inspects post-validation guidance
- **WHEN** an owner inspects a generic post-validation action in the shared catalog
- **THEN** its complete procedure and actual-data provenance are available without evaluating a variant matrix or creating session state

### Requirement: Pure observation creates no effects and qualification stays independent
Pure catalog/formatting/target-facts observation SHALL create no
determination/preparation/session/lock/network/model or lifecycle effect.
GOVERNED qualification and receiving admission remain independently owned.

#### Scenario: Owner inspects post-validation guidance
- **WHEN** an owner inspects a generic post-validation action in the shared catalog
- **THEN** its complete procedure and actual-data provenance are available without evaluating a variant matrix or creating session state

### Requirement: Action-family continuing policy follows stable minimal-action guidance
Stable post-establishment/continuing policy SHALL follow
agent-action-runtime’s “Stable working mode guidance support minimal actions”:
common plus the selected mode obligations in effective instructions, qualified
actual loaded-kernel omission or qualified initial/manual self-contained
serving, never repeated automatic packets.

#### Scenario: Owner inspects post-validation guidance
- **WHEN** an owner inspects a generic post-validation action in the shared catalog
- **THEN** its complete procedure and actual-data provenance are available without evaluating a variant matrix or creating session state

### Requirement: Action-family minimal text keeps every receiving and recording safeguard
Minimal action text SHALL NOT remove receiving admission, current scope/permission, DIRECT informed choice, READ-ONLY no effects, reassessment or native recording/source/recovery safeguards.

#### Scenario: Action-family minimal text keeps every receiving and recording safeguard has a relevant witness
- **WHEN** minimal action text is served
- **THEN** receiving admission, current scope/permission, informed DIRECT choice, READ-ONLY no effects, reassessment and native recording/source/recovery safeguards remain

### Requirement: Parameters carry no authority and new actions need distinct contracts
Parameters SHALL NOT carry arbitrary replacement instructions, authority,
caller-selected state/action, inferred restoration or workflow progress.
Finite current-mode selectors MAY share a procedure and mechanically select
different consequence fragments. Other new actions require materially
different decision/effect contracts, not wording or target identity alone.

#### Scenario: Untrusted restoration override
- **WHEN** a caller supplies restoration/current-workflow/action override
- **THEN** strict input rejects it and cannot bypass initial admission

#### Scenario: Unknown action selection refuses
- **WHEN** a command selects an unknown action or contradicts validated state
- **THEN** serving fails closed rather than permissive fallback

### Requirement: Review projections expose actual instructions and label previews truthfully
The pure review projection SHALL expose exact produced/captured instructions,
declared/actual inputs/results, sources, fact suppliers,
included/reference-only rules and actual/permitted effects. Synthetic previews
SHALL never be labelled live captures.

#### Scenario: Owner inspects a result
- **WHEN** an owner opens the source-grounded review projection
- **THEN** all source/result/effect associations and preview/capture distinctions are inspectable without false semantic-success claims

### Requirement: Settled obligations are preserved and historical evidence keeps its labels
Settled instruction obligations SHALL be preserved; owner-authorized action
splitting, utility separation, routing clarity and null-entry removal MAY
reorganize affected text without changing permission or workflow safeguards.
Exact-output regression SHALL NOT prove comprehension. Historical
authored/live evidence and failures SHALL retain original labels; changed
Pi/history/removal claims require new applicable proof.

#### Scenario: Unchanged procedure
- **WHEN** a settled Governance passage has no correction-caused contradiction
- **THEN** it is preserved rather than globally rewritten or given universal healthy reminders

#### Scenario: Changed proof claim
- **WHEN** an old state/note/reset/snapshot/Codex result is considered for new history/Pi delivery
- **THEN** it is historical/superseded unless an exact unchanged-assumption explanation supports the reused claim

### Requirement: The command module owns routing for both execution and projection
The command module SHALL be adjacent to the governance family’s member action declarations and SHALL own operations/options, ordered routing predicates and owner-readable conditions, guards, destinations and failure/fix descriptions. Execution and pure management projection SHALL consume the same finite descriptor; no parallel YAML command/routing authority or executable YAML DSL is required.

#### Scenario: Owner audits a route
- **WHEN** an owner inspects confirmation routing
- **THEN** the projection explains conditions, precedence and the actual destination and links the code/checkpoint without requiring interpretation of an elaborate family schema

### Requirement: Shared machinery owns collection and routing never infers intent
Shared machinery SHALL own fact collection, assembly, validation and host
integration. Routing SHALL use validated mechanical observations/result
context, not infer owner intent/readiness/permission.

#### Scenario: Owner audits a route
- **WHEN** an owner inspects confirmation routing
- **THEN** the projection explains conditions, precedence and the actual destination and links the code/checkpoint without requiring interpretation of an elaborate family schema

### Requirement: Routing views are plain by default and utilities stay separate
Default view SHALL show plain condition → action; advanced detail exposes
exact IDs, observations, code/checkpoint and captured route evidence. Pure
catalog/formatting remain separate from operational routing; redundant
standalone partial-header is retired while complete declaration/footer duties
remain.

#### Scenario: Owner audits a route
- **WHEN** an owner inspects confirmation routing
- **THEN** the projection explains conditions, precedence and the actual destination and links the code/checkpoint without requiring interpretation of an elaborate family schema

#### Scenario: Utility is inspected
- **WHEN** catalog or supplied-data formatting is invoked
- **THEN** it performs no determination, session recording or workflow admission

### Requirement: Command modules declare effects while results report actual outcomes
The single command module SHALL declare allowed effects; actual
invocation/adapter results SHALL independently report attempted yes/no,
outcome performed/failed/unavailable/uncertain, evidence/reason and relevant
durability. Native append pending, memory visibility and proven disk
durability SHALL remain distinct.

#### Scenario: Append is unavailable
- **WHEN** invocation validates a determination without a qualified native append route
- **THEN** allowed append capability is not reported as a performed write and semantic validation remains separately described

#### Scenario: Append result is uncertain
- **WHEN** append throws or persistence is not established
- **THEN** adapter result reports the actual uncertainty and no exactly-once or durable-write claim is made

### Requirement: Effect capabilities grant no authority and recording failures are reported truthfully
Capability declarations SHALL NOT sandbox code or grant later agent authority.
Pure inspection SHALL report effects none and source reads separately.
Recording failure SHALL NOT invalidate successful semantic validation;
metadata SHALL truthfully describe actual write attempts rather than falsely
claim every allowed capability was performed.

#### Scenario: Append is unavailable
- **WHEN** invocation validates a determination without a qualified native append route
- **THEN** allowed append capability is not reported as a performed write and semantic validation remains separately described

### Requirement: Owner comprehension is observed and agent responsibilities live in procedures
Owner comprehension SHALL be observed through independent
ordinary-view/documentation use without immediate answer coaching, not
inferred from source-byte equality or successful generation. Agent-context
responsibilities SHALL be expressed in procedures/rules rather than fictitious
data-input declarations.

#### Scenario: Owner manages an action
- **WHEN** the owner follows the documented bounded editing example
- **THEN** required procedure/fact/rule owners and validation steps are discoverable without reading runtime code to reconstruct the model

### Requirement: Pre-validation failures return typed diagnostics and later append failures keep results valid
Failure before successful semantic validation/action serving SHALL return
typed command diagnostics/fix without a semantic recovery action. A later
append failure or unknown durability SHALL leave otherwise valid semantic
results valid and disclose recording uncertainty; lost output SHALL never
justify effect replay or restored permission.

#### Scenario: Valid determination and failed recording
- **WHEN** semantic validation/action serving succeeds but native append fails or remains uncertain
- **THEN** the validated result remains valid, the recording outcome is separately disclosed, and no recovery action or replay is inferred

#### Scenario: Validation fails before action delivery
- **WHEN** submitted input fails a required current check
- **THEN** command returns typed failure/known outcome/fix without successful after-validation or recovery selection

### Requirement: Establish and continuation share one Frame Decision Rules body
Establish and each continuation SHALL have one identical Frame Decision Rules
body in effective instructions; continuation references generated working mode
guidance and only the actual mode applies, with essential initial and later
context independently qualified. The generic continuation uses one maintained
common procedure.

#### Scenario: Owner reads a submitted determination
- **WHEN** a valid submission selects its post-validation action
- **THEN** semantic validation and relevant placement checks appear in Command result, followed by Selected action and next-step Agent instructions, with actual recording outcome distinct from validation

### Requirement: Post-validation omits reassessment while keeping obligations
The generic post-validation action SHALL omit full reassessment and retain
scope/permission/receiving admission through generated common/matching
obligations plus a minimal dynamic prompt, or qualified initial/manual
self-contained serving without repeated automatic packets. No semantic
prepared/Resolve outcome or fifth mode is added. Pure target facts SHALL
report repository evidence and limitations without a semantic action/authority
claim.

#### Scenario: Owner reads a submitted determination
- **WHEN** a valid submission selects its post-validation action
- **THEN** semantic validation and relevant placement checks appear in Command result, followed by Selected action and next-step Agent instructions, with actual recording outcome distinct from validation

#### Scenario: Direct pending-work instructions
- **WHEN** Establish or Continue needs a missing owner decision
- **THEN** the agent asks a normal direct question with the applicable footer; approval covers only the proposal, rejection grants none, an incomplete answer requires only remaining clarification, and dependent effects pause while narrow inspection remains permitted

### Requirement: Presentation rule inclusion means complete effective instructions
Rule inclusion in “Establish and continuation share one Frame Decision Rules body” and “Post-validation omits reassessment while keeping obligations” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Presentation rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Establish and continuation share one Frame Decision Rules body” and “Post-validation omits reassessment while keeping obligations”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Presentation rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Presentation rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Presentation rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Presentation continuing policy follows stable minimal-action guidance
Stable post-establishment/continuing policy SHALL follow
agent-action-runtime’s “Stable working mode guidance support minimal actions”:
common plus the selected mode obligations in effective instructions, qualified
actual loaded-kernel omission or qualified initial/manual self-contained
serving, never repeated automatic packets.

#### Scenario: Direct pending-work instructions
- **WHEN** Establish or Continue needs a missing owner decision
- **THEN** the agent asks a normal direct question with the applicable footer; approval covers only the proposal, rejection grants none, an incomplete answer requires only remaining clarification, and dependent effects pause while narrow inspection remains permitted

### Requirement: Presentation minimal text keeps every receiving and recording safeguard
Minimal action text SHALL NOT remove receiving admission, current
scope/permission, DIRECT informed choice, READ-ONLY no effects, reassessment
or native recording/source/recovery safeguards.

#### Scenario: Direct pending-work instructions
- **WHEN** Establish or Continue needs a missing owner decision
- **THEN** the agent asks a normal direct question with the applicable footer; approval covers only the proposal, rejection grants none, an incomplete answer requires only remaining clarification, and dependent effects pause while narrow inspection remains permitted

### Requirement: Owner fact review inspects actual repository-sized values without new authority
Owner review SHALL inspect actual repository-sized values before a revised
comparison is proposed. Capture SHALL create no model dispatch or authority
claim and SHALL preserve prior evidence.

#### Scenario: Tiny preview differs from actual repository scale
- **WHEN** illustrative preview data contains fewer targets than actual collectors return
- **THEN** owner review separately exposes exact actual delivered values and omitted structured evidence, not the sample as scale proof

### Requirement: Unresolved clarification still blocks and no question-consumption record is created
Unresolved decisions SHALL continue to block dependent effects. No new
osgk.cgf-question-consumed record SHALL be created; historical records SHALL
remain evidence only. Ordinary native source/session/worktree/ancestry/result
qualification SHALL remain independent of question formatting.

#### Scenario: Clarification answer is incomplete
- **WHEN** the answer leaves a necessary decision ambiguous
- **THEN** the agent asks only that missing question in ordinary language, returns control with the applicable footer and keeps dependent effects stopped

#### Scenario: Historical consumption records grant no exception
- **WHEN** old terminal-question or consumption entries are present in native ancestry
- **THEN** they neither skip ordinary new-input preparation/projection nor establish current authority; history is preserved without rewriting

#### Scenario: Interrupted earlier response supplies no permission
- **WHEN** a previous response or confirmation was interrupted or uncertain
- **THEN** the next answer is assessed in qualified current conversation, not a resumed executable procedure stack, and no missing decision or permission is inferred

### Requirement: Non-chat native receipts retain exact identity without semantic prepared state
Bounded non-chat native invocation/projection receipts SHALL retain exact
source, session, worktree, ancestry, native assembly-entry identity and
projected-body size/digest; retained transport receipt correlation SHALL NOT
require semantic prepared state.

#### Scenario: Request-only context retains native evidence
- **WHEN** the supported context hook projects current guidance
- **THEN** a matching bounded non-chat native receipt proves native assembly/projection ordering and exact body identity without creating a synthetic tool call, conversation message or second state store

### Requirement: Failed projection disables reuse and later manual results can supersede it
Missing, failed, uncertain or mismatched projection SHALL disable reuse
without claiming provider acceptance, semantic compliance or disk durability.
Failed automatic guidance SHALL NOT indefinitely supersede a subsequently
positively validated and successfully delivered current manual instruction
result; ephemeral reconciliation SHALL preserve retained failure events,
uncertainty and ordinary new-input qualification.

#### Scenario: Projection is missing or fails
- **WHEN** native assembly, receipt visibility or request projection is missing, failed or uncertain
- **THEN** later reuse is suppressed, including after restart, dependent work obeys the failure and no automatic failure guidance appears as agent-authored chat

### Requirement: Working mode guidance has one canonical owner referenced by continuation
One canonical Working mode guidance section SHALL own stable conditional mode
consequences, generated alongside Frame Decision Rules. The generic
continuation SHALL reference AGENTS.md working mode guidance.

#### Scenario: Only applicable mode continuation is delivered
- **WHEN** reusable state is GOVERNED, OPERATE, DIRECT or READ-ONLY
- **THEN** governance.continue-frame supplies the common procedure, Frame Decision Rules exactly once in effective instructions with only its matching mode obligations applicable and other mode bodies absent from dynamic serving, using the existing include engine

### Requirement: After-validation stays minimal and target facts remain pure evidence
The generic after-validation procedure SHALL retain a minimal validated-state
prompt without reassessment; qualified initial/manual self-contained serving
SHALL include common/matching obligations without authorizing repeated
automatic packets. Target facts SHALL be pure repository evidence, not another
instruction/exception layer.

#### Scenario: Post-validation stays mode-specific
- **WHEN** submitted mode passes independent validation
- **THEN** governance.after-validation supplies a minimal prompt with common/matching obligations available in effective instructions, without common reassessment or other dynamic mode bodies

### Requirement: Automatic and manual serving share sources while semantic preparation is removed
Automatic and manual serving SHALL share actual sources; the adapter SHALL
contain no semantic copy. Resolve and stateful no-state semantic preparation
SHALL be removed; private pre-model assembly/receipts and retirement after
successful validation SHALL remain. Semantic submission independently
validates current evidence with no preparation prerequisite.

#### Scenario: Clear change does not force full retrieval
- **WHEN** Frame Decision Rules resolve a complete sufficiently authorized fresh or changed state
- **THEN** the agent may submit directly using validated flag submission

#### Scenario: Material uncertainty asks or observes directly
- **WHEN** Frame Decision Rules cannot resolve mode, target, entry, permission, identity or applicability
- **THEN** the selected ordinary procedure asks the missing owner decision or retrieves pure target evidence before dependent work; no semantic prepared state or Resolve is created

### Requirement: Frame-rule continuing policy follows stable minimal-action guidance
Stable post-establishment/continuing policy SHALL follow
agent-action-runtime’s “Stable working mode guidance support minimal actions”:
common plus the selected mode obligations in effective instructions, qualified
actual loaded-kernel omission or qualified initial/manual self-contained
serving, never repeated automatic packets.

#### Scenario: Only applicable mode continuation is delivered
- **WHEN** reusable state is GOVERNED, OPERATE, DIRECT or READ-ONLY
- **THEN** governance.continue-frame supplies the common procedure, Frame Decision Rules exactly once in effective instructions with only its matching mode obligations applicable and other mode bodies absent from dynamic serving, using the existing include engine

### Requirement: Frame-rule minimal text keeps every receiving and recording safeguard
Minimal action text SHALL NOT remove receiving admission, current
scope/permission, DIRECT informed choice, READ-ONLY no effects, reassessment
or native recording/source/recovery safeguards.

#### Scenario: Post-validation stays mode-specific
- **WHEN** submitted mode passes independent validation
- **THEN** governance.after-validation supplies a minimal prompt with common/matching obligations available in effective instructions, without common reassessment or other dynamic mode bodies

### Requirement: Supported paths qualify source evidence before preparation bindings are deleted
Applicable supported automatic/manual paths SHALL qualify existing
source-bound delivery/terminal-result evidence and current-session/worktree
ancestry before deleting preparation-only bindings; relevant-entry retention
SHALL preserve necessary evidence. Within-invocation source stability or
disabling stale history reuse alone SHALL NOT substitute for this correlation.

#### Scenario: Supported instruction path is qualified before retirement
- **WHEN** preparation-only source-binding consumers are proposed for removal
- **THEN** existing supported automatic/manual native paths are checked for sufficient applicable instruction-source evidence and retention
- **AND** insufficient evidence returns only the source-correlation realization detail for review without weakening safeguards or reopening the settled action architecture

### Requirement: Source protection claims need evidence and insufficient host evidence returns for review
Missing/unverifiable evidence SHALL NOT be claimed as successful native source
protection. If supported host evidence is insufficient, only this realization
detail SHALL return for review before deletion.

#### Scenario: Supported instruction path is qualified before retirement
- **WHEN** preparation-only source-binding consumers are proposed for removal
- **THEN** existing supported automatic/manual native paths are checked for sufficient applicable instruction-source evidence and retention
- **AND** insufficient evidence returns only the source-correlation realization detail for review without weakening safeguards or reopening the settled action architecture

### Requirement: No preparation token is introduced and native safeguards remain
No prepared/prior.preparation prerequisite, preparation token, model-copied
hashes or new state store SHALL be introduced. Native delivery/receipts,
ordinary input identity, source/session/worktree safeguards,
successful-validation currentDelivery retirement and independent current
target qualification SHALL remain.

#### Scenario: Governance source changes after instructions are delivered
- **WHEN** applicable model-visible Governance instructions were delivered from source A and relevant source changes to B before semantic submission
- **THEN** submission refuses stale source context or requires fresh confirmation against B, rather than silently rebasing the earlier decision
- **AND** no semantic prepared state is required for native correlation

### Requirement: Essential later context comes from loaded policy or qualified recovery
Actual qualified loaded policy, conversation/results and applicable workflow
instructions SHALL supply essential later context; missing/stale essential
context SHALL stop affected work or use existing qualified recovery; template
divergence is not stale context. Existing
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

### Requirement: Kernel presence grants nothing and accounting stays separate
Kernel presence SHALL grant no state, permission, admission or
cognitive-completion proof. Canonical/generated links, root/template and
distribution SHALL remain coherent. Accounting SHALL separate initial dynamic
projection from repeated static system-prompt residency and actual native
tokens/cost.

#### Scenario: New delivered input with matching kernel
- **WHEN** a new ordinary input, clarification answer or supported steering arrives
- **THEN** it receives one ordinary qualified preparation/projection and kernel presence supplies no approval or state

#### Scenario: Matching generated rules are actually loaded
- **WHEN** supported actual current context contains matching generated policy
- **THEN** complete initial and continuing instructions retain common/mode/receiving/permission safeguards without another dynamic packet on internal requests

### Requirement: Each working mode keeps its own effect boundary
OPERATE SHALL require sufficient accepted-purpose scope/permission. DIRECT
SHALL require informed bounded effect approval; expanded protected scope SHALL
pause for the missing decision. READ-ONLY SHALL forbid mutation and
operational effects. Kernel presence SHALL establish neither state nor
authority.

#### Scenario: All mode scopes survive reduced action text
- **WHEN** selected instructions rely on matching stable policy
- **THEN** OPERATE scope, informed bounded DIRECT and READ-ONLY no-effects remain binding and unresolved assessment blocks dependent effects

#### Scenario: Newly validated GOVERNED state does not grant admission
- **WHEN** initial/new or continuing GOVERNED state validates
- **THEN** initial/new work passes the receiving gate while continuing work resumes actual progress, and native recording or validation grants no effect permission

### Requirement: Establish Continue and After Validation keep distinct responsibilities
Three actions SHALL remain: Establish, Continue and After Validation.
Establish/Continue SHALL own current-input assessment, ordinary conversational
clarification, on-demand facts, state retention/submission and stops. After
Validation SHALL provide immediate next guidance without new assessment.

#### Scenario: Both generated policy sections match actual loading
- **WHEN** actual qualified context has Frame Decision Rules and Working mode guidance
- **THEN** one initial selected delivery supplies turn guidance, later internal requests get no fresh CGF body and all actual-mode safeguards remain available

### Requirement: Reduced actions keep safeguards without new machinery
The three actions' initial effective instructions and later
stable/conversation/workflow context SHALL retain required safeguards under
“Dynamic rule omission requires matching actual loaded context”. No new
semantic copy, controller, load-receipt database, provider rewriting, policy
hot reload or routine per-turn reread SHALL be introduced. Recording
uncertainty SHALL remain separate from validated results and permission.
Smaller actions SHALL imply no savings, acceptance or activation.

#### Scenario: Partial kernel retains safe initial recovery
- **WHEN** essential stable guidance is absent or unqualified because the session has no OSGK managed block marker
- **THEN** existing qualified self-contained initial/manual serving is available but essential later-context absence blocks effects, not permits repeated automatic fallback; a marker with cut-off rules is divergence and continues with the warning

#### Scenario: All mode scopes survive reduced action text
- **WHEN** selected instructions rely on matching stable policy
- **THEN** OPERATE scope, informed bounded DIRECT and READ-ONLY no-effects remain binding and unresolved assessment blocks dependent effects

### Requirement: Obscured or incomplete confirmations remain uncertain
When terminal output is obscured, the integration SHALL use only qualified
bounded transport or equivalent positively correlated evidence. A known
attempted invocation with missing, interrupted, conflicting or incomplete
completion SHALL remain uncertain rather than silently permitting reuse of an
obsolete determination.

#### Scenario: Missing interrupted or ambiguous confirmation result
- **WHEN** qualified attempt evidence establishes that serving may have occurred but matching completion or native append is missing, interrupted, conflicting or ambiguous
- **THEN** actual known effects and uncertainty are preserved, obsolete guidance is retired after known supersession, and matching native reopen does not silently recover older state from surviving uncertain evidence, without claiming unobserved crash-safe persistence

#### Scenario: Extra output redirection or indirect execution
- **WHEN** a confirmation enters the supported canonical execution path with additional output, redirected output or indirect execution within the qualified Bash call
- **THEN** its supported correlated outcome or explicit qualified refusal/known uncertainty is reported independently of arbitrary stdout parsing, no known superseding determination silently falls back to older state, and no universal detection claim is made for activity outside that boundary

### Requirement: Multiple or refused confirmations in one call need positive evidence
Multiple attempts in one Bash call SHALL NOT be certified as one completed
invocation. A claim of pre-serving refusal or no semantic-serving effect SHALL
require positive evidence.

#### Scenario: Several confirmations share a Bash call
- **WHEN** more than one confirmation is attempted within one Bash tool call
- **THEN** multiple-attempt or unresolved association is disclosed without fabricated single-transition recording, unsupported zero-effect claims or automatic replay

### Requirement: Ordinary commands keep Governance history and detection stays bounded
Ordinary commands with no qualified confirmation attempt SHALL preserve
otherwise applicable Governance history despite unrelated errors, subject to
all independent source/native/permission checks. Unsupported invocation forms
SHALL be disclosed within the actual qualified detection boundary; the
integration SHALL NOT claim universal discovery of arbitrary indirect shell
activity.

#### Scenario: An unrelated command fails
- **WHEN** an ordinary Bash command fails with no qualified confirmation attempt or independently effective source/native contradiction, while prior Governance history remains otherwise qualified
- **THEN** the actual command error remains visible and matching qualified continuation retains its exact prior state, independently of current permission and receiving-workflow gates

#### Scenario: Extra output redirection or indirect execution
- **WHEN** a confirmation enters the supported canonical execution path with additional output, redirected output or indirect execution within the qualified Bash call
- **THEN** its supported correlated outcome or explicit qualified refusal/known uncertainty is reported independently of arbitrary stdout parsing, no known superseding determination silently falls back to older state, and no universal detection claim is made for activity outside that boundary

### Requirement: Confirmation integration adds no parser store or public interface
The qualified Pi Bash integration SHALL preserve literal bounded typed
arguments, accepted source/session/worktree/tool-result validation, the
supported tee case and the existing manual recovery route without
arbitrary-output parsing, a general shell parser, an additional accepted-state
store, a new public confirmation interface or automatic effect replay.

#### Scenario: Literal arguments and noninvocation text
- **WHEN** typed provenance contains shell-sensitive literal characters or an ordinary command merely mentions the confirmation CLI
- **THEN** literal input is preserved through qualified argument transport and mention alone is not falsely classified as a served confirmation

#### Scenario: Missing interrupted or ambiguous confirmation result
- **WHEN** qualified attempt evidence establishes that serving may have occurred but matching completion or native append is missing, interrupted, conflicting or ambiguous
- **THEN** actual known effects and uncertainty are preserved, obsolete guidance is retired after known supersession, and matching native reopen does not silently recover older state from surviving uncertain evidence, without claiming unobserved crash-safe persistence

### Requirement: Confirmation validation recording and durability stay separate
Semantic validation, memory-visible native recording and unknown disk
durability SHALL remain separate; verified parser-stage refusal SHALL retain
its narrower meaning.

#### Scenario: One standalone or unchanged tee submission
- **WHEN** one qualified canonical confirmation invocation completes standalone or with unchanged stdout through `tee`
- **THEN** the changed determination is correlated to the actual call and its native recording status is truthful, so qualified later continuation uses the changed state or explicit recording uncertainty rather than the older state

### Requirement: Parser-stage rejection alone permits qualified corrected input
Only positively established parser-stage rejection before semantic serving/invocation-record/native-append request MAY permit a corrected-input submission under still-sufficient permission. Empty effects or a code alone SHALL NOT prove safe retry. Prior automatic delivery effects SHALL remain distinct from the rejected CLI invocation.

#### Scenario: Proven pre-effect rejection
- **WHEN** the supported CLI path rejects finite input before semantic serving or native invocation/append creation
- **THEN** the outcome explicitly limits its no-effect claim to that CLI attempt and permits only a corrected sufficiently authorized input, not replay or inferred answer authority

### Requirement: Uncertain CLI effects stop replay and permit narrow diagnostics
Generic, partial, uncertain or lost-effect outcomes SHALL prohibit blind replay and allow narrow diagnostic inspection while dependent work remains stopped. No general recovery engine, persistent store or authority shortcut SHALL be introduced.

#### Scenario: Partial or uncertain outcome
- **WHEN** validation/serving/recording or transport has partial or uncertain effects
- **THEN** actual known outcome is retained, dependent work stops and narrow diagnosis may proceed without blindly replaying effects

### Requirement: Failed operations return typed known-outcome diagnostics
A failed routing, validation or serving operation SHALL return typed status:error, code, diagnostic, knownOutcome, fix and actual write-effect outcomes; it SHALL NOT select a semantic recovery action solely to render failure text or claim successful delivery from an error.

#### Scenario: Failed operations return typed known-outcome diagnostics is preserved
- **WHEN** routing, validation or serving fails
- **THEN** typed error status reports code, diagnostic, known outcome, fix and actual write effects, without a semantic recovery action or a successful-delivery claim

### Requirement: Recording and bootstrap failures preserve actual known effects
A later recording failure SHALL remain a side-effect outcome and SHALL NOT erase a validated determination or successfully served action. A broken-manifest bootstrap SHALL stop dependent work and state only actual known effects.

#### Scenario: Recording and bootstrap failures preserve actual known effects is preserved
- **WHEN** recording fails after successful serving or a broken-manifest bootstrap fails
- **THEN** recording remains a separate side-effect outcome without erasing valid serving; broken-manifest bootstrap stops dependent work and reports only known effects

### Requirement: Other failures retain codes and forbid blind retry
Any other coded failure SHALL keep its code and receive a general fix that says to report it and not to retry blindly or loosen file protections; an uncoded exception SHALL be reported as `internal-error` with that general fix.

#### Scenario: Other failures retain codes and forbid blind retry is preserved
- **WHEN** a failure has no specific command-owned fix
- **THEN** a coded failure retains its code and an uncoded exception uses `internal-error`; the general fix says to report it without blind retry or loosened file protections

### Requirement: Help and typed submission keep the root launcher contract
Every operation and the actions namespace SHALL accept `--help` without semantic effects, typed Establish arguments SHALL remain the sole public submission interface, and printed commands SHALL name the repository-root launcher.

#### Scenario: The agent uses typed submission arguments
- **WHEN** the agent runs establishment with typed mode/frame flags
- **THEN** the command constructs and validates the bounded semantic object without a second public stdin submission interface

#### Scenario: Actions namespace help
- **WHEN** `./osgk actions --help` is requested
- **THEN** accurate namespace command help succeeds with exit zero and no semantic determination or recording effects

### Requirement: Unavailable local checkouts have truthful bounded coverage
Unsafe, unreadable or foreign listed checkouts SHALL make coverage explicitly incomplete; roots proven absent SHALL be noted as absent, not captured.

#### Scenario: Missing or unsafe listed worktree
- **WHEN** a registered checkout is absent, unsafe, foreign or unreadable
- **THEN** actual absent or incomplete coverage is reported; necessary selected-target checks fail closed on unavailable evidence and no placement or absence is invented

### Requirement: Selected target freshness and absence claims stay local
Selected-target archive and source/placement stability checks SHALL retain the same local scope and required source freshness. Local absence SHALL NOT be described as absence everywhere.

#### Scenario: Unchecked-out refs contain targets
- **WHEN** an identity exists only on a local branch or fetched remote-tracking ref without a present qualified checkout
- **THEN** it is omitted from ordinary inventory without claiming global nonexistence, recreating it or authorizing checkout

#### Scenario: Selected source changes before validation
- **WHEN** the selected target's source, branch, checkout or archive evidence changes between observation and submission
- **THEN** affected validation refuses stale evidence while unrelated target changes do not force a full inventory

### Requirement: Local target provenance retains conflicts and title ownership
Provenance SHALL retain source root, marker path, observed branch and applicable source binding. Duplicate identities SHALL merge without losing active/archive conflicts or title ownership.

#### Scenario: Uncommitted target in another local checkout
- **WHEN** another present qualified worktree contains an uncommitted canonical marker, including a space-path or detached checkout
- **THEN** it appears once with actual root/path/branch provenance and no fetch or file mutation

#### Scenario: Local active and archived sources conflict
- **WHEN** qualified inspected local sources contain both active and archived markers for one identity
- **THEN** structured evidence retains the conflict and qualification does not resurrect the identity

### Requirement: Local archive restrictions preserve independent receiving admission
Archive-only and active/archive conflicts observed within qualified local checkout scope SHALL retain existing owning-route restrictions, except for one archived own-branch case that Change Complete, Change Execute and Change Review may each enter. Qualification SHALL not claim an unobserved archived identity is absent elsewhere, and SHALL not substitute for the receiving workflow’s independent placement, source, archive, permission or lifecycle checks.

#### Scenario: Local active and archived sources conflict
- **WHEN** qualified inspected local sources contain both active and archived markers for one identity
- **THEN** structured evidence retains the conflict and qualification does not resurrect the identity

#### Scenario: Archive exists only outside local checkout scope
- **WHEN** an externally arranged fixture contains a local active marker and an archived counterpart only on an unchecked-out ref outside local acquisition
- **THEN** ordinary acquisition makes no global absence or archive-clearance assertion, does not inspect or fetch that ref, and retains independent receiving-workflow admission
- **AND** creation, if proposed, independently requires remote duplicate admission; local output does not claim to have observed the hidden archive

#### Scenario: Archived change on its own branch resumes completion
- **WHEN** a change has only archived local markers, every one observed on `change/<name>`, and the entry is `osgk-change-complete`
- **THEN** qualification succeeds with required branch `change/<name>`; it carries no resumption marker, and Change Complete decides eligibility and still performs its own acceptance, archive and integration checks

#### Scenario: Archived change on its own branch is corrected
- **WHEN** a change has only archived local markers, every one observed on `change/<name>`, and the entry is `osgk-change-execute` or `osgk-change-review`
- **THEN** qualification succeeds with required branch `change/<name>`; it carries no marker, and the receiving workflow decides eligibility from the archived evidence and performs its own placement, authority and lifecycle checks

#### Scenario: Other archived targets stay refused
- **WHEN** an archived target is selected with any entry other than `osgk-change-complete`, `osgk-change-execute` or `osgk-change-review`, is a roadmap or improvement, has an archived source on any other branch (for any entry) or without an observed branch, or has an active/archive conflict
- **THEN** qualification refuses it with `archived-target-requires-owning-route`

### Requirement: Structured placement audit preserves complete local sources
Full observed local sources, titles, archive conflicts and coverage SHALL remain in structured audit; representative labels SHALL imply neither uniqueness nor authority.

#### Scenario: Several local checkouts share one target
- **WHEN** multiple present local sources contain one identity
- **THEN** one preferred observed label appears without duplicate copies or a claim of unique placement

### Requirement: Target legend explains proposals and observed branches
The legend SHALL explain Bugs/Features as improvement proposals and brackets as observed branches without repetitive coverage prose.

#### Scenario: Target legend explains proposals and observed branches is preserved
- **WHEN** ordinary target output displays Bugs/Features and bracketed branches
- **THEN** the legend identifies improvement proposals and observed branches without repeating coverage prose

### Requirement: Uncertain native evidence forbids effect inference exposure and replay
Missing, multiple, invalid or mismatched evidence SHALL remain unresolved where effect or association cannot be proved. The native confirmation wrapper SHALL NOT infer absence of effects from empty effects, raw exit status or a diagnostic code, expose arbitrary raw exceptions, private transcripts, credentials or indefinite transport retention, replay uncertain effects or reuse obsolete state.

#### Scenario: Completion evidence is missing multiple invalid or mismatched
- **WHEN** the wrapper positively observes one of those verifier failures
- **THEN** it returns that bounded cause where established, retains uncertainty, correlates only qualified facts and cleans private transport without replay

#### Scenario: Exception contains sensitive text
- **WHEN** a failure contains private paths, credentials or transcript content
- **THEN** only declared safe phase/cause facts survive cleanup and sensitive raw text is not retained as diagnosis

### Requirement: Native semantic validity is distinct from recording durability
Valid semantic results SHALL remain distinct from uncertain later recording and unknown durability.

#### Scenario: Valid result has uncertain recording
- **WHEN** semantic validation succeeds but later append, association or durability is uncertain
- **THEN** the known validated result is retained separately from recording uncertainty and neither successful durable history nor reusable old state is invented

### Requirement: Native Bash timeout uses Pi SDK seconds unchanged
The Bash timeout parameter SHALL be described and forwarded in Pi SDK seconds without silent conversion or changed SDK behavior.

#### Scenario: SDK timeout occurs
- **WHEN** native Bash expires its numeric timeout
- **THEN** the diagnostic identifies positively observed timeout separately from cancellation and the supplied value retains seconds semantics

### Requirement: Branch target fact shows the bare change identity

The runtime SHALL provide a `git.branch-target` fact delivered with
`git.branch` in Establish and Continue. It SHALL report a branch target only
when the current branch is `change/<name>`, `<name>` is a valid identity other
than `archive`, and `openspec/changes/<name>/.openspec.yaml` is a regular,
non-symlink file beneath real, non-symlink directories in the current checkout.

#### Scenario: Active change branch

- **WHEN** the branch is `change/my-change` and that change has a valid marker
- **THEN** the fact renders `Current branch target: change my-change (use --target my-change)`

#### Scenario: No qualifying change

- **WHEN** the branch is the default branch, HEAD is detached, the branch is
  `change/archive`, or `change/<name>` has no qualifying marker (absent,
  archived only, markerless or symlinked)
- **THEN** the fact renders `No branch target`

### Requirement: Branch target fact stays bounded evidence

The `git.branch-target` fact SHALL use bounded named-path checks only. It
SHALL NOT read the full target catalog, select a target or grant authority,
and SHALL report an observation failure as unknown rather than as absence.

#### Scenario: Observation failure is not absence

- **WHEN** the named-path checks fail for a reason other than a missing path
- **THEN** the fact reports an unknown observation, not `No branch target`

### Requirement: Compaction does not by itself disqualify the current state
When native history shows that a compaction summarized the current validated
state's tool result, the Pi integration SHALL qualify that state from its single
matching native action record, provided all other existing checks still pass.
Compaction summary text SHALL NOT qualify state, scope or permission.

#### Scenario: Compaction summarized the current state's result
- **WHEN** a later request in the same turn follows a compaction that summarized the validated state's tool result, and the native record and all other checks still qualify
- **THEN** the request receives exactly one compact qualified mode/frame reminder for that state, with no failure notice and no new preparation, action, receipt or failure entry

#### Scenario: Native record does not qualify after compaction
- **WHEN** compaction summarized the result, but the matching native action record is missing, duplicated or uncertain, or records a different state
- **THEN** no reminder is shown as qualified and affected work stops as it does for any other missing current state

#### Scenario: Other qualification fails after compaction
- **WHEN** compaction summarized the result and the session, worktree, source identity, loaded kernel, delivery entry or branch result no longer qualifies
- **THEN** no reminder is shown as qualified and the existing failure and recovery behavior applies

#### Scenario: Result is missing without a covering compaction
- **WHEN** the current-state result is absent from the outgoing messages but no compaction summarized it
- **THEN** affected work stops exactly as before this change

#### Scenario: Owner message after compaction
- **WHEN** a new owner message arrives after a compaction that summarized a still-qualified current state
- **THEN** it receives one ordinary Continue preparation for that state, and later requests in the turn receive at most one compact qualified reminder

### Requirement: Source-change resets are reported plainly
When Governance discards saved working state during source qualification, the
result SHALL name the earlier and current source identities and state that the
change grants no permission. Old state SHALL NOT be silently rebound.

#### Scenario: Current source is adopted after a change
- **WHEN** state was established under A and a qualified fresh preparation or confirmation uses B
- **THEN** discarded state is reported with both identities and the reason
- **AND** re-establishment uses still-applicable authentic authority without asking the owner to repeat an unchanged sufficient grant
- **AND** no source change shows no reset reason

#### Scenario: A previous reset left no state
- **WHEN** A state was cleared and observed null under B, then source C is qualified without another determination
- **THEN** the historical null state retires the reset reason rather than reporting another A→C reset

### Requirement: Authorized candidate edits preserve continuing Governance context
An already-qualified agent SHALL continue its own authorized source edits under
delivered instructions without a forced turn return or routine re-establishment.
Candidate rules SHALL NOT silently replace governing instructions or grant permission.
Unattributed or unexpected edits SHALL require qualification.

#### Scenario: The agent edits governed source during its work
- **WHEN** native edit results, actual diffs and approved scope establish that changes after qualified delivery are the agent's own authorized edits
- **THEN** work continues with the original qualified frame and source-bound instruction snapshot
- **AND** further tool/context requests and candidate edits require no owner continuation message, mandatory stop or confirmation retry
- **AND** edited reminder/policy bytes are not rendered as the original instructions
- **AND** source drift alone creates no failure entry or mechanical permission claim

#### Scenario: Changed bytes cannot be attributed to authorized work
- **WHEN** changes are unexpected, outside scope, unattributed or uncertain
- **THEN** guidance requires stopping dependent work and qualifying the change
- **AND** hashes, successful writes or tool-call timing alone do not certify authorship or authorization

#### Scenario: Fresh qualification adopts current source
- **WHEN** ordinary input, correlated steering/follow-up, explicit fresh confirmation or a new/reloaded session prepares current-source instructions
- **THEN** obsolete delivery/binding is retired and current source is qualified without relabelling old state
- **AND** stale ordinary preparation is replaced if source changes again before delivery
- **AND** initial delivery, semantic submission, session/worktree, ordered occurrences, receipts, loaded kernel and current-state-result safeguards remain

### Requirement: Target refusals preserve the earlier qualified state
A confirmation refused with `archived-target-requires-owning-route`,
`frame-target-invalid`, `target-entry-incompatible`,
`establishment-entry-invalid` or `foreign-target-worktree`, whose native
correlation is verified, SHALL NOT record a failure marker or an invocation
entry, and SHALL NOT invalidate the earlier qualified working state or its
reminder. All other failures SHALL keep invalidating reuse. A later successful
determination SHALL be retained for the next owner message.

#### Scenario: Refused establish keeps prior state
- **WHEN** a valid working state exists and a later establish is refused with one of the named target-refusal codes
- **THEN** no `osgk.cgf-failed` or `osgk.action` entry is recorded for the refusal and the next owner message receives the earlier state and reminder

#### Scenario: Valid establish after a refusal survives
- **WHEN** an establish is refused and a later establish in the same session succeeds and is recorded
- **THEN** the next owner message receives the new state without a binding-changed or other failure

#### Scenario: Other failures and uncertain outcomes still invalidate
- **WHEN** a confirmation fails with any other code, or its attempt is interrupted, mismatched, unverified, unrecorded or too large to record
- **THEN** reuse is disabled as before

### Requirement: Missing native correlation names its cause
When the native action context is absent and a Pi session is present, the
confirmation failure SHALL report the cause from a read-only lookup of Pi's
saved trust decisions and global default, without asserting untrusted status
when no saved decision exists. It SHALL NOT write Pi trust.

#### Scenario: No saved trust decision
- **WHEN** `PI_SESSION_ID` is set, no saved decision covers the worktree (including a missing trust file), and the default is not `always`
- **THEN** the message says no saved Pi trust decision covers the path, names the path and its parent folder, and says to ask the owner to run `/trust` and start a new session

#### Scenario: Saved decision declines the path
- **WHEN** the closest saved decision is `false`
- **THEN** the message names the declining entry and says to ask the owner whether to trust it

#### Scenario: Trust covers the path
- **WHEN** the closest saved decision is `true` or the global default is `always`
- **THEN** the message says the extension did not load or bind and to restart the session

#### Scenario: No Pi session or unreadable trust
- **WHEN** `PI_SESSION_ID` is unset, or the trust or settings file is unreadable or malformed
- **THEN** the existing wrapper message is kept, noting when trust could not be checked

### Requirement: Checkout mismatch is diagnosed by name
When a governance command runs with a verified-shape native context whose
session checkout differs from the command's repository root, the runtime SHALL
still refuse, and SHALL report a distinct checkout-mismatch reason that names
both checkouts and instructs re-running governance commands from the session's
checkout. The confirmation-transport refusal SHALL carry that reason and fix
rather than discarding it. The binding between a session and its checkout
SHALL NOT be loosened.

#### Scenario: Governance command runs from a linked worktree
- **WHEN** a session bound to checkout A runs `./osgk governance.confirm-frame` from worktree B
- **THEN** the command refuses with `osgk-confirmation-transport-unqualified`, its diagnostic names A and B as a checkout mismatch, and its fix says to re-run from A while keeping worktree work in B by command working directory
- **AND** no confirmation attempt is written

#### Scenario: Other identity failures keep their reasons
- **WHEN** the native context is malformed, oversized or fails a non-directory identity check
- **THEN** the refusal reports that existing reason, not a checkout mismatch

### Requirement: Governance instructions name the session checkout
The establish and continue governance instructions SHALL show the checkout the
session started in and SHALL direct governance commands to run from it.

#### Scenario: Governance instructions name the session checkout
- **WHEN** the establish or continue governance instructions are served to a session
- **THEN** they include the Canonical worktree (`worktree.identity`) fact for the checkout the session started in
- **AND** the submission step tells the agent to run `./osgk governance.confirm-frame` from that path, even when other work happens in a worktree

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

### Requirement: A native Bash timeout is not reported as an owner interruption
A native Bash command that reaches its time limit with no discovered
confirmation attempt SHALL be reported as `osgk-native-timeout` with class
`owner-action`. Its fix SHALL say that the command reached its time limit and
was not interrupted by the owner, and SHALL tell the agent not to rerun it
and to report it to the owner. An aborted command SHALL keep
`osgk-native-interruption` and its existing fix. Neither fix SHALL echo the
command.

#### Scenario: Command reaches its time limit
- **WHEN** a command is killed by its Bash time limit and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-timeout`, class `owner-action`, and a fix that rules out an owner interruption and says not to rerun

#### Scenario: Owner aborts a command
- **WHEN** a command is aborted and no confirmation attempt was discovered
- **THEN** the error names `osgk-native-interruption` with its existing advice
