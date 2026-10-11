# Continue or Modify Working State

Use when a working state is already established. Apply the current instructions supplied by the qualified integration directly. Manual diagnostics and recovery after missing, failed or uncertain delivery remain available; they are not the routine healthy path.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Assess the latest owner response.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Do not repeat a decision already supplied.
   - If only asking a question or requesting information, with no new work direction, restriction or proposed scope change, retain the current mode/frame, skip to step 4 and answer. An informational follow-up alone is not a reason to switch mode, target or authorized entry.
   - If providing feedback, direction or other comments, proceed to step 2. A question that proposes broader work is not information-only.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Assess actual owner direction, new restrictions, proposed scope and any missing approvals.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope is unclear or only implied, ask a direct question identifying the missing decision before beginning dependent work.

3. **Retain or submit the working state.**
   If this procedure determines that the qualified current working mode and any governed frame should remain unchanged, continue the authorized work without invoking the confirmation CLI to retrieve confirmation or resubmit that state. Proceed to step 4 under that unchanged state. For a genuine establishment or change, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance. The command checks the state against current evidence. Do not submit a guessed state while a necessary decision remains unresolved.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](../../../../../AGENTS.md#working-mode-guidance) for the selected mode. Before starting the work, obtain any missing approval for the specific actions and satisfy the selected workflow’s entry requirements.
