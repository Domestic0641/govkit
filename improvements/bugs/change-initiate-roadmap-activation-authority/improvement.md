# Include roadmap activation in Change Initiate authority

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Include roadmap activation in Change Initiate authority
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Roadmap-linked Change Initiate can exclude the selected item's mechanical
roadmap transition from its initial planning scope, complete the OpenSpec plan,
and then stop for a second approval before it can mark the item `Active` and
point to Change Execute. This interrupts an already-approved initiation and
can leave an otherwise complete plan in a roadmap state that prevents the
intended next action.

The desired outcome is for ordinary roadmap-linked initiation authority to
include its existing, unambiguous mechanical roadmap effect from the outset.
After a successful initiation checkpoint and Plan Review, the selected item
should already be `Active` with its canonical pointer naming
`osgk-change-execute <change>`. Execution must still require its own owner
direction and full eligibility gate.

## Current understanding and evidence

The accepted contracts already define the intended behavior:

- `.openspec-kit/standards/roadmaps.md` says a completed eligible
  roadmap-linked initiation owns the selected item's `Ready` to `Active`
  transition and Execute pointer in the same planning checkpoint.
- `openspec/specs/change-initiation/spec.md` includes authorized mechanical
  roadmap paths in initiation and requires only the selected item to be
  activated.
- The archived `add-change-planning-actions` change records the same friction:
  a real successor initiation left its roadmap item `Ready`, required extra
  conversational approval, and stranded planning work. Its accepted remedy
  made normal initiation activate the selected item mechanically.

The current `.agents/skills/osgk-change-initiate/SKILL.md` does not carry that
accepted behavior through its operative instructions. Its authority
declaration names only first-plan and support-record paths; its plan procedure
does not require the roadmap transition; and its write boundary does not name
the selected status and pointer fields. An agent can therefore interpret the
common protected-planning confirmation rule narrowly, explicitly exclude all
roadmap mutation, and discover the mandatory transition only at checkpoint
time.

The `make-release-authentication-reliable` initiation reproduced that failure:
the initial approval briefing excluded roadmap changes, the completed plan
then stopped for permission to change only Item 1 from `Ready` to `Active` and
replace its initiation pointer with the Execute pointer. The agent correctly
refused to exceed its disclosed authority, but the workflow had induced the
authority mismatch.

Available session records also show the intended behavior working when the
agent supplies the missing instruction itself:

- On 2026-08-21, initiation of
  `establish-proportional-evidence-driven-exploration` disclosed the mechanical
  Item 1 activation and Execute pointer in its initial mutation surfaces.
- On 2026-08-24, initiation of
  `prevent-cisco-downloader-from-breaking-vps-vpn` likewise included Item 3's
  mechanical status and pointer fields in both the confirmation and the
  pre-mutation approved scope.

These examples show inconsistent agent behavior around a stable intended
contract, rather than evidence that the transition itself needs a new owner
decision. Existing focused tests model the abstract lifecycle transition, but
they do not establish that the Initiate skill's authority gate, procedure,
write boundary, and checkpoint instructions carry it end to end.

Session records are supporting diagnostic evidence only. This packet contains
no session identifiers, user data, credentials, private repository content, or
verbatim transcript excerpts.

## Exploration, ideas, and options

The smallest credible correction is to repair the Initiate skill and its
focused contract tests:

1. Require the initial protected-planning explanation and authorization
   summary for a normally eligible roadmap-linked item to include only the
   selected item's mechanical status and canonical next-action fields.
2. Include those exact fields in the pre-mutation `Approved scope` value.
3. Require the completed-plan procedure to apply the unambiguous transition in
   the same `initiate:` checkpoint before automatic Plan Review Preflight.
4. Name the same permitted effect in the write boundary while continuing to
   prohibit roadmap strategy, sequence, dependencies, scope, other-item state,
   acceptance, or successor selection changes.
5. Add focused tests that inspect the actual skill contract across authority,
   confirmation, procedure, writes, and checkpoint language, in addition to
   the existing abstract transition fixture.

A broader redesign of roadmap lifecycle authority is unnecessary because the
roadmap standard and accepted specification already settle the behavior. A
separate automatic execution handoff would be incorrect: activation should
make Execute eligible for a later explicit invocation, not authorize delivery.
Moving the transition to Plan Review would also blur ownership; Plan Review
assesses the plan and roadmap alignment but does not own initiation's
phase-caused mechanical effect.

## Recommendation and likely value

Correct the current Change Initiate skill and add direct regression coverage
for its authority-to-checkpoint path. Preserve the existing strategic-
ambiguity stop and standalone-change behavior.

This is a narrow reliability correction with high workflow value: one owner
confirmation will again cover the complete initiation it authorizes, complete
plans will not be stranded behind a bookkeeping prompt, and execution can be
invoked immediately after stable Plan Review without weakening its separate
authority gate.

## Related proposals and roadmap fit

No duplicate active improvement packet or matching open draft pull request was
found in the canonical Governance Kit repository. The archived
`add-change-planning-actions` change is prior accepted provenance, not an active
competitor.

No active roadmap currently owns this regression. The minimum likely route is
one standalone Governance Kit change because the intended behavior is already
accepted and the correction is confined to workflow projection and regression
coverage. A future owning workflow must independently qualify that route.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

- Do not change roadmap strategy or grant Initiate authority over ambiguous,
  missing, conflicting, Proposed-without-exception, later-item, acceptance, or
  completion effects.
- Do not make Change Execute automatic or treat `Active` status as execution
  approval.
- Do not infer universal agent behavior from the inspected sessions; they
  demonstrate both the failure and successful contract projection under the
  available conditions.
- Capture grants no skill, standard, specification, test, roadmap, OpenSpec
  change, implementation, branch push, pull request, merge, release, or other
  external authority.
