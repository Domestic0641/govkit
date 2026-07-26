---
name: roadmap-develop
description: Research, propose, and maintain the minimum viable strategic roadmap for one longer-term project objective without initiating implementation.
---

# Develop a roadmap

Use this skill for a tangible functional objective serving an identified
audience or user when delivery requires multiple sequenced OpenSpec changes and
durable strategy across them. Also use it to revise that objective's active
roadmap when consequential learning changes the strategy.

Do not use a roadmap merely because one coherent change needs research or
architecture decisions. The action is roadmap-driven and ends before change
initiation or implementation.

## Qualify the objective

1. Read the root `AGENTS.md` and `.openspec-kit/GOVERNANCE.md`.
2. Read `.openspec-kit/standards/architecture-and-design.md`,
   `.openspec-kit/standards/change-boundaries.md`,
   `.openspec-kit/standards/testing-and-evidence.md`,
   `.openspec-kit/standards/research-and-decisions.md`, and
   `.openspec-kit/standards/documentation.md`,
   `.openspec-kit/standards/documentation-map.md`, and
   `.openspec-kit/standards/operations-and-handoffs.md`.
3. Identify one exact new or existing objective and confirm that it serves an
   identified audience or user, needs multiple sequenced changes, and belongs
   in roadmap development rather than one OpenSpec change.
4. Name the allowed roadmap, support-record, future-ideas, and evidence paths.
   Inspect and report the starting Git state; stop if action-owned and
   pre-existing edits cannot be separated.
5. Emit the shared state block from `GOVERNANCE.md` with
   `Phase: roadmap development`, the exact owner authority,
   `Mode: roadmap-driven`, the qualified objective, and the allowed paths.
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

Communicate in plain language:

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

Assess whether the roadmap can preserve its consequential background
concisely. When substantial research, reasoning, recommendations, trade-offs,
rejected paths, or architectural decisions would overload the roadmap or
otherwise be lost, propose an exact project-owned support-brief path. A support
brief is optional and has no mandatory template; do not propose an empty
placeholder. An existing source document fulfills the role only when it
actually records the roadmap-developed reasoning and will be explicitly linked
as the canonical support brief.

Do not write project-owned artifacts until the owner approves the objective,
recommended sequence, artifact paths, and any necessary support material.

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

## Validate and return control

Review the result against the approved recommendation and applicable standards.
Follow the explicit-path checkpoint procedure in
`.openspec-kit/standards/operations-and-handoffs.md`.

Add the roadmap, evidence, limitations, and roadmap-specific stop result to the
shared operational handoff. Continue until the whole authorized roadmap action
is complete or a genuine blocker applies; do not return control merely because
an intermediate task is done.

Use the canonical governance footer. End before change initiation or
implementation.
