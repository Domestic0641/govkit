# Govern improvement lifecycle and deduplication

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Govern improvement lifecycle and deduplication
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The owner reports that managing improvement proposals has become a nuisance.
Cleaning up the portfolio repeatedly finds duplicate and overlapping packets.
Packets whose substance was taken into a roadmap or change are often never
closed. Temporary intake branches and worktrees stay behind after merge.

Desired outcome:

- an overlapping or duplicate improvement is never added as a new packet;
- an improvement whose substance a roadmap or change takes in at planning is
  archived at that point, and the plan links to the archived packet as source
  material;
- every improvement write and disposition lands on the default branch in one
  operation, so there is only one place packets live; and
- temporary branches and worktrees are deleted once merged.

## Current understanding and evidence

Detailed observations are in [evidence](evidence.md). In summary:

1. **Duplicates are blocked only by name.** The shared
   [creation duplication procedure](../../../.openspec-kit/standards/operations-and-handoffs.md#check-duplication-before-creating-a-target)
   stops only an exact identity match and explicitly does not classify
   semantic similarity. Capture only *recommends* enhancing an overlapping
   packet. Three overlapping false-pass bugs were later merged by hand into
   one packet.
2. **Using an improvement in a plan does not close it.** Roadmap Develop and
   Change Initiate archive a packet only if the owner separately adopts it.
   The latest `cli-agent-actions` review uses two packets and keeps both
   active.
3. **Dispositions made on a side branch get lost.** An unmerged September
   portfolio branch archived packets that were archived again on the default
   branch in October. The result is duplicate archive copies with different
   dates, and two packets that branch closed are still active on the
   default branch.
4. **Temporary branches and worktrees are left behind.** At least seven local
   `improvement/*` branches already merged into the default branch, along with
   their worktrees, still exist. They feed stale copies into the target
   catalog. Remote branches were deleted.

## Exploration, ideas, and options

- **Wording-only rules.** Smallest option. Evidence 3 and 4 show that hygiene
  stated only as guidance has already failed, so this alone is insufficient.
- **A read-only portfolio checker.** Considered and dropped by the owner: it
  detects mess after the fact, whereas correct hygiene prevents it.
- **Roadmap-style isolated operation (selected).** Roadmap Develop already
  works in one roadmap-only worktree from a verified default base and, after
  one publication approval, merges the reviewed result to the default branch.
  No roadmap branches are left behind. Improvement writes can follow the same
  pattern.

## Recommendation and likely value

1. **Block overlapping captures.** Before a new packet, compare meaning, not
   just name, against active packets, open intake PRs, and active roadmaps and
   changes. On overlap, enhance the existing packet or stop for an owner
   decision; never create a competing packet.
2. **Archive on adoption at planning time.** When a roadmap or change plan
   takes in an improvement's substance, that workflow archives the packet in
   the same checkpoint and links the archive as source material. Any part not
   used moves to a new packet or is explicitly deferred. Using a packet while
   leaving it active stops being an option.
3. **One isolated operation for every improvement write.** Capture,
   enhancement and standalone disposition each run in a temporary worktree
   from the current default branch, checkpoint, and after approval merge to
   the default branch. For Governance Kit packets the draft PR remains the
   publication route but becomes short-lived: open, approve, merge. Archives
   made during roadmap or change planning ride on that work's own checkpoint.
   An archive destination that already exists on the default branch or on an
   open intake stops the disposition.
4. **Delete after merge.** Deleting the intake branch (local and remote) and
   its worktree is a required, verified final step once the merge is
   confirmed.

Likely value: fewer duplicate packets, no repeated clean-up, and a target
catalog that reflects only real candidates.

Minimum sufficiency: items 1 and 2 are the smallest result that meets the
owner's two stated rules. Items 3 and 4 are retained because the evidence shows
repeated clean-up caused by side-branch dispositions and leftover branches.

## Related proposals and roadmap fit

- No active packet overlaps. Related archived packets
  (`2026-08-10-fuller-improvement-capture`,
  `2026-09-01-route-kit-owned-improvements-to-canonical-source`) are closed.
- No credible active-roadmap fit; neither active roadmap covers improvement
  management. Likely a standalone change through Change Initiate.
- Affected owners: the `improvement-reporting` specification, the
  [improvement standard](../../../.openspec-kit/standards/improvement-proposals.md),
  Operations' duplication and terminal-hygiene rules, and the Capture, Roadmap
  Develop and Change Initiate skills.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research: none
- References: none

## Boundaries and limitations

- Semantic overlap needs agent judgment; the current procedure deliberately
  avoids a similarity classifier. A planned change must decide how overlap is
  checked and recorded without inventing an unreliable classifier.
- Not in scope: clean-up of the existing backlog (leftover branches and
  worktrees, the unmerged portfolio branch, duplicate archive copies). That
  needs its own separate approval.
- Grants no roadmap, change, implementation, archive, branch-deletion or
  publication authority.
