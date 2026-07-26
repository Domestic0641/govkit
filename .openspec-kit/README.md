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

The [documentation standard](standards/documentation.md) owns shared writing
and canonical-owner rules. The [documentation
map](standards/documentation-map.md) owns default kit, project, OpenSpec, and
roadmap placement plus the optional project overlay.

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
stop boundary. The operations standard defines the bounded local checkpoint;
push remains separately authorized.

See [docs/roadmaps.md](docs/roadmaps.md) for the roadmap model and
project-artifact boundaries.

For the exact operating rules, follow `GOVERNANCE.md` and the selected skill
rather than this orientation.
