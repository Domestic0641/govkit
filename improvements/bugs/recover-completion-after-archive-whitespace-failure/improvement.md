# Recover completion after a post-archive interruption

- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active advisory proposal
- **Observed:** 2026-10-10; recurred 2026-10-13

## Observation and desired outcome

Change Complete archives an accepted change partway through its own sequence.
Checkpoint, integration and publication come afterwards. If a check after the
archive fails and the owner approves a narrow recovery, the next owner message
must pass Governance confirmation. Governance then rejects the archived target
with `archived-target-requires-owning-route`, and completion stops. No owning
route exists to resume it.

This has happened twice:

1. **Whitespace (2026-10-10).** The archive left surplus blank lines at the end
   of synchronized specs. The owner approved removing them; Governance rejected
   the resumption.
2. **Accepted-spec merge conflicts (2026-10-13).** After the archive, the merge
   with the default branch conflicted in three accepted specs. The owner approved
   keeping both sides; Governance rejected the resumption.

Completion should distinguish a successful archive from a later failed check.
It should support explicitly authorized, meaning-preserving recovery and a
qualified resumption, without rerunning the archive or reopening accepted work.

## Current understanding and evidence

### First incident: whitespace

The incident concerns `decouple-roadmap-planning-from-changes`, accepted at
`8463697316213619a544f28b9fbba56e5ab3f617`. Its preserved, uncommitted completion
state contains the archive at
`openspec/changes/archive/2026-10-10-decouple-roadmap-planning-from-changes/`.
That archive's `evidence.md`, section “Change Complete — archived; whitespace
recovery pending”, records successful OpenSpec 1.8.0 archival, nine synchronized
specification owners, all 22 accepted specs validating, and 13 focused tests
passing before whitespace validation failed. The completing agent reported these
outcomes; capture did not rerun them.

Read-only inspection on 2026-10-10 reproduced `git diff --check` reporting “new
blank line at EOF” in all nine updated spec owners: `change-completion`,
`change-execution`, `change-initiation`, `change-review`, `change-update`,
`governed-review`, `governed-work`, `plan-review`, and `roadmap-development`.
No recovery edits were made during investigation.

### Second incident: accepted-spec conflicts

The incident concerns `improve-governance-confirmation-performance-and-errors`,
with Human Acceptance 1 and 2 approved. OpenSpec 1.8.0 archived it successfully.
The archive applied seven delta files to accepted specs; all 23 specs validated.
That state was checkpointed at `a4148619` on
`change/improve-governance-confirmation-performance-and-errors`.

Before archiving, `git merge-tree` reported no conflicts between that branch and
`main` (`bfaba048`). After the archive rewrote the accepted specs, the same check
reported conflicts in `change-initiation`, `governed-work` and
`roadmap-development`. All three are additive end-of-file conflicts: `main` added
newer roadmap and initiation requirements, while the change added its
duplicate-admission requirements in the same places. Both sets need to be kept.

Change Complete correctly stopped. The stop is recorded at `442fc7a6` in the
archived change's `evidence.md`, section “Completion integration stop — current
accepted-spec overlap”. No merge occurred. The owner then approved resolving the
three conflicts by keeping both sides. The next Governance confirmation returned
`archived-target-requires-owning-route`, so the approved resolution could not
start.

### Cause

In `.openspec-kit/lib/agent-action-runtime/targets.mjs`, `qualifySelectedTarget`
throws `archived-target-requires-owning-route` whenever the selected evidence is
archived. `qualifyTarget` does the same for any archived catalog match. Both
checks run before the authorized entry is considered, so even
`osgk-change-complete` cannot admit its own interrupted completion. Inspected at
`442fc7a6`; the rule is unchanged since the first capture.

The pre-archive conflict check compared the branch as it stood, not the tree
after spec synchronization. This is why the second incident's conflicts appeared
only after the archive point.

## Exploration, ideas, and options

- **Keep stopping without recovery:** preserves the failed-check boundary but
  strands an accepted, archived result after owner authorization.
- **Rerun or undo the archive:** risks duplicate effects or unnecessary history
  reconstruction.
- **Waive the check or admit every archived target:** conceals the failure or
  weakens the protection against resurrecting archived targets.
- **Finish each interrupted completion in DIRECT mode:** works once, but leaves
  the gap in place and moves governed completion work outside its workflow.
- **Bounded recovery and resumption:** prove the recovery preserves meaning,
  retain the successful archive and accepted checkpoint, and qualify only the
  specific interrupted completion. This is the smallest complete recommended
  result.

## Recommendation and likely value

1. **Admission.** Let `osgk-change-complete` admit an archived change only for an
   authentic interrupted completion. Require the archive to be present on
   `change/<id>` and absent from the default branch, archived evidence recording
   the interruption, and exact owner authority for the next steps. Every other
   archived target remains refused.
2. **Recovery.** Give Change Complete explicit recovery steps:
   - for whitespace, remove only approved surplus terminal blank lines from the
     exact synchronized specs;
   - for accepted-spec conflicts, resolve only owner-approved additive conflicts
     that keep both requirement sets.

   In both cases, prove all other content is unchanged. Rerun strict validation
   and the affected link, whitespace and merge checks. Record the failure and
   its recovery rather than marking the original check passed. Never rerun a
   successful archive. Stop for semantic changes, ambiguous identity, unrelated
   dirt or unsafe integration.
3. **Prevention.** Before archiving, check the merge against the default branch
   using the tree after spec synchronization, so that conflicts stop completion
   before the archive point. Separately, investigate the archive writer's
   end-of-file behavior and the cheapest fix within the pinned runtime contract.
   Do not assume an OpenSpec upgrade or upstream patch is needed. Prevention
   alone does not recover completions that are already interrupted.

This lets completion recover without weakening acceptance, archive protection
or Git safety.

## Related proposals and roadmap fit

The archived [completion representation recovery proposal](../../archive/2026-09-01-completion-representation-recovery/improvement.md)
addresses encoding and parser repair before archive and excludes archive-content
repair. The archived [owner-actionable completion recovery proposal](../../archive/2026-09-10-make-completion-recovery-decisions-owner-actionable/improvement.md)
(PR #42) addresses how recovery decisions are explained, not whether authorized
recovery can resume. Neither supplies an existing fix or authority.

No roadmap adoption is proposed. This packet is a bounded completion-reliability
opportunity for later owner selection, not a new roadmap item or initiated change.

## Boundaries and limitations

This capture grants no implementation, accepted-spec edits, recovery of either
interrupted change, archive rerun, acceptance, merge, release or default-branch
publication authority. Preserve both interrupted completions and their recorded
state.

The evidence establishes these two incidents and the current rejection logic,
not a general claim about every archive. Later delivery should verify recovery
and resumption with small local archive cases, plus negative cases for the wrong
identity, missing authority, semantic edits and non-additive conflicts. No paid
agent run or live remote merge is needed to prove this bug. Revisit the
recommendation if upstream writer behavior changes or an existing qualified
recovery route is shown to handle these states.
