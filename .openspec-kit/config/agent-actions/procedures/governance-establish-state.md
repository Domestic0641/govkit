## Common

**Establish or update the working state**

Use this procedure when starting work or when the user's intended mode, target or entry has changed. If state is already recorded, compare it with the proposed state; do not clear it just to make that comparison.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the rules below. Ask only for information needed to resolve unclear intent or permission.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Look for matching existing targets in Facts → `target.catalog`. If none matches, or the user wants a new target, propose a new one and ask them to confirm unless their direction already identifies and authorizes it. Resolve ambiguous names and catalog coverage limits before calling a target new. Read selected records only when needed to identify the target or its compatible entry.
4. Identify the workflow the user has authorized using the Entry routes table. Record the applicable direction in `authority.provenance`, including any additional user approval for the mode, target or entry. The receiving workflow checks its own readiness and placement.
5. Follow [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) below to determine whether approval is needed. Compare with prior mode/target when state exists, or when this procedure follows a deliberate reset. While a decision is pending, stop affected work. Do not repeat approval already supplied by the user.
6. Append any additional user approval to the GOVERNED provenance, then submit the complete state to `./osgk governance.confirm-frame establish --state -`. The command validates and writes that state; it does not verify user approval. For GOVERNED, supply the target, authorized entry and provenance. For other modes, supply only `workingMode`.
7. Read the result and follow the returned after-establishment instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

Example semantic input for authorized governed work:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan a new change named foo."]}}}
```

For standalone information, use `{"workingMode":"read-only"}`. OPERATE and DIRECT use the same shape with their selected mode. The CLI supplies schema identities.
