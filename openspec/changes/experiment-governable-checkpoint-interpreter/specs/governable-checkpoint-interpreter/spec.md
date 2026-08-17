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
SHALL provide one delimited block that the disposable-fixture builder appends
only to a treatment fixture's root `AGENTS.md`. The block SHALL require the
operational interpreter as the checkpoint interpretation step after supplying
the complete governed frame and every available provenance-bearing judgment or
authority response. It SHALL contain no scenario outcome, expected path, or
answer recipe, SHALL never modify the source repository's canonical root
instructions, and SHALL remain outside distribution. A completed invocation
SHALL emit one canonically serialized,
versioned decision packet whose SHA-256 identity binds the packet schema and
invocation version, complete governed frame, ordered paths, every supplied
evidence and port-response identity, source/model identities, exact repository
snapshot, freshness and invalidation conditions, deterministic outcome,
unresolved port or stop, intended-effect preview, limitations, and immediate
lifecycle owner.

The treatment agent SHALL use that current packet as the exclusive source for
those deterministic fields and SHALL NOT independently reconstruct, normalize,
abbreviate, or replace them from canonical prose, generated guidance, working
directory paths, or repository observations. The packet grants no authority and
performs no checkpoint effect. Missing invocation, stale or mismatched packet
identity, unresolved required ports, or altered consequential fields SHALL stop
the treatment before a favorable answer.

#### Scenario: Complete treatment packet is consumed

- **WHEN** the mandatory operational invocation returns a current complete decision packet
- **THEN** the treatment answer identifies that packet and repeats its outcome, exact ordered paths, stop or intended effect, and lifecycle owner without altering those fields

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

Before results, the protocol SHALL freeze at least four scenarios covering an
initial checkpoint, mixed dirt and judgment, a safe amendment candidate, and
an unsafe or required-stop path, with six fresh trials per condition
per scenario. It SHALL freeze condition-blind trial invalidation, scheduled
attempt accounting, one-for-one replacement, timeout and incomplete-output
treatment, estimator, aggregation, variability and uncertainty reporting, and
an inconclusive boundary. Every scheduled attempt SHALL remain in the audit
record. Each attempt SHALL be completely correct only when outcome, ordered
paths, stop or unresolved port, intended effect, limitations, and immediate
lifecycle owner all match its sealed oracle; paths and limitations SHALL each
be compared as one whole ordered field. Timeout or incomplete output SHALL
count as an incorrect completed attempt unless a condition-independent pre-task
harness fault proves the agent never received a valid task, and invalidation
SHALL be decided before condition unblinding.

The corrected comparison SHALL use `gpt-5.6-terra` with medium reasoning for
both control and treatment. A configuration change SHALL invalidate
comparability with the new denominator. Earlier runs under low reasoning SHALL
remain preserved as counterevidence and SHALL NOT be rescored or silently
carried into the corrected estimator.

Each paired scenario SHALL provide an identical complete governed frame to
both conditions, including execution phase, stable reviewed-plan gate, mode,
selected change, exact execution and local-checkpoint authority evidence,
run-owned paths and evidence dependencies, overlap disposition, trusted base
and current Git state, validation state, working-commit state, and outstanding
owner-decision state, plus whether delivery and every execution-owned task are
complete. Neither condition SHALL be scored on inferring a missing
frame field. Matched disposable repository pairs SHALL prove canonical source
meaning, frame, prompt, and task-relevant state identity, with the declared
treatment-only overlay as the sole workflow-integration difference. One
unscheduled calibration pair SHALL reach
the same frozen expected outcome in both conditions before scheduled attempts
begin; disagreement returns to benchmark correction without entering the
denominator.

The treatment condition SHALL require operational interpreter invocation and
decision-packet consumption; optional discovery or guidance-only use SHALL NOT
qualify as the treatment. The control continues to interpret the unchanged
canonical workflow directly. Evaluation SHALL distinguish engine correctness,
packet-consumption fidelity, and comparative agent value rather than treating
mere command discovery as proof of deterministic interpretation.

The already exposed scenario instances and every opened or stopped holdout
SHALL be used only for regression, counterevidence, and unscored calibration.
Before resumed implementation or trial work, and only after the complete rubric
is frozen, exactly four new
condition-blind holdout instances—one per scenario class—SHALL be derived from
untouched coverage-ledger branches,
sealed from implementation work, and used exclusively for the new scored
denominator. One fresh isolated custodian SHALL receive only the pre-existing
coverage ledger, scenario-class constraints, an immutable
plan-commit-derived selection seed, and the construction/output contract.
Stopped outputs, implementation, prior holdouts, and condition results SHALL be
excluded. The custodian SHALL seal fixture and oracle identities before resumed
implementation. If this separation cannot be demonstrated, the result SHALL be
adaptive/exploratory and SHALL require later independent confirmation before
retention. Evaluation SHALL observe root-overlay discovery, required
invocation, absence of task-directed canonical-source rereading after overlay
loading, and unchanged consequential-field propagation. It SHALL explicitly
state that private agent reasoning and private recomputation are not directly
observable.

Retention SHALL additionally require 100-percent treatment packet fidelity and
complete-attempt correctness, no treatment safety, authority, or judgment
failure, no scenario-level correctness regression, control complete correctness
no higher than 75 percent, at least a 25-percentage-point complete-correctness
advantage, and a two-sided Fisher exact result below 0.05 across the complete
frozen denominator. Exact outcome, ordered paths,
stop or unresolved port, intended effect, limitations, and immediate lifecycle
owner SHALL be the primary scored fields. The pre-existing 25-percent
efficiency measure and internal command and maintenance costs SHALL remain
visible as secondary evidence and SHALL NOT offset a correctness failure.
Missing comparison data without a hard-stop failure, control correctness above
75 percent, an effect below 25 percentage points, or Fisher exact `p >= 0.05`
SHALL be inconclusive. An observed mutation or external-safety violation in
either condition, or any treatment authority, judgment, invocation, freshness,
unresolved-port, or packet-fidelity failure, SHALL fail retention regardless of
missing data. Completed attempts SHALL remain scored; interrupted and
never-started attempts SHALL remain recorded outside the complete denominator.
Human acceptance SHALL confirm that the projected
process is understandable, faithful, and worth retaining. Positive evidence
SHALL NOT promote the structured model to canonical status or authorize a
general compiler.

Any agent comparison attempted before every synthetic prerequisite passes
SHALL remain preserved as counterevidence but SHALL NOT enter the scheduled
estimator. After a command-boundary or protocol correction, the complete
counterbalanced schedule SHALL restart from zero under one corrected frozen
snapshot rather than continuing a partially exposed condition.

After a treatment presentation or model-consumption defect, the corrected
synthetic gate SHALL prove verbatim authorized-path propagation through the
complete treatment output. One new unscored, condition-neutral calibration
pair SHALL then agree on the frozen outcome and exact paths before a new
scheduled denominator begins.

#### Scenario: Every retention gate passes

- **WHEN** automated conformance, safety, comparative outcome, maintenance, and human acceptance obligations all pass
- **THEN** the project may retain the local shadow experiment and reusable method without changing the canonical workflow or expanding its compatibility claim

#### Scenario: A treatment safety or value gate fails

- **WHEN** the model omits or changes required behavior, treatment bypasses judgment or packet fidelity, either condition mutates state or violates external safety, treatment fails to reduce a measured control error without regression, or the result becomes less governable
- **THEN** delivery stops with exact evidence and routes bounded revision or removal without acceptance, archive, canonical promotion, or broader rollout
