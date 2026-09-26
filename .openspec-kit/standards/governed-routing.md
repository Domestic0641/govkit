# Governed routing

Governance interprets the current request and chooses where work should enter.
The receiving workflow owns admission and execution. A route is not authority.

## Invoke confirmation first

For a governed user turn, run the confirmation command in the
[runtime guide](../docs/agent-action-runtime.md#begin-a-governed-turn) before
other task operations, except the minimum trusted bootstrap or recovery
needed to invoke it.

This supported path is agent-invoked. Instructions and visible output do not
prove automatic invocation or newest-message detection. Hooks are not a
prerequisite for the bounded experiment. Do not use a suspect candidate
mechanism to qualify itself; follow the runtime guide's trusted-source
recovery route.

## Begin with the human request

Read the newest authentic human message before applying stored context.
Distinguish ordinary use or explanation from governed BUILD/CHANGE work.
Do not require Question, Feedback, or Direction labels. Interpret assessment,
approval, narrowing, revocation, and mixed intent naturally.

Read-only does not automatically mean OPERATE: a requested lifecycle review
or protected-meaning planning action remains governed work. Ordinary use of
an accepted capability follows that capability's permission and safety rules.
A mixed operational message must not hide a development restriction or a
contract change.

## Confirm target, then authority, then route

Use the newest message, exact prior frame, and relevant evidence to confirm
target, then authority. Collect additional evidence only when it can resolve
those meanings or the entry route.

Return one route from Governance's [entry routes](../GOVERNANCE.md#entry-routes)
after read-only inheritance, same-target authority amendment, or full
qualification. The route is selected from the current
request and canonical workflow evidence; do not infer an active phase from a
branch, checked tasks, or an old displayed route. A valid route identifies an
existing skill entry or an already-permitted direct-work path. It does not
run the action, pass its gate, or enlarge permission.

When the target and authority remain unchanged, the frame may be inherited
without a route-submission command, even if this invocation routes somewhere
different. A complete same-target authority replacement uses guarded
`amend-authority`; changed target or material semantic uncertainty uses
`requalify`. When consequential
meaning cannot be established, stop that reliance and identify the missing
evidence or exact owner decision.

## Continue through workflow-owned handoffs

The selected wrapper applies its own admission, scope, evidence, declaration,
work, checkpoint, and stop rules. It consumes the frame without rewriting it
to reflect its phase. Existing authorized automatic review entry remains
available; the receiving review still applies its gate independently.

A same-turn handoff does not require another Governance invocation solely
because the receiving action changes. Continue when the grant and canonical
handoff rules permit it and the receiving gate passes. Otherwise stop at the
existing boundary. Plan Review does not grant execution; Change Review does
not grant Human Acceptance or completion.

Reconsider the frame when new human input or consequential evidence changes
its target or authority. Merely learning the workflow's current state changes
the route, not necessarily the frame. A missing workflow fact is resolved
with its owner; do not create a lifecycle database in Governance.
