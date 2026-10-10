# Establish Working State

Use when no working state is established.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.

1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - For standalone questions or information requests, select READ-ONLY.
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Ask for clarification if the intended work mode, GOVERNED target or authorized entry/workflow is unclear or only implied. End with:
     `Governance clarification: <specific question>?`

2. **Submit the complete, authorized state.**
   Use `./osgk governance.confirm-frame establish` with the [canonical submission arguments](../../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
