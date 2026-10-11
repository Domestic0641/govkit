# Recover completion after an archive whitespace failure

- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active advisory proposal
- **Observed:** 2026-10-10

## Observation and desired outcome

An accepted change archived successfully, but generated surplus terminal blank
lines failed the final whitespace check. The owner approved a narrowly scoped
formatting correction and completion resumption. Governance then rejected the
archived target with `archived-target-requires-owning-route`, leaving completion
blocked before its checkpoint and publication.

Completion should distinguish a successful archive from a failed later check.
It should support explicitly authorized, meaning-preserving formatting recovery
and qualified resumption without rerunning archive or reopening accepted work.

## Current understanding and evidence

The incident concerns `decouple-roadmap-planning-from-changes`, accepted at
`8463697316213619a544f28b9fbba56e5ab3f617`. Its preserved, uncommitted completion
state contains the archive at
`openspec/changes/archive/2026-10-10-decouple-roadmap-planning-from-changes/`.
That archive's `evidence.md`, section “Change Complete — archived; whitespace
recovery pending”, records successful OpenSpec 1.8.0 archival, nine synchronized
specification owners, all 22 accepted specs validating, and 13 focused tests
passing before whitespace validation failed. These earlier validation outcomes
were reported by the completing agent, not rerun during this capture.

Read-only inspection on 2026-10-10 directly reproduced `git diff --check`
reporting “new blank line at EOF” in all nine updated spec owners:
`change-completion`, `change-execution`, `change-initiation`, `change-review`,
`change-update`, `governed-review`, `governed-work`, `plan-review`, and
`roadmap-development`. No recovery edits were made during investigation.

The owner-supplied conversation records approval of terminal-blank-line removal
and subsequent Governance rejection. Independently inspected source at published
base `5712a3e987bb0469f90f33ae926b2c4afa2ebd49`,
`.openspec-kit/lib/agent-action-runtime/targets.mjs`, `qualifyTarget`, rejects
matches with archived status using `archived-target-requires-owning-route`.
This supports the admission conflict; capture did not rerun Governance against
the interrupted change or independently reproduce the archive writer.

## Exploration, ideas, and options

- **Keep stopping without recovery:** preserves the failed-check boundary but
  strands an otherwise accepted, archived result after owner authorization.
- **Rerun or undo archive:** risks duplicate effects or unnecessary history
  reconstruction; it is not needed for terminal whitespace.
- **Waive whitespace or admit every archived target:** conceals the failure or
  weakens lifecycle qualification beyond this incident.
- **Bounded recovery and resumption:** prove formatting-only differences, retain
  the successful archive and accepted checkpoint, and qualify the specific
  interrupted completion. This is the smallest complete recommended result.

## Recommendation and likely value

Make Change Complete recovery instructions and Governance target admission agree.
Provide an owning recovery route for an authentic, interrupted completion whose
archive already succeeded. Require exact owner authority, archive/change and
accepted-checkpoint identity, actual residual state, and fresh placement,
overlap, policy and prospective-tree checks before subsequent effects.

For this representation-only failure, permit only approved surplus terminal
blank-line normalization on the exact synchronized specs. Prove all other
content unchanged; rerun strict validation, affected links/checks and whitespace
validation. Record the failed check and recovery rather than marking the original
check passed. Stop for semantic changes, ambiguous identity, unrelated dirt or
unsafe integration. Do not rerun a successful archive.

Investigate the archive writer's EOF behavior and the cheapest prevention within
the pinned runtime contract; do not assume an OpenSpec upgrade or upstream patch
is necessary. Prevention alone does not recover already interrupted completions.
This lets completion recover without weakening acceptance or Git safety.

## Related proposals and roadmap fit

The archived [completion representation recovery proposal](../../archive/2026-09-01-completion-representation-recovery/improvement.md)
addresses encoding/parser repair before archive and excludes archive-content
repair. This incident adds direct terminal-whitespace evidence and a post-archive
admission deadlock, so a separate active packet is warranted.

The archived [owner-actionable completion recovery proposal](../../archive/2026-09-10-make-completion-recovery-decisions-owner-actionable/improvement.md)
(PR #42) addresses how recovery decisions are explained, not whether authorized
recovery can resume. Neither proposal supplies an existing fix or authority.

No roadmap adoption is proposed. This packet is a bounded completion-reliability
opportunity for later owner selection, not a new roadmap item or initiated change.

## Boundaries and limitations

This capture grants no implementation, accepted-spec edits, recovery of the
original change, archive rerun, acceptance, merge, release or default-branch
publication authority. Its draft PR is advisory intake only. Preserve the
interrupted worktree and its uncommitted state.

The evidence establishes this one incident and current rejection logic, not a
general claim about every OpenSpec archive. Later delivery should use a small
local archive/recovery case to verify meaning-preserving normalization and
resumption, plus negative cases for wrong identity, missing authority and semantic
edits. No paid agent run or live remote merge is needed merely to prove this bug.
Revisit the recommendation if upstream writer behavior changes or an existing
qualified recovery route is demonstrated to handle this exact state.
