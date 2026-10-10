# Live qualification: apparatus correction and resume investigation

## Authority and status

Owner approved local apparatus correction/fixtures, inspection of existing native history and sources, then external advisory before another live journey. No live replay, product correction, acceptance or completed-delivery Change Review is performed. Tasks 50.2/51.1 remain pending. This supplies implementation-informed plan input: challenge whether AE5 and the current design/tasks accurately distinguish same-process native resume/reload from Paseo process replacement loading an existing session.

Preserved terminal-invalid generation: `live-journey-result.json`, SHA256 `86a335e0cb842f7f67a94495b9e125e5e2ee071f1740d730931b2c06afd869c0`. Original apparatus preserved in `live-journey-runner-v1.mjs`; retrospective preservation does not claim its hash was frozen before the original run.

## High-confidence apparatus corrections

`live-journey-checks.mjs`, `live-journey-checks.test.mjs` and prospective `live-journey-runner-v2.mjs`:

- READ-ONLY permits omitted or null frame, rejects a non-null governed frame.
- Idle alone is insufficient; wait for a terminal assistant response. Errors/abort are terminal for capture, but runner rejects them as incomplete semantic delivery.
- Resume must retrieve the exact CGF/Change Execute state on a non-fresh route. Conversation-driven re-establishment cannot satisfy it.
- Prospective runner deliberately refuses dispatch. A new generation identity, separately frozen protocol and distinct output destination are prerequisites; it must not overwrite or rescore the invalid generation.

Command: `node --test openspec/changes/confirm-governed-frame/evidence/live-journey-checks.test.mjs`. Three fixture groups pass: optional-frame positives/negatives; terminal versus toolUse/user/toolResult; retrieved versus reconstructed/wrong-target state. These validate the corrected predicates, not the complete live collector or product behavior. No SDK/model call is made. Remaining apparatus gaps include faithful lifecycle-completion/capture testing and verifying all consequential admission rules before another generation.

## Existing-history observations

Subject `88eb4a74-8bff-4785-8f65-d02d4388e214`, native session `01a11159-459f-74e5-bf16-f7268246a68d`. Existing file only; no new prompts.

Walking the current native JSONL parent chain confirms all eight candidate action entries are still ancestors: `8e186d37`, `b4410ea4`, `d4dc36d8`, `5e0f2d09`, `924b6e4b`, `fbf340bb`, `769abb21`, `38e22778`. In particular, turn-two establishment `d4dc36d8` precedes post-replacement fresh retrieval `5e0f2d09`; frame absence from the current parent chain is not supported. This checks the current chain, not a captured in-memory branch snapshot at the moment of reload.

Public refresh replaced process 957301 with 959771 while retaining session identity. Post-replacement retrieval selected fresh/state:null. The model reconstructed CGF authority from conversation; later same-process retrieval selected continue-governed. Persisted custom records retain pending/unknown append outcome while tool-result details report performed/in-memory; neither should be rewritten to agree.

## Source-supported explanation, not yet a product fix

Candidate `.openspec-kit/pi/package/extensions/index.ts`, `registerActionBash`, initializes forceFresh true and clears it on session_start only for reason resume/reload. Startup intentionally retains forceFresh. `working-session.mjs`, `projectHistory`, nulls determination/prior reference when forceFreshContext is true.

Installed Pi 0.84.4 `dist/core/agent-session.js` defaults an unspecified sessionStartEvent to `{type:'session_start', reason:'startup'}`. `dist/main.js` createRuntime treats undefined sessionStartEvent as initial runtime and passes it through to session creation; `dist/core/sdk.js` forwards this option. This is a strong explanation for process replacement loading existing history still behaving as startup, rather than same-process resume. The event/envelope was not captured at dispatch, so actual reason/forceFresh remains a host observation gap, not asserted fact. Installed source inspection is not a provider/server audit.

## Preliminary recommendations for plan advisory

1. Determine whether fresh confirmation on a new Pi process loading existing native history is intended safety behavior or violates promised trusted Pi/Paseo resume support. Compare proposal AE5, design, native fixtures and actual public startup/resume contracts.
2. Do not simply clear forceFresh at every startup: that risks inheriting stale or unrelated authority. If process-replacement recovery is required, develop a bounded rule using existing native session/header, active ancestry, worktree/branch, source identity and terminal-result checks; preserve genuine fresh/fork/tree and uncertainty safeguards.
3. Challenge competing explanations: startup classification, active-branch selection at load, action-record eligibility/terminal-result association, transport reload semantics. Give exact source locators and falsifiable expectations.
4. Recommend the smallest no-model fixture for process startup over an existing native session, plus the smallest host-only event/envelope check. Only after apparatus qualification and plan disposition should a separately authorized new generation run; no blanket replay recommendation.
5. Supply correction-ready proposal/design/scenario/task changes if required; identify preserved meaning and proof consequences. Do not expand into deferred cross-kit instruction ownership, telemetry comparison, installation or acceptance.

## External routing boundary

External assignment should be Plan Review Stage 1 of this complete plan, narrowly focused on implementation-informed AE5/design/task correction needs, under `.agents/skills/osgk-plan-review/SKILL.md#external-advisory`. It is not review/acceptance of unfinished delivery. Local Preflight, Stage 2 applicability/disposition and any actual plan/product mutation remain governed locally. Outbound handoff is transient and must reference an independently verified remotely inspectable checkpoint containing these sources; this document is supporting investigation, not the handoff or an external result.
