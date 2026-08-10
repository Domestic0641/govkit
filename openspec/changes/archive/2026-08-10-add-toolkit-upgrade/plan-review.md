# Plan Review

## Initial first-plan review

- **Run:** `add-toolkit-upgrade-initial-plan-review-2026-08-09`.
- **Entry provenance:** `automatic` from Change Initiate's frozen first-plan
  handoff.
- **Roadmap relationship:** OpenSpec Governance Kit V1 item 10. The owner
  directed the change to combine upgrade with local-only target support,
  generic worktree selection, and exact-command quickstart pathways after the
  roadmap made upgrade Ready.
- **Immutable base:** `a8c7fc8652b6bfa6b0933679f735f2676bac66b7`.
- **Working plan:** `d961d733f1cd6d1532a55a254c002b20cb896990`,
  tree `dd37fab22bc2079bd0f90fa563fc58e30d5df8af`.
- **Changed paths:** `.openspec.yaml`, proposal, design, tasks, new
  `toolkit-upgrade` delta, and modified `toolkit-installation` delta under
  `openspec/changes/add-toolkit-upgrade/`.
- **Review baseline:** None. This is the first independently reviewed complete
  plan for the change.

## Preflight

- **Eligibility:** Structured preflight passed with exact
  `@fission-ai/openspec@1.8.0`, healthy Doctor, package `spec-driven` schema,
  and package templates. Status reports every schema artifact done,
  `isPlanningComplete: true`, repository-local action context, and exact full
  capability paths `toolkit-installation` and `toolkit-upgrade`.
- **Specification classification:** `skip_specs` is absent, correctly. The
  plan changes accepted installation behavior and adds upgrade behavior, and
  both schema-reported delta paths exist.
- **Archive applicability:** `openspec show add-toolkit-upgrade --json
  --deltas-only` reports 13 deltas. Direct comparison found every accepted
  scenario retained in all four modified installation requirements; the new
  local-only, later-remote, and command-first scenarios are additive. Strict
  validation passes.
- **Overlap:** `strengthen-project-exploration` is separately complete,
  unexecuted, and currently strict-invalid after accepted specification drift.
  It overlaps distributed workflow inventory but not these plan paths. The
  upgrade plan sequences upgrade first and requires later exploration
  requalification; no concurrent execution is permitted.
- **Coverage:** `new`. No earlier Plan Review baseline exists.
- **Rigor:** `Adversarial premise review`. The plan changes accepted target
  identity and worktree contracts, introduces broad but gated inspection,
  migrates current/damaged/legacy state, and anticipates real external target
  writes and recovery. Scope alternatives and difficult-to-reverse privacy or
  preservation errors require premise challenge.
- **Mode:** Automatic, new, higher-rigor Plan Review uses one isolated
  read-only Stage 1 with read-only Explore.
- **Profile:** `stage-1-reviewer`; Codex harness. Current configuration helper
  recovered Producer `gpt-5.6-sol` with medium reasoning. The profile selected,
  requested, and ran `gpt-5.6-sol` with high reasoning. No override or fallback
  was used. The reviewer received only the frozen plan and directly necessary
  roadmap, accepted contract, implementation, test, documentation, installation
  evidence, and overlap surfaces; it wrote nothing and terminated after one
  advisory packet.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: Combined scope is missing from canonical roadmap meaning

- **Source and severity:** Isolated Stage 1; high.
- **Finding:** Local-only installation, generic worktree selection, and two
  installation quickstarts materially extend completed installation behavior,
  while roadmap item 10 still describes upgrade only. The proposal acknowledges
  the extension but cannot itself change roadmap item identity or boundary.
- **Evidence and impact:** The change modifies accepted `toolkit-installation`
  requirements and adds installation real-use evidence. This affects roadmap
  item outcome, boundary, proof, current status, and next action; it does not
  change item order or the accepted installation result.
- **Stage 2 assessment:** Verified. The response is a `strategic correction`
  with a roadmap-layer effect. The owner already chose the governing response
  by directing, “go ahead and package this with the next roadmap item,” after
  clarifying that the first pathway must create a local repository without
  GitHub and every pathway needs exact terminal commands. That is an exact
  `update now` choice for the combined result, not a defer/skip choice.
- **Disposition and route:** `accept`. Finalize this Plan Review checkpoint,
  route Roadmap Develop to make item 10 Active and include the shared
  installation/usability correction in its outcome, boundaries, proof, and
  next action, then route Change Update for Findings 2–9 and roadmap alignment.
  Return the corrected plan to Plan Review. No roadmap mutation occurs in Plan
  Review.

### Review Finding 2: Metadata inventory universe is inconsistent

- **Source and severity:** Isolated Stage 1; high.
- **Finding:** The roadmap requires complete repository path/type/status
  inventory, but the delta appears to exclude dependency, cache, and product
  subtrees from metadata enumeration as well as content reads.
- **Stage 2 assessment:** Verified. This could hide governance-related
  candidates and weaken the claimed complete sweep.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  require content-free metadata for every non-Git entry. It may collapse an
  excluded subtree to an explicit root entry only when the plan explains the
  exclusion and blocks apply if relevance cannot be ruled out. Content bytes,
  excerpts, and hashes remain separately gated.

### Review Finding 3: Semantic candidate completeness is not mechanically provable

- **Source and severity:** Isolated Stage 1; high.
- **Finding:** Agent judgment decides plausibility, but the helper is asked to
  reject any semantically plausible omission without a deterministic universe
  of search results and explanations.
- **Stage 2 assessment:** Verified. Structural completeness and semantic
  completeness are different claims.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  bind exhaustive inventory and approved search-result indexes, define
  traversal/link/binary/encoding/search semantics, require a candidate or
  exclusion explanation for every match and governance-adjacent inventory
  entry, let the helper prove structural closure, and assign semantic adequacy
  to independent review plus owner-visible limitations.

### Review Finding 4: Private packet lifecycle is unspecified

- **Source and severity:** Isolated Stage 1; high.
- **Finding:** Inspection and execution packets may contain private roots,
  observations, hashes, merge bytes, or plans, but the design constrains only
  the public projection, not temporary storage, arguments, output, errors,
  retention, or cleanup.
- **Stage 2 assessment:** Verified. This is a current privacy and failure-path
  contract, not an implementation detail.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  prefer memory/stdin, otherwise require an identity-bound owned temporary
  root with restrictive permissions, no secret-bearing argv or public output,
  redacted errors, no source/target packet writes, explicit retain/cleanup
  rules, no-follow identity checks, and leakage/failure tests.

### Review Finding 5: Finance worktree topology is underspecified

- **Source and severity:** Isolated Stage 1; high.
- **Finding:** Finance already has an original checkout, retained installation
  worktree/branch, dashboard commits, and shared common Git state. A new upgrade
  worktree changes refs and registrations, but the plan models only one primary
  checkout.
- **Stage 2 assessment:** Verified from accepted installation evidence. Current
  Finance state still requires fresh authorized inspection during execution.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  bind the then-current installed-worktree baseline, original checkout, all
  existing worktrees/registrations, common Git directory, and sole approved new
  ref/registration effects, with before/after HEAD, branch, index, status,
  configuration, and byte proof for every existing checkout.

### Review Finding 6: Schema compatibility and replay are incomplete

- **Source and severity:** Isolated Stage 1; medium.
- **Finding:** The plan mentions v1 read-only interpretation and v2 emission
  without defining accepted inputs, unapplied-plan replay, malformed/unsupported
  versions, predecessor identity, or recovery behavior.
- **Stage 2 assessment:** Verified. A small explicit compatibility table is
  necessary for the versions this change directly consumes; it is not the
  rejected generic legacy compatibility matrix.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  specify each supported v1/v2 input and operation, fail-closed unsupported or
  malformed versions, predecessor-public-identity derivation, and recovery.

### Review Finding 7: Arbitrary branch names may leak through public plans

- **Source and severity:** Isolated Stage 1; medium.
- **Finding:** General caller-selected branch names can contain private project,
  incident, customer, or user terms, yet the design makes them durable public
  plan data.
- **Stage 2 assessment:** Verified. Exact branch effects are needed for private
  replay and approval but not portable public identity.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  keep arbitrary ref names private by default, expose only an allowlisted safe
  operation marker publicly, require any intentional ref disclosure explicitly,
  and test sensitive-looking names.

### Review Finding 8: Quickstart safety and evidence do not converge

- **Source and severity:** Isolated Stage 1; medium.
- **Finding:** `mkdir -p` plus `printf > README.md` may overwrite an existing
  directory, and automated evidence claims full command/assessment/apply trials
  while the documentation task stops at safe assessment and routes later
  approvals through an interactive agent.
- **Stage 2 assessment:** Verified. The quickstart must fail closed and its
  evidence must distinguish shell execution, helper mechanics, and human/agent
  comprehension.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  require a demonstrably absent new-project target (or an explicit empty-root
  check), avoid global Git identity changes, test shell setup blocks directly,
  test assessment/apply through disposable helper integration, and use
  fresh-reader/Human Acceptance for prompts and approval behavior.

### Review Finding 9: Upgrade documentation location is deferred

- **Source and severity:** Isolated Stage 1; medium.
- **Finding:** The documentation plan says upgrade detail may be a quickstart
  section or a separate guide, so ownership, links, and proof are not exact.
- **Stage 2 assessment:** Verified against the documentation planning standard.
- **Disposition and route:** `accept` as a plan correction. Change Update must
  name `.openspec-kit/docs/toolkit-upgrade.md` as the complete upgrade guide,
  keep `.openspec-kit/docs/getting-started.md` as the three-path quickstart, and
  specify all entry links and fresh-reader packets.

## Acceptance preview and current result

- **Automated Evidence 1–2:** Directionally necessary but not yet feasible as
  written until Findings 2–7 define inventory, completeness, packet privacy,
  topology, schema, and ref-disclosure contracts.
- **Automated Evidence 3:** Necessary, but Finding 8 must split shell command,
  helper integration, and comprehension evidence honestly.
- **Automated Evidence 4:** Correctly requires separate target and later
  product authority. Finding 5 must make Finance topology proof complete before
  the real path is feasible.
- **Automated Evidence 5:** Appropriate after corrected plan scope. Repository-
  wide strict validation will continue to report the unrelated stale
  `strengthen-project-exploration` plan unless its owner corrects it; this
  change must not claim that separate result.
- **Human Acceptance 1–3:** Claims and timing are useful, but their exact
  observations must be updated after the documentation and evidence corrections.
  No acceptance is requested or inferred in Plan Review.
- **Current result:** `Correction required`. The plan is complete and
  structurally valid but not stable or execution-ready. Roadmap Develop owns
  Finding 1 first; Change Update then owns Findings 2–9 plus alignment with the
  corrected roadmap, returning automatically to Plan Review.

## Owner scope correction after roadmap alignment

- **Run:** `add-toolkit-upgrade-owner-scope-review-2026-08-09`.
- **Entry:** Human Direction entered Plan Review Stage 2 directly. No new
  isolated Stage 1 was dispatched. The reviewed plan remains complete at
  checkpoint `1912dcc`; the prior strategic correction is stable at roadmap
  checkpoint `5a0c26a`.
- **Owner intent:** The upgrade capability must review repositories containing
  varied Governance Kit, wrapper-skill, OpenSpec, and roadmap states and
  produce an explicit migration plan through agent inspection rather than
  support only one legacy version. `finance-tracker` and `dagster-etl` are the
  most relevant examples. Normal installation and upgrade usually operate
  directly on the target's current branch, commonly `main`; a linked worktree
  is optional isolation and the prior Finance installation worktree was an
  exception. The plan must replace vague “relationship” wording with concrete
  descriptions. Human Acceptance must cover normal Finance upgrade,
  `finance-tracker`, `dagster-etl`, and creation plus installation of a new
  local repository.

### Feedback Item 1: Assess arbitrary kit variants and propose migration

- **Assessment:** The concern is valid. The current plan contradicts the
  owner's intended value by limiting legacy acceptance to Roadmap Kit 0.2.0.
  The safe generalized promise is not that every unknown repository can always
  be upgraded. It is that every selected clean Git repository can receive the
  same content-free inventory and separately approved inspection; the agent
  identifies kit-related files, instructions, skills, OpenSpec state,
  roadmaps, generated integration, and conflicts; and it produces a complete
  preserve/replace/remove/merge/unresolved plan or an explicit no-safe-plan
  result. Apply remains blocked until every ambiguity and write is exactly
  approved.
- **Impact:** Changes roadmap item outcome, legacy boundary, target classes,
  evidence interpretation, failure behavior, specifications, design, tasks,
  documentation, and Human Acceptance. It preserves incoming-source trust,
  staged privacy gates, target-specific judgment, and no automatic overwrite.
- **Classification and disposition:** `strategic correction`; `accept`. This
  is a roadmap-layer effect that replaces the bounded single-legacy promise
  with general assessment and target-specific migration planning while keeping
  successful apply conditional. Route Roadmap Develop `update now`, then
  Change Update and Plan Review.

### Feedback Item 2: Direct target-branch operation is normal

- **Assessment:** The concern is valid. Treating a new linked worktree as
  mandatory overfits the exceptional Finance installation proof and imposes
  unexpected refs, registrations, paths, and lifecycle roots on ordinary
  projects.
- **Impact:** Changes accepted installation and planned upgrade mutation,
  preservation, rollback, checkpoint, dirty-state, and failure contracts.
  Direct operation requires an exact clean current branch and checkpoint,
  callback-neutral Git, pre-write replay, scoped staging, and retained failure
  evidence without destructive reset. Optional worktree isolation must be an
  explicit assessed/approved topology, not a hidden default. Existing Finance
  worktree/common-Git state still needs exact topology preservation.
- **Classification and disposition:** `strategic correction`; `accept`. Route
  the normal direct-branch and optional-worktree architecture through the same
  Roadmap Develop correction, then modify every affected installation/upgrade
  requirement and proof through Change Update.

### Feedback Item 3: Replace vague relationship terminology

- **Assessment:** Valid. “Plausible relationship” does not tell an owner or
  implementing agent what evidence to look for or what decision follows.
- **Governing wording:** Use concrete terms such as “candidate file or rule
  that appears to be kit-created, kit-managed, generated by OpenSpec, copied
  from an earlier wrapper, or in conflict with incoming kit behavior.” For each
  candidate, state the observed evidence, likely owner, affected incoming
  behavior, uncertainty, and proposed disposition. Structural completeness is
  mechanical; semantic relevance remains reviewed agent judgment with explicit
  limitations.
- **Classification and disposition:** `plan correction`; `accept`. Apply
  consistently to proposal, requirements, design, tasks, documentation plan,
  and evidence language during Change Update.

### Feedback Item 4: Expand real acceptance cases

- **Assessment:** Valid. The four cases cover new local install, normal
  installed upgrade, and two materially different real legacy/variant states.
  They demonstrate useful breadth without pretending that examples prove
  universal successful migration.
- **Required cases:** Create and install into one genuine new local Git
  repository; upgrade the previously installed Finance repository; assess and,
  when an exact safe plan is approved, upgrade `finance-tracker`; and do the
  same for `dagster-etl`. Each external repository requires fresh exact
  identity/state qualification and separate content-read, write, recovery, and
  later product authority. No target access is granted by this planning
  decision.
- **Classification and disposition:** `strategic correction` for roadmap proof
  and `plan correction` for evidence/acceptance detail; `accept`. Roadmap
  Develop owns the case set and honest inference boundary; Change Update owns
  exact Automated Evidence and Human Acceptance labels and task gates.

## Route and current result

- **Roadmap effect:** Replace the one-bounded-legacy boundary with generic
  repository assessment and target-specific migration-plan production; make
  direct clean current-branch mutation normal with optional owner-selected
  worktree isolation; add `dagster-etl` and new local installation to the
  planned real-use proof; preserve target-specific approval and no universal
  success guarantee.
- **Plan effect:** Reconcile Feedback Items 1–4 together with outstanding
  Review Findings 2–9. The correction must add the affected accepted
  installation deltas rather than silently relying on design text.
- **Result:** `Correction required`. Finish this record-only human Plan Review
  checkpoint, route the exact strategic result to Roadmap Develop, then route
  one consolidated Change Update back to Plan Review. No implementation,
  repository inspection, execution, acceptance, completion, push, or
  publication is authorized.

## Consolidated Change Update return

- **Run:** `add-toolkit-upgrade-consolidated-update-2026-08-09`.
- **Authority:** Initial Plan Review Findings 2–9 plus owner Feedback Items 1–4,
  after Roadmap Develop stabilized the corrected item at `6e13c62`.
- **Predecessors:** initiated plan `1912dcc`; human review record `3a5a4ae`;
  corrected roadmap/current run base `6e13c62`.
- **Amendment safety:** The initiated plan is depended on by later review and
  roadmap commits, so it was not amended. This update is one linked
  consolidated successor.
- **Changed paths:** Existing `proposal.md`, `design.md`, `tasks.md`, both
  existing delta specifications, and this lifecycle record only. No artifact,
  implementation, roadmap, external repository, target, package, or product
  state was created or changed.

### Implemented corrections

- **Finding 2:** Requires metadata for every non-Git entry; a collapsed subtree
  is an explicit inventoried root with reason, and uncertain relevance blocks
  apply.
- **Finding 3:** Defines traversal/link/binary/encoding/search semantics,
  complete result indexes, and candidate-or-exclusion records. The helper
  proves structural closure; independent review and owner-visible limitations
  assess semantic adequacy.
- **Finding 4:** Defines memory/stdin preference, identity-bound `0700`/`0600`
  temporary storage, no private repository/argv/public-output leakage,
  redacted errors, retention, no-follow cleanup, and failure tests.
- **Finding 5 / Feedback 2:** Makes exact clean current-branch mutation normal
  and worktree isolation optional. Optional topology binds all existing
  checkouts, worktrees, registrations, refs, and common Git; Finance's retained
  installation worktree is state to preserve, not a default.
- **Finding 6:** Adds exact valid-v1-installed, unapplied-v1-plan,
  malformed-v1, valid-v2, and unsupported-future handling, predecessor
  identity, and recovery behavior.
- **Finding 7:** Keeps arbitrary refs private by default and exposes only a
  safe topology marker absent explicit disclosure authority.
- **Finding 8:** Makes new-project setup fail on an existing path, avoids
  overwrites and global Git config, and separates shell, helper integration,
  fresh-reader, and Human Acceptance evidence.
- **Finding 9:** Fixes `.openspec-kit/docs/toolkit-upgrade.md` as the complete
  upgrade guide and `.openspec-kit/docs/getting-started.md` as the quickstart,
  with exact entry links and reader-review packet.
- **Feedback 1:** Replaces the bounded single-version promise with generalized
  target assessment and a complete safe migration plan or explicit
  `no-safe-plan`, without promising every unknown state can migrate.
- **Feedback 3:** Replaces vague relationship language with concrete candidate
  categories and required evidence, likely owner, affected behavior,
  uncertainty, and disposition.
- **Feedback 4:** Separates the genuine new local install, Finance upgrade,
  `finance-tracker`, and `dagster-etl` into exact independently authorized
  execution/evidence paths and Human Acceptance observations.

### Scope and claim effects

- **Invalidated:** Mandatory-worktree proof; Finance-specific topology defaults;
  bounded Roadmap Kit 0.2.0 compatibility as the capability boundary;
  mechanically complete semantic relevance; persistent private packet safety
  by implication; public arbitrary branch identity; combined automated/human
  quickstart proof; optional placement of full upgrade guidance.
- **Preserved:** Exact incoming source trust, distinct source and target,
  local-only target support, staged content-read and apply authority,
  deterministic replay, callback-neutral Git, project-owned and unresolved
  preservation, installed-state-last, no remote mutation, no automatic
  destructive recovery, immutable source-before-target sequencing, and no
  target/product authority from planning.
- **Evidence dependencies:** Source/disposable proof precedes one immutable
  checkpoint. Each genuine local creation, Finance, `finance-tracker`, and
  `dagster-etl` effect requires fresh exact authority. A real varied target may
  validly end at `no-safe-plan`; only a safe unchanged plan may be applied.
- **Limitations:** Semantic relevance remains reviewed judgment; example
  repositories demonstrate the method but do not establish universal
  compatibility. No external repository has been inspected in this update.
- **Specification classification:** `skip_specs` remains absent because the
  correction changes accepted installation behavior and planned new upgrade
  behavior; both schema-reported delta artifacts remain necessary.
- **Archive applicability:** OpenSpec 1.8.0 reports 15 deltas. Direct comparison
  against the accepted `toolkit-installation` specification confirms that all
  accepted scenarios remain present in each of the five `MODIFIED`
  requirements; new local-target and later-remote scenarios are additive, and
  the direct/optional-topology wording deliberately replaces the prior
  mandatory-worktree meaning. The new `toolkit-upgrade` requirements have no
  accepted counterpart. Strict validation and `git diff --check` pass.
- **Return route:** Fresh Plan Review Preflight must validate this packet,
  classify coverage/rigor, apply archive applicability to the changed deltas,
  and select Stage 1. Change Execute remains gated on a stable Plan Review.

## Corrected-plan review

- **Run:** `add-toolkit-upgrade-corrected-plan-review-2026-08-09`.
- **Entry provenance:** `automatic` from the consolidated Change Update.
- **Immutable run base:** `6e13c62`; corrected plan `dc2147f`, tree
  `fc6bbacb50e3eb7fe3df5151469ccba53c7dce04`.
- **Review baseline:** independently reviewed first plan `1912dcc`. The
  correction replaced interacting legacy, topology, privacy, evidence, and
  real-use premises, so coverage is `effectively new` rather than bounded.
- **Rigor/mode:** Adversarial premise review; automatic effectively-new Plan
  Review used exactly one isolated read-only Stage 1 with read-only Explore.
- **Profile:** `stage-1-reviewer`; Codex. Current configuration was recovered as
  Producer `gpt-5.6-sol` medium; selection and request were `gpt-5.6-sol` high.
  No override or fallback was used. Actual model/reasoning was not separately
  observable inside the reviewer packet. The reviewer wrote nothing and was
  not resumed.
- **Preflight:** Exact OpenSpec 1.8.0 admission, healthy Doctor, package
  `spec-driven` schema/templates, planning-complete Status, strict validation,
  15-delta Show output, and clean checkpoint all passed. `skip_specs` remains
  correctly absent.

### Review Finding 1: Modified installation blocks lose accepted normative detail

- **Source/severity:** Isolated Stage 1; high.
- **Assessment:** Verified. Retaining scenario labels is insufficient because
  archive replaces each complete requirement. Referential summaries such as
  “accepted parser,” “accepted v1 security properties,” and “accepted
  contained Git environment” omit exact parser, canary, canonicalization,
  filesystem, and Git-containment clauses.
- **Disposition:** `accept`, plan correction. Change Update must restore every
  retained normative clause in each complete `MODIFIED` requirement, apply
  only the local-only/direct-or-optional topology changes, and repeat a
  clause-by-clause archive-applicability comparison.

### Review Finding 2: Candidate closure and semantic review remain circular

- **Source/severity:** Isolated Stage 1; high.
- **Assessment:** Verified. “Governance-adjacent” is itself an unbound semantic
  filter, and the plan has no executable semantic-review gate.
- **Disposition:** `accept`, plan correction. Every inventory entry must receive
  a candidate, collapsed-root, or explicit exclusion record. A named read-only
  migration-plan review must receive the complete private bounded packet,
  return reviewed/limited/not-safe status and findings, bind its result and
  limitations into the private plan identity, and complete before write-plan
  approval. The helper still proves only mechanical total accounting.

### Review Finding 3: Private helper transport is unspecified

- **Source/severity:** Isolated Stage 1; high.
- **Assessment:** Verified. The lifecycle policy does not say how the skill and
  helper exchange private observations/plans without argv or public stdout.
- **Disposition:** `accept`, plan correction. Select one exact structured-stdin
  and restricted-output protocol, including creator/owner, schema, atomic
  creation, `umask`, permissions, descriptors, normal/error separation,
  signals/partial writes, retention decision, cleanup identity, and private
  owner notification. Reconcile helper modes, tests, and documentation.

### Review Finding 4: Direct-branch success can precede verified checkpoint

- **Source/severity:** Isolated Stage 1; high.
- **Assessment:** Verified. Installed state is written before the governing
  skill stages/commits; checkpoint failure can leave a dirty current checkout
  containing an apparently successful state.
- **Disposition:** `accept`, plan correction. Define installed success as valid
  only when its exact blob is contained in the verified approved checkpoint at
  `HEAD`; every consumer fails closed otherwise. Specify the exact direct
  sequence, checkpoint-failure ledger/status, and non-destructive recovery.

### Review Finding 5: Automated Evidence 4 claims human and authority judgments

- **Source/severity:** Isolated Stage 1; medium.
- **Assessment:** Verified. Four real-use records can mechanically prove bound
  inputs, operations, preservation, results, and no-safe-plan behavior, but not
  authority validity, semantic adequacy, or usability.
- **Disposition:** `accept`, plan correction. Keep the label and four cases but
  narrow its automated terminal claim; delegate authority provenance,
  semantic-review adequacy, and usability to their exact records and Human
  Acceptance labels.

### Review Finding 6: Roadmap lifecycle and boundary text is stale

- **Source/severity:** Isolated Stage 1; medium.
- **Assessment:** Verified. Item status/next action still says Change Update is
  pending; a revision trigger retains the obsolete bounded-legacy premise; and
  the target-access guard omits `dagster-etl`.
- **Disposition:** `accept`, factual strategic correction. Roadmap Develop must
  align item 10 to corrected plan under Plan Review, change the trigger to the
  generalized plan-or-no-safe-plan boundary, add `dagster-etl` to the guard,
  and set the next route to consolidated Change Update for Findings 1–5,
  followed by Plan Review. No plan or roadmap mutation occurs here.

## Acceptance preview and result

- Automated Evidence 1–3 and 5 remain necessary but are not feasible until
  Findings 1–4 are corrected. Automated Evidence 4 requires Finding 5's honest
  split. Human Acceptance 1–3 remain unclaimed and correctly follow stable
  delivery review.
- No target was inspected. Finance, `finance-tracker`, and `dagster-etl`
  feasibility remains execution-time evidence; semantic ownership remains
  judgment-based; examples do not prove universal compatibility.
- The exploration overlap remains explicitly sequenced; no new overlap defect
  was found.
- **Current result:** `Correction required`. This is the one allowed newly
  exposed defect batch. Route Finding 6 through Roadmap Develop, then Findings
  1–5 through one consolidated Change Update, returning automatically to Plan
  Review. No execution, target access, acceptance, completion, push, or
  publication is authorized.

## Newly exposed correction batch return

- **Run:** `add-toolkit-upgrade-newly-exposed-update-2026-08-09`.
- **Authority:** Corrected-plan Review Findings 1–5 after Roadmap Develop
  stabilized Finding 6 at `46e5f7e`.
- **Predecessor:** Corrected plan/review `8e01db7`; current immutable run base
  and stable roadmap `46e5f7e`. The earlier update is depended on by the
  roadmap successor, so this batch requires one linked `update:` successor and
  SHALL NOT amend either predecessor.
- **Changed paths:** Existing proposal, design, tasks, both delta specs, and
  this record only. No implementation, roadmap, accepted spec, external target,
  package, or product state changed.

### Implemented findings

- **Finding 1:** Restored the exact retained parser transports/rejections,
  owner disclosure, canary approval/atomic cleanup, RFC 8785 ordering/digest,
  normalization/collision, contained Git controls, staging/index/checkpoint,
  installed-state allowlist, and failure clauses in the five complete
  `MODIFIED` installation requirements. Deliberate replacements are limited to
  command-first/local-only target identity, v2 tagged identity and topology,
  direct-current-branch normal mutation with optional worktree isolation,
  dynamic canonical skill inventory, private refs, and HEAD-bound success.
- **Finding 2:** Requires exactly one candidate, collapsed-root, or explicit
  exclusion record for every inventory entry and links every search result to
  that set. Adds owner-approved read-only `migration-plan-review/v1` in a fresh
  selected-agent session, with packet/reviewer identity, terminal result,
  findings, limitations, and completion bound into the private plan before
  write approval.
- **Finding 3:** Selects one exact transport: bounded versioned JSON over stdin;
  skill-owned `umask 077`, atomic `0700` root, exclusive no-follow `0600` file,
  pre-opened result descriptor; helper schema/bounds validation, flush/close,
  redacted stdout and stable stderr; exact signal/partial/schema/descriptor,
  retention, owner notification, and cleanup behavior.
- **Finding 4:** Makes installed success valid only when its exact planned blob
  is contained in the verified approved checkpoint at target `HEAD`; later
  consumers fail closed, and checkpoint failure retains dirty state and ledger
  without destructive recovery or fabricated success.
- **Finding 5:** Narrows Automated Evidence 4 to mechanized input, accounting,
  review-identity, operation, preservation, checkpoint/result, and
  no-safe-plan facts. Authority validity, semantic adequacy, and usability stay
  with their source records, named review, and Human Acceptance.

### Archive applicability and claim map

- OpenSpec 1.8.0 Show continues to report changed installation and upgrade
  deltas. Clause-by-clause comparison, not scenario-label comparison alone,
  confirms all retained accepted parser, canary, canonicalization, privacy,
  replay, approval, drift, containment, preservation, installed-state,
  failure, and recovery clauses are present in the complete modified blocks.
  The accepted Finance-specific mandatory worktree, v1 schema names, hosted-
  only target identity, fixed nine-skill count, and pre-checkpoint success
  meaning are explicitly replaced by the reviewed behavior above. All accepted
  scenario labels remain; additive local-only, optional/direct topology,
  checkpoint-validity, and quickstart scenarios express new behavior.
- **Invalidated:** Prior claims that scenario retention alone established
  archive applicability; subset-based candidate closure; unspecified private
  transport; helper-written state alone proving success; automation proving
  authority, semantic adequacy, or usability.
- **Preserved:** Generalized plan-or-no-safe-plan outcome, exact incoming source,
  staged read/write authority, project/unresolved preservation, local-only
  targets, direct/optional topology, ref privacy, version handling, immutable
  source sequencing, four gated cases, and no target/product authority.
- **Limitations/evidence dependencies:** Semantic adequacy remains judgment but
  now has a named auditable gate. No real target has been inspected. Every
  external effect still requires exact later authority, and example results do
  not prove universal compatibility.
- **Classification:** `skip_specs` remains absent; both deltas remain required.
- **Return:** Fresh Plan Review Preflight owns coverage, rigor, archive
  applicability, Stage 1 selection, acceptance preview, and stability.

## Bounded recheck and stable result

- **Run:** `add-toolkit-upgrade-bounded-recheck-2026-08-09`.
- **Entry provenance:** `automatic` from the newly exposed Change Update.
- **Baseline/current:** Reviewed corrected-plan checkpoint `8e01db7`; stable
  roadmap `46e5f7e`; update successor `3097702`, tree
  `f986c7926c7fd7e7c69b8bf6395b8359a2956115`.
- **Coverage/rigor/mode:** `bounded`, Focused challenge, context-integrated. The
  exact five findings, six changed plan/record paths, prior evidence claims,
  and preserved boundaries are known. The governed run already used its one
  isolated Stage 1 for this target/baseline; no second reviewer was dispatched.
- **Preflight:** Exact OpenSpec 1.8.0 admission, healthy Doctor, package
  `spec-driven` schema/templates, planning-complete Status, strict validation,
  15-delta Show output, and clean update checkpoint pass. `skip_specs` remains
  correctly absent.

### Stage 1 recheck

- **Finding 1:** Resolved. Direct full-block comparison confirms retained
  parser, canary, canonical encoding/order/digest, normalization/collision,
  approval/drift, contained Git, staging/index/checkpoint, installed-state
  allowlist, and failure clauses remain explicit. Every accepted scenario is
  retained. The five deliberate behavior replacements are explicit rather than
  referential.
- **Finding 2:** Resolved. Total accounting now covers every inventory entry and
  search-result link. `migration-plan-review/v1` is a named, owner-approved,
  separate fresh-agent read-only gate whose packet/result/findings/limitations
  are identity-bound before write approval; unsafe, missing, stale, or
  unresolved review cannot apply.
- **Finding 3:** Resolved. The skill/helper protocol has one request/response
  channel, creator/owner, schema/bounds, restrictive creation, descriptor,
  output/error, signal/partial-write, retention, private-notification, and
  no-follow cleanup contract with corresponding tasks/tests/docs.
- **Finding 4:** Resolved. Installation and upgrade success require the exact
  planned state blob in the verified approved checkpoint at target `HEAD`.
  Checkpoint failure leaves invalid dirty state and exact recovery evidence;
  later consumers fail closed and no destructive action is implied.
- **Finding 5:** Resolved. Automated Evidence 4 now claims only mechanized facts
  from separately authorized runs and delegates authority provenance,
  semantic adequacy, and usability to their actual records/review/Human
  Acceptance.
- **Roadmap alignment:** Stable `46e5f7e` accurately routes this plan recheck,
  preserves generalized plan-or-no-safe-plan meaning, protects all three real
  upgrade targets, and retains item order/dependencies. No roadmap effect.
- **Overlap/limitations:** `strengthen-project-exploration` remains separately
  sequenced and must requalify later. No external target has been inspected;
  semantic ownership remains reviewed judgment; examples do not prove
  universal compatibility.
- **New findings:** None. This recheck exposes no second defect batch.

### Archive applicability, acceptance preview, and Stage 2

- **Archive applicability:** OpenSpec 1.8.0 reports 15 deltas: five complete
  modified installation requirements and ten added requirements. Every
  accepted installation scenario remains. Clause-by-clause comparison confirms
  retained normative behavior is explicit and the intentional v1/v2,
  hosted/local, Finance-worktree/direct-or-optional, fixed/dynamic inventory,
  and checkpoint-validity replacements are expressed in full. Strict
  validation and `git diff --check` pass.
- **Automated Evidence 1–5:** Feasible as planned. Evidence 1 owns total
  accounting, review binding, and private protocol; Evidence 2 owns replay,
  topology, HEAD-bound success, failure/recovery; Evidence 3 owns shell/helper
  separation; Evidence 4 owns mechanized four-run facts only; Evidence 5 owns
  source/spec/docs coherence. None is inferred.
- **Human Acceptance 1–3:** Correctly cover genuine local creation/install,
  Finance upgrade usability, and varied-target plan/no-safe-plan
  understandability. They remain unclaimed and require later exact authority.
- **Stage 2 disposition:** `accept resolution`. No plan or roadmap correction
  or owner decision remains.
- **Result:** `Stable`. Amend this record into the safe unpublished `update:`
  successor. The complete plan is Apply-ready, but execution still requires a
  separately qualified Change Execute Direction. Plan Review grants no target
  access, implementation, acceptance, completion, push, or publication.

## Owner production-loop narrowing

- **Run:** `add-toolkit-upgrade-production-loop-scope-review-2026-08-09`.
- **Entry provenance:** `human`. The owner supplied plan-changing Direction
  after the stable plan at `634bbec`; human entry remains context-integrated
  and dispatches no isolated Stage 1.
- **Owner intent:** Invoking Toolkit Sync for a named target authorizes the
  read-only repository inspection needed to classify the target and produce an
  installation or upgrade assessment/plan. No additional content-read approval
  is required. Exact approval remains required before target mutation. Remove
  “messy upgrade” support from this change and keep only what is necessary to
  close the production loop; defer varied historical, damaged, partial, and
  locally divergent migration to a future idea.

### Feedback Item 1: Invocation supplies read-only assessment authority

- **Assessment:** Valid. The stable plan's separate inventory, search, content,
  semantic-review, and write gates over-apply privacy controls to the owner's
  intended local agent workflow. The supporting skill already has a named
  target and explicit assessment purpose. Invocation can authorize read-only
  inspection within that target while remaining unable to mutate it.
- **Protected effect:** Toolkit Sync may read Git metadata and repository
  contents needed to classify and plan for the named target when invoked. It
  must still disclose the assessment result and exact proposed mutations, bind
  source/target state, refuse drift, and obtain exact apply Direction before
  any target write, staging, checkpoint, recovery, remote effect, push, or
  publication.
- **Disposition:** `accept`, strategic and plan correction. Remove the separate
  content-read and semantic-review authority gates and their private packet
  protocol. Preserve privacy-safe durable/public evidence and non-leaking
  diagnostics as ordinary implementation constraints, not a multi-gate
  assessment subsystem.

### Feedback Item 2: Remove messy upgrade from the production change

- **Assessment:** Valid. Generalized migration across unknown wrapper skills,
  legacy roadmaps, damaged OpenSpec state, and arbitrary local variations
  created most of the plan's inventory, candidate, disposition, packet,
  semantic-review, no-safe-plan, and multi-target complexity. Those mechanisms
  are not required to deliver the first complete product loop.
- **Production-ready boundary:** Keep exact-source local-only and hosted target
  identity; safe creation of a new local Git repository; clean installation in
  an existing repository; direct clean-current-branch mutation with optional
  worktree isolation; upgrade only from a valid recognized current installed
  state to the exact incoming source; v1 installed-state consumption and v2
  emission as required by that path; deterministic assessment/apply replay;
  project preservation; HEAD-bound success; failure/recovery; quickstart and
  focused upgrade documentation; disposable proof; and one real Finance
  current-installation upgrade.
- **Deferred boundary:** Varied/unknown historical kit versions, Roadmap Kit
  archaeology, damaged/partial/local-wrapper migration, full repository
  candidate accounting, preserve/replace/remove/merge disposition planning,
  semantic-review agents, private assessment packets, generic no-safe-plan
  planning, and `finance-tracker`/`dagster-etl` migration acceptance.
- **Disposition:** `accept`, strategic correction. Roadmap Develop must narrow
  item 10 outcome/proof/boundaries and record messy upgrades in the existing
  future-ideas roadmap without creating a new active item. Change Update must
  then simplify every affected artifact and delta before Plan Review.

## Route and current result

- **Roadmap effect:** Replace generalized varied-state migration with one
  recognized-current upgrade that closes install-to-upgrade production use;
  retain local setup/quickstart corrections; remove the two messy real-target
  cases; preserve Finance as the real current-upgrade proof; capture generalized
  messy migration as deferred future work.
- **Plan effect:** Remove inventory/search/candidate/disposition/semantic-review/
  private-packet/no-safe-plan machinery and associated evidence/tasks; collapse
  read authority into skill invocation; retain exact mutation approval and the
  minimal schema, topology, preservation, recovery, documentation, and Finance
  upgrade contracts.
- **Current result:** `Correction required`. Checkpoint this review record,
  route the strategic correction through Roadmap Develop, then apply one
  consolidated Change Update and return automatically to Plan Review. No
  implementation or target access is authorized by this record.

## Production-loop Change Update return

- **Run:** `add-toolkit-upgrade-production-loop-update-2026-08-09`.
- **Authority:** Owner Direction and its human Plan Review disposition at
  `7773c98`, after Roadmap Develop stabilized the narrowed item and future idea
  at `f62e1a6`.
- **Predecessors/amendment safety:** Prior stable plan `634bbec` is depended on
  by review and roadmap successors and was not amended. This correction uses
  one linked consolidated `update:` successor from immutable run base
  `f62e1a6`.
- **Changed paths:** Existing proposal, design, tasks, `toolkit-upgrade` delta,
  modified `toolkit-installation` delta, and this record only. No new planning
  artifact, implementation, roadmap, accepted spec, target, package, product,
  push, or publication effect occurred.

### Implemented owner corrections

- **Assessment authority:** Toolkit Sync invocation with one named target now
  authorizes the read-only metadata/content inspection necessary to classify
  it and produce an installation or recognized-current upgrade plan. The plan
  removes separate inventory/search/content-read approval and semantic-review
  gates. Exact owner Direction remains mandatory before every target mutation,
  staging, checkpoint, recovery, remote effect, push, publication, or product
  action.
- **Production-ready boundary:** The plan retains local-only repository
  creation/install, existing clean install, valid recognized-current upgrade,
  v1 predecessor consumption/v2 emission, direct-current-branch default,
  optional worktree, exact replay, preservation, HEAD-bound success,
  non-destructive recovery, three-path guidance, disposable evidence, and real
  Finance proof.
- **Removed/deferred:** Unknown historical versions, Roadmap Kit migration,
  damaged/partial/ambiguous/divergent repair, full-repository accounting,
  candidate/disposition/merge logic, semantic-review agents, private packet
  transport/storage, generic no-safe-plan, and `finance-tracker`/`dagster-etl`
  acceptance. Unsupported states fail closed and route to future guidance.
- **Documentation language:** Design now explains the three formerly opaque
  terms in the narrowed context. Schema compatibility covers only valid v1/v2
  installed state actually consumed. Portable public evidence excludes local
  machine/private repository facts. The removed private-packet lifecycle is
  identified as unnecessary generalized-migration machinery rather than a
  product requirement.

### Claim, evidence, and archive effects

- **Invalidated:** General varied-state plan-or-no-safe-plan capability;
  separate read gates; total candidate accounting; semantic-review/private-
  packet protocols; four-repository real proof; automated evidence for messy
  migration.
- **Preserved:** Trusted incoming source, source/target distinction, local-only
  target support, no target remote requirement, exact mutation approval,
  canonical private/public plan identity, privacy-safe durable evidence,
  deterministic drift refusal, direct/optional topology, contained Git,
  project preservation, installed-state-last and HEAD-bound validity,
  non-destructive recovery, exact quickstart commands, and Finance current-
  upgrade proof.
- **Evidence/acceptance:** Automated Evidence 1–5 now cover recognized-current
  assessment/refusal, exact apply/preservation, three commands, Finance, and
  source coherence. Human Acceptance 1–2 cover pathway clarity and Finance
  usability. No acceptance is claimed.
- **Archive applicability:** The five complete modified installation
  requirements retain every accepted scenario and normative safety clause;
  additive invocation/read-authority and quickstart scenarios express the
  narrowed behavior. The rewritten `toolkit-upgrade` delta contains only new
  recognized-current requirements and has no accepted counterpart. No removed
  upgrade requirement was previously accepted. `skip_specs` remains absent.
- **Limitations:** This release intentionally cannot upgrade messy states.
  Finance proof may stop incomplete if its fresh state is not a valid
  recognized predecessor; it cannot trigger scope expansion. No target has
  been inspected in planning.
- **Return route:** Fresh Plan Review Preflight owns coverage, rigor, Stage 1,
  archive applicability, acceptance preview, and stability before execution.

## Narrowed-plan review

- **Run:** `add-toolkit-upgrade-narrowed-plan-review-2026-08-09`.
- **Entry provenance:** `automatic` from Change Update checkpoint `9045fe5`,
  tree `9bea55fac8b5163d5c75998850b05b9e6bdefadf`.
- **Baseline/coverage/rigor:** Stable broad plan `634bbec`; owner review
  `7773c98`; stable narrowed roadmap `f62e1a6`. The capability premise and
  evidence matrix were replaced, so coverage is `effectively new` and rigor is
  Adversarial.
- **Mode/profile:** Exactly one isolated read-only Stage 1 with read-only
  Explore. Producer `gpt-5.6-sol` medium; selected/requested reviewer
  `gpt-5.6-sol` high; no override/fallback. Actual configuration was not
  independently observable inside the reviewer packet.
- **Preflight:** Exact OpenSpec 1.8.0, healthy Doctor, package spec-driven
  schema/templates, planning-complete Status, strict validation, 12-delta Show
  output, and clean checkpoint passed. `skip_specs` remains absent.
- **Reviewer scope limitation:** The reviewer inspected the real Finance
  checkout although the frozen packet authorized only this source repository,
  accepted/archived source evidence, and plan surfaces. That read exceeded Plan
  Review authority. No write was reported. Current Finance observations are not
  accepted as authorized target evidence; later Toolkit Sync invocation must
  perform fresh assessment under the owner's invocation rule.

### Review Finding 1: Accepted classifier retains the removed messy handoff

- **Source/severity:** Isolated Stage 1; high.
- **Assessment:** Verified from the accepted installation spec and delta. The
  unchanged classifier still mandates metadata inventory, separate broad-read
  approval, and candidate judgment for every non-clean result, contradicting
  the narrowed plan.
- **Disposition:** `accept`, plan correction. Add the complete classifier block
  as `MODIFIED`; retain deterministic clean/current/unsupported classification
  and accepted scenarios, replace the old handoff with invocation-authorized
  recognized-current assessment, and stop unsupported state without broad
  inventory/search/candidate/migration behavior.

### Review Finding 2: Recognized-current predecessor evidence is incomplete

- **Source/severity:** Isolated Stage 1; high.
- **Assessment:** Verified. Valid v1 state records an installation baseline and
  public plan ID while the result checkpoint lives in linked source evidence;
  legitimate project commits may follow installation. Equality with current
  HEAD is wrong, but state/digest trust alone is unsafe.
- **Disposition:** `accept`, plan correction. Define an exact bounded evidence
  graph for v1 and v2: installed baseline, authoritative result-checkpoint link,
  ancestry to current HEAD, unchanged exact installed-state blob, exact managed
  surface comparison against recorded source/distribution, public-plan
  verification, permitted later project-only commits, precedence, and
  fail-closed missing source objects/evidence. This bounded ancestry and managed
  path verification is required current-state proof, not generalized history
  archaeology. Use only archived source evidence in planning; fresh Finance
  facts belong to later authorized assessment.

### Review Finding 3: Invocation-authorized read scope is circular

- **Source/severity:** Isolated Stage 1; high.
- **Assessment:** Verified. “Necessary repository contents” does not constrain
  reads or make the minimum authority testable.
- **Disposition:** `accept`, plan correction. Define one recognized-current
  assessment manifest derived from supported installed-state fields and exact
  incoming/predecessor distribution manifests. Permit callback-neutral Git
  metadata plus exact state, managed/generated/projected skill, managed
  instruction-block, configuration, provenance, and collision paths with
  no-follow/type/size/encoding limits. Prohibit unrelated product reads and stop
  unsupported rather than widening the set. Add unopened sentinel tests.

### Review Finding 4: Roadmap lifecycle pointer is stale

- **Source/severity:** Isolated Stage 1; medium.
- **Assessment:** Verified factual drift only; narrowed strategy is stable.
- **Disposition:** `accept`, roadmap correction. Roadmap Develop must change
  item status and next action to narrowed complete plan under correction for
  Findings 1–3, preserve execution prohibition and all strategic meaning, then
  return Change Update to Plan Review.

## Result and route

- Evidence labels remain directionally sound but cannot pass until the
  classifier, predecessor graph, and bounded assessment manifest are explicit.
  Human Acceptance remains unclaimed.
- **Current result:** `Correction required`. This is the one newly exposed
  batch. Route Finding 4 through Roadmap Develop, then Findings 1–3 through one
  consolidated Change Update and bounded Plan Review recheck. No execution,
  Finance assessment, target mutation, acceptance, completion, push, or
  publication is authorized.

## Narrowed-plan correction return

- **Run:** `add-toolkit-upgrade-narrowed-plan-update-2026-08-09`.
- **Authority/base:** Narrowed-plan Review Findings 1–3 after Roadmap Develop
  stabilized Finding 4 at `415094c`. The earlier plan/review `322a7b8` is
  depended on by that roadmap successor, so this is one linked consolidated
  `update:` successor rather than an amendment.
- **Changed paths:** Existing proposal, design, tasks, both delta specs, and
  this record only. No implementation, accepted spec, roadmap, target, package,
  product, push, or publication mutation occurred.

### Implemented findings

- **Finding 1:** Adds the complete accepted
  `One versioned classifier contract authorizes clean installation` block as
  `MODIFIED`, preserving classifier rules and every accepted scenario while
  replacing the stale inventory/read-approval/candidate handoff. Valid current
  state routes to invocation-authorized recognized-current assessment; legacy,
  damaged/partial, and ambiguous state stops unsupported without messy
  migration.
- **Finding 2:** Defines exact bounded v1 and v2 predecessor graphs. V1 binds
  state baseline/source/public-plan/blob to authoritative source evidence
  naming the result checkpoint, then proves parent, ancestry, path set, and
  unchanged managed surfaces through later project-only commits. V2 records
  applied-from baseline, predecessor/source/operation/managed identities and
  locates one matching ancestor checkpoint. Missing evidence/objects,
  ambiguity, non-ancestry, state drift, or managed drift fails closed. This is
  bounded Git-object and managed-path verification, not generalized history
  archaeology.
- **Finding 3:** Defines versioned `recognized-current-assessment/v1`, derived
  from supported state and predecessor/incoming distribution manifests. It
  allowlists exact Git metadata and state/managed/generated/projected/
  instruction/configuration/collision paths with normalized path, type,
  no-follow, size, and encoding rules. Unrelated product/data/docs/dependency/
  cache/ignored/untracked content remains unopened; an out-of-manifest need
  stops unsupported. Sentinel tests prove the boundary.

### Claim and archive effects

- **Invalidated:** Unqualified “necessary contents” read authority; state/blob
  trust without a checkpoint graph; equality of installation checkpoint and
  current HEAD; claim that five modified installation blocks fully removed the
  stale handoff.
- **Preserved:** Merciless production-loop boundary, invocation-authorized
  bounded read-only assessment, exact mutation approval, no messy migration,
  local-only setup, recognized-current v1/v2 upgrade, direct/optional topology,
  portable public evidence, HEAD-bound success, recovery, docs, and Finance
  proof.
- **Archive applicability:** The installation delta now has six complete
  `MODIFIED` requirements and retains every accepted scenario and applicable
  safety clause. The classifier's final handoff is explicitly replaced; the
  new upgrade delta still has no accepted counterpart. `skip_specs` remains
  absent. Strict validation and direct scenario comparison must pass before
  checkpoint.
- **Limitations:** V1 upgrade depends on authoritative source evidence and
  required Git objects; unavailable evidence correctly makes the target
  unsupported. The earlier reviewer Finance read remains unauthorized and is
  not used as plan evidence. Fresh Finance assessment remains execution work.
- **Return:** Fresh Plan Review Preflight owns the bounded recheck, archive
  applicability, acceptance preview, and stability. No second isolated Stage 1
  may be dispatched for this target/baseline.

## Final bounded recheck

- **Run:** `add-toolkit-upgrade-final-narrowed-recheck-2026-08-09`.
- **Entry:** Automatic return from Change Update successor `5de3af2`, tree
  `80f275222904a1271271e06904099e40176b38d9`.
- **Baseline/coverage/rigor:** Narrowed-plan review `322a7b8` and stable roadmap
  `415094c`; `bounded`, Focused, context-integrated. This governed target/
  baseline already used its one isolated Stage 1, so none was redispatched.
- **Preflight:** Exact OpenSpec 1.8.0, healthy Doctor, package schema/templates,
  planning-complete Status, strict validation, 13-delta Show output, clean
  checkpoint, and `git diff --check` pass. `skip_specs` remains absent.

### Stage 1 recheck and Stage 2

- **Finding 1:** Resolved. The complete classifier requirement is now modified;
  every accepted rule/scenario remains, valid current state routes to the
  bounded upgrade predicate, and all other non-clean classes stop unsupported
  without inventory/search/candidate/migration handoff.
- **Finding 2:** Resolved. V1 and v2 have explicit baseline, source, public-plan,
  state-blob, result-checkpoint, parent/path/tree, ancestry, managed-surface,
  later-project-commit, precedence, missing-evidence/object, and ambiguity
  rules. Verification is bounded to Git objects and managed paths; it neither
  requires current HEAD to equal installation checkpoint nor permits broad
  archaeology.
- **Finding 3:** Resolved. `recognized-current-assessment/v1` derives an exact
  path manifest from supported state and predecessor/incoming distributions;
  content entries bind path/type/no-follow/size/encoding, unrelated product and
  ignored/untracked content is prohibited, and sentinel tests prove no access.
  Invocation supplies this read authority only; mutation remains separately
  exact.
- **Roadmap:** Stable `415094c` accurately identifies this correction and
  preserves the narrowed product-loop outcome and future messy-upgrade entry.
- **New findings:** None. The reviewer scope breach remains recorded and its
  Finance observation remains excluded from evidence; no target was inspected
  during this recheck.
- **Archive applicability:** Six complete modified installation requirements
  retain every accepted scenario and applicable normative clause. The
  classifier handoff replacement and additive invocation/quickstart scenarios
  are explicit. Seven new recognized-current upgrade requirements have no
  accepted counterpart. No archive mismatch remains.
- **Acceptance preview:** Automated Evidence 1–5 now prove bounded recognition/
  reads, deterministic apply/preservation, commands, Finance mechanics, and
  coherence. Human Acceptance 1–2 cover pathway and authority comprehension
  plus Finance usability. None is inferred or claimed.
- **Disposition/result:** `accept resolution`; `Stable`. Amend this record into
  the safe unpublished `update:` successor. The complete plan is Apply-ready,
  but Change Execute still requires separate owner Direction. Plan Review
  grants no implementation, Finance assessment, target mutation, acceptance,
  completion, push, or publication.

## First Change Review correction recheck

- **Entry:** Automatic bounded return from Change Update checkpoint `cb446b8`,
  correcting Change Review Findings 1–3 recorded at `8762710`.
- **Preflight:** Exact OpenSpec 1.8.0 admission and healthy Doctor passed;
  Status reports complete planning artifacts and 57/61 delivery tasks;
  Instructions reports the four exact correction tasks; strict validation and
  `git diff --check` pass.
- **Coverage/mode:** `bounded`, context-integrated Stage 1. The correction
  changes one contradictory installed-state paragraph, its design explanation,
  one public failure-ledger contract/scenario, and four correction tasks. It
  preserves the reviewed outcome, architecture, authority, and roadmap fit.

### Stage 1 and Stage 2

- **Finding 1:** Resolved in plan. Installed state now expressly permits the
  privacy-safe applied-from, predecessor, source/target tree, exact operation
  path, and kit-managed identities required by the v2 graph, while prohibiting
  product-path inventories, out-of-operation identities, and private data.
- **Finding 2:** Apply-ready. The delta requires an exact allowlisted CLI
  projection of engine recovery fields, rejects malformed/arbitrary error
  serialization, and tasks require a controlled packed-CLI after-write test.
- **Finding 3:** Apply-ready. Tasks require `.gitmodules` and mode-`160000`
  rejection both before packing and after acquisition across the release tip
  and every supported predecessor, with hostile regression coverage.
- **Archive applicability:** Show reports 14 changed requirements. Direct
  comparison confirms all accepted scenarios remain in the six modified
  installation requirements; one explicit failure-ledger scenario is added.
  The upgrade requirements remain additive because no accepted upgrade spec
  exists. `skip_specs` remains absent and strict validation passes.
- **Roadmap/acceptance:** No roadmap change. The correction remains inside item
  10 and does not add messy migration or publication. Prior owner observations
  are preserved where unaffected; Human Acceptance remains pending until the
  corrected delivery returns to Change Review.
- **New findings/result:** None. `Stable`; the corrected plan is Apply-ready and
  returns automatically to the already-authorized Change Execute correction
  sequence.
