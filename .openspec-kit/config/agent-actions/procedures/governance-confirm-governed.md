### Governance: confirm governed work

1. Read the latest user message in the context of the current governed work.

2. Determine whether the latest response indicates a change to the current
   governed target or an intended departure from governed work.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Current frame and branch context.
   Related questions, inspection, constraints, and discussion are not by
   themselves departures. An explicit or already-approved change goes to
   step 5. An inferred change goes to step 4. Otherwise go to step 3.

3. Determine whether the latest response grants authority for a new lifecycle
   entry, revokes the existing entry, or leaves it unchanged.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Current authorized entry.
   Automatic handoffs, reviewer choices, and routine continuation do not
   change entry. A hold/no-write instruction is not automatically revocation.
   If entry clearly changed or was revoked, go to step 5.
   If the meaning is uncertain, go to step 4.
   If target and entry are unchanged, preserve frame and provenance,
   make no state write, and TERMINATE THIS CONFIRMATION PROCEDURE HERE.

4. State the proposed change and its reason, or ask the missing clarification.
   Obtain any required transition approval, including approval to leave
   GOVERNED. Preserve stored state while awaiting the answer; perform no
   effects dependent on the proposed transition. Consume a direct answer
   under Procedural-response continuity. Rejection retains the current state;
   approval proceeds to step 5. Apply new stops/revocations immediately.

5. Reset using:

     ./osgk governance.confirm-frame reset

   On success, stop following this procedure and follow the complete Governance establishment
   procedure returned by reset. Do not reconstruct the new
   target/entry using a second copy of establishment instructions here.

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [Procedural-response continuity](../../../standards/governed-routing.md#procedural-response-continuity).
