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

### 1. Extend structural qualification and keep semantic judgment in lifecycle consumers

The existing governance-qualification report already probes schema-reported plan paths for exact Documentation Plan and Evidence and Acceptance Plan headings. Delivery will extend that deterministic contract to report the count and canonical placement required by this plan: one Documentation Plan in design and one Evidence and Acceptance Plan in the proposal. It will add stable-label structural facts only to the extent that accepted policy defines a deterministic shape. Missing, duplicate, misplaced, unreadable, or structurally incomplete objects become deterministic blockers; heading presence never establishes content quality.

This affects the canonical qualification rule source, neutral probe, manifest/public field definition, generated JSON and human catalog, qualification tests, and any directly affected consumer or distribution check. Change Initiate will consume or directly invoke the qualified structural facts before checkpointing when the supported qualification route applies; it will not recreate a competing parser. Plan Review Preflight will consume the same facts, while both lifecycle skills retain independent duties to assess semantic completeness and route defects. If the current qualification command remains scoped only to Plan Review, delivery must extend its supported operation through that contract rather than bypassing it with copied logic.

The shared documentation and testing standards remain the canonical owners of what the objects contain. The existing Plan Review requirements remain canonical for evidence preview, evidence-source scrutiny, and finite recovery; their complete MODIFIED deltas add the new local consequences without creating parallel requirement owners.

**Alternative considered:** Keep all checks as lifecycle prose. Rejected for object presence, uniqueness, placement, and stable-label structure because an existing deterministic qualification mechanism already owns those facts and can expose them without judging quality.

**Alternative considered:** Put semantic recovery and evidence reconciliation into qualification. Rejected because those decisions require claim-relative judgment and would turn a bounded structural report into the parser or evidence judge this change excludes.

**Alternative considered:** Rely on only one lifecycle boundary. Rejected because Initiate must not knowingly checkpoint an incomplete first plan and independent Plan Review must detect producer misses or later-plan defects.

### 2. Use bounded semantic inspection, not a universal parser

The lifecycle instructions will tell agents to identify recovery by operational effect: another attempt, changed setup, repaired route, replacement, continuation, redrive, or successor after failure or invalidity. Once identified, the existing testing standard remains the sole owner of the finite envelope.

Focused tests should use small representative lifecycle-plan passages or fixtures that vary terminology while preserving effect. They should assert required instruction/spec structure and representative classification outcomes only where the repository already has an appropriate test mechanism. They must not create a general natural-language parser or claim universal semantic enforcement.

**Alternative considered:** Match a controlled list of recovery keywords. Rejected because aliases and ordinary domain language can evade it while keyword presence does not prove operational completeness.

**Alternative considered:** Add a generalized plan validator. Rejected because it would be proof machinery disproportionate to the observed instruction-consumer defect and would duplicate agent judgment.

### 3. Reconcile a bounded evidence chain instead of selecting one favorable record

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

### 4. Match each proof claim to what its mechanism can observe

Extend the existing governance-qualification tests for deterministic structure: canonical artifact placement, exact object count, stable-label shape where deterministic, missing objects, duplicates, and passing controls. Update manifest-source and generated-projection tests with that public contract.

Use focused static requirement, skill, link, and distribution checks for semantic duties. Representative passages should show that repair, correction, rerun, replacement, continuation, redrive, and successor effects all route to the canonical finite-recovery owner, and that terminal-evidence consumers state every step of the bounded lookup. These checks prove durable instructions and ownership, not that every future agent will interpret arbitrary prose correctly.

Use the ordinary Plan Review and Change Review records plus Human Acceptance 1 for bounded representative semantic observation: one aliased recovery scenario and one intermediate-versus-terminal evidence scenario. Explicitly record that these examples do not prove universal interpretation. Do not add a production classifier, generalized parser, or fake lifecycle engine merely to automate that claim.

**Alternative considered:** Instruction-only edits with no focused regression test. Rejected because deterministic structural behavior and durable consumer contracts are directly testable and the defect already survived explicit shared rules.

**Alternative considered:** Claim semantic behavior from static prose fixtures. Rejected because those fixtures can prove instruction presence and representative coverage only, not agent judgment.

**Alternative considered:** Build a broad fixture ecosystem or semantic helper. Rejected because it would either duplicate lifecycle judgment or prove only an artificial structured-input contract.

### 5. Preserve upstream and canonical responsibility boundaries

- **Upstream OpenSpec:** Continues to own schema artifacts, paths, status, planning completeness mechanics, validation, and archive behavior unchanged.
- **Documentation and testing standards:** Continue to own Documentation Plan content, Evidence and Acceptance Plan content, terminal-result semantics, waivers, and finite recovery.
- **Governed-work and Plan Review specifications:** Own the new observable lifecycle obligations in this change.
- **Change Initiate and Plan Review skills:** Add the smallest local checks and routing consequences.
- **Governance qualification:** Owns deterministic object placement, count, and structurally defined label facts, plus generated projections; it never judges semantic quality or readiness.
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
2. Extend the existing qualification rule source, neutral probe, public fact contract, generated projections, and focused tests for deterministic structure.
3. Update Change Initiate and Plan Review consumers while preserving linked standard and accepted-requirement ownership.
4. Add focused static contract checks and preserve bounded representative semantic observations for later review and acceptance.
5. Run focused qualification/lifecycle tests, generated-projection and distribution checks, strict OpenSpec validation, archive-applicability comparison, link checks, and `git diff --check`.
6. Roll back by reverting the governed delivery commit before acceptance if the changed consumers cannot be made coherent. Historical plans and archives remain untouched.

## Documentation Plan

### Scope element: Lifecycle completeness and terminal-evidence enforcement

- **Audience and lasting need:** Governance Kit maintainers and agents need to know where mandatory-object presence, semantic recovery identification, and prerequisite terminal reconciliation are enforced without creating competing policy owners.
- **Document and location:** `.agents/skills/osgk-change-initiate/SKILL.md`, `.agents/skills/osgk-plan-review/SKILL.md`, and directly related `.openspec-kit/standards/` sections only where canonical ownership or links require correction.
- **Action:** `UPDATE`.
- **References to update:** Accepted `governed-work` and `plan-review` requirements; governance-qualification rule source, public fact schema, generated JSON and human catalog; generated/distributed mirrors required by the repository distribution boundary; and focused tests that verify qualification and consumer structure.
- **Proof:** Search for stale narrow recovery language and conflicting local restatements; verify generated and distributable mirrors; run focused qualification, instruction/spec, distribution, and link checks.

### Scope element: Installed-user orientation

- **Audience and lasting need:** Installed users do not need a new workflow or concept; the correction changes enforcement inside existing Change Initiate and Plan Review contracts.
- **Document and location:** Root README, `.openspec-kit/README.md`, and owner guides.
- **Action:** `NONE`.
- **References to update:** None unless implementation inspection finds an existing summary that falsely describes the corrected behavior.
- **Proof:** Focused search confirms no owner-facing entry point promises behavior that conflicts with the changed lifecycle contracts.

## Open Questions

None. Implementation may choose the smallest existing focused test file and exact fixture representation without changing the requirements, design boundary, or evidence obligations.
