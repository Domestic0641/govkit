## Why

The source repository can create and correct owner-approved OpenSpec plans, but
it still lacks the governed delivery actions needed to carry one approved
change through implementation, independent review, human acceptance,
specification synchronization, archive, and roadmap completion.

The archived planning-actions change also synchronized `change-initiate` and
`change-update` into one broad `change-planning-actions` capability. Delivery
now depends on those actions as separately qualified workflows. This change
therefore closes that dependency by migrating the accepted planning
requirements into focused `change-initiation` and `change-update`
specifications while adding equally focused execution, review, and completion
specifications. One change remains appropriate because the migration changes
no planning behavior and is required for a coherent, consistently owned
delivery lifecycle.

## Roadmap Trace

- **Objective:** Deliver a complete, lightweight governance kit for project
  owners and coding agents maintaining AI-assisted software projects.
- **Canonical roadmap:** [OpenSpec Governance Kit v1 roadmap](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md).
- **Supporting context:** [OpenSpec Governance Kit v1 brief](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md).
- **Planning research:** [Delivery-actions planning research](research.md).
- **Owner feedback:** [Delivery-plan findings](findings.md).
- **Roadmap item:** Add change delivery actions.
- **Intended outcome:** `change-execute`, `change-review`, and
  `change-complete` can carry one approved change through resumable execution,
  standards-aligned independent review, proportionate human acceptance,
  specification synchronization, change archive, and the applicable roadmap
  transition or archive.
- **Primary real-use scenario:** Implement this actual
  `add-change-delivery-actions` change, use execution from both its initial and
  partially completed states, independently review the result, exercise any
  genuine correction through one low-ceremony approval sequence, obtain human
  acceptance after review, and complete the change without starting the next
  roadmap item.
- **Human acceptance:** Planning proposes the minimum risk-justified real-world
  acceptance tasks. After review and any remediation, review guides the owner
  through each remaining observation with exact actions, expected results,
  evidence to return, and a safe alternative where needed. The owner confirms
  only the observations needed to judge delivery usability, authority clarity,
  stop behavior, and successful completion. Earlier unaffected observations
  remain valid after a revision.
- **Dependencies and past context:** `add-change-planning-actions` is accepted,
  synchronized, and archived. It supplies governed-state qualification,
  owner-approved initiation, bounded correction, shared documentation routing,
  support-record, checkpoint, and handoff contracts. Its accepted umbrella
  planning specification is migrated here without changing behavior.
- **Future integration:** The result must provide execution, review,
  correction, acceptance, completion, and archive boundaries later inherited
  by `manage-documentation`. That future change must update
  `roadmap-develop`, `change-initiate`, `change-update`, `change-execute`,
  `change-review`, and `change-complete`; this change records those consumers
  but does not implement the future skill.
- **Non-goals:** Documentation-management automation, toolkit installation or
  upgrade, improvement routing, release automation, lifecycle databases,
  controllers, hidden phase state, default managed worktrees, synthetic
  acceptance repositories, automatic successor planning, or implementation
  of this delivery plan during planning.

## Approval Status

Execution was approved by invoking
`change-execute add-change-delivery-actions` for the complete unchanged
checkpointed plan. During partial execution, the owner approved one exact
plan-and-execute correction to align governed phase names with the wrapper
skills, clarify exceptional execution discoveries and persistence, and add
step-by-step post-review acceptance guidance. Embedded Update remains
subordinate to the governing execution phase.

During post-review acceptance, the owner approved one plan-and-remediate
correction requiring a visible divider before the canonical governance footer.
Embedded Update remains subordinate to review until planning is reconciled;
bounded execution remediation changes only the canonical footer owner and
returns for fresh independent review.

## What Changes

- Split the accepted `change-planning-actions` specification into
  `change-initiation` and `change-update` without changing the delivered
  planning behavior. Completion removes the empty superseded capability only
  after every migrated requirement is verified in its new canonical owner.
- Add `change-execute` as the delivery action that approves a fresh pending
  plan or resumes an already approved partially executed plan. It uses upstream
  Apply for progress, performs only proportionate resume reconciliation, and
  invokes focused Verify analysis when prior work is ambiguous or inconsistent
  rather than duplicating Verify.
- Name the five governed change-lifecycle phases `planning`, `update`,
  `execution`, `review`, and `completion`. When Update is embedded in execution
  or review, the parent phase remains governing; `Apply` names the upstream
  mechanism, not a governed phase.
- Add `change-review` as a fresh, non-mutating, standards-aligned assessment
  built on upstream Verify. It classifies findings, automatically obtains a
  `change-update` correction proposal when planning must change, produces one
  consolidated approval request, and guides the owner through the remaining
  human-acceptance evidence before inviting `change-complete` after passing.
- Add `change-complete` as the guarded completion action. It requires complete
  implementation, passing independent review, resolved findings, and explicit
  post-review human acceptance before synchronizing specifications, archiving
  the OpenSpec change, performing the authorized roadmap item transition, and
  archiving the roadmap with its support records when the final item realizes
  the objective.
- Let `roadmap-develop` own owner-approved abandonment or supersession of an
  objective and the corresponding roadmap archive. Completion owns only the
  mechanical archive caused by successful delivery of the objective's final
  change.
- Clarify that missing owner authority is `Approval required`, while
  `Blocked` means a concrete safety, access, external-state, or inseparable-work
  condition prevents progress and no safe approved workaround remains.
- Visually separate every canonical governance footer from preceding action
  content with one Markdown thematic break while preserving the state fields
  and control-return line.
- Preserve the separation between automatic read-only correction proposal
  generation and owner-approved state-changing reconciliation. One approval
  may cover planning and bounded remediation without an intermediate stop.
- Establish a shared upstream-composition rule for every toolkit wrapper:
  inspect the current upstream OpenSpec workflow, delegate functionality it
  already supplies, and add only the smallest governance-specific behavior.
  Any duplication requires a documented upstream gap, explicit rationale,
  bounded scope, maintenance risk, and reconsideration trigger.
- Replace fixed acceptance counts with the minimum risk-justified set of
  real-world tasks. Collect evidence during execution, confirm acceptance
  after passing review, and repeat only observations invalidated by later
  changes.
- Keep the self-hosted delivery exercise in this change's tasks and evidence,
  not as an enduring capability requirement.
- Apply the prior change's canonical-owner and consumer-sweep lessons: shared
  rules remain in governance or standards, phase procedure remains in skills,
  normative behavior remains in focused specifications, and installed
  orientation links rather than duplicates.

## Capabilities

### New Capabilities

- `change-initiation`: Preserves the accepted initiation, roadmap-trace,
  apply-readiness, and execution-approval requirements under a focused
  canonical capability.
- `change-update`: Preserves accepted outcome-preserving correction behavior
  and adds seamless read-only proposal generation for findings discovered by
  execution or review.
- `change-execution`: Defines fresh and resumed execution composed with
  upstream Apply, proportionate reconciliation of earlier work, evidence, and
  planning-correction routing.
- `change-review`: Defines independent standards-aligned verification,
  findings, correction proposal routing, post-review acceptance readiness, and
  the direct completion invitation.
- `change-completion`: Defines guarded synchronization, change archive,
  roadmap transition or final-objective archive, and recoverable partial
  failure.

### Modified Capabilities

- `change-planning-actions`: Removes the superseded umbrella requirements after
  migrating them to `change-initiation` and `change-update`.
- `governed-work`: Clarifies seamless multi-phase correction proposals, the
  distinction between approval-required and genuinely blocked stops, and the
  shared upstream-composition/non-duplication contract.
- `roadmap-development`: Assigns strategic abandonment or supersession
  archival to `roadmap-develop` and final-item mechanical archival to
  `change-complete`.
- `distribution-boundary`: Expands the delivered repository-scoped skill set
  to the three delivery actions without changing the two-root payload.

## Impact

- Adds canonical skills under `.agents/skills/change-execute/`,
  `.agents/skills/change-review/`, and `.agents/skills/change-complete/`.
- Revises `.agents/skills/change-update/` only as needed to distinguish
  automatic read-only correction proposals from approved reconciliation.
- Migrates `openspec/specs/change-planning-actions/` into focused accepted
  `change-initiation/` and `change-update/` capabilities during completion.
- Updates only the reusable governance, standards, roadmap workflow,
  installed-kit orientation, and discovery consumers required by the focused
  contracts. The managed root `AGENTS.md` block changes only if its
  always-loaded trigger genuinely changes.
- Makes upstream responsibility mapping a required planning, implementation,
  and review check for later wrappers, including documentation management,
  installation, upgrade, and improvement capture.
- Keeps `.openspec-kit/distribution.txt` as the same two-entry include-only
  boundary and introduces no manifest, runtime, external API, product
  dependency, deployment behavior, or release mechanism.
