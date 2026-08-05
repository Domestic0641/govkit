## Why

Governed roadmap, planning, and delivery mutations currently use different
review triggers, isolation rules, finding owners, and correction loops. Some
first results may skip independent review, later corrections are assumed to be
bounded even when they substantively recreate a result, and human and AI
review inputs do not have one explicit intake and disposition architecture.

Roadmap item 7 establishes one mutation-to-review contract after
`streamline-governance-intake`: every governed result is reviewed, the first
result is independently challenged, later review is scoped to its actual
impact, and bounded corrections can proceed under existing qualified authority
without giving findings or reviewers mutation power.

## What Changes

- Require every completed Roadmap Develop, Change Initiate, Change Update, and
  Change Execute mutation to enter review automatically before its roadmap,
  complete plan, or delivery result becomes stable.
- Let an owner manually trigger review of an eligible roadmap, complete plan,
  or completed delivery even when no mutation caused the entry. The request
  authorizes review-owned findings, recommendations, and records only; without
  separately qualified roadmap, planning, or execution authority, no
  correction may be implemented until the owner approves it.
- Keep each review workflow in the source mutation workflow's shared context
  window. Its pre-flight uses a complete review-scope packet to choose fresh or
  bounded Stage 1 and fails closed when the packet cannot support that choice.
  A genuinely new roadmap, first complete plan, first completed delivery, or a
  later **review version** whose protected meaning invalidates relied-upon
  independent judgment uses one context-isolated, read-only Stage 1. A reliable
  bounded correction uses shared-context Stage 1. Roadmap, plan, and delivery
  are distinct review targets.
- Make shared-main-context Stage 2 own every disposition, review record,
  correction route, bounded recheck, and checkpoint write. The isolated Stage
  1 returns only labeled advisory findings and is never resumed or followed up.
  If Stage 1 returns no item requiring disposition or correction, Stage 2
  records any supplied nonblocking items, performs scoped validation and the
  applicable evidence or acceptance check, and returns the stable result.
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
  two-stage procedures. Roadmap Develop's modes are Authoring and Review;
  Review contains pre-flight, Stage 1, and Stage 2. Stage 1 receives
  human review input and workflow findings; Change Review also composes
  upstream Verify Change. Stage 2 performs
  the shared impact assessment for every item: verify the claim, recover
  protected decisions and evidence, trace the complete affected-surface set,
  classify the correction, form a governing recommendation and disposition,
  and determine the exact authority need and lifecycle route while preserving
  source and authority.
- Permit shared-context Stage 2 to route a bounded correction automatically through Change
  Update or Change Execute when the presiding workflow's already-qualified
  authority covers the exact correction and protected meaning is unchanged.
  Review workflows write only their records and never mutate reviewed meaning
  or delivery; they may checkpoint exact returned paths without editing them. A
  material choice, authority gap, or unbounded consequence stops for owner
  judgment or new authority.
- Require mutation workflows to return the run base, current working commit,
  scope packet, changed surfaces, directly affected context, invalidated claims,
  limitations, and a bounded-continuation, new-session-renewal, or
  requalification identity. They never certify their own correction.
- Add one declarative isolated-agent profile surface shared by read-only
  lifecycle Stage 1 reviewers and documentation fresh readers. Workflows select semantic
  profiles rather than embedding model names; harness mappings select model
  and reasoning, declare fallback and escalation, and record requested and
  actual configuration when known. Deliver a Codex mapping now and leave Pi
  Agent and other harness mappings as compatible future extensions.
- Consolidate the shared review, source-preserving disposition, correction,
  and convergence rules in one review-and-response standard; centralize the
  reusable governed-workflow-run checkpoint mechanics in the operations
  standard; then
  align Governance, operations, planning and exploration, documentation, all
  seven affected operational skills, and owner guidance.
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
- For every roadmap-driven delivery, require Change Review to assess
  bidirectional alignment among the roadmap, approved change plan, and actual
  result. If evidence shows one or both approved meanings must change, produce
  one coordinated impact assessment and recommendation, then route strategic
  correction through Roadmap Develop and plan correction through Change
  Update and Plan Review in dependency order under separately qualified
  authority.

## Capabilities

### New Capabilities

- `governed-review`: Defines automatic mutation and eligible human review
  triggers, review pre-flight, isolated or bounded read-only Stage 1,
  shared-context Stage 2, two-stage
  finding handling, complete impact assessment and recommendations,
  proportional rigor, source and authority preservation, acceptance
  responsibilities, correction returns, and convergence controls.

### Modified Capabilities

- `roadmap-development`: Defines Authoring and Review modes; makes every
  roadmap mutation enter the Review procedure,
  permits eligible owner-triggered review without mutation authority, requires
  fresh isolated review mode for a new roadmap or substantively recreated
  strategy, permits bounded review of reliable corrections, uses Explore for
  new or materially ambiguous authoring and for Deep or Adversarial Stage 1,
  and
  separates roadmap authoring writes from review-record writes, and finalizes
  both through one governed-workflow-run commit.
  Operational findings and dispositions live in a dedicated project-owned
  roadmap review record linked from the roadmap and support brief, leaving the
  brief human-oriented strategy and decision context.
- `plan-review`: Makes Plan Review the automatic complete-plan review gate,
  applies proportional rigor to every review, requires read-only Explore in
  its Deep and Adversarial tiers, uses read-only isolated Stage 1 only when
  pre-flight selects fresh review, owns shared-context Stage 2, and
  previews planned evidence and acceptance obligations without resolving them
  before delivery.
- `change-review`: Makes Change Review the automatic completed-delivery review
  gate and eligible manual delivery-review entry, composes Verify Change in
  Stage 1, selects isolated or bounded Stage 1 during shared-context pre-flight, verifies
  bidirectional roadmap/change/delivery alignment and Automated Evidence,
  coordinates any required roadmap and plan correction routes, and guides the
  owner through Human Acceptance only after Stage 2 is stable.
- `change-initiation`: Freezes the first complete plan and hands it
  automatically to Plan Review pre-flight without reviewing or
  reopening authorship.
- `change-update`: Remains a mutation-only planning workflow and returns every
  complete-plan mutation automatically to Plan Review with an exact scope
  packet and review-version identity, without duplicating Stage 2, launching,
  or certifying review.
- `change-execution`: Returns every completed delivery or remediation
  automatically to Change Review with exact impact and waits for stable Plan
  Review before applying plan-changing remediation.
- `governed-work`: Assigns the shared review architecture one canonical owner
  while preserving Governance authority, wrapper disposition, workflow
  mutation, and owner-decision boundaries.
- `documentation-management`: Keeps the fresh-reader rubric and packet under
  documentation ownership while selecting the shared `fresh-reader` profile,
  recording effective configuration and fallback, and permitting future
  harness mappings without changing editorial workflow meaning.

## Impact

- **Roadmap trace:** V1 roadmap item 7, the canonical support brief, its
  dedicated roadmap review record, maintained flowchart, shared review
  contract, Roadmap Develop contract, and profile permissions were reconciled
  and reviewed through governed-workflow-run roadmap checkpoint
  `02784c50f811aaa4d0c65b1ee107fcd426162336`, which follows strategic target
  checkpoint `8dfde9c` and resolves the last stale active decision block. Item
  7 is `Active` and points
  to this Change Update without changing its approved outcome, dependencies,
  or sequence. The bounded per-action wording correction at `b1f61d2` aligns
  the brief with the already-approved automatic Change Review handoff and is
  included in this Plan Review governed workflow run's consolidated correction boundary.
- **Primary implementation surfaces:** `.openspec-kit/GOVERNANCE.md`;
  `.openspec-kit/standards/review-and-response.md`,
  `planning-and-exploration.md`, `isolated-agent-profiles.md`, and
  `operations-and-handoffs.md`; `.openspec-kit/standards/documentation.md`;
  `.openspec-kit/config/isolated-agent-profiles.json`;
  `.openspec-kit/docs/documentation-management.md`;
  `.agents/skills/roadmap-develop/SKILL.md`;
  the `change-initiate`, `plan-review`, `change-update`, `change-execute`, and
  `change-review` skills; `.agents/skills/manage-documentation/SKILL.md`;
  `.openspec-kit/README.md`; and only the factual standards-inventory passage
  and the project documentation index when the new neutral standard must be
  discoverable. The corrected roadmap surfaces are stable dependencies and
  remain outside delivery mutation scope.
- **Planning and proof surfaces:** this change's proposal, nine delta
  specifications, design, tasks, `plan-review.md`, later `findings.md`, and
  `evidence.md`.
- **Dependencies:** `streamline-governance-intake` is accepted, archived, and
  Done at `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`. The pending
  `add-toolkit-installation` plan must be reconciled after this change and is
  expected to require fresh Plan Review if that work creates a new review
  version that invalidates its prior judgment.
  it. `strengthen-project-exploration` must be requalified against the new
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
  delivery correction, successor plan and delivery review versions, cross-
  owner correction, stop/re-entry, unsafe-amend, repeated correction,
  unbounded-impact, and manual human-trigger scenarios. Exercise
  every Roadmap and Plan Review rigor tier, including required Deep and
  Adversarial read-only Explore; the `stage-1-reviewer` and `fresh-reader`
  profiles; Codex default, escalation,
  unavailable-selector fallback, and recorded requested-versus-actual
  configuration; and validation of an illustrative future-harness mapping
  without enabling that harness.
- **Expected result:** Every governed mutation enters review automatically;
  every eligible human review request runs even without a mutation; each new
  review version uses isolated read-only Stage 1 when pre-flight requires it;
  later Stage 1 stays bounded only with a reliable scope packet; shared-context
  Stage 2 owns dispositions, records, routes, and checkpoints; Roadmap and Plan
  Review rigor is proportional in both modes; semantic profile selection
  is separate from harness-specific model and reasoning mapping; both isolated-
  agent roles use the same validated interface; fallback is disclosed; a future
  harness can add mappings without workflow rewrites; and manual review
  creates no mutation authority; each governed workflow run finalizes one durable commit;
  and cross-owner work uses linked successor runs without rewriting a
  predecessor.

#### Automated Evidence 2: Two-stage review preserves ownership and authority

- **Check:** Exercise human Feedback, qualified human Direction, agent
  findings, upstream Verify Change output, no-correction disposition, bounded
  correction under existing authority, missing authority, material choice,
  owner response after a stop, correction return routes, complete impact
  assessment, governing recommendation, and affected-surface identification.
  For a roadmap-driven change, exercise aligned delivery, change drift,
  roadmap drift, and one finding that requires coordinated material
  corrections to both roadmap and change plan.
- **Expected result:** Stage 1 preserves every source; Stage 2 dispositions
  every item through the migrated impact-assessment method and records a
  recommendation, correction class, authority result, and route; only
  qualified Direction or inherited workflow authority permits mutation;
  review workflows mutate only review records; Update and Execute return exact
  correction identities; Change Review assesses roadmap/change/delivery
  alignment and routes strategic and plan corrections in dependency order
  without mutating either; all Stage 1 findings precede one consolidated
  correction batch; at most one follow-up batch repairs newly introduced or
  newly exposed defects before a mandatory stop; and no workflow self-certifies.

#### Automated Evidence 3: The real change uses the new Plan and Change Review gates

- **Check:** Run Plan Review over this materially revised plan using isolated
  read-only Stage 1 and shared-context Stage 2. For this bootstrap delivery,
  complete execution under the corrected Execute contract, then run Change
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
  returned impact in bounded mode without dispatching a reviewer. If a new
  review version is warranted, the next pre-flight selects isolated Stage 1.
- **Expected result:** The revised plan and first delivery each receive a
  context-independent review without mislabeling this delivery's transport as
  automatic; the installation demonstration has an explicit `delegated`
  terminal result naming its downstream owner and is not treated as observed
  here; each bootstrap governed workflow run produces one commit rather than a
  commit per mutation or record handoff; bounded corrections use existing
  qualified authority when available; material corrections stop; and stable
  results emerge without reviewer-triggered recursion.

### Human Acceptance

#### Human Acceptance 1: An owner can predict proportional Plan Review

- **Observation or decision:** From owner guidance and the Plan Review
  procedure, predict the mode and rigor for a first plan, small correction,
  new plan review version, and alternative-rich high-risk plan; identify
  when Explore may run, how the semantic reviewer profile maps to Codex model
  and reasoning and reports fallback, who can authorize a correction, and what
  Automated Evidence and Human Acceptance obligations will follow delivery.
- **Expected result:** The owner distinguishes independence from rigor, sees
  that automatic and human-triggered review share one contract, identifies the
  boundary between automatic bounded correction and a required owner decision,
  distinguishes review rigor from host model selection, and can question or
  refine the acceptance plan without that preview being recorded as
  acceptance, and can identify the one-commit governed workflow run and linked-successor
  boundaries.
- **Timing:** After corrected delivery reaches stable Change Review acceptance readiness

#### Human Acceptance 2: An owner can predict two-stage delivery disposition

- **Observation or decision:** From owner guidance and Change Review, trace
  human and agent findings through Stage 1, Stage 2, implementation-only
  correction, plan-changing correction, roadmap drift, coordinated roadmap-
  plus-plan correction, a new review version, and verification of
  Automated Evidence and guided Human Acceptance.
- **Expected result:** The owner identifies the preserved input source,
  disposition owner, mutation authority, review mode, verified Automated
  Evidence, remaining Human Acceptance, the dependency order that restores
  roadmap/change alignment, and exact point where a material consequence
  returns to human judgment.
- **Timing:** After corrected delivery reaches stable Change Review acceptance readiness
