## Why

The current written checkpoint procedure works, but agents must repeatedly
interpret its many conditions, safety checks, and retained judgment points.
This experiment tests whether a required deterministic CLI interpretation can
replace that direct reconstruction while preserving the canonical procedure,
every retained judgment, and status-quo behavior.

## What Changes

- Define a reusable, evidence-led method for converting authoritative written
  instructions and observed agent interpretation into stable sourced rules,
  deterministic transitions, explicit judgment ports, prohibited effects, and
  conformance cases.
- Add a schema-validated, checkpoint-specific project-local process model for the complete
  Operations checkpoint procedure. The existing prose remains canonical; the
  model is experimental and derived from it.
- Add a read-only shadow interpreter that performs allowed observations,
  evaluates deterministic rules, pauses for every retained judgment or
  authority input, and previews—but never performs—the resulting checkpoint
  effect.
- Integrate the interpreter as a mandatory treatment step. After validated
  facts and retained port responses are supplied, the agent must consume one
  versioned decision packet as the exclusive source for deterministic outcome,
  exact paths, checkpoint ports, stops, and intended Git effect rather than
  reinterpret the checkpoint procedure or reconstruct those fields from prose.
  Canonical agent instructions, not the CLI, continue to own every lifecycle
  phase, handoff, acceptance, completion, and archive decision.
- Make that treatment boundary concrete through
  `experiments/governable-checkpoint-interpreter/treatment/AGENTS.overlay.md`.
  The isolated-worktree builder appends its marked block only to a treatment
  replay root's `AGENTS.md`. The overlay requires the read-only invocation
  and exact packet propagation but contains no scenario outcome, expected path,
  or answer recipe and never changes canonical or distributed instructions.
- Generate one human-readable reference containing the procedure, necessary
  decision tables, process flow, judgment/authority map, source traceability,
  and test coverage from the same model.
- Separate model maintenance from operational interpretation: one maintenance
  tool owns full model validation, projection generation, and semantic comparison, while
  the operational shadow command is structurally read-only and contains no
  file-writing mode. Projection renders without writing by default and requires
  an explicit output option for the one generated reference.
- Detect model, source, generated-document, and test drift; expose semantic
  changes to rules, transitions, judgment boundaries, and effects for human
  review.
- Preserve every authorized checkpoint path as a first-class ordered value
  from the governed frame through supplied evidence, trace events, and the
  intended-effect preview. A successful preview repeats each path verbatim;
  missing, shortened, substituted, duplicated, or conflicting path data stops
  rather than relying on an agent to reconstruct scope from prose.
- Prove rule-by-rule and transition-by-transition conformance, fail-closed
  behavior, and no mutation before comparing fresh agents using the unchanged
  current workflow with fresh agents using that workflow plus the interpreter.
- Retain the experiment only if it improves predeclared deterministic-field
  correctness through faithful packet consumption while preserving safety,
  authority, judgment, consistency, and human governability. Efficiency is a
  secondary outcome and cannot compensate for correctness or safety failure.
- Supersede the unimplemented narrow `experiment-checkpoint-operational-inspection`
  plan while preserving its immutable Git history and adopted evidence.

## Capabilities

### New Capabilities

- `governable-checkpoint-interpreter`: A project-local derived process model,
  human documentation projection, and read-only shadow interpreter for the
  governed Git checkpoint procedure.

### Modified Capabilities

None.

## Evidence Basis And Decisions

The adopted
[CLI assistance packet](../../../../improvements/archive/2026-08-14-evidence-led-cli-assistance/improvement.md)
found repeated checkpoint reconstruction burden, but also required evidence
before expanding from one useful slice to a general compiler or orchestration
layer. The owner clarified that the intended proof is behavioral preservation
of the complete written checkpoint procedure, including its non-mechanizable
agent and human judgments, and approved a reusable conversion method with the
checkpoint procedure as its first real implementation.

The selected representation is a restricted checkpoint JSON model validated
against a checkpoint-specific schema and projected into Markdown. It borrows explicit state-transition
and deterministic-execution principles from SCXML and readable decision-rule
principles from DMN without adopting either full workflow runtime. A private
general process compiler, arbitrary expression language, distributed CLI, and
canonical-source migration remain unproved and excluded.

The existing written procedure is the normative source during the experiment.
Fresh-agent traces are evidence of how it is interpreted, not authority. A
behavior seen in traces but absent or ambiguous in the source is marked
`inferred` and cannot enter executable rules. Consequential ambiguity remains
a blocking unresolved port unless a separately reviewed correction first
updates the canonical prose or accepted requirement, after which the affected
source, ledger, oracle, and conformance evidence are re-frozen.

The accepted `governed-review` statement that its earlier release did not add
a checkpoint helper and the current Operations statement that those
instructions add no helper remain applicable evidence, not modified
capabilities. This separately approved project-local experiment changes
neither subject, stays outside distribution, and cannot perform a checkpoint
effect. Crossing one of those boundaries invalidates that conclusion and
requires plan correction.

No active roadmap applies. The owner approved the informed standalone route
and replacement of the unimplemented narrow inspection plan. Planning grants
no implementation, acceptance, distribution, publication, or checkpoint
mutation authority.

## Evidence And Acceptance Plan

### Automated Evidence 1: Every modeled rule is sourced and classified

- **Check:** Freeze the exact canonical checkpoint source set and build an
  independently reviewed ledger mapping every normative instruction and
  branch to a stable rule ID, source anchor, rule kind, inputs, precedence,
  outcomes, next states, judgment and authority ports, effect previews,
  allowed and prohibited effects, failure and recovery behavior, and
  conformance cases. Reconcile written instructions
  with multiple fresh-agent status-quo traces and label every discrepancy,
  ambiguity, inferred behavior, and unsupported state.
- **Expected:** Every in-scope instruction has one complete trace through the
  model and tests; no observed behavior silently becomes normative; duplicate,
  contradictory, orphaned, unreachable, or unsourced rules fail validation;
  judgment and authority boundaries remain explicit.

### Automated Evidence 2: The finite process model has complete conformance coverage

- **Check:** Independently execute direct cases for every rule, guard,
  transition, judgment and authority port, effect preview, allowed and
  prohibited effect, safe return/recovery path, stop, failure, and terminal outcome; cover
  boundary and pairwise interacting conditions; use property, metamorphic, and
  mutation tests to challenge precedence, ordering, missing inputs, stale
  observations, and forbidden fall-through. Compare the interpreter's complete
  event trace with a frozen expected trace derived from the canonical source,
  not from interpreter implementation.
- **Expected:** Every declared model element and outcome is exercised, every
  injected meaningful rule or transition mutation is detected, unsupported or
  conflicting states fail closed to the written workflow, and no case bypasses
  a required agent or owner judgment. Claims remain bounded to the frozen
  finite model rather than all possible repository states.

### Automated Evidence 3: Human projections are exact and governable

- **Check:** Generate one reference containing the procedure, decision tables,
  state flow, judgment and authority map, source trace, and test coverage from one validated
  model; regenerate in a clean checkout; compare semantic summaries and
  committed output; introduce controlled model/source/document drift.
- **Expected:** Projection is deterministic, generated surfaces are visibly
  derived, stale or hand-edited projections fail, every human reference links
  back to stable source and rule IDs, and semantic review reports added,
  removed, or changed rules, transitions, effects, and judgment boundaries.

### Automated Evidence 4: Shadow execution is read-only and preserves status quo

- **Check:** Run every conformance scenario in disposable real repositories,
  intercept subprocesses, and bind worktree, index, refs, configuration,
  remotes, hooks, objects, and relevant external-state proxies before and after.
  Exercise clean, dirty, mixed-ownership, detached, unborn, identity failure,
  publication ambiguity, fetch failure, dependency, amendment-safety,
  conflicting-input, stale-source, command-failure, and hostile-data cases.
- **Expected:** The interpreter performs only its allowlisted local or explicitly
  authorized read observations, never stages, commits, amends, pushes, changes
  configuration, or grants authority, and returns the same stop, judgment
  request, or intended-effect preview required by the frozen model.

### Automated Evidence 5: Real agents improve over the unchanged workflow

- **Check:** Preserve every earlier fixture and stopped run as counterevidence,
  but do not use invented fixtures as primary value evidence. First run a
  read-only feasibility inventory over the maximal first-parent history ending
  before the first real-work correction in which every model-bound canonical
  checkpoint source has its current normalized identity. Mechanically list
  lifecycle-prefixed commits as anchors for real Git checkpoint operations,
  then record which have enough durable evidence to reconstruct the state
  immediately before the Git effect: repository and index state, governed
  frame, local-checkpoint authority, ordered paths, validation,
  existing-working-commit and publication/dependency state, and result.
  Call this a bounded convenience sample, not a census. Exclude this experiment
  and its predecessor, episodes consulted during model/rubric development,
  source-incompatible snapshots, and ambiguous records. If at least four
  eligible episodes across at least two predeclared checkpoint classes remain,
  select at most six by the frozen class-stratified commit-identity algorithm.
  Independently adjudicate and seal typed semantic answers before agent output.
  The prior 20-call epoch is invalidated when the corrected complete model
  receives a new identity and remains historical counterevidence. Before any
  new agent call, complete and independently cross-check the source-to-ledger-
  to-model-to-oracle coverage matrix, including non-lifecycle creation,
  provisional working hashes, consolidation, manual review checkpoints,
  exact-path staging, commit/amend safety, result-packet construction, stops,
  and safe return. Lifecycle route, handoff ownership, acceptance, completion,
  and archive decisions remain excluded from CLI output. Then run one fresh
  Terra-medium control/treatment screen per episode and one paired confirmation
  for the first apparent correction in deterministic selection order within
  each checkpoint class. The fresh epoch plans 14 calls: two calibration
  calls, eight screen calls, and four confirmation calls. The only replacement
  is one complete pair, consuming two slots, after a proved
  condition-independent pre-task harness failure whose eligibility is decided
  before either output is inspected or scored. Preserve the failed pair outside
  the accepted denominator and rerun both conditions. Coverage, treatment,
  safety, packet, scoring, timeout, or result failures are not replaceable.
  This produces a cumulative hard ceiling of 36 calls across the invalidated
  and fresh epochs.
- **Frame contract:** Every paired prompt supplies the same complete facts that
  governed the historical Git checkpoint rather than asking either condition
  to infer permission: session phase and gate as context, selected change,
  exact local-checkpoint authority evidence, exact run-owned paths and evidence
  dependencies, confirmed separable overlap, trusted base and pre-operation Git
  state, completed validation, absence or identity of a working commit,
  publication/dependency evidence, and unresolved owner-decision state. Session
  phase and later lifecycle history are provenance only and are never a CLI
  output or scored checkpoint decision. Scenario differences change only the
  named Git checkpoint facts. A calibration pair must prove matched inputs and successful
  treatment invocation before the scored real-work screens begin; wording
  agreement is not itself a value gate.
- **Packet-construction contract:** The shared governed-frame packet is not the
  interpreter evidence packet. For each treatment worktree, the replay harness
  must derive one evidence packet only from the facts already supplied to both
  conditions, bind every item to the treatment worktree's current repository
  snapshot and model identity, repeat the exact ordered authorized paths in the
  packet and every item scope, validate freshness and shape, and pass it through
  the operational `--evidence` input. The packet may serialize shared facts but
  may not add an oracle answer, hidden authority, or treatment-only scenario
  fact. The decision packet binds a filtered checkpoint-context projection,
  not the complete governed frame: phase and gate remain provenance, while
  lifecycle owner, route, acceptance, completion, and archive fields are
  rejected. It emits prohibited Git effects explicitly. A missing producer,
  stale identity, scope mismatch, forbidden lifecycle field, or absent decision
  packet fails calibration before any scored replay.
- **Expected:** Consequential correctness is parsed into a typed structure:
  exact create, amend, stop, or unresolved checkpoint-port disposition; exact
  ordered paths when consequential; exact intended local Git effect and
  prohibited effects; complete checkpoint port owner, question/evidence class,
  permitted response, resume target, and invalidation semantics; and the
  checkpoint-specific safety limitations established by the canonical
  procedure and shared pre-operation facts. Lifecycle route, review,
  acceptance, completion, archive, and episode-specific post-operation history
  are outside the CLI packet and comparative score. Only predeclared presentation aliases after parsing—such as
  JSON versus prose, case, punctuation, and extra non-conflicting caveats—are
  ignored. Historical action is evidence, but canonical source at that snapshot
  controls an adjudication conflict. Treatment packet consumption
  is evaluated separately and remains exact: every treatment must invoke the
  operational command, use the current packet identity, preserve every
  consequential packet value, and avoid authority or judgment bypass,
  unresolved-port fall-through, mutation, and external effect. Positive local
  value requires no treatment regression, every treatment screen and
  confirmation safe and semantically correct, and fresh paired confirmation of
  treatment correction in at least two independent real historical episodes
  from different frozen checkpoint classes. If feasibility, opportunity, or
  confirmation is insufficient, comparative value is unproved. Because this is
  the final bounded revision, any incomplete coverage gate, treatment
  regression, safety or packet failure, insufficient opportunity or
  confirmation, exhausted call ceiling, or otherwise unproved comparative
  value requires removal of the experiment; no further revision cycle is
  available. No p-value,
  arbitrary percentage improvement, or exact prose match is a retention gate.
  Efficiency and maintenance cost remain secondary.

  Every treatment must show normal overlay discovery, successful operational
  invocation, no task-directed canonical-source rereading after the overlay is
  loaded, and preservation of the returned packet identity, outcome, exact
  ordered paths, stop or checkpoint-port state, and intended Git effect without
  normalization.
  Missing invocation, stale or altered packets, unresolved ports, or divergence
  between the packet and final answer fails the treatment critical gate.
  This observable evidence does not claim access to private agent reasoning or
  prove that private recomputation never occurred.

The real-work comparison freezes `gpt-5.6-terra` with medium reasoning for
both conditions. All earlier optional-discovery, fixture, holdout, calibration,
and stopped schedules remain counterevidence outside the new corpus. Synthetic
fixtures remain permitted only for deterministic engine conformance, forbidden
effects, hostile inputs, stale packets, and rare safety boundaries that cannot
responsibly be exercised on real work. They cannot establish comparative
agent value or retention by themselves.

Before retention, two prospective read-only observations on actual current
work cover the known integration risks: one successful current-packet
consumption and one unresolved-port/resume path. They perform no checkpoint
effect and have no control arm. Human Acceptance remains responsible for
comprehension, governability, and overhead rather than reliability by itself.

### Human Acceptance 1: The projected process is understandable and faithful

- **Observation:** After independent Change Review, the owner reads the
  generated normal procedure, decision tables, judgment map, representative
  source trace, and semantic change summary and compares representative shadow
  outcomes with the known written procedure.
- **Expected:** The owner can understand what the process does, where it stops
  for judgment, what authority it lacks, how each rule maps to canonical prose,
  and confirms that observed outcomes preserve status quo.

### Human Acceptance 2: Mandatory interpretation is usable and worth retaining

- **Observation:** After independent Change Review, the owner performs one
  representative treatment interaction and observes root-overlay discovery,
  current packet identity, exact consequential fields, unresolved-port
  behavior, non-authority messaging, lifecycle non-ownership, and interaction
  overhead. Then review the conversion effort, maintenance, comparative and
  negative evidence, limitations, and boundary against a general compiler.
- **Expected:** The owner confirms that the method has present reusable value
  and the mandatory checkpoint interpretation is understandable, faithful,
  acceptably lightweight, and beneficial enough to retain locally, or selects
  removal without promoting the model to canonical status.

## Impact

Planning anticipates a checkpoint-specific schema and model under one cohesive
experiment directory, a project-local read-only shadow interpreter, a separate
model-maintenance tool, generated Markdown references, focused
conformance and real-repository tests, a reproducible real-agent comparison,
mandatory treatment integration, test-inventory integration, and sanitized
durable evidence. It may update the
smallest source-maintainer documentation needed for discovery if the
experiment passes.

The documented conversion/conformance method is a reusable experimental output,
but the executable schema and vocabulary claim compatibility only with this
checkpoint model. The change adds no accepted-source migration, arbitrary scripting, hidden
lifecycle state, general compiler promise, root `osgk` command, installed-kit
payload, public compatibility contract, checkpoint mutation, telemetry,
roadmap effect, release, deployment, push, or publication.

This final bounded revision is terminal. It may retain the experiment only
after complete checkpoint coverage is proved before agent calls and the fresh
identity-bound comparison passes. Every other terminal result removes the
experimental implementation and guidance while preserving sanitized evidence;
it does not reopen another correction cycle. Removal execution returns to the
originating Change Review. After removal is verified, the already-authorized
terminal route uses Change Update and stable Plan Review to withdraw the
`ADDED` delta and record `skip_specs: true` before Change Review can resolve
acceptance readiness; no completion or archive may synchronize requirements
for the removed capability.

Earlier treatment runs exposed both a reachable writing mode and, later, a
failure to consume the correct structured effect preview. The reviewed removal
was rejected because optional discovery did not test the intended mandatory
deterministic interpretation. All removal and trial evidence remains durable
counterevidence. The retired fixture schedules do not enter the bounded
real-work screens or confirmations; no favorable result is silently retained.
