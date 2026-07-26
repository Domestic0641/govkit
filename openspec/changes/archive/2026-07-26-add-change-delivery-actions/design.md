## Context

The archived planning-actions change delivered working `change-initiate` and
`change-update` skills plus shared governance, documentation, evidence,
checkpoint, and handoff contracts. It synchronized both actions into one
`change-planning-actions` capability. Delivery now adds three more independently
invoked actions and exposes why capability boundaries should follow durable
authority rather than implementation timing.

The installed upstream Apply workflow resumes from task status but does not
audit checked work. Verify separately assesses completeness, correctness, and
coherence and produces actionable findings without changing artifacts or code.
The delivery wrappers must compose those workflows, not reproduce them.

This change must therefore:

- migrate accepted planning behavior into focused initiation and Update
  capabilities;
- add focused execution, review, and completion capabilities and skills;
- preserve shared contracts at their existing canonical owners;
- support one seamless owner-approved correction sequence; and
- prove the delivered lifecycle on this repository without adding a
  controller, hidden phase state, or automatic successor action.

The owner-approved findings and upstream observations are preserved in
[findings.md](findings.md) and [research.md](research.md).

## Goals / Non-Goals

**Goals:**

- Give initiation, Update, execution, review, and completion one focused
  capability specification each.
- Let `change-execute` start a fresh plan or resume an already approved partial
  Apply from durable evidence.
- Reuse upstream Apply for task execution and upstream Verify for
  implementation assessment.
- Keep review independent, non-mutating, standards-aligned, and capable of
  producing one low-ceremony correction proposal.
- Confirm human acceptance after review against the minimum risk-justified
  real-world tasks.
- Synchronize accepted specs, archive a change, transition its roadmap item,
  and archive an objective's roadmap only under the correct authority.
- Preserve recoverable local checkpoints and plain stop semantics.
- Record every future `manage-documentation` wrapper consumer without
  implementing that later capability.

**Non-Goals:**

- Change the delivered behavior of `change-initiate` or the approved
  outcome-preserving boundary of `change-update`.
- Make Verify edit code or planning, make review remediate, or let completion
  fix defects.
- Run full Verify on every execution continuation when progress evidence is
  already coherent.
- Require new acceptance observations after every revision regardless of
  impact.
- Prove final-objective roadmap archival using a manufactured objective.
- Implement documentation management, installation, upgrade, improvement
  capture, publication, deployment, or release automation.
- Add a lifecycle controller, database, lock, session file, generated
  inventory, managed worktree, or synthetic acceptance repository.

## Decisions

### 1. Capability ownership follows independently invoked authority

One OpenSpec change still delivers the coherent lifecycle outcome, but the
accepted specifications are separated into:

| Capability | Enduring responsibility |
| --- | --- |
| `change-initiation` | New or unfinished planning, roadmap trace, quality gate, and execution-approval boundary |
| `change-update` | Material outcome-preserving planning correction and its approval record |
| `change-execution` | Fresh or resumed execution composed with upstream Apply and execution evidence |
| `change-review` | Independent standards-aligned verification, findings, and acceptance readiness |
| `change-completion` | Completion guards, spec sync, archive, roadmap effects, and partial-failure recovery |

`governed-work` retains only shared authority composition and stop semantics.
`roadmap-development` owns strategy and objective-lifecycle decisions.

The accepted `change-planning-actions` requirements are explicitly removed and
migrated. Synchronization creates the two focused planning specs, verifies
every requirement is preserved, and deletes the empty superseded capability.
This is a canonical-spec migration, not a planning behavior change.

Alternatives rejected:

- retaining umbrella planning and delivery specs would repeat the ambiguity
  identified by owner review;
- one spec per OpenSpec change would confuse delivery packaging with enduring
  capability ownership; and
- silently editing accepted specs before completion would bypass the delta and
  archive evidence.

### 2. Qualification has one shared rule and phase-specific procedure

Governance owns the universal rule: an invoked skill may perform read-only
target qualification, repository files are evidence rather than authority,
and formal entry follows eligibility. Each capability specification defines
what its phase must establish. Each skill owns the exact checks, commands,
ordering, redirects, and allowed paths.

Execution qualification distinguishes:

- a complete unchanged pending plan whose invocation supplies
  plan-and-execute approval;
- an already approved partial execution that may resume without reapproving
  the unchanged plan;
- completed execution that belongs in review; and
- changed, ambiguous, unsafe, or ineligible state requiring correction or an
  owner decision.

Review and completion have their own eligibility and mutation boundaries.
Shared qualification prose is linked, not copied into every skill.

### 3. Wrappers compose upstream workflows instead of reproducing them

Every kit workflow that wraps or extends OpenSpec first inspects the installed
upstream skills, CLI instructions, artifacts, and current primary
documentation relevant to its outcome. Planning records an explicit
responsibility map:

- behavior already supplied upstream and delegated unchanged;
- the governance-specific delta the kit adds;
- an upstream gap that genuinely requires custom behavior; and
- validation proving the wrapper did not create a competing implementation.

Wrappers reference or invoke upstream behavior for artifact discovery,
generation, task progress, Apply loops, completeness/correctness/coherence
verification, delta synchronization, archive mechanics, and any later upstream
function that already satisfies the requirement. They may add target
qualification, owner authority, roadmap integration, applicable standards,
evidence, acceptance, documentation routing, checkpoints, recovery, and
handoffs where those are not supplied upstream.

Duplicating upstream functionality is permitted only when an evidenced gap
prevents the approved outcome and composition cannot close it. The plan must
name the gap, rejected composition path, smallest duplicated surface,
maintenance and divergence risk, validation, and reconsideration trigger. The
owner approves that exception as part of the plan. Upstream version changes
trigger reassessment rather than permanent ownership by the kit.

This rule complements the documentation standard's canonical-instruction
ownership: one prevents duplicate behavior, while the other prevents duplicate
policy prose.

### 4. Execution composes Apply and uses proportionate resume evidence

`change-execute` follows installed OpenSpec Apply instructions and context
files. For a fresh plan it records invocation-based approval before
implementation. For a fresh session over partial execution it reconstructs:

- the exact approved plan and approval checkpoint;
- upstream Apply progress and remaining tasks;
- relevant implementation, documentation, evidence, and findings;
- action-owned Git diffs and commits; and
- any recorded limitations or incomplete validation.

When these sources agree, execution resumes remaining approved work without a
full re-review. When checkboxes conflict with implementation or evidence,
earlier ownership is unclear, or material risk warrants it, execution uses
focused Verify analysis or direct inspection to establish what is actually
complete. It corrects task status only when evidence supports the correction.

Execution continues through all approved implementation, documentation,
cleanup, validation, evidence, and task work as far as safely possible. A task
group, routine checkpoint, or uncertainty resolvable by inspection is not a
stop. Execution stops only when its scope is complete, a named owner decision
is required, or a genuine safety, access, external-state, or inseparable-work
blocker prevents further safe in-scope progress. It stops before independent
review and creates only the shared explicit-path checkpoint. It does not
duplicate Verify's full completeness/correctness/coherence report.

### 5. Exceptional execution discoveries and review findings use bounded routing

Upstream Apply does not produce a governed finding set. Ordinary execution
observations, progress, and proof belong in evidence. Only an exceptional
execution discovery—a defect, false plan assumption, unforeseen barrier, new
consequence, or genuine blocker—enters correction routing. Review separately
produces findings as part of its independent assessment.

Execution discoveries and review findings use the same bounded routes:

- an implementation defect against an adequate approved plan receives a
  bounded implementation-remediation proposal;
- a false assumption, missing or changed requirement, unintended consequence,
  material risk or complexity increase, inadequate proof, or other plan defect
  is passed through read-only `change-update` qualification to produce an exact
  recommended planning revision;
- a combined defect receives one plan-and-remediate proposal;
- a roadmap objective, item, sequence, boundary, or proof change routes to
  `roadmap-develop`; and
- optional out-of-outcome work remains outside remediation.

This proposal generation is automatic and read-only. It does not enter a
state-changing subordinate Update workflow or require the owner to invoke
Update manually. One owner approval then authorizes only the declared plan-only,
implementation-only, or plan-and-remediate sequence. Approved planning changes
are reconciled by `change-update`; approved implementation changes are
performed by execution/Apply; and a fresh review independently checks the
result. Newly material consequences require another decision.

### 6. Review builds on Verify and applies all relevant standards

`change-review` runs in a fresh independently qualified context after execution
stops. It uses upstream Verify for completeness, correctness, and coherence,
then assesses the broader governed delivery contract:

- roadmap and proposal outcome fidelity;
- every requirement and scenario;
- architecture and unnecessary complexity;
- coding and project conventions;
- failure, safety, and operational behavior;
- documentation accuracy, ownership, and writing quality;
- validation strength, real-use evidence, and limitations;
- findings, acceptance readiness, and Git scope; and
- every other applicable shared or project-owned standard.

Findings include severity, affected requirement or path, evidence,
consequence, classification, and exact disposition. Review does not edit
implementation or approved planning. Optional stylistic preference alone is
not blocking.

After a passing review, the skill guides the owner through each remaining
acceptance task one at a time. For each task it states the claim being tested,
exact real-world actions, expected result, evidence or answer to return, what
the agent can verify, and a safe alternative when the preferred action is
unavailable. It then asks directly whether the owner wants to record acceptance
when satisfied and run `change-complete`. Guidance and asking do not infer
acceptance or activate completion.

### 7. Human acceptance confirms the reviewed result

Planning selects the minimum risk-justified set of real-world acceptance tasks
needed to cover distinct user-visible claims, roles, environments, important
failure behavior, and governance interaction. It identifies a primary scenario
as an anchor, not a maximum or universal count.

Execution may collect supporting observations. Review checks that the result
is stable and the acceptance tasks are observable and sufficient. The owner
makes the formal decision only after review and any remediation pass.

When a later revision leaves an earlier acceptance claim and its evidence
unchanged, that observation remains valid. Only tasks whose behavior, evidence,
risk, or owner-visible consequence changed must be repeated. Completion checks
this continuing validity rather than assuming every revision invalidates all
acceptance.

The actual self-hosted exercise for this change remains in `tasks.md` and
`evidence.md`; it is not an enduring capability requirement.

### 8. Completion and roadmap development divide archive authority

`change-complete` requires completed tasks, strict validation, passing fresh
review, resolved blocking findings, valid explicit post-review acceptance,
closed dependencies, safe Git scope, and exact synchronization/archive/roadmap
authority.

It then:

1. synchronizes delta specs through the installed OpenSpec workflow;
2. verifies migrated, modified, added, and removed requirements;
3. deletes an empty superseded capability only when its migration is complete;
4. archives the change and verifies accepted specs and archived artifacts;
5. marks the completed roadmap item Done and only the declared
   dependency-ready successor Ready or Active;
6. if that was the final item and the accepted evidence realizes the objective,
   moves the roadmap and linked support material together to
   `roadmaps/archive/` and updates project-owned inbound links;
7. validates and creates the completion-owned checkpoint; and
8. stops before any successor action.

`roadmap-develop` owns a different path: the owner decides that an objective is
abandoned or superseded, approves the replacement or terminal disposition and
exact archive paths, and the roadmap action preserves the roadmap and support
material under `roadmaps/archive/`. Completion does not make strategic
abandonment decisions.

Because the current delivery item is not the final roadmap item, real
final-objective archive evidence remains a declared future limitation rather
than a manufactured acceptance scenario.

### 9. Shared stops distinguish missing approval from genuine blockage

The shared stop contract is clarified as follows:

- `Complete`: the authorized action has no remaining in-scope work.
- `Approval required`: a named owner permission or material decision is the
  remaining condition for progress.
- `Blocked`: a concrete safety, access, external-state, or inseparable-work
  condition prevents progress and no safe action within current authority can
  resolve it.

A required plan correction is first analyzed into an exact proposal and then
returned as `Approval required`. “Approved blocker” is not a governance term.

The state block and control-return line form one canonical footer. A Markdown
thematic break immediately before the state block gives that metadata a clear
visual boundary from the outcome, action request, or acceptance observation
above it. Governance owns this formatting rule; skills and orientation
continue to reference the canonical footer without copying it.

### 10. Documentation follows canonical owners and records future consumers

The managed `AGENTS.md` block remains a concise always-loaded trigger and is
edited only if its shared routing behavior changes. Governance lists delivered
skill entry points and owns authority/stops. Standards own reusable quality
rules. Skills own procedure. Focused specifications own normative behavior.
Installed README guidance provides human orientation and links.

Implementation enumerates and checks every consumer of changed shared
contracts, removes stale restatements, verifies intentional synchronized
copies, and preserves kit-versus-project ownership.

The future documentation-management change must update all six delivered
roadmap/change wrappers to invoke or integrate `manage-documentation` at their
applicable lifecycle points. No placeholder or premature invocation is added
now.

## Risks / Trade-offs

- **The accepted capability migration could lose a requirement.** Use explicit
  REMOVED-to-ADDED mapping, requirement/scenario comparison, strict validation,
  and completion-time accepted-spec verification before deleting the
  superseded capability.
- **Resume qualification could become a second review.** Keep it focused on
  establishing the remaining execution scope from upstream Apply progress; run Verify only for ambiguity,
  inconsistency, or material risk.
- **A wrapper could drift into a second OpenSpec implementation.** Require the
  upstream responsibility map, reject copied task loops or artifact mechanics,
  and permit a bounded exception only for an evidenced gap with an approved
  reconsideration trigger.
- **Automatic Update routing could imply unapproved mutation.** Separate
  read-only proposal generation from owner-approved reconciliation in both
  specs and skills.
- **Review could duplicate standards prose.** Load and reference applicable
  standards, recording only review-specific application and findings.
- **Acceptance could become ceremonial or endlessly repeated.** Derive the
  minimum set from claims and risks; preserve unaffected observations.
- **Roadmap archive is not transactionally atomic with change archive.** Guard
  first, order mutations, verify every result, preserve partial state, and
  require exact recovery authority.
- **Final-objective archive cannot be honestly self-hosted now.** Prove
  deterministic structure proportionately and record the real-use limitation
  for the first genuine objective completion or supersession.
- **Documentation consumers may drift.** Use the predecessor's canonical-owner
  and consumer-sweep method rather than broad prose updates.
- **Footer metadata could blend into the requested owner action.** Require one
  thematic break before the canonical state block and keep the fields and
  control-return line together after it.

## Migration Plan

1. Confirm the predecessor is accepted and archived, the delivery item is
   Active, and the pending plan is the only planning target.
2. Implement focused `change-execute`, `change-review`, and `change-complete`
   skills plus the narrow `change-update` proposal-mode refinement.
3. Record the upstream responsibility map for every affected wrapper and
   implement only genuinely shared governance, testing/evidence, roadmap,
   documentation, orientation, and discovery changes.
4. Validate the five focused capability specs and the explicit migration from
   `change-planning-actions`.
5. Exercise execution first from the pending plan and later from a partial
   durable state; record the difference between Apply progress and evidence
   reconciliation.
6. Invoke fresh review, classify any findings, exercise one genuine correction
   route if needed, and repeat review without manufactured defects.
7. Present the minimum acceptance tasks after review, record explicit owner
   acceptance, and invoke completion.
8. Synchronize focused specs, verify every migrated requirement, remove the
   empty umbrella capability, archive the change, transition the roadmap item,
   and stop before documentation management.

Before archive, rollback is ordinary scoped Git recovery. After any partial
completion mutation, preserve exact state and use separately approved recovery;
do not use destructive reset or fabricate success.

## Open Questions

No owner or architecture decision blocks Apply. Implementation must inspect the
installed OpenSpec sync/archive behavior before the capability migration and
record whether empty-capability deletion requires an explicit completion step.
