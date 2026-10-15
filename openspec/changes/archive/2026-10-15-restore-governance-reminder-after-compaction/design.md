## Context

See [proposal](proposal.md#why) for the defect. Line numbers below are for `.openspec-kit/pi/package/extensions/index.ts` at checkpoint `a6f5cda0`.

- **The failing check.** The `context` hook's retained-binding block (around lines 238–252) runs when there is no initial projection and `retainedBinding.stateToolCallId` is set. It requires exactly one outgoing `toolResult` for that call, exactly one matching branch entry, neither errored, and identical content. Otherwise it throws `osgk-context-binding-changed`. The catch then records `osgk.cgf-failed`, sets `historyUncertain` and returns the failure notice.
- **What Pi compaction does.** It appends a `compaction` entry (`summary`, `firstKeptEntryId`) to the branch. `SessionManager.getBranch()` still returns every entry, including summarized ones, but `buildSessionContext().messages` omits entries before `firstKeptEntryId`. This is Pi 0.84.4 `appendCompaction` and `buildContextEntries`.
- **The native record.** A native tool-call determination is recorded as an `osgk.action` custom entry whose `data.native.toolCallId` is that call, with the validated state at `data.result.state`. `retainedBinding.state` is set from that same `record.result.state`. A later Continue preparation sets it from its own record, whose `priorDeterminationRef` points at the determination. In the source session (`01a13d84`), every Continue preparation's `result.state` was byte-identical to the state of the determination it referenced. Exact comparison therefore holds on the next-message path too.
- **The current test.** `tests/agent-action-runtime.test.mjs` "native compaction omitting current state blocks rather than trusting the policy alone" asserts the failure. This change reverses it on purpose. The earlier design treated any missing result as unqualified because the reminder alone would then rest only on policy. This design restores qualification from the native record instead.

## Goals / Non-Goals

**Goals:** after compaction, qualify the current state from the native record for the same tool call. Keep every other existing check and every non-compaction failure path exactly as they are.

**Non-Goals:**
- No compaction event handler, no `session_before_compact` summary injection, no new state store.
- No change to the reminder's wording or source.
- No change to Continue/Establish selection, or to the history validator outside this check.
- No tuning of when compaction happens. That belongs to the improvement packet `optimize-harness-context-compaction`.
- No Codex or footer change.

## Decisions

### Qualify a compacted-away result from its native record

Keep the current branch when exactly one outgoing result exists. When none exists, accept it only if **all** of these hold:

1. The branch has a `compaction` entry. Use the **newest** one on the current branch path (`findLastIndex(entry.type === "compaction")`). Let `keptIndex` be the branch index of its `firstKeptEntryId`; if that id is the compaction's own id or is not found, use the compaction's index.
2. Exactly one branch `message` entry holds `toolResult` with `toolCallId === retainedBinding.stateToolCallId`. Its index is `< keptIndex` (it was summarized, not dropped elsewhere), and `isError` is not true.
3. Exactly one `custom` entry has `customType === "osgk.action"` and `data.native.toolCallId === retainedBinding.stateToolCallId`. Its `data.result.state` must exactly equal `retainedBinding.state`, compared with `JSON.stringify`, as the surrounding code already does.

Any other case throws `osgk-context-binding-changed` as now. This includes zero outgoing copies with no qualifying compaction, more than one outgoing copy, or one outgoing copy that is altered or errored. The checks that already precede this block (session, worktree, delivery `entryId` on the branch, kernel in the system prompt, source identity) run unchanged before it. Put the predicate in one small local helper beside the existing `matches`. The existing `withinTurnReminder` then renders the reminder unchanged.

**Why the record and not the summary.** The record is native, written once at validation and bound to the tool call. The summary is model-written text that Pi lets extensions supply, so it cannot qualify state. **Alternatives rejected:**
- Relaxing the check whenever any compaction exists: weaker, because it would accept a result lost for other reasons.
- Injecting the frame into the compaction summary (option 2): conversation text only.
- Cancelling compaction, or moving `firstKeptEntryId` back to keep the result: this defeats compaction, and the result could still be pushed out by a later compaction.
- Running `./osgk governance.confirm-frame` manually after each compaction: this relies on the model noticing the loss, which is exactly what fails.

### Next owner message

No separate code is planned. Once compaction no longer causes a failure entry, nothing sets `historyUncertain`, so `envelopeFor` does not force a fresh context. `relevantNativeEntries` reads result call ids from `getBranch()`, which still contains the summarized result, so Continue is prepared normally. Later requests in that turn reach the same check, now with `stateToolCallId` taken from `priorDeterminationRef`, and qualify through the decision above. Evidence 3 verifies this. If it fails for a reason outside this check, stop and return to planning; do not widen the change.

## Risks / Trade-offs

- **The summary may omit the approved scope or restrictions; the reminder carries only mode, target and entry.** → The reminder already says it grants no permission and that current restrictions and gates still apply. The receiving workflow still owns scope through its records. The existing manual recovery restores a frame no more fully than this does. Plan Review should weigh this reversal of the earlier block-on-compaction choice.
- **A future Pi compaction format could change `firstKeptEntryId` meaning or ordering.** → The predicate needs the result to fall before the kept index on the current branch path. Any mismatch fails closed. The Pi version gate in `isSupportedPiVersion` is unchanged.
- **Recording uncertainty leaves `retainedBinding.state` set without a record.** → Condition 3 requires the record, so that case keeps failing closed.
- **Overlap with `offer-paseo-session-handoffs`.** That change edits other regions of `index.ts`. This change is based on it and integrates after it, and Change Complete reconciles any rebase.

## Migration Plan

None: this is extension logic only, with no persisted format change. Rollback restores the previous check.

## Documentation Plan

Rewrite each target paragraph as a whole. Partial edits would leave unconditional "must remain available/visible" statements that contradict the exception.

- **`.openspec-kit/docs/governance-confirmation.md`, § "Current-result availability and uncertainty", first paragraph (around lines 341–345).** It must say:
  - after a valid native submission, the matching successful tool result normally stays in the model context, and the adapter keeps and updates its tool-call reference as now;
  - when a session compaction has summarized that result, the state qualifies only from its single matching native `osgk.action` record, and only if all other source, session, worktree and kernel checks pass;
  - the summary text never qualifies the state;
  - any other missing, altered, duplicate or errored result stops dependent continuation and does not trigger another healthy automatic packet.

  Leave the section's later paragraphs unchanged.
- **`docs/testing.md`, the continuation-rationale sentences starting "Loaded policy and the current validated state result must remain visible" (around lines 164–166).** The rewrite must say:
  - loaded policy must remain visible;
  - the current state result must remain visible or, after compaction, be qualified by its native record;
  - all other missing, altered, duplicate or errored results block affected work.

  The suite table rows are unchanged.
- `.openspec-kit/pi/package/README.md` and the reminder source are unaffected; no other documentation names this behavior.

## Accepted-owner and delta reconciliation

| Accepted owner (`openspec/specs/agent-action-runtime/spec.md`) | Result |
| --- | --- |
| "Later requests in a turn receive at most one compact qualified reminder": source, session, worktree, ancestry and native result checks continue | Unchanged and compatible. The ADDED requirement supplies a native-record result check for compacted results. All other checks remain. |
| "Within-turn reminders are ephemeral…" / "Required continuing context is unavailable" | Unchanged and compatible. The record-qualified state is qualified current state only under the ADDED conditions; otherwise the scenario applies as before. |
| "Generated stable rules…" / "Loaded rules A differ from current source B … including after … compaction" | Unchanged and compatible. Source and kernel mismatch still refuses. This change is the "qualified reconstruction" that scenario already allows, and it covers state only, not policy. |
| "The within-turn reminder identifies the current frame without granting permission" | Unchanged: same wording source, no new permission. |

Delta: one ADDED requirement, "Compaction does not by itself disqualify the current state", with five scenarios. No MODIFIED or REMOVED requirements.
