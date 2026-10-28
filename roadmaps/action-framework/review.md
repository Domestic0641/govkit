# Action framework runtime: roadmap review

## Authoring confirmation

- **Base:** published `main` at `26d6beffcc117ab328fe62753a9b60a3f6c2160d`.
- **Placement:** isolated roadmap worktree, branch `roadmap/action-framework`.
- **Target check:** `target-creation-check` for roadmap `action-framework`
  returned `clear`, with no collisions.
- **Owner confirmation:** given in conversation on 2026-10-28 ("Approve"), for
  this roadmap's content:
  - items B1, B3, C1, C2, C3, C4, B2, B5, C5, C6, R, C9 and C7;
  - no selector, with a v2 test environment instead;
  - the routing adapter, the workflow for related ideas and the session index
    and fork, all built before cutover (item R);
  - migration of work in flight and the promotion rule as the bar, both in C7;
  - B4, B6 and C8 moved to after cutover, under the owner-configured models
    roadmap.
  The owner's earlier approval of the four-target order covers publication to
  `main` after a stable review.
- **Not authorized:**
  - starting any change;
  - writing to `osgk-design`;
  - changing the strategy of the owner-configured models roadmap;
  - changing the status of any improvement packet;
  - host or service actions;
  - branch cleanup.

## Standards check of the draft's shape (open item 39)

- **Groups B and C** are kept as items. Each C item is one coherent change.
  Each B item is an experiment whose result changes the build that follows
  it.
- **R is new.** It is sized as one item for now. If conversion A6's design
  shows it is more than one change, it splits through a roadmap update.
- **The selector is removed.** C3 to C6 prove themselves in the test
  environment, and C7 is a straight replacement.
- **Simpler sequence considered: drop the B experiments and build directly.**
  Rejected. B1, B3 and B5 each decide the design of the build that follows
  them, and B2's three entry cases are part of the cutover proof.
- **Simpler sequence considered: merge C9 into C7.** Rejected. C9 decides
  where the front end's saves land, and that must be settled before C7 makes
  `framework.md` normative. C9 can run early, alongside C3 to C6.

## Improvement proposal scan

All five active packets under `improvements/features/` were compared:

- `add-bounded-cheap-classifier`
- `cross-platform-line-endings`
- `documentation-family-authoring-in-planning`
- `optimize-harness-context-compaction`
- `windows-paseo-workspaces-and-session-handoffs`

None is used, and none changes status.

## Review

- **Entry:** automatic, from Authoring in the same context.
- **Coverage:** new.
- **Rigor:** Focused.
- **Isolation:** context-integrated.

### Stage 1

1. **C2 relied on a draft.** C2 depended on conversion A1a's draft for the
   `of:` shape, which breaks the rule that the runtime builds only from
   adopted text. **Corrected:** C2 depends on A4a. If the `of:` shape is
   adopted after C2 is built, it reaches C2 as a bounded update.
2. **The conversion roadmap's A4a proof is inconsistent.** It says "The
   runtime's first card run (B1) uses `idea.intent` as adopted here", but
   that roadmap's concurrency table runs B1 straight after A5, before A4a. B1
   is an experiment, so running it on the draft is correct. The proof in
   C1 (rendering `idea.intent` from adopted text) is the real one.
   **Not corrected here:** this is the conversion roadmap's text. Its owner
   needs to approve a bounded wording correction through Roadmap Develop on
   that roadmap.
3. **Draft fidelity.**
   - The questions, pass and fail criteria, done conditions and dependencies
     of B1, B2, B3, B5 and C1 to C7 and C9 are preserved, with these
     changes:
     - the selector is removed;
     - dependencies now point to conversion A4a and A4b;
     - B2 is placed before C6;
     - B5 is placed before C5.
   - B4, B6 and C8 move to after cutover, as the owner directed.
   No finding.
4. **Overlap.** The owner-configured models roadmap owns provenance, review
   independence and escalation. This roadmap builds only what cutover needs.
   No finding.

### Stage 2

The one correction to this roadmap was applied and rechecked. Finding 2 is
reported to the owner for the conversion roadmap. It does not affect this
roadmap's strategy. The strategy is stable for publication, as approved.

### Validation

- `node --test tests/roadmap-organization.test.mjs`
- a local link check over the added files
- `git diff --check`

This record grants no implementation, planning or other lifecycle authority.
