# Restore composed roadmap transition guards

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Restore composed roadmap transition guards
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Roadmaps currently store a lifecycle command as their canonical next action,
even though Governance requires every lifecycle entry to reconstruct current
state and authority independently. Every workflow transition must therefore
keep the duplicated pointer synchronized despite the pointer granting no
authority.

Two failures expose the cost. Completion and Initiation do not state their
composed status-and-pointer transitions clearly enough, so a successor can
remain ambiguous or an already Active item can retain its Initiate pointer.
After Change Update and stable Plan Review, the change contract permits
Execute to resume, but no workflow owns restoring the roadmap from
`change-update <change>` to `change-execute <change>`. Execute then rejects an
otherwise qualified entry because the pointer is stale. The operator must run
Roadmap Develop or edit the pointer manually even though neither roadmap
strategy nor execution authority changed.

Remove this recurring drift without weakening lifecycle qualification,
roadmap sequencing, or permission checks. Prefer eliminating duplicated
canonical lifecycle state over adding another synchronization obligation.

## Current understanding and evidence

The canonical sources are already exact:

- `openspec/specs/change-completion/spec.md` requires Completion to mark one
  eligible Proposed successor Ready and set its Initiate pointer, or preserve
  an already Ready or Active successor only after verifying a coherent pointer.
- `.openspec-kit/standards/roadmaps.md` requires Initiation to accept an
  eligible Ready or Active item and finish planning with Active plus its
  Execute pointer.
- `.openspec-kit/GOVERNANCE.md` says repository state and checkpoints provide
  frame evidence but never activate a phase, approve an action, or authorize
  mutation by themselves. Entry must still qualify the target, lifecycle
  position, authority, scope, risk, consequences, and checkpoint.
- `openspec/specs/change-update/spec.md` permits execution to resume after
  stable Plan Review and applicable authority, while Change Update is forbidden
  from editing roadmap strategy. The roadmap standard assigns mechanical
  Execute pointers to Initiation and delivery-review pointers to Execute, but
  assigns no Update-to-stable-Plan-Review restoration transition.

The current `osgk-change-complete` skill instead says only to "promote or
preserve" a successor. The current `osgk-change-initiate` skill describes the
ordinary Ready-to-Active transition but not the already-Active case. No current
test covers the composed `Proposed -> Ready/Initiate -> Active/Execute`
sequence or the observed inconsistent `Active`/Initiate pair.

An archived 2026-09-02 repair branch implemented both projections and a
focused test, but its commits are not in current `main`. Later refactoring
removed that test without an equivalent replacement. The active
minimum-sufficiency delivery does not modify Completion, lifecycle transitions,
or this missing regression coverage.

In a project using the installed Kit, a corrected plan reached stable Plan
Review while the roadmap still named Change Update. Change Execute failed
closed solely on that mismatch. Manually changing the pointer to Change
Execute removed the mismatch but supplied no authority and changed no
lifecycle fact.

Source, accepted specifications, the roadmap standard, current tests, Git
ancestry, and the reproduced Update-to-Review failure support this diagnosis.
They do not prove that every future agent will mishandle a transition or that
the pointer has no usability value as a noncanonical hint.

## Exploration, ideas, and options

Three credible corrections exist:

1. Assign every missing pointer transition to a lifecycle workflow and test
   every composition. This preserves the current representation but creates an
   ongoing synchronization obligation. The observed Update-to-Review gap shows
   that repairing only Completion and Initiation is not complete.
2. Derive an advisory next-action hint from qualified lifecycle facts. This can
   preserve operator guidance, but a committed derived value can still become
   stale. A generated or conversational hint should not become an admission
   gate or another state store.
3. Remove the canonical lifecycle-command pointer from roadmaps. Keep roadmap
   objective, sequence, dependencies, item status, and change links canonical;
   reconstruct the lifecycle position from the owning change records and
   require current owner authority at entry. Existing handoffs and governance
   footers can continue to tell the operator the next eligible action.

The third option is the smallest complete behavioral model. Qualification is
already mandatory and the pointer grants no authority, so removing it deletes
duplicated state and the false-blocker class rather than weakening a gate. If
operator testing shows that roadmap-local guidance is essential, retain only a
clearly advisory, derived hint under the second option.

Keeping the current wording is insufficient because it leaves known
status/pointer gaps intact. Reapplying the old repair branch wholesale is also
unsuitable: its surrounding skill layout and test file are stale, and it would
preserve the newly demonstrated synchronization burden. A generalized
lifecycle synchronizer, runtime validator, state store, or new approval route
would exceed the observed need.

## Recommendation and likely value

Develop one bounded correction that removes the canonical next-action pointer
from the roadmap lifecycle contract, accepted specifications, consumer skills,
templates, and focused regression coverage. Preserve roadmap status, sequence,
dependencies, item/change identity, mandatory lifecycle reconstruction,
current owner authority, retained gates, and fail-closed handling of genuine
conflicts. Preserve operator navigation through explicit workflow handoffs and
the governance footer; treat any derived hint as advisory and non-gating.

Tests should prove at least the Completion-to-Initiation-to-Execute route and
the Change-Update-to-stable-Plan-Review-to-Execute route without a roadmap
pointer. They should also prove that missing authority, an unstable plan, an
incompatible lifecycle position, or a real roadmap relationship conflict still
blocks entry.

This removes recurring manual roadmap maintenance while retaining the safety
properties that actually qualify a lifecycle action.

## Related proposals and roadmap fit

This enhancement extends the existing packet rather than creating a competing
bug. No matching open intake exists. The active governed-Git-lineage work is
related only as concurrent work on workflow instructions and does not own
roadmap lifecycle routing. The current Governance Kit roadmap does not contain
a fitting active item, so no roadmap adoption is proposed.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: the retained remote branch
  `improvement/repair-composed-roadmap-transitions`

## Boundaries and limitations

This packet is advisory. It does not authorize a roadmap change, OpenSpec plan,
implementation, acceptance, completion, branch deletion, push, or pull
request. It does not prescribe removal of ordinary owner-facing handoffs or
roadmap fields that carry strategy rather than duplicated lifecycle commands.
A future delivery must inventory pointer consumers, accepted specifications,
templates, tests, and compatibility effects against its own checkpoint before
changing the contract. It must demonstrate that removing the pointer does not
permit entry without a qualified lifecycle position and applicable authority.
