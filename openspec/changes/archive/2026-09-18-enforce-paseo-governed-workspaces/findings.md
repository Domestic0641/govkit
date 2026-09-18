# Execution Findings

## Execution Finding 1: required Paseo compatibility identity is unavailable

- **Observation:** Paseo reports CLI `0.8.0`, daemon `0.6.1`, and
  `desktopManaged: false`, but reports no Desktop version or build identity and
  no provider versions.
- **Plan effect:** Task 2.1 requires the no-retry smoke observation to stop on
  missing identity without declaring a candidate tuple, minimum, or range.
  Tasks 2.2 onward cannot truthfully implement admission against a supported
  tuple until the plan owns a supported recovery.
- **Evidence effect:** No provider, Desktop-transition, archive, history, or
  compatibility claim was tested. Existing OpenSpec runtime and workspace
  placement evidence remains reliable.
- **Route:** Return this plan-changing discovery to Plan Review Stage 2. Any
  correction must run through Change Update and stable Plan Review before
  execution resumes.

## Execution Finding 2: shared implementation surfaces have unstable overlap

- **Observation:** The active `confirm-governed-frame` lineage overlaps the
  planned Governance, Operations, lifecycle-skill, documentation, test, and
  distribution surfaces. Its published tip is
  `44fc2c819db8fef517b4a4f4925c198042450489`, and its worktree contains further
  uncommitted changes.
- **Plan effect:** Task 1.1 requires semantic reconciliation before editing
  these shared surfaces. The current unpublished state is still changing the
  action and qualification architecture, so no stable composition target
  exists.
- **Evidence effect:** Entry placement and overlap inventory remain reliable;
  implementation and shared-surface proof have not begun.
- **Route:** Preserve both lineages. Requalify the overlap after the other
  change reaches a stable checkpoint, then update and review this plan if its
  architecture or task ownership must change.

## Plan Review Stage 2 disposition

- **Entry and scope:** Automatic plan-input review from active execution at
  checkpoint `900934faba7e83ee78dc14cbc1b7c6e7c3fe451c`. Coverage is `bounded`
  and rigor is Verification. The review is context-integrated because the
  execution evidence is direct and no independent reviewer can supply the
  missing runtime identity or stabilize the overlapping lineage.
- **Execution Finding 1:** `accept`; blocking plan correction. The plan's
  terminal no-retry branch worked as reviewed, but the installed environment
  cannot establish the complete compatibility tuple on which the remaining
  implementation depends. Change Update cannot select a different identity,
  omit Desktop from the contract, or substitute headless capability evidence
  without an owner-authorized protected-meaning decision.
- **Execution Finding 2:** `accept`; blocking prerequisite. During review the
  overlapping change advanced again to local checkpoint
  `5c88ef099fc221d20cfcc0522fc94f2addf656e7` and retained uncommitted review
  records. Reconciliation against an earlier or dirty tree would not establish
  the shared architecture this change must extend.
- **Preserved meaning and evidence:** Conditional Paseo activation, native
  Codex/Pi preservation, one canonical workspace, stateless admission, and
  fail-closed ambiguity remain unchanged. OpenSpec 1.8.0 health, this change's
  workspace placement, and the two bounded observations remain reliable. No
  candidate tuple, implementation behavior, Automated Evidence 1, or Human
  Acceptance claim is established.
- **Route:** Keep execution paused. Resume Plan Review only after the
  overlapping change has one stable checkpoint and either a complete managed
  Desktop identity is available for the reviewed observation or the owner
  chooses the exact compatibility outcome that Change Update should plan.

## Owner direction: test first on iOS

- **Source:** The owner reported use of both Desktop and iOS, supplied iOS
  version `0.8.0`, and directed, “Let’s test first on iOS.”
- **Disposition:** `accept`; protected-plan correction within this change.
  The first no-retry observation uses the exact CLI `0.8.0`, daemon `0.8.0`,
  and iOS `0.8.0` tuple. Desktop remains a separate later compatibility
  surface and receives no support claim from the iOS result.
- **Preserved meaning:** Compatibility remains evidence-backed and
  fail-closed per active client; all required owner interaction, provider,
  workspace, archive, and history capabilities still require real-use proof.
- **Route:** Change Update, then bounded Plan Review before the iOS smoke
  observation resumes.

## Bounded Plan Review return: iOS-first compatibility

- **Preflight:** Automatic return from correction checkpoint
  `c9c7e382c3851debf744851d459149f6b970213a`; `bounded` coverage and
  context-integrated Verification.
- **Result:** The correction is stable. It changes only the first client and
  observation order: iOS `0.8.0` is tested first with CLI and daemon `0.8.0`.
  Desktop remains a separately qualified client and receives no inferred
  support from an iOS result.
- **Safeguards:** Exact identity, no retry, real owner interaction, canonical
  workspace verification, old-process stop, archive, retained history, and
  fail-closed unsupported-client behavior remain required. No implementation
  or smoke interaction occurred during Update or Review.
- **Validation:** OpenSpec 1.8.0 compatibility preflight, Status, Apply,
  eight-operation delta inventory, direct scenario preservation, strict
  validation, and `git diff --check` pass. `skip_specs` remains absent because
  accepted behavior changes.
- **Route:** Resume Change Execute at task 2.1 under the existing execution
  authority and run the one no-retry iOS observation.

## Execution Finding 1 resolution: iOS candidate established

The owner-authorized iOS-first correction and daemon repair resolved the
identity prerequisite for the initial observation. The exact CLI `0.8.0`,
daemon `0.8.0`, and iOS `0.8.0` smoke passed once without retry, including
visible owner interaction, exact workspace identity, archive, worktree
release, and retained closed history. Execution Finding 1 remains applicable
to Desktop: Desktop is unsupported until separately identified and tested.

## Owner decision: keep CLI and Paseo outcomes independent

The owner accepted the recommendation to keep this Paseo change separate from
the CLI-agent-actions work. A read-only `git merge-tree` composition of
`fc0c24534d1be6dccb64da64fa7fda00b8e7110c` with
`9bf88004192a05129fcf8ac6700e8b30871e24a3` found no conflict in the shared
Governance, lifecycle-skill, harness, test, or distribution paths this change
must edit. Conflicts were limited to unrelated historical roadmap and
improvement records. Neither branch was moved. The change that completes
second will reconcile only the first change's accepted shared effects through
its own update and review route.

## Plan correction: reserve accepted-spec synchronization for completion

- **Observation:** Reviewed task 7.2 and the migration/documentation plan
  scheduled accepted-spec edits during Change Execute, while the governing
  Execute contract prohibits those edits and Change Complete owns delta-spec
  synchronization after review and explicit acceptance.
- **Stage 2 disposition:** `accept`; bounded protected-plan correction. The
  owner approved removing accepted-spec edits from Execute, retaining the
  delta specifications as the delivery contract, and deferring synchronization
  to Change Complete. Implemented behavior, evidence, and acceptance meaning
  remain unchanged.
- **Affected planning paths:** `design.md` and `tasks.md`. `skip_specs` remains
  absent because the change still modifies accepted behavior and retains seven
  schema-reported delta specifications.
- **Return route:** Change Update -> bounded Plan Review -> Change Execute.

## Bounded Plan Review return: accepted-spec sequencing

- **Preflight:** Automatic return from correction checkpoint
  `cdc6ab390dfde362a50cc928ae3dc251d6faf215`; `bounded` coverage and
  context-integrated Verification.
- **Result:** Stable. The correction removes one lifecycle contradiction by
  keeping delivery against the seven delta specifications and reserving their
  accepted-spec synchronization for Change Complete. It changes no requirement,
  scenario, implementation, proof claim, Human Acceptance prompt, dependency,
  external effect, or roadmap relationship.
- **Readiness and archive applicability:** The schema-reported proposal, seven
  delta-spec paths, design, and task ledger remain complete and coherent.
  `skip_specs` remains absent. Every delta still modifies an existing accepted
  capability and remains applicable to later archive synchronization.
- **Validation:** OpenSpec `1.8.0` compatibility preflight, status, strict
  validation, focused correction diff, and `git diff --check` pass.
- **Route:** Resume Change Execute under the owner's existing execution
  authority. Automated Evidence 7 and final delivery validation remain; Human
  Acceptance 1-3 remain prepared and unrequested.

## Change Review Stage 1: live enforcement is incomplete

- **Baseline and isolation:** Automatic first-delivery review froze
  `798722cf093209345432b21eacb63496b6de22e1` against `origin/main` at
  `cd25161674b7541bf38c50a7c3c952388273947f`. Isolated Stage 1 verified the
  same clean HEAD before and after inspection and created no branch, worktree,
  Paseo workspace, commit, or other durable resource.
- **Review Finding 1 — critical:** The live command hard-codes capability,
  established-branch, and checkpoint facts; identifies only a workspace whose
  cwd equals the caller's cwd; misses one conflicting occupant; and prints a
  decision without executing or verifying `branch-off`, `checkout-branch`,
  provider startup, or archive. The pure planner returns operation labels but
  performs no effect. This does not satisfy the approved live-enforcement
  design or governed-work requirements.
- **Review Finding 2 — high:** Automated Evidence 1-6 overstates live coverage.
  Existing fixtures primarily supply synthetic facts and assert returned
  labels. They do not prove target-relative live inventory, resource-invariant
  internal review, provider effects, archive effects, or postconditions.
- **Review Finding 3 — high:** Pi's default model failed, while the successful
  journey used explicit `openai-codex/gpt-5.6-sol`. The delivered adapter does
  not accept, verify, or pass that model, so its general Pi provider-placement
  claim can repeat the known failure.
- **Review Finding 4 — medium:** Human Acceptance 1-3 lack per-label evidence,
  expected results, and safe alternatives. Human Acceptance 2 also depends on
  the missing explicit-model Pi contract.
- **Stage 2 disposition:** `accept` all four findings. Findings 1-3 are
  implementation and proof defects against already-approved design, not a new
  outcome or roadmap effect. Finding 4 is an acceptance-packet record defect.
  Archive applicability remains structurally valid, but acceptance readiness
  is blocked.
- **Route:** Change Execute remediation under existing authority, then return
  to this Change Review. Implement observed target-relative inventory, a
  supported effect-and-verification boundary, explicit qualified Pi model
  selection, live-effect fixtures, corrected evidence claims, and complete
  Human Acceptance packets.

## Change Review finding remediation

- **Findings 1 and 2:** Resolved by target-relative live inventory, the
  supported effect runner and postcondition verifier, expanded focused tests,
  and two real command-driven creation/reconstruction/archive observations.
- **Finding 3:** Resolved by making explicit
  `openai-codex/gpt-5.6-sol` part of the Pi provider contract, rejecting absent
  or different Pi models, passing the model to startup, and documenting the
  installed default as unsupported. The owner's later model-identity
  correction supersedes the universal model allowlist while preserving the
  Spark failure and Sol fallback as bounded tested-journey evidence.
- **Finding 4:** Resolved by a complete Human Acceptance 1-3 packet with
  per-label evidence, requested decision, expected result, and safe
  alternatives. No acceptance is inferred.
- **Return route:** Re-enter the originating Change Review at the remediation
  checkpoint after full validation.

## Model-identity correction return

- **Source:** Owner Direction with an exact waiver of the qualified-Pi-model
  admission prerequisite (target `enforce-paseo-governed-workspaces`; result
  "apply the model-identity correction through Plan Review and Change Update";
  prerequisite "qualified-Pi-model admission"). The admission helper stayed
  `blocked` for this session's Pi model; the prerequisite is recorded
  `waived`, not passed.
- **Change:** Admission qualifies the selected provider/session and required
  capabilities instead of maintaining a universal Pi model allowlist. A
  differing model does not by itself block; a specific model is treated as
  unsupported only with model-specific incompatible evidence.
- **Preserved:** the Spark failure and Sol fallback as bounded tested-journey
  evidence; provider availability; required capabilities; version and client
  warnings; fail-closed ambiguity; and exact-agent selection.
- **Superseded:** Review Finding 3's remediation claim that Pi requires
  `openai-codex/gpt-5.6-sol` and that absent or different models are rejected.
- **Return route:** originating Change Review at the execution checkpoint.

## Change Review bounded return: acceptance-ready

- **Baseline:** Context-integrated bounded review of remediation checkpoints
  `9a9388f256c31c17a375dc528fcad5fb5b6abe9f` and
  `80657305b607cf66e2c9ed194f1ea59462cb3768` against the frozen first-delivery
  findings.
- **Result:** Findings 1-4 are resolved. Direct inspection confirms
  target-relative inventory, observed compatibility/provider preconditions,
  exact Pi model enforcement, supported creation/reconstruction/resume/archive
  effects, postcondition verification, corrected proof scope, and complete
  acceptance packets. An eligible existing provider is resumed rather than
  duplicated.
- **Live re-entry:** At the final clean checkpoint, the command identified the
  current managed workspace, excluded the exact current agent, reported no
  conflicting occupant, and returned `admitted-here` with no issue.
- **Validation and evidence reuse:** The remediation full suite passed 126/126.
  The later resume-only correction passed its affected focused family 19/19;
  unaffected full-suite results remain applicable. Strict OpenSpec validation,
  exact-version preflight, generated checks, inventory, executable mode, diff,
  and bounded secret scan pass. Archive applicability remains valid.
- **Stage 2:** Stable and acceptance-ready. Human Acceptance 1-3 remain the
  only retained gate; no acceptance is inferred from conformance interaction.

## External Change Review Stage 1 return: admission corrections required

- **Source and baseline:** Owner-supplied external Stage 1 packet for
  `enforce-paseo-governed-workspaces`, repository
  `Domestic0641/openspec-governance-kit`, checkpoint
  `07720a45822562fc78301cf3694d2e6431d5903c`, remote branch
  `change/enforce-paseo-governed-workspaces`, and comparison base
  `cd25161674b7541bf38c50a7c3c952388273947f`. Local Preflight verified the
  same clean branch and checkpoint in the canonical Paseo workspace. The
  packet performed eligible read-only Change Review Stage 1 work and granted
  no mutation, acceptance, or lifecycle authority.
- **CR-1 — `accept`; blocking local correction:** Live inventory sets
  `checkpointAvailable` when the established branch merely resolves, while
  `checkout-branch` is allowed from that fact. It does not first prove that
  the established branch resolves to the required checkpoint. A wrong branch
  tip can therefore cause Paseo effects before the destination postcondition
  reports the mismatch. Require the exact reviewed checkpoint relationship
  before selecting `checkout-branch`, and prove correct tip, wrong tip,
  unavailable checkpoint, and zero effects for both blocked cases.
- **CR-2 — `accept`; blocking local correction:** The pure decision rejects
  every `localCheckout && changeMutation` input, including the required Local
  entry that performs read-only qualification and automatically places the
  work in the canonical Paseo workspace. Preserve the prohibition on target
  artifact writes in Local, but allow the authorized branch-off or
  replacement/resume transition. Prove Local initiation, Local entry with an
  existing canonical workspace, and no protected Local artifact write.
- **CR-3 — `accept`; bounded blocking local correction:** The effect verifier
  finds any recent agent matching the destination workspace and provider
  instead of binding verification to the selected or newly returned agent.
  Bind the postcondition to that exact identity, verify its destination Git
  identity, preserve the current/old agent identity needed to establish no
  old-process target delivery, and repeat one real wrong-place
  replacement/resume journey through the delivered helper. Owner-visible
  transition remains Human Acceptance evidence; no UI attestation, session
  router, registry, or generalized controller is added.
- **N-1 — `accept`; nonblocking local clarification:** Caller-supplied client
  kind and version remain invocation preconditions, not independently
  observed active-client facts. Narrow any contrary documentation or evidence
  language while editing the affected surfaces.
- **N-2 — `defer`; no change:** Duplicate matching project registration is a
  hypothetical assurance opportunity without current evidence. It creates no
  scope or acceptance gate.
- **N-3 — `reject`; no change:** The explicit tested Pi model and ordinary
  startup failure/recovery behavior are sufficient. Do not add a provider
  model-catalogue query before every placement.
- **Plan and roadmap effect:** None. CR-1 through CR-3 correct implementation
  and proof against the existing design, tasks, and delta specifications.
  They add no protected-plan meaning and no roadmap-layer effect.
- **Acceptance status and route:** Acceptance readiness is withdrawn. Human
  Acceptance 1-3 remain undecided and must not be requested until the bounded
  correction returns through Change Execute and this originating Change
  Review. Reuse unaffected evidence; repeat focused admission/effect tests,
  Local-to-workspace behavior, established-branch mismatch behavior, one real
  wrong-place replacement/resume journey, and only broader checks whose basis
  the correction invalidates.
- **Source preservation:** The canonical findings and evidence records retain
  the packet's material conclusions, reasons, rejected expansions,
  limitations, checkpoint provenance, and recheck boundary. A separate copy
  of the full packet would add no useful reconstructability and is not
  retained.

## Change Execute correction return: admission and owner-operated concurrency

- **CR-1 resolved:** Live inventory now marks an established checkpoint
  available only when the established branch resolves to the exact required
  checkpoint. `checkout-branch` requires that exact relationship even when a
  remote contains the checkpoint. Focused tests cover correct, wrong, and
  unavailable checkpoint inputs; blocked inputs select no operation and cause
  no Paseo effect.
- **CR-2 resolved:** The pure decision no longer blocks merely because entry
  begins in Local. Local initiation may select `branch-off`, and Local entry
  with an existing canonical workspace may select replacement or resume.
  Target mutation remains confined to the destination workspace by the
  lifecycle consumer and effect postcondition.
- **CR-3 resolved:** The effect runner preserves the exact agent identity
  returned by startup or supplied for resume. Post-effect verification binds
  that exact identity to the destination workspace and provider instead of
  selecting any recent matching agent, and records the old caller identity.
- **Owner policy correction resolved:** Admission no longer admits, blocks, or
  claims workspace safety from agent counts or statuses. Exact agent identity
  remains available for handoff, postcondition verification, and completion
  cleanup. Git/worktree occupancy and destructive archive safety remain
  unchanged.
- **N-1 resolved:** Canonical harness and installed-user guidance now states
  that client kind and version are caller-supplied qualification inputs, not
  independently observed active-client facts.
- **N-2 and N-3 preserved:** No duplicate-project registry, provider catalogue,
  session router, coordinator, lock, or generalized controller was added.
- **Return route:** Completed delivery returns to the originating Change
  Review. Human Acceptance 1-3 remain undecided and no acceptance is inferred.

## Change Review bounded return: acceptance-ready after admission correction

- **Preflight:** Automatic bounded review of clean delivery checkpoint
  `823744100b1fd654e7901534e9711e14474c0a91` against stable-plan checkpoint
  `a3c7447abaafa26de9eb4ad24dcab9b4c6b088d0` and external findings CR-1 through
  CR-3 plus N-1. The canonical branch, Paseo workspace, checkpoint, OpenSpec
  root, task ledger, and action context matched. Live admission returned
  `admitted-here` with no issue.
- **Stage 1:** Context-integrated Verification was proportionate for a bounded
  correction. Direct inspection confirmed exact established-checkpoint
  qualification, Local placement transitions, exact returned/resumed agent
  binding, owner-operated concurrency, preserved archive safety, and the
  caller-supplied client-identity clarification. No implementation overbuild,
  plan defect, roadmap defect, or new material finding was found.
- **Completeness and correctness:** OpenSpec reports 29/29 tasks complete and
  eight applicable delta operations. The corrected implementation and focused
  scenarios cover every invalidated claim. Prior unaffected provider,
  compatibility, isolated-review, and completion evidence remains applicable.
- **Coherence and minimality:** The result removes two decision blockers and
  narrows one verifier to exact identity. It adds one small pure selector and
  no persistent state, registry, coordinator, lock, session router, provider
  catalogue, or roadmap effect. Documentation consistently separates
  admission from Git/worktree occupancy and completion cleanup.
- **Stage 2:** CR-1, CR-2, CR-3, N-1, and the owner-directed occupancy-policy
  correction are resolved. N-2 remains deferred with no change and N-3 remains
  rejected with no change. The delivery is stable and acceptance-ready.
  Human Acceptance 1-3 remain the only gate; no acceptance is inferred.

## Agent occupancy wording cleanup review

No finding. Public and normative surfaces no longer introduce a negative
agent-count rule. Admission behavior, regression coverage, exact provider
handoff checks, and completion archive safety remain intact; historical
records retain the owner decision and prior waiver.

- **Reviewed checkpoint:** `6ca32b79c7ba93beb7d35e914db379750d225e8a`.
- **Validation:** Live admission returned `admitted-here`; focused admission
  tests passed 23/23; affected documentation, distribution, and governance
  tests passed 20/20; exact-version preflight, strict OpenSpec validation, and
  `git diff --check` passed.
- **Disposition:** The wording correction is stable and acceptance-ready.
  Human Acceptance 1-3 remain undecided; no acceptance is inferred.

## External Change Review Stage 1 return: qualified comparison base required

- **Source and baseline:** Owner-supplied external Stage 1 correction handoff
  for checkpoint `1468d892debe24da30a2d57eec979d2d3efa6671` on
  `change/enforce-paseo-governed-workspaces`, with qualified comparison ref
  `origin/main` and original base checkpoint
  `cd25161674b7541bf38c50a7c3c952388273947f`. Local Preflight verified the
  same clean branch and checkpoint in the canonical Paseo workspace.
- **CR-4 — `accept`; blocking protected-plan correction:** Branch and
  checkpoint identity do not establish the comparison base used to present a
  governed change. Paseo showed only the four-commit correction range from
  `07720a45822562fc78301cf3694d2e6431d5903c` to the reviewed tip and reported
  zero commits, while the authoritative Git comparison from `origin/main`
  contains 22 commits, 35 changed files, and `+2552 / -7`. The approved plan
  does not yet carry a distinct qualified comparison-base input through
  initiation, reconstruction, admission, review, and cumulative evidence.
- **Disposition and boundary:** This is a bounded correction within the same
  outcome and has `no roadmap change`. Change Update must add the explicit
  `--comparison-base <ref>` input to the existing thin helper and shared rule,
  use the already-qualified independent or prerequisite base, and derive both
  cumulative file and commit evidence from one computed merge-base SHA. A
  same-named remote topic branch, tracking configuration, `pushRemote`, or
  earlier topic checkpoint must not become the comparison base.
- **Minimum-sufficiency constraints:** Do not fork, privately build, install,
  or mutate Paseo; edit undocumented Paseo metadata; rename or rewrite the
  governed branch; delete or force-update the remote topic branch; add a
  registry, controller, or durable state store; or make a future Paseo release
  a prerequisite. Existing correct workspaces remain usable. A misleading or
  unverifiable Paseo Changes/Commits panel is unverified presentation evidence,
  not failed Git/workspace admission, unless a lifecycle decision relies on it.
- **Required route:** Acceptance readiness is withdrawn. Route Change Review
  -> Change Update -> Plan Review -> Change Execute -> this originating Change
  Review. Plan Review must challenge minimum sufficiency; execution must extend
  the existing helper and `governed-publication-policy` family only as needed.
  Human Acceptance remains closed until the originating review verifies the
  corrected cumulative comparison.
- **Source preservation:** These canonical records retain the handoff's
  material finding, exact evidence, exclusions, upstream limitation,
  correction boundary, regression obligations, and return route. A separate
  packet copy would add no useful reconstructability and is not retained.

## Change Execute correction return: qualified comparison base

- **CR-4 resolved:** Live admission now requires `--comparison-base <ref>`,
  resolves that ref independently, computes one merge-base SHA with the
  governed tip, and reports both cumulative file data and the complete commit
  list from that SHA. The comparison is verified again after a supported
  workspace operation.
- **Role separation:** Independent changes use the qualified published default
  ref; dependency-bearing changes use the qualified prerequisite ref. The
  governed local branch and remote topic branch remain lineage and publication
  identities. Tracking configuration, `pushRemote`, and an older topic tip do
  not select the comparison base.
- **Paseo boundary:** Existing workspaces are not recreated for presentation,
  missing workspaces still use `checkout-branch`, and an unverifiable Paseo
  Changes/Commits panel is nonblocking presentation evidence. No Paseo source,
  private metadata, branch history, remote ref, registry, or controller was
  mutated or introduced.
- **Return route:** Completed tasks 9.1-9.4 return automatically to the
  originating Change Review. Human Acceptance remains closed until that review
  verifies the cumulative result.

## Originating Change Review bounded return: qualified comparison verified

- **Preflight:** Automatic bounded review of clean delivery checkpoint
  `584ae9895c3bba576fee1a150b46867f1e84c0b5` against stable corrected plan
  checkpoint `2392199e5ed1ea2d370367a14c7ac9c25eb7e3d5`. The governed branch,
  canonical Paseo workspace, OpenSpec root, 33/33 task ledger, and action
  context matched. Live admission with `--comparison-base origin/main`
  returned `admitted-here`.
- **Completeness:** CR-4 and tasks 9.1-9.4 are implemented. The helper,
  standards, installed-user guidance, affected lifecycle skills, existing test
  family, testing guide, and evidence records cover every corrected plan
  surface. No required code, scenario, or documentation action is missing.
- **Correctness:** The helper resolves `origin/main` to
  `cd25161674b7541bf38c50a7c3c952388273947f`, computes that same SHA as the
  merge base with the governed tip, and derives both 36 cumulative files
  (`+3009 / -21`) and the complete ordered 25-commit list from it. The older
  remote topic role remains distinct. Existing-workspace admission passes;
  reconstructed-workspace behavior retains supported `checkout-branch` plus
  independent comparison verification.
- **Coherence and minimality:** Delivery follows the reviewed stateless design:
  one added CLI input and one pure Git comparison reader inside the existing
  helper. It introduces no Paseo fork, private metadata access, branch/history
  rewrite, remote deletion, force update, registry, controller, or new test
  family. The Paseo Changes/Commits panel remains explicitly unverified and
  nonblocking unless relied upon.
- **Validation and evidence reuse:** Focused policy tests pass 26/26 and the
  full suite passes 133/133. Exact OpenSpec `1.8.0` preflight, strict
  validation, Node syntax, distribution/documentation/governance checks,
  bounded secret scan, and `git diff --check` pass. Prior unaffected
  compatibility, provider, isolated-review, completion, archive, and Human
  Acceptance evidence remains applicable.
- **Stage 2:** CR-4 is resolved with no new finding, plan defect, roadmap
  effect, or acceptance invalidation beyond the already withdrawn readiness.
  The correction is stable. Human Acceptance 1-3 may reopen; none is inferred.

## Change Execute correction return: compatibility and writing

- **Compatibility:** Paseo version and client differences now produce
  structured warnings. Admission continues when required capabilities pass and
  no concrete incompatibility is known; failed capabilities and explicit
  incompatible evidence still block.
- **Shared ownership:** The harness standard retains the admission algorithm.
  The six lifecycle skills now contain only a link and the phase-specific
  trigger or archive consequence.
- **Owner documentation:** The README now uses one Paseo orientation sentence.
  The lineage guide uses short sections and lists for checks, placement,
  machine-readable admission, comparison evidence, and recovery meaning.
- **Return route:** Tasks 10.1-10.4 are complete and return automatically to
  the originating Change Review. No acceptance is inferred.

## Change Review Stage 2: Paseo automatic naming and metadata spend

- **Entry and source:** Human entry from the owner's handoff direction about
  completed delivery, received at local tip
  `281b45310abf0697115b83cc9af341e1bdb6d8fc`. The handoff states the owner's
  required outcome, supplies supporting analysis, a recommended disposition,
  explicit exclusions, and a required correction route. Its recommendations
  are advisory and Stage 2 owns the disposition. The handoff grants no
  acceptance, completion, merge, publication, branch, workspace,
  provider-configuration, Paseo-configuration, or implementation authority.
- **Preflight:** Local Preflight verified the clean governed branch
  `change/enforce-paseo-governed-workspaces`, the canonical Paseo workspace
  `wks_972868e2da6029f9`, the qualified base
  `cd25161674b7541bf38c50a7c3c952388273947f` (equal to `main` and
  `origin/main`), and the governed tip `281b4531…`. The published remote topic
  `1468d892debe24da30a2d57eec979d2d3efa6671` is an older ancestor. Live
  workspace admission with `--comparison-base origin/main` returned
  `admitted-here`. Provenance is `human`; Stage 1 is context-integrated.
  OpenSpec `1.8.0` reports a complete plan, 37/37 tasks complete, eight delta
  operations, and a strict validation pass.
- **Review baseline:** The last independently reviewed delivery checkpoint was
  `584ae9895c3bba576fee1a150b46867f1e84c0b5`. It is no longer reachable from
  the governed branch: it was amended to `e0567cb1…` to carry its own review
  records, and `281b4531…` then added the compatibility-and-writing correction.
  The reviewed code and documentation meaning is preserved, so the changed
  surface is one bounded correction plus the record move.
- **Coverage and rigor:** `bounded`. Every changed surface is known: the
  compatibility-warning refactor, the owner-facing writing rewrite, the
  previously reviewed comparison-base and admission behavior, and the new
  owner direction. Context-integrated Stage 1 is required for human entry and
  is proportionate to this scope.

### Owner direction preserved

The owner requires both of the following, and this review preserves them as the
source Direction rather than as an isolated Stage 1 finding:

1. OSGK owns governed branch and workspace identity. Paseo must not
   automatically rename an OSGK-created governed branch or substitute another
   generated identity for the deterministic `change/<change-name>` name.
2. OSGK-triggered governed workspace creation must not spend the owner's
   OpenRouter/API credits generating names OSGK has already supplied.

The owner cannot and does not want to modify, fork, locally compile, or
maintain Paseo. The handoff excludes satisfying the direction by modifying
Paseo, requiring a custom build, editing undocumented metadata, disabling a
provider globally, rewriting `~/.paseo/config.json`, relying on Manual
metadata-model selection, adding an OSGK metadata-generation controller,
switching all creation to `checkout-branch`, or adding a registry, daemon,
lock, naming database, or other persistent OSGK state.

### Stage 1 assessment (context-integrated)

Direct inspection of the delivered helper and plan confirmed the material
facts behind the owner's concern and one important limit:

- The thin helper already emits `paseo workspace create` and
  `paseo agent run --workspace` as separate commands, and the workspace-create
  command carries no prompt, `firstAgentContext`, or `nameContext` payload.
- The helper launches the provider inside one `executePaseoOperation` call and
  verifies the destination identity only afterward. The required
  create -> verify -> launch ordering does not exist today.
- The focused family asserts that create precedes agent-run, but it does not
  assert a verification boundary between them or the absence of a naming
  payload on the create request.
- The proposal, design, and delta specifications never state that OSGK's
  workspace creation must not supply first-agent naming context, must not
  delegate identity to Paseo metadata generation, or must verify identity
  before provider launch.
- Static inspection cannot prove which installed Paseo `0.8.0` call path
  emitted the owner-observed naming event. That fact requires the bounded
  live observation the correction must plan; this review does not upgrade the
  handoff's source inference into local runtime proof.

### Stage 2 dispositions

- **AN-1 — OSGK does not protect its deterministic identity from Paseo
  auto-naming — `accept`; blocking protected-plan correction.** The approved
  Paseo workspace-placement outcome already requires one deterministic
  governed branch/workspace, but the plan does not prohibit OSGK's creation
  path from supplying the naming context that lets Paseo rename that identity.
  This is a defect in the existing outcome, not a new outcome.
- **AN-2 — OSGK creation can cause unnecessary owner-funded metadata
  generation — `accept`; folded into the same bounded correction.** When OSGK
  has already supplied the canonical identity, a separate AI naming call is
  unnecessary spend. The requirement is scoped to the OSGK-managed workspace
  creation/placement path; it does not govern Paseo metadata generation
  generally.
- **Evidence freshness — `accept`; blocking evidence-record defect.** The
  recorded cumulative snapshot (25 commits / 36 files / `+3009 / -21` at
  `584ae989…`) is bound to a checkpoint that is no longer an ancestor of the
  governed branch. The authoritative recomputation at `281b4531…` is 26
  commits / 36 files / `+3152 / -21`. This is a record defect, not another
  architecture or plan requirement; `evidence.md` owns the corrected result.

### Boundary, preserved meaning, and confirmation

- Both findings stay inside `enforce-paseo-governed-workspaces`. They concern
  the same outcome the change already owns: initial Paseo workspace
  establishment, deterministic governed branch identity, provider placement,
  one canonical workspace, owner burden, and the thin runtime helper. No new
  roadmap outcome or separate OSGK outcome is required, so this carries
  `no roadmap change`.
- Unchanged protected meaning: Paseo still owns the Paseo workspace/worktree
  lifecycle; OSGK still owns governance and deterministic branch identity;
  conditional Paseo activation, native Codex/Pi preservation, the qualified
  comparison base, fail-closed ambiguity, and guarded archive all remain.
- The correction does not disable Paseo metadata generation globally, alter the
  owner's providers or credentials, modify Paseo, or govern metadata generation
  outside OSGK-managed workspace creation.
- **Protected-planning confirmation:** The owner's handoff Direction states the
  required outcome, the concrete before-and-after protected-plan revisions,
  the preserved meaning and non-goals, the affected artifacts, and the named
  sequence. Stage 2 records that Direction as the confirmation source for this
  bounded protected-plan correction and routes without repeating the briefing.
  A different intended protected meaning or minimum would return through the
  normal Change Update and Plan Review route.

### Route

- Acceptance readiness is withdrawn only for the affected creation, identity,
  and metadata-side-effect claims. Unaffected review and evidence are
  preserved; Human Acceptance 1-3 remain undecided and stay closed.
- Route: **Change Update -> Plan Review -> Change Execute -> this originating
  Change Review.** The correction must make the creation/provider-transition
  contract explicit (workspace create without first-agent naming context,
  verify the exact identity, then start the provider and supply the governed
  handoff), add the corresponding scenarios and proof, and repeat the bounded
  installed-Paseo creation observation. No implementation authority is
  supplied by the handoff, so Change Execute still requires separately
  qualified execution authority after stable Plan Review.

### Source preservation

These canonical findings and evidence records retain the handoff's material
Direction, requirements, evidence, exclusions, limitations, and route. A
separate copy of the full handoff would add no useful reconstructability and is
not retained.

## Plan Review Stage 2: over-scoped Paseo Files-pane comparison remediation

- **Entry and source:** Human entry from the owner-supplied Stage 2 handoff,
  received while the governed branch sat at local tip
  `0e315d85e13fe7a0d8eb6626e72711a4aa3512dd`. The handoff names owner-reported
  tip `281b4531…`; local execution had already advanced by the separate
  automatic-naming correction in `dd061fcf` and `0e315d85`. The handoff states
  the owner's Direction, supplies supporting Git and Paseo analysis, a
  recommended disposition, explicit exclusions, and a recommended correction
  route. Its recommendations are advisory and Stage 2 owns the disposition. It
  grants no implementation, acceptance, completion, publication, branch,
  workspace, or Paseo-modification authority.
- **Preflight:** Local Preflight verified the clean governed branch
  `change/enforce-paseo-governed-workspaces` in the canonical Paseo workspace
  `wks_972868e2da6029f9`, qualified base
  `cd25161674b7541bf38c50a7c3c952388273947f` (equal to `main` and
  `origin/main`), and local tip `0e315d85…`. The published remote topic
  `1468d892debe24da30a2d57eec979d2d3efa6671` is an older ancestor, so the local
  correction commit is unpublished. Live workspace admission returned
  `admitted-here` with no issue or warning. OpenSpec `1.8.0` reports a complete
  plan, `isPlanningComplete: true`, eight delta operations, and a strict
  validation pass; `governed-publication-policy` passes 27/27 and
  `git diff --check` is clean. Provenance is `human`; Stage 1 is
  context-integrated.
- **Review baseline:** The prior independently reviewed plan correction was the
  qualified comparison-base correction accepted at `234aa47e…`, planned at
  `2392199e…`, and delivered at `e0567cb1…`; the later compatibility-and-
  writing correction is `281b4531…`. This review targets only the comparison
  machinery introduced by that correction.
- **Coverage and rigor:** `bounded` and Focused challenge. Every changed
  surface is the comparison machinery and its proof; protected meaning
  elsewhere is stable.

### Stage 1 assessment (context-integrated)

- **E1/E2 confirmed from local Git.** `git merge-base origin/main HEAD` is
  `cd251616…`; `07720a45…` is 18 commits directly ahead of that base and 0
  behind; `1468d892…` is 22 ahead; `07720a45… -> 1468d892…` is exactly 4 ahead.
  The change is one branch of `main`, not a branch of a branch, and the
  inaccurate pane showed a later correction subrange.
- **E4 confirmed by inspection.** The admission helper's initiation path
  already emits `paseo workspace create --mode branch-off --new-branch
  change/<name> --base <qualified-base>`, the creation mode Paseo documents as
  storing the real base.
- **E3 external evidence.** The upstream `checkout-branch`/existing-branch
  display defect is owner-supplied external evidence. It could not be
  independently fetched in this context (the web reader was unavailable), so it
  is recorded as external and unverified locally. Local behavior is consistent
  with it: this change's workspace was attached through the established-branch
  path and the pane's base became the then-current tip.
- **E5 owner Direction.** The owner states that OSGK governance did not use the
  Paseo Files/Changes pane as review evidence and does not want a parallel diff
  subsystem built around a Paseo display defect.
- **Independent-requirement check.** The accepted `governed-work` remote-aware
  comparison rule (added by the earlier governed-publication correction, not by
  this change) requires publication and verification for a remote consumer; it
  does not require OSGK to compute a merge base or cumulative file/commit list.
  Change Review's diff is otherwise Git-native and already covered by the
  accepted branch/trusted-base/delivered-tip rule. No removed piece therefore
  serves a requirement that existed without reference to the Paseo pane.

### Stage 2 disposition

- **PC-1 — the response to the Paseo display defect became disproportionate —
  `accept`; blocking bounded protected-plan correction.** The correction
  removes a real overreach: an admission-required `--comparison-base`, an
  `inspectGovernedComparison()` merge-base calculator returning cumulative
  files and commits, a `repository.comparison` admission block, panel-evidence
  policy in four delta specifications, shared guidance, owner documentation,
  and focused tests. None is needed for workspace admission or for OSGK's Git
  review evidence.
- **No other Stage 1 finding.** The separate automatic-naming correction
  (AN-1/AN-2) and the evidence-freshness record are untouched and remain
  required.
- **Correction class:** `plan correction`. **Authority:** the owner's Direction
  plus the handoff's concrete before/after, preserved meaning, affected
  artifacts, and route, treated as the protected-planning confirmation source
  for this bounded correction. **Route:** Change Update -> Plan Review ->
  Change Execute -> originating Change Review. The handoff's recommended route
  omitted Change Update; Stage 2 corrects it because only Change Update may
  edit the completed plan.

### Minimum-sufficiency reconciliation

- **Baseline:** the pre-CR-4 plan - qualified creation base, deterministic
  `change/<change-name>` branch and workspace, `branch-off`/`checkout-branch`
  placement, and Git-native review evidence.
- **Material difference:** remove the admission comparison subsystem and its
  normative, documentation, and test surface; keep at most one non-normative
  Paseo `0.8.0` `checkout-branch` display note.
- **Work removed or routed:** the helper comparison input and calculator, the
  admission comparison block, four delta-spec rules/scenarios, the harness and
  Operations comparison paragraphs, the lineage-guide "How OSGK defines the
  change" section and example flag, the testing-guide family clauses, the
  pane-specific tests, Automated Evidence 8, and tasks 9.1-9.4.
- **Retained complexity and why:** the qualified creation base and exact
  branch/checkpoint/workspace verification remain because they are the
  required workspace-creation and lineage facts; the accepted remote-aware
  publication rule remains because it predates this incident and still governs
  remote consumers. No retained runtime comparison feature has an independent
  requirement.

### Correction packet (Change Update)

- **`proposal.md`:** remove the "Carry one separately qualified comparison
  base…" bullet, the "Comparison surface" Impact bullet, Automated Evidence 8,
  and the comparison sentence in "Confirmed Outcome and Authority"; revise the
  `governed-work` capability clause and the "Complete-plan Readiness Result"
  (`Automated Evidence 1-7`). Preserve deterministic branch identity,
  qualified/trusted base, exact workspace placement, reconstruction, and Git
  lineage safety; add no pane-fixing outcome.
- **`design.md`:** remove Decision 10, the comparison goal, the
  different/opaque-comparison-base risk, Migration Plan item 7, the
  comparison Documentation Plan bullet, and the comparison-base non-goal;
  revise Decision 3 Step C so normal Git identity/postcondition checks supply
  the base check, and Decision 4's "checkpoint/comparison relationship" to
  checkpoint/identity. Add one non-normative `checkout-branch` compatibility
  note to the missing-workspace section.
- **`tasks.md`:** remove section 9 (9.1-9.4). Keep sections 1-8 and 10 and the
  pending automatic-naming tasks 2.5, 2.6, 3.5, 7.4, 8.6.
- **`specs/governed-work/spec.md`:** remove the "Admission SHALL receive one
  separately qualified comparison ref…" paragraph and the "Older remote topic
  branch exists" and "Paseo comparison presentation is unverifiable"
  scenarios. Keep repository, branch, checkpoint, dirt, divergence, workspace,
  capability, provider, placement, and lifecycle meaning.
- **`specs/change-initiation/spec.md`:** remove recording the comparison ref,
  using the ref as "both its branch creation base and comparison base",
  "preserve comparison-base and binding facts", and "infer the comparison base
  from a remote topic branch or tracking configuration"; simplify the two base
  scenarios to branch creation from the qualified published default or
  qualified prerequisite. Keep `branch-off --base <qualified-base>` and the
  identity/no-naming/verify-before-launch rule.
- **`specs/change-update/spec.md`:** remove the separately verified comparison
  ref and its Git-relationship clause, and the scenario's comparison-ref
  mention. Keep exact-branch reuse and `checkout-branch` reconstruction.
- **`specs/change-review/spec.md`:** remove the merge-base cumulative sentence
  and the "Cumulative evidence is reconstructed" scenario. Restore the
  pre-existing accepted branch/trusted-base/delivered-tip review rule; do not
  add a replacement diff-panel scenario.

### Downstream implementation surface (Change Execute after stable review)

- **`.openspec-kit/lib/paseo-workspace-admission.mjs`:** remove
  `inspectGovernedComparison` and the `unverified-comparison-base` admission
  block; keep `branch-off`/`checkout-branch`, provider placement, archive, and
  branch/checkpoint/cleanliness/workspace/agent postconditions.
- **`.openspec-kit/bin/paseo-workspace-admission.mjs`:** remove
  `--comparison-base` and its requirement, the comparison and
  `comparisonPresentation` inventory fields, the comparison-ref base-equality
  check, and the post-operation comparison re-verification; keep `--base` as
  the `branch-off` input and verify the created checkpoint equals the required
  qualified base checkpoint.
- **`.openspec-kit/standards/harness-workspaces.md`:** remove the
  `--comparison-base` paragraph; restore the accepted remote-aware sentence
  that verifies the published comparison base contains the qualified local
  base; keep the new handoff incident limited to one non-normative
  `checkout-branch` note.
- **`.openspec-kit/standards/operations-and-handoffs.md`:** remove "qualified
  comparison ref" from the Git-fact list and restore the accepted remote-aware
  paragraph without the merge-base and panel sentences.
- **`.openspec-kit/docs/governed-git-lineage.md`:** remove the "How OSGK defines
  the change" section, the `--comparison-base` flag in the example, the table
  phrase "and pass the separately qualified comparison ref", and the
  Paseo-pane comparison paragraph; add the concise `checkout-branch` note.
- **`docs/testing.md`:** drop qualified comparison-base evidence, shared
  merge-base derivation, and the Paseo comparison-base trigger from the
  `governed-publication-policy` family entry.
- **`tests/governed-publication-policy.test.mjs`:** remove the
  `inspectGovernedComparison` import, the comparison fixture field, and the
  three pane-specific tests; keep and still prove `branch-off --base` from the
  qualified base, `checkout-branch` reconstruction, exact workspace reuse,
  ambiguity/dirt/divergence blocks, compatibility, provider placement, and
  archive.
- **`evidence.md`:** mark Automated Evidence 8 and the CR-4 comparison records
  superseded by this correction and withdraw their claims; Change Execute
  recomputes only what is genuinely still required.

### Preserved meaning

- Deterministic `change/<change-name>` branch and Paseo workspace identity.
- The qualified/trusted creation base - published default for an independent
  change, qualified prerequisite for a dependent change - supplied to
  `branch-off --base` and recorded for lineage.
- `checkout-branch` reconstruction for an established change; never a new
  branch from `main`.
- Normal Git identity and placement postconditions, fail-closed ambiguity,
  native Codex/Pi routes, isolated review, and guarded archive.
- The pre-existing accepted remote-aware publication rule in `governed-work`.
- The separate automatic-naming correction (AN-1/AN-2) and the
  evidence-freshness record.

### Source preservation

These records retain the handoff's material Direction, evidence, exclusions,
limitations, correction boundary, and route. A separate copy of the full
handoff would add no useful reconstructability and is not retained.

### Same-context rewrite reconciliation

The Stage 2 owner-facing assessment was rewritten in the producing context
before presentation. Targets and results: the Preflight, lineage, and
comparison facts were kept with their exact hashes, refs, and counts, which
must not be simplified; the finding, disposition, and minimum-sufficiency text
were rewritten to lead with the practical effect while retaining every
condition, exclusion, preserved meaning, and stop; the correction packet kept
its exact file and rule names. One ambiguity was resolved by the parent route
rather than guessed: the handoff's recommended route omitted Change Update, so
Stage 2 records the governance-required Change Update -> Plan Review -> Change
Execute -> originating Change Review sequence. No protected meaning,
permission, condition, or stop changed.

## Change Review after completed execution

- **Entry and provenance:** Automatic handoff from the completed Change
  Execute checkpoint `5907bb70...`; provenance `automatic`. Coverage `bounded`:
  every changed surface is an already-reviewed correction - the model-identity
  correction, the comparison-machinery rollback, and the naming/identity
  protection. Rigor Verification; Stage 1 is context-integrated.
- **Preflight:** Clean governed branch `change/enforce-paseo-governed-workspaces`
  in canonical Paseo workspace `wks_972868e2da6029f9`; trusted base
  `cd251616...`, equal to `main` and `origin/main`; delivered tip
  `5907bb70...`. Live admission returns `admitted-here` with only the recorded
  client-version warning. OpenSpec `1.8.0` reports a complete plan,
  `isPlanningComplete: true`, `isComplete: true`, zero incomplete ledger
  units, eight delta operations, and a strict validation pass. The full
  repository suite passes 132/132 and `git diff --check` is clean.
- **Stage 1 assessment (context-integrated):**
  - **Model identity:** Provider qualification uses provider/session
    availability and the required capabilities. No universal model allowlist
    remains; a specific model blocks only on model-specific incompatible
    evidence; the installed-default failure and explicit fallback stay bounded
    journey evidence. The delta spec, design, proposal, standards, owner guide,
    and fixtures agree, and Automated Evidence 4 is requalified.
  - **Comparison rollback:** `inspectGovernedComparison`, the
    `unverified-comparison-base` block, `--comparison-base`, the comparison
    inventory, and the pane-specific fixtures are removed; the accepted
    remote-aware publication rule is restored in the harness and Operations
    standards. No runtime comparison feature remains, and no requirement
    outside Paseo presentation depended on it.
  - **Identity protection:** Creation and provider launch are separate commands.
    The command verifies the created branch, checkpoint, and cleanliness before
    launching the provider, and the create request carries no first-agent naming
    context. The canonical identity rule is stated in the harness standard and
    the owner lineage guide. The disposable installed-Paseo observation
    (`prj_96e47721e4cf93e3`, workspace `wks_b5193161e962dceb`, agent
    `559e8601-1a70-4016-9194-5a8e751880d3`) preserved the exact OSGK-supplied
    name and showed no automatic naming event; all resources were removed
    through Paseo.
  - **Complexity:** The corrections restore the pre-correction baseline and add
    no new architecture, registry, controller, or Paseo modification. The
    retained admission baseline and capability contract remain required for the
    approved outcome.
- **Stage 2 disposition:** No new finding, plan defect, roadmap effect, or owner
  decision. The delivery conforms to the stable reviewed plan and its
  corrections; the disposition is `no roadmap change`.
- **Evidence disposition:** Automated Evidence 1-7 remain supported within
  their recorded conditions; Automated Evidence 8 and the CR-4 comparison
  records are `superseded` and withdrawn; Automated Evidence 4 is requalified
  for capability-based provider qualification; the task 8.6 observation is
  recorded in `evidence.md`.
- **Acceptance:** Acceptance readiness; Human Acceptance 1-3 remain the
  owner's explicit decision and are presented in `evidence.md`. No acceptance
  is inferred.

## External Change Review Stage 1 return

- **Entry and provenance:** Owner-returned External Governed Work Packet for
  Change Review Stage 1, inspected at externally published checkpoint
  `a19d42a10114fdfb0e3cb60116ed123ebd57c755`. Direction is inbound; no packet
  or inbound work is published. Provenance is `human`; Stage 1 was external and
  read-only; Stage 2 is context-integrated.
- **Packet check:** The packet's repository, target, checkpoint, eligible
  workflow, procedure basis, and read-only boundary are correct. It performed
  no repository or lifecycle effect and claims no authority. Its stated
  limitations - no live Paseo daemon, Windows/Linux host, or owner client - are
  truthful, and its recorded test results are inspected evidence rather than
  independently rerun.
- **Local verification at `a19d42a1`:** Confirmed directly: ER-1 at
  `.openspec-kit/bin/paseo-workspace-admission.mjs` line 110 classifies both
  `branch-off` and `checkout-branch` as creation and line 111 requires `--base`
  for both; ER-2 at `.openspec-kit/lib/paseo-workspace-admission.mjs` line 26
  derives every capability from the declared baseline plus provider availability
  only; ER-3 at bin line 29 (`endsWith('/.git')`), the POSIX nested-path
  `startsWith`, and bin line 12 (`spawnSync(command, args)` with no Windows
  command adapter), with POSIX-only fixtures; ER-5 at lib line 75
  (`launch = true` default) with a retained combined create-and-launch fixture;
  ER-4 in this record, which named `5907bb70...`, the pre-amend predecessor of
  the published `a19d42a1`.

### Stage 2 dispositions

- **ER-1 - established-workspace reconstruction requires an unnecessary
  `--base` - `accept`; implementation defect.** Require a base only for
  `branch-off`; `checkout-branch` already relies on the exact established
  branch/checkpoint qualified by admission. Route: Change Execute.
- **ER-2 - the capability check is a declared baseline, not an observation -
  `accept`; claim correction, not a new subsystem.** The smallest complete
  correction narrows the shared standard, delta, design, and evidence wording
  to "declared baseline qualified by provider availability and concrete
  incompatible evidence; not independently probed," and records that
  provenance in helper output. Building a capability-probing subsystem is
  rejected as disproportionate. Because it changes shared standard text, route:
  Change Update -> Plan Review -> Change Execute -> originating Change Review.
- **ER-3 - POSIX-only assumptions - `accept` for the concrete path and command
  defects; `decline as mandatory` the multi-host acceptance matrix.** The
  helper should use platform-aware common-directory, nested-path, and
  command-launch handling with deterministic Windows-path fixtures. The plan
  explicitly lists cross-platform Paseo behavior as a non-goal and defers it to
  the active `enforce-change-origins-and-preserve-workspaces-on-cleanup` packet,
  so the Linux/Windows real journeys are recorded as that packet's work, not a
  requirement of this change. Route: the bounded code fix travels with Change
  Execute; the matrix is an improvement recommendation.
- **ER-4 - final review evidence not bound to the published checkpoint -
  `accept`; record correction.** This review rebinds the final evidence to
  `a19d42a1` and preserves `5907bb70` as the pre-amend execution result it
  replaced. No code defect is implied.
- **ER-5 - create operations can still launch by default - `accept`; small
  implementation correction.** Make a create operation never launch by
  default, and keep the ordering fixture explicit about the separate calls.
- **ER-6 - minimum testing matrix - `decline as mandatory`.** Keep the cheap
  deterministic cases (Windows path normalization, `checkout-branch` without
  `--base`, and a wrong returned branch or checkpoint that prevents launch)
  inside the ER-1/ER-3/ER-5 corrections. The four-host real journeys are not
  required by this plan.
- **No other packet claim was reopened.** The architectural direction, the
  comparison-subsystem rollback, and the create -> verify -> launch sequence
  are confirmed.

### Route and acceptance

- Route: **Change Update (ER-2 wording) -> Plan Review -> Change Execute
  (ER-1, ER-2 provenance, ER-3 bounded fix, ER-5, and the deterministic tests)
  -> originating Change Review**, then Human Acceptance 1-3. ER-4 is corrected
  in this record.
- Acceptance readiness is **withdrawn** for the affected capability-claim,
  reconstruction, and portability surfaces until the corrections are delivered
  and re-reviewed. Unaffected evidence and Human Acceptance 1-3 remain pending.

### Source preservation

The owning records above carry the packet's material findings, reasons,
recommended dispositions, minimum-testing proposal, limitations, and authority
boundary under stable labels. A separate copy of the full packet would not add
reconstructability and is not retained. This is the required source-preservation
result.

## Bounded Change Review after external corrections

- **Entry and provenance:** Automatic return from Change Execute after the
  owner-approved correction batch (`Approve`). Provenance `automatic`; coverage
  `bounded` (the ER-1 through ER-5 corrected surfaces plus their proof); rigor
  Verification; Stage 1 is context-integrated.
- **Preflight:** Clean governed branch `change/enforce-paseo-governed-workspaces`
  in canonical Paseo workspace `wks_972868e2da6029f9`; trusted base
  `cd251616...`; live admission `admitted-here`. OpenSpec `1.8.0` reports a
  complete plan with zero incomplete ledger units and eight delta operations;
  strict validation, the exact-version preflight, the 134/134 repository
  suite, and `git diff --check` pass.
- **Result:** ER-1 (`--base` only for `branch-off`), ER-2 (declared-baseline
  capability wording and `declared-baseline+provider-availability` provenance),
  ER-3 (platform-aware repository-root, nested-path, and Windows command
  launch, with POSIX/Windows fixtures), and ER-5 (a create operation never
  launches) are delivered; ER-6's deterministic subset (a wrong branch,
  checkpoint, or dirty worktree blocks launch) is covered. ER-3's Linux/Windows
  real journey matrix remains the active
  `enforce-change-origins-and-preserve-workspaces-on-cleanup` packet's work. The
  comparison rollback, model-identity correction, and identity protection
  remain intact.
- **Stage 2 disposition:** No new finding, plan defect, roadmap effect, or owner
  decision; `no roadmap change`. Acceptance readiness is restored for the
  corrected surfaces.
- **Acceptance:** Human Acceptance 1-3 remain the owner's explicit decision and
  are presented in `evidence.md`. No acceptance is inferred.
- **Current-code live observation:** After this review, two bounded
  installed-Paseo journeys were re-run on the corrected code and recorded in
  `evidence.md`: a Codex `branch-off` creation (project `prj_b7a6decf05132818`,
  workspace `wks_9c5fca3fc28ba034`, agent `db72f79a-251b-40e3-b6d8-9e77d8f9afa2`)
  and a Pi `checkout-branch` reconstruction with no `--base` (project
  `prj_cc79ffadc86debb9`, workspace `wks_08471f73a117e29b`, agent
  `35554cbd-e8a2-44bd-97ee-6d11a5413e3b`). Both confirm create -> verify ->
  launch on the current implementation with the exact OSGK-supplied identity,
  the removed model allowlist, and no auto-naming event.
