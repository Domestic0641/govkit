---
name: roadmap-develop
description: Research, propose, and maintain the minimum viable strategic roadmap for one longer-term project objective without initiating implementation.
---

# Develop a roadmap

Use this skill for a tangible functional objective serving an identified
audience or user when delivery requires multiple sequenced OpenSpec changes and
durable strategy across them. Also use it to revise that objective's active
roadmap when consequential learning changes the strategy, or to record the
owner's decision to abandon or supersede the objective and archive its strategy.

Do not use a roadmap merely because one coherent change needs research or
architecture decisions. The action is roadmap-driven and ends before change
initiation or implementation.

The [roadmap standard](../../../.openspec-kit/standards/roadmaps.md) owns the
roadmap model, item contract, support-material role, and project-artifact
boundaries. This skill owns objective checks and procedure.
The installed `openspec-explore` skill owns grounded read-only investigation
and option comparison. This wrapper adds objective qualification, strategic
recommendation, review, owner approval, project-owned writes, validation,
checkpoint, and stop behavior.

## Check the objective

1. Read the root `AGENTS.md` and `.openspec-kit/GOVERNANCE.md`.
2. Use the [change-boundary
   standard](../../../.openspec-kit/standards/change-boundaries.md) to confirm
   a roadmap is needed and the [operations
   standard](../../../.openspec-kit/standards/operations-and-handoffs.md) to
   check the write set.
3. Identify one exact new or existing objective and confirm that it serves an
   identified audience or user, needs multiple sequenced changes, and belongs
   in roadmap development rather than one OpenSpec change. For abandonment or
   supersession, confirm the exact owner decision and replacement or terminal
   disposition instead of inferring it from repository state.
4. Name the allowed roadmap, support-record, future-ideas, and evidence paths,
   then apply the operations standard's starting-state and overlap checks.
5. Emit the shared state block from `GOVERNANCE.md` with
   `Phase: roadmap development`, the exact owner instruction,
   `Mode: roadmap-driven`, the checked objective, and the allowed paths.
6. Explicitly invoke or follow installed `openspec-explore` for a new
   objective. Also use it when a proposed revision could change the objective,
   sequence, scope, architecture, or proof of success and current evidence
   does not resolve important ambiguity, risks, trade-offs, or multiple
   credible approaches. Skip it for clear status, wording, or sequence updates
   whose consequences are already established. Explore may inspect and reason
   but must not create a change or implementation.

## Explore and recommend

Inspect the real project objective and the repository evidence relevant to it:
source code, configuration, tests, documentation, Git history, accepted specs,
active changes and roadmaps, observed behavior, constraints, recent lessons,
and relevant external primary evidence. Do not read the entire repository
without a reason.

Research only questions whose answers can change the objective, architecture,
sequence, change boundary, risk treatment, proof of success, or choice among
credible approaches. Explain why each question matters and what its answer
changes.

Structure the decision record around:

- facts and their sources or limitations;
- assumptions;
- consequential decisions, ambiguities, and risks and what their resolution
  changes;
- viable options and trade-offs;
- the recommendation and its implications; and
- rejected paths and why they are rejected.

Propose the minimum viable sequence of bounded OpenSpec change candidates likely
to achieve one objective. Each item must have one coherent outcome, one primary
real use scenario, one sequencing reason, dependencies, and explicit
boundaries. Do not prewrite the later proposal, requirements, design, or tasks.

Assess dependencies and material conflict surfaces across outcomes, write sets,
decisions, proof, and safe delivery. Multiple dependency-ready items or active
changes are legitimate when they can proceed independently; a roadmap sequence
is not a global one-active-change lock. Each governed action still targets one
objective or change. Sequence, combine, or seek owner resolution for genuine
dependencies and conflicts before recommending parallel work.

Use actual project work or the closest safe representative that can honestly
prove each primary real use claim. A repository created only to exercise a
capability is not primary integration or usability evidence. A safe
representative canary may supplement real evidence only when it protects a
named risk and the recommendation states what it can and cannot prove.

Do not add features, abstractions, configuration, compatibility paths,
infrastructure, or automation that the active objective and evidence do not
need. When an idea does not directly support the objective but is useful to
preserve, propose recording it in `roadmaps/future-ideas.md`; do not write or
add it to the active sequence without owner approval.

Apply the roadmap standard's support-brief test and propose an exact path only
when the reasoning would otherwise overload the roadmap or be lost.

Do not write project-owned artifacts until the owner approves the objective,
recommended sequence, artifact paths, and any necessary support material.

## Independently challenge the recommendation

Before asking for owner approval, apply the shared [independent planning-review
method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-result)
to the complete unwritten recommendation, including its objective, audience,
facts, assumptions, options, sequence, boundaries, dependencies, conflicts,
proof, rejected paths, proposed artifact locations, revision triggers, and
focused repository manifest.

Roadmap development owns classification, every disposition and recommendation
revision, strategic quality checks, and the later owner-approval boundary. It
may run at most one independent-review round for one recommendation; reviewer
findings never trigger another reviewer. Apply the shared
[feedback and correction rules](../../../.openspec-kit/standards/feedback-and-corrections.md)
for dispositions and human judgment. After approval, record the concise review
result in the roadmap and use a support brief only when the roadmap standard
independently warrants it.

If automatic isolation is unavailable, keep the recommendation unwritten and
provide the same packet for manual independent review in a fresh task. Resume
only after the returned output passes the standard's identity checks. No
review result authorizes a project-owned write before owner approval.

## Write approved project artifacts

After approval:

- create or revise `roadmaps/<objective>-roadmap.md` using
  `.openspec-kit/templates/roadmap.md`;
- revise the same roadmap while the objective remains active;
- create or revise the project-owned future-ideas file only when preserving an
  out-of-objective idea is useful and explicitly approved;
- create or revise a support brief only when the necessity assessment warrants
  it and the owner explicitly approves its exact path, then link it from the
  roadmap;
- create other project-owned support material only when necessary and
  explicitly approved;
- record material evidence, decisions, rejected paths, and revision triggers.

Do not pre-populate OpenSpec changes, initiate a roadmap item, or implement it.

For owner-approved abandonment or supersession, preserve the roadmap and its
linked support documents together under `roadmaps/archive/`, update affected
project-owned inbound links, and record whether a replacement objective is
separately authorized. Do not claim successful realization and do not begin a
replacement roadmap without that authority. Final-item successful objective
archive belongs to `change-complete`, not this strategic path.

## Validate and return control

Review the result against the approved recommendation and applicable standards.
Apply the [architecture](../../../.openspec-kit/standards/architecture-and-design.md),
[research](../../../.openspec-kit/standards/research-and-decisions.md),
[testing and evidence](../../../.openspec-kit/standards/testing-and-evidence.md),
and [documentation](../../../.openspec-kit/standards/documentation.md)
standards at their points of need. Use the operations standard for the
checkpoint and handoff. New roadmap checkpoints use `roadmap:` followed by an
objective- or result-bearing summary.

Add the roadmap, evidence, limitations, and roadmap-specific stop result to the
shared operational handoff. Continue until the whole authorized roadmap action
is complete or a genuine blocker applies; do not return control merely because
an intermediate task is done.

Use the canonical governance footer. End before change initiation or
implementation.
