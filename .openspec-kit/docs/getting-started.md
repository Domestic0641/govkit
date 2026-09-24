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

### Use an external advisory agent when it helps

You can start with the governed agent: “Develop roadmap X using an external
advisory agent.” It returns a complete outbound assignment for you to send. If
the exact Git checkpoint is not already remotely reachable, a clear qualified
outbound request authorizes one safe non-force publication attempt for remote
inspection. The governed agent uses Operations'
exact-state transfer mechanics and independently verifies the remote checkpoint
before returning the assignment. An unsafe or unverifiable transfer returns a
blocker, not a local worktree path or an external assignment.

You can also start directly with an external advisory agent: “Inspect this
repository at remotely accessible Git checkpoint X, follow `AGENTS.md` and its
External Advisory procedure, and propose the first plan for Y.” It discovers the owning skill
and the methods the assignment triggers. This route does not require a prior
governed-agent session or automatic publication.

For inbound continuation, give the governed agent the completed [External
Governed Work Packet](templates/external-governed-work-packet.md) and ask it to
continue. It validates current host facts and governing gates without repeating
reasoning that still applies. It asks which route you intend only when your
request and supplied material are genuinely ambiguous.

An external advisor inspects an exact remotely accessible Git checkpoint under
either starting route. ChatGPT is one possible advisor, not a required service.
If only a local checkout or unpublished commit is available, the advisor needs
a qualified remote checkpoint before inspecting repository state. The outbound
assignment needs no Issue. For remote return, the advisor shows you a faithful
summary for Plan or Change Review, the entire
exact agent-facing packet, and the repository and existing Issue or proposed
creation of one dedicated Issue. It then asks directly whether to publish that
packet there. Only your exact Direction permits publication; a changed packet
needs a new preview and Direction. The summary and publication discussion stay
outside the published agent packet. The advisor also tells you whether that
publication decision would cover a later conditional state-only close of the
same Issue. It must finish by showing the destination and asking you directly
whether to publish the final preview.
The [Issue return procedure](../standards/operations-and-handoffs.md#return-an-external-advisory-packet-through-an-issue)
checks the destination and complete published text; if it cannot do so safely,
the advisor returns the packet manually. After verified publication, it
automatically returns a short receiving-agent handoff with the Issue locator,
inspected checkpoint, and instructions to check the canonical workspace and
applicable Paseo session placement before mutation. The complete packet stays
in the Issue. The receiving Codex agent qualifies its workflow, assesses the
advice, and records what it used, narrowed, rejected, or superseded in local
project records. Those records must let a later agent continue without the
Issue; when the normal records lack useful detail, the agent adds it to existing
local support. A production Issue stays open while resulting authorized work
is active. If your exact publication Direction disclosed conditional closure,
the receiving agent may close that same Issue after local preservation and the
work's stable terminal gate, with an identity and content check before closure
and read-back afterward. Rejected advice or a result with no authorized
mutation needs separate closure authority. Closing an Issue does not accept a
change. A packet never starts a workflow by itself. You may use
Codex for the entire workflow without an external advisor or Issue.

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
