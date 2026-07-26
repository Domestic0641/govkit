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
2. Use [GOVERNANCE.md](GOVERNANCE.md) to establish permission and boundaries
   of a state-changing action.
3. Invoke the selected skill when the action has one. The skill names the
   shared standards it needs.
4. For prompt-driven state-changing work without a skill, read only the
   standards relevant to the affected surface.

`GOVERNANCE.md` owns shared state, approval and scope rules, modes,
communication, continuation, stops, safety, and the final footer. The [operations and handoffs
standard](standards/operations-and-handoffs.md) owns support-record,
explicit-path checkpoint, and detailed handoff procedure. Repository skills
own target checks and step-by-step workflow procedure. The managed root
`AGENTS.md` block supplies the always-loaded routing and footer triggers.

The kit installs six governed skills:

- [roadmap-develop](../.agents/skills/roadmap-develop/SKILL.md) develops
  multi-change strategy and owns owner-driven objective abandonment or
  supersession;
- [change-initiate](../.agents/skills/change-initiate/SKILL.md) turns one
  outcome into a complete OpenSpec plan and stops before implementation;
- [change-update](../.agents/skills/change-update/SKILL.md) corrects an
  approved plan or supplies a read-only correction proposal;
- [change-execute](../.agents/skills/change-execute/SKILL.md) implements or
  resumes the approved execution scope by composing upstream Apply and stops
  before independent review;
- [change-review](../.agents/skills/change-review/SKILL.md) independently
  verifies the result, records findings, and guides the owner through human
  acceptance evidence; and
- [change-complete](../.agents/skills/change-complete/SKILL.md) guards
  acceptance, specification sync, change archive, and authorized roadmap
  effects.

Each skill defines its eligibility and stop boundary. The operations standard
defines the bounded local checkpoint; push remains separately authorized.
Independent review and ordinary checks remain the default. An exact owner
instruction may waive a repository check for one named target and result under
the governance rule; waived checks are recorded honestly and never presented
as passes. Platform and system controls, truthfulness, external authority, and
failed operations remain outside that waiver.

Delivery tasks end when implementation, required documentation, cleanup,
validation, and evidence collection are complete. Review, human acceptance,
completion, archive, and roadmap transitions are recorded by their owning
workflows in the change's `evidence.md`, not as unfinished delivery tasks.
Human acceptance remains explicit after passing review but is sized to the
owner-visible claims and risks that still need judgment. Completion never
infers it from a completion request.

The five change-lifecycle phase names are `planning`, `update`, `execution`,
`review`, and `completion`. `Apply` is the upstream OpenSpec mechanism used
inside execution, not a phase. An embedded Update retains its parent
`execution` or `review` phase. The wrapper and capability remain named
`change-initiate` and `change-initiation`.

## Roadmaps

A roadmap coordinates one functional outcome that needs multiple sequenced
OpenSpec changes. Each item states its outcome, sequence reason, dependencies,
boundaries, and primary real-use scenario. It does not prewrite the later
change plan.

Use `roadmap-develop` to create or maintain a project-owned roadmap. When
important reasoning would overload the roadmap or be lost, the skill may
propose a linked project-owned support brief for owner approval. Active
roadmaps and support documents remain under `roadmaps/`. `change-complete` may
archive them after genuine final-item realization; `roadmap-develop` owns
owner-approved abandonment or supersession.

The [roadmap standard](standards/roadmaps.md) contains the exact agent rules.

For the exact operating rules, follow `GOVERNANCE.md` and the selected skill
rather than this orientation.
