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

The live roadmap and future-ideas file are project-owned. The kit supplies
blank templates but does not overwrite those project decisions during an
upgrade.
