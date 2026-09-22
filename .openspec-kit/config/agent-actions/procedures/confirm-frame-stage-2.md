# Requalify the governed frame

## Procedure

1. Read this complete instruction. Retrieval has already occurred; do not
   retrieve again. Interpret the whole newest owner message in its lifecycle
   context, including mixed requests, pauses, and revocations. Use the frame
   and evidence in Facts and the applicable Rules. Facts never grant permission.
2. For a pure accepted operation, submit `{"request":"REQUEST","outcome":"operate",
   "rationale":"Why the capability and its permission contract apply."}`.
   No section decisions or development revision are needed. A no-action
   explanation may stay read-only without submission. Preserve simultaneous
   authority restrictions; contract-changing work needs qualification.
3. Otherwise qualify `target`, `currentAction`, then `authority` against their
   canonical rules. Read the selected lifecycle skill and triggered standards
   before admission. Use current owner intent and exact prior grants, preserving
   exclusions, retained gates, required returns, pauses, and revocations.
   Eligible reviewed-plan or delivery input enters its owning Review Stage 2;
   feedback supplies no new permission and direction skips no disposition.
4. Reconcile all three sections. `retain` needs a current applicability reason;
   `replace` supplies the complete section; `unresolved` states the reason and
   exact missing evidence or owner decision. Consequential unresolved meaning
   stops reliance and mutation; unrelated safe read-only work may continue.
   Do not infer authority from task counts, a snapshot, or an unchanged worktree.
5. Submit one JSON judgment using the issued REQUEST shown by retrieval, through
   `osgk governance.confirm-frame submit` on stdin or `--judgment <file>`.
   Preserve retrieval's target and rule options. For example:

   ```json
   {"request":"REQUEST","classification":"build-change","outcome":"inherited","rationale":"The full frame remains applicable.","sections":[{"section":"target","decision":"retain","rationale":"Same qualified work."},{"section":"currentAction","decision":"retain","rationale":"Same unfinished action."},{"section":"authority","decision":"retain","rationale":"The exact grant still applies."}]}
   ```

   Use `requalified` for changed sections and `unresolved` for unresolved ones.
   Supply `compatibility` and `sessionStatus` on first qualification or when their
   non-derived meaning changes. Compatibility contains `lifecycleGate`, `phase`,
   `mode`, `approvedScope`, `trustedCheckpoint`, and `authorizedSequence`;
   status contains `outstandingDecisions`, `blockers`, `recommendedNextAction`,
   and `controlReturnReason`. The CLI derives scope and sequence from authority.
   Full schemas, prior record, raw observations, and integrity data are available
   at the diagnostic path returned by retrieval or through
   `osgk governance.confirm-frame inspect --request REQUEST`. Read them when
   needed to construct a replacement; never copy mechanical bindings into judgment.
6. Place the accepted `Governed Frame` header before substantive content.
   Confirmation executes no lifecycle action: continue only through the owning
   gate. Reconfirm affected meaning after steering or contradictory evidence.
   Render control return with fresh observations and the actual disposition.
   After uncertain submission, recover the accepted revision or replay the exact
   payload. Historical recovery is not current qualification; retrieve afresh
   before relying on it. A rejected or unresolved submission does not replace
   accepted state and cannot revive revoked permission.

## Facts

Accepted candidate frame (exact stored content; absence is not permission):

{{accepted-frame}}

{{facts}}

## Rules

{{rules}}

{{completion-marker}}
