# Continue or Modify Working State

Use when a working state is already established.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.

1. **Assess the latest owner response.**
   - If only asking a question or requesting information, skip to step 4 and respond directly under the current mode/frame.
   - If providing feedback, direction or other comments, proceed to step 2.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Ask for clarification if the intended mode, GOVERNED target or authorized entry/workflow is unclear or only implied. End with:
     `Governance clarification: <specific question>?`

3. **Retain or submit the working state.**
   If the owner intends to continue under the existing mode/frame, skip to step 4. Otherwise, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](../../../../../AGENTS.md#working-state-obligations) for the selected mode. Resolve required action-scope approval and receiving-workflow admission before effects.
