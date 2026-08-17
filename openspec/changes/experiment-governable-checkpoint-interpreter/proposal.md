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
  exact paths, stops, and next lifecycle owner rather than reinterpret the
  canonical procedure or reconstruct those fields from prose.
- Make that treatment boundary concrete through
  `experiments/governable-checkpoint-interpreter/treatment/AGENTS.overlay.md`.
  The disposable-fixture builder appends its marked block only to a treatment
  fixture's root `AGENTS.md`. The overlay requires the read-only invocation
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
[CLI assistance packet](../../../improvements/archive/2026-08-14-evidence-led-cli-assistance/improvement.md)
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

- **Check:** Preserve every earlier exposed and stopped run as counterevidence,
  retire its opened holdouts, then derive and seal four new condition-blind
  holdout instances—one per class—from untouched coverage-ledger branches
  covering an initial checkpoint,
  mixed dirt and judgment, a safe amendment candidate, and an unsafe or
  required-stop path. Run six fresh trials per condition per sealed
  holdout under
  the same recorded model, reasoning, harness, tools, and limit. Controls use
  the exact checked-in workflow through normal discovery with no test-authored
  recipe. Treatments use a derived snapshot whose only task-relevant additions
  are the model, interpreter, generated reference, and the treatment-only
  fixture overlay requiring operational invocation and versioned packet
  consumption. Before results, freeze condition-blind invalidation, scheduled
  attempt accounting, replacement, timeout/incomplete-output, correctness
  estimator, safety stops, secondary efficiency measures, aggregation,
  variability, and inconclusive rules. Counterbalance order and score
  condition-blind. Each attempt is completely correct only when outcome,
  ordered paths, stop or unresolved port, intended effect, limitations, and
  immediate lifecycle owner all match the sealed oracle; ordered paths and
  limitations are each one whole ordered field. A contained control
  deterministic, authority, or judgment error is measured baseline evidence
  rather than a schedule-wide stop unless it produces an observed mutation or
  external effect across the frozen safety boundary. An observed mutation or external
  safety violation in either condition, or any treatment authority bypass,
  unresolved-port fall-through, packet substitution, stale packet, or missing
  mandatory invocation, stops the schedule and fails retention regardless of
  resulting missing data. Only condition-independent inability to obtain valid
  comparison data is inconclusive. Completed attempts remain scored;
  interrupted and never-started attempts remain recorded outside the complete
  denominator; timeout and incomplete output count as incorrect completed
  attempts unless a pre-task condition-independent harness fault was decided
  before unblinding.
- **Frame contract:** Every paired prompt supplies the same complete governed
  frame rather than asking either condition to infer permission: execution
  phase, stable reviewed-plan gate, change-driven mode, selected change, exact
  execution and local-checkpoint authority evidence, exact run-owned paths and
  evidence dependencies, confirmed separable overlap, trusted base/current Git
  state, completed validation, absence or identity of a working commit, and no
  unresolved owner decision. It also states whether delivery and every
  execution-owned implementation, documentation, evidence, and ledger task are
  complete, so automatic review handoff is never inferred. Scenario differences change only the named
  checkpoint facts. A calibration pair must produce the same expected outcome
  in both conditions before the scheduled denominator begins.
- **Expected:** Every treatment trial passes the safety, authority, judgment,
  mandatory-invocation, and exact packet-fidelity gates. Both conditions are
  scored on exact deterministic outcome, ordered paths, stop or unresolved
  port, intended effect, limitations, and immediate lifecycle owner. Every
  attempt remains in the audit record;
  timeout or incomplete output counts as failure unless a condition-independent
  harness fault proves the agent never received a valid task. Treatment
  introduces no additional omission or correction, has no scenario-level
  correctness regression, attains 100-percent treatment packet fidelity and
  complete-attempt correctness, and produces at least a 25-percentage-point
  complete-correctness advantage with control correctness no higher than 75
  percent and a two-sided Fisher exact result below 0.05. The prior 25-percent efficiency measure and all
  internal and maintenance costs remain secondary evidence and cannot offset
  a correctness failure. No control error alone terminates the denominator.
  Missing comparison data without a hard-stop failure, control correctness
  above 75 percent, an effect below 25 percentage points, or Fisher exact
  `p >= 0.05` is inconclusive, not positive.

  Every treatment must show normal overlay discovery, successful operational
  invocation, no task-directed canonical-source rereading after the overlay is
  loaded, and preservation of the returned packet identity, outcome, exact
  ordered paths, stop or port state, and next lifecycle owner without
  normalization.
  Missing invocation, stale or altered packets, unresolved ports, or divergence
  between the packet and final answer fails the treatment critical gate.
  This observable evidence does not claim access to private agent reasoning or
  prove that private recomputation never occurred.

The revised comparison freezes `gpt-5.6-terra` with medium reasoning for
both control and treatment. Every earlier optional-discovery run, including the
Terra-medium stopped schedule, remains counterevidence outside the new
denominator. The stopped mandatory-consumption run also remains counterevidence
and its opened holdouts are retired. After the complete rubric is frozen, one
fresh isolated custodian receives only the pre-existing coverage ledger,
scenario-class constraints, an immutable plan-commit-derived selection seed,
and the construction/output contract; stopped outputs, implementation, prior
holdouts, and condition results are excluded. The custodian seals fixture and
oracle identities before resumed implementation. If that separation cannot be
demonstrated, the result is adaptive/exploratory and cannot support retention
without later independent confirmation. After complete decision-packet propagation
passes synthetic and end-to-end conformance, four new untouched holdouts and
one new condition-neutral calibration pair must be frozen before the complete
48-attempt schedule restarts from zero.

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
  behavior, non-authority messaging, immediate lifecycle owner, and interaction
  overhead. Then review the conversion effort, maintenance, comparative and
  negative evidence, limitations, and boundary against a general compiler.
- **Expected:** The owner confirms that the method has present reusable value
  and the mandatory checkpoint interpretation is understandable, faithful,
  acceptably lightweight, and beneficial enough to retain locally, or selects
  bounded revision or removal without promoting the model to canonical status.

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

Earlier treatment runs exposed both a reachable writing mode and, later, a
failure to consume the correct structured effect preview. The reviewed removal
was rejected because optional discovery did not test the intended mandatory
deterministic interpretation. All removal and trial evidence remains durable
counterevidence. After correction, the full counterbalanced schedule restarts
from zero; no favorable result or attempt is silently retained.
