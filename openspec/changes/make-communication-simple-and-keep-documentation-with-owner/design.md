## Context

See `proposal.md` for the problem and desired outcome. Current Governance already owns universal communication, Documentation already owns writing evaluation and canonical ownership, lifecycle producers and reviewers already have most needed hooks, and Fresh Reader is already conditional. The remaining gaps are a direct “Can this be rewritten in simpler language without losing necessary meaning?” challenge that works across installed projects and kit maintenance, explicit affected-consumer planning, and Roadmap Develop's missing producer invocation.

The active standalone change `make-roadmaps-self-contained` has delivered but not yet completed review and changes Roadmap Develop's skill and candidate accepted behavior. This plan uses current `HEAD` for local facts but does not treat that delivery as accepted. Execution must recheck its settled result before changing the shared surface.

## Goals / Non-Goals

**Goals:**

- Make the existing communication obligation fire before substantial work becomes presentable, including ordinary conversation and Explore.
- Make practical understandability and canonical documentation ownership separately provable.
- Turn actual owner/consumer documentation decisions into delivery work through existing planning and task mechanisms.
- Preserve independent result checks through existing Plan Review and Change Review responsibilities.

**Non-Goals:**

- No writing service, readability score, controlled vocabulary, banned-word list, generic checklist artifact, invocation log, new writing lifecycle, mandatory writing task, mandatory Fresh Reader, additional review stage, documentation registry, semantic duplication detector, or repository-wide rewrite.
- No change to Explore's open-ended stance, lifecycle authority, approval or Human Acceptance semantics, Fresh Reader profiles, model routing, justified local repetition, or necessary technical language.
- No implementation of Roadmap Items 5–8.

## Decisions

### 1. Use one enforcement chain with four distinct responsibilities

The chain is: always-loaded trigger → concrete producer readiness challenge → existing Documentation Plan and delivery tasks where durable owner/consumer work exists → existing independent review of the result.

The trigger reaches conversation and Explore before artifacts exist. The producer first asks whether the material can be rewritten in simpler language without losing necessary meaning, then tests its practical point and whether specialist, technical, domain, project-specific, or governance terminology is necessary and understandable for the audience. This closes the false-pass exposed by technically correct but opaque prose without making kit vocabulary the only risk. The Documentation Plan and ledger ensure durable ownership decisions become real changes. Independent review catches defects producer self-assessment misses. Fresh Reader remains optional additional evidence because it cannot replace any responsibility in this chain.

Alternatives rejected: a mandatory reader adds cost and latency while observing only the supplied surface; a score, checklist, or writing service adds machinery without proving faithful meaning; a task in every ledger turns readiness into ceremony.

### 2. Keep canonical owners and lifecycle consumers thin

Governance will own the complete universal challenge. The managed kernel will name the pre-presentation trigger and link. Documentation will own durable writing, related-document decisions, producer evaluation, conditional reader behavior, and documentation-specific evidence. Roadmap Develop will own only when to invoke the method and what to do with meaning-preserving versus potentially strategic corrections.

Change Initiate, Change Update, Change Execute, Plan Review, and Change Review will be inspected and preserved by default. They change only if implementation finds a concrete stale restatement or missing local consequence after the canonical contracts are updated.

Alternative rejected: copying the method across lifecycle skills would make future corrections coordinated and error-prone.

### 3. Extend the existing Documentation Plan instead of adding an artifact

Only materially changed reusable content with directly affected consumers needs explicit owner and consumer treatment. The plan records the complete owner, affected consumers, and intended handling; genuinely identical consumers may be grouped. Every non-`NONE` action and proof becomes an ordinary delivery task. Local edits without a shared-content relationship remain small.

Alternative rejected: a documentation registry or concept inventory would impose permanent administration and expand unrelated work.

### 4. Review observable results, not hidden rituals

Plan Review verifies that owner/consumer decisions and resulting tasks are complete. Change Review inspects delivered text using the deletion diagnostic defined in the specification. Neither review tries to prove a hidden producer worksheet existed. Later owner comprehension failure immediately invalidates only the earlier usability claim for the same passage and enters the owning assessment route; wording correction and evidence repetition still require their existing qualified authority.

Alternative rejected: recording every invocation would create process evidence without showing the communication was understandable.

### 5. Preserve the external reasoning through owning records

The two adopted improvement packets remain the canonical advisory evidence for the original failures. This proposal, design, specifications, and tasks preserve the selected architecture, alternatives, boundaries, evidence interpretation, and current overlap condition. Retaining a separate complete copy of the external packet would add a noncanonical record without preserving otherwise-lost reasoning.

## Documentation Plan

### Universal substantial communication — `UPDATE`

- **Audience and need:** All governed agents and maintainers need one complete rule that applies before substantial communication is presented.
- **Canonical owner and location:** `.openspec-kit/GOVERNANCE.md`.
- **Consumer treatment:** `.openspec-kit/templates/agents-block.md` and synchronized root `AGENTS.md` keep only the always-loaded trigger and reference.
- **References:** Inspect lifecycle and guide consumers; change only demonstrated stale restatements.
- **Proof:** One complete rule, a thin synchronized kernel, preserved authority semantics, and focused structural checks.

### Durable writing and documentation relationships — `UPDATE`

- **Audience and need:** Producing workflows, reviewers, and maintainers need the complete in-context simplicity and canonical-owner method.
- **Canonical owner and location:** `.openspec-kit/standards/documentation.md`.
- **Consumer treatment:** Lifecycle skills retain only local invocation, consequence, and link. Conditional Fresh Reader profiles and dispatch remain owned by their current surfaces.
- **References:** Update `.openspec-kit/docs/documentation-management.md` only if its current human orientation would otherwise become inaccurate or incomplete.
- **Proof:** Representative owner/consumer decisions, actual non-`NONE` task flow, local-edit proportionality, conditional reader checks, and review diagnostics.

### Roadmap producer invocation — `UPDATE`

- **Audience and need:** Roadmap-producing agents need the missing readiness trigger before review.
- **Canonical owner and location:** `.agents/skills/osgk-roadmap-develop/SKILL.md` for its local timing and consequence; Documentation remains method owner.
- **Consumer treatment:** No other lifecycle skill changes by default.
- **References:** Recheck `make-roadmaps-self-contained` review outcome before execution because it shares this surface.
- **Proof:** One local link and consequence with no copied method or authority change.

### Planning and evidence records — `ADD`

- **Audience and need:** Implementers and reviewers need the confirmed design, behavioral contracts, tasks, and proof interpretation.
- **Canonical owner and location:** This change's schema-reported proposal, delta specs, design, tasks, and later ordinary evidence/review records.
- **Consumer treatment:** The roadmap retains only item identity, sequence, status, boundary, and change pointer; no detailed plan is copied back.
- **Proof:** Strict OpenSpec validation, complete-plan checks, roadmap trace, and links.

### Other source documentation and implementation internals — `NONE`

- **Reason:** The result changes governance, documentation, workflow, and specification contracts. No unrelated project guide, code API, deployment surface, or full-corpus rewrite is required.

## Risks / Trade-offs

- **Producer self-assessment can still miss a defect** → Existing Plan Review, Change Review, conditional Fresh Reader, and Human Acceptance inspect observable results; later owner contradiction invalidates only affected usability evidence.
- **Simplification can erase necessary meaning** → The producer explicitly checks protected conditions and routes any possible meaning change through existing confirmation or correction controls.
- **Consumer planning can become an inventory** → Trigger only on materially changed reusable content and direct relationships; group genuinely identical treatments and keep local edits lightweight.
- **Pending Roadmap Develop work can make evidence stale** → Sequence shared-surface execution after `make-roadmaps-self-contained` settles and repeat only affected applicability and overlap checks.
- **Structural tests can overfit exact prose** → Prefer owner, reference, local-duty, and known copied-payload assertions; use exact wording only where wording itself is contractual.

## Migration Plan

1. Recheck the settled `make-roadmaps-self-contained` result and accepted Roadmap Develop specification before editing shared surfaces.
2. Update canonical owners first, then thin triggers and directly affected consumers.
3. Synchronize the managed root copy and update the three accepted behavior deltas through normal completion later.
4. Validate focused contracts and apply the new producer check to this change's own substantial writing.

Rollback is a normal source revert before acceptance. No data, external system, credential, deployment, or irreversible migration is involved.
