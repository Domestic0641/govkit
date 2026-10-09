# Continue or Modify Working State
Use when a working state is already established.
Assess each new human message in the relevant conversation before responding or starting dependent work. Internal tool and model continuations do not themselves initiate another Governance assessment.
While the current mode/frame, required decision or action permission is unresolved, pause dependent work. Narrow inspection needed to resolve the question may continue. Obey stops, restrictions and withdrawn permission immediately.
If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.
1. **Assess the latest human message.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Continue the unresolved decision without repeating an answered question.
   - If only requesting information, with no new direction, restriction or proposed scope change, skip to step 4 and answer under the existing mode/frame.
   - Otherwise proceed to step 2. A message that proposes broader work while asking about its implications is not information-only.
2. **Determine whether the mode/frame should continue or change.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - Assess actual owner direction, the current frame, new restrictions, proposed scope and any missing approvals.
   - Retrieve `./osgk actions facts --fact target.catalog` only when repository evidence is needed to distinguish the intended target. Use `--json` for material archive or source-coverage questions. Facts grant no authority.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope remains unclear, ask one direct question identifying the missing owner decision. No special question marker is required.
   - For project-changing work without explicit DIRECT selection, recommend GOVERNED. Do not infer DIRECT from urgency, small scope or “just fix it.” For explicit DIRECT, do not repeat the recommendation; qualify informed bounded action approval before effects.
3. **Retain or submit the working state.**
   - If the existing mode/frame remains applicable, retain it without semantic resubmission.
   - If the owner clearly authorizes a changed state, submit the complete state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../../AGENTS.md#submission), with faithful authority provenance and current native validation.
   - If the decision remains unresolved, pause dependent work and return the required question rather than submitting a guessed state.
4. **Continue under the applicable working mode.**
   Apply the [working mode guidance](../../../../../AGENTS.md#working-mode-guidance).
   - GOVERNED resumes the actual admitted workflow/gate, not the original entry as a progress cursor.
   - OPERATE remains limited to an accepted purpose with sufficient scope and permission.
   - DIRECT remains within its informed bounded authorization and applicable safety requirements.
   - READ-ONLY performs no mutation or operational effects.
   Continue safe authorized work until completion, required handoff, a genuine blocker or a missing owner decision.
