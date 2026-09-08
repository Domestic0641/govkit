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

1. Identify the intended reader and the practical purpose from the parent
   workflow. Do not infer a new audience, decision, permission, or scope.
2. Enumerate every material writing target supplied by the parent, using its
   file or conversation location and the section or passage that carries the
   decision, action, consequence, or explanation.
3. Keep required structured metadata, commands, identifiers, quoted evidence,
   code, and immutable historical records unchanged unless the parent has
   explicitly declared explanatory text around them as a target. Do not
   rewrite the whole conversation or tentative brainstorming.

## REWRITE

For each declared target, make an actual rewrite attempt in this conversation.
Use simpler, more direct language, lead with the practical point, remove
background the reader does not need, and explain necessary technical terms in
context.

Preserve every necessary permission, condition, exception, safeguard,
uncertainty, identifier, reference, responsibility, consequence, and stop.
When precise technical language or a required identifier must remain, keep it,
make its purpose clear where useful, and record why substantial retention was
necessary. An already-clear passage still receives a genuine attempt; it is
not reported as a pass or as exempt from rewriting.

If simplification would require guessing protected meaning, authority,
permission, a condition, an exception, a safeguard, uncertainty, or a stop,
do not invent wording. Mark the affected target unresolved and state the exact
meaning that the parent must resolve.

## RECONCILE / COMPLETE

Reconcile the actual result against the START inventory. Account for every
target as one of:

- materially simplified, with its rewritten text;
- substantially retained, with the reason precision or a required token was
  necessary; or
- unresolved, with the ambiguity and the parent route that must resolve it.

Return the rewritten text and this coverage reconciliation immediately to the
invoking workflow. Never return `PASS`, “already clear,” or “no rewrite
needed.” Rewrite completion is not evidence of fidelity by itself and does
not authorize the parent to write, confirm, review, stabilize, accept, or
complete anything. The parent applies the authorized text, preserves the
reconciliation in its existing record when needed, and handles any unresolved
meaning through its existing route.
