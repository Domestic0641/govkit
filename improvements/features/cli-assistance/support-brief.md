# Evidence-led CLI assistance support brief

## Decision this proposal supports

The question is not which CLI roadmap to execute. It is which, if any, small
CLI capability has enough evidence to deserve an experiment, whether that
experiment produces measurable value, and what its result implies for the
remaining candidates.

The eventual solution is emergent. A verified-facts command, instruction
navigator, deterministic check, portable handoff, integrated packet, or
general compiler is a hypothesis until evidence supports it. None is a
mandatory stage and no result promotes itself into later scope.

## Current evidence and limitations

Start with durable artifacts rather than session records or new collection
machinery. The existing corpus can establish recurring commands, factual
packet assembly, correction loops, findings, checkpoint complexity, and the
boundary between deterministic work and judgment.

A bounded retrospective of six completed changes found repeated establishment
of target or scope, review baseline, source and delivery checkpoints, OpenSpec
state, changed paths, evidence dependencies, validation, and diff integrity.
The current Governance and skill architecture also requires agents to select
among conditional shared-rule links before they can apply those rules.

The same evidence demonstrates why assistance must remain bounded. Material
corrections in the sample required judgment about plan meaning, architecture,
proof validity, documentation purpose, and test coupling. Deterministic
assembly could expose those questions but could not decide them safely.

Artifacts do not establish actual reading sequence, context or token burden,
elapsed thinking time, private confusion, or the causal value of a proposed
tool. Use prospective observations and comparisons for those claims. Do not
mine raw transcripts, introduce continuous telemetry, or describe observable
workflow assessment as access to private reasoning.

## Treat every candidate as an evidence-gated hypothesis

Use this lifecycle independently for each candidate:

```text
Observed problem
      |
      v
Candidate hypothesis
      |
      v
Pre-implementation evidence and challenge
      |
      v
Owner decision: reject, observe, document, or experiment
      |
      v
Bounded experimental implementation
      |
      v
Post-implementation comparison and challenge
      |
      v
Retain, revise, replace, remove, or stop
      |
      v
Reassess every remaining candidate from residual evidence
```

Evidence informs each owner decision and never authorizes it. An experimental
implementation is not an accepted product capability merely because it
exists. One supported candidate neither proves nor authorizes another.

### Hypothesis record

Before selecting an experiment, record proportionally:

- candidate identity and claimed user or agent problem;
- direct evidence, recurrence, consequence, and counterexamples;
- proposed mechanism and why it could affect the problem;
- exact deterministic inputs, outputs, provenance, unknowns, and stops;
- judgment and authority explicitly retained outside the candidate;
- simpler documentation, upstream-command, or no-change alternatives;
- expected benefit, delivery and maintenance cost, risks, and reversibility;
- dependencies and possible value as a building block or proof of concept;
- baseline, primary measure, safety guardrails, fixtures, and evaluation plan;
- pre-implementation conclusion and owner decision; and
- after implementation, observed results, limitations, residual problem, and
  retain/revise/replace/remove recommendation.

Keep this information in the owning improvement, roadmap, change, or evidence
record. Do not create a separate automatic hypothesis state system.

## Pre-implementation evidence gate

A candidate is promising enough for a bounded experiment only when the
evidence addresses all of these questions proportionally.

### Problem and consequence

- Does the burden recur across independent workflows or represent one severe,
  directly reproducible failure?
- Does it materially affect reliability, owner intervention, context, time,
  portability, comprehension, or another named outcome?
- Is repeated work accidental, or is it a valuable freshness, safety, or
  authority boundary?

### Mechanism and deterministic boundary

- Is there a credible causal connection between the candidate and the observed
  burden?
- Can inputs, outputs, sources, ambiguity, and stop behavior be stated exactly?
- Which remaining decisions require agent judgment or owner authority?
- Could omission, stale facts, or false confidence make the result less safe?

### Alternatives and cost

- Could canonical documentation, better links, packet composition, or an
  existing OpenSpec or Git command solve the problem more simply?
- What implementation, test, compatibility, packaging, and ongoing
  maintenance cost would the candidate add?
- Is a project-local probe sufficient before changing the installed public
  `osgk` interface?

### Evaluation and sequence value

- Can primary benefit and safety regression be observed credibly?
- Does the candidate provide standalone value if no later work occurs?
- Is it a hard prerequisite, a cheaper probe of a shared assumption, a
  reusable component, or merely an aesthetically attractive foundation?
- Compared with other candidates, does evidence support doing it now?

Interest or architectural neatness is insufficient. For an ordinary candidate,
recurrence in at least three independent workflows is a useful initial gate;
one severe safety failure may justify a narrower experiment when reproducible.
Apply less evidence to a trivial reversible probe and more to public,
state-changing, or multi-phase machinery.

## Post-implementation evidence gate

Define the baseline, primary claim, measurements, guardrails, sample, and stop
conditions before implementation. Then evaluate:

### Correctness and safety

- Do safety-critical observed facts match the frozen repository ground truth?
- Are unknown and conflicting states reported rather than guessed?
- Are required sources, stops, and authority limitations preserved?
- Did the candidate introduce any false phase, approval, acceptance, scope, or
  eligibility claim?
- Does drift invalidate stale results?

### Primary benefit

Use measures appropriate to the hypothesis, such as:

- commands executed;
- files or sections manually located;
- irrelevant instructions loaded;
- context or tokens when the harness exposes them reliably;
- elapsed time when runs are comparable;
- owner fact restatements and interventions;
- incorrect or omitted facts and mandatory instructions;
- deterministic checks repeated manually;
- cold-resume success; or
- errors and correction loops attributable to the target burden.

Efficiency metrics must be paired with quality guardrails. Fewer sources or
shorter output is not an improvement if omissions or unsafe continuation rise.

### Practical and maintenance value

- Can a user or fresh agent understand and act on the result?
- Does the candidate work on representative real repository states rather than
  only ideal fixtures?
- What code, fixture, compatibility, support, and documentation burden did it
  introduce?
- Does it remain useful independently?
- Is the residual problem consequential enough to retain or extend it?

Use several comparable fixtures or prospective workflows for nondeterministic
agent behavior and preserve variation rather than selecting one favorable run.
A result may support project-local retention without supporting a distributed
product claim.

## Select sequence from evidence, not numbering

The current candidates form a possible graph:

```text
                         verified facts?
                       /        |        \
          instruction guide?  checks?  portable handoff?
                       \        |        /
                    integrated workflow packet?
                                |
                another workflow-specific slice?
                                |
                  general compiler/orchestration?
```

A question mark means the candidate may be rejected, skipped, combined, or
tested in another order. Re-evaluate the graph after every result.

Prefer one candidate before another only when evidence shows:

1. a hard input or safety dependency;
2. greater expected value relative to delivery and maintenance cost;
3. lower consequence, stronger reversibility, or easier recovery;
4. ability to test a risky shared mechanism cheaply;
5. reusable leverage that a later candidate demonstrably needs; or
6. a better measurement or proof-of-concept surface.

Distinguish a logical dependency from implementation convenience. A source
guide may be able to consume existing OpenSpec JSON without a new normalized
fact model. A portable handoff may deserve priority when cross-harness escape
is more consequential than general instruction discovery. Conversely, a
verified-fact substrate may come first when several candidates demonstrably
need exactly the same normalization.

Record the source evidence and trade-off for the selected order. Do not use an
unvalidated numeric score to disguise judgment.

## Candidate hypothesis details

### Verified facts

Hypothesis: a project-local read-only `inspect` view can reduce repeated target,
OpenSpec, artifact, task, checkpoint, path, and evidence reconstruction.

Pre-implementation evidence needs repeated reconstruction with material cost
or errors, exact recurring fields, and proof that direct upstream commands do
not already provide the usable result. Post-implementation evidence needs
exact agreement on safety-critical facts, truthful ambiguity, reduced manual
commands or lookups, and no authority or phase claims.

Potential building-block value comes from a stable sourced fact model used by
checks or handoffs. That relationship must be demonstrated rather than
assumed.

### Instruction discovery

Hypothesis: an explicit-action `guide` view can reduce missed, repeatedly
rediscovered, or excessive conditional instruction loading.

Begin with canonical paths and section anchors for one named action, not a
general policy compiler. The caller supplies the target and action. The result
names unconditional sources, conditional triggers, known relevant facts,
unresolved judgment questions, expected outputs, and mandatory stops.

Post-implementation evidence needs complete mandatory-source recall on the
fixture set, fewer irrelevant sources or repeated lookups, fewer procedural
omissions, and no duplicated or silently altered policy meaning.

### Deterministic checks

Hypothesis: a narrow `check` view can replace repeated command sequences whose
inputs and outcomes are exact.

Candidate checks include artifact existence, planning completeness, nested
task progress, validation, checkpoint identity, changed paths, dirty-tree
overlap facts, and required-record presence. Report each result as established,
not established, conflicting, unknown, or requiring judgment. Do not collapse
them into lifecycle eligibility or authorization.

Post-implementation evidence requires agreement with manual fixture ground
truth, no false established result for a safety-critical field, fewer repeated
commands, and visible underlying failures.

### Portable handoff and cold resumption

Hypothesis: a disposable, source-linked handoff can reduce owner restatement
and cross-session or cross-harness reconstruction failure without persistent
controller state.

The candidate may assemble target, checkpoint, changed paths, evidence index,
applicable source references, unresolved decisions, expected next action, and
unavailable capabilities. It does not create authority or a phase.

Post-implementation evidence requires a fresh context to reconstruct every
required field from repository evidence and explicit owner input, no dependence
on hidden conversation state, fewer restatements, and correct safe stops.

### Integrated Execute-to-Review packet

Hypothesis: composing proved fact, guide, check, or handoff capabilities into
one explicit Execute-to-Review packet produces additional value over invoking
them separately.

Test this only when residual coordination burden remains and the integration
has a distinct measurable claim. Evidence must show fewer missed gates,
repeated operations, or owner corrections without reducing substantive review
quality or obscuring component failures.

### Another workflow and a general compiler

Support another workflow only when its own burden recurs and the earlier
candidate leaves a credible reusable boundary. Do not generalize after one
slice merely because a generic design is imaginable.

A compiler, stable rule interface, or general orchestration layer becomes a
candidate only after at least two or three useful implementations expose
stable duplication or maintenance cost. Its experiment must show that
generalization reduces that cost without omitting rules, duplicating authority,
or increasing authoring and compatibility burden.

## Initial evidence protocol

### Artifact retrospective

Select six recent completed changes spanning simple and complex work,
successful and corrected or stopped paths, and several lifecycle positions.
Read only their relevant `plan-review.md`, `findings.md`, `evidence.md`,
`tasks.md`, and Git history. Classify observed activity as deterministic
discovery, necessary judgment, valuable safety or authority work, accidental
repetition, or error/rework/owner intervention.

For each pattern, preserve exact sources, recurrence, consequence,
counterexamples, causal limitation, deterministic inputs and outputs, simpler
documentation alternative, smallest candidate response, and uncertainty.

### Antagonistic challenge

Before recommending an experiment, test selection bias, historical governance
changes, valuable repetition, missing counterexamples, weak causality,
documentation as a smaller remedy, and the risk of hiding or duplicating
judgment. Reject a candidate whose inputs, outputs, provenance, stop behavior,
and authority boundary cannot be stated.

### Prospective shadow observations

Observe the next three to five applicable governed workflows only after each
owning workflow reaches its clean checkpoint. Describe what one candidate
could have assembled deterministically from observable commands, artifacts,
and repository facts. Separate judgment and safety work, record
counterexamples, and compare with the hypothesis. The observation grants no
control or mutation.

Preserve a shadow card only through a separately approved Improvement Capture;
do not add evidence dirt to an active lifecycle checkpoint.

### Select one experiment

Synthesize retrospective and prospective evidence for each candidate. Compare
problem strength, mechanism, alternatives, expected benefit, cost, risk,
reversibility, testability, dependency, and proof-of-concept value. Recommend
one smallest candidate, documentation improvement, further observation, or no
action. Define its post-implementation evaluation before requesting roadmap or
change adoption.

## Mutation and larger-system boundary

Read-only evidence never establishes checkpoint mutation. Any later
state-changing candidate requires its own evidence and authority. A checkpoint
experiment would need an exact preview bound to parent, tree, status, paths,
and message; drift invalidation; unrelated-dirt exclusion; contained Git
behavior; postcondition verification; safe handling of published or depended-on
commits; and proved recovery.

Persistent hidden lifecycle state, automatic phase activation, inferred
authority or acceptance, automatic proposal creation, roadmap promotion,
generic self-evaluation, and policy judgment remain excluded. A controller,
fast workflow, worker system, or public multi-phase platform requires
substantially different residual evidence.

## Reconsideration conditions

Revisit this proposal when:

- documentation or an upstream OpenSpec feature removes the observed burden;
- prospective evidence contradicts the retrospective;
- a candidate cannot be measured without disproportionate telemetry;
- safe ambiguity handling makes a candidate unhelpful;
- maintenance cost exceeds observed benefit;
- cross-harness work makes portable handoff more consequential than the
  current candidate; or
- repeated successful slices reveal a stable generalization opportunity.

Stopping with documentation, one small retained helper, or no CLI change is a
successful evidence-led result.
