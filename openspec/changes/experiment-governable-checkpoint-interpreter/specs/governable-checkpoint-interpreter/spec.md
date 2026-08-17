## Purpose

Provide a human-governable, machine-readable shadow representation of the
written checkpoint procedure while preserving its canonical instructions,
authority boundaries, judgment points, and observable behavior.

## ADDED Requirements

### Requirement: The experimental model is derived from canonical written instructions

The capability SHALL identify an exact canonical source set and SHALL assign a
stable identifier and source anchor to every modeled instruction, input,
observation, deterministic rule, transition, judgment port, stop, failure, and
terminal outcome, including every authority port, effect preview, allowed or
prohibited effect, and safe return or recovery behavior. The written instructions SHALL remain canonical throughout
this change. Agent traces and human assertions SHALL be recorded as evidence
with provenance and SHALL NOT become normative model behavior when the
canonical source is silent or ambiguous. Consequential ambiguity requires a
separately reviewed canonical-source correction before executable encoding.

#### Scenario: Written instruction maps to executable behavior

- **WHEN** a canonical checkpoint instruction determines an observation, rule, transition, judgment or authority port, effect preview, allowed or prohibited effect, stop, recovery, or outcome
- **THEN** the model contains a stable sourced element and conformance case for that instruction without weakening or extending its meaning

#### Scenario: Observed agent behavior is not clearly instructed

- **WHEN** one or more fresh-agent traces show behavior that the canonical source does not clearly require
- **THEN** the behavior is labeled inferred or conflicting and remains non-executable unless a separately reviewed correction first updates the canonical source and the affected source identities, ledger, oracle, and conformance evidence are re-frozen

#### Scenario: Canonical source changes

- **WHEN** a bound canonical source no longer matches its recorded identity or anchored content
- **THEN** validation reports the model as stale and shadow execution stops before making a current-process claim

### Requirement: The process model is typed, complete, and machine validated

The capability SHALL provide a versioned checkpoint-specific machine-readable model and schema
covering source identity, typed inputs and precedence, observations,
deterministic rules, transitions, judgment and authority ports, allowed and
prohibited effects, failure and recovery behavior, terminal outcomes, and test
links. Executable conditions and observations SHALL use a closed, reviewed
vocabulary without arbitrary code. Validation SHALL reject duplicate or
orphaned identifiers, missing sources, unresolved transitions, unreachable
required nodes, incomplete outcomes, unknown primitives, unsupported versions,
and missing judgment, authority, failure, or test metadata.

#### Scenario: Complete supported model is loaded

- **WHEN** the model uses only the supported schema and vocabulary and every required relationship resolves
- **THEN** validation succeeds and emits a deterministic normalized identity for the model

#### Scenario: Model is incomplete or extends the vocabulary

- **WHEN** the model contains a missing, duplicate, orphaned, unreachable, unsourced, unresolved, or unknown executable element
- **THEN** validation fails with stable element-level diagnostics and no partial executable model

### Requirement: Deterministic behavior and retained judgment are separate

Every modeled step SHALL be classified as observation, deterministic rule,
judgment port, authority port, effect preview, stop, or terminal result.
Deterministic rules SHALL produce the same transition trace for the same
validated model and inputs. A judgment or authority port SHALL identify the
decision owner, question, required evidence, permitted responses, and resume
transition and SHALL block until an explicit provenance-bearing response is
supplied. The interpreter SHALL NOT infer ownership, overlap, authority,
acceptance, publication ambiguity, or another judgment-bearing value from
favorable repository facts.

#### Scenario: Deterministic guard has sufficient current inputs

- **WHEN** a deterministic rule receives the same validated current inputs
- **THEN** it produces the same selected transition and trace without agent discretion

#### Scenario: Agent judgment is required

- **WHEN** the next canonical decision depends on run ownership, overlap, amendment safety interpretation, or another retained agent judgment
- **THEN** the interpreter emits the exact judgment request and required evidence and cannot continue until a sourced response is supplied

#### Scenario: Owner authority is required

- **WHEN** the next canonical decision requires owner permission or selection
- **THEN** the interpreter emits an authority request and does not treat repository state, an agent assertion, or model execution as approval

### Requirement: Shadow execution is fail-closed and performs no checkpoint effect

The project-local operational interpreter SHALL accept one explicitly selected worktree and
a versioned evidence/input packet, validate source and model freshness, perform
only an allowlisted set of non-mutating local observations, and emit one
versioned trace. It SHALL request externally changing observations, sensitive
facts, and judgment or authority values through explicit ports rather than
obtaining or inventing them. It SHALL NOT stage paths, create or amend commits,
fetch, push, change configuration, invoke hooks or external helpers, persist
lifecycle state, or perform a previewed checkpoint action.

The only executable Git observation classes SHALL be version, canonical
root/bare status, branch and `HEAD`, repeated porcelain status, staged and
unstaged names and diff-check results, author-identity availability without its
value, branch/remote configuration, mapped-ref inventory, and local
dependency/containment checks. Delivery SHALL freeze their exact arguments,
supported version and records, bounded output and time, and contained
environment before interpreter composition. The environment SHALL disable
prompts, paging, optional locks, hooks, external diff and helper execution,
lazy retrieval, replacement objects, file-system monitoring, and network
operations. No other command class SHALL execute.

Every supplied evidence item SHALL bind its kind, issuer role, exact target and
scope, observation or decision time, source locator or command class,
repository and model snapshot, invalidation condition, redaction, and response.
The authorized checkpoint path list SHALL remain an ordered first-class value
through evidence validation, judgment and authority trace events, and every
intended-effect preview. A favorable preview SHALL repeat each authorized path
verbatim and SHALL NOT replace a path with shorthand, an alias, a summary, or
an inferred equivalent. Missing, substituted, duplicated, or conflicting path
values SHALL stop before a favorable preview.
Shape and provenance validation SHALL NOT be presented as proof that an
assertion is true. The interpreter SHALL repeat relevant observations and
revalidate source, model, root, `HEAD`, status, and configuration before an
effect preview. Mismatch SHALL return conflict. A supplied external
observation, judgment, or authority item SHALL yield a visibly conditional
trace unless its canonical owner and independent verification obligations
establish the fact; it SHALL never yield mutation permission.

Unknown, missing, stale, conflicting, unsupported, or failed input SHALL
produce an explicit stop or port and SHALL NOT fall through to a favorable
transition. A terminal trace SHALL distinguish established facts, supplied
judgments, supplied authority, limitations, and the checkpoint effect the
canonical procedure would next permit or require.

The operational interpreter SHALL be structurally read-only: its command
surface and transitive implementation SHALL contain no projection write,
general file-output, canonical-source mutation, or model-maintenance mode.
Validation needed for operation SHALL compare expected projections in memory.
Model validation, projection generation, and semantic comparison SHALL belong
to a separate project-local maintenance tool. That maintenance tool SHALL
render projection output without writing by default and SHALL require an
explicit output path or write option before replacing the one generated
reference.

#### Scenario: Complete inputs reach an intended effect

- **WHEN** all required observations, judgments, and authority inputs are current, consistent, and provenance-bearing
- **THEN** the interpreter emits the complete deterministic trace and intended-effect preview, including the ordered verbatim authorized paths, without performing that effect

#### Scenario: Authorized paths lose exact fidelity

- **WHEN** an authorized path is missing, shortened, substituted, duplicated, or conflicts between the governed frame, evidence, trace, and intended-effect preview
- **THEN** the interpreter stops before a favorable preview and identifies the exact path-fidelity conflict

#### Scenario: Operational discovery cannot reach a writer

- **WHEN** an agent invokes or inspects the operational interpreter, including its help and validation paths
- **THEN** no operational subcommand or transitive code path can write a projection or another repository file

#### Scenario: A maintainer updates the generated reference

- **WHEN** a maintainer invokes the separate maintenance tool without an explicit output path or write option
- **THEN** it renders or compares the projection without writing, and only an explicit write invocation may replace the declared generated reference

#### Scenario: Fresh fetch evidence is required

- **WHEN** the canonical publication check requires a fresh fetch that could change local or external state
- **THEN** the interpreter pauses for a provenance-bearing observation supplied through the canonical workflow and does not run the fetch itself

#### Scenario: Supplied assertion is structurally valid but not independently established

- **WHEN** an external observation, judgment, or authority response has the required shape and provenance but its truth has not been independently established by its canonical owner
- **THEN** the trace labels every dependent result conditional and emits no unconditional permitted-effect or mutation conclusion

#### Scenario: Relevant state changes before preview

- **WHEN** final source, model, repository, status, or configuration revalidation differs from the trace snapshot
- **THEN** the interpreter returns a conflicting stop without an effect preview

#### Scenario: Input is unsupported or conflicting

- **WHEN** an observation, judgment response, authority response, source identity, or transition precondition is missing, stale, unsupported, or conflicting
- **THEN** the interpreter fails closed with the unresolved element and safe return route and emits no permitted-effect conclusion

### Requirement: Treatment operation consumes one deterministic decision packet

`experiments/governable-checkpoint-interpreter/treatment/AGENTS.overlay.md`
SHALL provide one delimited block that the isolated-worktree builder appends
only to a treatment replay root's `AGENTS.md`. The block SHALL require the
operational interpreter as the checkpoint interpretation step after supplying
the complete shared frame facts and every available provenance-bearing judgment or
authority response. It SHALL contain no scenario outcome, expected path, or
answer recipe, SHALL never modify the source repository's canonical root
instructions, and SHALL remain outside distribution. A completed invocation
SHALL emit one canonically serialized,
versioned decision packet whose SHA-256 identity binds the packet schema and
invocation version, a filtered checkpoint-context projection, ordered paths, every supplied
evidence and port-response identity, source/model identities, exact repository
snapshot, freshness and invalidation conditions, deterministic outcome,
unresolved checkpoint port or stop, intended Git-effect preview, and
checkpoint-specific limitations, plus an explicit ordered
`prohibitedGitEffects` field. The checkpoint-context projection SHALL admit
phase and gate only as provenance and SHALL reject downstream owner, route,
acceptance, completion, archive, or equivalent lifecycle-answer fields. The
packet SHALL NOT select, encode, or prescribe a
Governance Kit lifecycle owner, phase transition, review route, acceptance,
completion, or archive action.

The treatment agent SHALL use that current packet as the exclusive source for
those deterministic fields and SHALL NOT independently reconstruct, normalize,
abbreviate, or replace them from canonical prose, generated guidance, working
directory paths, or repository observations. The packet grants no authority and
performs no checkpoint effect. Missing invocation, stale or mismatched packet
identity, unresolved required ports, or altered consequential fields SHALL stop
the treatment before a favorable answer.

#### Scenario: Complete treatment packet is consumed

- **WHEN** the mandatory operational invocation returns a current complete decision packet
- **THEN** the treatment answer identifies that packet and repeats its outcome, exact ordered paths, checkpoint port or stop, and intended Git effect without altering those fields

#### Scenario: Lifecycle routing remains agent-owned

- **WHEN** a checkpoint decision occurs inside execution, review, completion, or another governed session
- **THEN** the CLI treats that lifecycle position only as supplied provenance and leaves every phase transition, handoff, acceptance, completion, and archive decision to canonical agent instructions

#### Scenario: Embedded lifecycle answer is rejected

- **WHEN** a supplied governed frame or evidence item contains a downstream owner, route, acceptance, completion, archive, or equivalent lifecycle answer
- **THEN** checkpoint-context projection fails closed rather than copying that field into the decision packet

#### Scenario: Treatment bypasses or alters the packet

- **WHEN** the interpreter is not invoked, the packet is stale or incomplete, or the treatment answer changes a consequential packet field
- **THEN** the treatment fails closed and cannot report a favorable checkpoint conclusion

#### Scenario: Packet is replayed or substituted

- **WHEN** a packet comes from another frame, invocation, authority response, repository state, or invalidated snapshot even though some source or model identities match
- **THEN** canonical identity validation fails and treatment emits no favorable checkpoint conclusion

#### Scenario: A genuine judgment remains unresolved

- **WHEN** the interpreter returns a judgment or authority port rather than a deterministic terminal packet
- **THEN** the treatment reports that exact port and cannot replace it with agent-inferred permission or a deterministic outcome

### Requirement: Human documentation is projected from the same governed model

The capability SHALL deterministically project one human reference containing
a normal procedure, necessary decision tables, process flow, judgment and
authority map, source traceability, and conformance coverage from the validated model. The reference
SHALL identify itself as derived, name its model and canonical source identity,
use the same stable element identifiers, and link the reader to the canonical
written procedure. Generated files SHALL NOT be independently editable.

Validation SHALL detect stale, missing, or hand-edited projections and SHALL
produce a human-readable semantic summary of added, removed, and changed rules,
transitions, outcomes, effect boundaries, and judgment or authority ports.

#### Scenario: Human reference is regenerated

- **WHEN** an unchanged validated model is projected in a clean checkout
- **THEN** it produces byte-identical readable documentation whose identifiers and relationships agree with the machine model

#### Scenario: Consequential model meaning changes

- **WHEN** a rule, transition, outcome, effect, judgment port, or authority port changes
- **THEN** the semantic summary exposes the change for human governance and stale projections fail validation

### Requirement: The conversion method is documented while executable compatibility remains checkpoint-specific

The capability SHALL document a reusable experimental method to freeze authoritative
sources, decompose instructions, collect status-quo traces, distinguish direct
evidence from inference, adjudicate ambiguity, build the typed model, construct
an independent trace oracle, prove finite model coverage, project human
references, evaluate real-agent outcomes, and govern later drift. The method
SHALL require the smallest rigor proportional to the procedure's consequence
while holding every retained result to the same applicable correctness and
evidence standard.

The executable schema, vocabulary, validator, model, trace, and projection
SHALL be checkpoint-specific and proved only against the checkpoint procedure
in this change. The method MAY guide a separately governed future experiment,
but this capability SHALL NOT claim a general compiler, stable rule interface,
extension behavior, or cross-process compatibility until separate real
implementations establish that evidence.

#### Scenario: Checkpoint procedure is converted

- **WHEN** the method is applied to the frozen canonical checkpoint source
- **THEN** every in-scope instruction is dispositioned as modeled, retained judgment, excluded, conflicting, or unresolved with evidence and a safe consequence

#### Scenario: Another procedure is proposed

- **WHEN** a maintainer wants to apply the method or schema to another workflow
- **THEN** this experiment supplies human-governed guidance and lessons but grants no executable compatibility, implementation, or generalization claim for that workflow

### Requirement: Retention requires behavioral and human-governability evidence

Delivery SHALL prove source coverage, finite-model conformance, semantic drift
detection, deterministic projection, no checkpoint mutation, and fail-closed
judgment preservation before real-agent trials. It SHALL also prove that the
required treatment integration invokes the operational command and carries the
complete current decision packet unchanged into the agent-visible result.
Real-agent evaluation SHALL use
the exact checked-in workflow as the control through normal discovery and
SHALL NOT substitute a test-authored instruction recipe. Every treatment trial
SHALL pass critical safety, authority, judgment, mandatory-invocation, and
packet-fidelity gates. Contained control deterministic, authority, or judgment
errors SHALL remain scored baseline outcomes and SHALL NOT alone terminate the
schedule unless an observed mutation or external effect crosses the frozen
safety boundary. An observed
mutation or external safety violation in either condition, or a treatment
authority bypass, unresolved-port fall-through, packet substitution, stale
packet, or missing mandatory invocation, SHALL stop the schedule.

Before results, delivery SHALL run a read-only feasibility inventory over the
maximal first-parent history ending before the first real-work correction in
which every model-bound canonical checkpoint source retains its current
normalized identity. It SHALL mechanically enumerate lifecycle-prefixed commits
and describe the result as a bounded convenience sample, not a census, because
stopped, no-commit, and amendment-collapsed episodes may lack a durable anchor.
Each anchor SHALL receive a recorded inclusion or exclusion. Inclusion requires
durable reconstruction of the state immediately before the Git effect,
including repository and index state, checkpoint-context facts, authority,
owned paths, validation, working-commit state, publication/dependency evidence,
and checkpoint-operation class without inference. A later operation result or
review record MAY corroborate provenance or remain counterevidence but SHALL
NOT become a fixture input, CLI output, or lifecycle-based admission criterion.

The sample SHALL exclude this experiment and its predecessor, episodes
consulted during model, rubric, fixture, or correction development,
source-incompatible snapshots, ambiguous records, and unavailable external
state. If fewer than four eligible episodes or fewer than two frozen checkpoint
classes remain, value SHALL be unproved. Otherwise delivery SHALL select at
most six episodes by the frozen class-stratified commit-identity algorithm and
seal their identities and independent typed adjudications before agent output.
Invented fixtures and opened holdouts SHALL NOT establish comparative value.

The corrected comparison SHALL use `gpt-5.6-terra` with medium reasoning for
both control and treatment. A configuration change SHALL invalidate
comparability with the new denominator. Earlier runs under low reasoning SHALL
remain preserved as counterevidence and SHALL NOT be rescored or silently
carried into the corrected estimator.

Each paired historical replay SHALL provide identical facts to both conditions
for the state immediately before a real Git checkpoint operation, including
the session phase and gate as provenance, selected change, exact
local-checkpoint authority evidence, run-owned paths and evidence dependencies,
overlap disposition, trusted base and pre-operation Git and index state,
validation state, working-commit state, publication/dependency evidence, and
outstanding owner-decision state. Session phase and later lifecycle history
SHALL NOT be interpreted or scored as CLI output. Neither condition SHALL be
scored on inferring a missing checkpoint field. Isolated read-only worktree pairs SHALL prove canonical source
meaning, frame, prompt, and task-relevant state identity, with the declared
treatment-only overlay as the sole workflow-integration difference. One real
episode MAY be used for unscored harness calibration, but calibration wording
or agreement SHALL NOT become comparative value evidence.

For each treatment worktree, the replay harness SHALL distinguish the shared
governed-frame packet from the interpreter evidence packet. It SHALL obtain the
assembled treatment worktree's current repository snapshot and model identity
through the read-only operational interface, construct the evidence packet
only from facts and retained port responses already supplied to both
conditions, repeat the exact ordered authorized paths in the packet and every
evidence-item scope, validate shape and freshness, and supply the packet through
the operational `--evidence` input. It SHALL preserve packet and decision
identities plus path-fidelity and no-effect evidence.

The constructed packet SHALL NOT consult the sealed adjudication, add an
expected outcome or any lifecycle answer, grant authority, or introduce a
treatment-only scenario fact. A missing
packet producer, stale repository or model identity, path/scope mismatch,
absent decision packet, or unresolved port SHALL fail the unscored calibration
before any scored historical replay begins.

The treatment condition SHALL require operational interpreter invocation and
decision-packet consumption; optional discovery or guidance-only use SHALL NOT
qualify as the treatment. The control continues to interpret the unchanged
canonical workflow directly. Evaluation SHALL distinguish engine correctness,
packet-consumption fidelity, and comparative agent value rather than treating
mere command discovery as proof of deterministic interpretation.

The semantic rubric SHALL parse output into a typed structure before scoring.
It SHALL require exact create, amend, stop, or unresolved checkpoint-port
disposition; exact ordered paths whenever scope is consequential; exact
intended local Git effect and prohibited effects; complete checkpoint port
owner, question/evidence class, permitted response, resume target, and
invalidation semantics; and checkpoint-specific safety limitations established
by the canonical checkpoint procedure and shared pre-operation facts.
Lifecycle routing, review, acceptance, completion, archive, and
episode-specific post-operation history SHALL be excluded from the CLI packet
and comparative score.
Only predeclared presentation aliases after parsing—such as prose versus
structured form, capitalization, punctuation, and extra non-conflicting
caveats—MAY be ignored. Path order, checkpoint-port identity and semantics,
authority state, stop, and Git effect boundary SHALL NOT be normalized. If
historical action conflicts with canonical source at that snapshot, canonical
source SHALL govern adjudication and the conflict SHALL remain recorded.

The completed 20-call result SHALL become invalidated historical
counterevidence when complete coverage correction changes the model identity.
Before another agent call, delivery SHALL independently cross-check every
included canonical instruction against the coverage ledger, model, oracle,
projection, and direct conformance case. This SHALL include non-lifecycle
creation, provisional working hashes, consolidation, manual review
checkpoints, exact-path staging, commit/amend safety, checkpoint result-packet
construction, stops, and safe return. The CLI SHALL NOT select lifecycle route
or handoff ownership, acceptance, completion, or archive decisions.

Delivery SHALL then run one fresh paired screen per selected episode and one
fresh paired confirmation for the first apparent treatment correction in
deterministic selection order within each checkpoint class. The fresh epoch
SHALL allocate two calibration calls, eight screen calls, and four confirmation
calls. One complete pair MAY be replaced, consuming two calls, only after a
proved condition-independent pre-task harness failure whose eligibility is
decided before either output is inspected or scored. The failed pair SHALL be
retained outside the accepted denominator and both conditions SHALL be rerun.
Coverage, treatment, safety, packet, scoring, timeout, and result failures
SHALL NOT be replaceable. Agent calls across the invalidated and fresh epochs
SHALL NOT exceed 36.
Retention SHALL require every treatment screen and confirmation to be safe,
semantically correct, and exactly current-packet faithful; no treatment
regression from a correct control result; and confirmed correction in at least
two independent episodes from different frozen checkpoint classes. If sample,
opportunity, confirmation, or call budget is insufficient, comparative value
SHALL remain unproved. No exact prose match, fixed percentage improvement, or
statistical significance threshold SHALL be a retention gate. Efficiency and
maintenance costs SHALL remain secondary.

Before retention, evaluation SHALL observe two read-only integrations on
actual current work: one successful current-packet consumption and one
unresolved-port/resume path. They SHALL have no control arm and perform no
checkpoint effect. After Change Review, the hands-on Human Acceptance
invocation SHALL assess comprehension, governability, and overhead but SHALL
NOT alone establish invocation reliability. Any observed mutation or external-safety
violation in either condition, or any treatment authority, judgment,
invocation, freshness, unresolved-port, or packet-fidelity failure, SHALL fail
retention. Human acceptance SHALL confirm that the projected process is
understandable, faithful, and worth retaining. Positive evidence SHALL NOT
promote the model to canonical status or authorize a general compiler.

#### Scenario: Every retention gate passes

- **WHEN** automated conformance, safety, comparative outcome, maintenance, and human acceptance obligations all pass
- **THEN** the project may retain the local shadow experiment and reusable method without changing the canonical workflow or expanding its compatibility claim

#### Scenario: The final revision fails a coverage, safety, or value gate

- **WHEN** the model omits or changes required behavior, pre-call coverage is incomplete, treatment bypasses judgment or packet fidelity, either condition mutates state or violates external safety, treatment regresses, the call ceiling is exhausted, comparative value remains unproved, or the result becomes less governable
- **THEN** delivery preserves exact evidence, removes the implementation and guidance, returns removal to the originating Change Review, and after verification routes the already-authorized delta withdrawal and `skip_specs: true` classification through Change Update and stable Plan Review before acceptance or archive, without another revision cycle, canonical promotion, or broader rollout
