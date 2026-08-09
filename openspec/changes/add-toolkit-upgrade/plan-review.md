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
