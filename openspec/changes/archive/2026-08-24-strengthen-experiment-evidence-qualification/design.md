## Context

See [proposal.md](proposal.md) for the problem and approved outcome. The shared
method already requires known answers and a check of the real scored route. The
observed experiment still passed readiness with three gaps:

- the meaning and source of one decision-critical measure were not carried
  faithfully into its recorded values;
- only one nested response boundary was fully qualified; and
- the executable scorer did not implement the complete frozen comparison.

The earlier readiness change already placed the full reusable method in
`.openspec-kit/standards/testing-and-evidence.md`, with experiment selection in
`research-and-decisions.md` and small duties in four lifecycle skills. This
change must strengthen that design without creating another method or a common
experiment platform.

The source repository distributes the shared standards and walkthrough from
`.openspec-kit/` and Governance Kit skills directly from
`.agents/skills/osgk-*/` through an include-only payload. There is no
`.openspec-kit/skills/` source mirror. Maintenance fixtures and change evidence
remain outside the payload.

## Goals / Non-Goals

**Goals:**

- Make the meaning and usefulness of important measures clear before an
  experiment is selected or built.
- Make the complete path from response to final result checkable with
  independent answers.
- Keep enough safe provenance to verify calculated values.
- Put prerequisite and recovery stops at the lifecycle step where they can
  prevent wasted or misleading work.
- Keep one canonical shared method and thin lifecycle consumers.

**Non-Goals:**

- A shared runner, response schema, telemetry system, scorer, database, or
  transcript store.
- A fixed measure set, fault count, test count, or recovery budget.
- Repairing, rescoring, or deciding the replacement disposition of an earlier
  experiment.
- Changing upstream-generated `openspec-*` skills.
- Starting an experiment, implementing this plan, or publishing a result.

## Decisions

### 1. Define a small measurement contract before apparatus details

At the experiment-value gate, each decision-critical measure will state its
decision link, meaning, unit, observation boundary, candidate authoritative
source, derivation, ambiguity handling, and at least one plausible result that
would change action. Apparatus-specific detail may remain a named readiness
prerequisite.

This catches measures that cannot answer the practical question without
forcing early design of the runner.

**Alternative considered:** Leave measure definition entirely to readiness.
That would allow the value gate to select an experiment whose available
measure cannot distinguish any useful outcome.

### 2. Keep the complete method in the testing and evidence standard

`research-and-decisions.md` will own the short selection-stage measurement
gate and handoff. `testing-and-evidence.md` will remain the one complete owner
for post-selection readiness, evidence-path qualification, provenance,
runtime-setting claims, terminal results, and recovery.

Change Initiate, Plan Review, Change Execute, and Change Review will state only
their timing, local check, and stop or correction route. Their source files are
the directly distributed skill payload; no second copy will be created.

**Alternative considered:** Put a complete checklist in every lifecycle skill.
That would duplicate policy and allow the same contract to drift between
planning, execution, and review.

### 3. Require an explicit map, not a universal schema or platform

Each project will map its own response fields, measures, terminal criteria,
comparison rules, and admission rule to the actual validator, optional
adapter, derivation, scorer, and summary path. Independent known answers will
cover only applicable success and failure behavior.

The implementation tests will use the existing maintenance-only experiment
fixture or the smallest extension of it. They will not expose a supported
runner, API, command, or reusable telemetry layer.

**Alternative considered:** Standardize one response schema and scorer. One
local experiment does not justify that cost or constrain the different claims
future projects may test.

### 4. Preserve safe raw-to-derived provenance

For each decision-critical derived value, the record will keep the smallest
safe authoritative observation, its source class, and an inspectable
calculation. When privacy prevents that detail, the record will keep a safe
aggregate and an honest limitation.

This is a claim-relative trace, not a transcript-retention rule. Credentials,
private paths, personal data, unrelated logs, and unnecessary model content
remain excluded.

**Alternative considered:** Trust only the final ledger after qualification.
That would make a faulty conversion indistinguishable from a real observation
and repeat the failure that motivated this change.

### 5. Treat runtime configuration as three separate facts

Records will distinguish what the caller requested, what the harness selected,
and what the environment independently exposed as actual. If actual settings
are unavailable, the result records a limitation unless the frozen claim
depends on those settings. A dependent claim stops instead of treating a
requested or selected value as verified.

**Alternative considered:** Always require actual model identity. Some
harnesses cannot expose it, and many claims do not depend on it. A universal
hard gate would block useful evidence without improving its claim.

### 6. Separate pre-build and pre-score prerequisites

The plan will identify which facts must exist before apparatus implementation
and which checks must pass only before scored dispatch. Change Execute will
verify the first set before building and the second before scoring.

This avoids discovering a cost or feasibility stop after implementation while
keeping route checks close to the finalized apparatus.

**Alternative considered:** Put every prerequisite immediately before scoring.
That is too late for facts whose purpose is to decide whether building the
apparatus is worthwhile.

### 7. Keep scoring authority inside the qualified path

A manual review may inspect evidence and find defects, but it cannot supply an
experiment score using rules the checked executable path omitted. Review will
reject that comparison and preserve any narrower valid component or generation
evidence.

A historical comparison defect is routed through a separately authorized
owning workflow. This change neither rewrites nor rescores a preserved
generation.

**Alternative considered:** Allow manual terminal scoring when the protocol is
clear. That keeps the protocol readable but does not prove that the actual
response data, derivation, and all decision rules were applied consistently.

### 8. Make recovery optional and exact for each approved failure

A plan may authorize no successor at all. If it authorizes recovery, each
eligible failure will be paired with its permitted repair, repeated checks,
successor and cumulative limits, unchanged decisions, and terminal stop.

Semantic, response-contract or serialization, measurement or telemetry,
containment or safety, prerequisite, and unresolved failures are useful
examples for planning, not a required universal taxonomy. A formatting repair
may remain a bounded technical successor. Safety failure, unresolved cause, or
a change to measurement meaning, claim, permissions, containment, or material
risk requires a new owner decision and reviewed plan.

**Alternative considered:** Require every failure to fit one fixed taxonomy
and budget. The categories overlap, some are always terminal, and a simple
experiment may need no recovery machinery at all.

### 9. Sequence overlapping execution

The active `make-planning-artifacts-owner-readable` change may edit Change
Initiate and Plan Review. This plan may complete review now, but execution must
not run concurrently with it. The owner-readability change is the default
predecessor because its complete plan already exists. Before execution, re-read
its accepted result and integrate against that base. A material conflict
returns through Change Update and Plan Review.

## Documentation Plan

### Experiment selection and shared readiness method

- **Scope element:** Measurement usefulness, evidence-path qualification,
  provenance, runtime settings, prerequisite timing, and fault-specific
  recovery.
- **Audience and lasting need:** Agents selecting, planning, running, and
  reviewing project experiments need one accurate reusable rule.
- **Document and action:** `UPDATE`
  `.openspec-kit/standards/research-and-decisions.md` for the short selection
  gate and `.openspec-kit/standards/testing-and-evidence.md` for the complete
  readiness method.
- **References to update:** The installed walkthrough and four lifecycle skill
  links or local duties.
- **Proof:** Canonical-owner and thin-consumer inspection, focused fixtures,
  link checks, distribution checks, and strict OpenSpec validation.

### Lifecycle duties

- **Scope element:** Initiation, plan review, execution, and change review
  enforce the shared method at their existing boundaries.
- **Audience and lasting need:** Governance Kit agents need the local check and
  stop or route without a copy of the full method.
- **Document and action:** `UPDATE` the four `.agents/skills/osgk-*/SKILL.md`
  files that own those steps; these files distribute directly and have no
  `.openspec-kit/skills/` copies.
- **References to update:** Keep direct links to the canonical testing method;
  update no generated `openspec-*` skill.
- **Proof:** Direct-payload projection, focused lifecycle tests, and
  prohibited-path inspection proving no second mirror or generated-skill edit.

### Installed owner walkthrough

- **Scope element:** A plain example connects a useful measure, raw
  observation, derived value, executable comparison, runtime limitation, and
  recovery stop.
- **Audience and lasting need:** Owners need to understand what evidence they
  are approving and why an unchecked manual result is rejected.
- **Document and action:** `UPDATE`
  `.openspec-kit/docs/experiment-readiness.md` and only the smallest entry-point
  link correction if inspection proves one necessary.
- **References to update:** Preserve the existing README route and do not add a
  second guide.
- **Proof:** In-context writing review, link checks, and the documentation
  standard's conditional Fresh Reader decision after the guide is stable.

### Delivery evidence

- **Scope element:** Commands, fixture results, affected paths, limitations,
  review result, and pending human acceptance.
- **Audience and lasting need:** Reviewers and the owner need an auditable
  record of what implementation proved.
- **Document and action:** `ADD` change-local `evidence.md` during execution.
- **References to update:** Keep Automated Evidence 1–3 and Human Acceptance 1
  identities stable.
- **Proof:** Change Review inspection against the plan and actual commands.

## Risks / Trade-offs

- **The map becomes a long checklist** → Keep every field tied to a
  decision-critical measure or important risk and test a simple direct case.
- **Projects mistake provenance for transcript retention** → State the safe
  minimum and explicit privacy exclusions in the standard, guide, and tests.
- **Requested, selected, and actual settings are confused again** → Use these
  three labels consistently and test both limitation and stop cases.
- **Fixtures duplicate production decision logic** → Extend only the smallest
  maintenance example and define expected answers independently.
- **Structural checks are overstated as agent enforcement** → Limit automated
  claims to the written contract and representative fixture behavior and keep
  universal compliance as an explicit limitation.
- **Review appears to authorize historical rescoring** → Preserve the explicit
  boundary and route any historical disposition as a separate outcome.
- **The active owner-readability change edits the same skills** → Sequence
  execution, re-read the accepted predecessor, and route material conflict
  through Change Update.

## Migration Plan

1. Complete or otherwise resolve the active owner-readability change before
   editing overlapping lifecycle skills.
2. Update the two shared standards and implement the behavior covered by the
   six delta specifications; accepted specifications change only through the
   later governed OpenSpec archive route.
3. Update thin lifecycle guidance and keep distributed copies identical.
4. Update the installed walkthrough and maintenance-only fixtures and tests.
5. Run focused, distribution, link, OpenSpec, formatting, and full-project
   validation.
6. Apply the strengthened rule to new or materially revised experiment plans.
   Do not retroactively rewrite or rescore archived experiment generations.

Rollback is a normal revert of the standards, skills, walkthrough, fixtures,
tests, and specification changes. There is no stored-data, external-service,
or installed-project migration.
