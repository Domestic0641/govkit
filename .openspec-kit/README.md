# OpenSpec Governance Kit

This directory contains the governance guidance and templates installed by the
kit. The kit helps an owner and an agent select an appropriate action, finish
its approved scope, and keep evidence and decisions durable.

The distributable payload has two roots:

- `.openspec-kit/` contains kit-owned governance, standards, documentation, and
  blank templates.
- `.agents/skills/roadmap-develop/` contains the roadmap-development workflow.

Everything else belongs to the project. In particular, the kit does not own a
project's root `README.md`, root documentation, OpenSpec changes, live
roadmaps, source code, or content outside the marked kit section in
`AGENTS.md`.

## Where to start

1. Read the marked kit section in the project's root `AGENTS.md`.
2. Use [GOVERNANCE.md](GOVERNANCE.md) to establish the authority and boundaries
   of a state-changing action.
3. Invoke the selected skill when the action has one. The skill names the
   shared standards it needs.
4. For prompt-driven state-changing work without a skill, read only the
   standards relevant to the affected surface.

Use prompt-driven mode for questions, inspections, explanations, and small
direct edits that do not need durable requirements or reviewable tasks.

Use change-driven mode for one coherent outcome that benefits from durable
requirements, tasks, evidence, and review. A single change can include
substantial research or architecture decisions.

Independent changes may be active at the same time. Parallel work is
appropriate only when outcomes, write sets, decisions, proof, dependencies,
and safe delivery do not conflict; each governed action still names one target.

Use roadmap-driven mode when a tangible functional objective for an identified
audience or user requires multiple sequenced OpenSpec changes and a durable
strategy across them. A roadmap is not justified merely because work is
complex or because two unrelated changes exist.

Roadmaps are project-owned strategy documents, not implementation task lists or
prewritten OpenSpec plans. When substantial research, recommendations,
trade-offs, rejected paths, or architectural decisions would overload a
roadmap or be lost, `roadmap-develop` proposes a linked project-owned support
brief for owner approval. A support brief is optional and has no mandatory
template. See [docs/roadmaps.md](docs/roadmaps.md).

Governed work continues through its authorized scope. Every handoff states
whether control returns because the action is complete, approval is required,
or a genuine blocker prevents progress.
