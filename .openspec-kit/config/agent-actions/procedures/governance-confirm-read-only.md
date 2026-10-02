### Governance: confirm read-only work

Follow this procedure to decide whether READ-ONLY still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the user's intent remains READ-ONLY: standalone information
   without mutation or operational effects, outside GOVERNED, OPERATE or DIRECT
   work. Use the READ-ONLY definition below and its linked mode definitions.
   Permitted retrieval does not by itself change the mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and READ-ONLY instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED. Follow the selection rules
   if the user explicitly chooses DIRECT.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [READ-ONLY working mode](../../../standards/governed-routing.md#read-only-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).
