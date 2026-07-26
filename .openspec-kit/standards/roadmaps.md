# Roadmaps

Use this standard when deciding whether work needs a roadmap or when creating,
revising, sequencing, supporting, or archiving one.

## Choose a roadmap

Use a roadmap for one functional outcome with an identified audience when
delivery needs multiple sequenced OpenSpec changes and decisions must remain
durable across them.

Do not create a roadmap merely because one coherent change contains substantial
research, architecture, or implementation complexity.

## Define bounded items

Use the [change-boundary standard](change-boundaries.md) to propose the
smallest sequence that can reach the objective. Each item must still fit one
coherent governed execution. Do not add items for ceremony or combine work
that exceeds the change boundary.

Each roadmap item is a candidate OpenSpec change. State:

- its coherent outcome;
- why it belongs at that point in the sequence;
- important dependencies and boundaries; and
- the primary real-use scenario that will show the outcome works.

Do not prewrite the item's proposal, requirements, design, or tasks.

## Sequence real dependencies

Sequence items when their outcomes, write sets, decisions, proof, or safe
delivery depend on one another. A roadmap is not a global concurrency lock.
Independent dependency-ready items may be active together, but each governed
action still targets one change. Resolve material overlaps before parallel
work.

## Preserve important reasoning

Before writing project-owned artifacts, `roadmap-develop` decides whether the
roadmap can preserve its important background concisely. When research,
recommendations, trade-offs, rejected paths, or architecture decisions would
overload the roadmap or be lost, propose an exact support-brief path for owner
approval.

A support brief:

- is optional and has no mandatory template;
- distinguishes facts, assumptions, recommendations, decisions, rejected
  paths, sources, limits, and revisit triggers when relevant;
- may reuse an existing source only when that source records the developed
  reasoning and is explicitly linked as canonical; and
- must not be an empty placeholder or a copy of a controlling source.

An unrelated but useful idea may be recorded in
`roadmaps/future-ideas.md` only with owner approval. It does not enter the
active sequence.

## Own and preserve roadmap files

The kit ships blank templates, not a live project roadmap.
`roadmap-develop` creates `roadmaps/<objective>-roadmap.md` only after examining
relevant project evidence and receiving owner approval. Revise that file while
the objective remains active; Git preserves its history.

The live roadmap, linked support briefs, and future-ideas file are
project-owned. Keep active material under `roadmaps/`.

When the final accepted roadmap item realizes the objective, the completion
workflow may mechanically preserve the roadmap and linked support documents
together under `roadmaps/archive/` after final acceptance and link checks.
When the owner abandons or supersedes an objective, `roadmap-develop` owns the
strategic decision, replacement or terminal disposition, exact archive set,
and affected project-owned links. Do not require a final change to pretend an
abandoned objective was realized.

## Move from an item to a change

The [change-initiate
skill](../../.agents/skills/change-initiate/SKILL.md) owns eligibility and
procedure for turning one item into an apply-ready change. The [change-update
skill](../../.agents/skills/change-update/SKILL.md) owns approved material
corrections that retain the roadmap item and coherent change.
The [change-complete
skill](../../.agents/skills/change-complete/SKILL.md) owns the guarded
mechanical transition after accepted delivery, including final-item objective
archive when its proof is genuine.

The [governance contract](../GOVERNANCE.md) owns shared approval and stop rules.
The [operations and handoffs
standard](operations-and-handoffs.md) owns checkpoint and handoff procedure.
