## Common

**Establish current working state**

Use this action when no accepted working state exists. If reached with `reassessment-required` while prior state remains recorded, do not classify a destination: treat that state as comparison only, perform guarded reset through the branch-reassessment route, and resume here only after state is empty.

1. Read the latest authentic message in conversation context. Apply current holds, restrictions and revocations.
2. Determine intended working mode from the full canonical mode definitions. Missing target or entry information is not a reason to choose another mode. Ask the smallest necessary clarification if intent cannot be determined safely; accepted state remains empty.
3. For GOVERNED, identify one roadmap, change or improvement using authentic direction and the supplied `target.catalog`. Branch and repository evidence support identity/placement; they do not choose owner intent. Resolve ambiguous names and coverage limitations before claiming an identity is new. Do not recreate an existing/archived identity or silently revive historical authority.
4. Identify the owner-authorized lifecycle entry through the canonical Entry routes table and record concise authentic provenance. Use null only for clear target discussion/inspection without entry authority; do not convert ambiguous consequential work into null as a convenience. The receiving skill owns readiness and admission.
5. Keep target-derived new/existing status, placement, current workflow and task progress outside the frame. Inspect selected target records only where necessary; task checkmarks do not prove acceptance.
6. After a reset, compare the resolved destination with the earlier mode/target only as non-authoritative context. Initial establishment or the same resolved mode/target needs no new transition approval. Explicit current direction approving the exact changed destination needs no duplicate question. Otherwise state the complete proposed mode/target/entry and ask one direct destination-approval question.
7. While destination approval/clarification is unresolved, accepted state remains empty. Permit only authorized clarification/inspection needed for establishment; no destination-dependent work proceeds.
8. If the owner rejects a destination, do not establish it. Apply the answer as current information and continue qualification. Re-establish previous meaning only if it still applies and any required authority remains authentic and unrevoked. There is no rollback command or automatic restoration of old stored bytes.
9. For DIRECT protected changes, explain implications, recommend GOVERNED and respect the owner's informed bounded choice. Keep exact effect scope separate from the stored mode.
10. Submit the complete existing semantic JSON contract to `./osgk governance.confirm-frame establish --state -`. GOVERNED carries `workingMode` and complete target/entry/provenance; non-governed modes carry only `workingMode`. Do not add workflow position, restoration state, scope, route flags or an action ID to the frame.
11. Read the complete result. On success, follow the declared `governance.after-establishment` procedure returned by that same command. Do not run another confirmation solely to obtain post-establishment instructions.
12. On failure, follow the actual declared recovery outcome. Do not claim establishment, replay a possibly successful write, overwrite nonempty state or invent rollback.

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"foo"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of foo."]}}}
```

```json
{"workingMode":"operate"}
```

Equivalent non-governed inputs use direct/read-only. The CLI supplies schema identity and strict shape.

Inspect Facts → `target.catalog` for target acquisition and coverage.
