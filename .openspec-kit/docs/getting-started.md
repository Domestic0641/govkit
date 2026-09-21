# Get started using OSGK

This guide begins after OSGK is installed in your project. For prerequisites,
compatible Codex and Pi harnesses, installation, upgrade, or recovery, use the
canonical [install-or-upgrade guide](install-or-upgrade.md).

## Ask for the outcome you need

Describe the result in ordinary language. The agent first decides whether you
are asking a question, providing feedback, operating an accepted project
capability, or changing the project.

Questions and ordinary operations do not create an OSGK development phase.
Work that changes source, architecture, specifications, governing policy,
workflows, or deployment contracts enters the governed lifecycle.

## Follow the lifecycle

For a project change, OSGK keeps the target, authority, scope, evidence,
checkpoint, and next decision visible. Most work uses these owner actions:

1. **Change Initiate** turns one authorized outcome into a complete plan.
2. **Plan Review** challenges that plan before implementation.
3. **Change Execute** implements and proves the stable plan.
4. **Change Review** checks delivery and presents any Human Acceptance items.
5. **Change Complete** synchronizes specifications and archives an accepted
   change.

Use **Roadmap Develop** first when one strategic objective genuinely requires
multiple sequenced changes. Use **Improvement Capture** when you want to
preserve an evidence-backed opportunity without authorizing implementation.

The agent continues through automatic review handoffs. It returns control when
the requested result is complete, one exact approval or human judgment remains,
or a concrete blocker prevents safe progress.

### Use an external advisory agent for the heavy reading

You can start with the governed agent: “Develop roadmap X using an external
advisory agent.” It returns a complete outbound assignment for you to send. If
the external advisory agent needs repository state that is not already
reachable, the governed agent uses Operations' separately authorized
exact-state transfer and publication mechanics first.

You can also start directly with the external advisory agent. Ask it to inspect
the repository at an exact checkpoint and follow the External Advisory link in
root `AGENTS.md`. This route does not require a prior governed-agent session or
automatic publication.

For inbound continuation, give the governed agent the completed [External
Governed Work Packet](templates/external-governed-work-packet.md) and ask it to
continue. It validates current host facts and governing gates without repeating
reasoning that still applies. It asks which route you intend only when your
request and supplied material are genuinely ambiguous.

See [External advisory work](../standards/external-advisory.md) for the five
eligible workflows, outbound and return transports, host validation, adoption,
and source preservation. See [Operations and
handoffs](../standards/operations-and-handoffs.md#hand-off-exact-state-between-agents-or-environments)
only when an agent or environment needs exact state transferred or published.

## Know what you control

Planning approval does not authorize implementation. Passing tests does not
substitute for Human Acceptance. Acceptance does not authorize completion,
publication, deployment, or another external effect unless you grant that
authority explicitly.

Each final handoff states the current lifecycle position, checkpoint, and one
eligible next action. You can ask a question at any time without changing the
active phase or granting new authority.

## Find detailed guidance

- [Kit overview](../README.md) — owner workflow and primary references.
- [Governance](../GOVERNANCE.md) — authority, routing, declarations, stops, and
  handoffs.
- [Install or upgrade](install-or-upgrade.md) — the single user procedure for
  setup, upgrade, recovery, compatible harnesses, and the Pi extension.
- [Improvement proposals](improvement-proposals.md) — capture and disposition
  an opportunity without silently creating roadmap or change scope.
