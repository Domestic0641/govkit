**Resolve an uncertain working state**

Use this procedure when the compact Establish Frame or Continue Frame instructions cannot resolve the intended mode, target, authorized entry, required permission or applicability. This action supplies the complete Governance rules and target-acquisition facts.

If the intended mode, target, entry or required permission is unclear, ask the user and pause work that depends on the answer. You may inspect only what is needed to resolve the choice; do not edit or dispatch dependent work in parallel. End a real unfinished Governance question with exactly one unquoted line outside a code block: `Governance clarification: <specific question>?` The marker declares unfinished confirmation, not a lifecycle question or acceptance gate.

The qualified Pi integration reconstructs that exact completed assistant question from native ancestry and visibly consumes it before allowing one owner message to continue without new preparation. The model decides whether the message answers the question or supersedes it. Approval authorizes only the proposed step; rejection grants none. If the answer remains unclear, ask a new explicit question with a new native identity. Failure or interruption without a new completed question cannot revive the old one. Missing, consumed, ended, superseded or unverifiable questions get normal preparation. Apply stops, reduced scope and withdrawn permission immediately, even if session recording is unavailable.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the complete rules.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Use Facts → target.catalog and the complete acquisition rules when required. Resolve ambiguous names. Do not use branch evidence as owner intent. Check incomplete sources narrowly before absence claims; never recreate existing or archived identities.
4. Identify the workflow the user has authorized using the complete Entry routes table. Record applicable authentic direction in authority.provenance, including any additional user approval for mode, target or entry.
5. Apply the complete working-mode transition approval rules. Obtain any missing owner decision before dependent work.
6. Submit the complete determination using `./osgk governance.confirm-frame establish --state -`. For GOVERNED supply target, authorized entry and provenance; for other modes only workingMode, with no frame.
7. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat submission.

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
