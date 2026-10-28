# Action framework revision review (2026-10-28)

## Owner direction and approval

The owner directed on 2026-10-28 that this roadmap be revised to reflect the
action framework's architecture and plans. After discussion, the owner
approved:

- automatic route handoffs at cutover, owned by the runtime roadmap;
- the "move things upstream" principle;
- the escalation ladder after cutover;
- the revised sequence;
- closing old items 2 and 4 and parts 3a to 3d, each with its intent traced;
- publication after a stable review.

The owner's words were: "I agree with all of your recommendations. Please go
ahead."

## Base and changes

- **Base:** `main` at `345a444f`. The previous roadmap text is preserved
  whole in
  [references](../references/2026-10-28-pre-action-framework-roadmap.md).
- **Objective:** adds one place to see all sessions and targets, and one
  inbox. The work is placed after cutover.
- **Source direction:** adds the 2026-10-28 revision. Earlier direction is
  unchanged.
- **Principles:**
  - They govern until cutover.
  - "Transitions are actions" is rewritten for the action framework.
  - References to 3c and 3d point to their new homes.
  - The orchestrator moves to later direction.
- **Delivered work:** A, B and item 1 are unchanged, under "Delivered"
  headings.
- **New post-cutover items:**
  - 5. Escalation ladder and inbox.
  - 6. Pi-native session creation, conditional on runtime B3.
  - 7. Session graph and control panel, starting with the Paseo panel spike.
  - 8. Isolated-review tuning.
- **Closed:** old items 2a, 2b, 2c, 3a, 3b, 3c, 3d and 4, each traced to
  its new home in the closed-items table.
- **Rewritten:** later direction, not included, and completion.

## Review

- **Entry:** automatic.
- **Coverage:** effectively new for the sequence; bounded for retained
  sections.
- **Rigor:** Focused, in the same context.

### Stage 1

1. **Lost content.** Every closed part has a row in the closed-items table,
   and the full text, including 3b's detailed routing rules and scenarios, is
   preserved in references. Adopted improvement packets stay archived; their
   intent follows their item's row. No finding.
2. **The owner's 2026-10-16 escalation rule.** "Only when the same issue comes
   up and is not resolved multiple times" carries into item 5's boundaries.
   No finding.
3. **Consistency with the runtime roadmap.** Item 6's condition matches
   runtime B3's fallback. Item 8 is the draft's B4, and item 7's first step is
   B6, both as listed in the runtime roadmap's after-cutover line. No finding.
4. **Stale references.** Principles referred to 3c and 3d, and item 1 to item
   3. Corrected to their new homes before the commit.
5. **Inbound anchors.** An archived change and two archived improvement
   dispositions link to the old item 2 and item 3 headings. **Corrected**
   with explicit anchors in the closed-items section, so the archives stay
   unedited.
6. **Simpler sequence considered: retire this roadmap and move items 5 to 8
   into the runtime roadmap.** Rejected. These items are after cutover, and
   the runtime roadmap's objective ends at cutover. Keeping them here
   preserves this roadmap's objective and its delivered history.

### Stage 2

Stable. The improvement scan from the action framework roadmaps on the same
day applies unchanged: none of the five active packets is used or changed.
The Windows packet stays active under "Not included".

### Validation

- the roadmap organization test
- a local link check
- `git diff --check`

This record grants no implementation, planning or other lifecycle authority.
