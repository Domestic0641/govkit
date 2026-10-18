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
| `qualifiedKernel` | managed-block marker absent from the system prompt (D0) | `system-prompt-missing` |
| `context`, retained-binding check | kernel (or, when diverged, marker) absent from the system prompt | `system-prompt-missing` |
| `projectDelivery`; `context` current-delivery and retained checks | session ID or `cwd` differs | `session-or-worktree-changed` |
| `context`, user-ID check | `coveredUsers` prefix or ID shape broken | `history-rewritten` |
| `context`, user-ID check | more than 4096 user entries | `history-too-long` |
| `projectDelivery` prior state; `context` retained `entryId` | referenced entry missing | `retained-entry-missing` |
| `context`, `stateToolCallId` check | state tool result missing, duplicated or altered | `state-result-mismatch` |

When one retained-binding condition combines several checks, split it so each
check throws its own cause.

## Goals / Non-Goals

**Goals:** every automatic failure the agent sees names its code, a specific
cause where one exists, one recovery class and a fix. A follow-on failure
names the failure it follows.

**Owner decisions:**

- Round 1 ("Agree"): don't fail just because the instructions changed.
- Round 2: warn about divergence and point to the template; fail only when
  the rules are absent.

**Non-goals:**

- Changing any other check, reuse rule, `historyUncertain` behavior or
  permission. D0 is the only check whose outcome changes.
- Any automatic retry or re-establishment.
- A counter or persistent store.
- CLI or runtime-library changes.
- Changing the source-changed adoption path.

## Decisions

### D0. Diverged rules warn and continue; only absent rules fail

Change Review round 2 owner decision: a prompt that has the managed-block
marker but cut-off or missing rules after it also counts as diverged ("any
discrepancy … just gives an alert and asks them to read the live file"). Only
a prompt with no marker is absent.

The owner decided this in Plan Review round 2: "Couldn't that just be a
message saying warning … they're diverged. Please read the template for the
latest instructions … Continue unless there's a real problem."

`qualifiedKernel` reads the two kernel sections (`frame-decision-rules`,
`working-mode-guidance`) from `agents-block.md`. Change it to:

1. **Match:** both template sections appear in the system prompt. Return them
   as today.
2. **Diverged:** the system prompt contains the managed-block marker
   `<!-- BEGIN OPENSPEC GOVERNANCE KIT -->`, but the sections don't match.
   Return the template sections as the kernel and mark the delivery
   `rulesDiverged: true`. Don't throw.
3. **Absent (the real problem):** the marker isn't in the system prompt, so
   OSGK rules were never loaded. Throw `osgk-context-binding-changed` with
   cause `system-prompt-missing`. This is fail-closed as today.

When `rulesDiverged` is set:

- The binding records `rulesDiverged`.
- The later retained-binding kernel check requires only the marker, not the
  section bodies.
- Every delivered instruction or reminder for that binding, including the
  manual-recovery binding, starts with this warning:

> Warning: the Governance rules this session loaded differ from
> `.openspec-kit/templates/agents-block.md`. Read that template's Frame
> Decision Rules and Working mode guidance for the latest instructions. If
> `AGENTS.md` is out of date, regenerate it.

This deliberately accepts that a session may follow template rules it didn't
load at start, including unreviewed template edits during kit development.
The owner accepted that trade-off. Permission gates, source-identity checks
and the source-changed path are unchanged, and the warning grants nothing.

Proof (Automated Evidence 1):

- a template edit after qualified delivery gives normal delivery with the
  warning, and reuse continues;
- a system prompt without the marker fails with `system-prompt-missing`, and
  reuse stays suppressed.

### D1. Causes travel on the error, the code stays

Each binding site throws `Object.assign(new Error("osgk-context-binding-changed"), {osgkCause: "<cause>"})`.
Causes come only from the finite set in the Context table. The catch reads
`error.osgkCause` only when it's in that set; otherwise there's no cause. The
code string stays the same, so existing code-based checks and tests keep
working.

`markProjectionFailure(ctx, diagnostic, cause)` takes the bounded cause.
Both catches read `error.osgkCause`: the `context` catch and the
`prepareDelivery` catch. In the `prepareDelivery` catch, a qualified
`osgk-context-*` error is rendered under its own code and cause, not as
`osgk-automatic-preparation-unavailable` with a verifier cause. The verifier
cause applies only to other exceptions. The `context` handler's follow-on
`receipt-uncertain` (thrown when `currentDelivery.failed`) then attributes
the origin under D4. The agent-visible delivery is the original failure: when
`currentDelivery.failed` came from preparation, the catch re-delivers that
failure's message, not a new `receipt-uncertain` message.

### D2. One finite recovery table

Add `const FAILURE_RECOVERY` next to `confirmationFailureDetails`. It's keyed
by `code` or `code:cause`. Each value is `{recovery, fix}`. Lookup tries
`code:cause`, then `code`, then falls back to `stop`.

| Key | Class | Fix (meaning; final wording at execution) |
| --- | --- | --- |
| `osgk-context-binding-changed:system-prompt-missing` | new-session | This session never loaded the OSGK rules. Check that `AGENTS.md` contains the managed block (regenerate it if not), then start a new session in this worktree. |
| `osgk-context-binding-changed:session-or-worktree-changed` | new-session | The session or its working directory changed from the bound one. Start a new session in the governed worktree. |
| `osgk-context-binding-changed:history-rewritten` | re-establish | History was branched or edited. Re-establish once from current history. |
| `osgk-context-binding-changed:history-too-long` | stop | Session history exceeds the 4096-message bound. Start a new session. |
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
| `osgk-confirmation-attempt-unresolved` | re-establish | The confirmation's recording is uncertain. Re-establish once from current owner authority; don't replay other uncertain effects. Keep the existing `confirmationFailureDetails` diagnostics. |
| `osgk-confirmation-attempt-unresolved:loaded-definition-mismatch` | new-session after a failed D6 reload | Keep the existing reload fix. |
| `osgk-native-interruption` | owner-action | The command was interrupted, possibly by the owner. Report it and ask the owner whether to continue; don't retry on your own. |
| `osgk-automatic-preparation-unavailable` | from its `confirmationFailureDetails` cause (as above), otherwise re-establish | Re-establish once; keep the existing diagnostics. |

Every `re-establish` row must be proven by a fixture showing that one
`./osgk governance.confirm-frame` re-establishment restores qualified
delivery on the next message. A row whose proof fails becomes `new-session`
in the table, in the spec scenario "Failure recoverable in-session" and in the
docs, and the change is recorded in `evidence.md`. This is the owner's
approved reclassification rule, so it needs no further confirmation.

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

D1 already re-delivers the original preparation failure, which is the main
follow-on path. For the remaining follow-ons, keep an in-memory
`lastFailure = {code, cause}`:

- Capture the previous `lastFailure` before `markProjectionFailure` updates
  it.
- When the new failure is `receipt-uncertain` and a previous failure exists,
  delivery includes `followsFrom` and takes the origin's class and fix. A
  follow-on doesn't replace `lastFailure`, so a chain keeps naming the first
  failure (Change Review RF-1/RF-2). An exact repeat of the same code and cause
  prints no separate origin (Change Review RF2-4).
- Clear `lastFailure` at the real `historyUncertain = false` sites:
  `index.ts:85` (session start with `forceFresh`), `:94` (tree change),
  `:354` (preparation determination) and `:554` (recorded tool-result
  determination).
- Manual recovery (`:307-311`) deliberately keeps uncertainty, so it keeps
  `lastFailure` too. A failure after manual recovery but before a recorded
  determination may therefore still name its origin. That is accurate.
- Execute confirms whether a re-establish result counts as a recorded
  determination at `:554`. If it doesn't, return to planning.

`osgk.cgf-failed` gains an optional `cause` field, bounded to the finite set.
Raw text is never recorded.

### D5. Tool errors carry class and fix

The three Bash tool errors (overlap, settings unreadable,
`osgk-native-input-rejection-context-mismatch`) keep their message prefix and append
`Recovery: <class>. <fix>` from the table. The settings error keeps its
existing scope and kind words. Paths aren't added.

### D6. Changed runtime code reloads with a warning, when feasible

The owner approved this after Plan Review round 4.

On `loaded-definition-mismatch`, the extension re-imports the runtime modules
once, with a cache-busting URL query derived from the current source
identity. It then re-runs the same qualification:

- **Qualifies:** continue. The delivery carries the warning "Runtime code
  changed during this session; now using the current files."
- **Fails:** keep `new-session` with the existing reload fix.

Feasibility is uncertain. ESM caches transitive imports by URL, so a
top-level query may not refresh nested modules. Execute first proves with a
fixture that an edited nested runtime module is actually reloaded. If no
bounded mechanism works, D6 is dropped, the row stays `new-session`, and
`evidence.md` records why. This is not a return to planning, because the
owner approved this fallback with the decision.

The trade-off matches D0: a self-editing session may run its candidate code.
Permission gates are unchanged.

## Risks / Trade-offs

- **Wrong class means wrong advice.** Mitigation: each class has a test
  (proposal Automated Evidence 2), and the unknown fallback is `stop`.
- **Text a model reads is not a guarantee.** The safety paragraph stays, and
  no class grants permission.
- **A diverged session can follow unfinished template edits.** The owner
  accepted this. The warning names the source, and gates still apply.
- **Marker-only presence is weaker than today's byte match.** It is chosen
  deliberately: it distinguishes "OSGK not loaded" (fail) from "out of date"
  (warn).

## Specification impact

This changes behavior in three capabilities, so deltas are required. Each
modified requirement changes only the loaded/current rules-divergence meaning
(warn and continue; a marker with cut-off rules counts as loaded); everything
else is copied unchanged:

- `agent-action-runtime`: "Generated stable rules preserve complete effective
  instructions" and "Essential later context comes from loaded policy or
  qualified recovery";
- `governance-action-qualification`: "Dynamic rule omission requires matching
  actual loaded context" and "Loaded and current policy mismatches refuse and
  hashes grant no authority";
- `governed-work`: "Generated kernel presence supplies neither state nor
  authority" and "Missing context stops effects and the kernel grants no
  authority".

`governance-action-qualification` "Clarification answers and policy delivery
need no extra machinery" stays unmodified: the divergence warning is a
delivered instruction to read a file, not a policy hot reload, a receipt store
or a routine per-turn reread.

Each modified requirement that used to refuse on a loaded/current mismatch
keeps an "Other loaded and current context differ" scenario: other
inconsistencies, including retirement and compaction, still pause and recover
through re-establishment or a fresh session. Bodies that say stale context
stops work note that template divergence is not stale context. The two
"Partial kernel retains safe initial recovery" scenarios in
`agent-action-runtime` ("Stable working mode guidance support minimal actions",
"Reduced actions keep safeguards without new machinery") are scoped to a
session with no marker; a marker with cut-off rules is divergence. Owner
approval: "You can make changes to the specs, fine" (2026-10-17).

The `agent-action-runtime` delta also adds three requirements:

- "Binding failures name their cause and every failure names its class";
- "Recovery classes are guidance only";
- "Follow-on failures name their origin".

Accepted requirements this delta must remain compatible with:

- "Every failure states its fix": strengthened.
- "Failure metadata stays private and no recovery controller is added":
  preserved by D1/D4 finite values and the no-counter rule.
- "Automatic context failure supports bounded qualified recovery": preserved.
  Reuse suppression is unchanged.
- "Confirmation failure stops dependent work without a bypass": preserved. A
  class isn't a bypass.
- "Native failure diagnostics preserve bounded observed causes": extended.
- "Generated stable rules preserve complete effective instructions" in
  `agent-action-runtime`, and "Dynamic rule omission requires matching actual
  loaded context" in `governance-action-qualification`: **modified**, with the
  other loaded/current requirements listed above. Their "Loaded rules A differ
  from current source B" scenarios required refusal or a fresh session. D0
  replaces that with warn and continue for template divergence only, and keeps
  "absent kernel blocks" and the other-mismatch recovery.
- "Semantic submission remains bound to applicable model-visible Governance
  source": compatible. Submission source identity checks are unchanged. D0
  binds the kernel actually visible to the model, and the source-changed path
  still retires stale state.
