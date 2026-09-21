## Context

See [proposal.md](proposal.md) for the observed outcome-substitution failure.
The existing external-advisory mechanism already provides equal external-first
and governed-agent-first entry, observable packet qualification, non-repetition,
and proportional source preservation. The missing architectural boundary is
between externally completed reasoning and the host-local facts a receiving
agent must still verify, together with an enforceable fidelity rule for
materializing the result into workflow-native artifacts.

The corrected source at [external-advisory.md](external-advisory.md) is retained
in full because this change itself shows that a concise but materially wrong
translation can destroy useful reasoning. It remains noncanonical support.

## Goals / Non-Goals

**Goals:**

- Let external advisory work reach the boundary of what the external agent
  genuinely cannot know.
- Make workflow-native artifact or correction realization completed prior work
  after applicability and local-gap qualification.
- Limit local reopening to conclusions affected by a contradictory host fact.
- Keep common rules centralized and workflow specializations thin.
- Preserve useful source reasoning without overloading canonical artifacts.

**Non-Goals:**

- No typed packet or validation schema, universal artifact fields, registry,
  database, parser, importer, storage convention, completeness matrix,
  semantic-diff mechanism, fidelity score, or transcript system.
- No automatic external invocation, model policy, API orchestration, CLI
  dispatcher, agent router, automatic acceptance, new phase, or sixth workflow.
- No redesign of roadmap, review, improvement, or OpenSpec governance.
- No implementation or history rewrite during planning.

## Decisions

### 1. External work reaches the host-validation boundary

Operations owns the shared rule. For each material question, an external
advisor completes the reasoning when owner direction, the inspected checkpoint,
accepted specifications, OSGK standards, repository-visible evidence, and
proportionate available external evidence can establish it. The advisor does
not defer supportable reasoning merely because another agent owns writes.

The local receiving agent checks genuinely unavailable or current host facts,
such as unpublished or dirty state, live branch/worktree placement, private or
generated files, installed OpenSpec version, schema-reported paths,
runtime/platform behavior, credentials, executable test capability, unavailable
current configuration, or material drift after the external checkpoint. This
is a gap check, not a second cognitive review.

The rejected alternative is generic “validate locally” language. It permits
architecture, alternatives, scope, requirements, tasks, evidence, and
correction design to be reopened even when already supportably resolved.

### 2. Keep one free-form packet and add native-realization guidance

The existing Workflow result remains free-form. The packet template may add a
small `Receiving-agent realization` prompt telling the advisor to identify
native target artifacts or correction surfaces and provide settled substance
for faithful materialization. Each owning workflow defines what realization
means locally; universal proposal, design, task, spec, or finding fields are
not required.

A typed schema was rejected because workflows need different substantive
outputs and no machine-ingestion outcome is authorized.

### 3. Applicable realization is completed prior work

Operations extends the existing non-repetition rule: after observable
applicability and current/local gap checks pass, applicable artifact or
correction realization is completed substantive work. A receiving agent may
adapt host-established mechanics—current paths, supported syntax, direct
ADDED-versus-MODIFIED classification, code locations, commands, tests, and
required formatting—but may not simplify away, broaden, replace, re-decompose,
or reinterpret settled substantive meaning merely during canonical translation.

A substantive contradiction reopens only dependent material. Unaffected
advisory content remains settled. A consequential choice not controlled by
existing rules or owner direction returns through the owning workflow.

### 4. Consequential host checks carry dependency information

An external result states, proportionately and in ordinary language, the exact
unknown fact, why it is unavailable, the dependent conclusion, the expected
result where supportable, what remains settled if confirmed, and exactly what
reopens if contradicted. No validation matrix or new schema is warranted.

### 5. Shared method and thin workflow specialization

Operations owns host-validation and receiving-fidelity behavior. Review &
Response owns the common rule allowing proportionate correction/remediation
realization, affected and preserved surfaces, evidence consequences, and
host-validation dependencies in external Stage 1 findings. Change Initiate,
Plan Review, Change Review, Improvement Capture, and Roadmap Develop retain only
their local consequence and authority boundary.

This avoids duplicated method text while preserving the semantic ownership of
each workflow skill.

### 6. Workflow-specific realization

- Change Initiate external work may develop detailed proposal, design,
  requirement/scenario, task, evidence, documentation, and support substance.
  Local admission, schema resolution, accepted-spec comparison, roadmap and
  improvement effects, protected-meaning admission, writes, validation,
  checkpointing, and Plan Review handoff remain local.
- Plan Review external findings are correction-ready where supportable, while
  Stage 2 retains disposition, authority, routing, records, and stability.
- Change Review external findings are remediation-ready and distinguish an
  adequate-plan implementation defect from plan, evidence, complexity, or
  possible roadmap-layer defects without claiming routing authority.
- Improvement Capture may receive a substantively complete candidate proposal
  specification but preserves the prohibition on reproducing a complete final
  canonical packet before capture approval.
- Roadmap Develop applies the same boundary and fidelity rules to objective,
  structure, sequence, dependencies, boundaries, next states, and review
  corrections without redesigning roadmap governance.

### 7. Preserve source reasoning proportionately and remain model-neutral

Canonical artifacts preserve material conclusions, rationale, evidence,
assumptions, alternatives, trade-offs, boundaries, deferrals, limitations,
owner decisions, dependencies, revisit conditions, and artifact/task
consequences without copying wording mechanically. When concise canonical
artifacts cannot preserve substantial reusable reasoning, the existing
workflow-appropriate support boundary retains the complete curated,
attributed, checkpoint-bound, noncanonical packet.

Roles are described by responsibility, never by model brand or rank.

### 8. Use one lifecycle contract and preserve realization across gates

Operations is organized around purpose and route selection, outbound
assignment, advisory performance, returned work, applicability and host
validation, adoption of validated substance, and source preservation. It uses
`external advisory agent` as the single actor name. The whole-response,
start/end-delimited handoff remains specific to the Passio Mobile outbound
transport. One returned work packet remains ordinary Markdown; an assignment
requesting several independent packets may receive separate copy-pastable
Markdown code blocks with minimal surrounding text.

Host validation includes the least elaborate faithful fact, command, smoke,
integration, generated-artifact, runtime, or visual observation that can
materially change the result. A concise protected-meaning confirmation does
not replace validated detailed realization. Writers consume confirmed meaning,
validated realization, host results, and explicit divergences together.

Review & Response carries external Stage 1 realization into Stage 2. Accepted
realization remains part of the result unless Stage 2 explicitly rejects,
narrows, or supersedes it and records the evidence consequence. Change Update
consumes that accepted realization as prior work and adapts only current
OpenSpec mechanics, confirmed meaning, host results, and explicit Stage 2
divergences. Workflow skills retain only their local admission, write,
validation, review, checkpoint, and lifecycle consequences.

## Documentation Plan

- **Operations — `.openspec-kit/standards/operations-and-handoffs.md`:**
  External advisors and presiding governed agents need one shared
  host-validation and receiving-fidelity contract. **Action: UPDATE** the
  canonical owner with completed-prior-work realization, mechanical adaptation,
  affected-only reopening, and dependency-aware host checks. Workflow skills
  retain only their local consequence and link to this owner. Proof is direct
  ownership and documentation review plus Automated Evidence 2 and Human
  Acceptance 1.
- **Review & Response — `.openspec-kit/standards/review-and-response.md`:**
  Review workflows need one common rule for proportionate correction and
  remediation realization without transferring Stage 2. **Action: UPDATE.**
  Roadmap Develop Review, Plan Review, and Change Review retain only their
  workflow-local behavior. Proof is direct ownership and duplication review
  plus the `governed-review`, `plan-review`, and `change-review` deltas.
- **External packet template —
  `.openspec-kit/docs/templates/external-governed-work-packet.md`:** External
  advisors need a small prompt for useful receiving-agent realization without
  a typed schema. **Action: UPDATE** with the free-form prompt and remove
  rejected presentation-only behavior wherever no corrected requirement
  independently needs it. Consumers receive no universal workflow-specific
  field inventory. Proof is direct template inspection and Human Acceptance 1.
- **Change Initiate skill — `.agents/skills/osgk-change-initiate/SKILL.md`:**
  External and presiding planning roles need the workflow-specific
  artifact-realization consequence. **Action: UPDATE** while retaining local
  admission, comparison, writes, validation, checkpointing, and handoff. Proof
  is the `change-initiation` delta and Human Acceptance 1.
- **Plan Review skill — `.agents/skills/osgk-plan-review/SKILL.md`:** External
  and presiding reviewers need the local correction-ready consequence.
  **Action: UPDATE** without copying the shared method or transferring Stage 2.
  Proof is the `plan-review` delta and direct documentation review.
- **Change Review skill — `.agents/skills/osgk-change-review/SKILL.md`:**
  External and presiding reviewers need the local remediation-ready
  consequence. **Action: UPDATE** without copying the shared method or
  transferring Stage 2. Proof is the `change-review` delta and direct review.
- **Improvement Capture skill —
  `.agents/skills/osgk-improvement-capture/SKILL.md`:** External proposal
  development and local capture need the complete-substance versus approval
  distinction. **Action: UPDATE** while preserving approval before the complete
  final canonical packet is reproduced or written. Proof is the
  `improvement-reporting` delta and direct review.
- **Roadmap Develop skill — `.agents/skills/osgk-roadmap-develop/SKILL.md`:**
  External roadmap development or review and the presiding workflow need
  faithful realization without changed roadmap authority. **Action: UPDATE.**
  Proof is the `roadmap-development` delta and direct review.
- **Owner-facing Getting Started or equivalent guidance:** Owners need the
  corrected division of responsibility only if current instructions would
  otherwise misstate or obscure it. **Action: NONE** unless delivery inspection
  demonstrates that gap. If an update becomes necessary, execution must first
  name the exact file, reader need, relationship to the canonical owners, and
  proof.

The complete shared explanations remain in Operations and Review & Response;
the packet template prompts the external result; and the five skills retain
only local invocation, consequence, authority, and stop information. No new
documentation hierarchy or guide is warranted. Apply the same-context rewrite
to materially revised durable guidance and use current distribution machinery
rather than manufacturing mirrors. Tasks 2 through 7 implement these actions;
Tasks 8.1 through 8.3 prepare structural and qualitative proof, and Task 8.4
prepares the real-use observation.

## Risks / Trade-offs

- **Fidelity wording could suppress necessary current checks** → Keep
  observable applicability and host-gap qualification explicit, and reopen a
  conclusion when a named current fact contradicts it.
- **“Mechanical” adaptation could conceal substantive redesign** → Name the
  allowed host-established categories and route consequential uncertainty back
  through the owning workflow.
- **Detailed external outputs could overload packets** → Keep the Workflow
  result free-form and proportional; the owning workflow, not a universal
  schema, determines useful detail.
- **Common behavior could drift across consumers** → Put common rules in
  Operations and Review & Response, with thin linked skill consequences.
- **Canonical concision could repeat the original loss** → Preserve the
  complete source when condensation would make substantial reasoning expensive
  to reconstruct.

## Migration Plan

Later Change Execute first compares delivery `950bad9c` with the stable
replacement plan and removes source behavior introduced solely for the rejected
save-verbatim Markdown presentation outcome. It must inspect Operations, the
packet template, and Getting Started and retain a piece only when the corrected
requirements independently justify it. This is a content-level reversal, not a
Git revert or history rewrite.

Execution then layers the corrected host-validation and realization-fidelity
behavior onto the reconciled source. Historical plan, delivery, findings, and
evidence records remain intact. The former automated evidence remains useful
only for the rejected delivery under its recorded conditions; its Human
Acceptance is void. Rollback of the corrected delivery uses ordinary future
versioned correction, not rewriting checkpoint history.
