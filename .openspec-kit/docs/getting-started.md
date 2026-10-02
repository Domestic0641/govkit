# Get started using OSGK

This guide begins after OSGK is installed in your project. For prerequisites,
compatible Codex and Pi harnesses, installation, upgrade, or recovery, use the
canonical [install-or-upgrade guide](install-or-upgrade.md).

## Ask for the outcome you need

Describe the result in ordinary language. The agent checks your intent before
continuing and asks when a missing decision affects what it may do.

## Understand confirmation

Confirmation keeps the agent working on what you currently intend. It identifies
one working mode:

- **GOVERNED:** plan, discuss, deliver or review a roadmap, OpenSpec change or
  improvement through its workflow.
- **OPERATE:** use an existing capability for its accepted purpose.
- **DIRECT:** make an approved, bounded project edit outside that lifecycle.
- **READ-ONLY:** answer a standalone question or inspect information.

For governed work, the agent also confirms the **target** and the **workflow you
authorized entering**. Together these are the governed frame. The frame does
not track task progress or make a workflow ready to run. Each workflow checks
its own prerequisites and permissions.

The agent establishes this state when none exists. On later messages, it checks
whether the current state still fits. Related questions usually preserve it.
Selecting another target, leaving governed work, or granting or revoking entry
authority may require clearing it and establishing the newly intended state.
You do not need to run the commands or supply JSON yourself.

For example, “Why does this plan need that test?” continues the current work.
“Work on the reporting change instead” selects a different target.
“Implement the reviewed plan” can authorize execution; asking about execution
does not. “Stop editing” takes effect immediately.

The agent may ask a question to finish confirmation. Your direct answer resumes
that decision. Once confirmation is complete, answers to workflow questions
receive the normal intent check. A reply that adds a separate request must be
considered as a whole, rather than treating its first “yes” as blanket approval.

Work affecting accepted behavior, policy or architecture normally uses GOVERNED.
You may knowingly choose a bounded DIRECT edit after the agent explains the
implications and recommends the governed route. That choice still needs exact
scope and cannot waive unrelated permissions or safeguards.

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
