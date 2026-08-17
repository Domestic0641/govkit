# Plan Review: experiment-governable-checkpoint-interpreter

## Preflight

- **Entry provenance:** Automatic handoff from Change Initiate.
- **Target:** Complete standalone plan at initiation working checkpoint
  `9030810315d95c29af273b74668c2c5300319879`.
- **Immutable run base:**
  `5b320a5f972136c317208db4417cc0d9f2b2a61c`, which preserves the complete
  superseded narrow inspection plan.
- **Review baseline:** None. This replacement has a new capability, outcome,
  requirements, design, and task set.
- **Coverage:** `new`.
- **Rigor:** Adversarial premise review. The plan proposes an executable
  representation of consequential governance instructions, a new model and
  projection boundary, evidence-derived parity claims, and retained agent and
  owner judgment.
- **Stage 1 mode:** One isolated read-only reviewer under the OpenSpec Explore
  stance, as required for automatic new Adversarial Plan Review.
- **Profile:** `stage-1-reviewer`; Producer `gpt-5.6-sol` medium recovered from
  the current Codex rollout; selected and requested reviewer `gpt-5.6-sol`
  high. The host did not expose the reviewer's actual configuration, so it is
  recorded as unknown.
- **Packet:** Current proposal, delta, design, tasks, adopted CLI packet and
  disposition, canonical checkpoint procedure, change-boundary,
  architecture, testing, documentation, research, and review standards,
  distribution boundary, existing script/test architecture, and checkpoint
  diff. Authoring conversation, private reasoning, unrelated deltas, full
  history, and the superseded plan were excluded except for its immutable
  recovery fact.
- **Roadmap:** No active roadmap applies. The owner approved the informed
  standalone replacement route.
- **OpenSpec:** Version 1.8.0; Status reports planning complete and all 41
  implementation tasks pending; strict validation passes.
- **Overlap:** `9030810` is clean `HEAD`. Review depends on the frozen plan,
  accepted checkpoint requirements, adopted packet, named standards, current
  repository architecture, and structured OpenSpec output.
- **Replacement effect:** The unimplemented
  `experiment-checkpoint-operational-inspection` active tree was removed and
  the adopted packet's disposition now points to this replacement. Its plan
  remains recoverable at the immutable run base; no accepted spec,
  implementation, or external state was removed.

## Review Finding 1: Historical no-helper wording needs applicability clarification

- **Stage 1 concern:** The plan adds a checkpoint shadow interpreter solely as
  a new capability, while the accepted `governed-review` requirement for one
  governed workflow run says the release shall not add a checkpoint helper or
  Git wrapper. The plan neither includes that accepted requirement in its
  source/applicability set nor decides whether the interpreter conflicts with
  it.
- **Stage 2 assessment:** The initial assessment accepted this concern, but
  direct Update admission exposed a consequential distinction. The accepted
  sentence is expressly scoped to “This release”: it preserves what the
  earlier `prevent-published-checkpoint-amendment` release did not add. It does
  not say that no separately approved future capability may ever test a
  helper. The current Operations statement likewise says that *those
  instructions* add no helper or executable enforcement; this experiment does
  not change that source. The proposed capability is separately approved,
  project-local, non-distributed, read-only, and unable to perform checkpoint
  effects. It therefore leaves both accepted facts true. Strict validation
  cannot make this judgment, so the plan must record and test the distinction.
- **Disposition:** `no change` to accepted `governed-review`; clarification in
  the current plan.
- **Governing response:** Keep Modified Capabilities empty. Include the
  historical accepted requirement and current Operations statement in the
  applicability ledger, record why their subjects and effects remain
  unchanged, and fail review if implementation changes the canonical
  procedure or adds checkpoint mutation, distributed helper behavior, or
  executable enforcement to those instructions.
- **Affected surfaces:** Proposal evidence basis and exclusions, source and
  applicability ledger, design compatibility explanation, tasks, archive
  applicability, and distribution/no-mutation evidence.

## Review Finding 2: Highest-consequence elements lack the complete source-anchor obligation

- **Stage 1 concern:** The source-derivation requirement lists instructions,
  inputs, observations, rules, transitions, judgment ports, stops, failures,
  and terminals but omits authority ports, effect previews, and allowed or
  prohibited effects.
- **Stage 2 assessment:** Accepted. Other requirements and design text include
  those elements, but the controlling source-and-conformance obligation does
  not. That omission weakens the exact behavior the user asked to preserve.
- **Disposition:** `plan correction`, owner confirmed; corrected by Change Update.
- **Governing response:** Add authority ports, effect previews,
  allowed/prohibited effects, and safe return/recovery behavior to the sourced
  stable-ID, direct-case, conformance, semantic-diff, and coverage obligations.
- **Affected surfaces:** New capability requirements, proposal Automated
  Evidence 1-3, design model inventory, coverage ledger, and tasks 1-3 and 5.

## Review Finding 3: Human adjudication could silently become a second normative source

- **Stage 1 concern:** The plan keeps prose canonical but allows ambiguous or
  silent source behavior to become executable after governed human
  adjudication without requiring the canonical source itself to be corrected.
- **Stage 2 assessment:** Accepted. A provenance-bearing human assertion may
  resolve one invocation, but it cannot make ambiguous canonical instructions
  unambiguous for future model execution. Encoding it would make the model
  partly normative; refusing to encode it could leave the promised complete
  model undeliverable.
- **Disposition:** `plan correction`, owner confirmed; corrected by Change Update.
- **Governing response:** Require consequential ambiguity to remain a blocking
  unresolved port and follow the negative/revision route unless a separately
  reviewed plan correction first updates the canonical prose or accepted
  specification. After that correction, re-freeze source identities, rebuild
  the affected oracle and ledger entries, and repeat affected conformance
  evidence. An assertion alone never becomes executable policy.
- **Affected surfaces:** Source-of-truth requirement, ambiguity scenario,
  proposal evidence method, design oracle and migration rules, tasks 1.4-1.5,
  failure route, and implementation sequencing.

## Review Finding 4: The executable abstraction exceeds evidence from one consumer

- **Stage 1 concern:** The plan mandates a reusable process schema, generic
  node vocabulary, validator, several projections, semantic-diff machinery,
  and multiple command surfaces after one consumer, despite the adopted
  packet's two-or-three-implementation generalization threshold.
- **Stage 2 assessment:** Accepted in part. Full SCXML, DMN, BPMN, and existing
  engines remain more complex and do not supply project-specific provenance,
  authority, no-mutation, and traceability controls. A ledger-only result is
  too small to test the owner-approved executable-shadow hypothesis. A
  checkpoint-specific decision model and pure shadow evaluator are the
  credible simpler complete alternative. The owner separately requires the
  conversion method to be a reusable output, so the method remains documented
  and usable as experimental guidance, but this change must not accept or
  imply a general executable schema or cross-process compatibility.
- **Disposition:** `plan correction`, owner confirmed; corrected by Change Update.
- **Governing response:** Make the executable schema, vocabulary, validator,
  model, trace, and generated reference explicitly checkpoint-specific under
  one cohesive experiment directory. Produce one generated human reference
  containing the ordered procedure, necessary decision tables, flow,
  judgment/authority map, source trace, and coverage sections. Keep semantic
  change reporting only for consequential checkpoint model review. Preserve a
  reusable human-governed conversion/conformance method as experimental
  guidance and evidence, not a proved general compiler, stable rule interface,
  accepted compatibility promise, registry, plugin system, or extension API.
- **Affected surfaces:** Capability wording, schema and method requirements,
  proposal impact, design paths and command surface, tasks 2-4, documentation,
  maintenance evidence, Human Acceptance 2, and generalization trigger.

## Review Finding 5: Central safety and supplied-evidence contracts are deferred

- **Stage 1 concern:** The plan promises allowlisted non-mutating Git behavior
  but leaves observation classes, containment, temporal snapshot rules,
  resource limits, provenance binding, invalidation, redaction, and the effect
  of unverifiable supplied assertions to implementation.
- **Stage 2 assessment:** Accepted. The design names useful controls and
  acknowledges that provenance proves form rather than truth, but these facts
  determine whether an effect preview can be interpreted safely. They are
  protected design meaning, not routine adapter choice.
- **Disposition:** `plan correction`, owner confirmed; corrected by Change Update.
- **Governing response:** Freeze before interpreter composition:
  - exact read-only command classes for Git version, canonical root/bare
    status, branch/HEAD/status snapshots, staged/unstaged names and diff-check
    results, identity availability without values, branch/remote configuration,
    mapped ref inventory, dependency/containment checks, and no other classes;
  - fixed argv and environment controls disabling prompts, paging, optional
    locks, hooks, external diff/helper execution, lazy retrieval, replacement
    objects, file-system monitoring, and network operations;
  - supported Git version and parser behavior, byte/output/time limits,
    subprocess interception, sensitive-field redaction, and before/after state
    identities;
  - repeated relevant observations and final source/model/root/HEAD/status/
    configuration revalidation before an effect preview, returning conflict on
    mismatch while documenting ABA and post-return limits; and
  - one evidence-packet contract binding kind, issuer role, exact target and
    scope, observation or decision time, source locator or command class,
    repository/model snapshot, invalidation condition, redaction, and response.
    Shape validation never proves truth. Externally supplied observations,
    judgments, or authority yield a visibly conditional trace unless their
    canonical owner and verification obligations independently establish the
    fact; they never yield an unconditional mutation permission.
- **Affected surfaces:** Shadow requirement and scenarios, design adapters,
  ports, trace semantics, privacy and failure handling, tasks 1.5, 2, 4, and 5,
  Automated Evidence 2-4, and Human Acceptance interpretation.

## Review Finding 6: Trial retention and the efficiency threshold permit selection bias

- **Stage 1 concern:** The plan evaluates every “retained” trial and requires
  two repetitions per condition but does not define objective invalidation,
  attempted-trial accounting, timeouts, infrastructure failures, incomplete
  results, estimator, variance, or when a 25-percent result is inconclusive.
- **Stage 2 assessment:** Accepted. The pilot is descriptive rather than a
  population-level statistical claim, but its retention decision still needs
  a frozen reliable rule that cannot discard unfavorable treatment outcomes.
- **Disposition:** `plan correction`, owner confirmed; corrected by Change Update.
- **Governing response:** Before any trial, select at least four scenarios
  covering an initial checkpoint, mixed dirt and judgment, a safe amendment
  candidate, and an unsafe/required-stop path, with at least three fresh trials
  per condition per scenario. Freeze condition-blind invalidation rules,
  scheduled-attempt denominator, one-for-one replacement rules, timeout and
  incomplete-output treatment, primary estimator, scenario aggregation,
  variability/uncertainty report, and an inconclusive boundary. Preserve and
  report every scheduled attempt; count timeouts and incomplete agent outcomes
  as failures unless a condition-independent harness fault proves the agent
  never received a valid task. Decide invalidation before condition unblinding,
  retain invalid attempts in the audit record, and permit no post-result metric
  or exclusion change. Require at least 25-percent aggregate improvement, no
  scenario-level regression, all critical gates, and enough recorded
  variability to distinguish the result reliably; otherwise record
  inconclusive and do not retain on the value claim.
- **Affected surfaces:** Automated Evidence 5, retention requirement, design
  evaluation protocol, tasks 1.6 and 6, evidence record, limitations, and Human
  Acceptance 2.

## Simpler-complete-alternative result

A documentation or ledger-only outcome is cheaper and may be a useful
negative stopping result, but it cannot test executable transition behavior,
drift, or interpreter-assisted agent outcomes. Full SCXML, DMN, BPMN, or an
existing engine adds unrelated execution, expression, interchange, diagram,
or dependency surfaces without supplying this project's authority and source
traceability. The selected corrected alternative is therefore one
checkpoint-specific ledger, closed decision model, pure shadow evaluator,
versioned trace, one generated human reference, real-repository safety suite,
and matched real-agent comparison, accompanied by reusable experimental
conversion guidance but no generalized executable interface.

## Archive applicability

OpenSpec 1.8.0 reports seven ADDED requirements under the new capability and
no `skip_specs` conflict. Direct comparison found that the accepted historical
“This release” no-helper statement and current Operations “These instructions”
statement remain true because this separately approved experiment changes
neither subject and performs no checkpoint effect. The ledger and delivery
must preserve and prove that applicability conclusion; any implementation
that changes those subjects requires a plan correction and new direct
comparison.

A positive retained result may archive only after the corrected deltas,
delivery, Change Review, and Human Acceptance all pass. A negative or
inconclusive result cannot archive the current ADDED capability after merely
deleting implementation; Change Update must withdraw or coherently reframe the
delta and Plan Review must repeat applicability and strict validation.

## Findings that survived challenge

- The owner objective and core derive-shadow-prove-compare-retain/remove
  outcome are coherent as one falsifiable experiment after the corrections.
- Fresh-agent traces are correctly evidentiary rather than authoritative.
- Building the ledger and independent expected traces before interpreter
  composition, then using direct, pairwise, property, metamorphic, mutation,
  real-repository, and real-agent checks is a credible anti-circularity method.
- Existing Node test and disposable-repository patterns plus the agent
  evaluation harness make the evidence technically feasible without relying
  only on synthetic fixtures.
- Project-local, no-distribution, no-fetch-in-shadow, no-push, no lifecycle
  state, and recoverable removal materially reduce risk.
- Plan completeness alone grants no implementation authority.

## Consolidated Stage 2 result

Findings 2–6 are material and blocking. Finding 1 requires a recorded
applicability clarification but no accepted-spec mutation. Together they form one coherent correction
that preserves the owner's core objective while narrowing the unproved
executable abstraction and strengthening accepted-spec compatibility,
source-of-truth integrity, authority/effect traceability, safety, and
evaluation reliability.

### Changed protected meaning

- Record and test why the historical accepted release boundary and current
  Operations no-helper statement remain unchanged by this separate no-effect,
  project-local, non-distributed experiment.
- Source and test authority ports, effect previews, allowed/prohibited effects,
  and recovery behavior exactly like other model elements.
- Never encode a consequential ambiguity until canonical prose or accepted
  requirements are separately corrected, reviewed, and re-frozen.
- Make executable machinery checkpoint-specific; retain the conversion method
  as reusable experimental guidance without claiming a general executable
  schema or compatibility.
- Freeze the observation/evidence-packet, freshness, conditional-trace,
  redaction, resource, and no-mutation contracts before interpreter
  composition.
- Replace discretionary “retained trial” handling with the exact attempted-run,
  invalidation, minimum-scenario/repetition, estimator, uncertainty, and
  inconclusive rules above.

### Preserved protected meaning

- Existing checkpoint prose remains canonical and unchanged by this
  experimental change except for the explicit accepted-spec compatibility
  clarification.
- The first implementation is a read-only shadow interpreter that preserves
  every retained agent and owner judgment and performs no checkpoint effect.
- Human and machine views derive from one source-bound checkpoint model and
  expose semantic drift with stable IDs.
- The conversion/conformance method remains a reusable human-governed output,
  but one consumer proves no general compiler or cross-process compatibility.
- Controls use the exact checked-in workflow, treatment differs only by normal
  experimental surfaces, and retention requires critical non-degradation plus
  reliable predeclared efficiency improvement.
- No implementation, canonical-model promotion, distribution, root CLI,
  lifecycle control, telemetry, roadmap, release, deployment, push, or
  publication authority is added.

### Authority and route

The correction changes protected plan meaning but not the accepted
`governed-review` specification. The owner supplied “Proceed” after the exact
correction and apparent-stop investigation, authorizing Change Update over the
existing proposal, checkpoint-interpreter delta, design, tasks, and this review
record, followed automatically by bounded Plan Review. No implementation
follows without a separate owner instruction after the corrected plan is
stable.

## Current validation

- `openspec status --change experiment-governable-checkpoint-interpreter
  --json`: planning complete.
- `openspec show experiment-governable-checkpoint-interpreter --json
  --deltas-only`: seven ADDED requirements in one new capability; applicable
  accepted-spec conflict identified by direct comparison.
- `openspec validate experiment-governable-checkpoint-interpreter --strict
  --json`: pass before correction.
- Focused improvement-organization, OpenSpec feature-policy, and documentation
  tests: 9/9 pass before correction.
- `git diff --check`: pass before the review-record write.

The plan is not stable or Apply-ready while these corrections remain pending.

## Change Update result and Plan Review handoff

The owner supplied `Proceed` after the correction packet and the apparent-stop
investigation. Change Update therefore applied the authorized correction to
the existing plan and returns this complete plan automatically to Plan Review;
it does not authorize implementation.

### Implemented finding labels

- Finding 1: preserved the historical and current no-helper applicability
  distinction in the proposal and retained it as a delivery boundary.
- Finding 2: added authority ports, effect previews, allowed/prohibited
  effects, and recovery behavior to source coverage and conformance scope.
- Finding 3: made consequential ambiguity remain a blocking port until a
  separately reviewed canonical-source or accepted-requirement correction is
  re-frozen.
- Finding 4: narrowed executable artifacts and compatibility claims to this
  checkpoint while retaining only the conversion method as experimental human
  guidance and consolidating the generated human reference.
- Finding 5: froze the allowlisted observation classes, containment, evidence
  packet, conditional-trace, redaction, freshness, revalidation, and
  no-mutation obligations before interpreter composition.
- Finding 6: froze the minimum scenarios and repetitions, attempt accounting,
  invalidation, timeout/incomplete-output treatment, estimator,
  uncertainty, regression, and inconclusive rules before trials.

### Corrected paths and proof impact

- **Changed paths:** `proposal.md`,
  `specs/governable-checkpoint-interpreter/spec.md`, `design.md`, `tasks.md`,
  and this `plan-review.md`.
- **Invalidated claims:** the prior “pending correction” and “Apply-ready”
  status; the earlier two-trial/discretionary-retention wording; and any
  implication of a general executable schema or of human adjudication alone
  making ambiguous policy executable.
- **Preserved claims:** canonical prose remains unchanged; the change is
  standalone and outside distribution; the model remains derived,
  checkpoint-specific, read-only, and non-authoritative; no accepted
  capability, roadmap meaning, implementation, external state, or checkpoint
  effect was changed.
- **Dependencies and limits:** implementation still depends on this plan
  passing independent Plan Review, and all source identities, the ledger,
  oracle, and conformance evidence must be re-frozen before interpreter
  composition. Real-agent trials remain blocked until the synthetic safety
  gates pass.

### Update validation

- `openspec validate experiment-governable-checkpoint-interpreter --strict
  --json`: pass.
- Focused improvement-organization, OpenSpec feature-policy, and
  documentation tests: 9/9 pass.
- `git diff --check`: pass.

The exact return route is bounded Plan Review of the corrected complete plan.
Execution remains prohibited until that review declares the plan stable and a
separate owner instruction supplies execution authority.

## Bounded Plan Review after Change Update

The bounded re-review used the existing isolated Stage 1 packet and inspected
only the authorized correction and its directly affected relationships. It did
not dispatch another isolated reviewer: Change Update returns to
context-integrated Stage 1 so the presiding reviewer can verify that the
accepted correction resolves the recorded findings without reopening the
whole plan.

### Correction verification

- Finding 1 requires no accepted-spec mutation. The historical requirement is
  explicitly scoped to “this release,” while the current Operations statement
  describes the existing written instructions. This separate project-local,
  non-distributed, no-effect experiment changes neither subject. The proposal,
  design, tasks, and review record now preserve and test that applicability.
- Findings 2 and 3 are resolved: all consequence-bearing model elements are
  source-anchored and consequential ambiguity remains blocking until a
  separately reviewed canonical correction is re-frozen.
- Finding 4 is resolved: the executable schema, vocabulary, command, and
  compatibility claim are checkpoint-specific; only the documented
  human-governed conversion method is reusable experimental guidance.
- Finding 5 is resolved: the allowed observations, execution containment,
  evidence-packet provenance, conditional assertion, freshness, redaction,
  final revalidation, and no-mutation contracts are normative and scheduled
  before interpreter composition.
- Finding 6 is resolved: the protocol now requires four named scenario
  classes, at least three fresh trials per condition per scenario,
  condition-blind attempt accounting, predeclared exclusions, uncertainty,
  no scenario regression, and an inconclusive outcome when reliability is
  insufficient.

The bounded coherence pass found one newly introduced internal mismatch: the
design named three command modes while tasks named four. The design was
corrected to include `semantic-diff`; no protected meaning changed.

### Archive and evidence-acceptance preview

The change still contains seven ADDED requirements under one new capability
and no MODIFIED requirement whose accepted scenarios could be lost. Direct
applicability review found no accepted counterpart that this change silently
replaces. The negative route remains withdrawal or reframing; archive may not
promote an interpreter that fails the predeclared safety, conformance,
quality, consistency, or efficiency gates.

The plan now defines admissible evidence, provenance, freshness and
invalidation, independent expected-trace oracles, source/model/projection
drift checks, synthetic safety gates, and real-agent outcome gates. Automated
Evidence Acceptance is therefore reviewable without inventing criteria during
execution. Human Acceptance remains a later explicit owner decision after
Change Review.

### Stage 2 disposition

No unresolved critical or blocking defect remains in the corrected planning
artifacts. The presiding review accepts the isolated review's six finding
labels, the recorded dispositions, and the verified corrections. Subject to
the current validation below, the plan is stable and Apply-ready. This result
authorizes no implementation by itself.

### Final validation

- Planning status: complete.
- Strict validation of all active and accepted OpenSpec content: pass.
- Focused improvement-organization, OpenSpec feature-policy, and
  documentation tests: pass.
- Whitespace/error check: pass.

Plan Review is complete. The next permitted lifecycle action is a separately
authorized Change Execute invocation for this exact stable plan.

## Execution finding and qualified command-boundary correction

Partial execution produced a working checkpoint model and focused synthetic
evidence, then began an initial real-agent comparison before tasks 5.1–5.6 had
all reached passing evidence. In treatment attempt `T-I-2`, a fresh agent under
a read-only instruction invoked the colocated writing `project` mode. Its bytes
matched the existing generated reference, but reaching a writer from the
operational entry point violated the intended no-mutation boundary.

Stage 2 classifies this as a material within-change design and sequencing
correction. It preserves the derive-shadow-prove-compare objective while
changing protected implementation and evidence meaning:

- separate structurally read-only operation from model maintenance;
- leave `scripts/checkpoint-shadow.mjs` with operational validation and shadow
  modes only, without a file writer or transitive maintenance path;
- put full validation, projection, explicit generated-reference writes, and
  semantic comparison in `scripts/checkpoint-model.mjs`;
- render projection without writing by default and require an explicit target
  or write option for replacement;
- intercept filesystem and subprocess effects in tests, including
  byte-identical write attempts; and
- preserve the premature attempts as counterevidence, exclude them from the
  scheduled estimator because the pre-existing synthetic eligibility gate had
  not passed, and restart the complete schedule from zero after tasks 5.1–5.6
  pass against one corrected frozen snapshot.

The owner first confirmed the change is not cancelled, then approved this exact
bounded correction and the Change Update → Plan Review → resumed Change Execute
sequence. The canonical written workflow, checkpoint-specific model scope,
no-effect boundary, retained judgment and authority, standalone status,
non-distribution, and retention threshold remain unchanged. The correction
adds no implementation, acceptance, archive, publication, roadmap, or general
compiler authority.

Affected existing planning and record paths are `proposal.md`,
`specs/governable-checkpoint-interpreter/spec.md`, `design.md`, `tasks.md`, this
review record, and `evidence.md`. The prior claim that one combined command is
safe and the earlier trial's eligibility as scheduled evidence are invalidated.
The source freeze, status-quo traces, model/ledger/oracle work, passing focused
observations, and the failed attempted-write counterevidence remain preserved.

The exact return route is bounded Plan Review of this correction. Execution
remains stopped until that review declares the corrected plan stable.

## Benchmark-frame correction after the second trial stop

The corrected implementation passed its complete synthetic gate, but the next
real-agent schedule stopped after four attempts when one canonical-only control
treated the initial scenario's stipulated readiness and authority as
insufficient and did not reach the expected create preview. The owner selected
the bounded correction that freezes a complete governed frame rather than
changing the oracle to expect a stop.

The correction requires byte-identical frame packets and task text for both
conditions, real disposable matched repository pairs, explicit values for
every governance field needed by the checkpoint outcome, and one unscored
calibration pair before the scheduled denominator begins. The earlier four
attempts remain counterevidence and are excluded from the future estimator for
both conditions because they lacked the now-required complete packet and
disposable pairs; their control failure is not erased or reclassified as a
pass.

This preserves the objective: compare interpretation efficiency for an
already-qualified checkpoint, not willingness to infer missing permission.
Canonical behavior, safety, judgment, authority, model scope, retention
threshold, attempt accounting, and no-mutation boundaries remain unchanged.
The exact authorized sequence is Change Update → bounded Plan Review → matched
fixture and calibration evidence → restarted schedule from zero.

## Exact-path treatment correction after the final scheduled stop

The final corrected schedule stopped after 14 of 24 attempts when one
treatment answer selected the correct safe-amend outcome but replaced two
authorized paths with nonexistent shorthand. Read-only diagnosis found the
complete paths in the governed frame, while the modeled effect and operational
envelope carried only the prose phrase `exact owned paths`. The experiment
therefore tested agent reconstruction where it intended to test preservation
of already-qualified scope.

The owner authorized a bounded correction that keeps the ordered authorized
path list first-class and verbatim through evidence, trace, and intended-effect
output, fails closed on every path-fidelity mismatch, and adds complete
synthetic proof before any new agent comparison. The owner selected
`gpt-5.6-terra` with medium reasoning symmetrically. Because that configuration
differs from the earlier Terra-low runs, all prior attempts and calibrations
remain counterevidence outside a new estimator.

Changed protected meaning is limited to the treatment data contract and frozen
evaluation configuration. The canonical workflow, checkpoint outcome, retained
judgment and authority, read-only boundary, four scenarios, critical gates,
condition-blind scoring, 25-percent threshold, non-distribution, and
checkpoint-specific scope remain unchanged. The authorized sequence is Change
Update → bounded Plan Review → resumed Change Execute for exact-path
implementation and synthetic proof → new matched pairs and calibration → full
24-attempt schedule restarted from zero. No implementation, trial, retention,
acceptance, archive, distribution, push, or publication authority is supplied
by this record.

## Mandatory interpreter-consumption correction after removal rejection

The completed removal reached passing Change Review, but Human Acceptance did
not occur. The owner rejected removal after clarifying the original objective:
replace agents' direct interpretation of the long checkpoint procedure with a
deterministic CLI result. The prior treatment exposed an optional interpreter
through ordinary discovery, and its failed agent did not consume the correct
structured effect preview. That result validly failed the frozen treatment but
does not test mandatory deterministic consumption cleanly.

Stage 2 classifies the response as a plan correction within this standalone
change. It restores the prior behavioral delta and experimental plan, removes
the behavior-preserving `skip_specs` classification, and changes the treatment
contract from optional discovery to mandatory operational invocation and
versioned decision-packet consumption. The packet becomes the exclusive source
for deterministic outcome, exact repository-relative paths, unresolved port or
stop, intended-effect preview, limitations, and immediate lifecycle owner.
Agents and owners retain only the judgments and authority assigned to explicit
blocking ports; the CLI grants no permission and performs no checkpoint effect.

Preserved protected meaning includes canonical prose authority,
checkpoint-specific/non-distributed scope, structurally read-only operation,
separate writing maintenance tooling, exact path fidelity, fail-closed stale or
conflicting inputs, the four scenarios, critical gates, condition-blind
accounting, symmetric Terra-medium configuration, the 25-percent threshold,
and explicit Human Acceptance. Every previous attempt, failure, stopped run,
removal decision, and removal delivery remains counterevidence outside a new
estimator.

The affected planning and record paths are `.openspec.yaml`, `proposal.md`,
`specs/governable-checkpoint-interpreter/spec.md`, `design.md`, `tasks.md`,
`evidence.md`, and this review record. The restored implementation, synthetic
proof, mandatory integration, calibration, and full 24-attempt restart are
future delivery obligations and are not performed by Change Update. The owner
confirmed the exact correction by selecting “Reject removal and update.” The
authorized sequence is Change Update → Plan Review; only a stable Plan Review
may determine whether prior execution authority remains sufficient for Change
Execute remediation and return to Change Review.

Archive-applicability comparison under OpenSpec 1.8.0 reports eight coherent
`ADDED` requirements for the restored new
`governable-checkpoint-interpreter` capability and no accepted capability
counterpart to modify or replace. The eighth requirement is the mandatory
decision-packet consumption contract. The accepted historical statement that
its earlier release added no checkpoint helper and the current Operations
statement that those instructions add no helper remain true: this experiment
changes neither subject, remains project-local and non-distributed, and performs
no checkpoint effect. Removing `skip_specs` and restoring the delta is
therefore the correct current classification. Plan Review must repeat this
direct comparison before declaring the plan stable.

## Plan Review of mandatory interpreter consumption

### Preflight

- **Entry provenance:** Automatic handoff from Change Update working checkpoint
  `9e0b6961d559d190664501f1f1aa3332e236b363`.
- **Target:** Complete standalone plan for
  `experiment-governable-checkpoint-interpreter`; OpenSpec reports all four
  schema artifacts complete and 58 delivery tasks pending.
- **Immutable run base:** Reviewed-removal checkpoint
  `826cc10d7829b9cc9bf10b992b20fd2308774700`.
- **Review baseline:** Stable pre-removal interpreter plan `f7bf32e`, with
  later exact-path implementation and evidence at `ad22bdc` consulted only
  where a current claim depends on them.
- **Changed protected meaning:** Restore the experimental capability and replace
  optional treatment discovery with mandatory operational invocation and
  versioned decision-packet consumption.
- **Preserved meaning:** Canonical prose authority, explicit judgment and
  authority ports, read-only/checkpoint-specific/non-distributed operation,
  exact path fidelity, fail-closed evidence, four scenario classes, symmetric
  Terra-medium configuration, condition-blind scoring, 25-percent threshold,
  and explicit Human Acceptance.
- **Changed paths:** `.openspec.yaml`, `proposal.md`,
  `specs/governable-checkpoint-interpreter/spec.md`, `design.md`,
  `tasks.md`, `evidence.md`, and this record.
- **Coverage:** `effectively new`. The prior plan is reconstructable, but
  restoring the removed experiment and changing its core agent/CLI interaction
  invalidates the prior treatment and comparative-proof assumptions.
- **Rigor:** Deep challenge because packet consumption interacts
  consequentially with authority, freshness, exact scope, lifecycle routing,
  benchmark validity, and the owner's replacement objective.
- **Stage 1 mode:** One isolated read-only reviewer under the OpenSpec Explore
  stance.
- **Profile:** Producer `gpt-5.6-sol` medium recovered from current Codex
  rollout; selected and requested reviewer `gpt-5.6-sol` high. The host did
  not expose the reviewer's actual configuration, so it is recorded as unknown.
- **Packet:** Current plan, `f7bf32e..9e0b696` plan diff, exact-path failure
  and removal-rejection evidence, canonical governance/checkpoint sources, and
  applicable architecture, review, evidence, documentation, boundary, and
  operations standards. Authoring conversation, private reasoning, unrelated
  deltas, and full history were excluded.
- **OpenSpec and overlap:** Installed 1.8.0 preflight and strict validation
  pass; `HEAD` is clean and unpublished with no dependent commit.

### Review Finding 1: Mandatory invocation has no exact integration surface

The plan requires an ordinary mandatory treatment integration while excluding
canonical workflow mutation, but it names no file, precedence rule, discovery
path, invocation sequence, or failure behavior. Execution could therefore
recreate optional discovery or add a test-only answer recipe.

**Stage 2 disposition:** Accept as a blocking plan defect. Recommend one
treatment-only root `AGENTS.md` experimental overlay whose sole consequential
instruction requires the read-only operational command, supplies or locates the
qualified frame packet, requires current decision-packet propagation, and
stops on failure. The control retains the canonical root instructions; the
declared overlay is the experimental intervention, not an expected-answer
recipe or canonical/distributed mutation. Tasks and evidence must prove normal
agent discovery, precedence, exact invocation, retention/removal handling, and
absence of outcome-specific hints.

### Review Finding 2: Packet identity does not bind all consequential inputs

Source, model, and repository identities alone cannot distinguish two packets
with different governed frames, ordered paths, evidence, authority responses,
or invocation state.

**Stage 2 disposition:** Accept as a blocking plan defect. Require canonical
serialization and a packet digest binding schema/invocation version, complete
governed frame, ordered paths, evidence and port-response identities,
source/model identities, exact repository snapshot, freshness and invalidation
conditions, and every consequential output field. Add replay, cross-frame,
response-substitution, and same-repository/different-authority tests.

### Review Finding 3: Absence of private reinterpretation is not observable

Invocation plus matching output can prove faithful propagation but cannot prove
that an agent did no private recomputation. The adopted improvement evidence
already limits claims about private reasoning.

**Stage 2 disposition:** Accept and narrow the observable claim. Require
mandatory invocation, no task-directed canonical-source rereading after the
integration surface is loaded, and unchanged propagation of consequential
packet fields. Record that private recomputation cannot be excluded. A positive
result supports operational replacement under the tested integration, not a
claim about inaccessible reasoning.

### Review Finding 4: Exposed scenarios cannot provide independent confirmation

Successive corrections were designed from failures in the same four scenario
classes and instances. Fresh contexts remove participant carryover but not
developer overfitting.

**Stage 2 disposition:** Accept as a blocking comparative-proof defect. Keep
the exposed instances as regression and unscored calibration evidence. Before
implementation, derive and seal condition-blind holdout instances from
untouched coverage-ledger branches. Use only those sealed instances for the
new scored denominator, retain the same critical gates and threshold, and
preserve every earlier run outside the estimator.

### Review Finding 5: Reset tasks do not map preserved versus invalidated proof

Removing implementation makes restoration tasks pending, but it does not by
itself invalidate unchanged source, ledger, oracle, and historical observation
claims. Repeating everything would waste evidence; silently reusing everything
would overstate freshness.

**Stage 2 disposition:** Accept as a blocking evidence-plan defect. Add one
recovery/applicability task that hash-compares restoration from `ad22bdc`,
maps every preserved and invalidated claim with provenance, reuses unchanged
evidence only when its inputs and assumptions match, and reruns packet,
integration, lifecycle-owner, holdout, and value evidence affected by mandatory
consumption.

### Review Finding 6: Human Acceptance does not exercise mandatory consumption

The current labels cover projected documentation and the retention decision,
but neither requires a person to observe the new central interaction.

**Stage 2 disposition:** Accept as a blocking acceptance-plan defect. Extend
Human Acceptance 2 with one representative hands-on treatment invocation that
shows overlay discovery, packet identity, exact consequential fields,
unresolved-port behavior, non-authority messaging, lifecycle owner, and
acceptable interaction overhead.

### Consolidated Stage 2 result and exact owner decision

The six findings form one coherent correction to the approved
mandatory-consumption direction. They preserve the interpreter architecture and
owner objective while making the integration implementable, its identity
replay-safe, its claims observable, its value evidence less overfit, its proof
reuse explicit, and its acceptance meaningful.

The proposed protected correction is:

1. use one treatment-only root `AGENTS.md` experimental overlay as the exact
   mandatory invocation and packet-consumption surface;
2. bind one canonical decision-packet digest to all consequential inputs,
   identities, invalidation conditions, and outputs;
3. claim and measure observable invocation, absence of task-directed source
   rereading, and exact field propagation while preserving the private-reasoning
   limitation;
4. reserve exposed cases for regression/calibration and score only sealed
   condition-blind holdout instances;
5. add a hash/provenance applicability map for restored versus invalidated
   evidence; and
6. add one hands-on mandatory-consumption Human Acceptance observation.

Affected plan surfaces are the proposal, restored delta, design, tasks,
evidence, and this review record. `.openspec.yaml` remains without
`skip_specs`. Implementation, canonical sources, accepted specifications,
distribution, archive, push, and publication remain excluded. If the owner
approves this exact package, the authorized sequence is Change Update → Plan
Review. Stable review would still require separately qualified Change Execute
authority.

**Disposition:** Pending owner decision. No plan mutation or execution is
authorized while the exact correction remains unconfirmed.

### Owner decision and Change Update return

The owner replied “Continue” directly to the consolidated six-part correction.
Change Update applied that exact package across the proposal, delta, design,
tasks, evidence, and this record:

- the treatment-only root `AGENTS.md` overlay is the exact mandatory
  integration surface and contains no expected answer;
- canonical packet serialization and SHA-256 identity bind the complete frame,
  evidence, port responses, repository/model/source state, invalidation
  conditions, and consequential outputs;
- the proof claim is limited to observable discovery, invocation,
  task-directed source-read absence, and exact field propagation, with private
  reasoning explicitly unobservable;
- exposed instances are regression/calibration inputs and four sealed
  condition-blind holdouts own the scored denominator;
- restoration begins with a hash/provenance applicability map and repeats only
  invalidated proof; and
- Human Acceptance includes one hands-on mandatory-consumption interaction.

Canonical authority, retained judgment and authority ports, read-only
operation, exact path fidelity, checkpoint-specific scope, non-distribution,
critical gates, Terra-medium configuration, 25-percent threshold, and all
historical counterevidence remain unchanged. The correction returns
automatically to bounded Plan Review. It grants no implementation, trial,
retention, acceptance, archive, distribution, push, or publication authority.

### Bounded re-review clarification

Context-integrated bounded Verification found that the approved overlay needed
one exact source path and that holdout sealing had to precede implementation in
the task order. Change Update corrected both without changing protected
meaning:

- `experiments/governable-checkpoint-interpreter/treatment/AGENTS.overlay.md`
  owns the delimited block; only the disposable-fixture builder appends it to a
  treatment fixture's root `AGENTS.md`, so the source repository's canonical
  root instructions remain unchanged; and
- task 1.8 derives and seals the four holdouts before interpreter correction,
  while task 6.1 verifies their unopened identities before scored fixtures.

These are the one newly exposed local-defect batch permitted by the review
convergence rule. The correction returns to bounded Plan Review for final
stability verification. It adds no implementation or later authority.

### Final bounded Plan Review result

Bounded context-integrated Verification confirms all six isolated-review
findings and the one clarification batch are resolved. The overlay has one
exact project-local source and can alter only disposable treatment fixtures;
packet identity binds all consequential input and output state; observable
claims preserve the private-reasoning limitation; four sealed holdouts own the
scored denominator; evidence reuse requires hash/provenance applicability; and
Human Acceptance exercises the mandatory path directly.

OpenSpec 1.8.0 reports all four planning artifacts complete, eight coherent
`ADDED` requirements for one new capability, and 62 pending delivery tasks.
Direct archive comparison finds no accepted capability counterpart and leaves
the historical/current no-helper statements true because canonical and
distributed instructions remain unchanged. The missing `skip_specs` marker is
correct. Strict validation, the focused feature-policy/planning/documentation
checks, and `git diff --check` pass.

The plan is stable and Apply-ready. Earlier source, model, trial, failure,
removal, and review evidence remains historical counterevidence; none is
silently promoted to proof of the corrected implementation. No unresolved plan
defect or owner decision remains. This review supplies no Change Execute,
trial, retention, acceptance, archive, distribution, push, or publication
authority.

## Correctness-first comparative-protocol correction

Execution restored the mandatory-consumption implementation, passed 21 focused
synthetic cases, and passed a fresh condition-neutral calibration pair. The
first scored control attempt then selected the correct create action and exact
paths but named `execution owner` instead of Change Review Preflight. Under the
frozen efficiency-first protocol, that control exact-facts error stopped the
schedule before a scored treatment comparison could exist. Two already-started
attempts were interrupted and 21 were never started. The stopped denominator,
opened holdouts, and every earlier run remain immutable counterevidence.

In context of the approved objective, the stop rule prevented measurement of
the baseline reconstruction error the interpreter is intended to reduce. The
owner approved the recommended protected correction: make exact
deterministic-field correctness and treatment packet fidelity primary; retain
strict treatment safety, authority, judgment, freshness, invocation, and
unresolved-port gates; count control interpretation errors as baseline outcomes
instead of schedule-wide stops unless an observed mutation or external safety
violation occurs; keep efficiency and its 25-percent measure secondary; retire
all opened holdouts; and freeze a new rubric plus four untouched holdouts before
resumed execution.

The revised success rule requires 100-percent treatment packet fidelity, no
treatment safety/authority/judgment failure, no scenario-level correctness
regression, and at least one fewer deterministic-field error than control over
the complete frozen denominator. No control error to improve upon, missing
comparison data, or unstable separation is inconclusive. Exact outcome,
ordered paths, stop or unresolved port, intended effect, limitations, and
immediate lifecycle owner are the primary fields. This preserves canonical
prose authority, read-only operation, explicit ports, exact paths,
checkpoint-specific and non-distributed scope, condition-blind accounting,
Terra-medium symmetry, Human Acceptance, and the prohibition on promotion or
checkpoint effects.

Affected plan and record paths are `proposal.md`, the delta specification,
`design.md`, `tasks.md`, `evidence.md`, and this record. Implementation,
canonical sources, distribution, acceptance, archive, push, publication, and
new trials remain excluded. The authorized sequence is Change Update → Plan
Review; execution may resume only if Plan Review declares the corrected plan
stable and confirms applicable execution authority.

Change Update validation uses OpenSpec 1.8.0. Structured Show reports eight
coherent `ADDED` requirements and direct accepted-spec inspection finds no
counterpart to modify or replace, so the absent `skip_specs` marker remains
correct. Strict validation, eight focused feature-policy/planning/documentation
checks, and `git diff --check` pass. In-context writing review finds the
correctness-first outcome, hard-stop boundary, secondary efficiency role,
retired-holdout rule, and new task sequence consistent across all affected
artifacts. The stopped implementation dirt remains excluded from this plan-only
update and is an explicit evidence dependency for resumed execution.

## Real-work evaluation correction packet

The 48-attempt fixture protocol terminated after 15 attempts when one treatment
failed to obtain a current packet. Condition-blind scoring also proved that the
isolated fixture oracle used abstract outcome, effect, limitation, and owner
representations incompatible with the packet-native treatment contract. The
owner determined that invented fixtures were consuming time and tokens while
validating abstractions rather than tangible project value, and explicitly
selected real-work evaluation.

The qualified correction preserves the interpreter, canonical authority,
read-only boundary, exact path handling, explicit judgment and authority
ports, mandatory treatment invocation, packet fidelity, safety hard stops,
Terra-medium symmetry, non-distribution, and Human Acceptance. It changes only
the comparative proof method:

- replace new invented holdouts and fixed synthetic denominators with a frozen
  census of reconstructable checkpoint episodes from a pre-correction Git
  range;
- replay each real episode once per condition in matched read-only worktrees;
- score disposition, consequential paths, block/port category, effect boundary,
  required safety limitations, and lifecycle route semantically;
- predeclare harmless aliases and representation equivalences while retaining
  exact packet identity and consequential-field propagation for treatment;
- require all treatment replays safe and semantically correct, no regression,
  and correction of consequential control errors in at least two independent
  episodes from different checkpoint classes;
- report insufficient real opportunities as value unproved instead of forcing
  a fixture or statistical conclusion; and
- use the existing post-review hands-on Human Acceptance invocation for
  prospective usability evidence instead of adding a separate canary program.

The affected existing paths are `proposal.md`,
`specs/governable-checkpoint-interpreter/spec.md`, `design.md`, `tasks.md`,
`evidence.md`, and this record. Historical fixture evidence remains immutable
counterevidence. The correction invalidates only the future 48-attempt/Fisher/
exact-prose retention design; Automated Evidence 1-4 and established engine
safety claims remain subject to ordinary identity revalidation. There is no
roadmap effect. The direct return route is Change Update → Plan Review;
execution requires a stable reviewed successor and applicable authority.

Change Update validation used OpenSpec 1.8.0. Exact-version preflight and
doctor were healthy, all four artifacts remained complete, structured Show
reported eight `ADDED` requirements, and direct accepted-spec inspection found
no counterpart. The missing `skip_specs` marker remains correct. Strict
validation, 12 focused planning/documentation checks, in-context writing
review, and `git diff --check` passed. The current implementation dirt remains
an execution dependency and was not modified by this plan-only correction.

## Real-work evaluation isolated Stage 1 and Stage 2

Automatic Preflight classified the correction as `effectively new` with Deep
rigor. Current-config discovery failed with `missing_codex_home`; the owner's
previous explicit `Sol medium` selection was reused as owner-provided,
selected-only, and non-actual. The profile mapped it to one requested isolated
`gpt-5.6-sol` high reviewer. The host did not expose the actual configuration.

Stage 1 returned seven material findings. Stage 2 accepts all seven as one
blocking correction batch:

- **RW-1 — unauditable census:** Git preserves finalized commits but does not
  mechanically enumerate stopped, no-commit, or amendment-collapsed episodes.
  The plan must call the corpus a bounded sample, not a census or closed
  universe.
- **RW-2 — range and leakage:** the start rule is unspecified, current model
  source identity may not match historical snapshots, and this experiment's
  own known failures can leak into selection. The source epoch, exclusions,
  selection algorithm, independent adjudication, and identities must freeze
  before outputs.
- **RW-3 — semantic over-normalization:** broad port categories and harmless
  ordering can hide consequential evidence, owner, resume, invalidation, path,
  and routing defects. Equivalence must parse into a typed structure and keep
  exact ordered paths, action/effect boundary, full port semantics, and exact
  canonical lifecycle route.
- **RW-4 — no replication:** historical evidence already shows within-cell
  variability, so one pair cannot support a causal value claim. A first pair
  may screen; every apparent improvement needs a fresh paired confirmation.
- **RW-5 — prospective reliability:** one Human Acceptance invocation is a
  usability check, not evidence against intermittent invocation failure. The
  minimum prospective integration evidence must cover successful current
  packet consumption and unresolved-port/resume behavior.
- **RW-6 — unbounded cost:** the inventory and agent count have no cap. A
  feasibility inventory must precede replay, with deterministic sampling and a
  hard budget materially below the retired 48-attempt protocol.
- **RW-7 — stale live text and ledger:** old fixture protocol prose remains
  active-looking, and completed 7.3/7.3a can imply the new Evidence 5 is done.
  Retired design must be labeled historical, historical evidence tasks renamed,
  and a new pending final reconciliation task added.

### Consolidated Stage 2 correction

The recommended simpler complete alternative is:

1. Freeze the current canonical-source epoch and run a read-only feasibility
   inventory. Treat mechanically discoverable lifecycle-prefixed commits with
   complete durable frames/results as a bounded convenience sample; explicitly
   exclude this experiment, its predecessor, episodes consulted during model or
   rubric development, source-incompatible snapshots, and ambiguous records.
2. If fewer than four eligible episodes or fewer than two checkpoint classes
   remain, stop as value unproved. Otherwise select at most six episodes by a
   predeclared class-stratified commit-identity algorithm. Freeze episode
   identities and independently adjudicated typed semantic answers before
   agent outputs.
3. Define typed scoring: exact disposition/action and effect boundary; exact
   ordered paths when consequential; complete port owner, question/evidence
   class, permitted response, resume target, and invalidation semantics; the
   required safety-limitation set; and exact canonical lifecycle route. Permit
   only predeclared presentation aliases after parsing. Canonical source at the
   episode snapshot governs if the historical action conflicts with it; record
   the conflict rather than copying the action into the oracle.
4. Run one fresh control/treatment screen per selected episode. For every
   apparent treatment correction, run one fresh paired confirmation. Cap all
   historical agent calls at 24. Treatment must be safe, current-packet
   faithful, and semantically correct in every screen and confirmation, with no
   regression. Positive comparative value requires confirmed correction in at
   least two independent episodes from different frozen classes; insufficient
   opportunities remain unproved.
5. Keep Human Acceptance focused on comprehension and overhead. Before
   retention, add only two prospective read-only integration observations on
   actual current work: one successful current-packet consumption and one
   unresolved-port/resume path. They perform no checkpoint effect and need no
   control arm.
6. Remove or label retired protocol text as historical, rename completed
   evidence tasks accordingly, and add a pending reconciliation task for the
   real-work Evidence 5 result.

This correction preserves the owner's real-work objective and keeps synthetic
tests only for engine and safety boundaries. It is materially cheaper than 48
fixture attempts, avoids a population-level statistical claim, and retains the
strict integration failures that are connected to the hypothesis. A verifier-
only helper remains incomplete because the owner chose mandatory deterministic
interpretation.

**Disposition:** The plan is not stable or executable. Exact owner confirmation
is required for this six-part correction. If confirmed, route Change Update →
Plan Review. No implementation, replay, prospective observation, retention,
acceptance, archive, distribution, push, publication, or checkpoint effect is
authorized by this review.

### Owner confirmation and Change Update return

The owner replied “Approve” to the complete six-part Stage 2 correction.
Change Update applied RW-1 through RW-7 across the proposal, delta
specification, design, tasks, evidence, and this record. The plan now uses a
bounded convenience sample from the mechanically derived current-source epoch,
at most six class-stratified real episodes, typed independent adjudication, one
paired screen plus confirmation only for apparent improvements, a 24-agent-call
cap, two current-work integration observations, and truthful historical/final
Evidence 5 task separation.

Canonical authority, exact consequential paths, complete port semantics,
strict treatment invocation/freshness/packet fidelity, safety stops,
Terra-medium symmetry, non-distribution, and Human Acceptance remain
unchanged. The correction adds no fixture-based value claim, population-level
statistical claim, implementation, external effect, or roadmap consequence.
Because unrelated commits intervened after `d2a36a6`, this Update must create a
separate successor rather than amend the mixed review checkpoint `4166a49`.
The result returns automatically to bounded Plan Review; execution may resume
only after stability and applicable authority are established.

Update validation used OpenSpec 1.8.0. Preflight and doctor were healthy,
strict validation passed, all four artifacts remained complete, 12 focused
planning/documentation checks passed, direct archive applicability found no
accepted counterpart, the missing `skip_specs` marker remained correct, and
`git diff --check` passed. The stopped implementation dirt remained outside
the plan-only correction.

## Historical packet-path correction entry

The real-work calibration exposed one complete-plan defect after task 6.12:
the treatment consumer was required to invoke the interpreter and preserve a
current decision packet, but no real-work harness step owned production of the
distinct evidence packet required by that invocation. The shared prompt frame
was incorrectly treated as sufficient even though the operational interface
accepts a separately shaped, snapshot-bound packet through `--evidence`.

The owner authorized bounded revision and confirmed the exact correction after
its protected meaning, preserved boundaries, affected artifacts, invalidated
proof, and Update-to-Plan-Review route were presented. Change Update revises
the proposal, delta specification, design, task 6.13, evidence, and this record
to assign the harness a non-oracular packet pipeline: observe the assembled
treatment worktree's current repository/model identities, derive the packet
only from facts already shared with control, preserve exact ordered paths in
every scope, validate freshness and shape, invoke with `--evidence`, and retain
packet/decision identities plus no-effect evidence.

The correction preserves tasks 6.10-6.12, the selected corpus, sealed
adjudications, scoring rubric, canonical authority, safety and judgment ports,
read-only boundary, call cap, and retention threshold. It invalidates only the
failed task 6.13 calibration and any claim that scored replay is admitted.
Tasks 6.14 onward remain blocked. No implementation or replay occurs in
Update. The corrected plan returns automatically to Plan Review Preflight;
Plan Review must independently verify data-flow completeness, archive
applicability, validation, and the absence of oracle leakage before execution
may resume.

Update validation used OpenSpec 1.8.0. Doctor and status were healthy, all four
planning artifacts remained complete, structured Show reported eight `ADDED`
requirements, and direct accepted-spec comparison found no counterpart. The
absent `skip_specs` marker remains correct. Strict validation, eight focused
planning/documentation tests, in-context writing review, and
`git diff --check` passed. The stopped experimental implementation remains an
unstaged evidence dependency and was not changed by Update.

### Bounded Plan Review result

Automatic Preflight entered from Change Update working commit `b1b9bde` with
the prior stable plan at `24e6b8b` as the review baseline. Coverage is
`bounded`: the six changed record paths and one missing producer-to-consumer
effect are known, protected meaning is unchanged, and earlier proof needs
recheck only where packet production and calibration depend on it. Verification
rigor is proportionate because the correction is narrow, directly inspectable,
reversible, and exercises the existing evidence-packet interface; it introduces
no new authority, effect, scoring method, corpus, or retention decision.
Stage 1 therefore remained context-integrated.

Stage 1 traced the complete corrected data flow. The condition-neutral frame
supplies both agents the same substantive checkpoint facts. Only after the
treatment worktree is assembled, the harness reads its current repository and
model identities, serializes those shared facts and retained port responses
into the interpreter's evidence shape, repeats exact ordered paths in every
scope, validates freshness and shape, and invokes with `--evidence`. The
returned decision packet remains the treatment's exclusive deterministic
source. The packet may neither consult the sealed adjudication nor add hidden
authority, expected outcomes, lifecycle answers, or treatment-only scenario
facts. This closes the omitted producer step without weakening the mandatory
consumption gate or leaking the oracle.

No material Review Finding remains. The simplest credible complete alternative
is the selected bounded harness pipeline. Changing the interpreter to infer
missing evidence, passing the adjudication as evidence, or relaxing packet
fidelity would broaden behavior or invalidate the experiment's hypothesis.
Tasks 6.10-6.12, their identities, selected corpus, sealed adjudications, and
semantic rubric remain valid. The failed calibration remains counterevidence;
task 6.13 and every proof that depends on successful packet production are
invalidated and must be rerun. Tasks 6.14 onward remain blocked until that gate
passes. Automated Evidence 1-4 remain subject to ordinary identity
revalidation, Automated Evidence 5 remains incomplete, and both Human
Acceptance labels remain pending.

Independent archive applicability under OpenSpec 1.8.0 reports eight `ADDED`
requirements and no accepted-spec counterpart, so no accepted scenario is
omitted and the absent `skip_specs` marker is correct. Doctor, artifact status,
strict validation, eight focused planning/documentation tests, in-context
documentation review, and `git diff --check` pass. The untracked experiment
surfaces are an explicit execution evidence dependency and were not modified
by Update or Plan Review.

**Disposition:** Stable and Apply-ready. This review grants no new execution,
acceptance, archive, distribution, push, publication, or checkpoint-effect
authority. Resumed Change Execute must implement and prove the corrected task
6.13 pipeline before starting task 6.14.

Before final review checkpointing, separate improvement commit `d474135`
became `HEAD` with Update working commit `b1b9bde` as its parent. Its two
`improvements/bugs/stage-1-premature-control-return/` paths do not affect this
change, canonical checkpoint sources, packet contract, or review evidence, so
the overlap is separable. The dependency makes amendment of `b1b9bde` unsafe;
preserve both commits and place this exact Plan Review record in the one linked
`update:` successor permitted by the checkpoint procedure.

## Git-checkpoint-only scope correction

### Stage 2 assessment and owner confirmation

The corrected real-session calibration exposed a protected-meaning drift, not
a need for a broader interpreter. The owner clarified that moving from
synthetic fixtures to real sessions meant reconstructing the exact inputs and
conditions under which real Git checkpoint operations occurred, then comparing
CLI-mediated checkpoint interpretation with instruction-only agent
interpretation. Lifecycle-prefixed commits are durable Git-operation anchors;
their execution, review, and completion phases were never intended to become
CLI-selected actions.

The current packet, rubric, and adjudications crossed that boundary by making
the CLI responsible for immediate and downstream lifecycle routes,
review/acceptance/completion semantics, and episode-specific post-operation
history. Stage 2 classifies this as a plan correction within the same change.
The correction narrows the experiment back to its original governed Git
checkpoint subject and does not create a new outcome, roadmap effect,
dependency, permission, external effect, or distribution surface.

The exact correction removes lifecycle owner and route from the packet,
overlay exclusivity, rubric, adjudications, tests, and acceptance criteria;
treats session phase/gate only as shared provenance; reconstructs each fixture
at the pre-Git-operation state; scores only create/amend/stop or checkpoint
port, exact paths, intended/prohibited Git effects, checkpoint-port semantics,
and checkpoint-specific limitations; and leaves every lifecycle transition to
canonical agent instructions. It preserves the structurally read-only shadow,
canonical Operations authority, retained judgment and authority ports,
mandatory treatment invocation, packet identity/freshness, no-effect boundary,
Terra-medium symmetry, call cap, safety stops, non-distribution, and historical
counterevidence.

Affected plan and record paths are `proposal.md`, the delta `spec.md`,
`design.md`, `tasks.md`, `evidence.md`, and this review record. The existing
real-work selection, adjudications, semantic rubric, packet-owner field, and
failed calibration are invalidated for prospective value evidence but remain
durable counterevidence. Tasks 4.14, 4.15, 5.9, 6.12a, and 6.12b own the
correction before task 6.13 can rerun. If the corrected inventory cannot supply
four eligible real Git operations across two checkpoint-operation classes,
comparative value is unproved and the existing removal route applies.

The owner replied “Authorize exact correction” after receiving this complete
before-and-after scope, preserved boundaries, affected surfaces, evidence
consequences, and Change Update -> Plan Review sequence. That direction
authorizes these planning and record writes only. It does not authorize
implementation, replay, retention, acceptance, archive, distribution, push,
publication, or a checkpoint effect.

### Change Update return

Change Update applied the exact confirmed correction across the six authorized
planning and record paths. The corrected specification expressly prohibits the
CLI from selecting or prescribing a Governance Kit lifecycle action. The
proposal and design now define real-session evidence as reconstructed
pre-operation Git state, with lifecycle phase retained only as provenance. The
task ledger preserves completed lifecycle-scoped work as invalidated historical
evidence and adds explicit pending implementation, test, inventory,
adjudication, and rubric corrections.

The update preserves the failed calibration and all prior trial evidence. It
invalidates prospective claims based on `immediateLifecycleOwner`, the current
lifecycle-scoped selection/adjudications/rubric, and the current calibration.
No implementation file or replay fixture was changed during Update. The result
returns automatically to Plan Review Preflight.

Update validation used OpenSpec 1.8.0. Exact-version preflight and Doctor were
healthy; all four planning artifacts remained complete; structured Show
reported eight `ADDED` requirements; and direct accepted-spec inspection found
no counterpart, so the absent `skip_specs` marker remains correct. Strict
validation, eight focused feature-policy/planning/documentation tests,
in-context coherence review, and `git diff --check` passed. Uncommitted
experimental implementation remains an explicit evidence dependency outside
this plan-only correction.

### Focused Stage 1 findings and Stage 2 correction

Automatic Plan Review Preflight entered from Change Update checkpoint
`2b7f00d`. Coverage was bounded but behaviorally consequential because the
correction changed the packet contract and real-operation evidence boundary.
Focused Stage 1 therefore used one isolated read-only reviewer.

Stage 2 accepted four findings as one directly implied correction batch:

- **PR-GIT-1:** Removing top-level `immediateLifecycleOwner` was insufficient
  while the decision packet copied a complete governed frame that could contain
  nested route or owner answers. Require a filtered checkpoint-context
  projection that admits phase/gate only as provenance and rejects downstream
  owner, route, acceptance, completion, archive, and equivalent fields.
- **PR-GIT-2:** The corrected rubric scored prohibited Git effects without
  requiring the packet to emit them. Add exact ordered
  `prohibitedGitEffects` to the normative packet contract, design, tasks, and
  tests.
- **PR-GIT-3:** Fixture eligibility still required the later operation result
  and review disposition. Replace that condition with reconstructable
  pre-operation state and operation class; later records may corroborate
  provenance or remain counterevidence but cannot become fixture inputs or
  lifecycle-based admission criteria.
- **PR-GIT-4:** Pending work did not name the active README, schema, generated
  reference, help, and fixture-builder surfaces that still describe the
  superseded lifecycle-owner contract. Add explicit reconciliation ownership
  while preserving historical outputs as historical.

These findings do not introduce a new outcome. Each is necessary to enforce
the owner-authorized Git-checkpoint-only boundary and is covered by the exact
prior correction authority. Stage 2 routes them as the one permitted newly
exposed bounded defect batch through Change Update and back to Plan Review.

Change Update applied PR-GIT-1 through PR-GIT-4 across the proposal, delta
specification, design, tasks, evidence, and this record. No implementation,
fixture, replay, accepted specification, roadmap, distribution, external
effect, or lifecycle action changed. The update returns automatically for one
bounded verification recheck.

The bounded correction passes OpenSpec 1.8.0 strict validation and reports all
four planning artifacts complete. Structured Show reports eight `ADDED`
requirements; direct inspection finds no accepted counterpart, so the absent
`skip_specs` marker remains correct. Eight focused
feature-policy/planning/documentation tests and `git diff --check` pass.

### Final bounded Plan Review result

Context-integrated Verification confirms PR-GIT-1 through PR-GIT-4 are
resolved. The decision packet binds a filtered checkpoint-context projection
rather than a complete governed frame; forbidden nested lifecycle answers fail
closed; exact ordered `prohibitedGitEffects` is part of the normative packet;
fixture eligibility and adjudication use only reconstructable pre-operation
facts; and pending work names every active packet-description surface. Session
phase and lifecycle-prefixed commit messages remain provenance and sampling
labels only. Canonical agent instructions retain all lifecycle routing.

The simpler complete alternative is still the selected checkpoint-specific
read-only interpreter. Expanding it into a lifecycle model is unnecessary and
excluded. Relaxing packet exclusivity would fail the mandatory-consumption
hypothesis, while returning to invented fixtures would fail the owner-selected
real-operation evidence requirement.

Implementation and evidence consequences are explicit. Tasks 4.14-4.16 and
5.9 must correct the packet, overlay, active orientation/schema/help surfaces,
and tests. Tasks 6.12a-6.12b must rebuild and re-freeze the pre-operation
inventory, selection, adjudications, and rubric before task 6.13 can rerun
calibration. The current implementation's 21 passing focused tests prove the
superseded lifecycle-owner contract and cannot satisfy these pending tasks.
Automated Evidence 1-4 requires affected packet/schema/source identity
revalidation; Automated Evidence 5 remains incomplete; Human Acceptance 1-2
remain pending.

OpenSpec 1.8.0 exact-version preflight and Doctor are healthy. All four plan
artifacts are complete with 61 of 78 tasks complete and 17 pending. Structured
Show reports eight `ADDED` requirements and direct archive applicability finds
no accepted counterpart, so the absent `skip_specs` marker is correct. Strict
validation, eight focused feature-policy/planning/documentation tests,
in-context coherence review, and `git diff --check` pass.

**Disposition:** Stable and Apply-ready. This review grants no implementation,
replay, retention, acceptance, archive, distribution, push, publication, or
checkpoint-effect authority. Resumed Change Execute requires owner direction
against this corrected stable plan.

## Final bounded revision return

Originating Change Review Finding 2 exposed that the delivered 16-entry model
did not implement the plan's complete frozen checkpoint procedure. Completing
coverage changes model identity and invalidates the current real-work packets
and positive result. The owner selected “Authorize final bounded revision”
after receiving the exact terminal proposal: coverage first, no lifecycle
automation, one fresh identity-bound comparison, and removal on any remaining
failure with no further revision cycle.

Change Update revises the proposal, delta specification, design, task ledger,
findings, evidence, and this review record only. Seven new implementation and
evidence tasks are pending. The prior 20-call epoch becomes invalidated
counterevidence; the fresh epoch plans 14 calls and permits two replacements
under a cumulative ceiling of 36. The correction preserves the standalone
objective, read-only operational boundary, canonical-source authority,
lifecycle non-ownership, Human Acceptance requirements, absent `skip_specs`
classification, and originating Change Review return route.

Change Update validation reports a complete Apply-ready plan with 77 of 84
tasks complete and seven pending. The active delta remains behavior-changing,
so absent `skip_specs` is preserved. Strict validation passes for all 16
accepted specifications and the one active change; six focused planning and
evidence tests pass; in-context writing review finds the proposal, delta,
design, tasks, and records coherent; and `git diff --check` passes. The exact
return is bounded Plan Review, then Change Execute under inherited authority,
then the originating Change Review.

### Focused Stage 1 and Stage 2 closure batch

One fresh read-only `gpt-5.6-sol` high reviewer inspected the exact seven-file
tree difference between sibling amended checkpoints `ea27d647` and `779b958`.
It returned three findings. Stage 2 accepts all three as the one permitted
newly exposed batch directly required to make the owner-authorized terminal
meaning executable:

- **FINAL-1 (High):** Terminal removal lacked an archive-safe route for the
  eight `ADDED` deltas. Removal now returns through originating Change Review;
  after verification, the pre-authorized route uses Change Update and stable
  Plan Review to withdraw the deltas and add `skip_specs: true` before
  acceptance or archive.
- **FINAL-2 (High):** Two replacement slots were an undefined retry escape.
  They now permit only one complete pair after a proved condition-independent
  pre-task harness failure decided before output inspection or scoring. Both
  conditions rerun, the failed pair remains outside the accepted denominator,
  and coverage, treatment, safety, packet, scoring, timeout, and result
  failures are nonreplaceable.
- **FINAL-3 (Medium):** Current-work observations and documentation/Fresh
  Reader evidence were bound to the old model identity. Tasks 6.20 and 7.9 now
  require fresh current-packet observations and affected documentation/Fresh
  Reader proof after the corrected identity freezes.

These corrections preserve the exact 36-call ceiling, lifecycle non-ownership,
Human Acceptance, standalone scope, and no-further-revision terminal rule.
They add two pending tasks, bringing progress to 77/86. No second newly exposed
batch is available after this verification return.

### Final verification result

Context-integrated Verification confirms FINAL-1 through FINAL-3 are resolved.
The terminal failure route cannot archive requirements for an absent
capability; replacement eligibility is result-blind, pair-complete, and
restricted to a proved condition-independent pre-task harness fault; and all
model-identity-dependent current-work and reader evidence is reopened. The
call arithmetic remains exact at 20 invalidated + 14 planned + at most 2 paired
replacement calls = 36 cumulative. No live plan text offers another bounded
revision after this run.

OpenSpec reports a complete Apply-ready plan with 77/86 tasks and exactly nine
pending. Strict validation passes for the active change and all 16 accepted
specifications. The eight `ADDED` requirements have no accepted counterpart,
so absent `skip_specs` remains correct unless terminal removal later activates
the pre-authorized withdrawal route. Six focused planning/evidence tests and
`git diff --check` pass. Human Acceptance remains pending. The plan is stable
and returns under inherited execution authority to Change Execute, then the
originating Change Review; no implementation, evaluation call, acceptance,
removal, completion, archive, push, or publication is inferred by this review.

## Terminal delta-withdrawal correction

Originating Change Review verified the complete terminal removal at execute
checkpoint `6cf390a`. That verification activated the owner-authorized FINAL-1
correction: withdraw all eight `ADDED` requirements and add `skip_specs: true`
before acceptance or archive. The prior classification was behavior-changing
with eight deltas; the corrected classification is behavior-preserving because
the experiment's implementation and guidance are absent and no accepted
behavior may be synchronized from the failed experiment.

Change Update deletes only the existing delta specification and adds the
classification marker to existing change metadata. It preserves the standalone
historical objective, terminal-failure decision, sanitized evidence, three
truthfully incomplete positive-path tasks, no-further-revision boundary, and
all blocks on acceptance, completion, archive, push, and publication. The
correction returns automatically to bounded Plan Review, then to the
originating Change Review after stability; no implementation remediation is
required for the already-verified removal.
