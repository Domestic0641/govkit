# Continue or Modify Working State

Use this procedure when a working state is already established.

Any modification requires authentic owner direction sufficient for the modified determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules) to the latest owner direction, conversation context and current working state. Obey stops, reduced scope and withdrawn permission immediately.

2. Determine whether the established state remains applicable. Questions, feedback and inspection do not themselves change it.

3. If there is not enough clarity or information to determine the modified working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval and end with the exact `Governance clarification:` marker.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. Use `--json` when archive conflict or detailed source coverage materially affects the determination. Ask the owner if ambiguity remains.


4. If the previous mode is READ-ONLY OR if it is GOVERNED and only a new authorized entry has been identified for an unchanged target, then skip to step 5. OTHERWISE: obtain owner approval for the new proposed working mode and/or GOVERNED target before submission. IN ADDITION: if the proposed working mode is DIRECT for project-changing work, additionally recommend GOVERNED, explain why and the implications of DIRECT, and proceed only after informed bounded owner approval for DIRECT and its scope.

5. If a modified state is complete and authorized, submit it through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../../AGENTS.md#submission). Follow the returned post-validation action. Do not continue under the previous state’s instructions.

6. If no modification is required, apply the [common working-state obligations](../../../../../AGENTS.md#working-state-obligations-common) and the matching mode obligations referenced with this action.
