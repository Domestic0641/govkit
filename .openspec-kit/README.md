# OpenSpec Governance Kit

The kit helps an owner and agent keep one visible governance context while they
plan, deliver, review, and complete bounded project work. The owner sees the
current gate and supplies only decisions or authority that require human
judgment.

The distributable payload has two roots:

- `.openspec-kit/` contains Governance, standards, owner guidance,
  configuration, and blank templates.
- `.agents/skills/` contains the eight kit-delivered workflows.

Everything else belongs to the project. The kit does not own project source,
documentation, roadmaps, OpenSpec records, or root instructions outside the
managed `AGENTS.md` block.

## Keep one governed frame visible

The managed kernel carries a reliable frame across related Questions,
Feedback, authorized active-phase work, exact owner decisions, and the recorded
next lifecycle action. It loads full [Governance](GOVERNANCE.md) when target,
protected meaning, authority, scope, risk, evidence, checkpoint, or route needs
requalification. Repository state is evidence; it never activates a phase.

## Use the primary actions

1. [Roadmap Develop](../.agents/skills/roadmap-develop/SKILL.md) develops and
   internally reviews strategy for an objective needing several changes.
2. [Change Initiate](../.agents/skills/change-initiate/SKILL.md) creates the
   first complete plan and hands it to Plan Review pre-flight.
3. [Change Execute](../.agents/skills/change-execute/SKILL.md) implements one
   stable approved plan and hands delivery to Change Review pre-flight.
4. [Change Review](../.agents/skills/change-review/SKILL.md) verifies delivery,
   dispositions findings, and guides remaining Human Acceptance.
5. [Change Complete](../.agents/skills/change-complete/SKILL.md) synchronizes
   accepted specs, archives, and applies authorized roadmap effects only after
   stable review and explicit acceptance.

Supporting actions:

- [Plan Review](../.agents/skills/plan-review/SKILL.md) owns every complete-plan
  review gate and never edits the plan or authorizes execution.
- [Change Update](../.agents/skills/change-update/SKILL.md) applies one
  qualified complete-plan correction and returns it to Plan Review; it does not
  duplicate Stage 2 assessment or certify itself.
- [Manage Documentation](../.agents/skills/manage-documentation/SKILL.md)
  assesses documentation and applies only exact approved documentation-only
  updates that preserve behavior and governed decisions.

## Understand the review procedure

Every roadmap, complete-plan, and completed-delivery mutation enters its owning
review before stability. An owner may also request review without granting
mutation authority.

The review stays in the source mutation workflow's shared context:

1. **Pre-flight** verifies the scope packet and chooses isolated or bounded
   Stage 1.
2. **Stage 1** receives supplied input and challenges the result. For a first
   result or new **review version**, it uses one isolated read-only agent;
   reliable bounded corrections use the shared context.
3. **Shared-context Stage 2** verifies and dispositions every item, owns review
   records and checkpoints, routes corrections, and performs bounded rechecks.

A review version is a result whose consequential protected meaning may rely on
one independent judgment. Any change that invalidates a relied-upon claim
creates a new version; named dimensions are examples, not a closed list.

The scope packet names immutable base/current working commit, prior/current
checkpoints, implemented findings or completed tasks, exact changed paths,
direct effects, invalidated/preserved claims, limits, and uncertainty. Bounded
review reopens only those labels and direct effects unless prior proof is
invalidated.

If Stage 1 returns no item requiring disposition or correction, Stage 2 records
supplied nonblocking items, performs scoped validation and the applicable
evidence or acceptance step, and returns stable.

## Distinguish isolation from rigor

Roadmap and Plan Review select Verification, Focused, Deep, or Adversarial
rigor from consequence, uncertainty, reversibility, invalidated claims, and
credible alternatives. Deep and Adversarial Stage 1 require read-only OpenSpec
Explore. Isolation answers whose context Stage 1 uses; rigor answers how deeply
it challenges.

The neutral [isolated-agent profile standard](standards/isolated-agent-profiles.md)
defines `stage-1-reviewer` and `fresh-reader`. Both are read-only. The Codex
mapping requests `gpt-5.6-sol` medium/high for lifecycle Stage 1 and
`gpt-5.6-terra` low/medium for documentation reading, records requested versus
actual selectors, and discloses fallback.

## Group one authorized workflow as one commit

A **governed workflow run** begins with an owner invocation or automatic
handoff, includes one mutation owner's work, required review, and authorized
same-owner corrections, and ends stable, stopped, or handed to another owner.
Its writes finalize as one commit. The amendable unpublished commit is the
**working commit**.

The [operations checkpoint](standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run)
owns exact staging and amend-safety mechanics. A cross-owner correction—such
as Execute handing a plan correction to Update—finalizes the source run and
opens a linked successor run. Never reopen a finalized predecessor.

## Keep authority and acceptance explicit

Findings and recommendations are advice. Stage 2 routes a bounded correction
automatically only when exact already-qualified authority covers it and no
consequential choice remains. Otherwise it returns the exact decision or
authority required.

Plan Review previews planned Automated Evidence and Human Acceptance without
accepting. Change Review verifies delivered Automated Evidence, dispositions
proof gaps, and presents remaining Human Acceptance only when stable. It never
infers acceptance.

## Follow the canonical contracts

- [Governance](GOVERNANCE.md): frame, input meaning, authority, scope,
  lifecycle routing, declarations, transitions, stops, footer.
- [Review and response](standards/review-and-response.md): pre-flight, stages,
  rigor, protected meaning, dispositions, corrections, acceptance, convergence.
- [Isolated-agent profiles](standards/isolated-agent-profiles.md): semantic
  profiles, mappings, validation, fallback.
- [Operations and handoffs](standards/operations-and-handoffs.md): records,
  overlap, working commits, handoffs.
- [Planning and exploration](standards/planning-and-exploration.md): ordinary
  and review-specific Explore composition.
- [Documentation](standards/documentation.md) and
  [documentation map](standards/documentation-map.md): quality, placement,
  relationships, fresh-reader checks.

Delivery tasks contain implementation, documentation, cleanup, validation, and
evidence preparation. Review, Human Acceptance, completion, archive, and
roadmap transition belong to lifecycle records, not unfinished tasks.
