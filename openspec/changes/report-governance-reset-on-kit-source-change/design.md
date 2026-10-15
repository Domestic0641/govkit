## Context

See `proposal.md` for the problem and confirmed outcome. Current mechanics:

- `.openspec-kit/lib/agent-action-runtime/working-session.mjs` `projectHistory` drops `determination` when a `governance.confirm-frame` record's `sourceIdentity` differs from the current one (around line 27). It sets `instructionSourceChanged` only for an `instructions-served` record, and the projection carries no record of a dropped determination.
- `.openspec-kit/config/agent-actions/governance/command.mjs` uses `instructionSourceChanged` only to refuse a stale submission (`working-source-context-changed`, line 103). The summary header renders `- **Working mode:** not established` when no state exists (line 60).
- `.openspec-kit/pi/package/extensions/index.ts` compares source identity at three places within a turn: the prepared delivery (line 160), the current delivery (line 210) and the retained binding (line 236). Each throws `osgk-context-binding-changed`. A validated re-establish updates only `retainedBinding.state` and `stateToolCallId`, so line 236 keeps failing. `failureDelivery` then tells the agent to obtain fresh instructions with `./osgk governance.confirm-frame`, which repeats the loop.
- The accepted scenario "Governance source changes after instructions are delivered" forbids silently rebasing a decision onto new source.

## Goals / Non-Goals

**Goals:**
- Name the cause of a source-change reset on the next Governance result and in its recorded entry.
- Replace the in-turn retry loop with one plain stop that holds for the rest of the turn.

**Non-Goals:**
- Rebinding, skipping the source check after re-establish, or carrying state across a source change.
- Reloading the running extension or fixing the self-development limitation for `index.ts` edits.
- Changing when a reset happens or any other failure path.

## Decisions

### D1. Record the reset in the projection

Add one optional field, `sourceChangeReset`, to the `osgk-action-history-context/v1` projection: `{from, to}` with the discarded record's source identity and the current one, or `null`. `projectHistory` sets it when it drops a non-null determination solely because of a source mismatch, and clears it when a later determination, observed null state or uncertain entry applies. The `empty(...)` projections set it to `null`. Update `action-history-context.schema.json` to allow the field (optional, nullable object of two strings) so existing records stay valid.

*Alternative rejected:* reuse `instructionSourceChanged`. It has different semantics (stale delivered instructions refuse submission) and is set only for `instructions-served` records, so it misses the observed case.

### D2. Report it on the result and header

`command.mjs` copies `sourceChangeReset` into the recorded working result, as one optional field in `working-confirmation-result.schema.json`. When present and no state exists, the rendered summary adds one line after `not established`: "Working state was cleared because the kit source changed (`<from8>` → `<to8>`). Re-establish from the owner's still-applicable authority; the change grants no permission." Identities are shortened to eight characters for display only; the recorded field keeps full values. The selected route (`establish-frame`) is unchanged. Regenerate `command.review.md` with `.openspec-kit/bin/generate-agent-action-catalog.mjs` and pass its `--check`.

### D3. One in-turn stop instead of the generic failure

In `index.ts`, split each of the three source-identity comparisons (lines 160, 210, 236) from its combined condition so a source mismatch throws `osgk-context-source-changed`. Add that code to the allow-list in `markProjectionFailure`. Give `failureDelivery` distinct text for it: the kit source changed during this turn; do not re-establish now; stop dependent work and return control; the next owner message delivers fresh instructions; the change grants no permission. Omit the `./osgk governance.confirm-frame` retry advice for this code.

Carry the distinct code through the context hook catch into `failureDelivery`; recording it alone is insufficient. The first outgoing failure message must contain the source-change explanation and stop instruction, not the generic projection-unavailable retry advice.

Hold the stop for the rest of the turn. Later context requests, including after a validated re-establish, return the same failure without another `osgk.cgf-failed` entry. Do not let manual recovery bypass this hold.

A genuinely new delivered owner occurrence ends the hold. Keep native occurrence correlation (including identical messages and ordered batches), session and worktree checks before accepting that boundary. For ordinary input, `before_agent_start` retires the stopped delivery and prepares fresh instructions. For steering/follow-up input without that hook, detect the correlated incoming occurrence before testing an obsolete delivery's source; retire that delivery and retained source binding, clear the old hold, and prepare against the current source. Do not reuse a stale ordinary preparation if the source changed again before delivery: freshly prepare that occurrence instead. This is next-occurrence preparation, not an in-turn rebind. Never carry the old determination across source identities. Source checks still protect every newly prepared delivery; a source change during its preparation/delivery starts a new stop. Other session, worktree, receipt, kernel and source safeguards remain intact; unrelated failures keep their existing behavior.

Proof must inspect complete first and later outgoing messages and cover ordinary and steering/follow-up recovery, including A→B stop, same-turn re-establish, then source C before the next delivered occurrence.

*Alternative rejected (packet's recommendation):* rebind `retainedBinding.sourceIdentity` after re-establish. It conflicts with the accepted no-silent-rebase scenario, and because the extension is part of the source identity and its modules are import-cached, the binding would describe code the process is not running.

### D4. Operator note

Add a short paragraph under "Source and recording failures" in `.openspec-kit/docs/governance-confirmation.md` explaining the reset, both new messages, and advising that long or irreversible work run from a checkout that nothing else updates.

## Documentation Plan

- **Audience and need:** Agents and operators need to distinguish a reset between owner messages from a stop within a turn, and know that changing extension code does not reload the running process. Contract consumers need the optional reset field's meaning and compatibility rules.
- **Canonical owner:** `.openspec-kit/docs/governance-confirmation.md` owns recovery guidance. Extend its source-failure section with both messages, ordinary and steering/follow-up recovery, full recorded versus shortened displayed identities, optional/nullable `sourceChangeReset` semantics in history context and working result, clearing rules, no permission gain, and the existing extension reload limitation. Link to the schema files rather than duplicating their definitions.
- **Reference consumers:** Regenerate `docs/action-families/governance.confirm-frame/command.review.md` with the existing catalog generator. The family README and `docs/agent-action-runtime.md` already delegate specific confirmation behavior to the canonical guide: NONE unless their existing summaries contradict the corrected behavior. No new top-level guide or navigation layer is needed. Machine consumers are covered by tasks 2.1–2.4 and optional-field compatibility checks.
- **Actions and proof:** Task 4.1 performs a factual walkthrough from both entry paths through between-message reset, in-turn stop, same-turn re-establish, next occurrence (including another source change), and extension-code edits. Check the prose against D1–D3 and fixture results; record discrepancies and resolution in `evidence.md`. Links/structure and generator checks support, but do not replace, this walkthrough.

## Risks / Trade-offs

- [The `binding-changed` diagnosis is code-read only] → Task 1.1 reproduces it against unchanged code before any fix.
- [Turn-scoped flag could suppress a genuine later failure] → It applies only to the source-changed code within one turn and clears at the next owner input; other checks run unchanged.
- [Schema field addition] → Optional and nullable, so earlier records still validate.
- [Overlap with later `cli-agent-actions` Item 2 work on `command.mjs` and `index.ts`] → Small, localized edits; a later change rebases.

## Migration Plan

No migration. Older history records without the field project as `null`. Rollback is a revert.
