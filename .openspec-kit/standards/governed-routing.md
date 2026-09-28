# Governed routing

Governance interprets the current request and chooses a receiving workflow when
one is needed. That workflow owns admission and execution. A route is not
authority, and a discussion can have no route.

## Invoke confirmation first

For every user turn in a qualified repository-local runtime, run the
no-argument confirmation command and wait for its result before dependent
operations, as described in the
[runtime guide](../docs/agent-action-runtime.md#begin-a-governed-turn).

This supported path is agent-invoked. Instructions and visible output do not
prove automatic invocation or newest-message detection. Hooks are not a
prerequisite for the bounded experiment. A failed entry stops dependent work;
it does not establish an alternate success mode. A remote-only External
Advisory actor consumes its exact handoff under the external-advisory standard
and does not pretend to run a repository-local command.

## Begin with the human request

Read the newest authentic human message after candidate lookup and before
applying stored context.
Distinguish ordinary use or explanation from governed BUILD/CHANGE work.
Do not require Question, Feedback, or Direction labels. Interpret assessment,
approval, narrowing, revocation, and mixed intent naturally.

Read-only does not automatically mean OPERATE: a requested lifecycle review
or protected-meaning planning action remains governed work. Ordinary use of
an accepted capability follows that capability's permission and safety rules.
A mixed operational message must not hide a development restriction or a
contract change.

## Confirm target and authorized entry

Use the newest message, exact prior frame, and relevant evidence to acquire
one roadmap, improvement, or change target and confirm its owner-authorized
lifecycle entry. A non-null entry comes from
Governance's [entry routes](../GOVERNANCE.md#entry-routes); null means no
lifecycle entry. It does not grant workflow admission or describe current
phase. Do not infer entry authority from a branch, checked tasks, or an old
displayed workflow name.

When the target and authorized entry remain unchanged, inherit the frame
without a write, even if an automatic handoff enters another workflow.
A complete same-target entry replacement uses guarded
`amend-authority` with the current generation; changed target or material
semantic uncertainty uses `requalify` and its one current private packet.
Requalification supplies compact repository candidates and placement evidence;
the agent interprets the newest owner message already in the conversation.
An optional `--change` hint and branch text are candidates only. Ordinary
retrieve/no-argument entry never creates a packet or builds the full catalog.
After an ambiguous write result, ordinary entry shows only reconstructable
state; there is no exact mutation replay. New BUILD/CHANGE discussion without
lifecycle entry uses null. A return to a prior target restores its former
entry only when trustworthy owner or workflow evidence shows it remains
applicable and was not revoked or superseded. When consequential
meaning cannot be established, stop that reliance and identify the missing
evidence or exact owner decision.

After awaited ordinary entry, a pure accepted operation follows its own
contract. Qualified direct work and standalone documentation follow the
[supporting paths](../GOVERNANCE.md#supporting-paths) without requalification,
submission, a fake target, or a frame write. A prior frame stays byte-identical.
The current request supplies permission anew; neither supporting path can edit
a governed entity around its owner.

## Continue through workflow-owned handoffs

The selected wrapper applies its own admission, scope, evidence, declaration,
work, checkpoint, and stop rules. It consumes the frame without rewriting it
to reflect its phase. Existing authorized automatic review entry remains
available; the receiving review still applies its gate independently.

A same-turn handoff does not require another Governance invocation solely
because the receiving action changes. Continue when the exact predecessor
result, applicable owner directions, and receiving gate permit it. Do not
compare the receiver's name with `authorizedEntry` as a staleness check.
Otherwise stop at the
existing boundary. Plan Review does not grant execution; Change Review does
not grant Human Acceptance or completion.

Reconsider the frame when new human input or consequential evidence changes
its target or authorized entry. Merely learning the workflow's current state
does not change the frame. A missing workflow fact is resolved
with its owner; do not create a lifecycle database in Governance.
