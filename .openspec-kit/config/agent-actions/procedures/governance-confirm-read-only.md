### Governance: confirm read-only work

1. Read the latest user message in context.

2. Check whether it identifies/continues a governed concern, requests an
   accepted operational effect, asks for project mutation, or otherwise
   goes beyond standalone information. Use the referenced semantic rule.
   Permitted information retrieval is not by itself a mode departure.

3. If it remains standalone information with no applicable governed concern,
   make no state write and TERMINATE THIS CONFIRMATION PROCEDURE HERE.
   An unrelated informational topic does not require reset.

4. If a different activity/mode is explicit or already approved, go to step 6.
   If the agent only infers consequential action, go to step 5.

5. Recommend or clarify the transition before its consequential effects.
   Preserve READ-ONLY while awaiting the answer. Follow the clarification rule above.

6. Run `./osgk governance.confirm-frame reset` and follow the returned
   Governance establishment procedure.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [READ-ONLY working mode](../../../standards/governed-routing.md#read-only-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).
