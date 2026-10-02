### Governance: confirm governed work

Follow this procedure to decide whether the current mode, target and authority
still apply. Ask for clarification when intent is unclear.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Check whether the user requests a different mode or governed target.
   Related questions, inspection and using an established capability within the
   work do not by themselves change either. Use the mode and transition rules.
   A clear instruction or existing approval permits the change: go to step 5.
   For a proposed or unclear change, explain it and ask. Preserve state while
   awaiting approval or after rejection; stop work dependent on that change.
   If the answer is pending or unclear, stop here. If rejected or no change is
   requested, continue at step 3 with the current mode and target.

3. Determine whether the user grants new workflow-entry authority, revokes the
   current grant or leaves it unchanged. Reflect clear instructions without
   asking for additional approval. Clarify uncertainty. A hold/no-write direction
   is not automatically revocation; apply its restriction immediately.
   Automatic handoffs, reviewer choices and related questions preserve a still-
   applicable entry. A new grant or revocation goes to step 5.

4. If mode, target and entry remain applicable, preserve frame and provenance
   without a state write. Confirmation is complete. Follow Finish confirmation
   and GOVERNED instructions below. STOP THIS PROCEDURE HERE.

5. Run `./osgk governance.confirm-frame reset`. On success, follow the returned
   establishment procedure. On failure, stop dependent work and follow recovery.
   Apply revocations even if reconciliation fails.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval).
