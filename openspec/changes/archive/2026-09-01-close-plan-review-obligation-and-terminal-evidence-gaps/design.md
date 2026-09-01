## Context

See `proposal.md` for the approved outcome. The direct project evidence is the archived `experiment-static-governance-action-packet` review: stable Plan Review had accepted a plan with no Documentation Plan, no stable Evidence and Acceptance Plan, a recovery path called a “bounded apparatus correction” without the complete finite envelope, and a prerequisite summary that did not preserve later failure and waiver records.

The canonical rules already exist across the documentation and testing standards and accepted governed-work and Plan Review requirements. The defect is therefore in lifecycle-consumer enforcement and focused coverage, not in OpenSpec's artifact schema. The owner selected a standalone bug fix after being informed that the active deterministic-governance roadmap keeps this outcome separate from its task-contract work.

The adopted advisory packet is archived at `improvements/archive/2026-09-01-close-plan-review-obligation-and-terminal-evidence-gaps/`. It supports the diagnosis but does not replace this plan or its delta specifications.

Light external research supplied bounded analogy, not project authority:

- JSON Schema 2020-12 validation distinguishes property constraints from required-property presence. This supports explicit existence checks but does not justify extending OpenSpec's schema for Governance Kit semantic obligations. Source: JSON Schema Validation specification, <https://json-schema.org/draft/2020-12/json-schema-validation>, accessed 2026-09-01.
- AWS Step Functions documents “redrive” as restarting an unsuccessful workflow, and AWS durable-execution guidance treats retries through their repeated operational effect and idempotency risk. This supports effect-based recovery inspection but does not establish this project's finite-recovery contract. Sources: <https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html> and <https://docs.aws.amazon.com/durable-execution/patterns/best-practices/idempotency/>, accessed 2026-09-01.

Local accepted requirements, lifecycle records, and focused tests remain the controlling evidence. Reconsider the design if implementation inspection shows that one existing canonical helper already performs these semantic checks or that the proposed focused fixture would duplicate a stronger real lifecycle test.

## Goals / Non-Goals

**Goals:**

- Make mandatory planning-object checks explicit at both production and review boundaries so absence cannot pass through empty iteration.
- Give recovery aliases one effect-based route to the existing finite-recovery owner without introducing a second recovery policy.
- Require a truthful evidence chain from reused prerequisite claims to their authoritative terminal records and bounded later supplements.
- Protect these contracts with the smallest focused lifecycle-plan examples that reproduce the observed failure classes.
- Keep canonical ownership clear among shared standards, accepted requirements, lifecycle skills, and tests.

**Non-Goals:**

- No new phase, schema, artifact type, lifecycle database, general plan parser, prose linter, keyword-only validator, or automatic evidence judge.
- No adoption of bounded adaptive recovery, scored successors, or broader retry authority.
- No reinterpretation or mutation of archived historical plans or evidence.
- No roadmap mutation or change to OpenSpec runtime behavior.
- No requirement that every plan use identical prose or a fixed document template beyond existing canonical locations and stable-label policy.

## Decisions

### 1. Keep structural enforcement lifecycle-owned and the qualification report advisory

Change Initiate and Plan Review will inspect OpenSpec's schema-reported design and proposal paths directly under their existing lifecycle duties. Each consumer must verify exactly one Documentation Plan in design, exactly one Evidence and Acceptance Plan in the proposal, no misplaced duplicate object, readable content, and the required stable-label structure before checkpointing or stability. They retain semantic responsibility for completeness, sufficiency, and policy-compliant inapplicability.

The existing Governance Qualification report remains the accepted optional Level-1 advisory capability. This change does not add a `change-initiate.preflight` policy, modify its fact contract or generated projections, or make report execution or a report result a lifecycle gate. Focused tests protect the lifecycle instructions and representative structural cases without importing, extending, or promoting the report.

**Alternative considered:** Promote the report into mandatory lifecycle consumption. Rejected by the owner because the accepted `governance-action-qualification` capability explicitly retains advisory-only behavior and no promotion outcome is authorized here.

**Alternative considered:** Add a generalized plan validator. Rejected because it would be proof machinery disproportionate to the observed instruction-consumer defect and would duplicate agent judgment.

### 2. Put shared rules in standards and keep skills short

The planning standard owns the combined required-section check. The testing
standard owns recovery by effect and truthful reuse of earlier evidence.
Change Initiate and Plan Review link to those rules and state only when to run
them and what happens on failure. All new or revised instructions use short,
direct language and explain internal terms before relying on them.

### 3. Use bounded semantic inspection, not a universal parser

The lifecycle instructions will tell agents to identify recovery by operational effect: another attempt, changed setup, repaired route, replacement, continuation, redrive, or successor after failure or invalidity. Once identified, the existing testing standard remains the sole owner of the finite envelope.

Focused tests should use small representative lifecycle-plan passages or fixtures that vary terminology while preserving effect. They should assert required instruction/spec structure and representative classification outcomes only where the repository already has an appropriate test mechanism. They must not create a general natural-language parser or claim universal semantic enforcement.

**Alternative considered:** Match a controlled list of recovery keywords. Rejected because aliases and ordinary domain language can evade it while keyword presence does not prove operational completeness.

**Alternative considered:** Add a generalized plan validator. Rejected because it would be proof machinery disproportionate to the observed instruction-consumer defect and would duplicate agent judgment.

### 4. Reconcile a bounded evidence chain instead of selecting one favorable record

For every reused prerequisite claim, Change Initiate and Plan Review will use this bounded procedure:

1. Start from the prerequisite change explicitly cited by the current plan and read its canonical `evidence.md`.
2. Follow only directly linked `findings.md`, review records, completion or archive entries, and explicitly linked supplements that can change the cited claim.
3. Treat the terminal disposition in the authorized owning record as controlling unless another authorized owning record explicitly changes it. Chronology alone does not grant precedence.
4. Preserve each waiver with its exact effect and limitation, and each supplement only within its stated scope.
5. Record a current owner decision to proceed despite historical failure as separate authority; never rewrite the historical result.
6. Stop with an explicit limitation or blocker when required links, ownership, chronology, or precedence conflict or cannot be reconstructed.
7. Do not broaden into repository-wide historical search unless a concrete contradiction is already identified and can change the cited claim.

The plan summary must therefore preserve the terminal result, later directly linked review or acceptance, waiver meaning, completion/archive effect, bounded supplements, and separate current authority. A later supplement may add facts without replacing terminal disposition.

**Alternative considered:** Treat archive as the final successful state. Rejected because archive is a lifecycle transaction and can follow a waiver or preserved failure.

**Alternative considered:** Always use the chronologically latest file. Rejected because source ownership and claim scope matter; a later supplement may be intentionally narrower than the terminal disposition.

### 5. Match each proof claim to what its mechanism can observe

Add focused lifecycle-contract checks for canonical artifact placement, exact object count, stable-label shape, unreadable objects, missing objects, duplicates, and passing controls. Keep fixtures representative and do not turn them into production parsing logic.

Use focused static requirement, skill, link, and distribution checks for semantic duties. Representative passages should show that repair, correction, rerun, replacement, continuation, redrive, and successor effects all route to the canonical finite-recovery owner, and that terminal-evidence consumers state every step of the bounded lookup. These checks prove durable instructions and ownership, not that every future agent will interpret arbitrary prose correctly.

Use the ordinary Plan Review and Change Review records plus Human Acceptance 1 for bounded representative semantic observation: one aliased recovery scenario and one intermediate-versus-terminal evidence scenario. Explicitly record that these examples do not prove universal interpretation. Do not add a production classifier, generalized parser, or fake lifecycle engine merely to automate that claim.

**Alternative considered:** Instruction-only edits with no focused regression test. Rejected because deterministic structural behavior and durable consumer contracts are directly testable and the defect already survived explicit shared rules.

**Alternative considered:** Claim semantic behavior from static prose fixtures. Rejected because those fixtures can prove instruction presence and representative coverage only, not agent judgment.

**Alternative considered:** Build a broad fixture ecosystem or semantic helper. Rejected because it would either duplicate lifecycle judgment or prove only an artificial structured-input contract.

### 6. Preserve upstream and canonical responsibility boundaries

- **Upstream OpenSpec:** Continues to own schema artifacts, paths, status, planning completeness mechanics, validation, and archive behavior unchanged.
- **Documentation and testing standards:** Continue to own Documentation Plan content, Evidence and Acceptance Plan content, terminal-result semantics, waivers, and finite recovery.
- **Governed-work and Plan Review specifications:** Own the new observable lifecycle obligations in this change.
- **Change Initiate and Plan Review skills:** Add the smallest local checks and routing consequences.
- **Governance qualification:** Remains an unchanged optional Level-1 advisory report and is not a lifecycle gate or mandatory consumer dependency.
- **Focused tests:** Demonstrate deterministic qualification behavior and durable lifecycle contracts within stated observation limits, without becoming semantic production decision logic.

No evidenced upstream gap requires custom duplication. If implementation reveals that upstream status cannot expose a schema artifact, the skills should still inspect the schema-reported artifact paths rather than adding another artifact inventory.

## Risks / Trade-offs

- **[Semantic checks remain judgment-based]** → Separate deterministic qualification, static contract proof, bounded review observation, and later Human Acceptance; do not overclaim universal prose detection.
- **[Duplicated policy drifts between skills and standards]** → Keep complete content rules in the existing standards and add only lifecycle-local existence, effect-identification, and routing language.
- **[Legitimate inapplicability is rejected]** → Preserve explicit policy-compliant `not applicable` cases and require their rationale rather than ceremonial labels.
- **[Evidence history inspection becomes unbounded]** → Start from the cited change's `evidence.md`, follow only direct owning links and explicit supplements, and stop on unresolved ownership, chronology, link, or precedence conflict; broader search needs a concrete contradiction that can change the claim.
- **[Fixtures become brittle prose snapshots]** → Prefer representative semantic structure and stable requirement anchors; use exact-text assertions only for intentional canonical interfaces.
- **[A later supplement is mistaken for terminal replacement]** → Require the supplement's stated scope and authority to determine what it can change.

## Migration Plan

This is an instruction, requirement, and test correction with no data or deployment migration.

1. Update canonical accepted requirements through the planned delta specifications.
2. Update Change Initiate and Plan Review to perform their required schema-path and semantic checks directly while leaving Governance Qualification unchanged and advisory.
3. Add focused lifecycle-contract tests without introducing production parsing machinery.
4. Add focused static contract checks and preserve bounded representative semantic observations for later review and acceptance.
5. Run focused lifecycle tests, strict OpenSpec validation, archive-applicability comparison, advisory-boundary checks, link checks, and `git diff --check`.
6. Roll back by reverting the governed delivery commit before acceptance if the changed consumers cannot be made coherent. Historical plans and archives remain untouched.

## Documentation Plan

### Scope element: Lifecycle completeness and terminal-evidence enforcement

- **Audience and lasting need:** Governance Kit maintainers and agents need to know where mandatory-object presence, semantic recovery identification, and prerequisite terminal reconciliation are enforced without creating competing policy owners.
- **Document and location:** `.agents/skills/osgk-change-initiate/SKILL.md`, `.agents/skills/osgk-plan-review/SKILL.md`, and directly related `.openspec-kit/standards/` sections only where canonical ownership or links require correction.
- **Action:** `UPDATE`.
- **References to update:** Accepted `governed-work` and `plan-review` requirements; focused tests that verify lifecycle-consumer structure and the unchanged advisory boundary of Governance Qualification.
- **Proof:** Search for stale narrow recovery language and conflicting local restatements; verify the report remains optional and unchanged; run focused instruction/spec, advisory-boundary, distribution, and link checks.

### Scope element: Installed-user orientation

- **Audience and lasting need:** Installed users do not need a new workflow or concept; the correction changes enforcement inside existing Change Initiate and Plan Review contracts.
- **Document and location:** Root README, `.openspec-kit/README.md`, and owner guides.
- **Action:** `NONE`.
- **References to update:** None unless implementation inspection finds an existing summary that falsely describes the corrected behavior.
- **Proof:** Focused search confirms no owner-facing entry point promises behavior that conflicts with the changed lifecycle contracts.

## Open Questions

None. Implementation may choose the smallest existing focused test file and exact fixture representation without changing the requirements, design boundary, or evidence obligations.
