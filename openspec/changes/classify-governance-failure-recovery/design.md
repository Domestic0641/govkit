## Context

`.openspec-kit/pi/package/extensions/index.ts` reports automatic failures in
two ways:

- **Pre-model delivery.** `failureDelivery(code, detail)` gives one fixed
  paragraph for every code. The `context` handler's catch passes only
  `osgk-context-source-changed` through. Every other code becomes
  `osgk-context-projection-unavailable`. `markProjectionFailure` records the
  narrowed code in `osgk.cgf-failed` and sets `historyUncertain = true`.
- **Tool errors.** Native Bash throws `osgk-native-bash-overlap-unsupported`
  and `osgk-bash-settings-unreadable` without a fix. Confirmation-attempt
  failures already go through `confirmationFailureDetails`, which has a finite
  phase and cause and three fix texts.

`osgk-context-binding-changed` is thrown from these sites. Cause names are
introduced by D1.

| Site | Check | Cause |
| --- | --- | --- |
| `qualifiedKernel` | template kernel absent from the startup system prompt | `system-prompt-mismatch` |
| `context`, retained-binding check | `retainedBinding.kernel` absent from the system prompt | `system-prompt-mismatch` |
| `projectDelivery`; `context` current-delivery and retained checks | session ID or `cwd` differs | `session-or-worktree-changed` |
| `context`, user-ID check | `coveredUsers` prefix or ID shape broken | `history-rewritten` |
| `projectDelivery` prior state; `context` retained `entryId` | referenced entry missing | `retained-entry-missing` |
| `context`, `stateToolCallId` check | state tool result missing, duplicated or altered | `state-result-mismatch` |

When one retained-binding condition combines several checks, split it so each
check throws its own cause.

## Goals / Non-Goals

**Goals:** every automatic failure the agent sees names its code, a specific
cause where one exists, one recovery class and a fix. A follow-on failure
names the failure it follows.

**Non-goals:**

- Changing any check, reuse rule, `historyUncertain` behavior or permission.
- Any automatic retry or re-establishment.
- A counter or persistent store.
- CLI or runtime-library changes.
- Changing the source-changed adoption path.

## Decisions

### D1. Causes travel on the error, the code stays

Each binding site throws `Object.assign(new Error("osgk-context-binding-changed"), {osgkCause: "<cause>"})`.
Causes come only from the finite set in the Context table. The catch reads
`error.osgkCause` only when it's in that set; otherwise there's no cause. The
code string stays the same, so existing code-based checks and tests keep
working.

### D2. One finite recovery table

Add `const FAILURE_RECOVERY` next to `confirmationFailureDetails`. It's keyed
by `code` or `code:cause`. Each value is `{recovery, fix}`. Lookup tries
`code:cause`, then `code`, then falls back to `stop`.

| Key | Class | Fix (meaning; final wording at execution) |
| --- | --- | --- |
| `osgk-context-binding-changed:system-prompt-mismatch` | new-session | The Governance instructions on disk differ from those this session loaded at start (for example, the managed `AGENTS.md` block was edited). This session can't recover. Start a new session in this worktree; carry the task via handoff. |
| `osgk-context-binding-changed:session-or-worktree-changed` | re-establish | Run `./osgk governance.confirm-frame` once from the correct worktree in this session. |
| `osgk-context-binding-changed:history-rewritten` | re-establish | History was branched or edited. Re-establish once from current history. |
| `osgk-context-binding-changed:retained-entry-missing` | re-establish | Same as history-rewritten. |
| `osgk-context-binding-changed:state-result-mismatch` | re-establish | Same as history-rewritten. |
| `osgk-context-binding-changed` (no cause) | re-establish | Re-establish once. |
| `osgk-context-source-changed` | re-establish | Keep the existing text; the next owner message prepares from current source. |
| `osgk-context-receipt-unverified` | re-establish | Re-establish once. |
| `osgk-context-receipt-uncertain` | re-establish, or the origin's class (D4) | Re-establish once; don't replay uncertain effects. |
| `osgk-context-body-too-large` | stop | Delivery exceeds 64 KiB; needs a kit fix. Report it. |
| `osgk-native-input-rejection-context-mismatch` | re-establish | Re-establish once. |
| `osgk-native-bash-overlap-unsupported` | retry-safe | Rerun the command alone; don't run Bash calls in parallel. |
| `osgk-bash-settings-unreadable` | owner-action | Ask the owner to repair the named Pi settings file. |
| `osgk-confirmation-attempt-unresolved` | stop | Keep the existing `confirmationFailureDetails` fix. |
| `osgk-confirmation-attempt-unresolved:loaded-definition-mismatch` | new-session | Keep the existing reload fix. |
| `osgk-native-interruption` | retry-safe | Keep the existing before-attempt fix. |
| `osgk-automatic-preparation-unavailable` | from its `confirmationFailureDetails` cause (as above), otherwise stop | Keep the existing fix. |

Every `re-establish` fix ends with the same sentence: if the same code and
cause recur after one re-establishment, treat it as `stop`. The agent applies
this; the extension counts nothing.

`confirmationFailureDetails` adds a `recovery` field from the same table, so
there's one source.

### D3. Delivery renders the real failure

The catch stops narrowing the code. It calls
`failureDelivery(code, {cause, recovery, fix, followsFrom})`, where `code` is
the qualified diagnostic `markProjectionFailure` already accepts. The first
line becomes:

`Automatic Governance instructions are unavailable (<code>[: <cause>]). Recovery: <class>. <fix>`

The existing safety paragraph follows unchanged. `osgk-context-source-changed`
keeps its current text, plus the recovery line. The
`osgk-context-projection-unavailable` string is no longer emitted. Search
tests and docs for it and update the references.

### D4. Follow-on attribution

Keep an in-memory `lastFailure = {code, cause}`. `markProjectionFailure` sets
it, and the session lifecycle resets that clear `historyUncertain` also clear
it. When a later failure is `receipt-uncertain` and `lastFailure` exists,
delivery includes `followsFrom: lastFailure` and takes the origin's class and
fix. When the later failure has the same code and cause as `lastFailure`,
delivery says so. `osgk.cgf-failed` gains an optional `cause` field, bounded
to the finite set. Raw text is never recorded.

### D5. Tool errors carry class and fix

The two Bash errors keep their message prefix and append
`Recovery: <class>. <fix>` from the table. The settings error keeps its
existing scope and kind words. Paths aren't added.

## Risks / Trade-offs

- **Wrong class means wrong advice.** Mitigation: each class has a test
  (proposal Automated Evidence 2), and the unknown fallback is `stop`.
- **Text a model reads is not a guarantee.** The safety paragraph stays, and
  no class grants permission.
- **New Governance-source edits during delivery** will hit the
  system-prompt mismatch in the executing session itself. Execute edits
  `index.ts`, not `agents-block.md`, so the kernel check is unaffected. The
  source-change path still applies.

## Specification impact

This changes behavior in `agent-action-runtime`, so a delta is required. Add
one requirement: failure guidance names the cause, class and fix, and
follow-on failures name their origin.

Accepted requirements this delta must remain compatible with:

- "Every failure states its fix": strengthened.
- "Failure metadata stays private and no recovery controller is added":
  preserved by D1/D4 finite values and the no-counter rule.
- "Automatic context failure supports bounded qualified recovery": preserved.
  Reuse suppression is unchanged.
- "Confirmation failure stops dependent work without a bypass": preserved. A
  class isn't a bypass.
- "Native failure diagnostics preserve bounded observed causes": extended.
