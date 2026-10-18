# governance-action-qualification Specification

## Purpose
Provide bounded, explainable, read-only deterministic qualification facts for
one explicitly requested governance operation without inferring authority or
replacing the semantic judgment of agents and owners.

## Requirements

### Requirement: Request exposure never creates semantic authority
A presentation-stage transition SHALL NOT certify completed assessment or
grant permission. Repeated exposure to Governance instructions SHALL NOT
create a new frame, owner approval, action permission or semantic
determination.

#### Scenario: Same delivery appears in another request
- **WHEN** an internal provider request follows the successful first projection with no new eligible human input
- **THEN** no new dynamic Governance body is projected; static policy residency/requests are counted separately and repeated exposure or hooks create no approval or permission

#### Scenario: Retired entry body leaves source evidence applicable
- **WHEN** entry guidance retires but subsequent submission depends on its instructions
- **THEN** retained native source evidence still qualifies the applicable instruction source and stale or uncertain correlation is not presented as successful protection

#### Scenario: Delivered input observation selects assessment opportunity only
- **WHEN** trusted finalized native evidence identifies a new delivered user occurrence
- **THEN** that observation may select a new agent-owned assessment boundary but cannot determine intent, approve mode/target transition, validate state or replace source/target/entry qualification

### Requirement: Generated journey represents the actual delivery path
Current source-derived journey SHALL show automatic pre-model Establish
delivery, agent-owned interpretation/typed submission where needed, and
automatic matching healthy continuation without model-issued retrieval.
Corrected actual renders SHALL return for explicit owner review before fixture
qualification.

#### Scenario: Owner reviews the normal journey
- **WHEN** the generated normal journey is presented
- **THEN** it begins with automatic context before the first model request, not a fictitious agent retrieval, and preserves full selected instruction previews and separate native outcome labels

### Requirement: CLI-derived target kind retains independent qualification
Entry-derived kind SHALL use the existing finite native compatibility contract, normalizing new/existing change classes without establishing target existence or lifecycle eligibility.

#### Scenario: Derived kind is not target existence
- **WHEN** syntactically valid governed flags identify a target and entry
- **THEN** current repository evidence independently qualifies existence/newness/archive/source and target-entry compatibility before validation succeeds

#### Scenario: Stale source or incompatible target refuses
- **WHEN** flag-derived input follows stale delivered instructions or current selected evidence changes or entry is incompatible
- **THEN** existing native source/target/stability safeguards refuse without accepting the flags as authority

### Requirement: Invocation observations are collected once and explicitly rechecked
The shared engine SHALL resolve requested fact IDs through the existing fact
catalog and reusable collectors. Observation reads, including source/history
reads, SHALL NOT be classified as state-changing effects. It SHALL create one
invocation observation set, obtain routing dependencies, then collect only
missing selected-action facts and reuse the same values/provenance in routing,
invocation records and output.

#### Scenario: Routing and output share a fact
- **WHEN** both command routing and selected action require git.branch
- **THEN** the ordinary invocation collects it once and uses the same observation in routing, record and output

#### Scenario: Selected action needs an additional fact
- **WHEN** routing did not need target.catalog but the selected action does
- **THEN** only that missing observation and its necessary dependencies are collected through shared suppliers

#### Scenario: Consistency recheck detects a change
- **WHEN** a named submission-boundary recheck finds relevant repository/worktree/branch/source or selected-target evidence changed
- **THEN** it records the earlier/later distinction and refuses success rather than silently substituting a second observation

#### Scenario: Another finite action uses the same fact
- **WHEN** a bounded alternate action selects an existing catalog fact
- **THEN** the shared collector/validator/presenter is reused without copying Governance collection code

### Requirement: Each fact owns one reusable presentation
Each selected fact SHALL declare one reusable presentation contract alongside
its definition, including an owner-readable label, decision purpose or
limitation, and a registered finite presenter. Actions MAY select facts; their
Markdown sources MAY place and group them. Actions SHALL NOT maintain an
alternate rendering that changes, omits, or relabels their declared meaning.

#### Scenario: One fact is used by several consumers
- **WHEN** Stage 1, Stage 2, and the disposable alternate action select the same observation
- **THEN** each receives equivalent fact-owned content and limitations while choosing its own placement and grouping

#### Scenario: Successful fact has failure policy metadata
- **WHEN** a fact succeeds but its definition also declares how failure would be handled
- **THEN** the presentation reports the successful value and does not mislabel it as failed

#### Scenario: Declared presenter is changed
- **WHEN** a supported presenter selection changes for a suitable fact
- **THEN** actual rendered output uses that presenter rather than returning identical generic JSON for every selection

#### Scenario: Multiline and Git evidence is rendered
- **WHEN** either stage renders multiline frame evidence or Git porcelain with meaningful leading spaces
- **THEN** complete output preserves readable lines, both status columns, all paths, source meaning, and typed failures

### Requirement: Presentation and direct submission preserve current qualification integrity
Pure fact presentation SHALL preserve actual value/provenance/limitations and
grant no semantic state or authority. Semantic submission SHALL independently
validate complete current input, required location/source and GOVERNED
selected target/entry/archive/stability facts. Native identity qualifies
history reuse, not authority. No semantic prepared status, prior.preparation
fact hash/source binding or no-state preparation is a submission prerequisite.

#### Scenario: Bounded source integrity differs before write
- **WHEN** loaded definition/source identity changes after loading
- **THEN** successful determination recording refuses without silent rebase or live-rule orchestration

#### Scenario: Current selected evidence changes
- **WHEN** relevant source/location/selected-target observations change during submission
- **THEN** current named rechecks refuse without projecting stale facts as authority or relying on preparation

#### Scenario: Current native context is unverified
- **WHEN** a later unresolved invocation or incompatible native source/session/worktree/ancestry intervenes
- **THEN** history reuse is unverified or rejected without arbitrary latest-log authority; complete independent current validation remains available

#### Scenario: Fresh manual confirmation follows automatic failure
- **WHEN** automatic delivery is absent, failed or uncertain and fresh manual confirmation is invoked through the existing CLI
- **THEN** current semantic/source/native session/worktree/ancestry and relevant target/entry/archive/stability qualification apply independently; a historical frame or failure sentinel supplies no mode-switch, target-switch, entry or effect permission
- **AND** failed-source instructions are not rebound silently, historical question records grant no bypass and unknown recording/result visibility cannot certify reusable history

### Requirement: Make fact declarations enforceable

The fact runtime SHALL implement this contract (ER-05): Use one finite per-fact registry binding collector, selector, projection, validator, provenance, failure and freshness/applicability handlers. Validate declarations against actual implementations and reject unknown or duplicate identities. Generate readable execution traces.

#### Scenario: Declared fact contract disagrees with execution
- **WHEN** a selected declaration has an unknown implementation, invalid value or conflicting source identity
- **THEN** the runtime refuses or returns the declared typed diagnostic without inventing semantic authority

### Requirement: Preserve applicable facts and diagnostics

The fact runtime SHALL implement this contract (ER-06): Disposition all 17 former fields individually against the 14 current facts. Preserve useful collected structure, source failures and typed conflicts; identify exact workflow invocation for retained facts. Preserve Git porcelain leading spaces and distinguish unavailable historical evidence from read failures; retire checkpoint.frame from current confirmation context, retaining historical source failures with their actual owner.

#### Scenario: Declared fact contract disagrees with execution
- **WHEN** a selected declaration has an unknown implementation, invalid value or conflicting source identity
- **THEN** the runtime refuses or returns the declared typed diagnostic without inventing semantic authority

### Requirement: Catalog facts resolve through a validated supplier registry

Every fact definition SHALL name a registered supplier key and declared
applicability selectors. The runtime SHALL reject an unknown or duplicate key,
select facts explicitly for the consumer operation, invoke only the selected suppliers, and validate each result against the fact's value,
provenance, freshness, failure, and limitation contract.

#### Scenario: A target-dependent fact applies
- **WHEN** the selected target matches a fact's declared applicability
- **THEN** the runtime invokes its registered supplier and includes the validated result and catalog identity in the packet

#### Scenario: Supplier is unavailable
- **WHEN** an applicable supplier cannot establish its declared value
- **THEN** the runtime represents the value as unknown under the declared failure contract and does not infer authority, route, or readiness

### Requirement: One YAML fact catalog supplies applicable Governance facts

The capability SHALL maintain one owner-readable YAML definition source for admitted
mechanical facts. Each definition SHALL have a stable identity, value contract,
supplier, source, limitation, freshness rule, failure behavior, and explicit
applicability. Catalog validation SHALL enforce supported value contracts,
freshness classes, failure classes, suppliers, and agreement with actual
supplier behavior. The catalog SHALL NOT imply that it is a closed evidence
universe.

#### Scenario: Frame confirmation selects facts
- **WHEN** the frame-confirmation action requests its declared consumer selection
- **THEN** the catalog supplies only the cheap repository, actual worktree, branch, and genuine session-binding core selected for healthy retrieval; other catalog facts remain on demand with their provenance and limitations

#### Scenario: Target-dependent fact does not apply
- **WHEN** an admitted OpenSpec or other target-dependent fact is unnecessary for the current frame judgment or its applicability dependencies do not match
- **THEN** the action does not invoke that supplier or include its value merely because the definition exists in the shared catalog

#### Scenario: Applicable target-dependent value is unavailable
- **WHEN** an applicable target-dependent supplier cannot determine its value
- **THEN** the observation remains unknown or follows its declared bounded failure behavior and the action does not infer lifecycle state, readiness, or authority

#### Scenario: Former Plan Review fact is assessed
- **WHEN** migration considers a fact from the retired Plan Review pilot
- **THEN** it records whether the fact is supplied when applicable to governed-frame judgment, retained with its existing canonical workflow owner, or retired with a reason, and it creates no separate Plan Review consumer

#### Scenario: Catalog contract is misspelled or unsupported
- **WHEN** a definition names an unsupported value contract, freshness class, failure class, supplier, or applicability
- **THEN** validation fails with the affected definition and field rather than accepting descriptive text that runtime behavior does not implement

### Requirement: Observation provenance controls reuse
Every selected observation SHALL identify its exact fact definition and carry
a value or typed failure plus the dependencies its consumer needs to judge
reuse. Healthy retrieval SHALL NOT construct a broad observation baseline.

#### Scenario: Observation dependencies still match
- **WHEN** an immutable observation and every declared applicability dependency match the current consumer context
- **THEN** the runtime may preserve that observation with its exact definition and original value/failure identity

#### Scenario: Supplier or dependency is unavailable
- **WHEN** a required supplier fails or applicability cannot be established
- **THEN** the result is unknown, conflicting, or a bounded mechanical blocker as defined by that consumer and no fact is fabricated

### Requirement: Facts never establish semantic authority

The catalog and every consumer result SHALL contain observations and allowed
mechanical consequences only. They SHALL NOT establish current action,
authorized sequence, authority, lifecycle position, readiness, routing,
protected meaning, plan quality, review, or acceptance. Certified agent
determinations SHALL remain distinct and retain their canonical procedure and
evidence references.

#### Scenario: Semantic value is configured as a fact
- **WHEN** a definition attempts to represent a semantic judgment as a mechanical fact
- **THEN** validation rejects it and preserves that judgment with its semantic owner

#### Scenario: Action evidence contradicts the frame
- **WHEN** a selected action observes evidence contradicting a qualified target or authority determination
- **THEN** the action returns the affected target or authority meaning for Governance reconsideration rather than silently overriding it; a route or workflow fact goes to its canonical owner

### Requirement: Catalog projections remain generated and testable

Machine and human catalog views SHALL be generated deterministically from the
same authoritative YAML definitions. Unknown references, duplicate identities,
unsupported suppliers, unsafe paths, schema drift, or projection drift SHALL
fail closed. The implementation SHALL preserve useful supplier code where its
contract remains applicable.

#### Scenario: Catalog is generated twice
- **WHEN** unchanged definitions and generator inputs are processed twice
- **THEN** the machine and human projections have identical bytes and ordering

#### Scenario: Consumer references an unknown definition
- **WHEN** a consumer selection names a missing or inapplicable fact
- **THEN** validation fails without falling through to another consumer or supplier

### Requirement: Selected target facts invoke only required source operations
The fact runtime SHALL honor each explicit consumer selection and map selected
target fact identities to their required finite raw source operations, invoke
only those operations, invoke each required operation at most once, and share
one raw result among selected facts that require it. The mapping SHALL NOT
introduce a dependency DSL, executable YAML, dynamic imports, a generic cache,
or a dataflow engine.

#### Scenario: Unneeded target source is not invoked
- **WHEN** selected facts require OpenSpec Status but require neither Preflight nor Apply
- **THEN** Status runs at most once and Preflight and Apply are not invoked

#### Scenario: Several facts share one source
- **WHEN** several selected facts require the same raw source operation
- **THEN** that operation runs once and each fact independently projects and validates its observation

#### Scenario: Healthy frame retrieval selects the cheap core
- **WHEN** a compatible bound record is retrieved for ordinary continuation
- **THEN** repository identity, actual canonical worktree, actual branch, and genuine required session binding are checked without OpenSpec, daemon, network, recursive worktree inventory, full Git status, snapshot lookup, or source-wide hashing

#### Scenario: Intended target differs from the candidate
- **WHEN** the newest request concerns target B while the bound candidate and
  stored target-specific observations concern target A
- **THEN** no A-specific facts validate B; when the agent resolves identity and permission clearly it may submit B directly, and native validation collects/rechecks only current B evidence and required dependencies; unresolved B identity uses pure target evidence or owner clarification before dependent work

#### Scenario: Governance does not perform lifecycle admission
- **WHEN** confirmation, establishment, or rendering needs no
  OpenSpec lifecycle readiness result
- **THEN** Preflight, Status, Apply, Archive, templates, and unrelated facts are
  not invoked, while a later selected lifecycle performs its required checks

#### Scenario: Branch changes while HEAD or progress is irrelevant
- **WHEN** the actual branch changes across the submission current-location recheck
- **THEN** stale submission refuses, while branch alone does not choose mode/target; a changed worktree or native conversation branch requires fresh determination, and HEAD/task-progress/unrelated-file change alone does not invent authority

#### Scenario: A workflow selects downstream facts
- **WHEN** Change Review requires OpenSpec Status, Apply, or project health
- **THEN** that workflow invokes the necessary qualified source operations at its own boundary while owner-authorized entry remains a separate semantic determination

### Requirement: Native Pi facts distinguish session and orchestration identity
Native Pi session/call/active-branch context SHALL come from the pinned public
interface and qualified actual Pi/Paseo route, separately from runtime
invocation and Paseo agent/process identity. Facts SHALL preserve
source/freshness and unverified/unavailable distinctions and SHALL NOT certify
consent or applicability.

#### Scenario: Session identity cannot be established
- **WHEN** native interface or actual binding is unsupported or unverified
- **THEN** the supplier fails visibly or reports the declared unavailable condition, never fabricated identity or cross-session permission

#### Scenario: Paseo process changes
- **WHEN** native Pi context matches but orchestration identity changes
- **THEN** the actual separate orchestration value is supplied and process restart alone proves neither resume nor a new session

#### Scenario: Historical frame exists
- **WHEN** a tracked snapshot or Phoenix record contains a prior frame
- **THEN** current fact selection does not activate it or use it as a substitute native/history binding

### Requirement: Governance qualification uses ordered proof gates
An affected Governance change SHALL first present actual materially changed generated-kernel/action/journey renders for required explicit owner review, then complete authorized affected deterministic/native SDK qualification. Separately authorized frozen targeted live correctness with actual owner chronological evidence review SHALL be required when a behavioral claim requires actual interaction.

#### Scenario: Mechanical parity exposes additional instructions
- **WHEN** effective manual/automatic initial or continuing instructions differ under matched qualified conditions
- **THEN** a missing safeguard or unapproved semantic addition blocks qualification despite a shared renderer or old SDK pass

#### Scenario: Owner inspects live journey fidelity
- **WHEN** the separately approved targeted schedule yields actual results
- **THEN** the owner reviews chronological prompts/responses/tool pairs/native receipts and separate private context before any applicable B measurement, without inferring HA

#### Scenario: Comparative evaluation waits for transcript review
- **WHEN** required targeted correctness, owner behavioral review or separate B authority is absent
- **THEN** no B dispatch occurs regardless of projected savings or planning approval

#### Scenario: Owner rendered review precedes fixtures
- **WHEN** changed kernel, three action renders and lifetime/question/steering/failure journey are captured
- **THEN** explicit actual owner review precedes affected fixture qualification and renders are not relabeled host or behavioral proof

#### Scenario: Bounded maintenance correction
- **WHEN** a maintenance repair modifies existing Governance and its decision does not depend on the earlier five-prompt default-promotion comparison
- **THEN** actual changed-render review, affected deterministic/native proof and specifically necessary live correctness remain required, without automatically repeating the earlier B-only comparison

#### Scenario: Historical comparative decision remains applicable
- **WHEN** a reviewed decision still depends on the original B-only comparative protocol
- **THEN** its separately authorized frozen protocol and prerequisite correctness and owner evidence review remain mandatory

#### Scenario: Agent continuation is claimed
- **WHEN** actual agent continuation or behavioral recovery is part of a proof claim
- **THEN** authorized actual interaction and qualified chronological native evidence are required, or the claim remains unresolved; command status or no-model output is insufficient

### Requirement: Dynamic rule omission requires matching actual loaded context
Stable Governance rules in generated AGENTS SHALL supply common policy only
when actual qualified host loading is established. Dynamic Governance entry
instructions SHALL be sent once per eligible delivered human input, not
repeatedly on later internal requests. An unqualified or missing kernel SHALL
NOT be presumed available.

#### Scenario: Matching generated rules are actually loaded
- **WHEN** supported actual context establishes matching complete generated rules/guidance
- **THEN** initial selected delivery and subsequent stable/conversation/workflow context retain essential instructions without repeated dynamic entry/work projection

#### Scenario: Kernel is absent or loading is unqualified
- **WHEN** essential host loading cannot be qualified
- **THEN** existing qualified initial/manual self-contained serving is permitted, but absent essential later context stops affected work or uses qualified recovery

#### Scenario: Loaded rules A differ from current source B
- **WHEN** the session loaded the OSGK managed block, including a cut-off one, but its policy A differs from relevant current template source B
- **THEN** work continues with a delivered divergence warning that names the template as the latest instructions; hashes and disk B grant no permission and every other gate still applies

#### Scenario: New delivered input with matching kernel
- **WHEN** a clarification answer, ordinary turn or supported steering is newly delivered
- **THEN** ordinary source/native qualification supplies one initial preparation/projection for that occurrence, without native question bypass

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** assessment, required instruction availability or authority is unresolved
- **THEN** dependent work stops while existing bounded current-source recovery remains available when qualified; uncertain effects and historical authority are not replayed

### Requirement: Local target evidence is available through pure on-demand observation
target.catalog SHALL be available through the pure read-only utility actions facts --fact target.catalog [--json], using current facts.yaml, existing collector/validator and target-catalog presenter. It SHALL create no semantic state/determination/preparation/session append/network, select no target and grant no owner authority/readiness/lifecycle admission. Establish and all continuation actions SHALL NOT unconditionally deliver the catalog.

#### Scenario: Similar names across kinds
- **WHEN** one reference could identify a roadmap and change
- **THEN** the ordinary procedure retrieves pure target evidence and asks the owner without branch-based tie breaking

#### Scenario: Branch differs from owner target
- **WHEN** the owner names roadmap while branch suggests change foo
- **THEN** foo remains candidate evidence and cannot override owner target

#### Scenario: New and existing all target kinds
- **WHEN** qualified inspected sources establish presence or absence of selected roadmap/change/improvement
- **THEN** the agent derives existence for compatible entry and does not persist it

#### Scenario: Branch-only target is not locally available
- **WHEN** selected identity exists only on an unchecked-out relevant branch
- **THEN** local inventory omits it, reports the local-only limit and does not claim global absence or authorize duplicate creation

#### Scenario: Incomplete or archived coverage
- **WHEN** a relevant source is failed/uninspected or archive identity conflicts
- **THEN** absence is not asserted; the limitation is resolved narrowly or acquisition stops

#### Scenario: Exact owner-named target
- **WHEN** authentic owner direction identifies exact target kind and identity with no material discovery ambiguity
- **THEN** Establish/selected Continue need not retrieve or display the complete catalog solely to repeat that identity, while submitted GOVERNED still performs current native qualification before success

#### Scenario: Pure target lookup
- **WHEN** actions facts --fact target.catalog is invoked with or without --json
- **THEN** existing collector/validator/presenter returns repository evidence and coverage limitations without state/preparation/session append/network or authority

#### Scenario: New versus existing needs evidence
- **WHEN** owner intent names a target whose new/existing status materially affects its interpretation
- **THEN** the model retrieves target evidence or asks the owner, while complete GOVERNED submission independently validates current existence/entry evidence

#### Scenario: Prior lookup does not qualify submission
- **WHEN** target evidence was looked up earlier and a GOVERNED determination is submitted
- **THEN** native validation recollects current evidence and selected-target stability instead of treating lookup as authority or a preparation token

#### Scenario: Readable discovery and structured audit have distinct responsibilities
- **WHEN** target.catalog contains ordinary active candidates, archive-only or archived-conflict rows and detailed source coverage
- **THEN** readable output supplies ordinary candidate discovery and concise warnings without promising every archive/conflict/provenance detail
- **AND** JSON retains detailed archive/conflict/source evidence and limitations for decisions materially depending on those facts
- **AND** either form remains pure evidence with no state, owner authority or admission

### Requirement: Target acquisition is concise and checkout-aware
Acquisition SHALL group unarchived targets by kind, deduplicate by kind/identity and inspect canonical markers in present qualified same-repository worktrees only, without unchecked-out ref enumeration, fetching or worktree mutation.

#### Scenario: Target exists only on an unchecked-out fetched branch
- **WHEN** a canonical marker exists only in an already-fetched remote-tracking tree without a present checkout
- **THEN** local acquisition does not list it and makes no global absence, creation or checkout-authority claim

#### Scenario: Stale branch contains an archived identity
- **WHEN** active branch evidence conflicts with archive evidence
- **THEN** the audit preserves the conflict, archived effective-status rows stay out of the list, and narrow qualification preserves the archive restriction rather than treating the identity as new

#### Scenario: Ordinary acquisition contains many archives
- **WHEN** repository archive markers greatly outnumber active targets
- **THEN** ordinary instructions list only unarchived candidates and conflicts, with full evidence available for owner inspection

### Requirement: Named checked-out target qualification avoids unrelated inventory
A complete exact owner-named GOVERNED target submission SHALL obtain current selected local target, archive, entry, source and placement evidence and required consistency rechecks without constructing an unrelated full target catalog or enumerating unchecked-out refs. Per-invocation immutable observations SHALL be shared while their dependencies remain applicable; mutable consequential facts SHALL still be rechecked.

#### Scenario: Existing named local target
- **WHEN** a sufficiently authorized submission names an exact checked-out target
- **THEN** only necessary local source/placement observations and rechecks are collected with unchanged native/source/entry restrictions

#### Scenario: Ordinary compatible continuation
- **WHEN** current bound mode/frame remains applicable
- **THEN** one applicable invocation uses the cheap core with zero creation-scan calls and no full inventory

#### Scenario: Selected evidence changes
- **WHEN** a selected source or placement changes before success
- **THEN** validation refuses stale evidence regardless of any performance saving

### Requirement: Retired guidance and same-target continuation preserve current qualification
Retiring entry-only guidance SHALL NOT erase applicable delivered-source
evidence or weaken current source/session/worktree/ancestry and receiving
qualification. Current same-target continuation SHALL preserve entry and
workflow protections; material contradictions SHALL pause affected reliance
and obtain current qualification without importing authority from delivery
identity, cache, tool results or footer.

#### Scenario: Retired entry body leaves source evidence applicable
- **WHEN** entry guidance retires but subsequent submission depends on its instructions
- **THEN** retained native source evidence still qualifies the applicable instruction source and stale or uncertain correlation is not presented as successful protection

#### Scenario: Delivered input observation selects assessment opportunity only
- **WHEN** trusted finalized native evidence identifies a new delivered user occurrence
- **THEN** that observation may select a new agent-owned assessment boundary but cannot determine intent, approve mode/target transition, validate state or replace source/target/entry qualification

### Requirement: Journey views label manual fallback and distinguish delivery evidence
Manual retrieval SHALL be separately labelled fallback, including automatic
absence/failure/uncertainty, with dependent effects paused and successful
current manual delivery versus actual recording/uncertainty kept distinct.
Generated views SHALL derive from existing source tooling, distinguish
automatic delivery from actual tool calls, previews from live transcripts and
semantic validation from recording/durability.

#### Scenario: Owner reviews the normal journey
- **WHEN** the generated normal journey is presented
- **THEN** it begins with automatic context before the first model request, not a fictitious agent retrieval, and preserves full selected instruction previews and separate native outcome labels

### Requirement: Invocation observations stay in memory and are not recollected after action selection
One in-memory invocation observation map is sufficient; named consequential
before/after rechecks SHALL NOT introduce persistent accepted state or a
general generation framework. Governance commands SHALL NOT duplicate fact
collectors or implicitly recollect all facts after action selection.

#### Scenario: Routing and output share a fact
- **WHEN** both command routing and selected action require git.branch
- **THEN** the ordinary invocation collects it once and uses the same observation in routing, record and output

#### Scenario: Another finite action uses the same fact
- **WHEN** a bounded alternate action selects an existing catalog fact
- **THEN** the shared collector/validator/presenter is reused without copying Governance collection code

### Requirement: Consistency rechecks name their purpose and refuse on relevant change
A necessary consistency recheck SHALL identify its purpose, baseline and later
observations; changed relevant values SHALL refuse before a successful
protected result.

#### Scenario: Consistency recheck detects a change
- **WHEN** a named submission-boundary recheck finds relevant repository/worktree/branch/source or selected-target evidence changed
- **THEN** it records the earlier/later distinction and refuses success rather than silently substituting a second observation

### Requirement: Host binding target catalog selection and integrity bounds stay scoped
Host binding SHALL belong to shared execution context rather than repeated
owner-facing action metadata. Target catalog SHALL be selected for
acquisition/target checks, not unconditional healthy continuation.
Source/input/selected-target integrity and privacy bounds SHALL remain.

#### Scenario: Healthy continuation runs
- **WHEN** an invocation performs healthy continuation
- **THEN** host binding comes from shared execution context, the target catalog is not selected unconditionally, and source, input, selected-target integrity and privacy bounds remain

### Requirement: Presentation preserves fact meaning and dispatches the declared presenter
Presentation SHALL preserve meaningful values, provenance,
absence/unavailable/conflict/failure distinctions, multiline content,
definition/freshness identity, and Git porcelain columns. Small scalar, table,
and multiline presenters MAY be shared. Rendering SHALL actually dispatch the
declared presenter in every selected procedure.

#### Scenario: Successful fact has failure policy metadata
- **WHEN** a fact succeeds but its definition also declares how failure would be handled
- **THEN** the presentation reports the successful value and does not mislabel it as failed

#### Scenario: Declared presenter is changed
- **WHEN** a supported presenter selection changes for a suitable fact
- **THEN** actual rendered output uses that presenter rather than returning identical generic JSON for every selection

### Requirement: Presentation shows changes once and keeps multiline content readable
Unchanged values SHALL appear once; changed values SHALL show before/after.
Exact multiline content SHALL remain readable rather than hidden inside
escaped JSON strings.

#### Scenario: Multiline and Git evidence is rendered
- **WHEN** either stage renders multiline frame evidence or Git porcelain with meaningful leading spaces
- **THEN** complete output preserves readable lines, both status columns, all paths, source meaning, and typed failures

### Requirement: Automatic delivery and retirement protections remain
Automatic private pre-model delivery/receipts and source identity SHALL
remain, as SHALL currentDelivery retirement on successful validation,
history/context checks, ordinary input qualification and
failure/no-authority-resurrection.

#### Scenario: Fresh manual confirmation follows automatic failure
- **WHEN** automatic delivery is absent, failed or uncertain and fresh manual confirmation is invoked through the existing CLI
- **THEN** current semantic/source/native session/worktree/ancestry and relevant target/entry/archive/stability qualification apply independently; a historical frame or failure sentinel supplies no mode-switch, target-switch, entry or effect permission
- **AND** failed-source instructions are not rebound silently, historical question records grant no bypass and unknown recording/result visibility cannot certify reusable history

### Requirement: Source or recheck changes refuse and unverified history only disables reuse
Source integrity changes and consequential named current recheck changes SHALL
refuse without silent rebase; no public copied hash/generation token, note,
hot reload or version service is introduced. Unverified history/overlap
disables reuse without blocking otherwise sufficient independent current
validation or claiming unproved protection.

#### Scenario: Bounded source integrity differs before write
- **WHEN** loaded definition/source identity changes after loading
- **THEN** successful determination recording refuses without silent rebase or live-rule orchestration

#### Scenario: Current selected evidence changes
- **WHEN** relevant source/location/selected-target observations change during submission
- **THEN** current named rechecks refuse without projecting stale facts as authority or relying on preparation

#### Scenario: Current native context is unverified
- **WHEN** a later unresolved invocation or incompatible native source/session/worktree/ancestry intervenes
- **THEN** history reuse is unverified or rejected without arbitrary latest-log authority; complete independent current validation remains available

### Requirement: Observation metadata stays in the catalog and reuse requires an exact match
Supplier description, source role, limitations, freshness and failure policy
SHALL remain in the matching catalog definition rather than being repeated in
each observation. Immutable observations MAY be reused only while the exact
definition and every declared dependency still match.

#### Scenario: Observation dependencies still match
- **WHEN** an immutable observation and every declared applicability dependency match the current consumer context
- **THEN** the runtime may preserve that observation with its exact definition and original value/failure identity

### Requirement: Unresolvable or volatile observations are recollected and timestamps never qualify reuse
If an older definition cannot be resolved, its value SHALL be marked
unqualified and recollected; new metadata SHALL NOT be attached to old values.
Volatile observations SHALL be refreshed at their consumer's consequential
boundary. A timestamp or matching field name alone SHALL NOT make an
observation reusable.

#### Scenario: Supplier or dependency is unavailable
- **WHEN** a required supplier fails or applicability cannot be established
- **THEN** the result is unknown, conflicting, or a bounded mechanical blocker as defined by that consumer and no fact is fabricated

### Requirement: Each fact keeps its own contract over a shared source
Each fact SHALL retain its own projection, validation, provenance, freshness,
applicability, and typed failure contract.

#### Scenario: Several facts share one source
- **WHEN** several selected facts require the same raw source operation
- **THEN** that operation runs once and each fact independently projects and validates its observation

### Requirement: Governance selects only its own facts
Applicability SHALL NOT imply selection. Frame confirmation, direct establishment submission, and pure rendering SHALL each declare and honor their own exact selection before suppliers run. Governance SHALL NOT select full OpenSpec lifecycle Preflight, template verification, Apply/Archive admission, or workflow readiness. The receiving lifecycle SHALL retain full OpenSpec lifecycle Preflight, template verification, Apply/Archive admission and workflow readiness.

#### Scenario: Governance does not perform lifecycle admission
- **WHEN** confirmation, establishment, or rendering needs no
  OpenSpec lifecycle readiness result
- **THEN** Preflight, Status, Apply, Archive, templates, and unrelated facts are
  not invoked, while a later selected lifecycle performs its required checks

#### Scenario: A workflow selects downstream facts
- **WHEN** Change Review requires OpenSpec Status, Apply, or project health
- **THEN** that workflow invokes the necessary qualified source operations at its own boundary while owner-authorized entry remains a separate semantic determination

### Requirement: Governance facts exclude native transcripts and historical frames
Native transcript bodies, Codex identity substitutions and Phoenix context
lookup SHALL NOT be supplied as Governance facts. Historical tracked frames
SHALL NOT be selected as current determination context. A projected relevant
prior result SHALL retain its actual submitted/instructions/error/unknown
classification.

#### Scenario: Historical frame exists
- **WHEN** a tracked snapshot or Phoenix record contains a prior frame
- **THEN** current fact selection does not activate it or use it as a substitute native/history binding

### Requirement: Missing later context stops affected work rather than repeating injection
The initial delivery MAY use existing self-contained instructions when
necessary, but failure to establish essential later context SHALL stop
affected work or use existing qualified recovery; it SHALL NOT silently
authorize repetitive automatic injection or stale-policy reliance.

#### Scenario: Kernel is absent or loading is unqualified
- **WHEN** essential host loading cannot be qualified
- **THEN** existing qualified initial/manual self-contained serving is permitted, but absent essential later context stops affected work or uses qualified recovery

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** assessment, required instruction availability or authority is unresolved
- **THEN** dependent work stops while existing bounded current-source recovery remains available when qualified; uncertain effects and historical authority are not replayed

### Requirement: Loaded and current policy mismatches refuse and hashes grant no authority
A known loaded-A/current-source-B mismatch SHALL refuse or require qualified
reconstruction, except that loaded Governance rules differing from the current
rules template SHALL continue with the divergence warning. No source hash,
cache hit or historical record SHALL grant owner authority.
Source/session/worktree/ancestry, current target/archive/entry/stability,
native receipt/result and uncertainty qualification SHALL remain independent
of body projection.

#### Scenario: Loaded rules A differ from current source B
- **WHEN** known loaded rules A differ from the current rules template B
- **THEN** work continues with the divergence warning pointing to B; hashes and disk B cannot silently rebind state or grant permission

#### Scenario: Other loaded and current source differ
- **WHEN** other loaded action source differs from relevant current source
- **THEN** reliance pauses and recovers through qualified reconstruction (re-establishment) or a fresh session

### Requirement: Clarification answers and policy delivery need no extra machinery
No native question consumption or terminal formatting SHALL be a precondition
for an ordinary clarification answer. No policy hot reload, new receipt
database/controller or routine per-turn policy reread SHALL be introduced.

#### Scenario: New delivered input with matching kernel
- **WHEN** a clarification answer, ordinary turn or supported steering is newly delivered
- **THEN** ordinary source/native qualification supplies one initial preparation/projection for that occurrence, without native question bypass

### Requirement: Typed target submission retains independent qualification and permission
Strict semantic validation, current selected-source qualification, native entry resolution, archive/source restrictions, selected-target stability, source/session/worktree correlation and ordinary input/result protections SHALL remain independently applicable to flag submission. Syntactic validity SHALL NOT grant owner permission or workflow admission.

#### Scenario: Derived kind is not target existence
- **WHEN** syntactically valid governed flags identify a target and entry
- **THEN** current repository evidence independently qualifies existence/newness/archive/source and target-entry compatibility before validation succeeds

#### Scenario: Stale source or incompatible target refuses
- **WHEN** flag-derived input follows stale delivered instructions or current selected evidence changes or entry is incompatible
- **THEN** existing native source/target/stability safeguards refuse without accepting the flags as authority

### Requirement: Comparative promotion retains the frozen B-only proof dependency
The independently authorized B-only observation using the frozen original five prompts/model/runtime/fixtures/runner SHALL remain mandatory when the original comparative/default-promotion decision is made or remains an actual acceptance dependency; later bounded maintenance SHALL not automatically repeat it when that decision is not implicated.

#### Scenario: Comparative evaluation waits for transcript review
- **WHEN** required targeted correctness, owner behavioral review or separate B authority is absent
- **THEN** no B dispatch occurs regardless of projected savings or planning approval

#### Scenario: Bounded maintenance correction
- **WHEN** a maintenance repair modifies existing Governance and its decision does not depend on the earlier five-prompt default-promotion comparison
- **THEN** actual changed-render review, affected deterministic/native proof and specifically necessary live correctness remain required, without automatically repeating the earlier B-only comparison

#### Scenario: Historical comparative decision remains applicable
- **WHEN** a reviewed decision still depends on the original B-only comparative protocol
- **THEN** its separately authorized frozen protocol and prerequisite correctness and owner evidence review remain mandatory

### Requirement: Behavioral recovery needs actual interaction and broader tests need a dependency
Actual agent continuation or behavioral recovery SHALL require authorized actual interaction and qualified chronological native evidence; command exit status or no-model synthetic output alone SHALL not substantiate that claim. Broader behavioral testing SHALL require a concrete acceptance dependency or systemic targeted failure.

#### Scenario: Agent continuation is claimed
- **WHEN** actual agent continuation or behavioral recovery is part of a proof claim
- **THEN** authorized actual interaction and qualified chronological native evidence are required, or the claim remains unresolved; command status or no-model output is insufficient

### Requirement: Proof preparation grants no dispatch and permits no automatic retries
Source renders, protocol preparation and plan approval SHALL grant no fixture/host/model dispatch, acceptance, activation or publication. No automatic retries/result-driven substitutions or historical A rerun SHALL occur.

#### Scenario: Comparative evaluation waits for transcript review
- **WHEN** required targeted correctness, owner behavioral review or separate B authority is absent
- **THEN** no B dispatch occurs regardless of projected savings or planning approval

### Requirement: Manual and automatic proof preserves meaning and distinct native observations
Manual/automatic paths SHALL preserve canonical effective instruction meaning and enumerate truthful transport differences, not normalize away missing safeguards. Actual first/later request contents, delivered native identities, preparation/projection receipts and semantic results SHALL be observed separately; hooks SHALL NOT count as injections.

#### Scenario: Mechanical parity exposes additional instructions
- **WHEN** effective manual/automatic initial or continuing instructions differ under matched qualified conditions
- **THEN** a missing safeguard or unapproved semantic addition blocks qualification despite a shared renderer or old SDK pass

### Requirement: Live proof preserves prompts and approved aggregate limits
Original prompts/failed evidence SHALL remain immutable; ordinary clarification successor oracles SHALL be separate. Aggregate live numeric limits SHALL be approved before dispatch and cover seeds/replies/partial/recovery attempts without budget reset.

#### Scenario: Live proof preserves prompts and approved aggregate limits is preserved
- **WHEN** a live proof schedule is about to dispatch
- **THEN** original prompts and failed evidence remain immutable, clarification successors remain separate, and approved aggregate limits cover seeds, replies and partial/recovery attempts without reset

### Requirement: Correctness precedes efficiency with truthful source-scoped measures
Full visible/native/tool/request-context evidence SHALL remain source-scoped and distinct from previews/provider acceptance. Task correctness SHALL precede an efficiency-success claim; all native token/cache/cost/time/request/tool/recovery measures and comparison limits SHALL remain truthful.

#### Scenario: Correctness precedes efficiency with truthful source-scoped measures is preserved
- **WHEN** a proof result claims efficiency success
- **THEN** task correctness precedes the claim, full native evidence stays source-scoped and distinct from previews/provider acceptance, and all token/cache/cost/time/request/tool/recovery measures and limits remain truthful

### Requirement: Exact named target discovery keeps failed-evidence and derived-existence limits
Exact owner-named kind/identity need not retrieve the full candidate list solely to repeat identity; unclear spelling/kind/identity, material new-versus-existing or archive/source coverage MAY require on-demand evidence. Candidates and locations remain evidence, not intent. Failed/incomplete/conflicting/archived source evidence SHALL preserve existing truthful limitations and archive protections, not absence/newness or resurrection. New/existing remains derived, never stored in the frame.

#### Scenario: Similar names across kinds
- **WHEN** one reference could identify a roadmap and change
- **THEN** the ordinary procedure retrieves pure target evidence and asks the owner without branch-based tie breaking

#### Scenario: Branch differs from owner target
- **WHEN** the owner names roadmap while branch suggests change foo
- **THEN** foo remains candidate evidence and cannot override owner target

#### Scenario: Incomplete or archived coverage
- **WHEN** a relevant source is failed/uninspected or archive identity conflicts
- **THEN** absence is not asserted; the limitation is resolved narrowly or acquisition stops

#### Scenario: Exact owner-named target
- **WHEN** authentic owner direction identifies exact target kind and identity with no material discovery ambiguity
- **THEN** Establish/selected Continue need not retrieve or display the complete catalog solely to repeat that identity, while submitted GOVERNED still performs current native qualification before success

#### Scenario: New versus existing needs evidence
- **WHEN** owner intent names a target whose new/existing status materially affects its interpretation
- **THEN** the model retrieves target evidence or asks the owner, while complete GOVERNED submission independently validates current existence/entry evidence

### Requirement: Local target archive evidence preserves independent receiving admission
Archive restrictions SHALL apply to observed qualified local evidence; unobserved remote archives remain unknown, not disproved. Independent receiving-workflow source, placement, archive, permission and lifecycle admission SHALL remain required.

#### Scenario: Incomplete or archived coverage
- **WHEN** a relevant source is failed/uninspected or archive identity conflicts
- **THEN** absence is not asserted; the limitation is resolved narrowly or acquisition stops

### Requirement: Named GOVERNED submission independently refreshes selected-target evidence
Current native GOVERNED submission SHALL independently recollect/qualify current selected target/entry/archive/source evidence and recheck selected-target stability regardless of prior model lookup.

#### Scenario: Prior lookup does not qualify submission
- **WHEN** target evidence was looked up earlier and a GOVERNED determination is submitted
- **THEN** native validation recollects current evidence and selected-target stability instead of treating lookup as authority or a preparation token

### Requirement: Target grouping uses checked-out sources rather than ref trees
Existing available-worktree grouping, local default placement, title/audit and source-coverage safeguards SHALL remain within the checked-out-only contract. Unchecked-out branch/ref trees SHALL NOT supply ordinary targets.

#### Scenario: Branch-only target is not locally available
- **WHEN** selected identity exists only on an unchecked-out relevant branch
- **THEN** local inventory omits it, reports the local-only limit and does not claim global absence or authorize duplicate creation

### Requirement: Readable target facts support discovery without full audit claims
Readable text SHALL support ordinary active-candidate/kind/placement discovery and concise coverage warnings, omitting archive-only/archived-conflict rows without claiming full conflict/provenance disclosure.

#### Scenario: Readable discovery and structured audit have distinct responsibilities
- **WHEN** target.catalog contains ordinary active candidates, archive-only or archived-conflict rows and detailed source coverage
- **THEN** readable output supplies ordinary candidate discovery and concise warnings without promising every archive/conflict/provenance detail
- **AND** JSON retains detailed archive/conflict/source evidence and limitations for decisions materially depending on those facts
- **AND** either form remains pure evidence with no state, owner authority or admission

### Requirement: Structured target facts own archive conflict and source-audit decisions
Structured JSON SHALL retain detailed archive-only/active-archive-conflict/source provenance and coverage evidence. Material archive/conflict/source-audit decisions SHALL use the structured output; collection and presentation SHALL reuse existing owners without a new index or catalog platform.

#### Scenario: Readable discovery and structured audit have distinct responsibilities
- **WHEN** target.catalog contains ordinary active candidates, archive-only or archived-conflict rows and detailed source coverage
- **THEN** readable output supplies ordinary candidate discovery and concise warnings without promising every archive/conflict/provenance detail
- **AND** JSON retains detailed archive/conflict/source evidence and limitations for decisions materially depending on those facts
- **AND** either form remains pure evidence with no state, owner authority or admission

### Requirement: Ordinary target acquisition omits audit titles and archived rows
Audit-only descriptive titles SHALL come from the same revision as the marker, with identity-only fallback and no generated summaries or mandatory metadata. Ordinary output SHALL omit titles, all archived rows including archived conflict rows, repeated conflict instructions and successful per-source coverage tables. Bug/feature grouping SHALL follow canonical packet paths.

#### Scenario: Ordinary acquisition contains many archives
- **WHEN** repository archive markers greatly outnumber active targets
- **THEN** ordinary instructions list only unarchived candidates and conflicts, with full evidence available for owner inspection

### Requirement: Own-branch target labels require actual default coverage
Own-branch labels SHALL appear only with inspected default-branch absence and own-branch presence; missing default evidence SHALL be a limitation, not assumed absence.

#### Scenario: Own-branch target labels require actual default coverage is preserved
- **WHEN** an own-branch target label is considered
- **THEN** the label requires inspected default-branch absence and own-branch presence; missing default evidence is reported as a limitation

### Requirement: Named target acquisition preserves archive conflicts and failed-scan limits
Archive evidence SHALL remain available for narrow named-target qualification; active/archive conflicts SHALL remain explicit in structured audit and named-target qualification and SHALL NOT silently resurrect an archived target. Failed scans SHALL preserve limitations and SHALL NOT establish absence.

#### Scenario: Stale branch contains an archived identity
- **WHEN** active branch evidence conflicts with archive evidence
- **THEN** the audit preserves the conflict, archived effective-status rows stay out of the list, and narrow qualification preserves the archive restriction rather than treating the identity as new

### Requirement: Compatible continuation stays cheap while discovery ambiguity is qualified
Ordinary compatible continuation SHALL retain its cheap core and require no GitHub, full catalog, unsolicited OpenSpec readiness or extra owner prompt. Discovery ambiguity SHALL use pure on-demand local evidence or owner clarification, never an authority shortcut.

#### Scenario: Ordinary compatible continuation
- **WHEN** current bound mode/frame remains applicable
- **THEN** one applicable invocation uses the cheap core with zero creation-scan calls and no full inventory

### Requirement: Target identity is the exact bare name

The Submission rule SHALL state that `--target` takes the exact bare name with
no kind, `change/` prefix or path: the catalog name for an existing target, or
the exact proposed name for an owner-authorized new target through its
creation entry. The footer's `kind / name` form SHALL be described as display
format only. The command SHALL NOT normalize or accept a prefixed identity.

#### Scenario: Prefixed identity is rejected

- **WHEN** a GOVERNED submission supplies `--target change/my-change`
- **THEN** it is rejected and no determination is validated

#### Scenario: New target is not required in the catalog

- **WHEN** an owner-authorized new change is submitted with its exact proposed
  name through Change Initiate
- **THEN** catalog absence alone does not reject it

### Requirement: Invalid target identities keep their error code

A structurally valid GOVERNED submission that reaches target validation with a
non-slug identity SHALL fail with `frame-target-invalid` before collecting
`target.selected`. Earlier parser and schema refusals SHALL retain their
existing codes and diagnostics.

#### Scenario: Prefixed identity keeps its code

- **WHEN** the agent submits `--target change/my-change`
- **THEN** the command fails with `frame-target-invalid`, not a fact-supplier failure

#### Scenario: Earlier input refusal is preserved

- **WHEN** the CLI receives an empty or whitespace-only target value
- **THEN** it retains the existing typed input refusal rather than `frame-target-invalid`

### Requirement: Target errors give a recovery path

The fix for `frame-target-invalid` and `target-entry-incompatible` SHALL
consist of the current branch target line when one exists, an instruction to
run `./osgk actions facts --fact target.catalog`, and "Correct the identity
and resubmit once; this counts as new evidence." It SHALL NOT compute
suggestions, select a target, or let branch guidance replace the original
error.

#### Scenario: Prefixed identity on a matching change branch

- **WHEN** the agent submits `--target change/my-change` on branch
  `change/my-change` with that change active
- **THEN** the fix includes
  `Current branch target: change my-change (use --target my-change)`, the
  catalog instruction and the resubmit sentence

#### Scenario: No branch target or hint unavailable

- **WHEN** the error occurs on a branch with no branch target, or the branch
  hint cannot be observed
- **THEN** the original error code is kept and the fix omits the branch line
  and includes the catalog instruction and the resubmit sentence
