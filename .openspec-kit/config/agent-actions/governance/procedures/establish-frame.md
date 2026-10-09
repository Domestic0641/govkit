# Establish Working State
Use when no working state is established.
Complete the necessary mode/frame assessment before responding or starting dependent work. Interpret the latest human message in its conversational context, including any answer to a previous Governance question.
While required confirmation or permission is unresolved, pause dependent work. Narrow inspection needed to resolve the question may continue. Obey stops, restrictions and withdrawn permission immediately.
If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.
1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - For a standalone question or information request outside active authorized work, select READ-ONLY.
   - If the owner is answering a previous Governance question, interpret the answer together with that question and applicable current context. Do not repeat a decision the owner has already supplied.
   - Retrieve `./osgk actions facts --fact target.catalog` only when repository evidence is needed to identify or distinguish candidate targets. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - If the intended mode, GOVERNED target or authorized entry/workflow remains unclear or implied, ask one direct question identifying the missing decision. No special question marker is required. Return control without beginning dependent work.
2. **Submit the complete authorized state.**
   Use `./osgk governance.confirm-frame establish` with the [canonical submission arguments](../../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
   Apply the returned post-validation instructions and the applicable [working mode guidance](../../../../../AGENTS.md#working-mode-guidance). Semantic validation does not itself grant permission for effects.
