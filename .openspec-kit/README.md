# OpenSpec Governance Kit

This directory contains the governance guidance and templates installed by the
kit. The kit helps an owner and an agent select an appropriate action, finish
its approved scope, and keep evidence and decisions durable.

The distributable payload has two roots:

- `.openspec-kit/` contains kit-owned governance, standards, documentation, and
  blank templates.
- `.agents/skills/` contains the distributable custom workflows.

Everything else belongs to the project. In particular, the kit does not own a
project's root `README.md`, root documentation, OpenSpec changes, live
roadmaps, source code, or content outside the marked kit section in
`AGENTS.md`.

Documentation follows the same ownership boundary. Reusable installed-kit
behavior belongs under `.openspec-kit/`; project-specific setup, commands,
architecture, conventions, and operations default to the project root
`README.md` and `/docs`. Specifications, active and archived OpenSpec changes,
and active and archived roadmaps use their exact lifecycle surfaces. See the
[documentation standard](standards/documentation.md) for shared writing rules
and the [documentation map](standards/documentation-map.md) for default kit,
project, OpenSpec, and roadmap placement plus the optional project overlay.

## Where to start

1. Read the marked kit section in the project's root `AGENTS.md`.
2. Use [GOVERNANCE.md](GOVERNANCE.md) to establish the authority and boundaries
   of a state-changing action.
3. Invoke the selected skill when the action has one. The skill names the
   shared standards it needs.
4. For prompt-driven state-changing work without a skill, read only the
   standards relevant to the affected surface.

`GOVERNANCE.md` owns shared state, authority, modes, continuation, stops,
safety, and the final footer. The [operations and handoffs
standard](standards/operations-and-handoffs.md) owns support-record,
explicit-path checkpoint, and detailed handoff procedure. Repository skills
own target qualification and step-by-step workflow procedure. The managed root
`AGENTS.md` block supplies the always-loaded routing and footer triggers.

Use [roadmap-develop](../.agents/skills/roadmap-develop/SKILL.md) for
multi-change strategy,
[change-initiate](../.agents/skills/change-initiate/SKILL.md) to create one
checkpointed apply-ready pending plan whose unchanged version is approved by
invoking execution, and
[change-update](../.agents/skills/change-update/SKILL.md) for a material
correction to an approved plan. Each skill defines its own eligibility and
stop boundary. Every safe state-changing wrapper handoff creates a local commit
of only its reviewed action-owned paths; push remains separately authorized.

Roadmaps are project-owned strategy documents, not implementation task lists or
prewritten OpenSpec plans. When substantial research, recommendations,
trade-offs, rejected paths, or architectural decisions would overload a
roadmap or be lost, `roadmap-develop` proposes a linked project-owned support
brief for owner approval. A support brief is optional and has no mandatory
template. See [docs/roadmaps.md](docs/roadmaps.md).

For the exact operating rules, follow `GOVERNANCE.md` and the selected skill
rather than this orientation.
