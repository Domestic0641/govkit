# OpenSpec Governance Kit

The kit helps an owner and an agent keep one visible governance context while
they plan, deliver, review, and complete bounded project work. The owner sees
the current gate and supplies only decisions or authority that require human
judgment.

The distributable payload has two roots:

- `.openspec-kit/` contains Governance, shared standards, owner guidance,
  configuration, and blank templates.
- `.agents/skills/` contains the eight kit-delivered workflows named below.

Everything else belongs to the project. The kit does not own project source,
documentation, roadmaps, OpenSpec records, or root instructions outside the
marked managed block in `AGENTS.md`.

## Keep one governed frame visible

The managed `AGENTS.md` kernel carries a complete reliable frame across
related Questions, Feedback, already-authorized active-phase work, exact owner
decisions, and the recorded next lifecycle action. It loads full
[Governance](GOVERNANCE.md) when the frame, protected meaning, authority,
scope, risk, consequences, evidence, checkpoint, or route needs
requalification.

The frame names the target, lifecycle position, phase, mode, authority,
approved scope and evidence dependencies, trusted checkpoint, authorized
sequence, and outstanding decisions. Repository state is evidence; it never
activates a phase or grants authority. The full declaration appears before
mutation. A shorter footer reports the frame at handoff without granting new
permission.

## Use the five primary actions

1. Use [Roadmap Develop](../.agents/skills/roadmap-develop/SKILL.md) when one
   objective needs several sequenced changes.
2. Use [Change Initiate](../.agents/skills/change-initiate/SKILL.md) to create
   the first complete Apply-ready plan and hand it automatically to fresh Plan
   Review.
3. Use [Change Execute](../.agents/skills/change-execute/SKILL.md) to approve
   and implement the current stable unchanged plan, checkpoint delivery, and
   hand it automatically to Change Review.
4. Use [Change Review](../.agents/skills/change-review/SKILL.md) to verify
   delivery, disposition findings, establish acceptance readiness, and guide
   remaining Human Acceptance.
5. Use [Change Complete](../.agents/skills/change-complete/SKILL.md) only after
   passing review and explicit acceptance to synchronize accepted specs,
   archive, and apply authorized roadmap effects.

Each action qualifies its target and prerequisites. A mutation-to-review
handoff is automatic, but review never authorizes a later mutation, acceptance,
or lifecycle action by itself.

## Use supporting actions when needed

[Plan Review](../.agents/skills/plan-review/SKILL.md) owns every complete-plan
review gate. It receives Change Initiate and Change Update mutations
automatically, and an owner may request review of an eligible complete plan.
It edits no plan and grants no execution authority.

[Change Update](../.agents/skills/change-update/SKILL.md) assesses or
coherently corrects an existing complete plan. It may be standalone or
embedded in planning, execution, or review. Every checkpointed plan mutation
returns automatically to Plan Review with its changed and affected surfaces,
invalidated claims, limitations, and correction identity.

[Manage Documentation](../.agents/skills/manage-documentation/SKILL.md)
starts with read-only assessment. A later exact approval may authorize a
bounded prompt-driven documentation-only update that preserves behavior and
governed decisions. Substantive kit or active-change documentation stays with
its lifecycle owner. See the
[documentation-management guide](docs/documentation-management.md).

The kit has six phase-entering roadmap and lifecycle skills plus Plan Review
and Manage Documentation: eight delivered skills. Standalone Change Update
uses `Phase: update`; an embedded Update retains its parent phase.

## Understand review entry and authority

Every Roadmap Develop, Change Initiate, Change Update, and Change Execute
mutation enters its owning review before the result is stable. Roadmap Develop
reviews strategy internally, Plan Review owns complete plans, and Change
Review owns completed delivery.

An owner may also request review of an eligible current roadmap, complete
pre-execution plan, or completed delivery without a preceding mutation. That
request authorizes inspection, findings, recommendations, dispositions,
records, and safe episode checkpointing only. It does not authorize roadmap,
planning, implementation, acceptance, or completion mutation.

A bounded correction may proceed automatically only when the presiding
workflow already has qualified authority for its exact paths and effects,
protected meaning remains unchanged, and no consequential human choice
remains. Otherwise review returns the exact approval, decision, or lifecycle
route needed. Findings are advice, not authority.

## Distinguish review mode from rigor

Fresh mode runs the owning Roadmap Develop review mode, Plan Review, or Change
Review workflow in one context-isolated review-only context. That workflow
owns both stages, its review records, and safe episode checkpointing and does
not launch a nested reviewer. Safe episode checkpointing means record writes
and amendments only to the verified unpublished, dependency-free provisional
tip. Fresh review is required for a new roadmap, first complete
plan, first delivery, and an objectively new target generation whose core
outcome, principal requirements, architecture or authority model, major risk,
or proof strategy invalidates prior judgment. File count, wording, formatting,
record placement, and permission cleanup do not create a new generation.

The fresh invocation returns one consolidated packet and terminates. It is
never resumed or followed up for correction review. Bounded mode reviews a
later mutation in the presiding main-agent context only when its changed
surfaces, directly affected context, and invalidated claims are reliable; it
dispatches no reviewer and is not independent. The fresh budget key contains
the top-level session, lifecycle owner, target, and generation, with roadmap,
plan, and delivery treated as separate targets. A successor generation created
during fresh review waits as a frozen packet for a new top-level session.

Every Plan Review also selects proportional rigor:

- Verification for narrow, reversible, directly provable work;
- Focused challenge for bounded risks or alternatives;
- Deep challenge for consequential interactions or uncertainty; and
- Adversarial premise review for high-risk, hard-to-reverse, complex, or
  alternative-rich plans.

Only Adversarial premise review may compose OpenSpec Explore, and then only as
a read-only probe with no authoring conversation, artifacts, auto-capture, or
implementation. A reviewer finding never launches another reviewer. Only the
governing workflow may return a new-generation packet after an authorized
mutation invalidates the prior judgment.

## Keep one durable commit per review episode

One lifecycle mutation owner owns each roadmap, plan, or delivery review
episode. The initial mutation, review record, one consolidated correction
batch, the main-agent bounded recheck, and at most one follow-up for a newly
introduced or exposed defect finalize as one durable commit. Intermediate
handoffs and record writes create no extra commits.

The workflow may amend its provisional tip only while that tip is unpublished
`HEAD`, has no dependent commit or unrelated path, and its recorded base and
evidence dependencies remain reliable. It verifies the expected tree and
parent, publication and dependency state, exact path scope, focused checks,
and `git diff --check` immediately before amendment. Missing evidence stops
the amendment. If any predicate fails, finalize or stop; never rewrite the
tip. The [operations checkpoint](standards/operations-and-handoffs.md#episode-atomic-explicit-path-checkpoint)
defines the complete procedure.

A cross-lifecycle correction or qualified stop finalizes the current episode.
Roadmap, plan, later owner-response, and resumed-delivery work open linked
successor episodes and never reopen a finalized predecessor. Stage 1 completes
before the consolidated correction batch; one newly introduced-defect
follow-up is the limit before an owner or requalification stop.

## Follow both review stages

Plan Review and Change Review use the same two-stage method:

1. Stage 1 preserves human and agent input with its source, stable label,
   evidence, confidence or limitation, remedy, and affected surface.
2. Stage 2 verifies the item, recovers protected decisions and evidence,
   traces every affected surface, classifies the correction, records a
   governing recommendation and disposition, determines authority, and
   selects the route.

Plan Review checks the planned Automated Evidence and Human Acceptance gates,
then previews what execution and the owner will later prove. The preview is
not acceptance. Change Review independently verifies every Automated Evidence
result, dispositions proof gaps, and only then presents remaining Human
Acceptance without inferring an answer.

For roadmap-driven delivery, Change Review checks alignment both ways: the
plan and delivery must still serve the roadmap, and new delivery evidence must
not leave roadmap meaning stale. Strategic correction goes to Roadmap Develop;
dependent plan correction goes through Change Update and Plan Review;
delivery resumes only after both governed surfaces are stable and aligned.

## Select semantic isolated-agent profiles

The shared [review and response standard](standards/review-and-response.md)
defines `independent-review` and `fresh-reader` profiles. Workflows select the
semantic role; `.openspec-kit/config/isolated-agent-profiles.json` maps it to
harness-specific model and reasoning requests.

The Codex mapping requests `gpt-5.6-sol` with medium reasoning for independent
review and high reasoning for deep, adversarial, or equivalent high-risk work.
It requests `gpt-5.6-terra` with low reasoning for an ordinary fresh-reader
task and escalates for consequential routing, permission, safety, or document
relationships. Records distinguish requested from actual configuration and
disclose fallback. The schema permits compatible future harness mappings but
this kit currently claims only the Codex mapping.

## Know what remains with the owner

The owner retains consequential choices, expanded or new mutation authority,
human acceptance, exact prerequisite waivers, and destructive, external,
publication, or deployment permission. The governing workflow chooses the
smallest eligible internal route and does not ask for redundant approval when
existing qualified authority already covers an exact bounded correction.

## Follow the canonical contracts

- [Governance](GOVERNANCE.md) owns the frame, input meaning, authority, scope,
  lifecycle routing, declarations, transitions, stops, and footer.
- [Review and response](standards/review-and-response.md) owns review entry,
  modes, Plan Review rigor, both stages, protected meaning, correction returns,
  acceptance responsibilities, convergence, and profiles.
- [Operations and handoffs](standards/operations-and-handoffs.md) owns records,
  overlap checks, explicit-path checkpoints, and handoffs.
- [Planning and exploration](standards/planning-and-exploration.md) owns
  ordinary Explore composition and its narrow adversarial-review use.
- [Documentation](standards/documentation.md) and the
  [documentation map](standards/documentation-map.md) own documentation
  quality, placement, relationships, and fresh-reader checks.
- The selected skill owns exact eligibility, local procedure, permitted
  writes, validation, checkpoint, and stop.

Delivery tasks cover implementation, required documentation, cleanup,
validation, and execution evidence. Review, Human Acceptance, completion,
archive, and roadmap transition remain lifecycle results in `evidence.md`, not
unfinished delivery tasks. Use `plan-review.md` before execution;
`findings.md` and `evidence.md` preserve material items and actual proof after
execution begins.
