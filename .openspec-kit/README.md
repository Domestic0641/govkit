# OpenSpec Governance Kit

This directory contains the governance guidance and templates installed by the
kit. The kit helps an owner and an agent select an appropriate action, finish
its approved scope, and keep evidence and decisions durable.

The distributable payload has two roots:

- `.openspec-kit/` contains kit-owned governance, standards, documentation, and
  blank templates.
- `.agents/skills/` contains the named distributable custom workflows listed
  below. A consuming project may also keep its own skills under that parent
  directory.

Everything else belongs to the project. In particular, the kit does not own a
project's root `README.md`, root documentation, OpenSpec changes, live
roadmaps, source code, or content outside the marked kit section in
`AGENTS.md`.

The [documentation standard](standards/documentation.md) explains which
documentation workflow applies; what knowledge, audiences, accuracy,
placement, progressive disclosure, relationships, writing, and repetition
require; how a change plans the work; and how to check writing as a new reader.
The [documentation map](standards/documentation-map.md) gives default project,
OpenSpec, and roadmap locations and explains when a project needs its own
local map.

## Where to start

1. Read the marked kit section in the project's root `AGENTS.md`.
2. Use [GOVERNANCE.md](GOVERNANCE.md) to route the request and establish its
   permission and boundaries. A state-changing action edits files, creates a
   commit, archives records, or changes an external system. Questions and
   read-only inspection are still governed but normally remain prompt-driven
   with `Phase: None`.
3. Develop a roadmap only when one objective needs multiple sequenced changes.
4. For one bounded outcome, initiate its plan, execute the approved plan,
   obtain fresh independent review and owner acceptance, then complete it.
5. Use Update only when an approved plan materially needs correction.
6. For small prompt-driven state changes without a skill, read only the
   standards relevant to the affected surface.

`GOVERNANCE.md` owns shared state, approval and scope rules, modes,
communication, continuation, stops, safety, and the final footer. The [operations and handoffs
standard](standards/operations-and-handoffs.md) owns support-record,
explicit-path checkpoint, and detailed handoff procedure. Repository skills
own target checks and step-by-step workflow procedure. The managed root
`AGENTS.md` block supplies the always-loaded routing and footer triggers.

## Follow the normal governed workflow

Most work follows this sequence:

1. `roadmap-develop` defines strategy only when several changes must be
   sequenced.
2. `change-initiate` plans one bounded outcome and stops before implementation.
3. `change-execute` implements the approved plan and stops before review.
4. `change-review` independently checks the result and prepares owner
   acceptance.
5. `change-complete` guards specification sync, archive, and authorized roadmap
   effects after review and acceptance.

Use `change-update` when material feedback or new facts make an approved plan
inaccurate. It corrects that plan without itself granting implementation.

Completed change plans and roadmap recommendations receive proportional
independent challenge before their approval boundary. The shared
[planning-and-exploration
standard](standards/planning-and-exploration.md#independently-review-a-completed-plan)
classifies review as required, recommended, or not needed from consequences,
reversibility, uncertainty, architecture, boundaries, decision cost, risk,
and proof. File and task counts alone do not decide.

`change-initiate` reviews a completed pending plan; `roadmap-develop` reviews
a complete recommendation before asking for approval; and `change-update`
supports owner-requested assessment of an approved plan and re-review of
materially changed planning surfaces. The reviewer is context-isolated and
read-only. The owning workflow decides every finding and makes every edit.

Change-plan review uses the conditional `plan-review.md` support record: it is
not an Apply-required artifact, but is created whenever review runs, is
requested or pending, or is declined or waived.
Post-execution `change-review` uses `findings.md`; the two records and review
boundaries are distinct. For Codex, the recommended minimum reviewer is
`gpt-5.6-sol` with medium reasoning, escalating to high reasoning for highly
complex or high-risk work. Other hosts use an equivalent advanced reviewer
and state model-control limitations truthfully.

Owners can request review of a pending plan with a fresh
`change-initiate <change>` task, or assessment of an approved plan with
`change-update <change>`. If required reviewer isolation is unavailable, the
owning workflow returns a copyable fresh-task prompt and preserves the pending
change plan in a checkpoint. An unwritten roadmap recommendation is embedded
in that prompt and remains unwritten until owner approval. This planning
review never replaces post-execution `change-review`.

### Governed roadmap and lifecycle skills

The kit installs these six phase-entering governed skills:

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

### Supporting documentation skill

`manage-documentation` is also delivered with the kit. It begins with a
read-only assessment and does not enter a formal phase. It may apply an exactly
approved bounded prompt-driven documentation update or route a durable change
to `change-initiate`; see the
[documentation-management guide](docs/documentation-management.md).

## What owners should expect

Each governed action has prerequisites and may need owner approval before it
can change repository state or move to the next phase. For example, completing
a change normally requires finished delivery work, recorded evidence, a fresh
independent review, resolved blocking findings, and explicit owner acceptance.

The owner may explicitly override a repository-required prerequisite for one
named target and result. Use this option judiciously. Before acting, the agent
must state what will be skipped and any known risk. The skipped prerequisite
is recorded as `waived`, not `passed`, and an exact override does not require a
second confirmation. Platform and system controls, truthfulness, authority
over other people or external systems, and failed operations cannot be
overridden.

Every change plan includes human acceptance so the owner can judge whether the
delivered outcome is actually acceptable, not merely whether automated checks
passed. After independent review, `change-review` offers either a guided
walkthrough of those acceptance items or one combined response. In the guided
route, the agent explains each claim, available evidence, requested
observation or decision, expected result, and safe alternatives before asking
for the owner's result.

If material feedback arrives after execution, the owner first chooses whether
to assess it independently with `change-review` or implement it now. The
[governance contract](GOVERNANCE.md#owner-choice-after-completed-execution-feedback)
explains that choice; the owner does not need to select the internal correction
workflow.

Delivery tasks end when implementation, required documentation, cleanup,
validation, and evidence collection are complete. Later review, owner
acceptance, completion, archive, and roadmap results are recorded in the
change's `evidence.md`; they do not remain as unfinished delivery tasks.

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
