# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Report a Governance reset caused by a kit source change
- **Classification:** bug
- **Likely owner:** Governance Kit (agent-action runtime)
- **Status:** `active`

## Observation and desired outcome

When the kit source in a checkout changes during a session, Governance discards
the session's working state, as specified. The next retrieve then reports
"Working mode: not established" and selects the fresh `establish-frame` route.
It gives no reason. The agent can't tell this reset from a session that never
had a working state.

This misleads agents and owners. They repeat confirmations without an
explanation, and an agent may wrongly diagnose the problem as working state
"not persisting".

The desired outcome: when saved state was discarded because the kit source
changed, the retrieve result says so and names the change. The agent can then
re-establish the state from the owner's still-applicable authority without
guessing.

## Current understanding and evidence

- **Observed session.** On 2026-10-15, Pi session `01a140d9` ran a Roadmap
  Develop from the canonical checkout on `main`. Other merges and pulls updated
  `main` in that checkout at 19:00, 19:11, 19:12 and 19:14 UTC.
  - The Governance entries recorded the kit source identity changing from
    `222aa3d6` to `1acecdcc` to `4ee657ba`.
  - Each change made the next owner message's pre-model retrieve return the
    `fresh` route.
  - Once the identity stopped changing, the same session continued normally
    through the `continue-governed` route (19:28 and 19:29).
  - The agent re-established the state three times and reported that the
    working state "isn't persisting". One re-establish attempt also recorded an
    `osgk-context-binding-changed` delivery failure.
- **Second observed session.** Later on 2026-10-15, Pi session `01a14136` ran
  an OPERATE release from the same canonical checkout on `main`.
  - At 20:27:54 UTC the agent established OPERATE under kit source identity
    `48c3bd56`.
  - At 20:27:59 an external pull, not run by the session, fast-forwarded
    `main`. It changed two runtime files (`targets.mjs` and a result schema),
    so the source identity became `32fe0340`.
  - At 20:28:02 the session recorded `osgk-context-binding-changed`. At 20:28:04
    a retrieve reported "not established". At 20:28:09 the agent re-established
    OPERATE, and the same failure was recorded immediately.
  - The agent stopped before an irreversible release because the working state
    appeared broken.
- **Code.**
  - `.openspec-kit/lib/agent-action-runtime/working-session.mjs` clears the
    saved determination when a recorded entry's `sourceIdentity` differs from
    the current one. It also sets `instructionSourceChanged`.
  - `.openspec-kit/config/agent-actions/governance/command.mjs` uses that flag
    only to refuse a stale submission (`working-source-context-changed`).
  - No agent-facing output says the source changed.
  - In `.openspec-kit/pi/package/extensions/index.ts`, a validated
    re-establish clears the current delivery but updates only
    `retainedBinding.state` and `stateToolCallId` (lines 475 and 489). It keeps
    the old `retainedBinding.sourceIdentity`. Every later model request compares
    that identity with the current source (line 234) and throws
    `osgk-context-binding-changed`. Within the turn where the source changes,
    the prepared delivery's identity check (line 210) can also fail.
- **Specification.** The `agent-action-runtime` requirement "Semantic
  submission remains bound to applicable model-visible Governance source"
  requires fresh confirmation after a source change. The reset is intended. No
  requirement says the agent must be told why.
- **Limitations.**
  - The evidence is two sessions on one day in one checkout.
  - The `osgk-context-binding-changed` diagnosis comes from reading the code.
    It has not been reproduced. The recorded entry doesn't show which check
    (line 210 or 234) caused the first failure.
  - Raw session content is not included.

## Exploration, ideas, and options

- **Report the cause on the retrieve result (recommended).** When history
  shows a saved determination discarded only because of a source-identity
  change, say so: for example, "Working state was cleared because the kit
  source changed (A → B); reconfirm from the owner's existing authority." The
  safeguard is unchanged.
- **Rebind after a validated re-establish (recommended, added).** When the
  agent re-establishes under the new source, the retained binding should
  adopt the new source identity. If rebinding is not possible, return one plain
  "kit source changed; send a new message to continue" result instead of
  repeated `binding-changed` failures. Reporting the reason alone would still
  leave the session failing after a correct re-establish.
- **Skip the binding check after a re-establish.** Rejected. It weakens the
  source binding.
- **Carry the state across source changes.** Rejected. It weakens the specified
  rule that a decision must not be silently rebased onto new instructions.
- **Documentation only.** Rejected. Agents would still see a misleading
  "not established" result at the moment it matters.

## Recommendation and likely value

Add a distinct, plainly worded reason to the Governance retrieve output, and to
its recorded route, for a reset caused by a source change. Make a validated
re-establish rebind to the new source identity, or report plainly that a new
message is needed. Add tests that change the source between two owner messages
and within a turn followed by a re-establish.

**Value:** sessions that recover after a source change, fewer confused re-confirmations, no false "persistence" defect
reports, and faster recovery during long sessions in active repositories.

**Operator note:** a session run from a checkout whose `main` is being updated
will reset each time `main` moves, including pulls or merges made by other
agents or scripts. Run long or irreversible work from a checkout that nothing
else updates. That note may belong in operator guidance, but it isn't a separate fix.

## Related proposals and roadmap fit

- No duplicate among the active packets. The creation check against the default
  branch, live branches and open PR heads found no collision.
- Related to the `cli-agent-actions` roadmap, which owns the Governance runtime.
  The fix is narrow enough to proceed as an ordinary change, without Roadmap
  Develop.

## Optional supporting material

- Detailed evidence: inline above
- Extended research: none
- References: none

## Boundaries and limitations

- Doesn't change the source-binding safeguard or when a reset occurs; state is
  still discarded when the kit source changes.
- Grants no roadmap, change, implementation or publication authority.
