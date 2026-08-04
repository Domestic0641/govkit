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
- Require a genuinely new roadmap, first complete plan, and first completed
  delivery for a reviewed plan generation to enter one fresh context-isolated
  review workflow that owns both stages and its review records without a
  nested reviewer. A later result is fresh-eligible only when its core outcome,
  principal requirements, architecture or authority model, major risk, or
  proof strategy changes enough to invalidate the prior judgment. The durable
  budget key is top-level session plus lifecycle owner, target, and generation;
  roadmap, plan, and delivery are distinct targets. A generation created by a
  correction inside fresh review is renewed-fresh work and returns a frozen
  successor packet for a new session rather than launching there.
- Make every fresh reviewer invocation terminal after it returns one complete
  Stage 1 and Stage 2 record and consolidated findings packet. The presiding
  main-agent context applies any authorized correction and performs every
  bounded recheck itself; it never resumes, follows up with, or replaces the
  isolated reviewer for bounded work.
- Make one review episode the durable checkpoint unit. Its initial mutation,
  review record, consolidated correction batch, bounded recheck, and at most
  one newly introduced-defect follow-up batch share one unpublished
  provisional commit and finalize one durable commit when stable or safely
  stopped. Intermediate returns and review-record edits create no standalone
  commits. A cross-lifecycle correction or qualified stop finalizes the current
  episode; each next mutation owner opens one linked successor episode and
  commit, and a later response never rewrites the finalized predecessor.
- Apply proportional rigor to every Plan Review. Calibration uses scope, risk,
  complexity, uncertainty, invalidated claims, and the value of credible
  alternatives. The highest adversarial-premise tier may compose
  `openspec-explore` read-only to investigate alternatives without creating
  artifacts, implementing, auto-capturing, or receiving the authoring
  conversation.
- Give Plan Review and Change Review symmetric two-stage structures. In fresh
  mode each review workflow is itself the isolated context. Stage 1 receives
  human review input and workflow findings; Change Review also composes
  upstream Verify Change. Stage 2 performs
  the shared impact assessment for every item: verify the claim, recover
  protected decisions and evidence, trace the complete affected-surface set,
  classify the correction, form a governing recommendation and disposition,
  and determine the exact authority need and lifecycle route while preserving
  source and authority.
- Permit Stage 2 to route a bounded correction automatically through Change
  Update or Change Execute when the presiding workflow's already-qualified
  authority covers the exact correction and protected meaning is unchanged.
  Review workflows write only their records and never mutate reviewed meaning
  or delivery; they may checkpoint exact returned paths without editing them. A
  material choice, authority gap, or unbounded consequence stops for owner
  judgment or new authority.
- Require mutation workflows to return the episode base, current provisional
  tree, changed surfaces, directly affected context, invalidated claims,
  limitations, and a bounded-continuation, new-session-renewal, or
  requalification identity. They never certify their own correction.
- Add one declarative isolated-agent profile surface shared by lifecycle review
  owners and documentation fresh readers. Workflows select semantic
  profiles rather than embedding model names; harness mappings select model
  and reasoning, declare fallback and escalation, and record requested and
  actual configuration when known. Deliver a Codex mapping now and leave Pi
  Agent and other harness mappings as compatible future extensions.
- Consolidate the shared review, source-preserving disposition, correction,
  episode, and convergence rules in one review-and-response standard, then
  align Governance, operations, planning and exploration, documentation, all
  seven affected operational skills, and owner guidance.
- Preserve one review owner per lifecycle side: Roadmap Develop has explicit
  authoring and review modes, Plan Review owns complete plans, Change Review
  owns completed delivery, and no roadmap-review skill or hidden controller is
  added.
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
  triggers, fresh and bounded modes, independent-review episodes, two-stage
  finding handling, complete impact assessment and recommendations,
  proportional rigor, source and authority preservation, acceptance
  responsibilities, correction returns, and convergence controls.

### Modified Capabilities

- `roadmap-development`: Makes every roadmap mutation enter internal review,
  permits eligible owner-triggered review without mutation authority, requires
  fresh isolated review mode for a new roadmap or substantively recreated
  strategy, permits same-episode bounded review of reliable corrections, and
  separates roadmap authoring writes from review-record writes, and finalizes
  both through one episode-atomic roadmap commit.
  Operational findings and dispositions live in a dedicated project-owned
  roadmap review record linked from the roadmap and support brief, leaving the
  brief human-oriented strategy and decision context.
- `plan-review`: Makes Plan Review the automatic complete-plan review gate,
  applies proportional rigor to every review, permits read-only Explore in its
  adversarial tier, owns both stages of human and agent finding handling, and
  previews planned evidence and acceptance obligations without resolving them
  before delivery.
- `change-review`: Makes Change Review the automatic completed-delivery review
  gate and eligible manual delivery-review entry, composes Verify Change in
  Stage 1, selects fresh or bounded mode from correction identity, verifies
  bidirectional roadmap/change/delivery alignment and Automated Evidence,
  coordinates any required roadmap and plan correction routes, and guides the
  owner through Human Acceptance only after Stage 2 is stable.
- `change-initiation`: Freezes the first complete plan and hands it
  automatically to fresh independent Plan Review without reviewing or
  reopening authorship.
- `change-update`: Returns every complete-plan mutation automatically to Plan
  Review with an exact correction and episode identity, without launching or
  certifying review.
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
  and reviewed through episode-atomic roadmap checkpoint
  `9c430f63505481cf93002abcda98644321d30856`. Item 7 is `Active` and points
  to this Change Update without changing its approved outcome, dependencies,
  or sequence. The bounded per-action wording correction at `b1f61d2` aligns
  the brief with the already-approved automatic Change Review handoff and is
  included in this Plan Review episode's consolidated correction boundary.
- **Primary implementation surfaces:** `.openspec-kit/GOVERNANCE.md`;
  `.openspec-kit/standards/review-and-response.md`,
  `planning-and-exploration.md`, `feedback-and-corrections.md`, and
  `operations-and-handoffs.md`; `.openspec-kit/standards/documentation.md`;
  `.openspec-kit/config/isolated-agent-profiles.json`;
  `.openspec-kit/docs/documentation-management.md`;
  `.agents/skills/roadmap-develop/SKILL.md`; the V1 roadmap's dedicated
  operational review record and only the links to it from the roadmap and
  support brief;
  the `change-initiate`, `plan-review`, `change-update`, `change-execute`, and
  `change-review` skills; `.agents/skills/manage-documentation/SKILL.md`;
  `.openspec-kit/README.md`; and only the factual standards-inventory passage
  plus the dedicated-review-record link of the V1 support brief during
  execution.
- **Planning and proof surfaces:** this change's proposal, nine delta
  specifications, design, tasks, `plan-review.md`, later `findings.md`, and
  `evidence.md`.
- **Dependencies:** `streamline-governance-intake` is accepted, archived, and
  Done at `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`. The pending
  `add-toolkit-installation` plan must be reconciled after this change and is
  expected to require a fresh Plan Review if that work substantively recreates
  it. `strengthen-project-exploration` must be requalified against the new
  review ownership and narrow adversarial-Explore composition before
  execution.
- **Non-goals:** no generic worker framework, Pi Agent or non-Codex harness
  adapter in this delivery, runtime model broker, isolated planner or execution
  worker, nested reviewer chain, reviewer self-mutation, automatic correction
  outside existing qualified authority, roadmap-review skill, general Explore
  expansion, completion automation, hidden lifecycle state, installation,
  upgrade, or execution of another change.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Governed mutations enter the correct review mode and rigor

- **Check:** Exercise new-roadmap, first-plan, first-delivery, bounded plan and
  delivery correction, successor plan and delivery generations, cross-
  lifecycle correction, stop/re-entry, unsafe-amend, repeated correction,
  unbounded-impact, and manual human-trigger scenarios. Exercise
  every Plan Review rigor tier, including adversarial read-only Explore; the
  `independent-review` and `fresh-reader` profiles; Codex default, escalation,
  unavailable-selector fallback, and recorded requested-versus-actual
  configuration; and validation of an illustrative future-harness mapping
  without enabling that harness.
- **Expected result:** Every governed mutation enters review automatically;
  every eligible human review request runs even without a mutation; each new
  target generation uses at most one context-isolated review workflow in one
  top-level session; later review stays bounded only with a reliable impact
  set; renewed fresh need returns a frozen packet for a new session;
  Plan Review rigor is proportional in both modes; semantic profile selection
  is separate from harness-specific model and reasoning mapping; both isolated-
  agent roles use the same validated interface; fallback is disclosed; a future
  harness can add mappings without workflow rewrites; and manual review
  creates no mutation authority; each episode finalizes one durable commit;
  and cross-lifecycle work uses linked successor commits without rewriting a
  predecessor.

#### Automated Evidence 2: Two-stage review preserves ownership and authority

- **Check:** Exercise human Feedback, qualified human Direction, agent
  findings, upstream Verify Change output, no-correction disposition, bounded
  correction under existing authority, missing authority, material choice,
  owner response after a stop, correction return routes, complete impact
  assessment, governing recommendation, and affected-surface generation.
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

- **Check:** Run a fresh isolated Plan Review workflow over this materially revised
  plan. For this bootstrap delivery, complete execution under the currently
  installed Execute contract, checkpoint and stop, then have the owner
  separately invoke Change Review, which itself is the fresh isolated context
  and composes Verify by running status first and then its supported Apply
  context entry. Use store discovery and `--store` only when a store applies
  and the installed CLI supports them; otherwise fail closed for a required
  store or record the local-root result and capability limitation without
  claiming store proof. After installation makes the new contracts
  active, use `add-toolkit-installation` as the first genuine automatic
  execution-to-review transition. If Stage 2 routes an authorized correction,
  execute one consolidated batch and have the presiding main agent review the
  returned impact in bounded mode without dispatching a reviewer. If renewed
  fresh review is warranted, freeze a packet and
  stop for a new top-level session.
- **Expected result:** The revised plan and first delivery each receive a
  context-independent review without mislabeling this delivery's transport as
  automatic; installation demonstrates the first genuine automatic delivery
  handoff; each bootstrap review episode produces one commit rather than a
  commit per mutation or record handoff; bounded corrections use existing
  qualified authority when available; material corrections stop; and stable
  results emerge without reviewer-triggered recursion.

### Human Acceptance

#### Human Acceptance 1: An owner can predict proportional Plan Review

- **Observation or decision:** From owner guidance and the Plan Review
  procedure, predict the mode and rigor for a first plan, small correction,
  substantively recreated plan, and alternative-rich high-risk plan; identify
  when Explore may run, how the semantic reviewer profile maps to Codex model
  and reasoning and reports fallback, who can authorize a correction, and what
  Automated Evidence and Human Acceptance obligations will follow delivery.
- **Expected result:** The owner distinguishes independence from rigor, sees
  that automatic and human-triggered review share one contract, identifies the
  boundary between automatic bounded correction and a required owner decision,
  distinguishes review rigor from host model selection, and can question or
  refine the acceptance plan without that preview being recorded as
  acceptance, and can identify the one-commit episode and new-session renewal
  boundaries.
- **Timing:** After corrected delivery reaches stable Change Review acceptance readiness

#### Human Acceptance 2: An owner can predict two-stage delivery disposition

- **Observation or decision:** From owner guidance and Change Review, trace
  human and agent findings through Stage 1, Stage 2, implementation-only
  correction, plan-changing correction, roadmap drift, coordinated roadmap-
  plus-plan correction, renewed independent review, and verification of
  Automated Evidence and guided Human Acceptance.
- **Expected result:** The owner identifies the preserved input source,
  disposition owner, mutation authority, review mode, verified Automated
  Evidence, remaining Human Acceptance, the dependency order that restores
  roadmap/change alignment, and exact point where a material consequence
  returns to human judgment.
- **Timing:** After corrected delivery reaches stable Change Review acceptance readiness
