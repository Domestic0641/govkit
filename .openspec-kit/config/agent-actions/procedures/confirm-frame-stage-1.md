# Confirm the current governed frame

## Procedure

1. Interpret the whole newest owner message against the accepted frame and Facts.
   Preserve mixed requests, limits, pauses, and revocations even when Git is
   unchanged. Explanations may stay read-only; eligible reviewed-plan or delivery
   input goes to its owning Review Stage 2 for disposition. Feedback grants no
   new permission; an existing exact grant may still apply.
2. Decide whether the target, current action, and authority still apply.
   Choose `inherit` only when their meaning, constraints, risk, and trusted
   checkpoint remain reliable. Choose `requalify` for changed or unresolved
   meaning. An explained authorized observation change need not change meaning.
   An expected successor must pass its receiving gate; confirmation does not
   activate it. Consult the Rules for consequential judgments.
3. For a pure accepted operation, choose `operate` with its permission and safety
   rationale. This creates no development frame. Preserve any simultaneous
   development restriction before later reliance; a contract change requires
   governed qualification. A no-action explanation needs no submission.
4. Submit one JSON object through `osgk governance.confirm-frame decide` on stdin
   or `--decision <file>`. Use the same target and rule options as retrieval:

   ```json
   {"request":"{{request}}","decision":"inherit","rationale":"Why the complete frame still applies to this message."}
   ```

   The other decisions are `requalify` and `operate`. Requalification returns
   a private Stage 2 file: read it completely before judgment. For inheritance,
   place the returned `Governed Frame` header before substantive content, then
   continue only work whose own gate and authority pass. On an uncertain response,
   replay the identical payload or recover the accepted revision; historical
   recovery requires fresh retrieval before current reliance.

## Facts

Accepted candidate frame (exact stored content):

{{accepted-frame}}

{{facts}}

## Rules

{{rules}}
