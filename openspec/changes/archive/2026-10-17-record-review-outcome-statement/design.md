# Design

## Context

See `proposal.md` for the revised outcome and owner authority. The current
consumer separately demands a recorded outcome judgment and resolved review
blockers. Review and evidence rules also constrain record locations. Merely
adding the original producer bullet cannot deliver the revised contract.

## Decisions

1. **One authoritative entry, no new format.** Review records that it ran,
   its delivery checkpoint and its finding in an existing change-local
   review/evidence record (`findings.md` or `evidence.md`). Detailed findings
   may remain in their owning record. Other records may link to an entry but
   must not require its duplication. Acceptance labels keep their honest
   results and source attribution; `evidence.md` may point to an authoritative
   acceptance entry. An evidence index need not duplicate that entry. Keep
   the no-empty-`findings.md` rule. No `acceptance.md`, receipt or universal template.
2. **Record qualification is not substantive reassessment.** Completion
   verifies review execution, identity and current delivery coverage. A
   missing or stale record still stops for Review. A successor that changes only records
   does not by itself invalidate the reviewed delivery. Completion neither
   supplies a missing judgment nor demands a separate achieved-outcome sentence.
3. **Ask about recorded blockers.** Completion conveys Review's actual
   finding, unresolved work and recorded risks without rejudging them. It
   recommends the appropriate Execute, Update or Review resolution, then asks
   whether the owner wants completion despite the named blockers. Decline or
   no decision means no completion effects. Explicit informed approval records
   the exact finding/prerequisite as waived with its risk and limitation;
   Review's finding and any unresolved outcome remain unchanged. Reuse an
   already sufficient exact override rather than asking again. The question
   must name this change, the completion result, exact review prerequisite
   and findings to waive, and their known risks, so an explicit yes answers
   that precise override request under `workflow-rules.md`, "Apply exact
   owner overrides". General completion direction is not a waiver.
4. **Keep independent guards.** This decision concerns the review-result
   gate, not permission to skip validation, unfinished tracked tasks, failed
   archive transactions, missing acceptance, Git safety or publication guards.
   If a finding also exposes another independently failing prerequisite,
   name it separately; do not imply the review override clears it. Shared
   Governance override rules and platform safeguards continue to apply.
5. **Reconcile consumers rather than add machinery.** Replace the first
   delivery's separate-success-statement bullet with the single-record rule.
   Update Complete's eligibility, outcome guard, correction and stopping paths
   together. Shared standards keep their general evidence and review duties;
   remove only directly conflicting duplication or automatic-referral rules
   and state the local Completion exception at its point of use.

## Simpler alternatives

Copying HA-1 into another file would unblock the original delivery but retain
its duplicate-record burden and no owner decision on review blockers. Keeping
only the original producer bullet leaves the same consumer defect. Making any
review sufficient for automatic completion would remove the informed owner
decision. The selected producer/consumer correction is the smallest complete
change for the owner-approved revised outcome.

## Documentation Plan

Readers are Review and Completion agents and owners deciding on unresolved
findings. Organize procedures as record qualification, blocker advice and
owner decision, then ordinary completion safeguards.

- Review skill: replace the new outcome-success bullet with Decision 1;
  reconcile no-findings and acceptance recording so links suffice.
- Complete skill: replace the outcome-success admission check; change every
  local blocker-only redirect/stop to Decision 3, retaining Decision 4.
- `.openspec-kit/standards/review-and-response.md`: retain Review's assessment,
  findings and ordinary readiness ownership; reconcile record-location
  duplication only where it conflicts with Decision 1.
- `.openspec-kit/standards/operations-and-handoffs.md`: reconcile review and
  acceptance record descriptions and completion eligibility references; keep
  checkpoint, integration and publication procedures unchanged.
- `.openspec-kit/standards/testing-and-evidence.md`: permit authoritative
  review/acceptance entries to be referenced from evidence, while retaining
  stable labels, attribution, observations and honest results.
- `.openspec-kit/standards/planning-and-exploration.md`: preserve Review's
  outcome mapping and the fact a waiver is not outcome proof; reconcile any
  universal pre-completion wording that forbids the exact informed override.
- `.openspec-kit/standards/documentation.md`: reconcile documentation review
  completion text with this same blocker-decision rule, preserving audit and
  evidence duties. Do not create extra documentation acceptance labels.
- `.openspec-kit/standards/workflow-rules.md`, "Apply exact owner overrides":
  unchanged-compatible; owns target/result/prerequisite exactness and waiver
  honesty. Decision 3 invokes it at the proceed question rather than copying
  or broadening the shared rule. No standards implementation edit is needed.
- Accepted Review and Completion specs: synchronize the planned deltas only
  during eventual archive. Other accepted capabilities remain unchanged:
  outcome preservation and waiver honesty are retained, not bypassed.
- Guides, root entry points, runtime, generated skills and roadmaps: NONE;
  no new entry point, executable behavior or strategic relationship.

## Evidence and Acceptance Plan

- **Automated Evidence AE-1:** strict OpenSpec validation and owned-edit
  `git diff --check` pass for revised delivery and deltas.
- **Automated Evidence AE-2:** reuse the recorded 89/89 default-suite result
  for unchanged executable behavior. No prose-presence test or broad rerun
  absent a named newly affected executable risk. Record that limit explicitly.
- **Automated Evidence AE-3:** independently review the source-level trace
  from single Review record through Completion record qualification and each
  owner-decision branch. Cover successful Review, negative/blocking Review,
  owner proceed, owner decline/no decision, missing/stale review, one acceptance
  entry referenced from another record, an already exact waiver, and a blocker
  with an independently failing safeguard. This is procedural source analysis,
  not a fabricated live review, acceptance or completion event.
- **Human Acceptance HA-1:** after fresh review of revised delivery, the owner
  confirms the single-record boundary and informed proceed/resolve choice.
  Prior HA-1 accepted only the original delivery and is historical, not renewed.
- Future live use remains an observation, not a claim already proved here.

## Risks and limits

An owner may choose to archive unresolved work. Preserve the actual finding,
recommend resolution and record the exact override without success language.
An over-broad prompt could imply it waives unrelated safeguards; Decision 4
and the independent-failure trace guard that boundary. This prose change
cannot prove every future agent follows the procedure.

## Revision and delivery state

Historical delivery `a472c432`, accepted records through `0a9ea291`, and the
original AE results remain preserved. Revised behavior is not implemented,
reviewed or accepted yet. `tasks.md` keeps completed original work as history
and adds unchecked revision work. No remote or Windows actions are planned.
