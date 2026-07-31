# OpenSpec Governance Kit

The kit helps an owner and an agent keep one visible governance context while
they plan, deliver, review, and complete bounded project work. The owner can
stay in one conversation, see the current lifecycle gate, and supply only the
decisions or approvals that actually require human judgment.

The distributable payload has two roots:

- `.openspec-kit/` contains governance, shared standards, installed-user
  documentation, and blank templates.
- `.agents/skills/` contains the eight kit-delivered workflows listed below.

Everything else belongs to the project. The kit does not own project source,
documentation, roadmaps, OpenSpec records, or root instructions outside the
marked kit block in `AGENTS.md`.

## Keep one thread understandable

The managed `AGENTS.md` kernel lets a complete reliable governed frame carry
related read-only input, already-authorized work in the active phase, an exact
recorded owner decision, and a separately invoked exact next lifecycle action
without rereading the complete [governance contract](GOVERNANCE.md). The
selected skill still performs its exact eligibility, authority, overlap,
safety, evidence, declaration, checkpoint, and stop checks.

The kernel loads the complete contract before frame reconstruction or
requalification, a possible protected-plan change, a material expansion of
the target, route, authority, scope, risk, consequences, evidence,
permissions, or external effects, an unrecorded route or retained-gate bypass,
an owner override, or resolution of a skill input that contradicts the
inherited frame.

The complete contract defines the frame for a coherent work thread. The frame
names the target, lifecycle position, phase, mode, authority, scope and
evidence dependencies, trusted checkpoint, authorized sequence, and
outstanding decisions.

A related message normally preserves that frame:

- a Question receives a read-only answer;
- Feedback receives assessment and a recommendation; and
- Direction may continue already-qualified work or authorize only an exact
  result after its effects and ordinary permission checks are known.

The frame is requalified when the target or lifecycle position changes,
protected plan meaning may change, authority, scope, risk, consequences, or
evidence dependencies expand materially, or the checkpoint is no longer
reliable. Repository records help reconstruct the frame but never activate a
phase.

The complete state declaration appears before mutation and includes approved
scope. The shorter footer reports the current lifecycle position at handoff
and omits approved scope. Neither surface grants authority by itself.

## Use five primary actions

Most governed work follows five owner-facing actions:

1. **Roadmap** — use
   [roadmap-develop](../.agents/skills/roadmap-develop/SKILL.md) when one
   objective needs several sequenced changes.
2. **Initiate** — use
   [change-initiate](../.agents/skills/change-initiate/SKILL.md) to create the
   first complete Apply-ready plan for one bounded outcome.
3. **Execute** — use
   [change-execute](../.agents/skills/change-execute/SKILL.md) to approve and
   implement the current unchanged plan through its execution checkpoint.
4. **Review** — use
   [change-review](../.agents/skills/change-review/SKILL.md) for fresh
   independent delivery review and owner acceptance readiness.
5. **Complete** — use
   [change-complete](../.agents/skills/change-complete/SKILL.md) to guard
   accepted-spec synchronization, archive, and authorized roadmap effects.

Each action qualifies its exact target and prerequisites before entering its
phase. Completion of one action does not automatically start the next.
An Apply-ready plan is complete, coherent, validated, and ready to implement.
Execute accepts only its current unchanged version. Execute stops at a frozen
delivery checkpoint; Review independently verifies that delivery and prepares
the owner's acceptance decision; Complete begins only after current passing
review and explicit acceptance.

## Use supporting actions when needed

[Plan Review](../.agents/skills/plan-review/SKILL.md) directly requests one
read-only independent review of a complete Apply-ready plan before execution.
It creates no lifecycle phase, edits no plan, and grants no delivery authority.
Actionable findings go to Change Update as Feedback.

[Change Update](../.agents/skills/change-update/SKILL.md) assesses or
coherently changes one existing complete plan. It may be standalone or
embedded in planning, execution, or review, but it never edits implementation
or certifies its own correction.

[Manage Documentation](../.agents/skills/manage-documentation/SKILL.md) begins
with a read-only documentation assessment. A later exact approval may
authorize a bounded prompt-driven documentation-only update. Substantive
documentation, workflow, permission, architecture, accepted-decision, or
kit-governance corrections go to the current lifecycle owner without
automatic invocation: Change Initiate before a complete plan, Change Update
for an existing complete-plan correction, or the active lifecycle workflow
when work is underway. See the
[documentation-management guide](docs/documentation-management.md).

The kit technically has six phase-entering roadmap and lifecycle skills plus
supporting Plan Review and Manage Documentation: eight delivered skills in
total. In the owner-facing model, Change Update is a supporting corrective
action rather than a primary delivery step. When invoked alone it enters
`Phase: update`; when embedded, it retains its planning, execution, or review
parent phase.

## Know which decisions remain with the owner

The owner retains:

- approval of a settled plan or exact material correction;
- consequential choices that evidence and accepted rules cannot resolve;
- human acceptance of owner-visible results;
- exact waivers of repository-required prerequisites; and
- permission for destructive, external, publication, deployment, or other
  separately controlled effects.

An owner does not need to select internal mechanics for an already authorized
correction. The governing workflow chooses the smallest eligible route. It
returns for a decision only when the exact result or a material consequence
remains unresolved.

The [feedback and correction standard](standards/feedback-and-corrections.md)
defines protected approved-plan meaning, impact reconciliation, human
judgment, records, and correction routes. A change to a settled mechanism,
package, architecture, permission, failure path, proof, or acceptance method
can be material even when the high-level goal stays the same.

## Follow the operational contracts

- [Governance](GOVERNANCE.md) owns the visible frame, input types, authority,
  lifecycle prequalification, modes, state declaration, stops, safety, and
  footer.
- [Operations and handoffs](standards/operations-and-handoffs.md) owns durable
  support records, overlap checks, explicit-path Git checkpoints, and detailed
  handoffs.
- [Planning and exploration](standards/planning-and-exploration.md) owns the
  current independent plan-review method.
- [Documentation](standards/documentation.md) and the
  [documentation map](standards/documentation-map.md) own documentation
  quality, placement, relationships, and fresh-reader checks.
- The selected skill owns exact eligibility, phase-specific procedure,
  permitted writes, evidence, checkpoint, and stop.

The root managed `AGENTS.md` block is the short always-loaded kernel. It
handles only its stated ordinary cases and tells the agent when to load
Governance. For a governed action, apply that loading test, then follow the
reliable frame or Governance as applicable, the selected skill, and its
task-specific standards.

## Understand records and lifecycle boundaries

Delivery tasks end when implementation, required documentation, cleanup,
validation, and evidence collection are complete. Independent review, human
acceptance, completion, archive, and roadmap transitions remain later
lifecycle results in `evidence.md`, not unfinished delivery tasks.

Before execution, `plan-review.md` records material feedback and independent
review about a complete plan. After execution begins, `findings.md` records
material Feedback Items and Review Findings when needed, while `evidence.md`
records actual implementation, validation, review, acceptance, completion,
and archive results.

The lifecycle phase names are `planning`, `update`, `execution`, `review`, and
`completion`; Roadmap Develop uses `roadmap development`. Upstream OpenSpec
Apply, Verify, Sync, Archive, Explore, and Update are composed mechanisms, not
Governance Kit phases.

For normative roadmap behavior, use the
[roadmap standard](standards/roadmaps.md). For the exact operating decision,
follow [Governance](GOVERNANCE.md) and the selected skill rather than this
orientation.
