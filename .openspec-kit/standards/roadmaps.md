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

## Classify item entry and successor transitions

Use these shared facts before `change-initiate` enters planning or
`change-complete` changes roadmap state:

- A Ready or Active item follows normal initiation qualification.
- A Proposed item may recover a missed mechanical readiness transition only
  when accepted and archived predecessor evidence and the current roadmap
  prove it is the sole declared successor, every dependency is Done, no owner
  gate or material conflict blocks it, and the stale status or next-action
  pointer is the only inconsistency. Repair only that item to Ready and its
  initiation pointer before normal activation.
- When an incomplete predecessor is the only readiness gate, the owner may
  authorize early planning only by naming the target, dependency, reason,
  planning-only effect, and later activation condition. Keep the item Proposed
  and preserve the normal pointer and unresolved gate.
- Completion may promote exactly one declared Proposed successor to Ready only
  when every dependency is Done and no owner gate, revision trigger, or
  material conflict blocks readiness. Set its initiation pointer in the same
  reviewed edit.
- When that declared successor is already Ready or Active through a separate
  authorized governed checkpoint, verify the provenance and a pointer coherent
  with its current state, then preserve both unchanged.

Missing, conflicting, or strategic facts—including multiple credible
successors or a change to objective, outcome, sequence, dependency, boundary,
proof, or acceptance—belong in `roadmap-develop`. These classifications do not
authorize initiation, completion, or another lifecycle action by themselves.
