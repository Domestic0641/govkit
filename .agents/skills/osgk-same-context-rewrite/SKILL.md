---
name: osgk-same-context-rewrite
description: Rewrite qualifying writing in the producing conversation while preserving necessary meaning and returning unresolved ambiguity to the parent workflow.
---

# Same-context rewrite

This is a bounded supporting operation. The parent workflow supplies the
reader, purpose, authorized targets, timing, and authority boundary. The
operation runs in the producing agent's current conversation and returns to
that workflow immediately.

It does not choose a lifecycle route, grant authority, select a model or
agent, dispatch another context, call an external service, edit a file, create
durable state, establish approval or review, or decide that a result is ready.

## START

1. List every passage supplied for rewriting, using its file or conversation
   location and the section or passage that carries the decision, action,
   consequence, or explanation.
2. For each passage, record the intended reader and what that reader needs to
   understand or do, using the audience and purpose supplied by the parent
   workflow. Different passages may have different readers or purposes. Do not
   infer a new audience, decision, permission, or scope.
3. Keep required structured metadata, commands, identifiers, quoted evidence,
   code, and immutable historical records unchanged unless the parent has
   explicitly declared explanatory text around them as a target. Do not
   rewrite the whole conversation or tentative brainstorming.

## REWRITE

### Structurally rewrite procedural and technical documents

Use Documentation's [execution-path drafting method](../../../.openspec-kit/standards/documentation.md#draft-procedural-and-technical-documents-from-the-execution-path) to establish the reader's path and canonical owners. Documentation owns that method; this skill performs the local START / REWRITE / RECONCILE operation on the authorized text.

When the target is procedural or technical documentation, do not assume the source section order is correct. Before rewriting, identify the execution path, canonical rule owners, duplicated explanation, misplaced detail, mixed actors, and hidden procedural sequences.

During rewrite, organize around execution, move information to the point of need, make sequences explicit with numbered steps, consolidate shared requirements, replace copied procedures with exact canonical references, and separate actors and lifecycle phases. Preserve authority and technical meaning. When the structure itself causes the problem, return a coherent replacement section or document rather than local edits. Do not preserve the original structure merely to minimize the diff.

For each declared target, make an actual rewrite attempt in this conversation
and compare the candidate with its source. Use simpler, more direct language,
lead with the practical point, remove background the reader does not need, and
explain necessary technical terms in context. Reject a candidate that adds
jargon or abstraction without necessary precision or otherwise makes the
passage harder to understand.

When a passage is durable documentation, the parent workflow separately
applies the normative [Documentation requirements](../../../.openspec-kit/standards/documentation.md#documentation-requirements).
This operation does not decide completeness, factual accuracy, placement,
navigation, canonical ownership, or readiness.

Preserve every necessary permission, condition, exception, safeguard,
uncertainty, identifier, reference, responsibility, consequence, and stop.
When precise technical language, a required identifier, or clear
owner-approved wording must remain, keep it, make its purpose clear where
useful, and record why substantial retention was necessary. When the attempt
produces no clearer faithful alternative, return the clearer source wording
and state that concrete reason in the separate reconciliation. An already-clear
passage still receives a genuine attempt and source comparison; it is not
reported as a pass or as exempt from rewriting. Change for its own sake is not
an improvement.

If simplification would require guessing protected meaning, authority,
permission, a condition, an exception, a safeguard, uncertainty, or a stop,
do not invent wording. Mark the affected target unresolved and state the exact
meaning that the parent must resolve.

## RECONCILE / COMPLETE

Reconcile the actual result against the START inventory. Account for every
target as one of:

- materially simplified, with its rewritten text;
- substantially retained, with the reason precision, a required token, or the
  source's greater clarity was necessary; or
- unresolved, with the ambiguity and the parent route that must resolve it.

Return the rewritten text and coverage reconciliation separately to the
invoking workflow. Never return `PASS`, “already clear,” or “no rewrite
needed.” Rewrite completion is not evidence of fidelity by itself and does
not authorize the parent to write, confirm, review, stabilize, accept, or
complete anything. The parent applies or presents the rewritten text normally,
preserves reconciliation in its existing record only when needed, and handles
unresolved meaning through its existing route.

Keep operation metadata out of the rewritten content. Do not add this skill's
name, stages, target inventory, classifications, reconciliation, or completion
report to a document, protected-meaning explanation, authorization summary,
acceptance request, or lifecycle handoff unless the operation itself is part of
the subject the reader needs to understand.
