# Preserve working state after a refused confirmation

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, release, publication, or other lifecycle authority.

- **Title:** Preserve working state after a refused confirmation
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Priority:** medium
- **Status:** `active`

## Observation and desired outcome

When `./osgk governance.confirm-frame establish` is correctly refused, the Pi
extension records a projection failure that discards the previously qualified
working state. The next valid establish can also be discarded immediately by
a binding-changed failure. The agent silently loses its frame and the owner
must restate direction.

Desired outcome: a semantic refusal leaves the prior qualified state intact,
as rejected argv already does, and a later valid establish is not
invalidated by a stale failure marker.

## Current understanding and evidence

Pi session `01a14265-6786-7256-9144-f1f82453a11b`, worktree
`report-governance-reset-on-kit-source-change`, 2026-10-16 (UTC):

| Time | Event | Effect |
| --- | --- | --- |
| 02:19:03 | GOVERNED `enforce-pinned-openspec-routing` established | valid |
| 02:21:44 | Establish for an archived change refused (`archived-target-requires-owning-route`) | correct refusal |
| 02:21:44 | `osgk.cgf-failed`: `osgk-confirmation-attempt-unresolved` | failure marker |
| 02:22:55 | Next owner message: retrieve | state `null`; prior frame lost |
| 02:23:01 | DIRECT established | valid |
| 02:23:01 | `osgk.cgf-failed`: `osgk-context-binding-changed` | failure marker |
| 02:23:05, 02:26:55 | Retrieves | state `null`; DIRECT lost |
| 02:27:32 | GOVERNED improvement established | valid and retained |

Governance source identity did not change, so this is not the source-change
reset addressed by `report-governance-reset-on-kit-source-change`.

In `.openspec-kit/pi/package/extensions/index.ts`, only verified input
rejection is protected ("Rejected argv does not invalidate an earlier
qualified result"). A served refusal with no determination reaches the
`osgk-confirmation-attempt-unresolved` marking paths. The check that raised
the later `osgk-context-binding-changed` is unconfirmed; candidates are near
lines 175, 214 and 259.

## Recommendations (advisory)

1. Classify a served, validated refusal as non-invalidating, preserving the
   prior qualified state and its reminder.
2. Ensure a successful establish clears or supersedes earlier failure
   markers so it is retained for the next owner message.
3. Add a native-session fixture: valid state, refused establish, next
   message retains state; then valid establish survives the next message.

## Boundaries

Shell-invoked confirmation without Pi correlation reporting "not established"
is a known separate limitation and out of scope.
