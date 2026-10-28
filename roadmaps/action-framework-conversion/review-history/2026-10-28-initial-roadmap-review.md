# Action framework conversion: roadmap review

## Authoring confirmation

- **Base:** published `main` at `fdc4dc4341195cc002976682edb07fb629d4b433`.
- **Placement:** isolated roadmap worktree, branch
  `roadmap/action-framework-conversion`.
- **Target check:** `target-creation-check` for roadmap
  `action-framework-conversion` returned `clear`, with complete coverage.
- **Owner confirmation:** given in conversation on 2026-10-28 ("Approve"), for:
  - this roadmap and its item order (A5, A2, A3, A4a, A1a, A1b, A1c, A6, A4b);
  - the conversion process brief;
  - supersession of `cli-agent-actions` with the dispositions recorded in its
    archive;
  - the four-target order: this roadmap, the `action-framework` runtime
    roadmap, the revision of the owner-configured models roadmap, then domain
    packs as an improvement;
  - publication to `main` after a stable review.
- **Earlier owner answers this roadmap carries (2026-10-28):**
  - Conversion is its own roadmap.
  - There is no selector.
  - A1 splits into three items.
  - The promotion rule is the cutover bar.
  - The support brief links to the mapping brief and does not copy it.
  - All conversion work comes into the kit.
  - The cutover line is as recorded in the roadmap, including the
    idea-relationship workflow and the session index and fork.
  - Conversion and runtime work run concurrently.
- **Not authorized:**
  - starting any change;
  - writing to `osgk-design`;
  - changing the strategy of the owner-configured models roadmap (only its
    links were repaired);
  - changing the status of any improvement packet;
  - host or service actions;
  - branch cleanup.

## Standards check of the draft's shape (open item 39)

The `osgk-design` draft asked for this check before it entered the kit.
Against `roadmaps.md` and `change-boundaries.md`:

- **A1 was too large for one change.** It covered three workflows, nine
  sittings, and three remediation and owner-review rounds. It is split into
  A1a, A1b and A1c, one workflow each.
- **A4 was split so the runtime can run alongside.** A4a adopts the finished
  workflows, and A4b adopts the rest. Each split is a complete adoption with
  its own proof.
- **Groups B and C belong to the runtime roadmap**, so this roadmap stays one
  objective: a finished, adopted design.
- **The selector is removed** (owner, 2026-10-28). That removes a runtime
  coexistence design that nothing else needed.
- **Simpler sequence considered: fold A2 and A3 into A4a.** Rejected:
  - Both are items the owner's draft keeps.
  - A3's answers also feed A1b and A6, so A3 is useful beyond A4a.
  - A2 is converter-only hygiene at a different model setting.
  Merging would make A4a mix owner decisions, hygiene and adoption in one
  change.
- **Simpler sequence considered: leave A6 for after cutover.** Rejected. The
  owner requires the idea-relationship workflow and the session fork before
  cutover, and the drafted actions already route to a routing layer that
  does not exist yet.

## Improvement proposal scan

All five active packets under `improvements/features/` were compared:

- `add-bounded-cheap-classifier`
- `cross-platform-line-endings`
- `documentation-family-authoring-in-planning`
- `optimize-harness-context-compaction`
- `windows-paseo-workspaces-and-session-handoffs`

None is used by this roadmap, and none changes status. Archived packets that
link to the moved `cli-agent-actions` collection had their link destinations
repaired only.

## Supersession and archive

- `roadmaps/cli-agent-actions/` moved intact to
  `roadmaps/archive/2026-10-28-cli-agent-actions/`.
- Its roadmap gained a superseded disposition.
- Its previous current review record moved unchanged to `review-history/`;
  only its one relative link was adjusted.
- Inbound links were repaired in:
  - the owner-configured models roadmap (3);
  - the archived action-packets roadmap (1);
  - six archived improvement packets (8 links).
- The path in `tests/roadmap-organization.test.mjs` was updated.

## Review

- **Entry:** automatic, from Authoring in the same context.
- **Coverage:** new.
- **Rigor:** Focused.
- **Isolation:** context-integrated. The strategy came from extended owner
  conversation, and the owner can request a fresh-context review.

### Stage 1

1. **A6's input boundary.** The A1 sittings produce routing-layer rows after
   A6 runs, so "every routing row has a destination" could not hold when A6
   is accepted. **Corrected:**
   - A6 says that later rows are placed against its design, or held for A4b.
   - A4b's proof requires every routing row in every ledger to have a
     destination.
2. **Draft fidelity.** Checked against the draft:
   - Group A's scope, done conditions and dependencies are preserved, with
     the splits above.
   - The draft's method decision and model settings are preserved.
   - The front-end rule is preserved as a principle.
   - Item C9 belongs to the runtime roadmap, which must carry it.
   No finding.
3. **Overlap.** The owner-configured models roadmap owns session provenance,
   escalation and transitions. This roadmap designs only the session index
   and fork that the cutover needs, and names that roadmap as the home for
   the rest after cutover. Its revision is a separate, approved next target.
   No finding.
4. **Documentation.**
   - The process brief explains the method and links to the canonical
     mapping brief instead of copying its procedure.
   - Local-only sources are named by path and tag, not linked, until A5
     imports them.
   No finding.

### Stage 2

The one correction above was applied and rechecked. There are no other
findings. The strategy is stable for publication, as approved.

### Validation

- `node --test tests/roadmap-organization.test.mjs`
- a local link check over every added or edited Markdown file
- `git diff --check`

This record grants no implementation, planning or other lifecycle authority.
Each item starts only through Change Initiate.
