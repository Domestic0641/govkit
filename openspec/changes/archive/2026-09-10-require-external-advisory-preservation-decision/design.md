## Context

See [proposal.md](proposal.md) for the observed completion gap and confirmed outcome. The accepted `governed-work` requirement and Operations already define a proportional two-way preservation decision. The missing safeguard is at the five consumer completion boundaries: none currently states that durable incorporation remains incomplete until the result is recorded, and the focused test checks shared wording rather than this behavior.

The change uses the existing ownership boundaries. OpenSpec continues to own artifact mechanics, Operations owns the shared external-advisory procedure, and each `osgk-*` consumer owns its lifecycle-specific completion boundary. No new service, data model, workflow phase, or external dependency is needed.

## Goals / Non-Goals

**Goals:**

- Make one recorded preservation result mandatory before each eligible workflow can report durable external-advisory incorporation complete.
- Preserve the proportional choice between sufficient owning records and complete curated-packet retention.
- Test both branches and the missing-decision failure at the consumer boundary.

**Non-Goals:**

- Retaining every packet, raw transcript, private reasoning, or chain of thought.
- Creating a registry, matrix, fidelity score, semantic comparison system, or new lifecycle record.
- Changing external-advisory eligibility, publication authority, workflow routing, or canonical ownership.

## Decisions

### Keep the decision rule in Operations and add only local completion consequences

Operations remains the sole complete owner of the preservation criteria and record destinations. Each of the five consumer skills will state that, when it incorporates an external packet into a durable result, it must record one valid Operations-defined result before claiming completion. This avoids five copied decision procedures while putting the stop where each agent finishes its work.

The smaller wording-only alternative in Operations is rejected because the observed defect occurred despite that rule already existing. Copying the complete rule into every skill is rejected because it would create synchronized policy copies and divergence risk.

### Use existing workflow records instead of a new preservation artifact

The selected branch will be recorded where the workflow already records its durable result or support-material decision. A retained result also records the complete curated packet locator. A no-retention result states that the owning records preserve the useful reasoning. No common schema or registry is introduced.

The smallest complete correction is an explicit result at the completion boundary. A new artifact would add storage and lifecycle obligations without improving the decision.

### Prove written contracts statically and practical behavior through observation

Focused static tests will verify that Operations and the accepted requirement define both recorded outcomes and the missing-decision stop, and that all five consumers invoke that rule at their completion boundary without copying it. These checks prove the written contract and ownership structure; they do not prove universal agent compliance.

Human Acceptance will inspect one substantial and one routine completed incorporation to judge whether the instructions make the decision clear and practically unavoidable. A bounded representative workflow observation may support that judgment when available. Test-only decision logic and a generalized workflow simulator are rejected because they would prove invented behavior rather than the five Markdown workflows.

## Risks / Trade-offs

- **[Consumer wording drifts into copied policy]** → Keep criteria and branch definitions only in Operations; consumer skills state timing, local consequence, and reference.
- **[Static checks are mistaken for proof of agent compliance]** → Label them as proof of written contracts only and use Human Acceptance or bounded real use for practical workflow behavior.
- **[The no-retention branch becomes a meaningless checkbox]** → Require the existing record to state that owning records preserve useful reasoning; preserve normal review and evidence duties.
- **[The change expands into generalized preservation infrastructure]** → Retain explicit non-goals in the requirement, design, and tasks; stop if implementation needs a registry, scoring, transcript, or semantic-diff system.

## Migration Plan

This is an instruction and contract correction with no stored-state migration. Delivery updates the accepted delta, canonical procedure, consumers, and focused tests together. Before acceptance, rollback is ordinary Git restoration to the reviewed-plan base. Later OpenSpec archival synchronizes the accepted requirement through the normal governed completion workflow.

## Documentation Plan

### Accepted behavior contract

- **Audience and need:** Maintainers and reviewers need the exact observable completion requirement and both valid branches.
- **Canonical owner and location:** `openspec/specs/governed-work/spec.md`, updated later through this delta and normal archive synchronization.
- **Consumer treatment:** The delta modifies the full existing requirement and adds the missing-decision scenario.
- **Action:** Modify.
- **Proof:** Strict OpenSpec validation plus direct delta-to-accepted requirement reconciliation.

### Shared external-advisory procedure

- **Audience and need:** Presiding governed agents need the complete decision criteria, record destination, and stop before completion.
- **Canonical owner and location:** `.openspec-kit/standards/operations-and-handoffs.md`.
- **Consumer treatment:** Retain the full rule and add an explicit completion condition and valid recorded results.
- **Action:** Modify.
- **Proof:** Focused static contract and ownership assertions plus Human Acceptance of representative completed incorporations.

### Five consuming workflow skills

- **Audience and need:** Agents completing Improvement Capture, Roadmap Develop, Change Initiate, Plan Review, or Change Review need the local timing and consequence.
- **Canonical owner and location:** Operations owns shared criteria; each `.agents/skills/osgk-*/SKILL.md` file owns its completion boundary.
- **Consumer treatment:** Add a concise canonical reference and local incomplete-until-recorded consequence; do not copy branch criteria.
- **Action:** Modify all five named skills.
- **Proof:** Structural assertions verify all five references and reject copied shared wording.

### Human-facing guides and navigation

- **Audience and need:** Owners already receive the external-advisory route and packet template; the correction changes internal completion enforcement rather than their available workflow.
- **Canonical owner and location:** Existing `.openspec-kit/docs/` guidance and root navigation.
- **Consumer treatment:** `NONE`; current owner-facing behavior remains accurate.
- **Proof:** Focused inspection confirms no user action, route, or navigation changes.
