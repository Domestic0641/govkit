### Governance: confirm read-only work

Follow this procedure to decide whether READ-ONLY still applies. Ask whenever
intent is unclear, using Questions during confirmation.

1. Read the latest message in context and use the mode definitions below.

2. Determine whether the request remains standalone information without file
   mutation and outside the context of governed, operational or direct work.
   Permitted retrieval does not by itself change the mode.
   A different activity within the same mode does not require reset.

3. If the mode remains applicable, make no state write. Confirmation is complete.
   Follow Finish confirmation and READ-ONLY instructions below.
   STOP THIS PROCEDURE HERE. Action permissions remain separate.

4. If the mode should change, obtain user approval before resetting state or
   doing work dependent on the change. An explicit instruction already supplies
   approval; do not ask again. Otherwise explain the proposed change and ask.
   Preserve state while the decision is pending or rejected. Apply restrictions
   and revocations immediately. For a protected change, recommend GOVERNED;
   explain the implications before offering an informed bounded DIRECT choice.

5. After approval, run `./osgk governance.confirm-frame reset`. On success,
   follow the returned establishment procedure. On failure, stop dependent work
   and follow recovery.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).
