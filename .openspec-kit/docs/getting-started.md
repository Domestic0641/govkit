# Get started using OSGK

This guide begins after OSGK is installed in your project. For prerequisites,
the qualified Pi/Paseo route, installation, upgrade, or recovery, use the
canonical [install-or-upgrade guide](install-or-upgrade.md).

## Ask for the outcome you need

Describe the result in ordinary language. The agent checks your intent before
continuing and asks when a missing decision affects what it may do.

## Understand confirmation

Confirmation keeps the agent working within the mode, target and authority that currently apply. GOVERNED covers capability or protected-meaning change and related work for a target. OPERATE uses accepted capabilities for their accepted purposes. DIRECT is explicitly instructed and approved project-changing work outside the governed lifecycle. READ-ONLY is standalone information/inspection without mutation or operational effects and outside active work in the other modes.

The qualified Pi integration supplies Governance instructions once when a new human message is delivered. The generated AGENTS rules remain available during normal work. Internal tool calls and model continuations do not cause another automatic Governance injection. Missing or unqualified required context stops dependent work rather than authorizing it. See [the runtime guide](agent-action-runtime.md#human-input-and-single-delivery-lifetime) for context qualification and native recording. Submit a changed authorized state through current validation; unchanged state needs no resubmission.

When the agent needs a missing Governance decision, it asks a direct question and waits for your answer. Your reply is treated as a new message and assessed together with the question and current conversation. There is no special confirmation phrase or reply format. A clear answer proceeds without repeating the question; an unclear answer may require only the remaining decision. An unchanged mode/frame does not need to be submitted again.

Related questions stay with their work. Different accepted operations can stay OPERATE. Additional DIRECT scope may need approval without requiring another mode. New protected implications still receive an explanation and an informed choice about DIRECT versus GOVERNED.

When mode or target changes, the agent compares the proposal with current state and checks approval before submitting a new determination. Your existing approval of the exact destination avoids a duplicate question. Rejection leaves the prior determination as context, while withdrawn permission stays withdrawn. A changed determination is recorded as a new result; no reset is required. Standalone discussion of a target or protected meaning uses READ-ONLY until you authorize work.

A GOVERNED frame records entry authority, not current workflow progress. Restoring the same continuing work resumes its applicable workflow/gate rather than restarting the original entry. Restrictions and revocations apply immediately, and every receiving workflow keeps its own gate.

The owner view shows Command, Routing, Actions and Effects; implementation details expand when needed. Reads are observations; native session-history append is the current write effect. Inspect the source-backed [action guide](agent-action-runtime.md#inspect-and-edit-an-action) and shared catalog. The catalog is an owner/maintainer view; it is not printed into every ordinary agent turn. You do not need to run confirmation commands or supply JSON yourself.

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

## Use an external advisor for independent reasoning

During an eligible lifecycle phase, you can ask an external agent with GitHub access to provide independent advice through the [External Advisory procedure](../standards/external-advisory.md). Its reasoning starts read-only. Improvement Capture alone can later use the existing improvement packet and draft-PR route after exact owner approvals.

This is particularly useful when you want a more capable or higher-reasoning model to do intensive research, exploration, planning, architecture, review, or significant document drafting. The external advisor can develop detailed recommendations or a blueprint for the governed agent to use, but the governed workflow retains local validation, required decisions, writes, acceptance, and lifecycle authority.

You can ask your governed agent to prepare the advisory assignment, or start directly with the external advisor. External Advisory is optional; the governed agent can perform the complete lifecycle without it.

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
- [Governance rules](../standards/governed-routing.md) — the decision rules used
  by the agent, for readers who need the exact contract.
- [Install or upgrade](install-or-upgrade.md) — the single user procedure for
  setup, upgrade, recovery, compatible harnesses, and the Pi extension.
- [Improvement proposals](improvement-proposals.md) — capture and disposition
  an opportunity without silently creating roadmap or change scope.


### Reference-only actions and stable project policy

The three actions reference generated AGENTS policy. Required current context must be qualified; missing or stale instructions stop dependent work. See [the runtime guide](agent-action-runtime.md#generated-stable-rules). No live reload or activation follows from generation.

### Simplified confirmation and working mode guidance

Establish determines/clarifies intent and submits a complete authorized state.
Continue answers pure informational questions under the current state; actual
work direction uses Frame Decision Rules, clarifies unclear/implied intent and
retains or submits the state. Explicit mode or GOVERNED target/entry workflow
direction needs no repeated confirmation. Mixed messages still assess explicit
work direction. Both procedures pause dependent work while unresolved and retain
safe resolving inspection and failure recovery. Returned After Validation applies
[working mode guidance](../../AGENTS.md#working-mode-guidance); validation grants
no action permission. DIRECT mode may validate without duplicate mode confirmation,
but implications and informed bounded scope approval remain required before project-changing effects. Recommend GOVERNED only when DIRECT was not explicitly selected for that work. Native/receiving gates remain independent.
