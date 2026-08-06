# Delivery evidence

## Delivery scope

- **Change:** `restore-user-triggered-bounded-review`
- **Mode:** Standalone, change-driven; no roadmap path changed.
- **Plan baseline:** Consolidated reviewed-plan checkpoint `a6e7953`, including
  the bounded documentation-evidence correction.
- **OpenSpec version:** `@fission-ai/openspec` 1.6.0, invoked with `npx` because
  no global `openspec` executable was available.
- **Implementation paths:** `.openspec-kit/README.md`; shared review, roadmap,
  and operations standards; Roadmap Develop, Plan Review, Change Review,
  Change Initiate, and Change Update skills; and
  `resources/check-governance-contracts.sh`.
- **Unchanged by design:** Governance and the managed `AGENTS.md` block already
  route qualified human input and explicit Direction without granting mutation
  authority. Accepted specifications and roadmaps remain read-only during
  execution.

## AE-1 — Entry provenance controls isolation

- **Method:** `resources/check-governance-contracts.sh` asserts the canonical
  `automatic`/`human` provenance rule and every consuming owner branch.
- **Observed result:** Ordinary human Feedback, Direction, comments, and direct
  invocation stay context-integrated for Roadmap, Plan, and Change Review,
  including `new` and `effectively new` targets. A same-invocation
  isolated/fresh/sub-agent instruction selects one isolated read-only Stage 1.
  Automatic Roadmap and Plan Verification stays context-integrated; their
  higher-rigor `new`/`effectively new` review may isolate. Automatic Change
  Review isolates `new`/`effectively new` delivery and keeps `bounded`
  correction or revision context-integrated.
- **Authority:** The human exception is review-only and grants no roadmap,
  plan, delivery, acceptance, or completion mutation authority.
- **Limitation:** These are deterministic contract checks, not a live harness
  dispatch. Harness selection remains subject to the isolated-profile standard.

## AE-2 — Bounded human review remains complete

- **Method:** Inspect the shared Stage 1 and Stage 2 contracts and owner skills;
  assert the context-integrated completeness and Stage 2 route text.
- **Observed result:** `bounded` describes context ownership, not a reduced
  scope. Human review expands to the complete necessary target, retains
  proportional rigor, sends supplied input to Stage 2 under its original
  source, records findings and dispositions, and preserves correction,
  convergence, evidence, acceptance, and completion boundaries.
- **Limitation:** Human judgment about the practical feel of these flows remains
  Human Acceptance 1.

## AE-3 — Governance and distribution remain coherent

- **Commands and observations:**
  - `npx --yes @fission-ai/openspec@1.6.0 validate
    restore-user-triggered-bounded-review --strict` passed.
  - `npx --yes @fission-ai/openspec@1.6.0 validate --all --strict` passed all 14
    current change/specification targets.
  - `resources/check-governance-contracts.sh` passed managed-block identity,
    exact two-root distribution, stale-contract rejection, and focused semantic
    assertions.
  - Local Markdown-link resolution passed for every changed Markdown file.
  - Every changed file decoded as strict UTF-8; `git diff --check` passed.
- **Observed result:** The shared standard is canonical; owner skills contain
  concise consequences. No hidden session controller or user-facing isolation
  budget was introduced. Root `AGENTS.md` still matches
  `.openspec-kit/templates/agents-block.md`, and `.openspec-kit/distribution.txt`
  remains exactly `.agents/skills/` plus `.openspec-kit/`.
- **Limitation:** The new repository-source check script is not itself part of
  the declared distributable roots.

## AE-4 — Initiated change-layer meaning does not require roadmap mirroring

- **Method:** The focused contract check compares the canonical roadmap
  standard with Initiate, Update, Plan Review, Change Review, and installed-user
  orientation.
- **Observed result:** Before initiation, the roadmap item owns candidate
  meaning. After initiation, OpenSpec owns detailed outcome, requirements,
  design, tasks, documentation, evidence, and acceptance. The roadmap retains
  objective, item identity/link, sequence, dependencies, lifecycle status,
  inter-item boundaries, and later-item relationships. Detail refinement causes
  no roadmap write. A changed or uncertain roadmap-layer fact produces a
  Roadmap Develop recommendation and `update now` or `defer/skip`; deferral
  records standalone divergence, claims no fit, and applies no roadmap
  lifecycle effect.
- **Limitation:** Owner clarity about the before/after examples remains Human
  Acceptance 2.

## AE-5 — Plan corrections converge in one commit

- **Method:** The focused contract check asserts Operations, Initiate, Update,
  and Plan Review use the same amendment and fallback rules and rejects the
  stale finalize-before-Update instruction.
- **Observed result:** Successive corrections to one safe unpublished plan
  amend one governed working commit through stability. Publication, dependency,
  or verified amendment-safety failure preserves the predecessor and permits
  one explicitly linked consolidated successor for all remaining corrections;
  a commit-per-correction sequence is forbidden.
- **Real workflow observation:** The fresh-reader documentation-plan correction
  and its bounded Plan Review result consolidated into the one safe unpublished
  plan checkpoint `a6e7953`.

## Delta archive applicability

OpenSpec 1.6.0 strict validation passed. Direct heading/scenario comparison was
repeated for `governed-review`, `roadmap-development`, `plan-review`,
`change-review`, `change-initiation`, and `change-update`. Each `MODIFIED`
requirement explicitly replaces its affected provenance, coverage/mode,
roadmap-routing, or commit-convergence scenarios while retaining unaffected
eligibility, packet, rigor, Stage 2, records, correction, evidence, acceptance,
and stop behavior. `ADDED` requirements add human-entry and canonical-layer
rules without deleting accepted scenarios. No implicit archive removal was
found.

## Documentation fresh-reader

- **Rubric:** From a restricted packet, explain review-entry provenance;
  coverage/rigor/mode selection; explicit human isolation authority;
  post-initiation canonical ownership and now/defer routing; and one-commit
  plan-correction convergence. Report unclear, contradictory, duplicated, or
  non-executable guidance with exact evidence.
- **Packet:** The proposal evidence/acceptance section, design decisions, the
  three changed shared/orientation documents, and the five changed lifecycle
  skills. Accepted specs, history, implementation diff, and private reasoning
  were excluded.
- **Requested configuration:** Semantic profile `fresh-reader`; Codex mapping
  `gpt-5.6-terra`, low reasoning; read-only permission.
- **Actual configuration:** The semantic profile and requested mapping were
  supplied. The runtime did not expose an independently verifiable actual model
  selector, so actual-selector confirmation is unavailable.
- **Initial finding:** One medium documentation-planning defect: the stable plan
  did not explicitly schedule this packet/rubric/configuration/disposition
  record.
- **Disposition:** `accept`; bounded plan correction. `design.md` now contains
  the Documentation Plan and task 6.2 owns this durable record. Update and
  bounded Plan Review are recorded in `plan-review.md` and checkpointed at
  `a6e7953`.
- **Reader result:** No material inconsistency in the delivered semantic rules.
  The reader accurately recovered all five rubric results.
- **Fallback and limitations:** No fallback reader was used. The reader did not
  inspect tasks, tests, profile configuration, or the implementation diff, and
  could not verify the runtime selector independently.

## Requirement and task coverage

- **Governed review and review-owner deltas:** AE-1 and AE-2 cover provenance,
  four-value coverage, proportional classification, target-specific automatic
  behavior, the human exception, fail-closed dispatch, and complete Stage 2.
- **Initiation, update, roadmap, and plan-fit deltas:** AE-4 covers canonical
  ownership, no mirroring, now/defer choice, divergence, and prohibited roadmap
  effects.
- **Plan Review/Update convergence deltas:** AE-5 covers safe amendment and the
  single-successor fallback.
- **Tasks 1.1–1.2:** Baseline, OpenSpec 1.6.0, accepted counterparts, and archive
  applicability are recorded above.
- **Tasks 2.1–2.3:** The shared standard owns provenance and selection;
  Governance and the managed kernel required no edit after focused inspection.
- **Tasks 3.1–3.5:** All three review owners, installed orientation, Plan Review,
  Change Update, and Operations are aligned.
- **Tasks 4.1–4.4:** Roadmap ownership, Initiate, Update, Plan Review, shared
  review, and orientation state one canonical-layer rule. Governance required
  no edit and no roadmap path changed.
- **Tasks 5.1–5.6:** The executable focused contract check covers provenance,
  isolation authority, classification, canonical ownership, parity, forbidden
  machinery, and commit convergence.
- **Tasks 6.1–6.2:** Validation results and reader evidence are recorded here.

## Human Acceptance preparation

- **Human Acceptance 1:** Compare ordinary human entry, explicit isolated human
  entry, automatic planning Verification/higher-rigor entry, and automatic
  Change Review `new`/`effectively new` versus `bounded` delivery entry. Confirm
  the isolation behavior matches the intended distinction.
- **Human Acceptance 2:** Compare a plan-detail refinement that changes no
  roadmap-layer fact with a changed objective or future-sequence fact. Confirm
  the first remains only in OpenSpec and the second offers an unambiguous
  Roadmap Develop now/defer choice.

Both Human Acceptance labels remain pending. This record performs neither
lifecycle review nor Human Acceptance and grants no completion, archive, push,
publication, or deployment authority.

## Change Review return 1

- **Stage 1 result:** Four material findings; see `findings.md`. The requested
  `stage-1-reviewer` profile was read-only with Codex `gpt-5.6-sol`/medium;
  actual selector confirmation was unavailable.
- **Invalidated evidence:** AE-1, AE-3, AE-4, AE-5, the archive-applicability
  claim, and task completion for the affected planning, implementation, check,
  and validation work.
- **Preserved evidence:** Strict OpenSpec validation, UTF-8, whitespace,
  managed-block identity, distribution-boundary identity, and the fresh-reader
  discovery/plan-correction history remain factual but do not prove acceptance
  readiness.
- **Route:** Accepted plan corrections through Change Update and Plan Review,
  followed by exact Execute remediation and bounded Change Review.

## Delivery remediation 1

- **Plan checkpoint:** `a6e7953` explicitly replaces every contradictory
  accepted requirement identified by Review Finding 1 and corrects Findings 2
  and 4 at the plan layer.
- **Focused scenario evidence:** `resources/check-governance-contracts.sh` now
  asserts the human-default/explicit-exception relationship, owner-specific
  Feedback/Direction/comment/direct-entry and automatic coverage branches,
  every canonical roadmap-layer trigger, explicit replacement delta headings,
  and the one-commit convergence rule. Two negative canaries prove the check
  rejects a human-default inversion and an omitted roadmap dependency.
- **Archive applicability:** Direct counterpart comparison now covers the
  previously missed accepted requirements. Their complete affected scenario
  sets appear under explicit `MODIFIED` headings; unchanged eligibility,
  records, Stage 2, correction, override, and stop behavior remains present.
  The earlier unsafe claim is superseded by this corrected comparison.
- **Validation:** `bash -n resources/check-governance-contracts.sh`, the focused
  script itself, strict validation for the change, strict validation for all 14
  current targets, strict UTF-8 decoding, and `git diff --check` pass.

### Remediation fresh-reader

- **Packet/rubric:** Corrected Initiate and Update skills/deltas, the canonical
  roadmap standard, and design decisions 1, 6, and 7; explain every roadmap-
  layer fact, now/defer behavior, standalone restrictions, mechanical
  transitions, and planning-versus-delivery automatic isolation.
- **Requested/actual:** Requested semantic profile `fresh-reader`, Codex
  `gpt-5.6-terra`/low, read-only. The runtime again did not expose independently
  verifiable actual selector values; no fallback was used.
- **Result:** No material ambiguity or contradiction. The reader recovered all
  canonical layers, triggers, deferred prohibitions, separate mechanical
  transition rule, and target-specific automatic isolation behavior.
- **Limitation:** The packet was intentionally restricted and did not include
  the implementation diff or contract script.

## Change Review return 2

- **Preflight:** Automatic bounded remediation from the final Execute working
  tree; context-integrated Stage 1, with no additional reviewer dispatch.
- **Completeness:** 22/22 tasks complete and every delta requirement mapped to
  delivered shared/owner contracts or plan-only archive behavior.
- **Correctness:** AE-1 through AE-5 pass after remediation. Direct counterpart
  comparison confirms the explicit replacement deltas cover the accepted
  conflict surfaces and preserve unaffected scenarios.
- **Coherence:** The shared review standard remains canonical; owner skills
  state target-specific consequences; Initiate/Update and roadmap ownership
  agree; plan corrections use the documented amendment/successor boundary.
- **Validation:** Focused contracts and negative canaries pass; OpenSpec 1.6.0
  strict validation passes the change and all 14 current targets; task status
  is `all_done`; link, UTF-8, whitespace, exact-scope, managed-block, and
  distribution checks pass.
- **Disposition:** Stable reviewed delivery with no unresolved automated proof
  gap. Human Acceptance 1 and 2 remain explicitly pending.

## Owner-directed ownership correction

- **Claim:** Change Initiate and Change Update neither discover nor disposition
  roadmap consequences. Plan Review Stage 1 alone compares every complete
  roadmap-linked plan and trace with all canonical roadmap-layer facts. Stage 2
  alone classifies the finding, recommends Roadmap Develop, obtains update-now
  or defer/skip Direction, and routes the result.
- **Implementation:** The shared review standard, Plan Review skill, Initiate
  skill, Update skill, and installed-user README state that split. Update's
  roadmap-taxonomy consult was removed because its correction packet is already
  dispositioned.
- **Focused proof:** `resources/check-governance-contracts.sh` requires the sole-
  detector and sole-disposition-owner text, requires all roadmap-layer factors
  in Plan Review, rejects recommendation/discovery behavior in Initiate and
  Update, and includes a canary that injects a Change Update recommendation and
  proves the check fails.
- **Fresh-reader:** Requested `fresh-reader`, Codex `gpt-5.6-terra`/low,
  read-only. Actual selector metadata was unavailable; no fallback was used.
  The reader found no material issue and accurately recovered the full
  ownership and routing sequence. The packet excluded unrelated Governance and
  Change Review content and no workflow simulation was run.

## Change Review return 3

- **Preflight:** Automatic `bounded` correction against reviewed plan
  `b572522`; context-integrated Stage 1 and no reviewer dispatch.
- **Observed result:** The implementation and deltas have one discovery owner
  (Plan Review Stage 1) and one disposition owner (Stage 2). Mutation workflows
  only supply or apply qualified artifacts and traces.
- **Validation:** Ownership contracts and negative canary pass; OpenSpec 1.6.0
  strict validation passes all 14 targets; Apply reports 22/22; fresh-reader,
  local links, UTF-8, whitespace, managed-block, and distribution checks pass.
- **Disposition:** Stable reviewed delivery. Automated Evidence remains
  complete within recorded limitations; Human Acceptance remains pending.

## Canonical shared-procedure correction

- **Canonical owner:** `.openspec-kit/standards/review-and-response.md` contains
  the complete executable procedure: Stage 1 alignment factors and issue
  output; Stage 2 full response-impact assessment including roadmap impact;
  classification, recommendation, owner choice, authority, and routing.
- **Consumers:** Initiate and Update only state their artifact/trace roles and
  assessment prohibition. Plan Review links the shared procedure and states
  concise Stage 1 and Stage 2 consequences. README remains orientation only.
- **Focused proof:** The contract script requires every detailed roadmap-layer
  factor and impact-assessment phrase in the shared standard, requires high-
  level shared-standard references in skills, rejects mutation-workflow
  assessment/recommendation behavior, and retains the injected recommendation
  canary.
- **Fresh-reader:** Requested `fresh-reader`, Codex `gpt-5.6-terra`/low,
  read-only; actual selector metadata was unavailable. The reader found the
  standard complete, the skills actionable, and no duplicated or contradictory
  detailed algorithm. No fallback was used.

## Change Review return 4

- **Preflight:** Automatic bounded correction against plan `62689ca`;
  context-integrated Stage 1 with no reviewer dispatch.
- **Completeness and coherence:** The shared standard owns the full executable
  procedure; skills contain only role-level consequences and links; orientation
  is concise; all 22 tasks are complete.
- **Correctness:** Stage 1 identifies current alignment issues. Stage 2 assesses
  each proposed response's complete impact, including roadmap impact, and owns
  disposition, recommendation, owner choice, authority, and route. Initiate and
  Update perform neither assessment.
- **Validation:** Focused contracts/canaries pass; OpenSpec 1.6.0 strict
  validation passes all 14 targets; fresh-reader, UTF-8, whitespace,
  managed-block, distribution, and exact-scope checks pass.
- **Disposition:** Stable reviewed delivery; Human Acceptance remains pending.

## Human Acceptance results

### Human Acceptance 1 — accepted

- **Owner decision:** Accepted in the guided post-review walkthrough.
- **Accepted result:** Ordinary human review remains context-integrated unless
  that invocation explicitly requests isolated/fresh/sub-agent review;
  automatic planning Verification remains context-integrated; qualifying
  higher-rigor automatic planning and `new`/`effectively new` automatic
  delivery may isolate; bounded delivery corrections remain context-integrated;
  isolation grants review-only authority.

### Human Acceptance 2 — accepted

- **Owner decision:** Accepted in the guided post-review walkthrough.
- **Accepted result:** OpenSpec owns detailed change-layer meaning after
  initiation; the roadmap retains roadmap-layer truth; Initiate and Update do
  not assess roadmap consequences; Plan Review Stage 1 identifies current
  alignment issues; Stage 2 assesses each proposed response's complete impact,
  including roadmap impact, and owns recommendation, owner choice, authority,
  and routing. The full procedure is canonical in the shared review standard
  and skills reference it at a high level.

Both Human Acceptance labels have valid terminal results. The owner also
explicitly directed Change Complete. No acceptance limitation or outstanding
decision remains.

## Change Complete

- **Approval:** The owner explicitly accepted Human Acceptance 1 and 2 and
  directed completion.
- **Accepted-spec synchronization:** OpenSpec's guarded archive sync first
  stopped without mutation because the `change-review` delta omitted two
  unaffected accepted scenarios. The agent-driven intelligent merge then
  synchronized `change-initiation`, `change-review`, `change-update`,
  `governed-review`, `plan-review`, and `roadmap-development`, preserving
  unaffected accepted requirements and scenarios. No requirement migration,
  removal, rename, or capability deletion applied.
- **Archive:** The standalone change moved to
  `openspec/changes/archive/2026-08-06-restore-user-triggered-bounded-review/`
  with all artifacts and 22/22 tasks complete.
- **Roadmap effect:** Not applicable. This change is explicitly standalone and
  has no governing roadmap item, roadmap synchronization, lifecycle effect, or
  successor action.
- **Link result:** The active change contained no supported Markdown link or
  image destinations, so no archive rewrite was required.
- **Validation support:** The focused governance contract check now reads the
  synchronized accepted specifications instead of the retired active-delta
  path.
