# Continue or Modify Working State

Use this procedure when a working state is already established.

Any modification requires authentic owner direction sufficient for the modified determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules) to the latest owner direction, conversation context and current working state. Obey stops, reduced scope and withdrawn permission immediately.

2. Determine whether the established state remains applicable. Questions, feedback and inspection do not themselves change it.

3. If a modification is proposed, obtain any additional required approval:

   - **Mode or target switch:** if the working mode or GOVERNED target would change, obtain explicit owner approval to switch from the current mode or target before submission. Merely naming the proposed destination is not sufficient.

     Clear direction for another compatible authorized entry on the **existing GOVERNED target** requires no additional mode/target switch approval.

   - **DIRECT:** if DIRECT is proposed for project-changing work, recommend GOVERNED, explain the implications of proceeding outside governed planning, review and acceptance, and obtain the informed bounded DIRECT choice.

     One explicit owner answer may satisfy both the switch approval and DIRECT approval when it clearly covers both.

4. If there is not enough clarity or information to determine the modified working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval and end with the exact `Governance clarification:` marker.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. Use `--json` when archive conflict or detailed source coverage materially affects the determination. Ask the owner if ambiguity remains.

5. If a modified state is complete and authorized, submit it through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../../AGENTS.md#submission). Follow the returned post-validation action. Do not continue under the previous state’s instructions.

6. If no modification is required, apply the [common working-state obligations](../../../../../AGENTS.md#working-state-obligations-common) and the matching mode obligations referenced with this action.
