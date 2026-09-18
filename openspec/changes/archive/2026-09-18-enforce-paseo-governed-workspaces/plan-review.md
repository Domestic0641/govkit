# Plan Review

## Preflight

- **Entry provenance:** Human-supplied External Governed Work Packet for
  owner-operated external Plan Review Stage 1, inspected against exact planning
  checkpoint `ae1a23761990f1cd6dbbdf16b5eb745f36b0d1b3` and comparison base
  `cd25161674b7541bf38c50a7c3c952388273947f`.
- **Target and lifecycle:** Complete standalone plan
  `enforce-paseo-governed-workspaces`; no roadmap lifecycle effect. The exact
  planning commit is the clean tip of
  `change/enforce-paseo-governed-workspaces` in Paseo workspace
  `wks_972868e2da6029f9`.
- **Complete-plan readiness:** OpenSpec 1.8.0 compatibility preflight is
  healthy. Status selects the package `spec-driven` schema, reports proposal,
  seven full-path delta files, design, and tasks complete under the repo-local
  action context, and reports `isPlanningComplete: true`. Strict validation
  passes. The proposal has one sequential Evidence and Acceptance Plan, the
  design has one Documentation Plan, and the CLI-tracked delivery ledger is
  complete. The plan remains ineligible for stability because the direct
  archive-applicability comparison found the contradiction recorded as Review
  Finding 1.
- **Delta inventory:** `openspec show --deltas-only` reports exactly eight
  operations: four `ADDED` requirements and four `MODIFIED` requirements
  across seven capability surfaces. The modified blocks retain their named
  scenarios, but retaining scenarios within the modified Change Review block
  does not resolve the separate accepted requirement contradicted by the new
  universal remote-publication rule.
- **Coverage:** `new`. This is the first independent review of the complete
  plan. Scope, exact checkpoint, changed planning paths, adopted improvement
  dispositions, affected accepted specifications, evidence dependencies, and
  limitations are reconstructable.
- **Rigor and Stage 1 mode:** Deep challenge. The plan changes repository and
  harness architecture, lifecycle entry behavior, publication dependencies,
  provider placement, cleanup, and real-provider proof. The owner-operated
  external route supplied one read-only Stage 1 packet; the presiding workflow
  did not dispatch another reviewer or repeat unaffected external analysis.
- **Local-only evidence:** Installed OpenSpec is exactly 1.8.0. Installed
  Paseo CLI is 0.8.0, while the running daemon reports 0.6.1 and
  `desktopManaged: false`; Codex and Pi are available. The current branch has
  one canonical Paseo worktree workspace. The overlapping
  `change/confirm-governed-frame` branch has advanced to published checkpoint
  `44fc2c819db8fef517b4a4f4925c198042450489`, so implementation-time overlap
  reconciliation remains mandatory.
- **Evidence dependencies and limitations:** No provider launch, replacement
  transition, Desktop tab opening, archive, temporary repository journey, or
  other local effect was performed during read-only Stage 1. The installed
  CLI exposes `paseo run --workspace` and `paseo agent open`, but command
  availability does not prove the owner-facing transition, especially with
  the observed CLI/daemon version mismatch and unmanaged Desktop state.
- **External source preservation:** This record preserves the packet's seven
  material findings, recommendations, alternatives, owner decisions,
  limitations, and local-verification conditions needed for correction and
  later review. Those normal owning records are sufficient; retaining a
  separate copy of the full packet would duplicate the canonical review
  record and is not required.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: universal remote-only review contradicts accepted Change Review behavior

- **Stage 1 claim:** The delta requires every isolated Stage 1 reviewer to use
  a published remote checkpoint, while a separate unchanged accepted Change
  Review requirement permits a same-repository isolated reviewer without
  publication when no cross-machine dependency exists.
- **Stage 2 assessment:** Verified and blocking. Strict validation cannot
  detect this cross-requirement contradiction, so archive applicability fails.
  Requiring publication for internal review also adds credentials, remote
  availability, latency, and private-repository failure modes without evidence
  that they are needed to prevent reviewer workspace clutter.
- **Disposition and route:** `accept`; plan correction through Change Update
  and return to Plan Review. Preserve checkout-free isolated review, but keep
  internal isolated Stage 1 on the existing sanctioned frozen-packet harness
  path. Reserve verified remote publication for genuinely cross-machine or
  owner-operated external review. Correct every affected proposal, design,
  delta, task, documentation, evidence, and acceptance statement.

### Review Finding 2: the plan makes Paseo a universal prerequisite without deciding that outcome

- **Stage 1 claim:** Accepted harness architecture supports native Codex and Pi
  independently and treats Paseo as optional, while the plan requires every
  active-change mutation to use Paseo and simultaneously leaves broader native
  harness behavior outside scope.
- **Stage 2 assessment:** Verified and blocking. Evidence proves the placement
  defect when Paseo is the active outer harness; it does not prove that removing
  supported native Codex/Pi operation is necessary. Universal Paseo would be a
  breaking platform and installation decision with additional absence,
  compatibility, recovery, documentation, and acceptance consequences.
- **Disposition and route:** `pending owner decision`; plan correction. The
  minimum sufficient recommendation is to scope canonical Paseo admission to
  cases where Paseo is the active or selected outer harness and retain native
  Codex/Pi adapters. Making Paseo mandatory is also possible, but requires the
  owner to choose that protected outcome explicitly and authorize its broader
  consequences.

### Review Finding 3: a published-default base can omit an authorized local prerequisite

- **Stage 1 claim:** The design allows legitimate unpublished default-branch
  commits but always branches a new change from fetched `origin/<default>`, so
  a roadmap-derived or otherwise predecessor-dependent change can omit its
  trusted local prerequisite.
- **Stage 2 assessment:** Verified and blocking. This weakens the accepted
  trusted-checkpoint rule in a case the design itself acknowledges.
- **Disposition and route:** `accept`; plan correction in the same Change
  Update. Independent new changes use the fetched published default checkpoint.
  A change with a qualified dependency uses the exact trusted prerequisite
  checkpoint; publication occurs first only when separately authorized and
  actually required. Add direct fixture and evidence coverage for a legitimate
  local default branch ahead of its published remote.

### Review Finding 4: the repository publication declaration is stale

- **Stage 1 claim:** The plan relies on `balanced`, but root `AGENTS.md`
  declares legacy `Policy: publish-on-reliance`.
- **Stage 2 assessment:** Verified and blocking because the plan's publication
  behavior and repository configuration disagree.
- **Owner decision and route:** `accept`; plan correction. The owner selected
  `balanced`. Change Update must add the direct root-policy replacement to the
  plan and must not add compatibility, migration, fallback, or another policy
  abstraction for `publish-on-reliance`.

### Review Finding 5: replacement-agent creation does not prove the owner-facing transition

- **Stage 1 claim:** Process creation and an `open` command do not prove that a
  replacement can be created in another workspace, surfaced as a visible
  destination-workspace tab, and used normally by the owner while the old
  process stops target work.
- **Stage 2 assessment:** Verified and blocking. Local inspection confirms the
  relevant CLI commands exist but also finds a Paseo 0.8.0 CLI with a 0.6.1
  daemon and unmanaged Desktop, so no supported end-to-end behavior may be
  inferred. Plan Review did not create an agent or trigger UI effects.
- **Owner decision and route:** `accept`; plan correction. Before the corrected
  design is stabilized, run a bounded installed-Paseo feasibility observation
  that creates the replacement in the exact other workspace, opens it as a
  visible destination tab, confirms normal interaction and actual workspace,
  branch, and checkpoint context, and verifies the old session cannot continue
  target-relative governed work. Follow the observed supported behavior. If it
  fails, preserve the failure and choose the smallest supported unambiguous
  transition; do not invent session-routing infrastructure.

### Review Finding 6: test-family and executable-inventory ownership is missing

- **Stage 1 claim:** The plan proposes new fixtures and provider-placement
  tests without deciding whether they extend an existing test family or
  require a justified new family and executable inventory entry.
- **Stage 2 assessment:** Verified and blocking because the repository's
  testing guidance makes family purpose and `scripts/test-inventory.mjs`
  executable ownership explicit.
- **Disposition and route:** `accept`; plan correction. Reuse the smallest
  faithful existing family when its protected risk and apparatus fit, updating
  `docs/testing.md` only if family meaning changes. Otherwise justify the
  minimum new family and update the executable inventory. A new helper alone
  is not justification for a new family.

### Review Finding 7: real-provider journeys lack a bounded proof venue

- **Stage 1 claim:** The plan requires disposable governed-change journeys but
  does not say whether they may create branches, lifecycle records,
  workspaces, publication, and completion effects in this source repository.
- **Stage 2 assessment:** Verified and blocking. Real-provider evidence is
  appropriate, but its venue and cleanup ownership must be explicit.
- **Disposition and route:** `accept`; plan correction. Run the journeys in a
  bounded disposable repository/project configured with the delivered OSGK
  and installed Paseo versions, limited to effects needed for each claim, with
  explicit setup and supported-owner cleanup. Use the source repository only
  if a separately qualified necessity and its lifecycle/external effects are
  added to the plan.

## Minimum-sufficiency reconciliation

- **Baseline:** Preserve the thin stateless adapter, one shared admission
  result, Git/OpenSpec/Paseo as existing state owners, exact existing-branch
  reuse, host-owned retirement, and the boundary that leaves broader native
  harness and cross-platform restoration work active.
- **Material correction:** Remove universal remote publication for internal
  review; distinguish independent published-default initiation from qualified
  prerequisite checkpoints; replace the stale repository policy with
  `balanced`; prove the owner-visible replacement transition before fixing its
  contract; reconcile tests with existing family/inventory ownership; and
  bound real-provider journeys to a disposable project.
- **Remaining choice:** Decide whether Paseo admission applies only when Paseo
  is the active outer harness, as recommended, or whether OSGK intentionally
  makes Paseo mandatory and accepts the larger breaking-platform scope.
- **Complexity removed or avoided:** No persistent registry/controller, no
  legacy publication-policy compatibility, no universal remote dependency for
  internal reviewers, no speculative session router, no new test family by
  default, and no incidental governed-change lifecycle in the source
  repository for acceptance apparatus.
- **Retained complexity:** Installed-version capability checks, deterministic
  admission parsing, guarded recovery, real Codex and Pi journeys, and
  completion cleanup remain necessary to prove the owner-visible placement and
  lifecycle outcome.

## Stability, authority, and next route

- **Stage 2 result:** The plan is not stable or Apply-ready. Findings 1 and 3–7
  are accepted as blocking plan corrections. Finding 2 awaits one exact owner
  decision.
- **Proof preview:** Automated Evidence 1, 3, 4, 6, and 7 remain useful after
  focused correction. Evidence 2 must cover qualified prerequisite bases.
  Evidence 5 must preserve sanctioned internal frozen-packet review while
  separately covering true remote review. Human Acceptance must use a bounded
  disposable project and must prove an interactable destination-workspace tab,
  not merely a process working directory.
- **Correction boundary:** All corrections remain within this standalone
  change if the recommended conditional-Paseo outcome is selected. A mandatory
  Paseo outcome expands installation, compatibility, recovery, documentation,
  and acceptance scope but remains a change-layer choice only after explicit
  owner confirmation; no roadmap effect is currently established.
- **Route after decision:** One confirmed correction packet goes to Change
  Update, then returns automatically to Plan Review. No implementation,
  acceptance, completion, merge, publication, or other lifecycle authority is
  granted.

## Owner decision and Change Update return

- **Owner decision:** The owner confirmed, “Only when paseo is the outer
  harness.” Paseo workspace admission is therefore conditional on Paseo being
  the active outer harness. Supported native Codex and Pi routes remain
  available and do not require Paseo installation, workspace state, provider
  replacement, or archive behavior.
- **Implemented findings:** Change Update applied Review Findings 1–7 as one
  consolidated correction. Internal isolated review now uses the sanctioned
  frozen-packet harness path; true external review retains verified remote
  publication. Initiation distinguishes independent published-default bases
  from exact qualified prerequisite checkpoints. The delivery plan directly
  replaces the stale root policy with `balanced`, adds no legacy compatibility,
  requires an installed-version owner-facing replacement-tab observation,
  extends the existing `governed-publication-policy` family and executable
  inventory rather than creating a helper-named family, and moves real-provider
  journeys to a bounded disposable project.
- **Changed paths:** `proposal.md`, `design.md`, `tasks.md`, all seven existing
  delta specification files, and this review record. No new planning artifact,
  roadmap, implementation, accepted specification, publication, or external
  runtime state was created.
- **Protected meaning preserved:** The thin stateless adapter, one shared Paseo
  admission result, Git/OpenSpec/Paseo ownership boundaries, exact established-
  branch reuse, host-owned retirement, fail-closed ambiguity, real Codex/Pi
  journeys, and the broader native-harness/cross-platform improvement boundary
  remain intact.
- **Protected meaning changed:** Paseo is no longer a universal prerequisite;
  remote publication is no longer required for internal isolated review; and
  an independent published-default initiation is distinct from a change with
  an exact qualified predecessor dependency.
- **Evidence effects:** The original archive-applicability, new-change-base,
  remote-review, provider-transition, test-ownership, and proof-venue claims are
  invalidated and require bounded recheck. OpenSpec identity and schema,
  improvement dispositions, roadmap non-applicability, stateless architecture,
  and overlap requirement remain reliable.
- **Known limitation:** Local inspection found Paseo CLI 0.8.0 with daemon
  0.6.1 and unmanaged Desktop. Change Update did not perform the stateful
  replacement-tab smoke observation; the corrected plan makes one no-retry
  observation an explicit precondition to finalizing and delivering the
  transition contract. Failure stops delivery and returns through Plan Review
  and Change Update rather than allowing execution to change the design.
- **Return route:** Automatic bounded Plan Review against predecessor
  `e9497b7465115f894371ceedec0359938f7d5f9c`. Change Update does not declare
  the plan stable and grants no implementation authority.

## Bounded Plan Review return

- **Preflight:** Automatic return from consolidated correction successor
  `5c8d3663d57cf9d92156c77b8e7900976593bd00`. Coverage is `bounded` against
  the initial plan and Review Findings 1–7. The changed surfaces are the
  proposal, design, 28-unit task ledger, seven existing delta files, and this
  record; no implementation or roadmap surface changed.
- **Mode and rigor:** Context-integrated Verification is proportionate. The
  correction implements one exact owner choice and the six accepted finding
  remedies without introducing another architecture, dependency, permission,
  or external effect.
- **Resolved findings:** Findings 1–7 are resolved in the corrected plan.
  Paseo is conditional on being the active outer harness; native Codex/Pi
  routes remain supported. Internal isolated review uses the sanctioned frozen
  packet, external review retains separately authorized remote publication,
  dependent initiation preserves exact trusted prerequisites, delivery
  directly sets `Policy: balanced`, tests stay in the existing
  `governed-publication-policy` family, and provider journeys use a bounded
  disposable project.
- **Replacement-transition proof:** One bounded real-use smoke observation is
  the least elaborate faithful method for the owner-visible tab transition.
  It permits no retry or workaround. Failure, including incompatible installed
  CLI, daemon, or Desktop behavior, stops delivery and returns through Plan
  Review and Change Update before the contract can change. This is a finite
  recovery boundary rather than an execution-owned design choice.
- **Archive applicability:** OpenSpec 1.8.0 reports the expected eight delta
  operations. Direct comparison confirms every accepted scenario in the four
  modified requirement blocks remains present. The corrected Change Review
  result also preserves the separate accepted scenario under which a local
  isolated reviewer needs no publication, so the earlier cross-requirement
  contradiction is removed.
- **Test-family result:** `governed-publication-policy` already owns Paseo-base
  topology and uses the required bounded bare-remote/repository apparatus.
  Extending its existing test file and retained inventory membership is the
  smallest faithful path. The group purpose and reconsideration boundary do
  not materially change, so `docs/testing.md` needs no semantic revision.
- **Validation:** Exact-version compatibility preflight is healthy; Status
  reports all schema artifacts complete and `isPlanningComplete: true`; the
  task ledger still contains 28 tracked delivery units; strict selected-change
  validation and `git diff --check` pass.
- **Evidence and acceptance preview:** Automated Evidence 1–7 have clear
  corrected claims and feasible methods. Human Acceptance 1–3 now begin in a
  bounded disposable project and cover the destination tab, actual workspace
  context, duplicate-resource absence, archive, and retained history. No
  acceptance is inferred.
- **Stability and authority:** The corrected plan is stable and Apply-ready.
  Plan Review authorizes no implementation, provider launch, acceptance,
  completion, publication, or roadmap lifecycle effect. Change Execute still
  requires separately qualified owner authority.

## Compatibility correction

### Feedback Item 1: client and server minimum compatibility

- **Source:** After the stable review, the owner asked whether the plan needs a
  minimum Paseo client and server compatibility version, then directed, “Add
  to the plan.”
- **Assessment:** `accept`; blocking plan correction. The installed environment
  demonstrates the risk: CLI 0.8.0 is connected to daemon 0.6.1, yet successful
  status and command discovery do not prove workspace creation, provider
  placement, agent opening, Desktop interaction, archive, or retained-history
  semantics. Independent minimum versions and capability probes alone cannot
  establish that a cross-component combination is compatible.
- **Protected meaning:** Preserve conditional Paseo activation, native
  Codex/Pi support, the thin stateless adapter, and installed-version evidence.
  Add one evidence-backed CLI/daemon/Desktop compatibility tuple plus mandatory
  capability checks. Begin with an exact candidate tuple; mark it supported
  only after the Codex, Pi, archive, and history journeys pass. Widen to a
  minimum or semver range only after the oldest claimed combination passes the
  same cross-component conformance evidence.
- **Failure behavior:** Missing identity, unsupported skew, an untested
  combination, or a failed required capability blocks before governed
  mutation with the observed identities, failed capability, supported
  contract, and recovery route. Command availability and independent component
  minimums are explicitly insufficient.
- **Disposition and route:** Plan correction through Change Update and bounded
  Plan Review. No implementation, provider launch, or compatibility claim is
  authorized by this decision.

## Compatibility Change Update return and bounded review

- **Correction scope:** Change Update revised the proposal, design, tasks,
  `governed-work` delta, `change-execution` delta, and this review record. The
  task ledger now contains 29 delivery-only units. No implementation,
  accepted specification, roadmap, publication, or runtime state changed.
- **Evidence and minimum policy:** Task 2.1 records the complete installed
  component identities and runs one no-retry bounded smoke observation in the
  disposable project. A passing observation creates an exact candidate tuple,
  not a general minimum. Tasks 8.3–8.5 must pass the real provider, archive,
  and history journeys before that exact tuple becomes supported. Any later
  lower bound or range requires equivalent evidence for the oldest claimed
  combination.
- **Architecture and burden:** The compatibility contract is a small declared
  adapter table, not a daemon, registry, or runtime state owner. Existing
  `governed-publication-policy` fixtures cover supported and unsupported tuples
  and missing capabilities; no new test family or proof apparatus is needed.
- **Coverage and rigor:** `bounded`, context-integrated Verification against
  stable checkpoint `dac47da6c55b1df8ea8ecfbe47f21527964e171c`.
  The correction changes only compatibility admission, its evidence order,
  documentation obligation, and fail-closed diagnostics. All unrelated
  Findings 1–7 and their proof remain reliable.
- **Archive applicability:** The `governed-work` requirement remains `ADDED`.
  The `change-execution` requirement remains `ADDED`. No accepted scenario is
  removed or replaced, and the correction creates no new conflict with the
  four `MODIFIED` requirement blocks.
- **Validation and stability:** Exact-version preflight is healthy; Status
  reports complete planning; Show reports the expected eight operations;
  strict validation passes; task parsing reports 29 units; and
  `git diff --check` passes. Feedback Item 1 is resolved and the plan is stable
  and Apply-ready. Plan Review grants no implementation or later lifecycle
  authority.

## Agent occupancy policy correction

### Feedback Item 2: trust the owner instead of enforcing agent-count occupancy

- **Source and authority:** During Change Execute entry, live admission blocked
  because two idle Paseo agents shared the canonical workspace. The owner
  clarified that idle agents are acceptable, then directed that Governance
  should trust the user not to run two agents in one workspace and should not
  enforce that condition for now. The owner explicitly waived the existing
  occupancy prerequisite and directed the workflow to continue.
- **Assessment:** `accept`; blocking plan correction. The current adapter
  treats every state except `closed`, `archived`, and `error` as active, so two
  idle historical sessions become conflicting occupants. More importantly,
  any agent-count admission rule now contradicts the owner's selected policy.
- **Before and after:** Before, admission inventories agents in the canonical
  workspace, selects at most one reusable provider, and blocks ambiguous or
  additional occupancy. After, admission does not admit, block, or claim
  workspace safety from agent counts or statuses. It may still observe an
  exact agent identity for provider handoff, postcondition verification, or
  completion cleanup, but admission trusts the owner to avoid concurrent
  target work.
- **Preserved meaning:** Keep one canonical Paseo workspace and governed Git
  lineage per change; exact repository, branch, checkpoint, cleanliness,
  divergence, Git-operation, compatibility, capability, provider, placement,
  publication, and recovery checks; old-process handoff obligations; and
  completion-time guards that prevent archiving a workspace still needed by
  an agent, terminal, service, shared reference, lock, or recovery state.
- **Removed work and risk:** Remove admission-time occupancy inventory,
  `workspace-occupied` blocking, occupied-state tests and diagnostics, and
  documentation that promises enforcement. No replacement coordination or
  session registry is added. The accepted risk is that concurrent agents may
  operate in one workspace if the owner starts them; this run records the
  prerequisite as `waived`, not passed.
- **Affected planning surfaces:** `proposal.md`, `design.md`, `tasks.md`, the
  `governed-work` delta, and this review record. Other lifecycle deltas remain
  unchanged because their shared-admission references inherit the corrected
  canonical contract; completion retains its separate destructive-cleanup
  occupancy safeguards.
- **Evidence and acceptance consequences:** Automated Evidence 1, 3, 4, 6,
  and 7 require bounded reassessment where they relied on agent-count
  admission. Existing Git-lineage, compatibility, provider, archive, and
  owner-visible transition evidence remains reusable unless the implementation
  correction changes one of its assumptions. Human Acceptance 1-3 remain
  undecided.
- **Disposition and route:** Plan correction through Change Update, bounded
  Plan Review, Change Execute, and the originating Change Review. The owner's
  prior execution direction covers the corrected implementation sequence once
  the plan is stable; it grants no acceptance, completion, publication, or
  deployment authority.

## Agent occupancy Change Update return

- **Correction scope:** Change Update revised `proposal.md`, `design.md`,
  `tasks.md`, the `governed-work` delta, and this record. No implementation,
  accepted specification, roadmap, publication, acceptance, or external Paseo
  state changed.
- **Changed protected meaning:** Shared workspace admission no longer admits,
  blocks, or claims workspace safety from agent counts or statuses. It trusts
  the owner to avoid concurrent target work while preserving exact agent
  identity where provider handoff, postcondition verification, or completion
  cleanup requires it. The implementation and documentation work needed to
  remove that enforcement is reopened in tasks 2.2-2.4, 4.3-4.4, 7.1-7.3,
  and 8.2.
- **Preserved protected meaning:** One canonical Paseo workspace and Git
  lineage per change, all non-occupancy admission checks, exact provider
  placement and handoff, native harness behavior, internal/external review
  boundaries, and completion-time checks that prevent destructive archive
  while resources still need the workspace remain unchanged.
- **Archive applicability:** OpenSpec 1.8.0 still reports eight delta
  operations. `governed-work` remains an `ADDED` requirement, so it has no
  accepted counterpart to merge. The corrected full requirement retains every
  prior scenario and adds the owner-operated agent-count scenario. The
  separate `change-completion` delta retains active-resource and occupancy
  cleanup guards unchanged.
- **Evidence effects:** Automated Evidence 1, 3, 4, and 7 require bounded
  requalification. Automated Evidence 2 and 5 are unaffected. Automated
  Evidence 6 remains applicable to completion cleanup, but task 8.2 must
  confirm that the implementation correction did not weaken its assumptions.
  Human Acceptance 1-3 remain undecided.
- **Waiver and limitation:** Live admission continued to report the two idle
  agents as `workspace-occupied`. The owner waived that exact repository
  prerequisite for this target and result. It is recorded as `waived`, not
  passed; concurrent target work remains an owner-operated risk.
- **Return route:** Automatic bounded Plan Review, then Change Execute under
  the owner's existing execution direction if the corrected plan is stable.

## Agent occupancy bounded Plan Review

- **Preflight and scope:** Automatic bounded return from correction checkpoint
  `b3b81ee1a43e6745b054cbddc516f2a12a4fe710`. Review covered the proposal,
  design, nine reopened task units, `governed-work` delta, archive
  applicability, evidence effects, and this record. No roadmap relationship or
  strategic effect exists.
- **Review result:** The owner-selected policy is complete and internally
  coherent after one precision correction. Admission may observe an exact
  agent identity for provider handoff, postcondition verification, or
  completion cleanup, but it may not admit, block, or claim workspace safety
  from agent counts or statuses. This is the smallest complete correction and
  adds no registry, coordinator, lock, or session router.
- **Preserved safety boundary:** Exact repository, branch, checkpoint,
  cleanliness, divergence, Git-operation, compatibility, capability,
  provider, placement, publication, and recovery checks remain required.
  Change Complete still blocks destructive archive while any active resource
  needs the workspace.
- **Validation and proof plan:** OpenSpec 1.8.0 preflight is healthy, Status
  reports complete planning, strict validation passes, the task ledger reports
  20 complete and nine remaining units, and `git diff --check` passes. The
  existing test family is sufficient; focused non-enforcement and placement
  cases plus broader risk-justified validation are required before delivery.
- **Waiver:** The live adapter still reports the two idle agents as
  `workspace-occupied`. The owner waived only that prerequisite for this
  correction and execution sequence. The result is `waived`, not passed, and
  does not establish absence of concurrent target work.
- **Stability and route:** The corrected plan is stable and Apply-ready. The
  owner's original execution request plus explicit waiver authorizes immediate
  Change Execute for the nine remaining units. Completed delivery returns to
  the originating Change Review; Human Acceptance 1-3 remain undecided.

## Agent occupancy wording correction

- **Source and authority:** After reviewed delivery, the owner asked why the
  durable contract needed to say agent counts were not a Paseo gate when the
  prior public contract had never defined such a gate, then approved removing
  that wording.
- **Assessment:** `accept`; bounded plan and documentation correction. The
  implementation must continue to omit `workspace-occupied` admission logic,
  and the regression test must preserve that behavior. Public guidance and the
  delta requirement should state only the admission checks that exist rather
  than teaching a nonexistent negative rule.
- **Changed surfaces:** Remove agent-count/status explanations from the
  proposal, design, task descriptions, `governed-work` delta, README, governed
  Git guide, harness and Operations standards, and affected lifecycle skills.
- **Preserved meaning:** Exact Git/workspace, compatibility, capability,
  provider, placement, and postcondition checks remain. Completion continues
  to retain a workspace while active resources need it. The review, findings,
  and evidence records preserve the removed behavior, owner decision, waiver,
  implementation result, and proof limitations.
- **Route:** Change Update -> bounded Plan Review -> Change Execute -> this
  originating Change Review. Human Acceptance 1-3 remain undecided.

## Agent occupancy wording Change Update return

- **Correction:** The proposal, design, tasks, and `governed-work` delta now
  omit explanatory agent-count/status policy. The requirement still defines
  every positive admission condition and scenario. No implementation, test,
  accepted specification, roadmap, external state, or acceptance changed.
- **Archive applicability:** `governed-work` remains one complete `ADDED`
  requirement with every applicable positive scenario retained. Removing the
  explanatory negative scenario does not omit or replace an accepted scenario
  because this capability has no accepted counterpart yet.
- **Return route:** Automatic bounded Plan Review of the wording-only plan
  correction, followed by the already-authorized delivery cleanup if stable.

## Agent occupancy wording bounded Plan Review

- **Checkpoint and admission:** Reviewed clean correction checkpoint
  `12ae9e742ed2e03b181b9bc834619e486390a670`; live Paseo admission returned
  `admitted-here` for the exact branch, checkpoint, workspace, and provider.
- **Result:** `pass`. The corrected plan is complete, internally coherent, and
  Apply-ready. It defines the positive admission contract without adding a
  negative rule for a condition the contract never otherwise introduced.
- **Preserved behavior:** The implementation continues to omit the obsolete
  occupancy decision, its regression test remains, exact provider handoff and
  completion checks remain, and historical review and evidence retain the
  owner decision and prior waiver.
- **Route:** Resume Change Execute for the bounded documentation and lifecycle
  wording cleanup, then return to the originating Change Review. Human
  Acceptance 1-3 remain undecided.
## Change Update return: qualified comparison base

- **Source correction:** Change Review accepted CR-4 at
  `234aa47efa2e9a0f9bc843ef99ddc4cd40de4143`. The owner confirmed the exact
  comparison-base behavior, prohibited approaches, focused evidence, and route
  back through Plan Review, Execute, and the originating Review.
- **Protected meaning:** The plan now distinguishes the qualified comparison
  ref from the governed local branch and remote publication destination. An
  independent change uses its fetched published default ref; a dependent
  change uses its qualified prerequisite ref. OSGK computes one merge-base SHA
  and uses it for both cumulative files and the complete cumulative commit
  list. Existing workspaces remain usable, and missing workspaces still use
  Paseo's supported `checkout-branch` operation.
- **Preserved boundaries:** No Paseo fork, private build, installation,
  undocumented metadata edit, branch rename, remote deletion, force update,
  history rewrite, persistent registry, controller, or future-release
  prerequisite is planned. An opaque or misleading Paseo Changes/Commits panel
  is unverified presentation evidence, not an admission failure, unless a
  lifecycle decision relies on that panel.
- **Changed planning paths:** `proposal.md`, `design.md`, `tasks.md`, and the
  existing `governed-work`, `change-initiation`, `change-update`, and
  `change-review` delta specifications. Findings and evidence retain the
  source review and authoritative 22-commit comparison.
- **Proof effects:** Automated Evidence 8 and tasks 9.1-9.4 add focused
  coverage in the existing helper and `governed-publication-policy` family.
  Prior compatibility, provider-placement, isolated-review, completion,
  archive, and Human Acceptance evidence remains unchanged; acceptance
  readiness stays withdrawn until corrected delivery returns to Change Review.
- **Archive applicability:** OpenSpec `1.8.0` reports eight delta operations.
  Direct comparison with the accepted specs preserves every existing
  applicable scenario; the correction expands only the already-modified
  initiation and review requirements and the already-added shared and update
  requirements. `skip_specs` remains absent.
- **Rewrite reconciliation:** Owner-facing proposal text was simplified by
  combining duplicate `governed-work` capability statements. Exact CLI flags,
  Git ref roles, merge-base requirements, prohibitions, scenarios, and
  lifecycle gates were substantially retained because they are normative.
  No ambiguity remains for Plan Review.
- **Return packet:** Immutable run base
  `234aa47efa2e9a0f9bc843ef99ddc4cd40de4143`; current tree changes only the
  listed existing planning and record paths. Plan Review must apply a
  minimum-sufficiency challenge before any implementation authority is used.

## Qualified comparison-base bounded Plan Review

- **Preflight:** Automatic bounded return from Change Update checkpoint
  `e67b913019b0da0f77f15e58e390483a561158b5`. The clean governed branch,
  canonical Paseo workspace, OpenSpec root, schema-reported artifacts, and
  action context matched. Live admission returned `admitted-here`.
- **Minimum-sufficiency challenge:** The objective is authoritative bounded
  change evidence even when Paseo presents an opaque or incorrect base. The
  smallest complete baseline is one explicit comparison-ref input to the
  existing stateless helper, one Git merge-base calculation shared by files
  and commits, shared normative guidance, and focused extensions to the
  existing test family. Documentation alone would leave the proof
  non-executable. A Paseo fork, private metadata mutation, persistent registry,
  controller, branch rewrite, or new test architecture would add ownership and
  maintenance without improving OSGK's authoritative Git result; all remain
  excluded.
- **Completeness and coherence:** Proposal, design, four affected delta
  surfaces, and tasks 9.1-9.4 consistently separate comparison base, local
  governed lineage, and remote publication destination. Independent changes
  use the published default ref; dependency-bearing changes use the qualified
  prerequisite ref. Existing workspaces remain untouched, missing workspaces
  retain supported `checkout-branch`, and the Paseo panel is evidence only
  when its effective base agrees.
- **Proof proportionality:** Automated Evidence 8 extends the existing
  `governed-publication-policy` family for the eight named behaviors. It adds
  no new apparatus or broad default rerun. Compatibility, provider placement,
  isolation, archive, completion, and Human Acceptance evidence remain
  reusable because the correction does not change their basis.
- **Archive applicability and validation:** OpenSpec `1.8.0` reports eight
  delta operations and a complete 33-task ledger with four pending delivery
  tasks. Direct accepted-spec comparison preserves every applicable scenario;
  `skip_specs` remains absent. Strict validation and `git diff --check` pass.
- **Stage 2:** `stable`. CR-4 is fully and minimally represented in the plan,
  with no new finding, roadmap effect, permission, external effect, or owner
  decision. Change Execute is authorized by the owner's exact sequence to
  implement only tasks 9.1-9.4, then must return to the originating Change
  Review. Human Acceptance remains closed until that review completes.

## Compatibility and writing bounded Plan Review

- **Entry:** Direct owner correction after the delivered-change walkthrough.
  The correction stays inside this change because it narrows the existing
  Paseo compatibility rule and reorganizes documentation already owned here.
- **Minimum sufficiency:** Keep one tested `0.8.0` iOS baseline as diagnostic
  context, warn on other or missing version identities, and block only on a
  failed required capability or concrete incompatible evidence. This permits
  routine Paseo upgrades without a version registry or release-by-release OSGK
  update.
- **Ownership:** The shared harness rule owns the complete admission behavior.
  Lifecycle skills keep only their phase-specific trigger or consequence and a
  link to that rule. The general README keeps one orientation sentence; the
  lineage guide owns the owner-facing explanation.
- **Proof proportionality:** Extend the existing policy family with warning,
  continuation, and concrete-incompatibility cases. No new test family,
  compatibility service, state store, or Paseo integration is justified.
- **Stage 2:** `stable`. The corrected plan is complete, preserves the original
  workspace and comparison-base safeguards, has no roadmap effect, and is
  authorized for bounded execution followed by the originating Change Review.

## Identity-protection bounded Plan Review

- **Entry and preflight:** Automatic return from Change Update checkpoint
  `6529b13cba3b99be918fa9a56270afec76f6e895`. The governed branch, canonical
  Paseo workspace, OpenSpec root, schema-reported artifacts, task ledger, and
  action context matched. Live admission returned `admitted-here` with no
  warning and a clean worktree. OpenSpec `1.8.0` reports a complete plan,
  `isPlanningComplete: true`, four completed artifacts, eight delta operations,
  and 42 ledger units (37 complete, 5 pending). `skip_specs` remains absent
  because accepted behavior changes.
- **Coverage and rigor:** `bounded` and Verification. The correction adds one
  narrow rule and its proof to an already reviewed outcome, so
  context-integrated Stage 1 is proportionate and no isolated reviewer is
  dispatched.
- **Complete-plan readiness:** The proposal, seven delta-specification files,
  design, and task ledger remain complete and coherent. The Evidence and
  Acceptance Plan keeps sequential `Automated Evidence 1-8` and
  `Human Acceptance 1-3` labels. Archive applicability preserves every
  accepted scenario in the modified `change-initiation` requirement (three
  accepted scenarios retained, five added) and adds behavior to the existing
  `governed-work` requirement without replacing accepted meaning.
- **Minimum sufficiency:** The plan adopts the smallest complete correction:
  create the workspace with the OSGK-supplied identity and no first-agent
  naming context, verify the exact identity and postconditions, then start the
  provider and deliver the governed handoff. It keeps Paseo's workspace
  lifecycle and OSGK's governance ownership. It adds no Paseo fork or custom
  build, no global metadata manager, no provider or credential manipulation,
  no OpenRouter-specific subsystem, no dummy agent, no architecture-wide
  workspace-mode switch, no naming registry, and no generalized interception
  of Paseo model calls.
- **Plan writing:** `design.md` now states the explicit Step A-E sequence plus
  the missing-workspace, existing-workspace, and failure behavior. `proposal.md`
  states the outcome and the metadata boundary and extends Automated Evidence 2
  and 4. `tasks.md` adds creation sequencing, postcondition, provider launch,
  canonical documentation, and proof units. `change-initiation` adds the
  identity/no-naming/verify-before-launch rule and three scenarios;
  `governed-work` carries the shared behavior rule. Change Update rewrote the
  revised decision text in-context, simplifying wording while retaining every
  condition, exclusion, and stop.
- **Documentation review:** The Documentation Plan names the canonical harness
  statement and the owner-facing lineage explanation, and task 7.4 delivers
  them. The plan does not require the owner to change Host or Metadata
  settings, and it adds no configuration instruction.
- **Evidence and acceptance preview:** Automated Evidence 1, 3, 5, 6, 7, and 8
  remain planned against unchanged behavior. Automated Evidence 2 now also
  proves create/verify/launch ordering, absent naming inputs, identity-mismatch
  blocking, reconstruction ordering, and no global configuration or
  architecture mutation. Automated Evidence 4 adds one bounded installed-Paseo
  observation that must show no branch/workspace naming event and no identity
  change. Human Acceptance 1-3 remain the same owner-facing journeys and are
  not requested here.
- **Stage 2:** `stable`; no new finding, plan defect, roadmap effect, or owner
  decision. The corrected plan is complete and coherent. Change Execute still
  requires separately qualified execution authority; this review grants none.

## Pane comparison rollback bounded Plan Review

- **Entry and preflight:** Automatic bounded return from Change Update
  checkpoint `0d012e503994220a5d5994a50002ad25bde6fda4`. The governed branch
  `change/enforce-paseo-governed-workspaces`, canonical Paseo workspace
  `wks_972868e2da6029f9`, OpenSpec root, schema-reported artifacts, and the
  repository-local action context matched. Live admission with
  `--comparison-base origin/main` returned `admitted-here` with no issue or
  warning against a clean worktree. OpenSpec `1.8.0` reports a complete plan,
  `isPlanningComplete: true`, eight delta operations, and 38 ledger units
  (33 complete, 5 pending: the automatic-naming tasks 2.5, 2.6, 3.5, 7.4, 8.6).
  Strict validation, `governed-publication-policy` (27/27), and
  `git diff --check` pass.
- **Coverage and rigor:** `bounded` and Verification. Every changed surface is
  the CR-4 pane-driven comparison machinery in known paths, and the corrected
  protected meaning is the owner-confirmed Stage 2 disposition recorded in
  `findings.md` and `evidence.md`. Context-integrated Stage 1 is proportionate;
  no isolated reviewer is dispatched.
- **Minimum sufficiency:** The corrected plan restores the pre-CR-4 workspace
  contract: qualified creation base, deterministic `change/<change-name>`
  branch/workspace, `branch-off`/`checkout-branch` placement, and Git-native
  review. It removes the admission-required `--comparison-base`,
  `inspectGovernedComparison()`, `repository.comparison`, cumulative
  files/commits, Automated Evidence 8, and tasks 9.1-9.4, and adds one
  non-normative Paseo `0.8.0` `checkout-branch` display note. No new outcome,
  registry, controller, Paseo fork, or metadata mutation is introduced. The
  accepted remote-aware publication rule and the separate automatic-naming
  correction remain.
- **Completeness and coherence:** `proposal.md`, `design.md`, `tasks.md`, and
  the `governed-work`, `change-initiation`, `change-update`, and `change-review`
  delta specifications agree: the comparison subsystem is absent, the qualified
  base and exact branch/checkpoint/workspace postconditions remain, and the
  capability list, Impact list, readiness result (`Automated Evidence 1-7`),
  design decisions, risks, migration, and Documentation Plan no longer carry
  comparison meaning. The proposal still records the removed comparison
  surface nowhere, and the one remaining "comparison" reference is the
  archive-applicability comparison, which is a different concept.
- **Archive applicability:** Direct comparison (OpenSpec `1.8.0`) of the four
  `MODIFIED` requirements against their accepted counterparts preserves every
  accepted scenario. `change-initiation` retains all five two-stage-admission
  scenarios and all three governed-branch scenarios; `change-review` retains its
  four accepted scenarios; `plan-review` is unchanged. The removed
  `Cumulative evidence is reconstructed` scenario and the two `governed-work`
  scenarios were delta-added by CR-4, not accepted behavior. `skip_specs`
  remains absent because Paseo admission behavior still changes.
- **Documentation review:** The Documentation Plan now records the
  reconstructed-`checkout-branch` limitation as a short non-governing note in
  the lineage guide and removes the comparison-base proof instruction. No
  owner-facing workflow is directed to the helper for diff inspection.
- **Evidence and acceptance preview:** Automated Evidence 1-7 and Human
  Acceptance 1-3 remain planned against unchanged behavior. Automated
  Evidence 8 and the CR-4 comparison evidence are superseded and must be
  withdrawn or recomputed by Change Execute; no acceptance is inferred.
- **Stage 2:** `stable`; no new finding, plan defect, roadmap effect, or owner
  decision. Route: **Change Execute -> originating Change Review**. Change
  Execute applies the implementation rollback (helper, shared standards,
  owner guide, `docs/testing.md`, and the pane-specific tests) and supersedes
  the obsolete evidence, then returns to the originating Change Review. Change
  Execute still requires separately qualified execution authority; this review
  grants none. Human Acceptance 1-3 remain closed.

## Model-identity bounded Plan Review

- **Entry and source:** Owner Direction received at local tip `8de97e7a...`,
  with an exact owner waiver of the qualified-Pi-model admission prerequisite
  for this session (target `enforce-paseo-governed-workspaces`; result "apply
  the model-identity correction through Plan Review and Change Update";
  prerequisite "qualified-Pi-model admission"). The Direction requires
  removing model identity from Paseo workspace admission; qualifying the Pi
  provider/session and required Paseo capabilities rather than a universal Pi
  model allowlist; preserving the installed-default Spark failure and the Sol
  known-working fallback as tested-journey evidence; and not inferring that
  other Pi models are unsupported without model-specific evidence.
- **Preflight:** The clean governed branch
  `change/enforce-paseo-governed-workspaces` in canonical Paseo workspace
  `wks_972868e2da6029f9`, base `cd251616...` (equal to `main` and
  `origin/main`), and tip `8de97e7a...`. Live admission returns `blocked` with
  `unsupported-provider-contract` (observed `pi`/`deepseek/deepseek-v4.1-flash`,
  required `openai-codex/gpt-5.6-sol`) plus the eight capability failures
  derived from it. The owner exactly waived that prerequisite; it is recorded
  `waived`, not passed, and this review proceeds under the waiver. OpenSpec
  `1.8.0` reports a complete plan, `isPlanningComplete: true`, eight delta
  operations, a strict validation pass, and the pending naming ledger units
  2.5, 2.6, 3.5, 7.4, and 8.6. Provenance is `human`; Stage 1 is
  context-integrated.
- **Review baseline:** The model allowlist is not plan text. It was introduced
  as Change Review Finding 3 remediation at `9a9388f2...` and appears only in
  `.openspec-kit/lib/paseo-workspace-admission.mjs` (baseline `pi.model` and
  `modelMatches` folded into every capability), `.openspec-kit/bin/...`
  (`--provider-model`), `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/docs/governed-git-lineage.md`, and the focused tests.
- **Coverage and rigor:** `bounded` and Verification. The affected protected
  meaning is one provider-qualification rule inside the already reviewed
  admission outcome.

### Stage 1 assessment (context-integrated)

- **The approved plan is already provider-neutral.** The `governed-work`
  requirement requires only that admission verify every required capability,
  "assume compatibility when required capabilities pass and no concrete
  incompatible behavior is known," and block on a failed capability or
  concrete incompatible evidence. Decision 6 in `design.md` repeats that
  contract and names no model. The implementation added a universal Pi
  allowlist the plan never required.
- **The recorded journey evidence is narrower than the allowlist.**
  `evidence.md` records that Paseo's installed default
  `openai-codex/gpt-5.3-codex-spark` failed on the ChatGPT account and that the
  explicit fallback `openai-codex/gpt-5.6-sol` worked for that bounded run. It
  records no test of any other Pi model.
- **The allowlist overreaches that evidence.** It converts one model-specific
  failure into a general "only Sol works" rule and blocks an otherwise
  available provider/session without model-specific evidence, contradicting
  the plan's "no concrete incompatible behavior" standard.

### Stage 2 disposition

- **MI-1 - the universal Pi model allowlist overreaches the approved
  provider-neutral capability contract - `accept`; blocking bounded
  protected-plan correction.** Admission must qualify the selected
  provider/session and the required Paseo capabilities. Model identity must
  not be a universal gate. Concluding a specific model unsupported requires
  model-specific incompatible evidence. The Spark failure and Sol fallback
  remain recorded tested-journey evidence, not an allowlist.
- **No other Stage 1 finding.** Provider availability, required capabilities,
  version and client warnings, fail-closed ambiguity, and every other
  admission rule are preserved.
- **Correction class:** `plan correction`. **Authority:** the owner's Direction
  and exact waiver. **Route:** Change Update -> Plan Review -> Change Execute
  -> originating Change Review.

### Minimum-sufficiency reconciliation

- **Baseline:** provider/session availability plus the eight required
  capabilities and the recorded compatibility warnings, with no model
  allowlist.
- **Material difference:** remove `pi.model` from the compatibility baseline
  and stop folding model equality into capability qualification; state the
  model-specific-evidence rule in the plan and the standard.
- **Work removed or routed:** the model gate in `lib`/`bin`, the allowlist
  sentence in the harness standard and lineage guide, the model-gate fixtures,
  and the dependent evidence claims. No outcome, capability, safeguard, or
  lifecycle rule is removed.
- **Retained complexity and why:** the compatibility baseline and required
  capabilities remain because they are the admission contract; exact agent
  identity matching stays because it selects the right existing session, not
  because it gates admission.

### Correction packet (Change Update)

- **`specs/governed-work/spec.md`:** add to the admission requirement that
  provider qualification evaluates the selected provider/session and the
  required capabilities; model identity is not a universal admission gate; an
  unsupported-model conclusion requires model-specific incompatible evidence;
  and the recorded default-model failure with an explicit known-working
  fallback remains bounded tested-journey evidence rather than a general
  allowlist.
- **`design.md`:** extend Decision 6 with the provider/session and
  model-specific-evidence rule and remove any implication that a model
  allowlist is part of the contract.
- **`proposal.md`:** align the provider-neutral compatibility bullet so the
  delivered contract is unambiguous.
- **`tasks.md`:** revise task 3.5 to keep exact agent identity, old-process
  stop, and re-admission checks while removing the provider-model admission
  gate; add one implementation/proof unit for removing the allowlist and
  requalifying Automated Evidence 4.
- Preserve the Spark-failure and Sol-fallback evidence and Human Acceptance 2's
  owner-facing journey unchanged.

### Downstream implementation surface (Change Execute after stable review)

- **`.openspec-kit/lib/paseo-workspace-admission.mjs`:** remove `pi.model`
  from `PASEO_COMPATIBILITY_BASELINES` and remove `modelMatches` from
  `observePaseoCompatibility` capability qualification and
  `providerQualification.supported`; keep `providerModel` as an optional launch
  input and exact-agent-selection input.
- **`.openspec-kit/bin/paseo-workspace-admission.mjs`:** keep
  `--provider-model` optional for launch and agent matching; stop requiring or
  gating on it.
- **`.openspec-kit/standards/harness-workspaces.md`:** replace the "Pi is
  supported only with explicit model ..." sentence with provider/session and
  capability qualification plus the model-specific-evidence rule; keep the
  Spark/Sol facts as tested-journey context.
- **`.openspec-kit/docs/governed-git-lineage.md`:** remove the "Pi must use
  `openai-codex/gpt-5.6-sol`" owner-facing rule.
- **`tests/governed-publication-policy.test.mjs`:** replace the model-gate
  fixtures with provider-availability and capability fixtures plus one
  model-specific-incompatibility fixture.
- **`evidence.md` / `findings.md`:** update the affected Pi provider-placement
  claims; preserve the Spark failure and Sol fallback as bounded journey
  evidence.

### Evidence and acceptance preview

- Automated Evidence 4 (provider placement) is requalified: it must prove that
  capabilities and provider/session availability gate admission, that a
  different or absent Pi model does not by itself block, and that concrete
  model-specific incompatibility still blocks.
- Automated Evidence 1-3 and 5-7 and Human Acceptance 1 and 3 are unaffected.
  Human Acceptance 2 keeps its journey but drops the "explicit model required"
  reading; the Spark/Sol record remains. No acceptance is inferred.

### Stage 2

- The plan is **not** stable yet. Route: **Change Update -> Plan Review**. A
  bounded recheck must confirm the corrected plan is coherent and stable
  before Change Execute.

## Model-identity Change Update return and bounded Plan Review

- **Correction scope:** Change Update edited `proposal.md`, `design.md`,
  `tasks.md`, and the `governed-work` delta, and this record. No
  implementation, accepted specification, roadmap, acceptance, or external
  Paseo state changed.
- **Applied packet:** The `governed-work` requirement now states that provider
  qualification evaluates the selected provider/session and required
  capabilities, that model identity is not a universal admission gate, that an
  unsupported-model conclusion requires model-specific incompatible evidence,
  and that the recorded default-model failure with an explicit known-working
  fallback is bounded journey evidence. Two scenarios cover a differing Pi
  model and a recorded model-specific incompatibility. Decision 6, the
  proposal's provider-neutral bullet, and Automated Evidence 4 carry the same
  rule. Task 3.5 drops the provider-model admission gate while keeping exact
  agent identity, old-process stop, re-admission, and clean-destination
  checks; task 10.5 tracks the implementation and proof.
- **Archive applicability:** `governed-work` is an `ADDED` requirement with no
  accepted counterpart. The correction adds two scenarios and changes no
  accepted scenario. OpenSpec `1.8.0` still reports eight delta operations,
  strict validation passes, and `git diff --check` is clean.
- **Coherence:** The corrected plan removes a universal allowlist the plan
  never required and returns provider qualification to the recorded capability
  contract. It preserves the Spark-failure and Sol-fallback evidence, provider
  availability, required capabilities, version and client warnings,
  fail-closed ambiguity, and every other admission rule.
- **Evidence preview:** Automated Evidence 4 is requalified for capability-
  based provider qualification and model-specific incompatibility. Other
  automated labels and Human Acceptance 1 and 3 are unaffected; Human
  Acceptance 2 keeps its journey and drops only the "explicit model required"
  reading. No acceptance is inferred.
- **Stability and route:** The corrected plan is complete and stable. Route:
  **Change Execute -> originating Change Review**. Under the owner's original
  execution direction and exact waiver, Change Execute applies the
  implementation surface above and completes the remaining ledger, then hands
  off to Change Review.

## External-correction Change Update return and bounded Plan Review

- **Entry and source:** Owner direction `Approve` of the correction batch routed
  from the External Change Review Stage 1 return at published `a19d42a1`.
  Working tip `e6b1a0ac`, the linked successor carrying that review record.
- **Correction scope:** Change Update edited `specs/governed-work/spec.md`,
  `design.md`, `proposal.md`, `tasks.md`, and this record. No implementation,
  accepted specification, roadmap, or external state changed.
- **Applied packet (ER-2):** The `governed-work` requirement now states that
  admission qualifies the declared capability contract for the selected
  provider/session against provider availability; those capabilities are a
  declared baseline rather than an independent runtime probe; and a failed
  declared capability or concrete incompatible evidence blocks. Decision 6,
  the proposal's Automated Evidence 4 sentence, and task 10.6 agree. Building a
  capability-probing subsystem remains rejected as disproportionate.
- **Tracking:** Task 10.6 records the ER-1 (`--base` only for `branch-off`),
  ER-2 provenance, ER-3 platform-aware path and command handling, ER-5
  create-never-launches-by-default corrections, and the deterministic fixtures.
- **Archive applicability:** `governed-work` is an `ADDED` requirement with no
  accepted counterpart. OpenSpec `1.8.0` still reports eight delta operations,
  strict validation passes, and `git diff --check` is clean.
- **Bounded Plan Review:** The corrected plan is complete and internally
  coherent; every other protected meaning, safeguard, and stop is unchanged.
  No roadmap effect. Route: **Change Execute -> originating Change Review**,
  then Human Acceptance 1-3.
