# Roadmaps and ownership

A roadmap serves one tangible functional objective with an identified audience
or user and a concrete outcome. Use one when delivery requires multiple
sequenced OpenSpec changes and decisions must remain durable across them.
Research or architecture inside one coherent change does not by itself require
a roadmap.

Each roadmap item is a candidate bounded OpenSpec change. It states:

- the coherent outcome;
- why it belongs at that point in the sequence;
- its important boundaries and dependencies; and
- the primary real use scenario that will show the outcome works.

The roadmap does not prewrite the later change proposal, requirements, design,
or implementation tasks.

Sequencing records real dependencies; it is not a global concurrency lock.
Multiple items or changes may be active when they are dependency-ready and
their outcomes, write sets, decisions, proof, and safe delivery do not
conflict. Each governed action still targets one change. Sequence or resolve
material overlaps before parallel work.

Before requesting approval to write project-owned artifacts,
`roadmap-develop` assesses whether the roadmap can preserve its consequential
background concisely. When substantial research, reasoning, recommendations,
trade-offs, rejected paths, or architectural decisions would overload the
roadmap or otherwise be lost, the skill proposes an exact project-owned
support-brief path. After owner approval it creates or updates that brief and
links it from the roadmap.

A support brief is optional and has no mandatory template. Its structure
should fit its audience and subject while distinguishing facts, assumptions,
recommendations, decisions, rejected paths, sources, limitations, and revisit
triggers as relevant. An existing source document counts only when it actually
records the roadmap-developed reasoning and is explicitly designated as the
canonical linked support brief. Do not create an empty brief for ceremony or
copy a controlling source document as a substitute for new reasoning.

The kit ships blank templates. It does not ship a live project roadmap.
`roadmap-develop` creates a live `roadmaps/<objective>-roadmap.md` only after
examining relevant source code, configuration, tests, documentation, Git
history, planning artifacts, and other real project evidence, then obtaining
owner approval. While the objective remains active, revise that same file; Git
already preserves its history.

An idea discovered during roadmap work that does not directly support the
active objective may be recorded in `roadmaps/future-ideas.md` when it is useful
to preserve and the owner approves that write. It does not enter the active
sequence.

The live roadmap, any linked support brief, and the future-ideas file are
project-owned. The kit supplies blank roadmap and future-ideas templates but
does not overwrite those project decisions during an upgrade.

Active roadmaps and their linked support documents remain under `roadmaps/`.
When an objective completes or a roadmap is superseded, preserve the roadmap
and its supporting documents together under `roadmaps/archive/`; update
project-owned indexes and links as part of that governed roadmap action.

## From an item to a change

`change-initiate` is the primary wrapper for turning one Ready or Active item
into a checkpointed apply-ready OpenSpec change. Normal entry moves a selected
Ready item to Active; owner feedback continues within initiation; invoking
`change-execute` approves the current complete unchanged plan. Its proposal
preserves the durable roadmap trace. `change-update` is the secondary wrapper
for an approved material correction that still fits the same roadmap item and
coherent change.

The skills own qualification, approval, and stop procedure. The
[governance contract](../GOVERNANCE.md) owns shared authority and stop rules;
the [operations and handoffs
standard](../standards/operations-and-handoffs.md) owns checkpoint and handoff
procedure. This guide owns only the roadmap model and project-artifact
boundaries.
