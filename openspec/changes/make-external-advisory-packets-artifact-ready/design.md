## Context

See [proposal.md](proposal.md) for the observed outcome-substitution failure.
The existing external-advisory mechanism already provides equal external-first
and governed-agent-first entry, observable packet qualification, non-repetition,
and proportional source preservation. The remaining architectural defect is
canonical ownership: external-advisory semantics, generic Git transfer,
harness placement, and review composition currently meet in one oversized
Operations section.

The corrected source at [external-advisory.md](external-advisory.md) is retained
in full because this change itself shows that a concise but materially wrong
translation can destroy useful reasoning. It remains noncanonical support.

## Goals / Non-Goals

**Goals:**

- Let external advisory work reach the boundary of what the external advisory agent
  genuinely cannot know.
- Make workflow-native artifact or correction realization completed prior work
  after applicability and local-gap qualification.
- Limit local reopening to conclusions affected by a contradictory host fact.
- Keep common rules centralized and workflow specializations thin.
- Give advisory semantics one focused standard while keeping generic transfer,
  harness placement, and review composition with their specialist owners.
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

External Advisory owns the shared rule. For each material question, an external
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

External Advisory extends the existing non-repetition rule: after observable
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

### 5. Separate advisory semantics from transfer mechanics

External Advisory owns purpose, route selection, outbound assignment,
advisory performance, return transport, host validation, adoption, and source
preservation. Operations owns generic checkpoint, publication, exact-state
transfer, and recovery mechanics. Harness Workspaces owns supported session
and workspace placement. Review & Response owns external Stage 1 composition,
Stage 2 fidelity, disposition, owner briefing, routing, and acceptance.

Change Initiate, Plan Review, Change Review, Improvement Capture, and Roadmap
Develop retain only their local consequence and authority boundary. Change
Update retains only the prior-work consequence needed for an accepted
correction packet.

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

### 8. Use one advisory lifecycle and preserve realization across gates

External Advisory is organized around purpose and route selection, outbound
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

Operations' generic exact-state handoff first chooses supported same-environment
transfer, shared local repository/workspace transfer, or separately authorized
remote publication. Its existing six-step publication algorithm moves to that
generic section. External Advisory links to it without duplicating Git
mechanics.

## Documentation Plan

- **External Advisory — `.openspec-kit/standards/external-advisory.md`:** Owners,
  external advisory agents, and receiving governed agents need one short,
  lifecycle-ordered semantic owner. **Action: CREATE** it for purpose, routes,
  assignment, advisory work, return transport, host validation, adoption, and
  source preservation. Proof is owner-readable inspection, link validation,
  Automated Evidence 2, and Human Acceptance 1.
- **Operations — `.openspec-kit/standards/operations-and-handoffs.md`:** Agents
  and environments need one generic exact-state transfer procedure. **Action:
  UPDATE** by replacing advisory semantics with a short pointer, expanding the
  handoff choices, and moving the publication algorithm under generic transfer.
- **Harness Workspaces — `.openspec-kit/standards/harness-workspaces.md`:**
  Harness users need placement and supported-transfer ownership to remain
  explicit. **Action: UPDATE REFERENCES ONLY** where necessary; do not move
  Codex, Pi, or Paseo mechanics.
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
- **Navigation and owner guidance — `AGENTS.md`,
  `.openspec-kit/templates/agents-block.md`, `.openspec-kit/README.md`, and
  `.openspec-kit/docs/getting-started.md`:** Readers need the new semantic owner
  and its distinction from Operations mechanics. **Action: UPDATE** links and
  short descriptions without copying the standard.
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
- **Planning & Exploration and Change Update:** Writers need only the
  confirmation-to-realization bridge and accepted-prior-work consequence.
  **Action: UPDATE MINIMALLY** without reproducing the advisory lifecycle.

The complete advisory explanation moves to External Advisory; Operations and
Review & Response retain only their distinct mechanics. The packet template
prompts the result, and five skills retain only local invocation, consequence,
authority, and stop information. Apply the same-context rewrite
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
- **Common behavior could drift across consumers** → Put advisory semantics in
  External Advisory and review composition in Review & Response, with thin
  linked skill consequences.
- **Canonical concision could repeat the original loss** → Preserve the
  complete source when condensation would make substantial reasoning expensive
  to reconstruct.

## Migration Plan

Change Execute moves advisory semantics from Operations to the new standard,
updates consumers and navigation, and preserves historical records. No
compatibility link to the retired Operations anchor is needed because current
consumers change in the same delivery. Existing packets remain readable; no
runtime, data, schema, or repository migration is required. Rollback uses an
ordinary future versioned correction, never history rewrite.
