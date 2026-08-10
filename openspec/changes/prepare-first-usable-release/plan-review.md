# Plan Review — prepare-first-usable-release

## Review entry and checkpoint

- **Run:** `plan-review-prepare-first-usable-release-2026-08-10`.
- **Entry provenance:** `automatic` handoff from Change Initiate after its first
  complete plan.
- **Target:** The complete `spec-driven` plan for
  `prepare-first-usable-release`, linked to item 11 of the OpenSpec Governance
  Kit v1 roadmap.
- **Immutable run base:**
  `61b07a467bb84d7427c14e3a53d6859fffd94850`.
- **Working commit and review target:**
  `51ce7f4d801e6b3f59c5c7ee54ed8aff4747ad71`, an unpublished clean
  `initiate:` commit whose only changed paths are the twelve files initially
  created under `openspec/changes/prepare-first-usable-release/`.
- **Prior plan review baseline:** None. This is the first complete plan for the
  target.
- **Roadmap relationship:** Roadmap-driven; item 11 is the sole Ready next item
  and records items 1–10 plus the authorized abandonment of
  `strengthen-project-exploration` as closed dependencies.
- **Evidence dependencies:** The canonical roadmap and current review record;
  accepted specifications; current package, bootstrap, distribution,
  compatibility, documentation, and test surfaces; OpenSpec 1.8.0 structured
  behavior; and the immutable Git base and working commit.
- **Overlap:** No unrelated dirt or concurrent write overlaps the plan or its
  evidence dependencies. The worktree was clean at Preflight and remained
  clean through Stage 1.

## Preflight classification

### Coverage

**Result: `new`.** The target has no prior independently reviewed plan. The
complete plan adds a proposal, design, 31 delivery/evidence-preparation tasks,
and eight delta capability paths containing 15 ADDED requirements.

Factor evidence:

- **Scope:** Exact at the planning layer: all changed paths are below the
  schema-reported change root. The plan affects several downstream kit,
  project-documentation, roadmap-review-history, and test surfaces during
  later delivery.
- **Risk:** Consequential but local at planning time. The intended delivery
  affects governance routing, review behavior, privacy, package admission,
  distribution identity, and release evidence.
- **Complexity:** Several interacting contracts and proof stages must compose
  through one execution without changing accepted lifecycle architecture.
- **Uncertainty:** Material alternatives exist for evidence placement,
  roadmap-review history maintenance, release validation, package checkpoint
  ordering, and the split between deterministic and owner-observed proof.
- **Reversibility:** The unpublished plan commit is locally reversible. The
  later release and governance claims would be costly to correct after
  publication, which remains out of scope.
- **Invalidated prior claims:** No prior plan proof exists. Accepted
  installation, upgrade, review, and lifecycle claims are intended to remain
  stable unless delivery changes one of their assumptions.
- **Direct provability:** Strict OpenSpec structure is directly provable;
  semantic sufficiency, user-visible workflow judgment, and final package
  identity require the planned representative evidence and human acceptance.

### Rigor and Stage 1 mode

**Rigor: `Deep challenge`.** The plan makes consequential interacting product
contracts, includes several credible implementation and proof approaches, and
must reconcile a self-referential package/evidence checkpoint sequence.

Automatic entry plus `new` coverage and Deep rigor selected one isolated,
read-only Stage 1. Deep review also composed installed OpenSpec Explore as a
read-only probe of premises, counterexamples, alternatives, coupling, and
reversibility.

### Isolated reviewer record

- **Profile:** `stage-1-reviewer`.
- **Harness:** Codex internal subagent, one-shot and read-only.
- **Producer:** Actual current configuration resolved by
  `codex-current-config.mjs` as `gpt-5.6-sol`, medium reasoning.
- **Selected/requested reviewer:** `gpt-5.6-sol`, high reasoning, from the
  authoritative Sol-medium profile row.
- **Actual reviewer configuration:** Not exposed to the reviewer; unavailable.
- **Override/escalation:** None.
- **Fallback:** None.
- **Limitations:** The reviewer inspected repository evidence but did not write
  files, run an external harness, or perform delivery. Explore was performed in
  the presiding context and wrote nothing.

## Specification and artifact checks

- OpenSpec 1.8.0 reports `isPlanningComplete: true` and every schema-reported
  proposal, nested specification, design, and tasks path as `done`.
- `.openspec.yaml` does not set `skip_specs`; this is correct because accepted
  and new behavior contracts change.
- `openspec show prepare-first-usable-release --json --deltas-only` reports 15
  `ADDED` requirements across the eight proposal capability paths. There are no
  MODIFIED, REMOVED, or RENAMED operations.
- Archive applicability therefore has no accepted scenario-replacement set to
  compare. No accepted scenario can be lost through an incomplete MODIFIED
  block. Stage 1 separately identified one redundant ADDED governed-review
  requirement as a protected-meaning and scope defect.
- Strict validation passes the change, all accepted specifications, and the
  full active set. Those checks do not establish semantic plan stability.
- The proposal records the roadmap objective, item, dependencies, primary
  proof, acceptance pointer, future boundary, and canonical-layer transition.
  Finding 1 identifies its conflict with the unperformed mechanical roadmap
  transition.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: The roadmap's required initiation transition is missing

- **Source:** Isolated Stage 1 independent inspection.
- **Claim and evidence:** The plan is complete and roadmap-linked, but item 11
  remains `Ready` and the roadmap's next action still invokes Change Initiate.
  Accepted `change-initiation` requirements state that a qualified Ready item
  becomes Active and its apply-ready pointer names Change Execute. The working
  commit changed only the change directory.
- **Affected surfaces and consequences:** Canonical roadmap lifecycle status
  and next-action pointer, proposal trace, execution eligibility, authority,
  checkpoint, and roadmap-fit claim. The objective, item identity, sequence,
  dependencies, boundaries, and outcome do not need to change.
- **Assessment:** Verified high-confidence roadmap-layer defect. The correction
  is mechanically exact but changes roadmap-layer status and pointer facts.
- **Response class:** `strategic correction` under the roadmap-impact taxonomy
  because lifecycle status and the next-action relationship are roadmap-owned;
  this classification does not imply a change to strategy.
- **Disposition:** `accept`; the owner selected `update now` on 2026-08-10.
- **Recommendation:** `update now`. Route the exact mechanical transition
  through Roadmap Develop, then apply the consolidated plan corrections below
  through Change Update and return to Plan Review. The alternative is
  `defer/skip`, which must remove the current roadmap-fit claim, treat the
  change as standalone, and apply no roadmap lifecycle effect.
- **Owner decision:** `update now`. Apply the exact mechanical item-11
  activation and Change Execute pointer through Roadmap Develop, then return
  the consolidated Findings 2–10 packet through Change Update and Plan Review.
- **Status:** Routed to Roadmap Develop; plan stability remains blocked until
  the roadmap correction and consolidated plan correction both pass review.

### Review Finding 2: The evidence and acceptance plan violates its artifact contract

- **Source:** Isolated Stage 1 and presiding Explore, independently confirmed.
- **Claim and evidence:** `proposal.md` only points to abbreviated `AE-01` and
  `HA-01` bullets in `design.md`. The testing standard requires every proposal
  to contain readable sections labeled `Automated Evidence <number>: <claim>`
  and `Human Acceptance <number>: <claim>`. Human Acceptance entries must state
  observation or decision, expected result, and timing; Plan Review also needs
  stable identity and feasible method.
- **Affected surfaces and consequences:** Proposal, design cross-references,
  tasks, evidence ledger identity, acceptance preview, documentation plan
  proof references, validation, and Change Review handoff.
- **Assessment:** Verified high-confidence plan defect. Strict OpenSpec
  validation does not enforce the project-owned artifact rule.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Put the complete Evidence and Acceptance Plan in
  `proposal.md` with full stable labels and explicit methods, expected results,
  timing, actors, stable checkpoint inputs, and limitations. Replace
  abbreviations throughout design and tasks without duplicating the plan.
- **Authority and route:** Covered coherent planning correction; Change Update
  after Finding 1's roadmap decision.
- **Status:** Queued.

### Review Finding 3: Review hardening reopens accepted behavior

- **Source:** Isolated Stage 1 protected-meaning and simpler-alternative
  challenge.
- **Claim and evidence:** The governed-review delta and task 3.1 re-add
  complete-pass batching, consolidated correction return, and bounded
  introduced-defect follow-up. Accepted governed-review requirements already
  own these behaviors, while roadmap item 11 says to preserve them unchanged
  and add only the missing nonpromotion rule.
- **Affected surfaces and consequences:** Governed-review delta, review design,
  shared review standard, workflow instructions, fixtures, accepted review
  meaning, maintenance duplication, and roadmap alignment.
- **Assessment:** Verified high-confidence scope defect. The duplicate wording
  is broadly compatible but creates unnecessary normative ownership and drift
  risk.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Narrow new governed-review behavior and delivery
  work to explicit nonpromotion and authorized later-opportunity preservation.
  Treat existing batching and correction-cycle behavior only as preserved
  regression claims in the evidence plan.
- **Authority and route:** Covered minimum-sufficiency correction through
  Change Update after Finding 1.
- **Status:** Queued.

### Review Finding 4: Roadmap-history requirements lack an ongoing owner procedure

- **Source:** Isolated Stage 1 requirement-to-task trace.
- **Claim and evidence:** The delta says Roadmap Develop SHALL keep future
  active records bounded and archive closed episodes, but design and tasks only
  perform a one-time migration. No task updates the Roadmap Develop workflow or
  shared procedure that must implement future closures.
- **Affected surfaces and consequences:** Roadmap-development delta,
  `osgk-roadmap-develop`, operations/documentation guidance, current history
  migration, future review maintainability, fixtures, and distribution.
- **Assessment:** Verified high-confidence completeness defect. A one-time move
  cannot satisfy the durable capability described by the requirement.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Retain the roadmap-required durable behavior and
  add the smallest Roadmap Develop close/archive procedure, documentation
  action, and focused future-episode proof. Do not generalize beyond
  roadmap-review history or create context infrastructure.
- **Authority and route:** Covered by item 11 and Change Update after Finding 1.
- **Status:** Queued.

### Review Finding 5: Package checkpoint and evidence ordering is not executable

- **Source:** Isolated Stage 1 architecture and recovery challenge.
- **Claim and evidence:** Tasks first run and record evidence, then require a
  clean committed HEAD for the packer. The packer binds its package to that
  HEAD/tree, while subsequent evidence/review writes produce another commit.
  The plan does not distinguish the source-ready package commit, evidence
  checkpoint, accepted completion checkpoint, and later tag/rebuild identity.
- **Affected surfaces and consequences:** Design, tasks, package identity,
  immutable-source claim, evidence ledger, operations checkpoint, dependency
  and amendment safety, failure replacement, later release action, and
  rollback.
- **Assessment:** Verified high-confidence executability defect.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Define an exact Operations-compatible sequence and
  names for the source-ready package checkpoint, package-bound source identity,
  later evidence/review checkpoint, and eventual accepted/taggable identity.
  State whether package dependence prevents amendment, which later action must
  rebuild or revalidate from the accepted commit, and how failed candidate
  evidence is replaced without stale claims. Reorder tasks and recovery rules.
- **Authority and route:** Covered planning correction through Change Update
  after Finding 1.
- **Status:** Queued.

### Review Finding 6: The primary scenario conflates automation and owner judgment

- **Source:** Isolated Stage 1 evidence-feasibility challenge.
- **Claim and evidence:** The ninth automated label combines installation,
  Roadmap Develop, Change Initiate, Plan Review, an informed owner bypass
  decision, consolidated review, operation, and reporting, while Human
  Acceptance 1 assigns the owner essentially the same cross-workflow
  observation. Actor, authority, harness, intermediate checkpoints, safe
  alternatives, and deterministic-versus-human boundaries are unresolved.
- **Affected surfaces and consequences:** Primary real-use evidence, owner
  authority, reproducibility, intermediate project/checkpoint state, acceptance
  coverage, privacy, cleanup, and failure recovery.
- **Assessment:** Verified medium-high-confidence proof-design defect.
  Automation cannot replace judgment about approval control or usability.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Split deterministic package/install/structure
  fixtures from the owner-involved real workflow observation. For the latter,
  define actor, authority source, environment, intermediate checkpoints,
  expected results, safe alternatives, cleanup, limitations, and exact Human
  Acceptance ownership.
- **Authority and route:** Covered planning correction through Change Update
  after Finding 1.
- **Status:** Queued.

### Review Finding 7: Improvement-report write authority is inconsistent

- **Source:** Isolated Stage 1 security, privacy, and external-effect
  challenge.
- **Claim and evidence:** The specification and tasks require copyable returned
  content and no repository write, while design decision 5 permits a write at
  an unspecified user-selected report destination. A destination inside either
  repository would violate the normative no-mutation boundary.
- **Affected surfaces and consequences:** Improvement-report design,
  documentation, fixtures, filesystem permission, project and kit safety,
  failure behavior, and privacy.
- **Assessment:** Verified high-confidence internal contradiction.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Make the supported route return copyable content
  without filesystem mutation. Any later write, including an optional report
  file or issue, requires separately qualified authority and is not part of
  this capability.
- **Authority and route:** Covered planning correction through Change Update
  after Finding 1.
- **Status:** Queued.

### Review Finding 8: New documentation lacks the required fresh-reader check

- **Source:** Presiding read-only Explore, confirmed against the documentation
  standard.
- **Claim and evidence:** The plan adds a new improvement-reporting guide and
  materially rewrites routing, review, operation, and release guidance, but no
  documentation-plan entry or task applies the required fresh-reader rubric.
  Automated link/style checks and Human Acceptance are not the separate
  editorial evidence required for every new or materially rewritten passage.
- **Affected surfaces and consequences:** Documentation plan, execution tasks,
  evidence packet, improvement-report usability, agent routing clarity,
  independent reader profile, and Change Review proof.
- **Assessment:** Verified high-confidence documentation-evidence omission.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Add one or more restricted fresh-reader packets at
  the smallest coherent passage boundaries, use the `fresh-reader` semantic
  profile and required representative compatible/incompatible requests for
  routing procedures, record advisory comments and dispositions, and trace the
  check into the documentation and evidence plans and tasks.
- **Authority and route:** Covered planning correction through Change Update
  after Finding 1.
- **Status:** Queued.

### Review Finding 9: Release-readiness implementation remains an unresolved choice

- **Source:** Presiding read-only Explore and plan-coherence inspection.
- **Claim and evidence:** Design decision 8 says implementation will add a
  focused source check, the documentation plan says a maintainer guide is added
  only if existing orientation cannot hold the commands, and task 8.1 permits
  either a source check or a documented composed command path. These options
  have different source, maintenance, and proof effects, but the complete plan
  leaves the choice to delivery.
- **Affected surfaces and consequences:** Design, documentation plan, tasks,
  release-readiness implementation, source checks, entry-point discovery,
  evidence identity, maintenance, and release-automation boundary.
- **Assessment:** Verified high-confidence unresolved plan decision.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Select the smallest exact route now. The review
  recommendation is a source-maintainer `docs/release-readiness.md` with exact
  composed commands plus focused deterministic assertions in existing or
  clearly named tests, and no new production release orchestration script.
- **Authority and route:** Covered planning correction through Change Update
  after Finding 1.
- **Status:** Queued.

### Review Finding 10: Finance evidence reuse is weaker than the roadmap

- **Source:** Presiding read-only Explore roadmap-alignment check.
- **Claim and evidence:** Roadmap item 11 says to reuse accepted Finance
  installation and recognized-current upgrade evidence unless this change
  invalidates a supporting claim. The release-readiness delta says evidence
  MAY be reused, although design and tasks already require claim mapping and
  repeating only invalidated proof.
- **Affected surfaces and consequences:** Release-readiness delta, primary
  evidence scope, external/real-target risk, time, roadmap alignment, and
  acceptance limitations.
- **Assessment:** Verified high-confidence requirement-strength mismatch.
- **Response class:** `plan correction`.
- **Disposition:** `accept`.
- **Governing correction:** Require reuse when the prior claim and assumptions
  remain valid, and repeat only evidence invalidated by this delivery.
- **Authority and route:** Covered plan correction through Change Update after
  Finding 1.
- **Status:** Queued.

## Evidence and acceptance preview

The current labels do not pass the preview gate because Finding 2 invalidates
their location and identity, Finding 6 invalidates the deterministic-versus-
human split for the primary scenario, and Finding 8 identifies missing fresh-
reader evidence.

Subject to the queued corrections:

- strict OpenSpec, doctrine/admission, review, operational-boundary,
  improvement-reporting, history-preservation, source/distribution,
  package-identity, and disposable-install claims are material and
  proportionate;
- package and final accepted identities require the corrected checkpoint
  sequence from Finding 5;
- owner observations must state timing after independent Change Review and
  before acceptance, preserve exact candidate/delivery identity, and include
  safe alternatives;
- documentation fresh-reader evidence remains separate from lifecycle Stage 1
  and Human Acceptance; and
- Finance proof may be delegated only with its accepted source/result and a
  direct changed-claim analysis.

No Human Acceptance has been requested, observed, or inferred during Plan
Review.

## Validation and current result

- `node .openspec-kit/bin/openspec-preflight.mjs --change prepare-first-usable-release`
  passed with OpenSpec 1.8.0, healthy Doctor state, `spec-driven` schema, and
  matching package templates.
- `openspec status --change prepare-first-usable-release --json` reports the
  complete schema graph and exact nested paths.
- `openspec validate prepare-first-usable-release --strict --json` passes.
- Strict accepted-spec and full-active-set validation pass.
- `git diff --check` passed before the Initiate checkpoint. The review-record
  checkpoint will repeat it.
- A read-only source-suite probe confirmed the present package code still
  passes `add-toolkit-upgrade` into existing-change preflight; the roadmap's
  recorded four bootstrap failures remain the exact delivery target. No source
  implementation was changed or credited as delivery evidence.

**Current result:** The plan is not stable. On 2026-08-10 the owner selected
`update now`. Review Finding 1 is routed to Roadmap Develop for the exact
mechanical item-11 activation and Change Execute pointer. Review Findings 2–10
remain one consolidated Change Update packet after the roadmap correction;
none authorizes implementation.
