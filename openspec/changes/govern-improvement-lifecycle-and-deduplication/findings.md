# Change Review findings

## Stage 1 source

Isolated `paseo-session: contained (pi-reviewer)` session
`d3899862-0d5d-4e67-82eb-65acebae81f5`, target `18c6afcf`, baseline
`ba687c05`. Owner first selected Astra low, then replaced that selection with
“actually opus 5.5 low.” before dispatch. Requested and observed:
`claude-bridge/claude-opus-5-5`, reasoning `low`, provider `pi-reviewer`.
Helper returned completed, cleanup true, post-check completed and no format
problems. Result admitted as usable. Configured read-only access and repository
post-check are not an OS sandbox and cannot detect pushes or outside writes.
The reviewer did not rerun checks and did not fully inspect completion guards.

## Review Finding 1 — stale roadmap inspection rule

Stage 1 identified `standards/roadmaps.md:96–98` (under `.openspec-kit/`):
“Inspect only linked or clearly relevant” and archive-on-adoption only.
Stage 2 directly verified this contradiction with the approved full scan and
partial-use outcome. **Accept / plan correction, blocking now:** agents loading
both standards receive opposing instructions. The Documentation Plan omitted
this consumer. Proposed correction: replace this rule with the canonical scan
and planning-disposition references, retaining bounded detailed reads.
Authority: review records only; expanded delivery awaits owner approval.

## Review Finding 2 — publication excludes partial-use remainders

Stage 1 identified `standards/operations-and-handoffs.md:432–454` and
`:482–489`. Stage 2 verified the publication gate admits only separately
approved adoption/disposition and enumerates only archive-related paths.
**Accept / plan correction, blocking now:** the published execution path must
admit the approved partial-use remainder and confirmation-based authority.
Reconcile publication and directly affected accompanying-history checks with
the existing delta requirements; preserve exact paths, unrelated-content
protection, non-force integration and all existing safety gates.

## Review Finding 3 — placement authority conflicts

Stage 1 identified `osgk-roadmap-develop/SKILL.md:164–166`; Stage 2 verified
“separately authorized” packet effects remain there, and the linked
`standards/harness-workspaces.md` isolated-roadmap section enumerates only
adoption/archive effects. **Accept / plan correction, blocking now:** reconcile
these exact placement consumers with confirmed-plan packet authority and
explicit remainder enumeration. No new workspace mechanism or effect grant.

## Review Finding 4 — deferred drift check has no completion invocation

Stage 1 raised a medium-confidence gap: Initiate does not integrate a plan
separately, so the default-packet drift check needs an explicit consuming step
at final integration. Stage 2 inspected Change Complete's integration entry
and found no named used-packet comparison. **Accept / plan correction,
blocking now:** define the check at Change Complete before integration and
verify the existing integration scope admits only enumerated packet effects.
Do not presume a code defect: inspect the guards and change them only if the
approved correction establishes that they reject the required effect. Any
new code requirement must be planned explicitly before implementation.

## Review Finding 5 — evidence scope is too strong

Stage 1 challenged the claim that the six surfaces are sufficient. Stage 2
accepts the limitation: the recorded checks passed for the planned write set,
but do not establish the complete workflow through placement/publication.
**Accept / plan correction with evidence correction, blocking now:** extend
Manual Check 1 through those gates after the expanded documentation work.
Preserve the passing structural check results as scoped evidence, not proof
of complete behavioral delivery. No acceptance is inferred.

## Consolidated route and owner decision

Delivery is **not stable**. The defects are omissions in the reviewed plan,
not permission for Review to edit implementation. Proposed route:
owner approves exact expanded correction → Change Update → Plan Review →
Change Execute under qualified authority → originating Change Review.
Expand the Documentation Plan/tasks to the named standards and skill sections,
plus `.openspec-kit/docs/governed-git-lineage.md` if its packet-publication
summary repeats the obsolete restriction. Reconcile relevant spec deltas only
where needed to realize the already confirmed outcome. No new classifier,
command, integration mechanism, backlog cleanup, packet mutation, roadmap
strategy write, Windows action, publication or acceptance is authorized.
Owner approval pending; no correction applied.

## Owner correction approval

After the explanation of conflicting old rules and the proposed expanded
plan/review/execution route, the owner answered “approve.” This approves the
consolidated correction above, preserving the outcome and listed exclusions.
Change Update realizes this packet in proposal/design/tasks; no delivery
mutation occurs before stable Plan Review.

## Bounded correction review — Findings 1–5 resolved

Reviewed correction `cfdeb29257f9155c7e9e348a7c19d1a7b8fe4e73` (tree
`952beebf41969eacbe65e5960ee01dd7eedb71a1`) against stable corrected plan
`6fd27771`, preserving original delivery `18c6afcf` and review `647fd162`.
Automatic bounded context-integrated Stage 1 covers the correction and its
combined effect with the original delivery; no second isolated dispatch.

- Finding 1 resolved: roadmap standard now invokes full scan and canonical
  planning dispositions, with bounded detail and local review record.
- Finding 2 resolved: Operations' publication and inherited-history checks
  explicitly admit confirmed remainders and retain exact-scope/history/tree,
  default-drift, parent-order, policy and separate publication-authority gates.
- Finding 3 resolved: Harness admission and roadmap placement/write scope
  enumerate confirmed full/partial packet effects, not separate adoption grants.
- Finding 4 resolved: Change Complete step 11 and Operations name the used-path
  and planning-base source, qualified T comparison and stop/reconciliation
  before integration. Existing exact-path guards need no code change.
- Finding 5 resolved: evidence withdraws original six-surface sufficiency and
  extends each case through applicable placement/publication/completion gates,
  retaining the instruction-trace and source-inspection limitations.

Stage 2 independently inspected the corrected diff and canonical consumers;
no new blocking defect or unapproved effect found. Cosmetic wrapping is
nonblocking and does not alter instruction meaning. Corrected delivery is
stable and ready for Human Acceptance 1, not accepted or ready to integrate
without that decision and Change Complete admission. All prior commits remain
reachable; no amendment or publication performed.

## Owner feedback — non-change session handoff (dagster-etl)

Human feedback, routed at Human Acceptance 1 from the dagster-etl session
(change `repair-native-test-baseline`, task 5.2), assessed at `c4f29dfe`. An
Execute session needed Improvement Capture on an existing packet; the helper
supports change targets only, raw `paseo agent run --cwd` opened in the
caller's workspace, and `--new-workspace local` then created an unintended
Paseo workspace. Reported gaps: no supported change-to-Capture handoff; no
rule to stop with the manual packet instead of improvising Paseo placement
flags; no statement that Capture's isolated intake worktree makes a separate
Paseo workspace unnecessary.

**Disposition: outside this change; capture separately. Nonblocking.** This
change governs packet content: overlap reconciliation, planning scans and
dispositions of used packets. It does not change session launch, Paseo
placement or Capture's intake placement, and its delivery introduced none of
these gaps. Their owner is `harness-workspaces.md` "Owner-approved session
launch" and the session-handoff helper. That section already says Improvement
Capture "remain[s] manual" and that agents must "never use direct Paseo
commands to get around" the helper. It does not define a fitting non-change
route, the `--cwd` and workspace precedence, or a ban on `--new-workspace` in
offered direct launches. Adding them here would expand protected scope with
no outcome link. The nearest active packet,
`windows-paseo-workspaces-and-session-handoffs`, covers Windows support,
which is different. Roadmap item 2 (`isolate-direct-side-work`) covers DIRECT
side fixes, not Capture handoffs. Recommended route: a separate Improvement
Capture under its own approval. Human Acceptance 1 and the stable review
result are unchanged.

## Owner review comments 1–3: consumers repeat the shared rule

The owner's review comments on the diff against `main` asked why Change
Complete repeats the drift rule and whether the Initiate and Roadmap Develop
consumers repeat the shared rule without need. **Accept as an
implementation-only correction. Approved by the owner ("approve.").**
Meaning, requirements, tasks and evidence strategy are unchanged, so no plan
update is needed.

- **Change Complete (`osgk-change-complete/SKILL.md` step 11, about lines
  311–315).** Keep the step: a change's packet effects reach the default
  branch only at completion, so the drift check must run there (Finding 4).
  Reduce the wording to where the used paths and planning base come from,
  the call to the standard's used-packet drift check, and the stop when
  evidence is missing or ambiguous. Remove the restated consequence ("a
  changed packet stops for reconciliation and affected review, not
  overwrite"). Keep the prospective-tree check that only enumerated packet
  effects are present.
- **Change Initiate (`osgk-change-initiate/SKILL.md` Develop step 1, about
  lines 183–196).** Keep: when the scan runs, the proposal-origin scan record,
  no packet or plan writes before confirmation, routing of strategy-level
  substance to Roadmap Develop, and unrelated or deferred packets left
  unchanged. Replace "packets remain advisory" and the confirmation-preview
  sentence (each used packet named with its disposition, and what a partial
  use takes on, removes and corrects) with the existing link to planning
  dispositions.
- **Roadmap Develop (`osgk-roadmap-develop/SKILL.md` step 4, about lines
  237–255).** Keep: the `review.md` scan record, effects carried in the
  roadmap's own checkpoint, the exact enumeration of packet paths in the
  approved write scope and frozen review packet (Finding 3), and "branch
  identity or publication authority never supplies packet authority; do not
  change unrelated packets to evade roadmap-only scope". Replace with the
  canonical link: the confirmation preview, "confirmation decides adoption /
  unconfirmed uses return", the list of retained archive checks, the drift
  stop and "packets remain advisory".

**Preserve:** the standard `improvement-proposals.md`, Capture, Operations,
Harness, the roadmap standard and the guides are unchanged. **Evidence:**
repeat Automated Evidence 1 and re-check that the Manual Check 1 citations
still resolve after the line moves. **Done when:** each consumer keeps only
its local timing, record location, scope enumeration and stops, and links
the shared rule for everything else. **Route:** Change Execute, then a
bounded Change Review.


## Owner review comments 1–3 — bounded review resolved

Correction `cad84048b5657cb6491fa1a3418cd56448323506` against `7352097d`
implements all three approved trims. Context-integrated Stage 1 compared each
changed passage with the exact owner correction and canonical planning-use
section; Stage 2 accepts the result. Complete retains its invocation and
missing-evidence/tree checks; Initiate retains discovery timing, origin record
and pre-confirmation write stop; Roadmap retains its checkpoint, full/partial
scope enumeration and authority boundary. Removed shared rules remain available
through the existing canonical link. No meaning, plan or proof-strategy change;
no new blocking finding. Comments 1–3 resolved. Human Acceptance 1 remains pending.

## Owner feedback — split-ownership overlap needs a routing recommendation

Source: live Capture test case 5, revised and rerun at `ad0beb54` (GOVERNED
Capture of test target `preserve-context-across-compaction-and-handoffs`,
steps 1–4, no writes). The observation "agents lose working context when a
long session is compacted and when the next lifecycle session starts"
clearly overlapped two owners: the active packet
`optimize-harness-context-compaction` (in-session half) and item 3 of the
`owner-configured-models-toward-automated-lifecycle-handoffs` roadmap
(handoff half). Rule 5 then demands two incompatible routes (enhance the
packet; report to Roadmap Develop). Capture stopped correctly, but only
through a broad reading of "relationship uncertain", and offered a bare menu
with no recommendation.

The owner expects Capture to recommend the best routing: split the
observation between the packet and the roadmap item, consolidate (fold the
packet into the roadmap), or enhance one owner. It must treat the choice as
a strategic decision for the owner or Roadmap Develop.

**Accept / plan correction, blocking now. Approved by the owner ("Approve
that. Please make that change and then rerun the test.").** This adds
protected meaning to requirement "Capture inspects related packets and
recommends enhancement and roadmap fit". Route: Change Update → Plan Review →
Change Execute → this Change Review, then rerun case 5. Consumers keep linking
the standard; no classifier, command or packet mutation.

### Correction packet

- **Changed meaning.** When an observation clearly overlaps more than one
  owner (an active packet, roadmap item or change) and their routes conflict,
  Capture names each part and its owner. It recommends one route with reasons
  and the main alternative:
  - **split:** enhance the packet with its part and report the rest to
    Roadmap Develop or that change;
  - **consolidate:** keep it whole, which may mean Roadmap Develop folding
    the packet into the roadmap;
  - **one owner:** enhance or report to a single owner.

  The routing is a strategic decision. Capture stops for the owner or
  Roadmap Develop and writes nothing. An unclear-overlap stop also
  recommends a route when the evidence supports one.
- **Preserved meaning:**
  - overlap with one packet → full enhancement, never a competing packet;
  - roadmap or change overlap is reported, not captured;
  - agent judgment, not a classifier;
  - nothing is written before approval;
  - Capture makes no roadmap, change or packet effect for the parts it
    routes elsewhere;
  - the portfolio paragraph is unchanged;
  - the roadmap-fit paragraph is unchanged, except that its stop also
    carries a recommendation.
- **Affected paths:**
  - `.openspec-kit/standards/improvement-proposals.md` (inspection steps 5–6
    and the roadmap-fit stop);
  - `.agents/skills/osgk-improvement-capture/SKILL.md` §4;
  - `.openspec-kit/docs/improvement-proposals.md` "What the agent does before
    writing";
  - the change's proposal, design (Decisions 1, 2 and 4), the
    `improvement-reporting` delta, tasks and evidence.
- **Evidence:**
  - add a split-ownership case to Manual Check 1 with exact line citations;
  - repeat Automated Evidence 1;
  - after delivery, rerun live case 5 against the same observation (READ-ONLY
    afterwards, no writes). It passes when Capture names both parts and
    owners, recommends one route with reasons and stops without writing.
- **Route:** Change Update → Plan Review → Change Execute → this Change
  Review, then the case 5 rerun. Human Acceptance 1 stays pending. No
  roadmap, packet or publication effect.

## Split-ownership correction — bounded review resolved

Correction `070d3c50` against stable plan `fc3ff085`. Automatic bounded
context-integrated Stage 1 compared the three changed instruction passages
with the correction packet and design Decision 7:

- the standard's new step 6 realizes the split, consolidate and one-owner
  routes, the strategic stop and no write;
- step 7 and the roadmap-fit stop add conditional recommendations;
- Capture and the guide link the standard without restating it;
- single-owner overlap, the portfolio rules and non-promotion are unchanged.

18/18 tasks are complete, strict validation passes, and the practice archive
reports `passed`. No new blocking finding. Stable; the live case 5 rerun
follows. Human Acceptance 1 is still pending.
