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

- **GOVERNED:** develop or change project capabilities or protected project meaning
  through governed workflows, with a roadmap, change or improvement target.
  Includes related discussion and inspection.
- **OPERATE:** use established project capabilities for their accepted purposes.
- **DIRECT:** develop or change project capabilities or protected project meaning
  through your direct instructions and approval within the session, without a
  governed target or lifecycle workflow. Includes related discussion and inspection.
- **READ-ONLY:** answer standalone questions or information requests without
  changing files, outside the context of the other modes.

Protected project meaning covers agreed requirements, behavior, architecture,
policies and workflow rules, including their substance in documentation. The
[mode definitions](../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
are the canonical rules.

For governed work, the agent also confirms the **target** and the **workflow you
authorized entering**. Together these are the governed frame. The frame does
not track task progress or make a workflow ready to run. Each workflow checks
its own prerequisites and permissions.

The agent establishes this state when none exists. On later messages, it checks
whether the current state still fits. Related questions usually preserve it.
Changing an established mode or governed target requires your approval; an
explicit instruction already supplies it. Updating authority to reflect your
instructions needs no additional approval. These changes clear and re-establish
state. A different activity in the same mode does not. Initial establishment and
unchanged confirmation also need no additional approval.
You do not need to run the commands or supply JSON yourself.

For example, “Why does this plan need that test?” continues the current work.
“Work on the reporting change instead” selects a different target.
“Implement the reviewed plan” can authorize execution; asking about execution
does not. “Stop editing” takes effect immediately.

If the agent asks a question or requests clarification during confirmation,
your response continues that confirmation. It checks again only if your reply
materially changes intent or introduces unrelated direction. After confirmation
finishes, answers to workflow questions receive the normal intent check.

Once you authorize a workflow, the agent continues its work and required handoffs
until complete or a concrete boundary requires your decision or more authority.
Routine checkpoints and completed subtasks do not require another prompt.

If the branch changes within the same verified session, the agent reassesses the
working state while retaining the previous mode and target for comparison. It
asks only for missing direction or transition approval, then resets and establishes
the resolved state. Invalid or incompatible private state has a separate recovery
path; it is never silently treated as absent.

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
