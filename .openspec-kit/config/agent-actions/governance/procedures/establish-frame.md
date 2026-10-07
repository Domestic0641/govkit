**Establish or update the working state**

Use this procedure when no reusable current determination is available. Apply the supplied compact frame-assessment rules to the user's latest direction and conversation context.

1. Read the user's latest message in context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the compact rules.
3. For GOVERNED, identify the exact roadmap, change or improvement intended by the owner and the workflow the owner has authorized. Record the applicable direction in authority.provenance. An exact owner-named target does not require loading the complete target catalog merely to repeat that identity.
4. If the intended mode, target, entry, required permission or applicability cannot be resolved confidently from the compact rules and current context, run `./osgk governance.confirm-frame establish` without `--state` and follow its complete Resolve Frame instructions before dependent work.
5. Once the determination is complete and authorized, submit it to `./osgk governance.confirm-frame establish --state -`. For GOVERNED, supply target, authorized entry and provenance. For READ-ONLY, OPERATE or DIRECT, supply only workingMode.
6. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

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
