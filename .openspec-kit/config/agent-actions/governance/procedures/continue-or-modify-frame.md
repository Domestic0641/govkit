# Continue or Modify Working State

Use when a working state is already established.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Assess the latest owner response.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Do not repeat a decision already supplied.
   - If only asking a question or requesting information, with no new work direction, restriction or proposed scope change, skip to step 4 and respond directly under the current mode/frame.
   - If providing feedback, direction or other comments, proceed to step 2. A question that proposes broader work is not information-only.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - For project-changing work, recommend GOVERNED unless the owner explicitly requests DIRECT for that work.
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Assess actual owner direction, new restrictions, proposed scope and any missing approvals.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope is unclear or only implied, ask a direct question identifying the missing decision before beginning dependent work.
   - An explicit DIRECT choice resolves the mode even if the action scope or edit approval is still missing. Submit DIRECT in step 3, then resolve those details in step 4 before any changes; do not retain a GOVERNED frame solely because edit scope is unresolved.

3. **Retain or submit the working state.**
   If the owner intends to continue under the existing mode/frame and it remains applicable, retain it without resubmitting and skip to step 4. Otherwise, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance. The command checks the state against current evidence. Do not submit a guessed state while a necessary decision remains unresolved.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](../../../../../AGENTS.md#working-mode-guidance) for the selected mode. Before starting the work, obtain any missing approval for the specific actions and satisfy the selected workflow’s entry requirements.
