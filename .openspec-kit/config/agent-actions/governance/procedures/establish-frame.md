**Establish or update the working state**

Use this procedure when starting work or when the user's intended mode, target or entry has changed. Keep the prior determination as context while resolving the proposed update.

If the intended mode, target, entry or required permission is unclear, ask the user and pause work that depends on the answer. You may inspect only what is needed to resolve the choice; do not edit or dispatch dependent work in parallel. End a real unfinished Governance question with exactly one unquoted line outside a code block: `Governance clarification: <specific question>?` The marker declares unfinished confirmation, not a lifecycle question or acceptance gate.

The qualified Pi integration reconstructs that exact completed assistant question from native ancestry and visibly consumes it before allowing one owner message to continue without new preparation. The model decides whether the message answers the question or supersedes it. Approval authorizes only the proposed step; rejection grants none. If the answer remains unclear, ask a new explicit question with a new native identity. Failure or interruption without a new completed question cannot revive the old one. Missing, consumed, ended, superseded or unverifiable questions get normal preparation. Apply stops, reduced scope and withdrawn permission immediately, even if session recording is unavailable.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the rules below. For GOVERNED, continue with steps 3 and 4. For READ-ONLY, OPERATE or DIRECT, skip to step 5.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Look for matching existing targets in Facts → `target.catalog`. If none matches, or the user wants a new target, propose a new one and ask them to confirm unless their direction already identifies and authorizes it. Resolve ambiguous names. If the supplied target list is incomplete, check the relevant target location before concluding no matching target exists. Read target records only when needed to identify the intended target or its compatible entry.
4. Identify the workflow the user has authorized using the Entry routes table. Record the applicable direction in `authority.provenance`, including any additional user approval for the mode, target or entry. The receiving workflow checks its own readiness and placement.
5. Follow [Working-mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval) below to determine whether approval is needed.
6. Append any additional user approval to the GOVERNED provenance, then submit the complete determination to `./osgk governance.confirm-frame establish --state -`. For GOVERNED, supply the target, authorized entry and provenance. For other modes, supply only `workingMode`.
7. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

Example semantic input for authorized governed work:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan a new change named foo."]}}}
```

For standalone information, use `{"workingMode":"read-only"}`. OPERATE and DIRECT use the same shape with their selected mode. The CLI supplies schema identities.

For non-governed modes, omit `frame` entirely. These are complete semantic inputs:

```json
{"workingMode":"operate"}
```

```json
{"workingMode":"direct"}
```

```json
{"workingMode":"read-only"}
```
