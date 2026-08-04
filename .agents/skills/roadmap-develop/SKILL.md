---
name: roadmap-develop
description: Research, propose, maintain, and internally review the minimum viable strategic roadmap for one longer-term project objective without initiating implementation.
---

# Develop and review a roadmap

## Eligibility

- Use this skill for one objective that needs multiple sequenced OpenSpec
  changes or for an authorized correction to its active roadmap.
- An owner may also request review of an eligible current roadmap without
  authorizing mutation. A pending strategic recommendation is not a manual
  review target.
- Route one bounded deliverable to Change Initiate, a complete-plan correction
  to Change Update, and implementation to Change Execute.
- Do not create a separate roadmap-review skill or start delivery.

## Required inputs

- Read root `AGENTS.md`; inherit a reliable frame or read full Governance when
  required.
- Read roadmap, change-boundary, research, architecture, operations,
  documentation, testing/evidence,
  [review-and-response](../../../.openspec-kit/standards/review-and-response.md),
  and applicable project standards.
- Read the objective Direction, existing roadmap and support briefs, current
  behavior and accepted specs, active changes, predecessor evidence,
  dependencies, decisions, links, history, and overlap.
- Resolve exact roadmap, support, dedicated roadmap-review-record, evidence-
  dependency, and checkpoint paths. Keep review records out of the roadmap and
  human-oriented support brief when a separate linked project-owned record
  exists or is owner-authorized. Load and validate the isolated-agent profile
  configuration before fresh review.

## Authority gate

- **Entry:** One strategic objective, authorized roadmap mutation, or eligible
  current-roadmap review is named.
- **Pass:** Target, strategic authority or review-only authority, exact paths,
  dependencies, overlap, risks, effects, and checkpoint are qualified.
- **Return:** Send bounded change work to its lifecycle owner, manual review
  correction without mutation authority to owner approval, and ambiguous or
  conflicting strategy to owner judgment.
- **Mutations while unresolved:** Research and assessment only.
- **Stop:** Do not mutate project-owned roadmap or support surfaces before the
  exact authority gate passes.

Before mutation emit the Governance declaration with `Phase: roadmap
development`, exact objective and authority, approved paths, mode, and
checkpoint. Review-only entry declares review-record writes only.

## Select the operating mode

- **Authoring mode** researches and forms strategic meaning. It writes only
  authorized roadmap and support surfaces, validates them, freezes them at an
  explicit checkpoint, and hands that result to review mode. It cannot declare
  its own authored result reviewed or stable.
- **Review mode** reviews one frozen roadmap result. It writes only roadmap-
  review records and its review checkpoint, never mutates roadmap meaning, and
  never launches a nested reviewer.
- A new roadmap or substantively recreated roadmap result starts review mode
  in one fresh context-isolated lifecycle-review context. A reliable bounded
  correction returns to the same review context and episode. An unbounded or
  substantively recreated return closes the prior episode and starts one new
  fresh review context after authoring mode freezes it.
- These are two contracts of Roadmap Develop, not a separate `roadmap-review`
  skill.

## Author the strategy

1. Inspect the real project and perform proportionate primary-source research
   only where it can change the decision.
2. Separate facts, assumptions, recommendations, owner decisions, rejected
   paths, uncertainty, and revisit triggers.
3. Use the change-boundary standard to define the minimum sequence of
   independently valuable, safe, provable roadmap items and real dependencies.
4. Give each item status, outcome, reason for sequence, dependencies,
   boundaries, and primary real-use proof without prewriting its change plan.
5. Preserve substantial reasoning in an approved support brief only when the
   roadmap cannot remain usable without it. Keep future ideas outside the
   active sequence unless separately approved.
6. For a correction, apply the shared impact assessment and mutate only the
   owner-approved affected surfaces.
7. Validate and checkpoint the mutation before handing the frozen result to
   review mode.

## Review the frozen strategy

- Every roadmap or governed support-surface mutation enters internal review
  automatically before the result is stable. An eligible owner-requested
  review follows the same method but supplies no mutation authority.
- A new roadmap uses fresh mode. A later reliable bounded correction may use
  bounded same-context review. A substantively recreated or unbounded strategy
  closes the episode and starts one new fresh review.
- For fresh mode select `independent-review`; under Codex request
  `gpt-5.6-sol` with medium reasoning and high reasoning for equivalent
  high-risk review. Start Roadmap Develop review mode itself in one context-
  isolated, review-only context with the frozen packet. It owns both stages,
  review-record writes, and the review checkpoint and does not launch another
  reviewer. Use the manual fresh-task route if isolation is unavailable; only
  an exact owner override may waive mandatory fresh review.
- Stage 1 preserves human and agent input, source, stable label, evidence,
  confidence, remedy, and affected surface. Stage 2 applies the complete
  shared impact assessment, recommendation, disposition, authority result,
  affected-surface set, and route.
- Apply an exact bounded correction automatically only when already-qualified
  Roadmap Develop authority covers it. Manual review without mutation
  authority, material change, unbounded impact, or human judgment stops.
- Roadmap review establishes strategy readiness. It does not perform or record
  delivery Human Acceptance.

## Permitted writes

- Authoring mode writes only owner-approved roadmap and support paths,
  authorized future-idea paths, and its exact checkpoint. Review mode writes
  only the dedicated linked project-owned roadmap-review record and its exact
  checkpoint. Do not place episode history in the roadmap or human-oriented
  strategy/support brief merely because those files are already approved.
- Review mode remains read-only with respect to roadmap meaning. Do not create
  OpenSpec artifacts, edit implementation, accepted specs, another change, or
  unapproved strategy.
- Do not initiate, execute, complete, archive a change, push, or publish.

## Review and correction gate

- Verify every correction return against Git and durable records. Continue
  bounded review only for reliable bounded impact; renew fresh review only
  after Roadmap Develop freezes a substantively recreated authorized result.
- Findings never launch another reviewer or grant authority. Review mode
  preserves the source and records the governing disposition itself.
- Stop when repeated reframing does not converge, when an owner decision or
  path approval remains, or when review cannot run and has not been exactly
  waived.

## Validation and evidence

- Re-read the objective, roadmap, support reasoning, items, sequence,
  dependencies, proof, acceptance consequences, links, and active overlaps.
- Record review mode, episode, profile, harness, requested and actual settings
  when known, fallback, Stage 1 sources, Stage 2 results, authority,
  corrections, validation, and limitations.
- Run focused roadmap, link, terminology, scope, and `git diff --check`
  validation.

## Checkpoint

- Apply the operations standard's explicit-path checkpoint at each safe
  roadmap mutation or review-record handoff.
- Stage only exact Roadmap Develop paths, inspect the staged diff, and use
  `roadmap:` followed by the objective or result.
- Report the strategy checkpoint, review checkpoint, result, limitations, and
  unrelated dirt.

## Stop and next action

- Return a stable reviewed roadmap, one exact owner decision, or a concrete
  blocker. A review-only request with a warranted correction stops for exact
  mutation authority.
- The next eligible action for one Ready or qualified Active item is the
  lifecycle action named by its current gate and reviewed roadmap pointer.
  Review and roadmap status do not authorize that action.
- Do not begin another lifecycle action, push, publish, or deploy. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
