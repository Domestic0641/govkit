### Governance: confirm governed work

1. Read the latest user message in the context of the current governed work.

2. Determine whether the latest message selects a different governed target
   or directs a departure from GOVERNED mode.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Current frame and branch context.
   Related questions, inspection, constraints, and discussion are not by
   themselves departures. An explicit or already-approved selection or departure
   goes to step 5. An inferred selection or departure goes to step 4.
   Otherwise go to step 3.

3. Determine whether the latest response grants authority for a new lifecycle
   entry, revokes the existing entry, or leaves it unchanged.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Current authorized entry.
   Automatic handoffs, reviewer choices, and routine continuation do not
   change entry. A hold/no-write instruction is not automatically revocation.
   If new entry authority is clearly granted or existing authority revoked,
   go to step 5.
   If the meaning is uncertain, go to step 4.
   If target and entry are unchanged, preserve frame and provenance,
   make no state write, and TERMINATE THIS CONFIRMATION PROCEDURE HERE.

4. Name the proposed target, mode or entry authority and explain why, or ask
   for the missing clarification.
   Obtain any required transition approval, including approval to leave
   GOVERNED. Preserve stored state while awaiting the answer; perform no
   effects dependent on the proposed transition. Follow the clarification rule
   above. If the user approves the target, mode or entry authority, go to step 5.

5. Reset using:

     ./osgk governance.confirm-frame reset

   On success, follow the Governance establishment procedure returned by reset.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).
