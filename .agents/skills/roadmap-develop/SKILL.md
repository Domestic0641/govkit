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
6. Explicitly use upstream OpenSpec Explore for a new objective. Also use
   Explore when a proposed revision could change the objective, sequence, scope,
   architecture, or proof of success and current evidence does not resolve
   important ambiguity, risks, trade-offs, or multiple credible approaches.
   Skip Explore for clear status, wording, or sequence updates whose
   consequences are already established. Explore may inspect and reason but
   must not create a change or implementation.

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

Before asking for owner approval, apply the shared [independent
planning-review
method](../../../.openspec-kit/standards/planning-and-exploration.md#independently-review-a-completed-plan)
to the complete strategic recommendation. Require review for important
architecture, elevated risk, significant complexity or scope, costly
objective, boundary or sequencing decisions, consequential dependencies,
several credible strategies, material evidence gaps, or any other required
trigger in the shared standard. Record the reasons; counts alone determine no
result.

The review packet includes the intended audience, complete unwritten
recommendation, facts, assumptions, options, minimum sequence, change
boundaries, dependencies, conflict and parallelization assessment, primary
real-use scenarios, proof and acceptance limits, rejected paths, proposed
artifact locations, revision triggers, applicable standards, and focused
repository manifest. Require premise and scope challenge, credible alternative
architectures or sequences, and existing-solution, package, service, built-in,
and reuse assessment. Ground current dependency or ecosystem claims in
primary sources.

Use one context-isolated read-only reviewer. Roadmap development owns every
finding disposition and recommendation revision. After reconciling accepted
findings, repeat the objective, sequence, boundary, dependency, conflict,
parallelization, proof, support-brief, and artifact-path checks. Independent
review does not approve the recommendation or authorize a write.

After owner approval, record the concise classification, verdict,
dispositions, result, and limitations in the roadmap. Use a support brief for
material detail only when the roadmap standard's support-brief test is
independently satisfied by the combined strategic reasoning.

When required review cannot obtain an isolated reviewer, do not write an
unapproved recommendation. Return an exact copyable fresh-task prompt that
embeds the complete provisional recommendation and packet and instructs a
fresh `roadmap-develop` task to form findings before revision while preserving
the later owner-approval boundary. When recommended review is unavailable,
return the useful recommendation, disclose the limitation, and ask the owner
to choose the fresh-task route or proceeding without review. Record
proceeding as declining a recommendation, not waiving a prerequisite.
Same-context self-review is never independent; only an exact governance
override can waive required review.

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
