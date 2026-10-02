### Governance: confirm direct work

Follow this procedure to decide whether DIRECT still applies. Ask for clarification
when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether the request continues work through direct user direction
   and approval outside governed lifecycle workflows. Do not infer action scope
   or permission from the stored mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and DIRECT instructions below.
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

Canonical references: [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).
