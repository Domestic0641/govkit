# Proposal

## Why

Improvement packets pile up. Capture blocks only an exact name match, so
overlapping packets get created, and an enhancement can just append to an old
packet that no longer matches the repository. Packets that a roadmap or change
has used stay active unless the owner makes a separate adoption decision, so
the active portfolio stops reflecting real candidates. Roadmap item 3 of
[direct integration and clean branches](../../../../roadmaps/archive/2026-10-21-direct-integration-and-clean-branches/roadmap.md#3-improvement-lifecycle-and-deduplication)
asks for this change, now that item 1 has delivered direct integration and
required cleanup.

## What Changes

- **Planning scans every active packet.** During discovery, Roadmap Develop
  and Change Initiate scan the titles and summaries of all active improvement
  packets, read relevant ones in full, and record which packets they used and
  which they judged unrelated.
- **Using a packet dispositions it in the same checkpoint.** The plan
  confirmation covers this step; no separate adoption decision is needed.
  - **Fully used:** the workflow archives the packet intact with
    `disposition.md` and links the archive from the plan.
  - **Partly used:** the packet stays active, and the workflow rewrites it to
    state what that roadmap or change took on (with a link) and what remains,
    with the remaining part revalidated against the current repository and
    stale claims corrected or removed.
  - **Related but not used, or unrelated:** unchanged.
  - "Use it but leave it unchanged and active" stops being an option.
- **Overlap stops new capture and requires a full rewrite.** Capture compares
  meaning, not just name, against active packets, active roadmap items and
  active changes. On overlap it never creates a competing packet. It rewrites
  the existing packet so it is current: the new observation is integrated,
  and the existing claims are rechecked against the current repository and
  corrected or removed. Appending a section does not count. Unclear overlap
  stops for an owner decision. Capture records which candidates it compared
  and why it concluded what it did.
- **Split ownership gets a recommended route.** When an observation clearly
  overlaps more than one owner (an active packet, roadmap item or change)
  whose routes conflict, Capture names each part and its owner and
  recommends one route with reasons and the main alternative: split the
  observation between the owners, consolidate it (for example, Roadmap
  Develop folds the packet into the roadmap), or route it to one owner. The
  choice is strategic, so Capture stops for the owner or Roadmap Develop and
  writes nothing. Unclear-overlap stops also recommend a route when the
  evidence supports one.
- **No classifier or checker.** Overlap is agent judgment recorded so that it
  can be checked; the existing rule against a similarity classifier stays.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `improvement-reporting`: overlap stops capture and requires full
  reconciliation; packet use during planning leads to archive or a reconciled
  remainder; planning scans all active packets.
- `change-initiation`: Initiate scans all active packets and dispositions any
  packet whose substance it takes into the plan.
- `roadmap-development`: Roadmap Develop scans all active packets and
  dispositions any packet whose substance it takes into strategy; its
  publication lane admits the rewritten remainder.
- `governed-work`: roadmap-only scope enumerates the rewritten remainder as
  an authorized packet effect.

## Impact

- **Kit standard:** `.openspec-kit/standards/improvement-proposals.md`.
- **Kit skills:** `osgk-improvement-capture`, `osgk-roadmap-develop`,
  `osgk-change-initiate`.
- **Owner guide:** `.openspec-kit/docs/improvement-proposals.md`.
- **Accepted specs:** the three capabilities above.
- **Additional consumers:** roadmap and workspace standards, publication and
  completion instructions, and the governed-lineage guide must agree with
  the canonical packet rules.
- **No code, command or schema changes.** Integration and cleanup stay with
  item 1's `./osgk integrate` and `./osgk branch-cleanup`.
- **Roadmap link:** item 3's boundary links the packet's former active path,
  which this checkpoint archives. Repointing it is a roadmap write, so it is
  left for a separate Roadmap Develop reconciliation; no roadmap bytes belong
  to this checkpoint.
- **Shared files with roadmap item 2** (`isolate-direct-side-work`): this
  change is delivered first, so item 2 reconciles shared files later.

## Origin and planning authority

Origin: [roadmap item 3](../../../../roadmaps/archive/2026-10-21-direct-integration-and-clean-branches/roadmap.md#3-improvement-lifecycle-and-deduplication),
read on `main` at `4aa43e9e` and again at the planning base `ad73c748` (the
intervening commits only added other improvement packets). Item status is
informational. Its only dependency, item 1
(`merge-approved-changes-without-pull-requests`), was archived on 2026-10-16.
The roadmap says this change's initiation adopts the packet. The owner chose
to deliver item 3 before item 2; the roadmap allows either order.

Source packet, adopted and archived by this initiation:
[govern-improvement-lifecycle-and-deduplication](../../../../improvements/archive/2026-10-16-govern-improvement-lifecycle-and-deduplication/improvement.md).
Its recommendations 3 (one isolated operation for every improvement write) and
4 (delete after merge) were delivered by item 1. This change delivers 1 and 2,
so the packet is fully used. Its "open intake PR" comparison source no longer
exists, because item 1 removed pull-request intake.

Active-packet scan at `ad73c748`: none of the other ten active packets
(`harden-release-command`, `preserve-working-state-after-refused-confirmation`,
`resume-completion-after-unrehearsed-archive`,
`untrusted-worktree-correlation-diagnostics`, `add-bounded-cheap-classifier`,
`configurable-agent-model-profiles`, `cross-platform-line-endings`,
`documentation-family-authoring-in-planning`,
`optimize-harness-context-compaction`,
`windows-paseo-workspaces-and-session-handoffs`) concerns improvement
lifecycle or deduplication, so none was used and none is changed.

Source sessions: owner planning in Pi session
`01a14540-bf42-77c7-9ae4-c80ebc35f9df`; authoring in the Paseo destination
workspace `wks_fff034fe359bea82`. The owner said "yes" to starting this
change, then gave this direction:

> Change initiate and roadmap develop as part of their discovery and planning
> process, they should look at all the existing improvement packets for
> anything relevant, and then if they incorporate Anything from those. If they
> fully incorporate it, then it should be, those should be archived. And if
> they incorporate part of it, then they should ensure that the improvement
> packet is updated to. Indicate what is left over versus what was implemented
> as part of the roadmap or the change as well. And then, part of when you're
> making an improvement packet that overlaps or enhances an existing one, the
> existing one should be updated so that it's kept up to date. […] I don't
> want to just add on to the existing packet, it should be fully updated and
> reconciled and integrated.

The revised plan presented for confirmation stated the outcome under **What
Changes** above, kept the classifier/checker, unused-packet cleanup and the
existing backlog out of scope, archived this packet as a full use, and listed
the five-case acceptance walkthrough below. The owner answered "yes. and route
to opus 5.5 planner", then "low reasoning".

- **Scope:** First complete plan for the outcome above, plus the intact
  archive of this change's source packet.
- **Authority:** The owner's confirmation of the revised plan.
- **Intended mutation surfaces:** this change's `proposal.md`, `design.md`,
  `tasks.md` and `specs/**/spec.md`; the packet move to
  `improvements/archive/2026-10-16-govern-improvement-lifecycle-and-deduplication/`
  with `disposition.md`.
- **Excluded authority:** execution, acceptance, completion, publication,
  roadmap mutation, other packets, existing-backlog cleanup, Windows actions.
- **Authorized sequence:** first-plan authoring → validation → `initiate:`
  checkpoint → automatic Plan Review Preflight.
- **Publication policy:** `balanced`, already recorded in root `AGENTS.md`.

## Smallest complete outcome

- **Outcome baseline:** the owner's two rules (overlap integrates rather than
  competes; use dispositions the packet) in the shared standard, the three
  consuming skills, the owner guide and the three specs.
- **Removed:** packet recommendations 3 and 4 (delivered by item 1); the
  "open intake PR" comparison (route removed); a read-only portfolio checker
  (rejected by the owner in the packet); any similarity classifier.
- **Retained complexity:** the partial-use rewrite and the full-reconciliation
  rewrite are retained because the owner directed them; without them packets
  drift out of date, which is the reported problem.
- **Routed out:** cleanup of the existing backlog and of packets used before
  this change needs its own approval.

## Evidence and Acceptance Plan

### Automated Evidence 1: Plan and repository structure stay valid

Run `openspec validate govern-improvement-lifecycle-and-deduplication
--strict`, the existing `tests/improvement-organization.test.mjs` (active
packet classes and metadata, shared-owner links, disposition archives intact
and linked) and `git diff --check`. These confirm structure and links only;
they do not prove agent behavior.

### Manual Check 1: Instruction walkthrough covers the six cases

Record in `evidence.md` a walkthrough that follows the delivered standard and
skills, starting at each workflow's entry, for:

1. a plan fully uses a packet → archived intact with `disposition.md` and
   linked from the plan, in the plan's own checkpoint;
2. a plan partly uses a packet → the packet stays active and is rewritten
   to show what was taken on (with link) and what remains, with remaining
   claims revalidated;
3. an unrelated or merely related packet → unchanged, and recorded as
   judged unrelated;
4. a capture overlaps an existing packet → no new packet; the existing
   packet is fully rewritten and reconciled, not appended to;
5. a capture's overlap is unclear → stop for owner decision with the
   comparison recorded;
6. a capture clearly overlaps more than one owner with conflicting routes →
   each part and owner named, one recommended route (split, consolidate or
   one owner) with reasons, and a stop for the owner or Roadmap Develop with
   no write.

Each case cites the exact instruction lines that produce the result, and
confirms that no consumer duplicates the shared procedure.

### Human Acceptance 1: Owner accepts the walkthrough

Before completion, the owner reviews Manual Check 1 and decides whether the
delivered instructions produce the six results. Observing the next real
capture and planning run is a workflow follow-up after completion, not this
acceptance.

### Proof Method Gate

Not triggered. The change is instruction-only; the walkthrough and existing
structural checks are the least elaborate faithful method. No controlled
experiment or new automated test is planned: ordinary prose-presence tests
would not prove agent behavior.

## Approved review corrections

Plan Review round 1 (`plan-review.md`) found six defects. The owner answered
"approve" to all six: added deltas for the conflicting roadmap-development and
governed-work requirements; a preview of what a partly used rewrite takes on,
removes and corrects, with the existing packet-write checks; a stop when a
used packet changed on the default branch after planning began; change
identity rather than a moving path in `Taken on elsewhere`; Human Acceptance 1
as the owner's decision on the walkthrough before completion, with the
walkthrough relabeled Manual Check 1; and the change-initiation scenario
limited to full use.

## Approved delivery-review correction

Change Review Findings 1–5 at `18c6afcf` showed that the six-file delivery
missed placement/publication consumers and an explicit completion-time drift
check. The owner approved the explained correction (“approve.”): expand the
plan, review it, execute the correction and return to Change Review. The
full/partial-use and overlap outcomes remain unchanged. No new mechanism,
external effect, Windows action or backlog cleanup is included.

Manual Check 1 now follows all five cases through applicable placement and
publication gates, not just the canonical rule. For change plans, Change
Complete compares used packets on the qualified default target against the
planning base before integration. Existing integration guards must admit only
the confirmed, enumerated packet effects; inspection, rather than a new code
mechanism, verifies that boundary. Automated Evidence 1 is repeated after
correction; Human Acceptance 1 stays pending until stable Change Review.

## Approved split-ownership correction

The owner-approved live Capture test case 5 (rerun at `ad0beb54`) showed
that an observation clearly overlapping both an active packet and a roadmap
item stopped only through a broad reading of "relationship uncertain", with
no recommended route. The owner approved the correction ("Approve that.
Please make that change and then rerun the test."): Capture recommends the
routing and stops for the strategic decision (case 6 above). After delivery
and Change Review, live case 5 is rerun against the same observation; it
passes when Capture names both parts and owners, recommends one route with
reasons and stops without writing. Human Acceptance 1 stays pending. No
roadmap, packet or publication effect is included.
