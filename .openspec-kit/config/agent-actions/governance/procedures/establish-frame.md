# Establish Working State

Use this procedure when there is **no established working state**.

Establishment requires authentic owner direction sufficient for the determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules) to the latest owner direction and conversation context. Obey stops, reduced scope and withdrawn permission immediately. Determine the working mode and, for GOVERNED, target, authorized entry and provenance.

2. If DIRECT is proposed for project-changing work, recommend GOVERNED, explain the implications of proceeding outside governed planning, review and acceptance, and obtain the owner's informed bounded DIRECT choice unless already clearly supplied.

3. If there is not enough clarity or information to determine the working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval. End the response with exactly:

     `Governance clarification: <specific question>?`

     Approval authorizes only the proposed step. Rejection grants none. If the answer remains unclear, ask a new explicit question.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. If archive conflict or detailed source coverage materially affects the determination, inspect the structured `--json` result. If ambiguity remains, ask the owner.

4. Submit the complete authorized state through `./osgk governance.confirm-frame establish`, supplying `--mode` and, for GOVERNED, `--target`, `--entry` and `--provenance` as described in the [canonical Submission section](../../../../../AGENTS.md#submission). Supply `--roadmap` only where applicable. The command constructs and validates the strict semantic state.

5. Follow the selected post-validation instructions. On failure, follow the reported recovery outcome and do not blindly retry.
