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
- **Code.**
  - `.openspec-kit/lib/agent-action-runtime/working-session.mjs` clears the
    saved determination when a recorded entry's `sourceIdentity` differs from
    the current one. It also sets `instructionSourceChanged`.
  - `.openspec-kit/config/agent-actions/governance/command.mjs` uses that flag
    only to refuse a stale submission (`working-source-context-changed`).
  - No agent-facing output says the source changed.
- **Specification.** The `agent-action-runtime` requirement "Semantic
  submission remains bound to applicable model-visible Governance source"
  requires fresh confirmation after a source change. The reset is intended. No
  requirement says the agent must be told why.
- **Limitations.**
  - The evidence is one session.
  - The `osgk-context-binding-changed` failure was not diagnosed. It may have a
    different cause.
  - Raw session content is not included.

## Exploration, ideas, and options

- **Report the cause on the retrieve result (recommended).** When history
  shows a saved determination discarded only because of a source-identity
  change, say so: for example, "Working state was cleared because the kit
  source changed (A → B); reconfirm from the owner's existing authority." The
  safeguard is unchanged.
- **Carry the state across source changes.** Rejected. It weakens the specified
  rule that a decision must not be silently rebased onto new instructions.
- **Documentation only.** Rejected. Agents would still see a misleading
  "not established" result at the moment it matters.

## Recommendation and likely value

Add a distinct, plainly worded reason to the Governance retrieve output, and to
its recorded route, for a reset caused by a source change. Add a test that
reproduces a source change between two owner messages.

**Value:** fewer confused re-confirmations, no false "persistence" defect
reports, and faster recovery during long sessions in active repositories.

**Operator note:** a session run from a checkout whose `main` is being updated
will reset each time `main` moves. Working from a dedicated worktree avoids
this. That note may belong in operator guidance, but it isn't a separate fix.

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

- Doesn't change the source-binding safeguard or when a reset occurs.
- Grants no roadmap, change, implementation or publication authority.
