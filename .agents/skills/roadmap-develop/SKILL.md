---
name: roadmap-develop
description: Research, propose, and maintain the minimum viable strategic roadmap for one longer-term project objective, or preserve an approved future idea, without initiating implementation.
---

# Develop a roadmap

## Eligibility

- Use this skill for one tangible objective serving an identified audience when
  delivery needs several sequenced OpenSpec changes and durable strategy.
- Also use it to revise that objective's active roadmap after consequential
  learning, or to record an exact owner decision to abandon or supersede it.
- Use it to preserve one explicitly approved out-of-objective future idea
  without creating an active objective or adding the idea to an active
  sequence.
- Keep research or architecture for one sufficient change in that change.
- This action is roadmap-driven and ends before Change Initiate or execution.

## Required inputs

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading
  [Governance](../../../.openspec-kit/GOVERNANCE.md); otherwise read that
  contract. If an input below contradicts the inherited frame, stop and read
  Governance before requalification or mutation.
- Read the [roadmap](../../../.openspec-kit/standards/roadmaps.md),
  [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
  [operations](../../../.openspec-kit/standards/operations-and-handoffs.md),
  and applicable project standards.
- Identify one exact new or existing objective or one future idea proposed for
  preservation, its audience or potential beneficiary, current roadmap and
  support material when present, repository evidence, active work, constraints,
  and owner decisions.
- Resolve exact roadmap, support-record, future-ideas, evidence, validation,
  and checkpoint paths and their evidence dependencies.
- Compose the installed `openspec-explore` skill for a new objective and when a
  consequential revision has unresolved facts, risks, trade-offs, or credible
  alternatives. Explore remains read-only and creates no change.

## Authority gate

- **Entry:** One objective may need roadmap development, strategic revision,
  abandonment, or supersession, or one out-of-objective idea may be useful to
  preserve for later reconsideration.
- **Pass:** The objective serves an identified audience, needs several
  sequenced changes, and belongs in roadmap development, or the owner has
  explicitly approved preserving one future idea without activating it. The
  exact action has owner authority and passes the operations overlap check.
- **Return:** Send one sufficient outcome to Change Initiate. Return unclear
  objective, strategy, future-idea value or status, artifact-path,
  abandonment, or supersession choices for the exact owner decision.
- **Mutations while unresolved:** None. Exploration and qualification remain
  read-only.
- **Stop:** Do not declare roadmap development or write project artifacts until
  the gate passes.

When it passes, emit the Governance state declaration with
`Phase: roadmap development`, the lifecycle position or gate, exact approval,
roadmap-driven mode, objective or future idea, allowed paths, and trusted
checkpoint.

## Procedure

1. Inspect only project evidence relevant to the objective or future idea:
   behavior, configuration, tests, documentation, history, accepted specs,
   active work, constraints, lessons, and current primary external evidence
   when needed.
2. Separate facts, assumptions, consequential decisions, ambiguities, risks,
   options, trade-offs, recommendation, rejected paths, and limitations.
3. For an objective, propose the minimum viable sequence. Give each candidate
   one coherent outcome, primary real-use scenario, sequence reason,
   dependencies, and boundaries without prewriting its proposal, requirements,
   design, or tasks. For direct future-idea capture, preserve the idea
   concisely with its evidence, value, boundaries, and reconsideration trigger
   without proposing or activating a sequence.
4. Assess conflict across outcomes, write sets, decisions, proof, and safe
   delivery. Sequence only real dependencies or inseparable overlap; do not
   impose a repository-wide one-change lock.
5. Prefer the smallest current design. Preserve useful out-of-objective ideas
   only through an explicitly approved `roadmaps/future-ideas.md` update.
6. Apply the roadmap standard's support-brief test. Propose an exact path only
   when substantial reasoning would otherwise overload the roadmap or be lost.
7. Run the review and approval gate below before any project-owned write.
8. After approval, write the exact roadmap or future-ideas entry and approved
   support material using the applicable template, then record decisions,
   proof, limitations, and revision triggers.

## Permitted writes

- After approval, create or revise `roadmaps/<objective>-roadmap.md`, approved
  linked support material, and an approved future-ideas entry.
- For exact abandonment or supersession authority, preserve the roadmap and
  linked support material together under `roadmaps/archive/` and update
  affected project-owned inbound links.
- Do not create an OpenSpec change, initiate or implement an item, infer
  successful realization, or start a replacement objective.

## Review and correction gate

- **Entry:** The complete objective recommendation or future-idea preservation
  recommendation is unwritten and ready for challenge.
- **Pass:** One review round required by the
  [independent planning-review method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-result)
  is complete, governing dispositions are resolved, and the owner approves
  the exact objective and sequence or future-idea entry, plus its paths and
  necessary support material.
- **Return:** Resolve rule-determined findings; apply the shared
  [feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md);
  return consequential choices or the complete recommendation for owner
  approval. If isolation is unavailable, provide the same packet for manual
  review in a fresh task.
- **Mutations while unresolved:** No project-owned artifact write. The
  recommendation may be refined in conversation.
- **Stop:** Stop at pending required review, unresolved owner judgment, or
  missing artifact-path approval. Never launch a second reviewer for findings
  from the first round.

Roadmap Develop owns classification, dispositions, recommendation revision,
quality checks, and the owner-approval boundary. The reviewer remains
read-only and advisory.

## Validation and evidence

- Re-read the result against the approved recommendation and the
  architecture, research, testing/evidence, documentation, roadmap, and
  project standards.
- Validate the applicable objective, audience, sequence, dependencies,
  boundaries, conflicts, primary real-use proof, or future-idea evidence,
  non-activation status, and reconsideration trigger, plus links, decisions,
  rejected paths, and limitations.
- Record the concise review classification and result in the roadmap or
  future-ideas entry. Use support material only when independently warranted.

## Checkpoint

- Apply the operations standard's explicit-path checkpoint and handoff.
- Stage only reviewed roadmap-action paths.
- Use `roadmap:` followed by an objective- or result-bearing summary.
- Report the commit SHA and remaining unrelated dirt.

## Stop and next action

- Stop when the complete approved roadmap action is checkpointed or a canonical
  stop applies.
- For an approved Ready item, the one normal next action is separately invoked
  `change-initiate <item-or-change>`.
- Do not invoke initiation, implementation, installation, push, publication,
  deployment, or another objective. End with the
  [Governance footer](../../../.openspec-kit/GOVERNANCE.md#handoff-and-final-footer).
