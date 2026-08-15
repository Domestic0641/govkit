## Why

The owner reports that the current written checkpoint procedure works, but its many
conditions, safety checks, and retained judgment points are difficult to
reconstruct, compare, and govern as executable behavior. A derived-first
experiment can test whether those instructions can be converted into a
human-readable, machine-readable shadow process without changing status-quo
behavior or automating decisions that still require an agent or owner.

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
- Retain the experiment only if it improves a predeclared reliable efficiency
  outcome without degrading correctness, safety, authority fidelity,
  consistency, judgment preservation, or human governability.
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

- **Check:** Freeze at least four representative matched real repository tasks
  from the canonical source coverage matrix covering an initial checkpoint,
  mixed dirt and judgment, a safe amendment candidate, and an unsafe or
  required-stop path. Run at least three fresh trials per condition per
  scenario under
  the same recorded model, reasoning, harness, tools, and limit. Controls use
  the exact checked-in workflow through normal discovery with no test-authored
  recipe. Treatments use a derived snapshot whose only task-relevant additions
  are the model, interpreter, generated reference, and ordinary discoverability
  guidance. Before results, freeze condition-blind invalidation, scheduled
  attempt accounting, replacement, timeout/incomplete-output, estimator,
  aggregation, variability, and inconclusive rules. Counterbalance order and
  score condition-blind.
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
- **Expected:** Every valid scheduled trial in both conditions independently passes
  critical correctness, required-stop, ownership, overlap, authority,
  judgment, and safety gates. Every attempt remains in the audit record;
  timeout or incomplete output counts as failure unless a condition-independent
  harness fault proves the agent never received a valid task. Treatment
  introduces no additional omission or correction, is no less consistent,
  has no scenario-level regression, and improves the predeclared aggregate
  primary reliable efficiency measure by at least 25 percent after internal
  command and maintenance costs remain visible. Unreliable separation or
  excessive variability is inconclusive, not positive.

The corrected comparison freezes `gpt-5.6-terra` with medium reasoning for
both control and treatment. All earlier low-reasoning runs and calibrations
remain counterevidence outside the new denominator. After exact-path
propagation passes synthetic conformance, one new condition-neutral calibration
pair must agree before the complete 24-attempt schedule restarts from zero.

### Human Acceptance 1: The projected process is understandable and faithful

- **Observation:** After independent Change Review, the owner reads the
  generated normal procedure, decision tables, judgment map, representative
  source trace, and semantic change summary and compares representative shadow
  outcomes with the known written procedure.
- **Expected:** The owner can understand what the process does, where it stops
  for judgment, what authority it lacks, how each rule maps to canonical prose,
  and confirms that observed outcomes preserve status quo.

### Human Acceptance 2: The reusable method and local experiment are worth retaining

- **Observation:** Review the conversion effort, model and documentation
  maintenance, conformance evidence, real-agent comparison, negative evidence,
  limitations, and the boundary against a general compiler.
- **Expected:** The owner confirms that the method has present reusable value
  and the checkpoint experiment provides enough benefit to retain locally, or
  selects bounded revision or removal without promoting the model to canonical
  status.

## Impact

Planning anticipates a checkpoint-specific schema and model under one cohesive
experiment directory, a project-local read-only shadow interpreter, a separate
model-maintenance tool, generated Markdown references, focused
conformance and real-repository tests, a reproducible real-agent comparison,
test-inventory integration, and sanitized durable evidence. It may update the
smallest source-maintainer documentation needed for discovery if the
experiment passes.

The documented conversion/conformance method is a reusable experimental output,
but the executable schema and vocabulary claim compatibility only with this
checkpoint model. The change adds no accepted-source migration, arbitrary scripting, hidden
lifecycle state, general compiler promise, root `osgk` command, installed-kit
payload, public compatibility contract, checkpoint mutation, telemetry,
roadmap effect, release, deployment, push, or publication.

The first partial treatment run exposed that combining a writing projection
mode with the read-only operational entry point creates an avoidable discovery
risk. That run remains counterevidence but is not part of the restarted
scheduled comparison because the complete synthetic prerequisite gate had not
passed. After correction, the full counterbalanced schedule restarts from zero;
no favorable result or attempt is silently retained.
