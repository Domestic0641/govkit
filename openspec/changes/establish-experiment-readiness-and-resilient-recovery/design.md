## Context

See [proposal.md](proposal.md) for motivation. The accepted
`evidence-driven-exploration` capability decides whether an experiment is the
cheapest faithful evidence for a practical decision. It deliberately stops
before apparatus readiness. Two archived experiment traces show distinct
construct and production-path failures, including simplified canaries,
insufficient causal diagnostics, incomplete summary admission, containment and
redaction defects, and scored generations that could not support treatment
conclusions.

The Kit is include-only distributed. Shared standards and `osgk-*` skills are
installed; this source repository's tests, fixtures, roadmaps, OpenSpec state,
and change evidence are maintenance-only. The new contract must therefore be
portable guidance proved by a local representative apparatus, not an installed
experiment platform.

## Goals / Non-Goals

**Goals:**

- Place one complete proportional readiness and recovery method with a clear
  canonical owner and keep lifecycle consumers thin.
- Make the exact scored evidence path, not a simplified proxy, the apparatus
  qualification boundary.
- Preserve useful causal and lower-layer evidence without permitting an invalid
  generation to produce a treatment conclusion.
- Prove deterministic invariants and selected failure handling with a bounded
  maintenance-only apparatus and distribution-exclusion checks.

**Non-Goals:**

- A reusable runtime, command, service, state database, worker system, telemetry
  platform, universal apparatus, or mandatory fault catalog.
- A repair or rerun of either archived experiment, or Item 3's Git CLI subject.
- New data access, collection, dispatch, experimentation, or external-effect
  authority.
- Installing source-repository apparatus code, fixtures, injected faults, raw
  traces, or OpenSpec evidence into consumer projects.

## Decisions

### Extend the evidence method and testing guidance instead of adding a platform

`research-and-decisions.md` will retain the experiment-selection decision,
frozen claim and decision meaning, evidence-value limits, and the handoff of a
warranted experiment into readiness. `testing-and-evidence.md` will be the sole
owner of the complete post-selection readiness and recovery method: applicable
exact-path qualification, independent known answers, selected faults,
apparatus/generation identity, terminal and summary admission, privacy-safe
diagnostics, immutable-artifact quarantine, evidence-layer reporting, and
successor requalification. Research will link to that method without copying
it; lifecycle consumers will state only their local action and record.

This exact boundary uses existing semantic owners and distributes as ordinary guidance. A new
runtime or experiment framework was rejected because project apparatuses differ
and two failures do not demonstrate a stable shared implementation. Putting the
whole contract in lifecycle skills was rejected because it would drift and
obscure ownership. Splitting terminal, record, recovery, and successor rules
between both standards was rejected because those concerns interact within one
post-selection readiness method and would leave Apply to decide ownership.

### Use proportional qualification dimensions, not mandatory stages

The plan will express five possible dimensions—component qualification, exact
production-path qualification, an excluded pilot when live uncertainty remains,
seal/admission, and scored execution—but require only the smallest subset that
faithfully protects the selected claim and material failure paths. Every plan
must apply the enumerated exact-path components only when they are present and
decision-critical, and explain an omission or `not applicable` classification
when it could affect the claim, failure path, privacy, containment, or
interpretation. A simplified path qualifies only what it exercises; the plan
need not perform unrelated ceremony.

A fixed checklist was rejected because simple apparatuses may need only direct
checks, while privacy-sensitive or externally dependent work may need a pilot
and deeper containment proof. A universal maturity score was rejected because
passing one evidence layer cannot compensate for failure in another.

### Treat identity and terminal admission as behavioral invariants

The distributed contract will require explicit apparatus and generation
identity, assignment before dispatch, mutually exclusive terminal results, and
aggregate admission only from `complete`. It will describe one authoritative
transition record and writer as a simple credible design, while permitting an
equivalently exclusive project-specific mechanism.

If a defect has already emitted a premature aggregate, invalidation does not
delete or rewrite that scored-generation artifact. It quarantines the artifact
as immutable, explicitly inadmissible evidence and exposes only the bounded
terminal report. Summary admission and raw-artifact preservation are therefore
separate decisions.

Before scored dispatch, correction changes apparatus identity and repeats
invalidated qualification. After scored dispatch, the generation is immutable;
any repair becomes a separately reviewed and requalified successor. This makes
recovery inspectable without requiring one storage format or state-machine
implementation.

### Preserve causal diagnostics through a tested privacy boundary

Plans must identify the minimum structured stage, error class, and correlation
identity needed for recovery. Sanitization and redaction cover events, traces,
standard error, diagnostics, and final output. When a precise cause cannot be
retained safely, the result remains honestly bounded rather than weakening
privacy or inventing attribution.

Retaining complete raw model or environment output was rejected because it
creates unnecessary disclosure risk. Over-redaction that destroys the causal
class was also rejected because it makes recovery speculative.

### Permit finite recovery envelopes without retry-until-success behavior

An owner may approve a bounded sequence of technical-recovery generations in
the experiment plan. The envelope names eligible technical-invalid failures,
the maximum successor count, allowed repairs, affected requalification,
cumulative effort/time/privacy/safety limits, protected invariants, and terminal
stops. Each attempt has a new identity and an immutable predecessor.

The envelope never permits adjustment because a treatment result is
disappointing. It terminates when a repair changes the claim, comparison,
subjects, assignment, scoring meaning, permissions, privacy or containment,
material risk, cost ceiling, or another protected decision. This composes
Governance's existing ability to authorize an exact sequence with retained
gates; it creates no background loop or automatic lifecycle controller.

Requiring fresh approval after every predictable technical invalidity was
rejected as avoidable ceremony when failure classes and safe repairs can be
bounded in advance. Open-ended retries were rejected because they consume
unbounded effort and enable treatment-aware protocol drift.

### Keep the representative apparatus maintenance-only

Implementation will add the smallest repository-owned fixture-backed apparatus
needed to demonstrate exact-path qualification, selected fault handling,
exclusive state and summary admission, redaction, and immutable successor
behavior. It will live under existing maintenance test surfaces, not under
`.openspec-kit/` or `.agents/skills/`, and will not become a command or supported
consumer API.

Distribution tests will install the include-only payload into a canary and
assert that the apparatus, fixtures, fault definitions, raw diagnostics, and
OpenSpec evidence are absent. The distributed guidance may name behavioral
examples but cannot import or depend on maintenance assets.

### Integrate only the lifecycle owners that plan or assess experiments

Change Initiate records the readiness design and evidence boundaries. Plan
Review challenges them. Change Execute preserves the sealed identity, actual
diagnostics, and terminal result. Change Review assesses each evidence layer.
The accepted exploration contract gains only the handoff from experiment
selection to readiness.

Improvement Capture and Roadmap Develop do not gain readiness procedure: they
may decide that a future experiment is plausible, but readiness belongs to the
specific Apply-ready experiment plan. Governance continues to own authority;
the readiness method never grants collection, dispatch, external, or lifecycle
permission.

## Documentation Plan

### Canonical readiness method

- **Audience and lasting need:** Agents planning, running, and reviewing
  warranted experiments need one project-neutral readiness and recovery method.
- **Owner and location:** `.openspec-kit/standards/testing-and-evidence.md`;
  UPDATE as the sole owner of the complete post-selection readiness and
  recovery method. `.openspec-kit/standards/research-and-decisions.md`; UPDATE
  only the selection/claim/value handoff and direct link to that owner.
- **Related references:** Planning/exploration, architecture, operations,
  documentation, and the four lifecycle consumers.
- **Proof:** Focused structural and fixture-backed tests verify ownership,
  proportionality, authority boundaries, and absence of competing procedure.

### Lifecycle consumers

- **Audience and lasting need:** Agents invoking Change Initiate, Plan Review,
  Change Execute, or Change Review need the exact local action and record they
  own.
- **Owner and location:** The four corresponding
  `.agents/skills/osgk-*/SKILL.md` files; UPDATE with thin references and local
  duties only.
- **Proof:** Scenarios cover plan qualification, pre-score stops, invalid scored
  generations, successor identity, and layer-bounded review conclusions.

### Installed-user orientation

- **Audience and lasting need:** Owners need to understand that the Kit supplies
  a readiness contract, not an apparatus or experiment authority.
- **Owner and location:** `.openspec-kit/README.md` or one directly linked
  installed guide selected after neighborhood inspection; UPDATE with a concise
  plain-language, example-driven walkthrough covering the value gate,
  proportional qualification, finite recovery envelope, terminal meanings,
  maintenance-only apparatus boundary, authority, and “too much ceremony” stop.
  Root source documentation remains unchanged unless a direct link is needed.
- **Proof:** Documentation and link checks verify that an installed user can
  reach the complete walkthrough without reconstructing it from skills or
  specifications; the in-context writing review and applicable Fresh Reader
  evidence test comprehension and proportional-stop clarity.

### Maintenance apparatus and distribution exclusion

- **Audience and lasting need:** Maintainers need reproducible proof without
  exposing a project-specific implementation as installed product behavior.
- **Owner and location:** Existing `tests/` and this change's execution-owned
  `evidence.md`; ADD maintenance-only fixtures and results during execution.
  No apparatus asset may be added to `.openspec-kit/` or `.agents/skills/`.
- **Proof:** Focused tests and an empty-canary installation confirm the shared
  contract works structurally and every apparatus/fixture/evidence asset is
  absent from the payload.

## Risks / Trade-offs

- **[Guidance cannot enforce every project apparatus]** → Specify observable
  invariants and prove representative failure paths without claiming universal
  runtime enforcement.
- **[Readiness ceremony could exceed experiment value]** → Require the smallest
  faithful qualification and preserve Item 1's total-effort stop throughout
  planning and review.
- **[Diagnostics may be safe but too weak for recovery]** → Qualify redaction
  against known causal classes and report unresolved attribution honestly when
  privacy prevents more detail.
- **[Representative tests may be mistaken for installed infrastructure]** →
  Keep them outside the include list, name their maintenance-only status in all
  planning surfaces, and test the resulting consumer payload directly.
- **[A lower-layer pass may be overstated]** → Require separate construct,
  component, apparatus, execution, containment, and treatment conclusions in
  execution and review records.
