### Governance: confirm operational work

1. Read the latest user message in the context of the operational activity
   immediately preceding it. The mode record contains no capability/task scope.

2. Check for departure from that activity using the referenced semantic rule.
   Indicators include a governed subject, a request to change accepted
   capability behavior rather than use it, unrelated requested work, or a
   substantial shift in operational focus. A related question, diagnostic,
   or another normal operation in the same activity is not a departure.

3. If the current activity remains OPERATE, make no state write and
   TERMINATE THIS CONFIRMATION PROCEDURE HERE. Apply the capability's own
   permissions to the next operation; inheritance is not approval.

4. If the owner explicitly directed or already approved the departure,
   go to step 6. If it is inferred, go to step 5.

5. Recommend the mode transition and explain why. Recommend GOVERNED when
   accepted behavior/protected meaning would change. The owner may approve
   it or knowingly choose bounded DIRECT work. Preserve OPERATE and stop
   transition-dependent effects until the decision is resolved. Consume a
   direct answer under Procedural-response continuity.

6. Run ./osgk governance.confirm-frame reset and follow its returned Governance establishment
   procedure. Reset may legitimately lead back to OPERATE
   when a different operational activity has been explicitly selected.

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

At step 5 explain protected implications and concrete proposed DIRECT scope before an informed choice. DIRECT never supplies scope approval. Approval proceeds to step 6; rejection retains OPERATE; unclear answers remain pending.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [Procedural-response continuity](../../../standards/governed-routing.md#procedural-response-continuity).
