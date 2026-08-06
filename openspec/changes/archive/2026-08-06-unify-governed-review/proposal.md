## Why

The first delivery established one review architecture and showed that
independent challenge finds material defects, but its review-version jargon,
broad packets, repeated proof, duplicated roadmap support ownership, and
cross-owner alignment runs create too much ceremony. Human input entry,
Stage 1 procedure, Stage 2 authority, evidence scope, and same-session
continuation are also harder to predict than they need to be.

Roadmap item 7 keeps the successful invariant—every governed result is
reviewed and every first result is independently challenged—while making later
review target-specific and proportional. The correction keeps decisions and
mutation authority with the presiding owner, bounds repeated work to actual
impact, and makes the roadmap/change boundary executable.

## What Changes

- Require every completed Roadmap Develop, Change Initiate, Change Update, and
  Change Execute mutation to enter review automatically before its roadmap,
  complete plan, or delivery result becomes stable.
- Let an owner manually trigger review of an eligible roadmap, complete plan,
  or completed delivery even when no mutation caused the entry. The request
  authorizes review-owned findings, recommendations, and records only; without
  separately qualified roadmap, planning, or execution authority, no
  correction may be implemented until the owner approves it.
- Introduce the shared procedure before its details: **Preflight — scope the
  review**, **Stage 1 — inspect and challenge**, and **Stage 2 — assess, decide,
  and route**. Preflight records a target-specific **review baseline**, changed
  and preserved coverage, bounded or isolated Stage 1 selection, rigor,
  isolated profile when applicable, exact packet, and limitations.
- Define the common terms before the procedure uses them. **Protected meaning**
  is the settled consequential intent and constraints preserved by current
  approval, recovered from the authoritative roadmap, stable complete plan,
  accepted specifications, and recorded owner decisions or accepted review
  dispositions. Advisory findings do not become protected merely because they
  are recorded, and delivery evidence does not silently redefine intent.
- Require every pre-mutation phase declaration to use Governance's canonical
  point-form presentation: one Markdown bullet per field, bold labels,
  canonical order, and one lifecycle-specific value per line. Preserve
  `Approved scope` in declarations and the footer-specific field difference.
- Require isolated read-only Stage 1 for the first review of a target and when
  replacement-level reframing, extensive interacting modifications, or
  cumulative unbounded effects make a later target effectively new. A reliable
  later result uses bounded Stage 1 over every changed surface and only the
  dependent context and evidence. The presiding review owner always retains
  Stage 2, records, authority decisions, correction routing, and control.
- Send human Feedback and qualified Direction about an eligible roadmap,
  complete plan, or completed delivery directly to the owning Stage 2. Stage 1
  independently verifies the claimed result and inspects completeness,
  correctness, omissions, unintended effects, simplicity, maintainability,
  compliance, fidelity to underlying human intent, and governance integrity
  across the scoped roadmap, plan, or delivery. If neither supplied input nor Stage 1 produces
  an item needing disposition or correction, skip the item loop, perform only
  scoped validation and applicable evidence or acceptance-readiness checks,
  and return the stable result.
- Make one **governed workflow run** the durable checkpoint unit. A run begins
  with an owner invocation or automatic handoff and includes the mutation,
  required review, and same-owner authorized corrections. Those writes share
  one unpublished working commit and finalize as one durable commit when the
  result is stable or the run reaches a qualified stop. A cross-owner
  correction first finalizes the source run, then starts a linked successor
  run under the mutation workflow that owns that correction.
- Apply proportional rigor to Roadmap and Plan Review. Calibration uses scope, risk,
  complexity, uncertainty, invalidated claims, and the value of credible
  alternatives. Deep and adversarial-premise Stage 1 review require
  `openspec-explore` read-only to investigate alternatives without creating
  artifacts, implementing, auto-capturing, or receiving the authoring
  conversation.
- Give Roadmap Develop review mode, Plan Review, and Change Review symmetric
  procedure names and one Stage 2 method. For each human or agent item, Stage 2
  verifies the claim, identifies what the response would change and every
  directly affected requirement, behavior, dependency, proof, or risk, records
  `no change`, `local correction`, `plan correction`, `strategic correction`,
  or `separate outcome`, forms the governing response, determines authority,
  and routes the result while preserving source and authority.
- Permit Stage 2 to route a bounded correction automatically through Change
  Update or Change Execute when the presiding workflow's already-qualified
  authority covers the exact correction and protected meaning is unchanged.
  Review workflows write only their records and never mutate reviewed meaning
  or delivery; they may checkpoint exact returned paths without editing them. A
  material choice, authority gap, or unbounded consequence stops for owner
  judgment or new authority.
- Require mutation workflows to return the run base, current working commit,
  changed surfaces, directly affected context, affected evidence and
  assumptions, limitations, and unresolved uncertainty. Review Preflight alone
  classifies that factual packet as `bounded`, `effectively new`, or
  `unbounded` and selects bounded Stage 1, isolated Stage 1, or Governance
  requalification. The correcting workflow checks its own work but never
  decides that review passed.
- Put the shared delta-spec archive-applicability protocol in Operations.
  Change Update, Plan Review, and Change Review link that canonical procedure
  and state only their local trigger, gate consequence, and route. The shared
  procedure records the OpenSpec version, compares changed deltas directly
  with accepted specifications, and requires explicit supported replacement
  operations when prior scenarios are intentionally superseded.
- Keep the within-change versus roadmap versus separate-outcome boundary in
  Change Boundaries, the review-scope classification and dependent-proof
  decision in Review and Response, and detailed Git checkpoint mechanics in
  Operations. State plainly that review permits two correction cycles: one
  consolidated correction and one follow-up only for a defect introduced or
  exposed by the first.
- Add one neutral declarative isolated-agent profile surface. Lifecycle review
  selects the read-only `stage-1-reviewer` profile only for an isolated Stage
  1. Documentation and execution retain the separate fresh-reader rubric,
  packet, timing, and disposition and use the neutral `fresh-reader` profile;
  a fresh reader is not a lifecycle review stage. Harness mappings select model
  and reasoning, declare fallback and escalation, and record requested and
  actual configuration when known.
- Consolidate the common review procedure in
  `.openspec-kit/standards/review-and-response.md` as a shared library with no
  independent operational entry. Governance and the owning skill qualify
  entry, target, authority, records, and lifecycle-specific behavior. Centralize
  reusable governed-workflow-run checkpoint mechanics in
  `.openspec-kit/standards/operations-and-handoffs.md`, roadmap-impact
  classes in `.openspec-kit/standards/roadmaps.md`, and review-scope
  classification in Review and Response Preflight; then
  align Governance, operations, planning and exploration, documentation, all
  affected operational skills, and owner guidance.
- Preserve one review owner per lifecycle side: Roadmap Develop has explicit
  authoring and review modes, Plan Review owns complete plans, Change Review
  owns completed delivery, and no hidden controller is added. Operational
  procedures refer only to skills that exist; explanatory prose need not deny
  a nonexistent `roadmap-review` skill.
- Give the wrappers lifecycle-appropriate acceptance responsibilities. Plan
  Review assesses the proposed Automated Evidence and Human Acceptance gates,
  summarizes the later obligations for the owner, and invites feedback or a
  request for detail without recording acceptance. Change Review independently
  verifies delivered Automated Evidence, determines acceptance readiness, and
  presents and resolves the remaining Human Acceptance gates with the owner.
- Stage 2 classifies whether each accepted response that could change plan or
  roadmap meaning means `no roadmap change`, `current-item roadmap update`, or
  `strategic roadmap change`. An exact authorized current-item roadmap path may
  travel with Change Update when objective, outcome, sequence, dependencies,
  boundaries, status, and later items remain unchanged, and Plan Review
  verifies that bundle. A strategic roadmap finding in Plan or Change Review
  runs Roadmap Develop -> Change Update -> Plan Review -> Change Execute ->
  Change Review. Because a material roadmap-and-plan correction necessarily
  changes the execution surface, the route never bypasses Change Execute. If
  execution authority is unavailable, it stops before Change Execute.

## Capabilities

### New Capabilities

- `governed-review`: Defines automatic mutation and eligible human review
  triggers; Preflight, Stage 1, and Stage 2; target-specific review baselines;
  bounded and isolated inspection; the no-item fast path; response classes;
  proportional rigor; source and authority preservation; scoped evidence and
  acceptance responsibilities; correction returns; and convergence controls.

### Modified Capabilities

- `roadmap-development`: Defines functional-result authoring plus Authoring and
  Review modes; makes every Roadmap Develop-owned roadmap mutation enter
  Review while an exact current-item roadmap update is verified by Plan Review; routes eligible
  owner input directly to Stage 2; requires isolated Stage 1 for a new or
  effectively new roadmap; permits reliable bounded review; explicitly
  composes `openspec-explore` where required; and keeps operational findings in
  a dedicated record. The roadmap is the only canonical roadmap-layer
  artifact; briefs and manual flowcharts are noncanonical context snapshots.
- `plan-review`: Makes Plan Review the automatic complete-plan review gate,
  applies proportional rigor, sends eligible owner input to Stage 2, uses
  isolated read-only Stage 1 only for a first or effectively new plan, checks
  plan-to-roadmap alignment in Stage 1, owns Stage 2 roadmap-impact
  classification, independently verifies changed delta requirements are
  archive-applicable, and previews planned evidence and acceptance obligations
  without resolving them before delivery.
- `change-review`: Makes Change Review the automatic completed-delivery review
  gate and eligible manual delivery-review entry, sends owner input to Stage
  2, explicitly composes `openspec-verify-change` in Stage 1, preserves the
  Plan Review roadmap-alignment result unless delivery or new evidence
  invalidates it, classifies roadmap impact in Stage 2, verifies Automated
  Evidence, verifies archive applicability before acceptance readiness, and
  guides the owner through Human Acceptance only after Stage 2 is stable.
- `change-initiation`: Freezes the first complete plan and hands it
  automatically to Plan Review Preflight without reviewing or
  reopening authorship. It defaults new one-pass planning to
  `openspec-propose`, continues an existing incomplete artifact set with
  `openspec-continue-change`, and uses item-by-item `openspec-new-change` plus
  continuation only when the owner explicitly requests it or confirms it after
  the agent explains why material uncertainty makes intermediate review useful.
- `change-update`: Remains a mutation-only planning workflow, explicitly
  invokes `openspec-update-change`, may bundle an explicitly authorized exact
  current-item roadmap update under the narrow strategic boundary, and returns
  every complete-plan mutation automatically to Plan Review with an exact
  factual scope packet without selecting or certifying review mode. For
  changed deltas it compares `MODIFIED` scenario coverage with accepted specs
  and uses explicit replacement operations where prior scenarios are
  intentionally superseded. A
  post-execution source route continues from stable Plan Review through Change
  Execute and back to the originating Change Review.
- `change-execution`: Returns every completed delivery or remediation
  automatically to Change Review with exact impact and waits for stable Plan
  Review before applying plan-changing remediation.
- `governed-work`: Assigns the shared review architecture one canonical owner
  while preserving Governance authority, wrapper disposition, workflow
  mutation, and owner-decision boundaries; makes every pre-mutation declaration
  use the same canonical point-form presentation as the governance footer.
- `documentation-management`: Keeps the fresh-reader rubric and packet under
  documentation ownership while selecting the shared `fresh-reader` profile,
  recording effective configuration and fallback, and permitting future
  harness mappings without changing editorial workflow meaning.

## Impact

- **Roadmap trace:** V1 roadmap item 7 is `Active`. Reviewed roadmap checkpoint
  `614144e` makes the roadmap the only canonical roadmap-layer artifact,
  retains the functional outcome and strategic boundary, marks the brief and
  flowchart as noncanonical snapshots, and routes this complete-plan correction
  through Plan Review before returning control for a fresh execution session.
- **Primary implementation surfaces:** `.openspec-kit/GOVERNANCE.md`;
  `.openspec-kit/standards/review-and-response.md`,
  `planning-and-exploration.md`, `isolated-agent-profiles.md`,
  `operations-and-handoffs.md`, `roadmaps.md`, and
  `change-boundaries.md`; `.openspec-kit/standards/documentation.md`;
  `.openspec-kit/config/isolated-agent-profiles.json`;
  `.openspec-kit/docs/documentation-management.md`;
  `.agents/skills/roadmap-develop/SKILL.md`;
  the `change-initiate`, `plan-review`, `change-update`, `change-execute`, and
  `change-review` skills; `.agents/skills/change-complete/SKILL.md`;
  `.agents/skills/manage-documentation/SKILL.md`;
  `.openspec-kit/README.md`; and only the factual standards-inventory passage
  and the project documentation index when the new neutral standard must be
  discoverable. The corrected roadmap surfaces are stable dependencies and
  remain outside delivery mutation scope.
- **Planning and proof surfaces:** this change's proposal, nine delta
  specifications, design, tasks, historical `plan-review.md`, and current
  post-execution `findings.md` and `evidence.md`.
- **Dependencies:** `streamline-governance-intake` is accepted, archived, and
  Done at `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`. The pending
  `add-toolkit-installation` plan must be reconciled after this change and is
  expected to require isolated Plan Review if that work is effectively new
  relative to its prior baseline. `strengthen-project-exploration` must be
  requalified against the new
  review ownership and narrow adversarial-Explore composition before
  execution.
- **Non-goals:** no generic worker framework, Pi Agent or non-Codex harness
  adapter in this delivery, runtime model broker, isolated planner or execution
  worker, nested reviewer chain, reviewer self-mutation, automatic correction
  outside existing qualified authority, general Explore
  expansion, completion automation, hidden lifecycle state, installation,
  upgrade, or execution of another change.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Governed mutations enter the correct review mode and rigor

- **Check:** Exercise new-roadmap, first-plan, first-delivery, bounded plan and
  delivery correction, effectively new plan and delivery targets, cross-owner
  correction, stop/re-entry, unsafe-amend, repeated correction,
  unbounded-impact, direct human Stage 2 entry, and manual review scenarios.
  Verify Preflight records the target-specific baseline, changed and preserved
  coverage, mode, rigor, profile when isolated, contained packet, and limits.
  Exercise
  every Roadmap and Plan Review rigor tier, including required Deep and
  Adversarial read-only Explore; the `stage-1-reviewer` and `fresh-reader`
  profiles; Codex default, escalation,
  unavailable-selector fallback, and recorded requested-versus-actual
  configuration; and validation of an illustrative future-harness mapping
  without enabling that harness.
  Verify every governed phase and the prompt-driven documentation path emit
  the canonical point-form declaration with one bold-labeled bullet per field,
  exact order, and the correct declaration-versus-footer field set.
- **Expected result:** Every governed mutation enters review automatically;
  every eligible human review request runs even without a mutation; first and
  effectively new targets use isolated read-only Stage 1; reliable later Stage
  1 stays bounded to changed surfaces and dependent evidence; Stage 2 owns
  supplied human input, dispositions, records, routes, and checkpoints; no
  unexplained budget key appears in user-facing procedure; Roadmap and Plan
  Review rigor is proportional in both modes; semantic profile selection
  is separate from harness-specific model and reasoning mapping; both isolated-
  agent roles use the same validated interface; fallback is disclosed; a future
  harness can add mappings without workflow rewrites; and manual review
  creates no mutation authority; each governed workflow run finalizes one
  durable commit; every declaration and footer uses the shared point-form
  presentation without replacing exact lifecycle values with a prose field
  summary; and cross-owner work uses linked successor runs without rewriting a
  predecessor.

#### Automated Evidence 2: Two-stage review preserves ownership and authority

- **Check:** Exercise human Feedback and qualified human Direction entering
  eligible Stage 2 directly; Stage 1 inspection findings; upstream Verify
  Change output; the no-item fast path; no-change, local-correction, plan-
  correction, strategic-correction, and separate-outcome responses; bounded
  correction under existing authority, missing authority, material choice,
  owner response after a stop, correction return routes, complete impact
  assessment, governing recommendation, and affected-surface identification.
  For a roadmap-driven change, exercise aligned delivery, change drift,
  roadmap drift, and one finding that requires coordinated material
  corrections to both roadmap and change plan.
- **Expected result:** Preflight preserves supplied input, Stage 1 returns only
  material findings and limitations, and Stage 2 dispositions every remaining
  item through the shared method and records a
  recommendation, correction class, authority result, and route; only
  qualified Direction or inherited workflow authority permits mutation;
  review workflows mutate only review records; Update and Execute return exact
  factual scope packets and Preflight classifies review scope; Plan Review
  checks plan-to-roadmap alignment, Change Review preserves that result unless
  new delivery evidence invalidates it, and Stage 2 classifies `no roadmap
  change`, `current-item roadmap update`, or `strategic roadmap change`; all
  Stage 1 findings precede one consolidated
  correction batch; at most one follow-up batch repairs newly introduced or
  newly exposed defects before a mandatory stop; and no workflow self-certifies.

#### Automated Evidence 3: The real change uses the new Plan and Change Review gates

- **Check:** Run Plan Review over this materially revised plan using isolated
  read-only Stage 1 and Stage 2, then stop so execution begins in a fresh owner
  session. In that later session, complete execution under the corrected
  Execute contract, then run Change
  Review with the same responsibility split and compose Verify by running
  status first and then its supported Apply
  context entry. Use store discovery and `--store` only when a store applies
  and the installed CLI supports them; otherwise fail closed for a required
  store or record the local-root result and capability limitation without
  claiming store proof. Record `add-toolkit-installation`'s first genuine
  automatic execution-to-review demonstration as a delegated downstream
  obligation because this accepted change is its prerequisite. If Stage 2
  routes an authorized correction,
  execute one consolidated batch and have the presiding main agent review the
  returned impact in bounded mode without dispatching a reviewer. If the
  target is effectively new, the next Preflight selects isolated Stage 1.
- **Expected result:** The revised plan and effectively-new corrected delivery
  each receive a context-independent review without mislabeling this delivery's
  transport as automatic; the installation demonstration has an explicit `delegated`
  terminal result naming its downstream owner and is not treated as observed
  here; each bootstrap governed workflow run produces one commit rather than a
  commit per mutation or record handoff; bounded corrections use existing
  qualified authority when available; material corrections stop; and stable
  results emerge without reviewer-triggered recursion.

### Human Acceptance

#### Human Acceptance 1: An owner can predict proportional Plan Review

- **Observation or decision:** From owner guidance and the Plan Review
  procedure, predict the mode and rigor for a first plan, small correction,
  effectively new plan, and alternative-rich high-risk plan; identify
  when Explore may run, how the semantic reviewer profile maps to Codex model
  and reasoning and reports fallback, who can authorize a correction, and what
  Automated Evidence and Human Acceptance obligations will follow delivery.
- **Expected result:** The owner distinguishes independence from rigor, sees
  that automatic and human-triggered review share one contract, identifies the
  boundary between automatic bounded correction and a required owner decision,
  distinguishes review rigor from host model selection, and can question or
  refine the acceptance plan without that preview being recorded as
  acceptance, and can explain that each lifecycle workflow produces one durable
  commit and that a different workflow starts from the finished checkpoint
  without rewriting it.
- **Timing:** After corrected delivery reaches stable Change Review acceptance readiness

#### Human Acceptance 2: An owner can predict two-stage delivery disposition

- **Observation or decision:** From owner guidance and Change Review, trace
  human input entering Stage 2 and agent findings originating in Stage 1
  through implementation-only
  correction, plan-changing correction, roadmap drift, coordinated roadmap-
  plus-plan correction, an effectively new delivery, and verification of
  Automated Evidence and guided Human Acceptance.
- **Expected result:** The owner identifies the preserved input source,
  disposition owner, mutation authority, review mode, verified Automated
  Evidence, remaining Human Acceptance, the dependency order that restores
  roadmap/change alignment, and exact point where a material consequence
  returns to human judgment.
- **Timing:** After corrected delivery reaches stable Change Review acceptance readiness
