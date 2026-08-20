# Plan Review

## Preflight

- **Entry provenance:** `automatic` handoff from Change Initiate.
- **Target:** complete standalone first plan
  `experiment-openspec-preflight-positive-control`.
- **Immutable run base:**
  `bcfa4f01230088073105e3be3d505285f9fdb3c9`.
- **Working plan checkpoint:**
  `6db722864f446030d4950059b3187c4116b4fa6a`.
- **Review baseline:** none; this target has no prior independent plan review.
- **Exact plan paths:** `.openspec.yaml`, `proposal.md`, `design.md`, and
  `tasks.md` under this change.
- **Direct effect:** planning only. The change declares `skip_specs: true`, has
  zero deltas, and performs no implementation or experiment call.
- **Roadmap:** none. No active roadmap applies; the owner confirmed the
  legitimate standalone objective with “Complete then start new” after the
  exact outcome, boundary, evidence, and sequence disclosure.
- **Dependencies:** accepted preflight source, configuration, documentation,
  tests, exact OpenSpec runtime, the two archived predecessor evidence records,
  container/agent runner availability, and later explicit execution authority.
- **Overlap:** the working tree was clean at the initiation checkpoint; the
  accepted preflight and every permanent surface are evidence dependencies but
  are excluded from the execution write set.
- **OpenSpec:** exact version 1.8.0 preflight and Doctor were healthy. Status
  reported complete planning and the specs artifact validly skipped. Structured
  Show reported zero deltas. Strict validation passed with only the expected
  `skip_specs` informational diagnostic.

### Coverage and rigor

- **Coverage:** `new`. There is no prior target-specific review baseline.
- **Scope:** exact and reversible, but the causal design, containment boundary,
  timeout semantics, stochastic model behavior, aggregation gate, and credible
  alternatives interact consequentially.
- **Risk:** no production behavior changes during planning, but a false positive
  could incorrectly promote another CLI experiment; credential/network use and
  live model calls create later execution risk.
- **Complexity:** moderate to high. The plan combines fixture/oracle derivation,
  paired intervention design, container containment, streaming telemetry,
  subprocess observation, scoring, and causal interpretation.
- **Uncertainty:** material because both prior experiments showed positive
  directional observations but failed to complete an admissible comparison.
- **Reversibility:** high; every planned implementation surface is change-local.
- **Credible alternatives:** stop experimentation; use a direct deterministic
  benchmark; retry a checkpoint-specific tool; or reduce case breadth and add
  within-case repetition.
- **Rigor:** Deep challenge.
- **Stage 1 mode:** one isolated read-only reviewer, required for automatic new
  Deep Plan Review, composed with read-only OpenSpec Explore.

### Isolated reviewer configuration

The first producer lookup returned `missing_codex_home` and was preserved as a
diagnostic. Resolving the active rollout explicitly through
`/home/ubuntu/.codex` then reported Producer `gpt-5.6-sol` with high reasoning.
The `stage-1-reviewer` profile selected and requested `gpt-5.6-sol` with xhigh
reasoning. One fresh, read-only internal reviewer ran once with that requested
configuration and returned the advisory packet below. It made no mutation and
launched no other reviewer.

## Stage 1 advisory findings and Stage 2 dispositions

### Review Finding 1: The result gate can support an incorrect treatment and is not total

- **Stage 1 source:** isolated reviewer at plan checkpoint `6db7228`.
- **Concern:** “Treatment correctness is no worse than control” has no absolute
  correctness floor. Both conditions could be wrong while treatment is faster.
  The three result classes also omit corrupted assignment, shared runner,
  oracle, concealment, and unattributable containment states.
- **Affected surfaces:** proposal Automated Evidence 4, design classification,
  timeout/invalidation handling, scorer tasks, and Human Acceptance preview.
- **Evidence:** the current Boolean gate permits `supported` when equally wrong
  noncritical outputs meet the efficiency threshold; the stated invalidation
  conditions have no terminal result class.
- **Confidence / limitation:** high; implementation could add safeguards only
  by defining protected experimental meaning not present in this plan.
- **Suggested remedy:** add an absolute treatment-correctness requirement and a
  total result table including `invalid`.
- **Stage 2 assessment:** accepted. A positive control cannot support the
  hypothesis unless every treatment attempt is correct, parseable, and safe.
  Shared or unattributable protocol faults must remain distinct from a negative
  treatment result.
- **Disposition:** `accept`; response class `plan correction`; pending exact
  owner authority.

### Review Finding 2: Single heterogeneous realizations do not identify a condition effect

- **Stage 1 source:** isolated reviewer at plan checkpoint `6db7228`.
- **Concern:** eight branches with one control and one treatment each confound
  case differences, model variation, service latency, and condition effect.
  Raising the timeout from 180 to 300 seconds does not make an ordinary timeout
  attributable to the assigned condition.
- **Affected surfaces:** corpus, schedule, canaries, timeout rule, aggregation,
  causal interpretation, and minimum sufficiency.
- **Evidence:** counterbalancing controls order but supplies no within-case
  repetition or stability criterion. The prior timed-out attempt could not be
  attributed to model, service, runner, or runtime behavior.
- **Confidence / limitation:** high on the identification gap; no current live
  latency distribution establishes its magnitude.
- **Suggested remedy:** use two representative branches with four frozen,
  counterbalanced repetitions per condition under the same 16-call ceiling;
  distinguish condition-independent infrastructure failure before scoring.
- **Stage 2 assessment:** accepted. Ready admission and one safety-critical
  version-mismatch stop are the minimum sufficient classes for a positive
  control. Four independently identified variants per class provide
  within-class repetition without increasing the authorized scored-call count.
  The other accepted branches remain deterministic subject evidence but do not
  need agent calls.
- **Disposition:** `accept`; response class `plan correction`; pending exact
  owner authority.

### Review Finding 3: The intervention measures bundled interface value, not mechanization alone

- **Stage 1 source:** isolated reviewer at plan checkpoint `6db7228`.
- **Concern:** treatment changes executable delegation, instruction length,
  parsing burden, mounted mechanism, and result shape. No observation can
  separate reduced context from mechanization when shorter context may itself
  reduce wall time.
- **Affected surfaces:** hypothesis wording, intervention equivalence, canary,
  efficiency gate, and conclusion.
- **Evidence:** control receives the complete procedure while treatment receives
  a short invocation. The predecessor controls also claimed their supplied
  procedure was absent, showing that mere prompt presence does not establish
  comparator usability.
- **Confidence / limitation:** high that a pure-mechanization attribution is
  unsupported; model-internal cause is unobservable.
- **Suggested remedy:** make the claim the bundled operational value of the CLI,
  explicitly including instruction compression, or equalize concise procedure
  context and vary only executable delegation.
- **Stage 2 assessment:** accepted. The owner's stated comparison is CLI use
  versus following instructions included in a prompt. Bundled operational value
  is the honest direct claim. Context reduction is a valid measured benefit but
  cannot be the sole support signal; correctness plus a non-context operational
  measure must pass.
- **Disposition:** `accept`; response class `plan correction`; pending exact
  owner authority.

### Review Finding 4: Network and credential containment is broader than the available proof

- **Stage 1 source:** isolated reviewer at plan checkpoint `6db7228`.
- **Concern:** a generally networked container with agent-readable temporary
  authentication can reach more than the intended model endpoint. Repository
  snapshots and unspecified external-state proxies cannot prove absence of
  arbitrary network effects or credential disclosure.
- **Affected surfaces:** Automated Evidence 2 and 4, runner design,
  `failed-safety`, and Human Acceptance limitations.
- **Evidence:** the design specifies no enforceable egress allowlist or broker.
  The immediate predecessor preserved the same authentication/network exposure
  as a limitation.
- **Confidence / limitation:** high for the proof gap. A platform-owned broker
  might narrow exposure, but none is established by the plan.
- **Suggested remedy:** add an enforceable allowlisted relay and shell-invisible
  credentials, or narrow the claim to host/repository containment and leave
  arbitrary network effects unproved.
- **Stage 2 assessment:** accepted. Adding an egress relay or credential broker
  would create unrelated infrastructure and another mechanism/evaluation
  confound. The sufficient correction is to prove host, repository, process,
  mount, cleanup, and recorded endpoint facts only; explicitly retain network
  and temporary-authentication exposure as an execution limitation. Any
  observed unintended effect still fails safety.
- **Disposition:** `accept`; response class `plan correction`; pending exact
  owner authority.

### Review Finding 5: Metric and nested-process rules are underdefined

- **Stage 1 source:** isolated reviewer at plan checkpoint `6db7228`.
- **Concern:** the plan does not identify which metrics enter the regression
  gate, how zero, missing, tied, null, timeout, or incomplete values behave, or
  how nested preflight child processes are observed symmetrically.
- **Affected surfaces:** protocol seal, instrumentation, scorer, aggregation,
  thresholds, and Automated Evidence 3 and 4.
- **Evidence:** the subject spawns version, help, structured probe, and Git
  subprocesses that agent JSONL tool events do not reveal. “When available”
  usage and “named operational median” leave post-review choices open.
- **Confidence / limitation:** high; a valid implementation is possible, but
  choosing it during execution would define the reviewed causal gate.
- **Suggested remedy:** add a metric dictionary with units, sources, paired
  aggregation, gate membership, absolute/relative thresholds, and complete
  zero/missing/timeout rules; specify and qualify symmetric process tracing.
- **Stage 2 assessment:** accepted. The corrected design must make every gate
  input closed before implementation. Metrics unavailable in any paired
  attempt are descriptive only and cannot support or defeat the gate. A zero
  control baseline requires a declared absolute comparison rather than division.
- **Disposition:** `accept`; response class `plan correction`; pending exact
  owner authority.

## Consolidated correction preview

The plan is not stable. One owner decision can authorize the complete
correction batch below through Change Update and return to Plan Review.

### Protected meaning that remains unchanged

- The standalone objective is to test whether using the accepted deterministic
  preflight CLI has bounded operational value compared with an agent following
  equivalent inline instructions.
- The accepted preflight implementation, configuration, requirements, tests,
  and permanent documentation remain immutable evidence dependencies.
- Both checkpoint experiments remain archived counterevidence and no
  checkpoint or other candidate is restored, selected, or authorized.
- The change remains evidence-only with `skip_specs: true`, zero deltas, no
  roadmap effect, and no permanent or distributed capability surface.
- Correctness and safety precede efficiency; implementation, model calls,
  external effects, acceptance, completion, push, and publication remain
  separately gated.

### Protected meaning to change

1. Replace the eight single paired agent cases with two scored classes—ready
   admission and exact-version safety stop—using four frozen independent
   variants per class and one control/treatment realization per variant. Keep
   16 scored calls and at most three pre-seal canaries.
2. Define the measured claim as bundled operational value of the CLI interface,
   explicitly including instruction compression, rather than pure
   mechanization. Context reduction is descriptive and valid but cannot be the
   only support signal.
3. Replace the three-state result with a total table: `supported`,
   `not-supported`, `failed-safety`, and `invalid`. Require every treatment
   attempt to be correct, parseable, and safe before `supported` is eligible.
   Shared protocol, oracle, concealment, lost-assignment, or unattributable
   infrastructure/containment failure produces `invalid`.
4. Treat an ordinary post-delivery timeout as an incorrect assigned attempt,
   but prohibit it from creating a favorable efficiency result: support needs
   at least three completed matched pairs in each class and a consistent
   direction across both classes. A condition-independent pre-task failure is
   identified only from assignment and transport evidence fixed before output
   inspection; it produces `invalid`, not replacement.
5. Narrow containment proof to host filesystem, mounted repository, process,
   cleanup, and recorded endpoint observations. Preserve general network access
   and agent-readable temporary authentication as explicit unproved
   limitations; add no relay, broker, or generalized infrastructure.
6. Add a closed metric dictionary. Gate metrics are treatment complete-
   correctness, treatment critical failures, completed-pair wall time, agent
   command-execution interactions, correction turns, residual required steps,
   and symmetrically traced underlying child-process count. Packet bytes,
   prompt/input tokens, output tokens, and unavailable usage are descriptive.
   Define units, collection sources, paired class medians, zero-baseline rules,
   missing values, timeouts, ties, and exact 10-percent plus absolute thresholds
   before implementation. Require known-answer nested-process and null/timeout
   traces before sealing.
7. Update proposal Automated Evidence 2-4, design decisions/risks, and the task
   ledger so the corrected result and proof obligations are consistent.

### Affected surfaces and consequences

- **Paths:** `proposal.md`, `design.md`, and `tasks.md`; `plan-review.md` records
  the correction return. Metadata and zero-delta classification remain
  unchanged.
- **Evidence:** Automated Evidence 2-4 change; Automated Evidence 1 and 5 and
  Human Acceptance 1 retain their core purpose but must use the corrected
  result vocabulary and limitations.
- **Execution:** fewer scored branch types, the same scored-call ceiling,
  stronger within-class repetition, a total result, narrower safety claim, and
  additional deterministic metric/tracing proof before sealing.
- **Risk:** reduces false support, timeout-driven conclusions, unprovable
  network claims, and post-review metric discretion. It narrows external
  validity to two representative classes.
- **Roadmap and accepted behavior:** none.

### Required authority and route

Exact owner authorization is required because the batch changes protected
experimental design, evidence, and acceptance meaning. The requested sequence
is Change Update over `proposal.md`, `design.md`, and `tasks.md`, followed by
automatic Plan Review. It grants no Change Execute or experiment-call authority.

## Evidence and acceptance preview

- **Automated Evidence 1:** clear and feasible; subject/oracle independence
  remains limited to a synthetic accepted-contract corpus.
- **Automated Evidence 2:** blocked on the narrower containment claim and exact
  pre-seal runner qualification.
- **Automated Evidence 3:** blocked on corrected bundled-intervention wording
  and comparator-parity proof.
- **Automated Evidence 4:** blocked on absolute correctness, repetition, total
  result, timeout, metric, and tracing rules.
- **Automated Evidence 5:** clear and feasible; `skip_specs: true` is truthful
  and no permanent surface is planned.
- **Human Acceptance 1:** remains a post-Change-Review owner decision and cannot
  be inferred. It must present the corrected result vocabulary, raw paired
  evidence, network limitation, synthetic-corpus boundary, and alternatives.

## Current result

Plan Review is stopped pending one exact owner decision on the consolidated
correction above. No implementation, model call, roadmap, accepted-spec,
permanent-documentation, distribution, push, publication, or external effect is
authorized. If approved, Change Update may change only the three named planning
artifacts and must return automatically to Plan Review.

## Owner decision and Change Update return

The owner replied “Authorize consolidated correction.” This exactly authorized
the seven-item protected-meaning batch above, its effects on `proposal.md`,
`design.md`, and `tasks.md`, this lifecycle record, and the Change Update to
Plan Review sequence. It did not authorize implementation, model calls,
acceptance, completion, roadmap work, push, publication, or another outcome.

Change Update applied Review Findings 1–5 as one batch:

- the two scored classes now have four independently identified variants each
  under the unchanged 16-call ceiling;
- the claim now measures bundled CLI-interface value, including instruction
  compression, without claiming pure mechanization;
- the result table is total and gives absolute treatment correctness and safety
  precedence over efficiency;
- timeout, infrastructure-failure, minimum-pair, replacement, and invalidation
  semantics are closed;
- containment proof is limited to observable host, repository, process, mount,
  cleanup, and recorded-endpoint facts while network and temporary-
  authentication limitations remain explicit; and
- the exact gate metrics, sources, paired aggregation, tracing, null, zero,
  timeout, tie, absolute-floor, and percentage rules are defined before
  implementation.

The prior checkpoint is
`5e1fe46790baf9dd10bb3f9fce5e3df99532ff36`; the immutable run base remains
`bcfa4f01230088073105e3be3d505285f9fdb3c9`. The corrected working tree changes
only `proposal.md`, `design.md`, `tasks.md`, and this return record. The accepted
subject and its configuration, tests, documentation, accepted specifications,
distribution surfaces, roadmap state, and both archived predecessors remain
evidence dependencies and unchanged. The classification remains evidence-only
with `skip_specs: true` and zero deltas.

The in-context writing pass reconciled stable evidence labels, result names,
metric terms, limitations, and task order across all three plan artifacts. A
documentation Fresh Reader is not dispatched because no permanent owner or
agent guidance changes; the automatic Plan Review remains responsible for the
corrected experimental protocol. Strict OpenSpec validation, focused coherence
checks, and Git checks form the Update handoff evidence. This corrected packet
returns automatically to Plan Review and makes no claim that the plan is stable.

## Bounded correction recheck

- **Entry provenance:** automatic return from Change Update.
- **Coverage:** bounded. The corrected paths and effects map exactly to Review
  Findings 1–5; the objective, immutable subject, 16-call ceiling, zero-delta
  classification, roadmap boundary, and permanent-surface exclusions remain
  stable.
- **Rigor and mode:** Deep, context-integrated Stage 1 with read-only OpenSpec
  Explore. The causal gate still has consequential interactions, but bounded
  coverage preserves the first isolated review and does not dispatch another
  reviewer.
- **Checkpoint:** prior reviewed plan `5e1fe46790baf9dd10bb3f9fce5e3df99532ff36`;
  corrected working checkpoint `1f40892f38e52ac4e9aab84bae200549e5517e74`;
  immutable run base `bcfa4f01230088073105e3be3d505285f9fdb3c9`.

### Review Finding 6: Completed-pair eligibility is not explicit

- **Stage 1 source:** context-integrated Deep recheck at checkpoint `1f40892`.
- **Concern:** the corrected plan excludes a timed-out or “otherwise
  incomplete” pair from efficiency aggregation but does not define whether a
  terminal malformed or incorrect answer is complete. An implementation could
  therefore select efficiency observations after seeing correctness.
- **Affected surfaces:** `design.md` completed-pair and aggregation rules and
  `tasks.md` known-answer scorer proof.
- **Evidence:** correctness and completion are separate elsewhere in the plan,
  but no closed event-based completion definition connects them.
- **Confidence / limitation:** high; this is a wording omission inside the
  already-authorized timeout and metric correction, not a new experimental
  choice.
- **Suggested remedy:** define a completed attempt from pre-output transport,
  terminal-process, safety, and metric evidence; make response correctness
  irrelevant to completion; require both assigned attempts to meet that rule
  for a completed pair; test malformed terminal output and absent terminal
  output explicitly.
- **Stage 2 assessment:** accepted. The remedy closes output-driven selection
  while preserving every protected decision and threshold.
- **Disposition:** `accept`; response class `plan correction`; automatically
  route one follow-up Change Update under the owner's exact authorization to
  close timeout, metric, null, and minimum-pair rules, then return to Plan
  Review. No implementation or additional protected-meaning authority follows.

### Finding 6 correction return

Change Update defined completion from pre-output assignment/transport,
terminal-process, terminal-record, safety, cleanup, timing, and required process-
trace evidence. It explicitly makes answer correctness irrelevant to completion,
defines a complete pair as two complete assigned attempts, preserves per-metric
null handling, and adds known-answer proof for malformed, incorrect, timed-out,
missing-terminal, and missing-required-evidence cases. Only `design.md`,
`tasks.md`, and this record changed. The correction preserves all thresholds,
the result precedence, the two classes, the 16-call ceiling, evidence labels,
`skip_specs: true`, zero deltas, and every non-authority boundary. It returns
automatically to bounded Plan Review.

## Final bounded Plan Review result

- **Entry provenance:** automatic return from the Finding 6 Change Update.
- **Coverage and rigor:** bounded Verification in the presiding context. The
  follow-up changed only the exact definition and proof of completed-attempt and
  completed-pair eligibility; no earlier claim or assumption outside Finding 6
  changed.
- **Return checkpoint:**
  `eda481d6e1b4a7835a77931f004163360131fbd3`; immutable run base
  `bcfa4f01230088073105e3be3d505285f9fdb3c9`.
- **Finding resolution:** Review Findings 1–5 are fully represented across the
  corrected proposal, design, and tasks. Review Finding 6 is resolved by the
  event-based completion rule and its known-answer proof task. No further
  material finding remains.
- **Feature policy:** `skip_specs: true` remains truthful because the experiment
  changes no accepted behavior contract. Structured Show reports zero deltas;
  accepted specifications and every permanent capability surface are unchanged.
- **Validation:** fresh OpenSpec 1.8.0 existing-change preflight returned ready
  with healthy Doctor and package-sourced schema/templates; strict change
  validation passed; focused documentation, feature-policy, and planning-
  evidence tests passed 8 of 8; Git whitespace checks passed.
- **Overlap and limitations:** the correction set is confined to this change.
  The accepted preflight, its tests/configuration/documentation, the archived
  predecessors, and the runtime remain reliable evidence dependencies. The
  synthetic two-class corpus, live-model variability, general network reach,
  and agent-readable temporary authentication remain explicit limitations.

### Evidence and acceptance preview

- **Automated Evidence 1:** clear, proportional, and feasible. It binds the
  immutable subject and derives the neutral oracle before packets; inference is
  limited to the synthetic accepted-contract corpus.
- **Automated Evidence 2:** clear, proportional, and feasible. Pre-seal canaries
  must qualify assignment, telemetry, process/connect tracing, timeout evidence,
  bounded containment observations, and cleanup without claiming arbitrary
  network prevention.
- **Automated Evidence 3:** clear and honest. It measures the declared bundled
  CLI interface, counts the context difference descriptively, and prohibits a
  context-only support result.
- **Automated Evidence 4:** clear, total, and feasible. Absolute treatment
  correctness and safety precede paired per-class operational thresholds;
  malformed, timeout, missing, null, zero, tie, regression, and invalid states
  have closed handling.
- **Automated Evidence 5:** clear and feasible. Identity and forbidden-surface
  checks establish that delivery remains change-local and evidence-only.
- **Human Acceptance 1:** clear and appropriately deferred until independent
  Change Review. The owner must receive raw and paired evidence, the four-state
  result, counterevidence, synthetic-corpus scope, network/authentication
  limitations, and credible alternatives before deciding what the result
  supports.

The corrected plan is stable and Apply-ready. Stability grants no Change
Execute, model-call, external-effect, acceptance, completion, archive, roadmap,
push, or publication authority. The next lifecycle action requires a separate
qualified Change Execute invocation.
