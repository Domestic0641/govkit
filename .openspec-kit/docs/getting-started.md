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

You can start with the presiding governed agent: “Develop roadmap X using an
external owner-operated advisory agent.” After any runtime-required progress
updates, its final response is a short handoff that you send to the external
agent. For a clear outbound request,
Operations uses the owner's Direction to make one safe, non-force push of the
exact committed checkpoint and verifies the remote ref before returning that
handoff. A dedicated heading, read-only authority statement, and end marker
show exactly what belongs to the assignment. The prompt remains transient: it
is not written or published, and the ordinary Governance footer is omitted.

You can also start directly with the external agent. Ask it to inspect the
repository at an exact checkpoint and follow the external-advisory route in
root `AGENTS.md`. This inbound/external-first route does not require a prior
governed-agent handoff or automatic push. If a request could mean either
outbound assignment or inbound continuation, the owner is asked to choose
before either packet operation begins.

In either route, the external agent's complete final response is the completed
[External Governed Work Packet](templates/external-governed-work-packet.md),
without wrapper prose or a code fence. You can save that response verbatim as
a Markdown file. The external agent self-checks the packet first. Saving it
does not make it canonical or require permanent retention: the presiding
governed agent still checks its observable procedure basis, current and local
gaps, authority, and proportional source-preservation result before continuing
without repeating reasoning that still applies.
If the reviewed repository state itself cannot be made reachable through one
unambiguous safe destination, or push or verification fails, no outbound
handoff is returned. Other publication or snapshot routes still require their
own authority. See the [shared procedure](../standards/operations-and-handoffs.md#reuse-owner-operated-external-advisory-work)
for the five supported workflows and the limits of the external role.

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
