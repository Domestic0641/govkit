## Why

The current lifecycle can turn a small correction into several approval stops
and can make finished delivery work look unfinished because review or archive
has not happened yet. It also lacks a clear, honest way for the repository
owner to waive a governance check for one named result.

## Roadmap Trace

- **Roadmap:** [`OpenSpec Governance Kit v1 roadmap`](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md),
  item 4, **Simplify governance controls**.
- **Outcome:** Make governance match the work and risk and let the owner
  control it directly, while keeping the approved limits clear, evidence
  honest, and independent review as the default.
- **Primary real-use scenario:** Re-run the decision path exposed by
  `repair-roadmap-transition-recovery`: one exact owner instruction can
  cover all corrections needed to produce the already approved result.
  Delivery work should not remain open only because review or archive is still
  pending. Concurrent work that could make existing evidence unreliable
  should trigger the smallest necessary recheck. An explicit waiver should be
  recorded as a waiver, never as a pass.
- **Human acceptance:** The owner can tell which checks still apply, waive a
  named check when desired, and see one honest result for each review or
  acceptance obligation: `passed`, `delegated`, `not applicable`, or `waived`.
- **Dependencies:** The accepted and archived governance-core, planning,
  delivery, and transition-recovery changes.
- **Sequence:** This change must be accepted before
  `add-documentation-management`, which must be accepted before
  `add-change-fast-workflow`.
- **Non-goals:** Bypassing platform or system safety, fabricating evidence,
  granting authority over external systems or third parties, eliminating
  independent review as the default, allowing work outside the approved result
  and files, or implementing a new fast-delivery workflow.

## What Changes

- Let an exact owner instruction override a repository-required prerequisite
  when it names the target, requested result, and prerequisite being waived.
  Before acting, state what will be skipped and any known risk. Record the
  result as `waived`, never falsely as `passed`, and do not ask for a second
  confirmation after an exact instruction.
- Let one approval cover corrections needed to produce the same approved
  result within the listed files and directly related rules. Stop when a
  correction would create a new result or an important new effect or risk.
- Keep `tasks.md` limited to implementation, required documentation, cleanup,
  validation, and evidence work. Review, acceptance, completion, archive, and
  successor transitions remain with the workflows that perform them or in a
  short linked record.
- Require one change-local `evidence.md` once execution begins. It records
  automated checks, independent review, human acceptance, completion, archive,
  and roadmap-transition results. Do not create a separate `acceptance.md`;
  planning artifacts state what must be proved, while `evidence.md` records
  what actually happened.
- Check for overlap in both the files an action changes and the files or state
  its evidence relies on. Re-run affected checks when concurrent work makes
  that evidence unreliable.
- Match human acceptance to visible risk and record each obligation as
  `passed`, `delegated`, `not applicable`, or `waived` instead of requiring a
  fixed series of confirmations. After review, start with a concise combined
  overview of every outstanding acceptance check and enough evidence to
  understand each one. Let the owner answer them together or request a guided
  one-requirement-at-a-time walkthrough. In the guided route, bring the
  relevant artifact evidence into each step so the owner does not have to open
  and reconstruct the planning records.
- Define each shared rule once in governance or a shared standard. Keep the
  lifecycle skills short and consistent by linking to those rules.
- Keep the accepted transition-recovery behavior while moving shared roadmap
  readiness and successor rules to one standard. `change-initiate` and
  `change-complete` should state only their short, workflow-specific actions.
- Require every proposal to contain an **Evidence and Acceptance Plan** before
  execution. Give each required automated check and human acceptance claim a
  stable ID so later workflows can show that none was silently omitted.
  Present each ID as a short heading with labeled details rather than a
  Markdown table. Supply the section as a kit-owned proposal template
  fragment; do not fork the upstream OpenSpec `spec-driven` schema.
- Put detailed plain-language rules in the documentation standard and a short
  always-loaded reminder in the managed agents block. Rewrite the human README
  around prerequisites, owner judgment, overrides, and the guided acceptance
  walkthrough.

## Evidence and Acceptance Plan

### Automated Evidence

#### AE-1 — The revised change is a valid OpenSpec plan

- **Check:** Run strict OpenSpec validation for
  `simplify-governance-controls`.
- **Expected result:** Validation passes with no errors.

#### AE-2 — Shared rules have one clear owner

- **Check:** Inspect the changed governance, standards, skills,
  specifications, and guidance; search for repeated override, evidence, and
  roadmap rules.
- **Expected result:** Each shared rule has one operational owner and
  consumers use short references.

#### AE-3 — Delivery tasks and later lifecycle results remain separate

- **Check:** Exercise execution, review, acceptance, completion, archive, and
  roadmap examples and inspect their records.
- **Expected result:** Delivery work stays in `tasks.md`; every later result is
  recorded in `evidence.md` against the planned obligation.

#### AE-4 — Existing roadmap-transition behavior still works

- **Check:** Exercise starting a Ready item, repairing an obviously missed
  Ready status, approved early planning, making the declared next item Ready,
  and preserving a next item that is already Ready or Active.
- **Expected result:** Every accepted case reaches the same result through
  plain, direct instructions.

#### AE-5 — The distributable kit remains complete and consistent

- **Check:** Run repository link, distribution-boundary, skill-discovery,
  focused workflow, and Git checks.
- **Expected result:** Required files are distributed, links and discovery
  work, focused checks pass, and the diff is clean.

### Human Acceptance

#### HA-1 — An exact owner override is easy to give and reported honestly

- **Observation or decision:** Inspect examples for one named override, all
  remaining prerequisites, a vague finish request, risk disclosure, and a
  failed operation.
- **Expected result:** Exact overrides proceed without repeated confirmation;
  known risks are stated first; vague requests do not waive prerequisites; and
  waived or failed results are not called passes.
- **Timing:** After independent review.

#### HA-2 — Required evidence cannot disappear silently

- **Observation or decision:** Inspect this section and the matching
  `evidence.md` entries by ID.
- **Expected result:** Every planned ID has an actual result or an explicit,
  reasoned terminal disposition.
- **Timing:** After independent review.

#### HA-3 — The governance instructions are clear and proportionate

- **Observation or decision:** Read the initiation, review, completion,
  roadmap, agents-block, and README guidance and decide whether it is plain,
  useful, and avoids repeated ceremony.
- **Expected result:** The owner is satisfied that the workflows are
  understandable and preserve the required safeguards.
- **Timing:** After independent review.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Adds exact owner waivers, approval that covers corrections
  needed for the same result, delivery-only task lists, one durable
  `evidence.md`, evidence-aware overlap checks, and honest final results for
  review and acceptance obligations. It also requires owner-facing governance
  to use plain language and puts a short reminder in the managed agents block.
- `change-initiation`: Plans delivery work only and identifies the files and
  state that its evidence depends on before the plan is ready to execute. It
  uses a short reference to shared roadmap transition rules.
- `change-execution`: Uses the existing approval for corrections needed to
  deliver the same result, records automated and real-use results in
  `evidence.md`, and keeps tasks separate from later workflow work.
- `change-update`: Separates plan wording fixes required by an authorized
  correction from changes that introduce a new result or important effect.
- `change-review`: Matches acceptance to visible risk, routes in-scope
  corrections directly, records review and acceptance in `evidence.md`, and
  uses `findings.md` only when findings need a separate record.
- `change-completion`: Honors an exact owner override of repository-required
  prerequisites, uses the recorded acceptance results, appends the actual
  completion, archive, and roadmap results to `evidence.md`, uses concise
  shared roadmap rules, and never treats a waiver as a passing review.

## Impact

- Revises `.openspec-kit/GOVERNANCE.md`, the operations, change-boundary,
  testing/evidence, documentation, and roadmap standards; adds the proposal
  template fragment; and revises only the lifecycle skills that use the
  changed shared rules.
- Revises six accepted capabilities through delta specifications and updates
  concise human guidance only where people need it to find the changed rules.
- Must preserve the accepted transition-recovery behavior.
- Must execute before `add-documentation-management`; that later change will
  build its documentation duties on these accepted rules.
- Must be accepted before `add-change-fast-workflow`, which will use these
  rules rather than redefine them.
- Introduces no controller, policy engine, hidden state, application runtime,
  external dependency, destructive authority, or automatic lifecycle
  execution.

## Plan Update

- **Reason:** The owner requested a full plain-language review after finding
  terms such as “shared control contract,” “proof dependencies,” and
  “synchronized guidance” difficult to understand.
- **Approved revision:** Rewrite the proposal, design, tasks, and six delta
  specifications in direct language without changing their intended behavior.
  Replace the stale standalone trace with roadmap item 4 and record the
  accepted transition-recovery dependency and the documentation/fast-workflow
  sequence.
- **Additional correction:** Use `evidence.md` as the one durable record for
  automated evidence, review, human acceptance, completion, archive, and
  roadmap-transition results. Keep `findings.md` optional, do not add
  `acceptance.md`, define owner-waiver policy once, and shorten the
  transition-recovery additions by linking lifecycle skills to one shared
  roadmap rule.
- **Evidence-plan correction:** Make **Evidence and Acceptance Plan** a
  required proposal section with stable IDs for automated evidence and human
  acceptance. Require `evidence.md` to reconcile every ID to an actual result
  or an explicit reasoned disposition before completion.
- **Permission:** Plan only. This update does not authorize implementation.

## Approval Status

Pending. Invoking `change-execute simplify-governance-controls` for this
complete unchanged checkpointed plan constitutes plan-and-execute approval.

## Review Correction

- **Owner feedback:** After the initial passing review, the owner requested
  that review offer a one-at-a-time acceptance walkthrough and explain each
  requirement from the artifacts instead of requiring the owner to open them.
- **Approved result:** Preserve the same HA-1 through HA-3 claims and terminal
  result choices. Add a guided route that supplies each claim, relevant
  evidence, requested observation or decision, expected result, and safe
  alternative before asking for that requirement's result. Retain a combined
  response for owners who prefer it, and ask for overall satisfaction and
  completion direction after the requirements are resolved.
- **Boundary:** This changes only post-review acceptance guidance. It does not
  change waiver semantics, acceptance claims or IDs, review independence,
  completion authority, roadmap strategy, or another lifecycle workflow.
- **Permission:** The owner's feedback authorizes this bounded
  plan-and-remediation correction and the required fresh independent review.

## Plain-Language Correction

- **Owner feedback:** The owner found core completion, governance,
  correction-boundary, roadmap, template, and README wording difficult to
  understand and preferred readable per-ID evidence sections over Markdown
  tables.
- **Approved result:** Preserve the same controls and stable AE-1 through AE-5
  and HA-1 through HA-3 claims. Rewrite the affected instructions in plain
  language; state the skipped prerequisite and known risk before honoring an
  exact override; do not add a second confirmation; simplify roadmap cases;
  remove the operations reference to `acceptance.md`; use per-ID evidence-plan
  sections; and make the README explain prerequisites, owner judgment,
  overrides, and guided acceptance.
- **Writing owner:** Put detailed style rules in the documentation standard.
  Put one short reminder in the distributed agents block and this repository's
  synchronized managed block so the rule is always loaded.
- **Boundary:** This correction changes presentation and risk disclosure, not
  the outcome, stable evidence claims, non-waivable safety limits, roadmap
  strategy, or completion authority.
- **Permission:** The owner explicitly approved this plan-and-remediate
  correction and the required fresh independent review.

## Combined-First Acceptance Correction

- **Owner feedback:** After selecting guided acceptance, the owner asked that
  future reviews first list every outstanding acceptance check with concise
  high-level details, then let the owner continue with a combined answer or
  request guided help.
- **Approved result:** Preserve HA-1 through HA-3 and their four honest result
  choices. After review passes, present one concise combined overview with
  each outstanding ID's claim, relevant evidence, expected result, and safe
  alternatives. Accept a combined response immediately or, when requested,
  continue one ID at a time with the fuller guided evidence.
- **Boundary:** This changes only the default presentation order after review.
  It does not change any acceptance claim, evidence requirement, terminal
  result, satisfaction or completion decision, review independence, roadmap
  strategy, permission, or other lifecycle workflow.
- **Permission:** The owner's exact request authorizes this bounded
  plan-and-remediate correction and the required fresh independent review.
