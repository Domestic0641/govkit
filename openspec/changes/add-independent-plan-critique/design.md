## Context

`change-initiate` creates every Apply-required artifact, performs an internal
complete-plan review, reconciles owner feedback, validates strictly, and
checkpoints the pending plan. `roadmap-develop` explores a longer-term
objective, recommends the minimum viable strategic sequence, and asks the
owner to approve that recommendation before writing project-owned roadmap
artifacts. Neither workflow currently obtains a second context-isolated
assessment before its approval boundary.

The useful gap is independence, not another checklist or lifecycle phase. An
agent can rationalize choices it has already made. A reviewer that receives
only the completed planning result and focused evidence can challenge those
choices without inheriting the planning conversation. However, universal
review would burden local maintenance and clear roadmap status or wording
updates without proportionate risk reduction.

The common method belongs in one shared standard, like the documentation
standard's cold-reader method. Each workflow should reference that owner and
define only when and where its own planning result is reviewed, reconciled,
recorded, and handed back.

This standalone change remains sequenced after `add-toolkit-installation`.
That active roadmap change can modify both consumer skills,
`.openspec-kit/README.md`, private OpenSpec invocation, and distribution
evidence. Executing this change earlier would invalidate parts of that pending
plan or create avoidable write overlap.

## Goals / Non-Goals

**Goals:**

- Add one shared, explainable, risk-based method for classifying independent
  planning review as required, recommended, or not needed.
- Cover consequential OpenSpec change plans and strategic roadmap
  recommendations without duplicating the method in either workflow.
- Require review for important architecture, elevated risk, significant
  complexity or scope, costly strategic sequencing, consequential dependency
  structure, multiple credible strategies, and material evidence gaps.
- Run review autonomously when its value is clear and an isolated reviewer is
  available.
- Keep the reviewer read-only and keep every disposition and planning edit
  with the invoking workflow.
- Make reviewer independence, findings, dispositions, final result, and
  limitations durable in the plan or approved roadmap record.
- Provide an honest fresh-task continuation when a required isolated reviewer
  is unavailable.
- Preserve a low-friction path for simple, reversible, familiar, directly
  provable change and roadmap work.

**Non-Goals:**

- Adding a `plan-critic` lifecycle phase or changing the post-execution
  responsibility of `change-review`.
- Letting roadmap review approve an objective, sequence, artifact path, or
  project-owned write on the owner's behalf.
- Importing gstack, Superpowers, telemetry, review dashboards, hidden state,
  or another framework's interaction model.
- Making file count, item count, task count, token size, or roadmap length a
  universal review threshold.
- Allowing the reviewer to edit artifacts, implementation, roadmap state, or
  documentation.
- Replacing owner approval, strict validation, post-execution review, or human
  acceptance.
- Enforcing a fixed number of review-and-revision loops.

## Decisions

### Put the complete method in one independent-plan-review standard

Add `.openspec-kit/standards/independent-plan-review.md`. The standard owns:

- proportional classification;
- reviewer independence and packet construction;
- the common review dimensions;
- finding categories and verdicts;
- disposition, repeat, and durable-record rules; and
- honest behavior when an isolated reviewer is unavailable.

Add it to the standards router in `.openspec-kit/GOVERNANCE.md`.
`change-initiate` and `roadmap-develop` link to it and retain only their
phase-specific timing, inputs, record locations, authority, and stops.

Embedding the method in `change-initiate` was rejected because roadmap
development would either duplicate it or depend on a change-specific skill.
Putting it in the architecture standard was rejected because the review also
covers outcome, scope, evidence, sequencing, rollback, permissions, and
operational risk. A focused standard preserves cohesion and gives future
planning workflows one canonical owner without creating a new action.

### Classify review from consequences, uncertainty, and decision cost

The shared standard defines three outcomes.

**Required** applies when at least one material condition is present:

- security, trust, authentication, authorization, secrets, permissions,
  privacy, compliance, or safety boundaries change;
- destructive or difficult-to-reverse data behavior, migration,
  compatibility, public interface, external effect, deployment, publication,
  installation, upgrade, distribution, or recovery changes;
- important architecture, system boundaries, ownership, state, data flow, or
  cross-component failure behavior is selected;
- significant complexity or scope spans several components, change outcomes,
  dependencies, stakeholders, environments, or operational stages;
- choosing the wrong objective, change boundary, dependency, sequence,
  parallelization, rollback, or proof strategy would be costly to reverse;
- multiple credible strategies or architectures have materially different
  consequences that are not settled by direct evidence;
- important assumptions depend on unfamiliar domains, volatile external
  behavior, weak evidence, or unresolved feasibility; or
- failure can create material data loss, security exposure, availability,
  operational, financial, legal, reputational, or owner-authority effects.

**Recommended** applies when no required condition exists but a fresh
challenge has material expected value, for example:

- credible alternatives exist but their consequences remain bounded;
- the plan introduces a new abstraction or dependency;
- the affected area is unfamiliar or unusually broad without elevated
  consequences;
- several evidence dependencies or subtle implementation, acceptance, or
  roadmap sequencing decisions exist; or
- uncertainty, removable complexity, or long-lived precedent is meaningful
  but reversible.

**Not needed** applies only when all of the following are true:

- the work is locally bounded and follows an established pattern;
- it is straightforward to reverse;
- it introduces no important architecture, permission, data,
  public-interface, external, deployment, operational, compatibility,
  strategic, or sequencing consequence;
- direct focused evidence can establish the result; and
- no consequential assumption, boundary, design, objective, dependency,
  sequence, or proof choice needs independent challenge.

Counts and document size are warning signals only. If the evidence falls
between categories, classify it `recommended` and state why. The invoking
workflow records the triggering or skip reasons so the owner can assess the
decision.

Always reviewing was rejected as disproportionate. Allowing an unrecorded skip
was rejected because the proportional rule would not be auditable.

### Give one isolated reviewer a bounded planning packet

The shared packet contains only what is necessary to judge the completed
planning result:

- the intended outcome, audience, approved constraints, and explicit
  non-goals;
- the completed proposed plan or strategic recommendation;
- applicable accepted requirements, standards, and owner decisions;
- focused current implementation, documentation, history, and active-work
  conflict evidence;
- proposed boundaries, dependencies, sequence, write set, rollback or
  reconsideration triggers, proof, and acceptance; and
- a direct request to identify defects without editing.

For `change-initiate`, the completed proposal, design, delta specifications,
task ledger, implementation boundary, and evidence dependencies form the core
packet.

For `roadmap-develop`, the completed but not yet owner-approved objective,
audience, facts, assumptions, options, recommendation, minimum sequence,
change boundaries, dependencies, conflict and parallelization assessment,
primary real-use scenarios, proof limitations, rejected paths, proposed
artifact locations, and revision triggers form the core packet.

The packet excludes the planning conversation, brainstorming transcript,
private reasoning, unrelated repository context, and owner facts not made
explicit in the packet. The reviewer may inspect a directly relevant source
identified by the packet; it may not broaden into implementation, artifact
writing, another objective, or another governed action.

The reviewer assesses:

- outcome, audience, requirement, scenario, documentation, and task or item
  coverage;
- architecture, ownership, interfaces, state and data flow;
- objective fit, scope and change boundaries, dependency closure, sequencing,
  conflict, and safe parallelization;
- unnecessary complexity and smaller credible alternatives;
- assumptions, feasibility, compatibility, external dependencies, rollback,
  and reconsideration triggers;
- failure, recovery, security, permissions, privacy, and operational behavior;
- validation strength, primary real-use evidence, human acceptance, and
  limitations; and
- contradictions, ambiguity, unauthorized scope, speculative work, and future
  outcomes pulled forward.

Use one read-only subagent with no inherited conversation and the lowest-cost
capable model and reasoning level. Additional reviewers require a distinct
unresolved risk, not a desire for consensus.

Passing the full conversation was rejected because it weakens independence.
Giving the reviewer no repository evidence was rejected because abstract
review would miss compatibility, reuse, and feasibility facts.

### Keep the reviewer advisory and planning ownership singular

The reviewer returns findings under:

- **Blocking:** the planning result cannot honestly proceed to its approval or
  execution boundary;
- **Should fix:** a material defect or avoidable risk needing an explicit
  disposition;
- **Optional:** a nonblocking improvement or preference; and
- **Human judgment:** a consequential choice only the owner can decide.

It returns one verdict: `clear`, `clear after corrections`, or `replan`.
Every finding names the affected artifact, recommendation, requirement,
decision, or evidence; its concrete effect; and a recommended correction.
Preference alone is never blocking.

The invoking workflow owns every edit and disposition. It records the
classification, reviewer isolation, findings, accepted and rejected
recommendations, resulting changes, final result, and limitations:

- in `design.md` for a `spec-driven` change, or one existing planning artifact
  for schemas without design; and
- in the approved roadmap's decision or evidence section, with material detail
  in a support brief only when the roadmap standard's support-brief test is
  satisfied by the combined reasoning. Review metadata alone does not justify
  a ceremonial support brief.

`change-initiate` reconciles all affected artifacts and repeats its
complete-plan and strict-validation gate. `roadmap-develop` reconciles its
recommendation before requesting owner approval and repeats its objective,
minimum-sequence, evidence, conflict, and artifact-path checks. The reviewer
never grants owner approval.

Re-run review only when a correction or new evidence materially invalidates
the earlier result. A fixed revision limit was rejected because one local
correction and one strategic replan do not have the same convergence needs.

Allowing the reviewer to edit was rejected because it would merge assessment
and authorship, obscure dispositions, and conflict with the invoking
workflow's authority.

### Apply the method before each workflow's approval boundary

`change-initiate` classifies after all Apply-required artifacts are complete
and before it declares the plan apply-ready or invites `change-execute`.

`roadmap-develop` classifies after research has produced a complete objective,
options, recommendation, minimum sequence, proof, boundaries, and proposed
artifact paths, but before it requests owner approval to write or revise the
roadmap. This timing catches strategic defects before the owner is asked to
approve them and preserves the existing no-write-before-approval rule.

Clear roadmap status, wording, or mechanically established sequence updates
can be `not needed`. A new objective does not automatically require review
merely because it is a roadmap; its actual architecture, risk, complexity,
scope, dependency, sequencing, reversibility, evidence, and decision cost
determine the result. In practice, a novel multi-change objective with
important architecture or several credible sequences will normally be
`required`.

Review after owner approval was rejected as the default because material
findings would force the owner to reconsider an approval that should not have
been requested yet.

### Degrade honestly when no isolated reviewer is available

For `required` review:

- `change-initiate` finishes and internally validates the complete plan,
  records `required — pending independent review`, checkpoints its exact
  planning paths, and returns an exact fresh-task invocation for the named
  change and checkpoint.
- `roadmap-develop`, which normally lacks authority to write a not-yet-approved
  recommendation, returns a self-contained bounded review packet and an exact
  fresh-task invocation for the named objective. The fresh task uses that
  packet and current repository baseline to form findings before it revises or
  presents the recommendation. It makes no project-owned write until the owner
  later approves the reconciled objective, sequence, and paths.

In both cases, the fresh owner invocation re-establishes the owning workflow's
authority. Repository state alone never resumes a phase. Same-context
self-review may be recorded as advisory but cannot satisfy independence. If
the owner does not want a fresh task, the governance override rule is the only
route to waive a required review.

For `recommended` review, run automatically when an isolated reviewer is
available. If not, state the limitation and return the useful planning result
with two clear paths: continue in a fresh task for review, or explicitly
proceed without the recommendation. The latter is a declined recommendation,
not a waived prerequisite.

For `not needed`, record the classification and reasons, perform the existing
workflow quality gate, and continue normally.

Silently treating self-review as independent was rejected because it would
make the evidence false. Creating a roadmap file merely to checkpoint an
unapproved recommendation was rejected because it violates roadmap authority.

### Preserve upstream and lifecycle ownership

Upstream OpenSpec continues to own Explore, artifact discovery, instructions,
generation order, dependency reporting, and strict validation.

The shared standard owns only the advisory review method.
`change-initiate` retains target qualification, roadmap or standalone trace,
initial artifacts, documentation and evidence planning, review
classification and reconciliation, checkpoint, and handoff.
`roadmap-develop` retains objective qualification, Explore, research,
recommendation, owner approval, project-owned roadmap and support material,
validation, checkpoint, and strategic stop.
`change-review` retains fresh post-execution verification.

No upstream planning-review mechanism with equivalent proportional
classification, isolation, findings, and unavailable-reviewer continuation is
currently present in the installed OpenSpec workflows. Reconsider the local
method if upstream supplies it.

## Documentation Plan

### Shared independent planning review

- **Scope element:** Proportional classification, bounded packet, review
  dimensions, finding categories, dispositions, repeat conditions, durable
  record, and unavailable-reviewer behavior.
- **Audience and lasting need:** Every planning workflow and reviewer needs one
  canonical method; owners need consistent meaning across change and roadmap
  work.
- **Document and location:** Add the complete method at
  `.openspec-kit/standards/independent-plan-review.md`.
- **Action:** `ADD`.
- **References to update:** Add the standard to
  `.openspec-kit/GOVERNANCE.md`; link it from both consumer skills and the kit
  README.
- **Proof:** Fresh-reader check, link inspection, consumer responsibility map,
  classification scenarios, and Human Acceptance 1-2.

### Change-initiation consumption

- **Scope element:** Timing after complete artifacts, change-specific packet,
  plan record, Apply-readiness effect, checkpoint fallback, and execution
  handoff.
- **Audience and lasting need:** Planning agents need phase-specific actions
  without a copied review rubric.
- **Document and location:** Update
  `.agents/skills/change-initiate/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** The shared standard and
  `openspec/specs/change-initiation/spec.md`.
- **Proof:** Strict validation, link and responsibility inspection, and real
  change-planning use.

### Roadmap-development consumption

- **Scope element:** Timing before owner approval, strategic packet, roadmap or
  support-record result, no-write boundary, and packet-based fresh-task
  fallback.
- **Audience and lasting need:** Roadmap agents and owners need independent
  challenge of important objective, architecture, scope, sequence, dependency,
  risk, and proof decisions.
- **Document and location:** Update
  `.agents/skills/roadmap-develop/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** The shared standard and
  `openspec/specs/roadmap-development/spec.md`.
- **Proof:** Strict validation, clear-update skip scenario, consequential
  roadmap scenario, owner-approval boundary inspection, and real roadmap use.

### Owner orientation

- **Scope element:** Why review may run before change execution or roadmap
  approval and what happens without an isolated reviewer.
- **Audience and lasting need:** Project owners need concise expectations and
  the distinction from post-execution `change-review`.
- **Document and location:** `.openspec-kit/README.md`.
- **Action:** `UPDATE`.
- **References to update:** Link the shared standard rather than duplicating
  its rubric.
- **Proof:** Fresh-reader and link checks.

### Separate reviewer skill, dashboard, or external-framework guide

- **Scope element:** Additional user-facing or agent entry points.
- **Audience and lasting need:** None for the selected shared-standard design.
- **Document and location:** None.
- **Action:** `NONE`.
- **Reason:** A new entry point would imply another workflow and duplicate
  consumer ownership; external references remain change-local research.
- **Proof:** Distribution and documentation-neighborhood inspection confirms
  no undiscoverable new entry point was added.

## Implementation and Evidence Boundaries

Implementation may change only:

- `.openspec-kit/standards/independent-plan-review.md`;
- `.openspec-kit/GOVERNANCE.md` and `.openspec-kit/README.md`;
- `.agents/skills/change-initiate/SKILL.md` and
  `.agents/skills/roadmap-develop/SKILL.md`;
- `openspec/specs/change-initiation/spec.md` and
  `openspec/specs/roadmap-development/spec.md`;
- focused checks or fixtures only if execution demonstrates that prose and
  real-use inspection cannot protect the classification contract; and
- this change's artifacts and `evidence.md`.

Minimum evidence dependencies are the completed and archived
`add-toolkit-installation` result; current governance state and override rules;
the change-boundary, roadmap, architecture, research, testing and evidence,
documentation, and operations standards; the accepted initiation,
roadmap-development, and review contracts; upstream OpenSpec planning and
Explore instructions; host subagent semantics; the distribution boundary; and
the exact implementation checkpoint. A change to those sources requires
repeating only the affected classification, isolation, documentation,
approval-boundary, strict-validation, or real-use check.

## Risks / Trade-offs

- **Classification becomes a disguised size threshold** → Use consequences,
  reversibility, uncertainty, decision cost, and boundaries; treat counts only
  as prompts.
- **Review runs on trivial maintenance or clear roadmap updates** → Require all
  `not needed` conditions to be considered and record a short skip reason.
- **A risky plan or strategy is mislabeled simple** → Make architecture,
  permissions, data, public, external, operational, strategic, sequencing,
  proof, and difficult-recovery effects explicit required triggers.
- **The standard becomes an abstract universal checklist** → Keep one bounded
  method and require each consumer to supply phase-specific packets, record
  locations, authority, and stops.
- **The reviewer inherits the planner's framing** → Exclude the conversation
  and private reasoning; supply completed planning results plus focused facts.
- **The reviewer proposes unrelated scope** → Tie findings to the authorized
  outcome and route independent outcomes to their owning workflow.
- **Review loops indefinitely** → Re-run only when corrections invalidate the
  earlier result; stop for unresolved owner judgment rather than debating.
- **No subagent is available** → Use the owning workflow's fresh-task fallback
  and never mislabel self-review.
- **Roadmap fallback creates an unapproved artifact** → Return a self-contained
  packet instead; preserve the no-write-before-approval rule.
- **Installation work overlaps implementation** → Do not execute until
  `add-toolkit-installation` is completed and archived, then requalify its
  delivered private-CLI and distribution behavior.

## Migration Plan

1. Confirm `add-toolkit-installation` completed and archived, then re-read its
   delivered consumer skills, runtime, distribution, and documentation.
2. Add the shared independent-plan-review standard and governance router link.
3. Update both accepted capability contracts through this change's deltas.
4. Update `change-initiate` and `roadmap-develop` with only their
   phase-specific consumption, record, and fallback behavior.
5. Add concise owner orientation without changing lifecycle routing.
6. Exercise the three classification levels across focused change and roadmap
   packets; perform real change-planning and roadmap uses with isolated
   reviewers.
7. Inspect the no-isolated-reviewer branches, fresh-task reconstruction,
   roadmap no-write boundary, responsibility map, links, distribution,
   strict OpenSpec validation, and exact diff; record evidence and
   limitations.
8. Checkpoint the exact implementation and evidence paths and stop for
   independent post-execution `change-review`.

Rollback is an ordinary revert of the implementation checkpoint. Existing
plans and roadmaps remain valid because no schema migration or mandatory new
artifact is introduced. New planning results record review in the owning
workflow's selected durable location.

## Open Questions

None. The shared-standard ownership, proportional criteria, two consumer
boundaries, and workflow-specific fresh-task fallbacks resolve the expanded
scope.
