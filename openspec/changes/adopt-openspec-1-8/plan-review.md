## Automatic first-plan review

- **Entry:** Automatic Change Initiate handoff on 2026-08-07.
- **Frozen checkpoint:** `c7f8b5dd45f03d49ffc5126b84dbeed71e99fc86`.
- **Review baseline and coverage:** No prior independently reviewed plan;
  coverage is `new`.
- **Rigor:** `Adversarial premise review`. The plan changes an exact runtime,
  public skill identities, distribution ownership, generated agent
  integration, and completion/archive mechanics.
- **Stage 1 mode:** The configured `stage-1-reviewer` profile calls for the
  Codex harness with `gpt-5.6-sol` and high reasoning. The host did not permit
  sub-agent dispatch for this request, so Stage 1 used the profile's
  `manual-read-only-stage-1` fallback in the presiding context. Actual model
  and reasoning selector are not independently exposed. This review is not
  fresh-context or independent.
- **Explore:** Required read-only OpenSpec Explore challenged private command
  resolution, generated-file ownership, archive delegation, overlap,
  reversibility, proof, and successor boundaries. It wrote nothing.
- **Frozen packet:** The proposal, research, design, tasks, five delta specs,
  roadmap item 8 and its dependency/successor boundaries, accepted counterpart
  specs, relevant standards, OpenSpec 1.8.0 package primary evidence, and the
  known pending-plan overlap. Authoring conversation and unrelated history were
  excluded from the review basis.
- **OpenSpec state:** OpenSpec 1.8.0 reports `isPlanningComplete: true`; target
  strict validation passes. OpenSpec 1.6.0 target and all-item strict
  validation pass. OpenSpec 1.8.0 all-item validation reports 13 passed and one
  unrelated pending change failed: `strengthen-project-exploration` omits
  accepted scenarios in two `MODIFIED` requirements.
- **Archive-applicability check:** Every `MODIFIED` requirement in this change
  was compared directly with its accepted counterpart. All accepted scenario
  titles and still-applicable meaning are preserved; target strict validation
  agrees.
- **Roadmap alignment:** The plan matches item 8's outcome, dependencies,
  source-only boundary, primary real-use proof, and installation successor.
  Item 8 is mechanically Active and its next-action pointer is correctly gated
  on stable Plan Review. Neither finding below changes roadmap-layer meaning.

### Frozen plan manifest

- `d5c2e5f3f8853f89a6285f971e1ea69595917542327708723f4ccd3e88fd9330`
  `.openspec.yaml`
- `b22438ed2ec829a85f9b309be2c48e5a583bd9daf71b143257189c3c6ac48fba`
  `proposal.md`
- `ed006da90bd3e1b7cf471940bb1f02ea9772cdc2edd83af21125c6fea37709f9`
  `research.md`
- `19bcbe466da79bc16015dceb2b9cd717b6a57dcc8bcbd3472c64eae99821d3d0`
  `design.md`
- `220b676f156fda5fb47928b4ca69755fc0909915fce90e946cda1d0a3220a559`
  `tasks.md`
- `bb0d35535025ad68a0dc375d577f39d673bd1ac54be7c0b3f60dfb41a8ef21ed`
  `specs/change-completion/spec.md`
- `b06799f62675480a21137b98930df9c10043e79c6e57f09d5adbe0fd73ae086e`
  `specs/change-initiation/spec.md`
- `2ee36018d6dc82178180945b899cee8fbfe388848844bfd5285b1f66929b0e7f`
  `specs/distribution-boundary/spec.md`
- `cd93a1a7ffd774420a718cdf18a61a51a85341d02a3f44bffc472998daa0633a`
  `specs/governed-work/spec.md`
- `29cde5c73322079066f1dea4d6db3b963aa9bc0c946a02021d8345eb514c49f7`
  `specs/openspec-runtime-integration/spec.md`

## Review Finding 1: Make generated skills actually select the private runtime

- **Source and claim:** Manual Stage 1 and Explore challenged the claim that a
  root instruction can bind unmodified generated OpenSpec skills to the
  project-private launcher.
- **Evidence and assessment:** OpenSpec 1.8.0 generates each skill with
  `allowed-tools: Bash(openspec:*)` and executable bare `openspec` commands.
  This repository currently resolves bare `openspec` to the machine-installed
  1.6.0 binary. A prose instruction neither changes shell command resolution
  nor proves that an agent's skill permission gate accepts a `node` launcher.
  The plan therefore could install correct 1.8 workflow text while executing
  the wrong runtime.
- **Governing disposition:** `accept`; blocking `plan correction`; no roadmap
  change.
- **Required correction:** Define one deterministic, version-bound composition
  of supported 1.8 generated output that rewrites every recognized executable
  bare CLI token and its permission declaration to the private launcher,
  rejects ambiguous or remaining bare invocations, binds before/after hashes,
  and is proved in an isolated projection before source migration. Preserve
  upstream workflow meaning and fail closed on generated-template drift.
- **Affected surfaces:** proposal, runtime-integration delta, design decisions
  and rejected alternatives, generation tasks, documentation plan, risk and
  recovery, Automated Evidence 2 and 5, and the successor installation rebase.

## Review Finding 2: Make broad validation evidence honest about the preserved pending plan

- **Source and claim:** Manual Stage 1 challenged the simultaneous promises to
  preserve `strengthen-project-exploration` unchanged and obtain a coherent
  OpenSpec 1.8 all-item result.
- **Evidence and assessment:** The 1.8 validator detects scenario omissions in
  that pending change's `change-update` and `governed-work` deltas. The 1.6
  validator does not. This adoption change has no authority to correct that
  future plan, and its design explicitly preserves it for later rebase.
  Requiring a clean broad result would make the adoption evidence impossible
  or encourage an out-of-scope edit.
- **Governing disposition:** `accept`; blocking `plan correction`; no roadmap
  change.
- **Required correction:** Require this change and all accepted specs to pass
  strict 1.8 validation. Retain all-item validation as a diagnostic, record
  the exact unrelated pending failure and its later Change Update route, and
  prohibit treating it as adoption failure or silently correcting it here.
- **Affected surfaces:** proposal Automated Evidence 6, research limitation,
  design overlap and evidence boundaries, tasks 1 and 7, execution handoff,
  and later `strengthen-project-exploration` Change Update.

## Stage 2 result before correction

Both findings are verified, material, and within the approved item-8 outcome.
They require one consolidated Change Update and bounded return to Plan Review.
No owner choice, roadmap change, implementation authority, external effect, or
separate outcome is required. Plan stability is withheld pending correction.

## Change Update return 1

- **Correction authority:** Stage 2's accepted Review Findings 1 and 2.
- **Predecessor checkpoint:**
  `c7f8b5dd45f03d49ffc5126b84dbeed71e99fc86`; unpublished and absent from
  remote refs, so amendment is safe.
- **Implemented labels:** Review Finding 1 and Review Finding 2.
- **Changed planning paths:** `proposal.md`, `research.md`, `design.md`,
  `tasks.md`, and `specs/openspec-runtime-integration/spec.md`.
- **Direct effects:** The plan now owns a deterministic exact-version
  composition of generated executable CLI tokens and the skill permission
  declaration; it rejects ambiguous/residual tokens and template/hash drift.
  Validation now requires this change and accepted specifications to pass,
  while all-item validation honestly records the untouched future-plan defect
  as a diagnostic with a later Change Update route.
- **Preserved claims:** Exact OpenSpec 1.8.0 pin, contained runtime, supported
  CLI generation, `osgk-*` namespace, source-only boundary, no external/global
  effects, no mutation of pending plans, project instruction precedence,
  feature policy, transactional archive ownership, roadmap outcome/sequence,
  six Automated Evidence labels, and two Human Acceptance labels remain.
- **Invalidated claims:** Root prose alone can remap generated shell commands;
  an all-item 1.8 pass is available while the pending exploration plan remains
  unchanged.
- **Validation and applicability:** OpenSpec 1.8.0 reports planning complete
  and target strict validation passes. Its all-item diagnostic remains 13/14
  with only the recorded pending-plan failure. OpenSpec 1.6.0 target and
  all-item strict validation pass. The changed delta adds a new requirement
  scenario and modifies no accepted requirement; the earlier direct comparison
  of all other `MODIFIED` requirements remains valid. `git diff --check`
  passes.
- **Limitations and uncertainty:** Generated output composition remains a plan
  until Execute proves exact pristine/composed hashes and actual Codex
  permission behavior. The Stage 1 fallback remains non-independent. No
  Finance or other external target was accessed.
- **Return route:** Bounded automatic Plan Review against Findings 1 and 2,
  preserving the ultimate Change Initiate return.

## Bounded review return and stable result

- **Entry and baseline:** Automatic Change Update return against the frozen
  first-review checkpoint and Findings 1-2. The corrected plan checkpoint is
  `64875a18e6cc6f76741a05bf0245136a7d3f16e9`.
- **Coverage:** `bounded`. Only the five listed planning paths changed; both
  effects are exact responses to the recorded findings. Roadmap meaning,
  external effects, archive policy, feature policy, acceptance labels, and
  every unrelated plan surface remain stable.
- **Rigor and Stage 1 mode:** `Focused challenge`, context-integrated. The
  recheck inspected command/permission composition feasibility, generated-file
  drift and recovery, proof boundaries, accepted-spec validation, and pending-
  plan overlap. No second isolated dispatch or Explore run was permitted or
  needed for this bounded return.
- **Review Finding 1:** `resolved`. The proposal, requirement, design, tasks,
  research, documentation plan, risk controls, and Automated Evidence 2 and 5
  now require a deterministic exact-version composition, pristine/composed
  hashes, private command and permission routing, fail-closed residue/drift
  checks, and real generated-workflow invocations. OpenSpec 1.8.0 package
  primary evidence confirms the generated permission constant is
  `Bash(openspec:*)` and templates contain the bare command shape the correction
  addresses.
- **Review Finding 2:** `resolved`. Automated Evidence 6 and task 7.3 now
  require target plus every accepted specification to pass and classify
  all-item validation as a diagnostic. Every accepted specification passes
  strict 1.8.0 validation. The broad result remains the expected 13/14 with
  only the preserved `strengthen-project-exploration` scenario-loss defect and
  its later Change Update route.
- **Delta applicability:** Direct comparison again confirms that every accepted
  scenario in each `MODIFIED` requirement is present in this change's delta.
  The corrected runtime-integration delta only adds a scenario to a new
  capability. Target strict validation passes under 1.8.0 and 1.6.0; 1.6.0
  all-item strict validation remains 14/14.
- **No newly introduced or exposed defect:** The version-bound composition is
  a necessary integration boundary, not a duplicate OpenSpec lifecycle engine.
  Its exact hashes and actual permission behavior remain appropriately planned
  Execute evidence rather than an inferred review result.

### Evidence and acceptance preview

- **Automated Evidence 1:** clear, feasible, and proportional for runtime,
  dependency, privacy, global-state, and failure behavior.
- **Automated Evidence 2:** now covers generated-byte provenance, executable
  routing, permission routing, discovery, namespace collision, legacy cleanup,
  and distribution leakage.
- **Automated Evidence 3:** clearly separates injected prompt inputs from
  governance authority and proves compatible plus conflicting cases.
- **Automated Evidence 4:** uses owned canaries for every adopted 1.8 lifecycle
  feature and its important refusal path without reorganizing accepted specs.
- **Automated Evidence 5:** directly tests the OpenSpec/OSGK responsibility map,
  private routing, retained guards, and transactional archive composition.
- **Automated Evidence 6:** now has an attainable pass boundary and an honest
  diagnostic limitation; it also covers links, UTF-8, documentation
  comprehension, and stale entry points.
- **Human Acceptance 1:** remains a distinct post-review maintainer usability
  observation for workflow discovery, version, and ownership boundaries.
- **Human Acceptance 2:** remains the necessary post-review owner decision on
  simplified lifecycle ownership and retained governance control.

## Stable Plan Review decision

The corrected plan is coherent, roadmap-aligned, archive-applicable, and
Apply-ready. Both review findings are closed, no owner choice or roadmap
correction remains, and all planned evidence and acceptance obligations have
clear claims, feasible methods, expected results, timing, and stable labels.

The plan is stable with two recorded limitations: Stage 1 used the configured
manual read-only fallback and was not independent, and broad 1.8 all-item
validation will continue to report the untouched future-plan defect until that
plan's later Change Update. Neither limitation authorizes execution or weakens
the exact target and accepted-spec gates.

## Change Update return 2: rejected guidance candidates

- **Correction authority:** Corrected C02 Change Review, the owner's explicit
  confirmation that C02 is rejected with **no injection**, and the owner's
  subsequent direction to proceed with the stated Change Update.
- **Predecessor checkpoint:** `7f51cbf`; clean, unpublished, and absent from
  remote refs, so amendment is safe.
- **Implemented label:** Reconcile tasks 8.5–8.6 after C01 and C02 both failed
  controlled evaluation and were rejected by the owner.
- **Changed planning paths:** `proposal.md`, `design.md`, `tasks.md`, and
  `specs/openspec-runtime-integration/spec.md`; lifecycle records are limited
  to this file and `evidence.md`.
- **Direct effects:** Template creation and live configuration alignment are
  now explicitly conditional on at least one proved, owner-confirmed item.
  With no qualifying item, the plan closes the candidate sequence by retaining
  all existing guidance and making no injection, removal, consolidation,
  template, or live-configuration change. Tasks 8.5 and 8.6 record that
  completed no-op outcome rather than implying an unavailable migration.
- **Preserved claims:** The OpenSpec 1.8 source-adoption outcome, roadmap trace,
  exact runtime and supported-tool contracts, generated integration,
  namespace/distribution result, calibrated harness, raw evaluation evidence,
  later diagnostics, lifecycle feature policy, transactional archive,
  documentation, Automated Evidence 1–2 and 4–6, Human Acceptance 1–2,
  permissions, external-effect boundaries, and retained guidance ownership all
  remain unchanged.
- **Invalidated claim:** The earlier plan implied that a distributable config
  template would be created even if every evaluated instruction candidate was
  rejected. The completed evidence shows no approved text exists from which
  such a template could truthfully be built.
- **Validation and archive applicability:** Target strict validation and
  `git diff --check` pass. The changed delta belongs to the new
  `openspec-runtime-integration` capability, so it has no accepted counterpart
  whose scenarios could be lost; the correction adds the explicit
  `Every evaluated instruction item is rejected` scenario.
- **Evidence dependencies and limitations:** C01 and corrected C02 controlled
  evaluations, their reviews, and both owner dispositions remain the factual
  basis. No behavioral trial was rerun because the correction changes only
  the plan's already-observed rejected branch. Automated Evidence 3 now proves
  evaluation and safe non-adoption, not a successful migration.
- **Return route:** Automatic bounded Plan Review of this exact correction.
  Stable review makes task 9.1 the next eligible execution outcome but does
  not itself authorize that outcome.

### Review Finding 3: Remove the stale accepted-candidate documentation check

- **Source and claim:** Context-integrated Focused Stage 1 found that task 12.4
  still required a fresh-reader check using “one accepted and one rejected”
  guidance candidate.
- **Evidence and assessment:** C01 and C02 are the complete owner-approved
  evaluation set; both failed and were rejected. No accepted migration exists,
  and fabricating one for later documentation proof would contradict the
  owner's no-injection direction and the corrected proposal, design, delta,
  and tasks 8.5–8.6.
- **Governing disposition:** `accept`; blocking `plan correction`; no roadmap
  change. Replace that phrase with the two actual rejected candidates and the
  confirmed no-injection boundary. No other proof method or documentation
  scope changes.
- **Authority and route:** This is an exact local consequence of the already
  authorized no-injection correction, with no remaining choice. Return it to
  the same Change Update and then to bounded Plan Review.

### Change Update correction return and bounded recheck

- Task 12.4 now tests the two actual rejected candidates and the confirmed
  no-injection boundary instead of presuming a successful migration. Review
  Finding 3 is resolved without changing the documentation scope, proof rigor,
  roadmap meaning, permissions, external effects, or any implementation path.
- Coverage remains **bounded** and rigor **Focused**. The automatic Plan Review
  used context-integrated Stage 1 because this is a known local correction;
  no isolated reviewer or Explore run was required.
- Proposal, design, runtime-integration delta, tasks 8.5–8.6 and 12.4, and the
  owner disposition now agree: evaluation may end with zero adopted items; in
  that case all guidance is retained and no template or live injection exists.
- Archive applicability remains safe. The runtime-integration delta is a new
  capability with no accepted counterpart, and the correction adds rather
  than removes a scenario. Strict target validation and `git diff --check`
  pass.
- Roadmap item 8 remains aligned: OpenSpec 1.8 source adoption continues, the
  evidence-driven guidance branch safely rejected both candidates, and later
  diagnostics, lifecycle policy, archive, documentation, and validation work
  remain sequenced inside the same outcome.

### Evidence and acceptance preview

- Automated Evidence 3 now truthfully demonstrates calibrated evaluation,
  preserved raw results, owner-confirmed rejection, retained guidance, and
  absence of unauthorized injection, removal, template, or live-config
  effects. It no longer presumes a successful migration.
- Automated Evidence 1–2 and 4–6 retain their prior feasible methods and pass
  boundaries. Human Acceptance 1–2 remain pending and unchanged; no acceptance
  is inferred from the candidate dispositions.

## Stable Plan Review decision after no-injection correction

The corrected plan is coherent, roadmap-aligned, archive-applicable, and
Apply-ready. Review Finding 3 is closed and no further planning correction
remains. Task 9.1 is the next eligible outcome, but stable Plan Review does not
authorize it; Change Execute requires separate owner Direction. The
no-injection decision authorizes no template, live configuration change,
guidance removal, or consolidation.

## Change Update packet: global OpenSpec prerequisite

- **Authority:** Owner Direction selected a global OpenSpec installation for
  now, required installation to check and help obtain the correct version,
  deferred isolated packaging, and required reusable instruction context to be
  general for any Governance Kit repository. Roadmap Develop stabilized that
  decision at `34ab8d4`.
- **Prior checkpoint and invalidated meaning:** Reviewed plan `a143779` remains
  historical evidence. Its private runtime package, lock, launcher, contained
  environment, generated command/permission rewrite, pristine/composed hashes,
  and no-global-dependency claims are invalidated.
- **Implemented correction:** The plan now requires exact globally resolved
  OpenSpec 1.8.0 with fail-closed path/version preflight before governed
  mutation; keeps upstream generated command/permission contracts unchanged;
  retains the custom workflow profile including incremental New/Continue and
  critical advisory Verify; specifies project-neutral reusable context plus
  exact artifact, Apply, Verify, and Archive guidance; and defers global
  package help/installation to item 9 as an explicitly approved machine-wide
  effect.
- **Preserved meaning:** Exact version 1.8.0, source-first adoption, generated
  `.agents/skills/openspec-*`, distributable `osgk-*`, 1.8 feature policies,
  transactional archive delegation, stable Automated Evidence 1-6 and Human
  Acceptance 1-2 labels, successor separation, and no Finance access remain.
- **Changed existing paths:** `proposal.md`, `research.md`, `design.md`,
  `tasks.md`, `specs/openspec-runtime-integration/spec.md`,
  `specs/governed-work/spec.md`, `specs/change-initiation/spec.md`,
  `specs/change-completion/spec.md`, and this `plan-review.md`.
- **Archive applicability:** All changed delta requirements retain complete
  requirement blocks and scenarios; the new runtime-integration capability is
  not compared as an accepted `MODIFIED` capability. Strict validation and a
  direct scenario-name comparison remain required before the corrected plan is
  declared stable.
- **Return route:** Automatic Plan Review. This packet does not review,
  disposition, authorize execution, install a global package, or mutate either
  successor plan.

## Automatic Plan Review: global prerequisite correction

- **Entry and baseline:** `automatic` from Change Update commit `d3b214a`,
  immutable prior plan `a143779`, and reviewed roadmap `34ab8d4`.
- **Coverage and rigor:** `effectively new`, Adversarial premise review. The
  owner-directed correction removes the former runtime architecture across all
  plan surfaces. Required read-only OpenSpec Explore was composed in the
  presiding context. The configured environment did not provide an isolated
  reviewer, so Stage 1 used the truthful `manual-read-only-stage-1` fallback
  and is not independent.
- **Archive applicability:** OpenSpec 1.6 and exact downloaded 1.8.0 strict
  validation pass. Direct inspection confirms each `MODIFIED` requirement is
  complete and preserves its accepted scenario set while adding the planned
  behavior; the new runtime-integration capability has no accepted predecessor.
- **Roadmap alignment:** The global exact-version prerequisite, deferred
  package installation, project-neutral guidance, source-only proof, and
  successor installation boundary match reviewed item 8 without changing
  roadmap-layer meaning.

### Review Finding 3: Isolate generation settings, not the runtime

- **Source:** Manual read-only Stage 1 with direct OpenSpec 1.8.0 package and
  CLI inspection.
- **Evidence:** `openspec config --help` states that only global scope is
  supported. The 1.8 update implementation reads `profile`, `workflows`, and
  `delivery` from the XDG global config. `init --profile custom` overrides only
  the profile; the custom workflow list and delivery still require config.
  Therefore the plan's “tracked repository custom profile” cannot select its
  nine workflows and skills-only delivery by itself.
- **Risk:** Implementation would either silently depend on or mutate the
  user's machine-wide OpenSpec profile, generate the wrong workflow set, or
  rediscover the removed private-runtime design.
- **Required correction:** Track one minimal kit-owned generation config with
  `profile: custom`, the nine selected workflows, and `delivery: skills`; point
  `XDG_CONFIG_HOME` to its owned root only for supported `init/update`
  generation and tests; keep ordinary workflow execution on the globally
  resolved exact 1.8.0 CLI; prove normal user config is unchanged. Also name
  the distributable configuration template that carries project-neutral
  instruction guidance so item 9 can merge it without treating this source
  repository's root config as payload.
- **Stage 2 disposition:** `accept`; bounded architecture clarification within
  the owner's global-runtime decision and item-8 integration scope. Route to
  Change Update, then return to bounded Plan Review. No owner choice or roadmap
  correction is required.

### Bounded correction return and final disposition

- **Correction result:** Proposal, research, design, runtime-integration delta,
  and tasks now track
  `.openspec-kit/config/openspec-generation/openspec/config.json`, scope its
  `XDG_CONFIG_HOME` only to supported generation, and prove ordinary global CLI
  execution plus user configuration remain unchanged. They also add
  `.openspec-kit/templates/openspec-config.yaml` as the distributable canonical
  project-neutral guidance baseline and leave preservation-aware target merging
  to the installation successor.
- **Bounded Stage 1:** Reinspection confirms the correction closes Finding 3
  without restoring a private runtime, changing the global version choice,
  mutating the roadmap, or expanding external effects. The generation config
  is data for an upstream supported interface, not another OpenSpec build,
  launcher, workflow fork, or package manager.
- **Stage 2 disposition:** `accept resolution`; Finding 3 is closed. No newly
  introduced or exposed defect remains. The plan now honestly separates three
  concerns: global executable/version selection, generation-only workflow
  settings, and project-level instruction guidance.
- **Evidence preview:** Automated Evidence 1 proves exact path/version refusal
  and no installation/configuration mutation; 2 proves generation isolation,
  workflow inventory, discovery, and distribution; 3 proves exact reusable
  instruction content, invocation, precedence, and source-identity exclusion;
  4 proves each adopted 1.8 lifecycle feature and refusal path; 5 proves
  upstream/OSGK responsibility boundaries and guarded archive composition; 6
  proves repository and documentation coherence. Human Acceptance 1 still
  requires a fresh maintainer usability observation, and Human Acceptance 2
  remains the explicit ownership decision after Change Review. None is inferred
  complete by planning.
- **Validation and limitations:** Strict validation passes with local OpenSpec
  1.6.0 and the previously downloaded exact 1.8.0 package; direct delta
  applicability inspection, UTF-8 decoding, and `git diff --check` pass. Stage
  1 was not independent because no isolated reviewer was available. Broad 1.8
  all-item validation may still report the recorded untouched
  `strengthen-project-exploration` defect; this plan neither hides nor repairs
  it.
- **Stable result:** The corrected plan is coherent, roadmap-aligned,
  archive-applicable, and Apply-ready. No execution, global package mutation,
  target access, acceptance, archive, push, or publication is authorized by
  this review.

## Change Update packet: staged instruction migration

- **Authority:** Owner Direction approved the proposed OpenSpec instruction
  injection and governance streamlining with two qualifications: implement
  each injection/removal item separately for owner inspection, and prove both
  the exact agent-visible OpenSpec output and equally effective agent behavior
  case by case.
- **Prior checkpoint:** Stable reviewed plan `318abc6`. Its one-batch guidance
  implementation and aggregate-only Automated Evidence 3 are invalidated. All
  runtime, namespace, feature-policy, archive, successor, and external-effect
  decisions remain reliable.
- **Implemented correction:** The plan now defines seven sequential items:
  common context, proposal rules, specs rules, design rules, tasks rules, Apply
  guidance, and Archive guidance. Every item requires an exact before packet,
  owner Direction, real 1.8 instruction-output capture, paired fresh-agent
  baseline/candidate testing, regression rollback, and owner confirmation
  before duplicate governance text is retired or the next item begins.
- **Coherence correction:** Exact 1.8 workflow inventory exposed that Change
  Initiate requires Fast-forward while the custom profile omitted `ff`; the
  selected profile now includes it. Research records additional underused CLI
  surfaces and distinguishes adopt-now, trial-later, conditional, and rejected
  uses without expanding this implementation.
- **Changed existing paths:** `proposal.md`, `research.md`, `design.md`,
  `tasks.md`, `specs/openspec-runtime-integration/spec.md`, and this review
  record. No new artifact, implementation, roadmap, accepted spec, package,
  target, or global configuration changed.
- **Evidence and limitations:** Automated Evidence 3 retains its stable label
  but now owns seven item records, exact JSON/combined instruction views,
  paired behavior rubrics, transcripts, owner confirmations, and rollback
  results. Agent comparisons are controlled observations, not deterministic
  proof; the plan holds model/profile, snapshot, request, and rubric constant
  and fails on any lost required behavior.
- **Archive applicability and return:** The changed new-capability requirement
  has no accepted predecessor. Other delta specs are unchanged. Return the
  complete plan automatically to Plan Review; this packet does not authorize
  execution or disposition the result.

## Automatic Plan Review: staged instruction migration

- **Entry and baseline:** `automatic` from Change Update checkpoint `9aeb99c`,
  stable predecessor `318abc6`, and reviewed roadmap `34ab8d4`.
- **Coverage and rigor:** `bounded`, Deep review. The correction changes
  execution cadence and evidence depth for one already-approved integration
  result but does not change its runtime, audience, authority split, external
  effects, or successor. Required read-only OpenSpec Explore was composed in
  the presiding context. No isolated reviewer was available; Stage 1 used the
  truthful manual read-only fallback and is not independent.
- **Owner Direction disposition:** `accept as incorporated`. The seven-item
  sequence gives the owner the exact instruction addition, removal candidates,
  retained responsibilities, command output, behavior comparison, and rollback
  before each irreversible simplification. It deliberately overrides the
  normal preference against ceremonial stops because these pauses are the
  requested evidence and control surface, not status-only interruptions.
- **Behavior-proof challenge:** The candidate does not pass on general quality
  or average similarity. It must retain every item-specific required route,
  content element, forbidden action, precedence rule, and stop behavior. Model
  and profile, repository snapshot, request, evidence packet, and rubric remain
  fixed; compatible and conflicting cases are preserved. Any loss keeps or
  restores the prior governance text and blocks the next item. This is
  proportionate evidence for prompt-driven behavior while honestly recording
  that agent observations are not mathematical proof.
- **Instruction-visibility challenge:** Each artifact command captures the
  exact JSON fields and combined instruction seen by the agent. Common context
  is checked across all supported instruction kinds; Apply and Archive are
  checked separately; Verify is observed as a distinct agent workflow that
  consumes Apply context rather than receiving a nonexistent Verify guidance
  channel. Raw status/validate/archive behavior remains outside the injection
  claim.
- **Fast-forward correction:** `ff` is one of exact 1.8's twelve available
  workflows and is absent from core. Including it is required to satisfy the
  existing Adaptive upstream planning workflow requirement; it closes a
  profile contradiction without adopting Bulk Archive or Onboard.
- **Other-feature disposition:** The research recommendations are properly
  bounded. Doctor and structured delta display merit later trials; Context is
  conditional; Schemas/Templates belong in version requalification; Stores,
  defaultStore, custom schemas, Bulk Archive, Onboard, Worksets, interactive
  View, and self-update are not silently added to this implementation.
- **Archive applicability:** The only changed delta is an `ADDED` requirement
  in the new runtime-integration capability, so no accepted scenario can be
  lost. Exact 1.8 `show --json --deltas-only` resolves the structured delta and
  strict validation passes under both the local 1.6 CLI and downloaded exact
  1.8 package.
- **Evidence and acceptance preview:** Automated Evidence 1-2 and 4-6 remain
  feasible and unchanged. Automated Evidence 3 now has seven concrete records,
  commands, comparison dimensions, refusal rules, and owner gates. Human
  Acceptance 1-2 remain later observations and are not inferred by item-level
  confirmations.
- **Result:** `Stable`. No finding requires another correction or roadmap
  decision. The plan is coherent, roadmap-aligned, archive-applicable, and
  Apply-ready, but this review authorizes no execution, instruction mutation,
  global package effect, target access, acceptance, archive, or publication.

## Change Update packet: four structured CLI integrations

- **Authority:** Owner Direction “ok update” accepted the immediately preceding
  recommendation to add bounded Doctor, Show, Schemas/Templates, and
  conditional Context integration to `adopt-openspec-1-8`.
- **Prior checkpoint:** Stable reviewed plan `45148fd`. Its research-only
  disposition for the four commands is invalidated. Runtime selection,
  generation isolation, workflow profile, seven instruction-migration gates,
  evidence labels, successor boundary, and external effects are preserved.
- **Implemented correction:** The plan now runs exact-version Doctor before
  governed OpenSpec mutation and blocks only explicit unhealthy/errors;
  invokes Context only for absent, ambiguous, or inconsistent root/store/member
  evidence; records Schemas and resolved Templates during version
  requalification; and uses structured Show deltas as the requirement/scenario
  inventory after parity proof while retaining judgment for notes, migration,
  authority, recovery, and warnings.
- **Changed existing paths:** `proposal.md`, `research.md`, `design.md`,
  `tasks.md`, `specs/openspec-runtime-integration/spec.md`, and this review
  record. No implementation, roadmap, accepted spec, package, global config,
  target, or new artifact changed.
- **Invalidated and preserved proof:** Automated Evidence 5 and repository
  checks expand to explicit success/refusal cases for all four integrations;
  Automated Evidence 1-4 and 6 plus Human Acceptance 1-2 remain stable. The
  structured commands supply evidence and mechanics only; none grants
  governance authority or becomes a new policy/state engine.
- **Archive applicability:** Only an `ADDED` requirement in the new
  runtime-integration capability changed. Existing `MODIFIED` requirements and
  their accepted scenario sets are untouched.
- **Return route:** Automatic Plan Review. No execution or lifecycle acceptance
  is authorized by this packet.

## Automatic Plan Review: four structured CLI integrations

- **Entry and baseline:** `automatic` from Change Update checkpoint `94b867b`,
  stable predecessor `45148fd`, and reviewed roadmap `34ab8d4`.
- **Coverage and rigor:** `bounded`, Focused challenge in the presiding context.
  Exact commands, call sites, success/refusal boundaries, unchanged governance
  owners, and affected evidence are known. The correction adds no package,
  schema, store, external effect, or new lifecycle route.
- **Doctor challenge:** Version resolution remains first. Doctor is read-only
  and runs before mutation; only explicit unhealthy/error results block.
  Unknown warnings are preserved rather than classified by new local policy.
  This delegates relationship health without creating a compatibility table.
- **Context challenge:** Status remains canonical for normal root/action
  context. Context is invoked only for missing, ambiguous, or contradictory
  root/store/member evidence and cannot choose a root or grant authority. An
  unresolved result stops for a decision, preventing silent fallback.
- **Schemas/Templates challenge:** Both commands are confined to version and
  generated-integration requalification. Capturing artifact IDs, sources, and
  resolved paths proves provenance without adding redundant calls to every
  lifecycle action.
- **Show challenge:** Exact 1.8 observation confirms structured delta output
  contains operations, requirements, and scenarios. The plan requires parity
  before removing Markdown parsing and explicitly retains focused judgment for
  notes, migration/deletion intent, applicability, authority, recovery, and
  warnings. Show therefore becomes an inventory owner, not a completion gate.
- **Roadmap and responsibility result:** All four integrations advance item 8's
  supported 1.8 contracts, simplification, and hardening without changing its
  outcome, source-only boundary, global-runtime decision, instruction-migration
  sequence, or installation successor.
- **Archive applicability:** The correction changes only an `ADDED` requirement
  in the new runtime-integration capability. Exact 1.8 structured Show and
  strict validation confirm no accepted `MODIFIED` scenario is affected.
- **Evidence and acceptance preview:** Automated Evidence 5 and repository
  checks now cover healthy/error/warning Doctor, resolved/unresolved Context,
  schema/template provenance, and complete/incomplete Show meaning. Other
  Automated Evidence and Human Acceptance labels remain feasible and are not
  inferred complete.
- **Result:** `Stable`. The plan is coherent, roadmap-aligned,
  archive-applicable, and Apply-ready. No implementation, package mutation,
  target access, acceptance, archive, push, or publication is authorized by
  this review.

## Automatic Plan Review: minimum-version and measured-migration correction

- **Entry and checkpoint:** Automatic Change Update return at
  `54dc873cc8b700201fc89c6c76da4705d2188ac7`, with immutable base and
  roadmap checkpoint `34ab8d4b37a00398730a4b14e67c04b1166ff6e1`.
- **Coverage and rigor:** `new`, Deep. The correction changes runtime
  compatibility, generated-tool setup, instruction-migration discovery and
  proof, structured CLI adoption, and execution cadence. Read-only Explore
  challenged hidden implementation-time decisions. Isolated Stage 1 used the
  configured Codex reviewer with high reasoning and wrote nothing.
- **Validation:** Target strict validation, planning-complete status,
  `git diff --check`, and direct accepted-scenario applicability comparison
  pass. The local resolved OpenSpec remains 1.6.0, so no 1.8 execution claim
  was inferred during review.

### Stage 1 disposition

1. **Minimum-version roadmap conflict — accept; roadmap correction.** The
   change now permits compatible OpenSpec versions at or above 1.8.0, while
   roadmap items 8 and 9 still own an exact-1.8.0 contract. This changes
   protected roadmap-layer outcome, successor, and installation meaning and
   must return to Roadmap Develop before plan stability can be assessed.
2. **Runtime prerequisite — accept in part; plan correction after roadmap.**
   A compatible global runtime is a legitimate disclosed prerequisite rather
   than an implementation owned by this change. The corrected plan must state
   the exact pre-execution check, evidence, owner-approved help route, and
   fail-closed result when the prerequisite is absent; execution cannot claim
   readiness while only 1.6.0 resolves.
3. **Unknown guidance-migration write set — accept; plan correction.** The
   high-effort mapping is a decision-producing planning outcome. Its exact
   candidates, source and destination surfaces, retained owners, removals,
   fixtures, and proof thresholds must return through Change Update and Plan
   Review before any candidate implementation. Item-level owner approval
   remains additionally required.
4. **Pre-mapping contradiction and effort observability — accept; plan
   correction.** Baseline work must not inventory semantic guidance before the
   hard stop. The plan must define the metadata-only pre-gate boundary and
   record the requested and actually observable reasoning configuration,
   failing closed when the requested high-effort mode cannot be established.
5. **Behavior-proof reproducibility — accept; plan correction.** Before
   trials, the plan must pre-register repetitions, sampling, aggregation,
   thresholds, tie and resampling rules, evaluator separation, and the weaker
   claims allowed for fallback execution. Selective reruns cannot establish
   improvement.
6. **Newer-runtime qualification boundary — accept; plan correction.** The
   plan must enumerate the consumed command/JSON contracts and define a
   durable qualification record, invalidation rules, prerelease and major
   handling, canary scope, and fail-closed behavior for an unqualified
   runtime.
7. **Pi qualification — accept in part; plan correction.** Pi remains an
   owner-requested portability target, so successor value alone is not a
   reason to remove it. The plan must establish the actual Pi harness and
   fresh-session prerequisites and must not call Pi supported if only a packet
   simulation or generated-file inspection was possible.
8. **Split the change — reject.** The owner explicitly requested staged,
   separately reviewable outcomes within this adoption change. Those stops are
   substantive evidence and decision gates. The accepted post-mapping plan
   return prevents the unresolved candidates from turning that cadence into
   unreviewed scope.

### Stage 2 result

Plan stability is withheld. The first blocking route is Roadmap Develop to
reconcile items 8 and 9 with the already approved minimum-version plus
feature-contract policy. After that correction is reviewed, one consolidated
Change Update must address accepted findings 2-7 and return automatically to
Plan Review. No guidance mapping may begin before the corrected hard high-
effort stop, and no candidate migration may begin until its mapping result has
become an exact reviewed plan input.

## Change Update packet: qualify runtime and review mapped candidates

- **Authority and predecessor:** Stable roadmap correction `0ef5cc2` resolves
  Finding 1. Accepted Plan Review Findings 2-7 authorize this consolidated
  correction; predecessor plan checkpoint is `ae78e78`.
- **Runtime prerequisite and qualification:** Exact 1.8.0 may enter only a
  nonmutating bootstrap and bounded initial-canary path. Ordinary governed
  mutation requires a durable successful record keyed by exact version,
  executable/package identity, platform, compatibility and generated-shape
  revisions, and selected tools. Drift invalidates the record; prereleases and
  new majors require explicit requalification. Consumed commands and JSON
  meanings are enumerated rather than deferred to implementation.
- **Guidance planning boundary:** Pre-gate work may inventory placement metadata
  only. High-effort re-entry records requested and actual reported
  configuration. The mapping produces recommendations only; owner-dispositioned
  candidates must become exact proposal/spec/design/task inputs through Change
  Update and stable Plan Review before harness or migration work.
- **Proof and tool boundary:** Three trials per scenario/condition/actually
  supported harness, zero critical failures, no required-behavior regression,
  explicit 10% efficiency materiality or deterministic duplicate-surface
  removal, tie and full-matrix rerun rules, and no selective resampling are now
  fixed. Packet fallback proves visibility/structure only. Pi support requires
  real discovery and fresh-session behavior and otherwise returns for plan
  correction.
- **Changed paths:** `proposal.md`, `research.md`, `design.md`, `tasks.md`,
  `specs/openspec-runtime-integration/spec.md`, and this review record. No code,
  guidance, config, generated integration, package, target, or external state
  changed.
- **Validation and return:** Strict target validation, planning-complete status,
  and `git diff --check` pass under the resolved 1.6.0 CLI. The runtime
  limitation is explicit and no 1.8 result is inferred. Return automatically
  to effectively-new Deep Plan Review against Findings 2-7; execution remains
  unauthorized.

## Automatic Plan Review: qualification-sequencing recheck

- **Entry:** Automatic effectively-new Deep return at `2196b75`. Isolated
  read-only Stage 1 checked only accepted Findings 2-7 and wrote nothing.
- **Resolved:** Findings 2-5 are closed. The prerequisite/bootstrap route,
  post-mapping Change Update and stable Plan Review gate, truthful high-effort
  boundary, and preregistered behavioral proof rules are complete.
- **Finding 6 — accept correction:** Group 2 currently appears to finalize a
  successful runtime qualification before group 3 produces generated-shape and
  tool-canary evidence. The durable record also sits inside the distributable
  `.openspec-kit/` payload without installation-identity/transplant protection.
  Group 2 must create only the contract, record schema/template, and bootstrap
  mechanism. Group 3 must qualify isolated generation and real tools, then
  create a target-local successful record keyed to installation/evidence scope
  before direct source setup. Distribution must never copy successful
  source-machine evidence.
- **Finding 7 — accept correction:** Codex and Pi must begin as prescribed
  candidates, not proved supported tools. Each enters `supportedTools` only
  after its real discovery and public fresh-session matrix passes. Failure or
  unavailable Pi returns through Change Update.
- **New documentation inconsistency — accept correction:** Research still has
  one historical-sounding current claim that exact 1.8.0 and any version drift
  fail; replace it with the accepted minimum plus qualified-newer policy.
- **Stage 2 result:** Stability remains withheld for one consolidated Change
  Update. The return review will be focused and context-integrated; no further
  isolated review is warranted unless the correction exposes a genuinely new
  material architecture defect.

## Change Update return: sequence qualification after real tool proof

- **Predecessor and authority:** `ff708c8`; accepted qualification-sequencing,
  Pi-labeling, transplant-protection, and research-consistency findings.
- **Correction:** Compatibility configuration now distinguishes prescribed
  candidates from proved supported and selected tools. Group 2 creates only
  contracts, bootstrap mechanics, and an empty distributable record
  schema/template. Group 3 runs candidate generation, discovery, and actual
  fresh-session trials; only passing candidates enter `supportedTools`, Codex
  is selected only after passing, and the successful record is written before
  direct source setup and rechecked afterward.
- **State boundary:** Successful qualification evidence moves to nonpayload
  `.openspec-kit-state/`, is keyed by repository/installation identity in
  addition to runtime and contract facts, and cannot be transplanted. No
  source-machine success record is distributed.
- **Documentation:** Research now states the minimum plus qualified-newer
  policy and no longer treats all version drift as failure.
- **Changed paths and validation:** `proposal.md`, `research.md`, `design.md`,
  `tasks.md`, `specs/openspec-runtime-integration/spec.md`, and this record.
  Strict target validation, planning completeness, stale-claim inspection, and
  `git diff --check` pass. Return to one focused context-integrated Plan Review;
  no execution is authorized.

## Focused Plan Review return: qualification sequencing

- **Entry and scope:** Automatic bounded return at `49e2080`, checked in the
  presiding context as promised. Coverage is limited to the two unresolved
  findings and the one accepted documentation inconsistency.
- **Finding 6:** `resolved`. Group 2 creates no successful qualification. It
  creates the contract, bootstrap mechanism, and empty schema/template only.
  Successful evidence is written in group 3 after candidate generation,
  discovery, and real fresh-session trials, before direct source setup, and is
  rechecked afterward. The record includes repository/installation identity,
  lives outside the distributable payload, and rejects transplantation.
- **Finding 7:** `resolved`. Codex and Pi begin as candidates. Neither enters
  `supportedTools`; Codex does not enter `selectedTools`; until actual real
  trials pass. Unavailable or failing Pi returns through Change Update rather
  than being labeled supported from structural evidence.
- **Documentation inconsistency:** `resolved`. Current research consistently
  states minimum 1.8.0 plus exact-runtime qualification for compatible newer
  versions.
- **Validation and applicability:** Strict target validation, planning-complete
  status, stale-claim search, direct changed-requirement scenario preservation,
  `git diff --check`, and clean-worktree verification pass under the locally
  resolved 1.6.0 CLI. No 1.8 execution result is inferred.
- **Result:** `Stable`. The complete plan is coherent, roadmap-aligned,
  archive-applicable, and Apply-ready subject to its explicit global-runtime
  prerequisite and discrete owner stops. Execution must stop before semantic
  guidance mapping so the owner can select high effort, and mapping results
  must return through Change Update and stable Plan Review before any candidate
  migration. No package installation, implementation, mapping, target access,
  acceptance, archive, push, or publication is authorized by this review.

## Change Update packet: distinguish CLI commands from generated workflows

- **Trigger and evidence:** During Execute task 1.1 at clean checkpoint
  `ae055e7`, exact OpenSpec 1.8 help and generated-skill inspection showed that
  Apply and Verify are generated agent workflows, not top-level CLI commands.
  Unknown `openspec apply --help` and `openspec verify --help` both print the
  general help and exit zero, so the reviewed probe would falsely pass.
- **Correction:** Runtime preflight now requires only real CLI commands plus
  the `instructions apply` and `instructions archive` subcontracts. Generated
  Apply obtains the Apply JSON packet; generated Verify consumes that packet
  for advisory inspection. File presence, discovery, and behavior remain in
  the prescribed-tool qualification outcome.
- **Changed paths and preserved meaning:** Only `design.md`, `research.md`, and
  this review record change. Verify remains critical to OSGK Change Review;
  the runtime minimum, compatibility policy, tool candidates, owner stops,
  evidence labels, and all implementation scope remain unchanged.
- **Return:** Focused automatic Plan Review against this single false-positive
  defect. Execution remains paused at 0/61 tasks and no implementation or
  configuration mutation has occurred.

## Focused Plan Review return: workflow probe correction

- **Entry and coverage:** Automatic bounded return at `a93078c`; focused,
  context-integrated verification of the one corrected compatibility claim.
- **Primary evidence:** Exact 1.8 help lists the required real commands;
  `instructions apply` and `instructions archive` return structured JSON; the
  packaged Apply template invokes `instructions apply`; and the packaged
  Verify template consumes the same Apply packet for advisory completeness,
  correctness, and coherence inspection.
- **Disposition:** `resolved`. Removing fictitious top-level probes eliminates
  a demonstrated false positive without removing Apply or Verify from the
  selected generated profile or weakening Verify's critical Change Review
  role. Generated discovery and behavior remain correctly deferred to the
  tool-qualification outcome.

## Change Update return: exact runtime and dual generation isolation

- **Source and authority:** Owner direction to continue with the recommended
  simpler exact-global-runtime architecture after installing Pi; roadmap
  correction checkpoint `dacff84`.
- **Predecessor:** Runtime implementation checkpoint `1a3c246`. That commit is
  preserved because the later roadmap checkpoint depends on it; the corrected
  implementation must be a linked successor after this plan is stable.
- **Protected-meaning correction:** This kit release requires exact global
  OpenSpec 1.8.0. Compatible-newer admission, durable runtime qualification,
  cache keys, and bootstrap mode are removed. Path resolution, exact version,
  command/structured-output contracts, and executable identity remain
  fail-closed checks.
- **Generation safety correction:** Supported `init` and `update` must isolate
  both OpenSpec configuration and applicable agent home/configuration roots,
  including `CODEX_HOME`, and hash-check normal global files before and after.
  This incorporates the observed and recovered global Codex prompt cleanup.
- **Tool support:** Codex and newly installed Pi remain prescribed candidates.
  Each must pass actual repository-local discovery and public fresh-session
  workflow trials before entering `supportedTools`; Codex alone remains the
  intended source selection after it passes.
- **Changed artifacts:** `proposal.md`, `design.md`, `tasks.md`, `research.md`,
  `specs/openspec-runtime-integration/spec.md`,
  `specs/governed-work/spec.md`, and this review record.
- **Invalidated proof:** The current runtime script/config/tests/template and
  Automated Evidence 1 implement the superseded minimum-plus-qualified-newer
  design. Tasks 2.1-2.6 are reopened. Package inspection, OpenSpec 1.8 command
  findings, generation configuration content, restored-prompt evidence, and
  the owner-reviewed outcome sequence remain usable.
- **Archive applicability:** The runtime delta still modifies the same accepted
  capabilities and requirements. Exact-version and dual-isolation changes are
  expressible by normal delta merge; no requirement identity is removed or
  duplicated. Strict target validation and focused accepted-spec comparison
  are required before the plan may return stable.
- **Return route:** Automatic focused Plan Review. Execution may resume only
  after that review records the corrected plan stable.

## Focused Plan Review: exact runtime correction

- **Entry and rigor:** Automatic, bounded, Focused, context-integrated review
  of Change Update checkpoint `ab7733e`; no isolated reviewer or duplicate
  review session.
- **Stage 1 finding — ambiguous compatible-runtime shorthand:** `resolved`.
  Several downstream current requirements and documentation tasks still used
  “compatible runtime” where the corrected architecture means exact 1.8.0.
  They now say exact-version/contract preflight. References to tool, output, or
  behavioral compatibility remain because they describe a different property.
- **Runtime challenge:** Exact pinning removes the future-version cache and
  bootstrap mechanism without weakening ordinary admission: path, exact
  semantic version, required command/JSON meanings, and executable identity
  still fail closed. A newer CLI fails as clearly as an older one.
- **Generation challenge:** Repository isolation plus isolated
  `XDG_CONFIG_HOME` alone is now explicitly insufficient. Isolated agent homes
  and before/after global-file hashes cover the observed cleanup hazard.
- **Tool challenge:** Pi installation does not itself establish support. The
  task sequence still requires generated discovery and real fresh-session
  trials for both Pi and Codex before configuration labels either supported.
- **Task/evidence challenge:** Tasks 2.1-2.6 truthfully reopened because the
  preserved implementation checkpoint embodies the superseded design. The
  next execution successor must remove, not merely bypass, its template and
  cache logic and update Automated Evidence 1.
- **Validation and applicability:** Strict target validation, task/instruction
  inspection, exact-version terminology review, UTF-8 decoding, and
  `git diff --check` pass. Delta requirement identities remain mergeable and
  scenarios remain attached. Result `Stable`; active execution may resume from
  the corrected checkpoint under the already approved outcome sequence.
- **Validation and result:** Strict target validation and `git diff --check`
  pass; the worktree was clean before this review-record amendment. Result
  `Stable`. Resume Change Execute at task 1.1 from this corrected checkpoint;
  no implementation, task completion, package mutation, or later outcome is
  inferred by review.

## Focused Plan Review: guidance recommendation and session-audit gate

- **Entry and target:** Automatic Plan Review return from Change Update working
  commit `04c1fc0`, with immutable correction base `145d4cc`. The reviewed
  target is the six-file correction to `adopt-openspec-1-8`; no session audit,
  configuration change, guidance injection, source consolidation, harness,
  external effect, or roadmap edit is included.
- **Preflight and mode:** Complete planning status and strict validation pass;
  the worktree is clean. Coverage is `bounded`: the changed recommendation,
  one changed delta requirement, audit sequence, evidence plan, and task
  renumbering are explicit, reversible, and compared directly with the prior
  checkpoint. Rigor is Focused because the correction changes evidence
  selection, privacy boundaries, and candidate salience without changing the
  roadmap outcome. Automatic bounded Focused Plan Review uses context-
  integrated Stage 1, so no isolated profile was selected or claimed.
- **Owner Direction:** `accepted as correction authority`. The owner directed
  the recommendation to reflect the decisions reached so far, made final
  disposition contingent on a session audit, and directed that audit to become
  the next task group. This authorizes the corrected plan only; it is not final
  candidate disposition or audit-execution authority.
- **Review Finding 4 — Design-rule visibility:** `resolved`. C03 originally
  described a configured Design rule as conditionally visible. The corrected
  plan states that the rule is visible in every Design instruction but applies
  only when enduring documentation is affected.
- **Review Finding 5 — deterministic session selection:** `resolved`. The
  over-30 path now sorts by descending timestamp with stable session ID as the
  tie-breaker, reserves the most recent session from each available output
  family, fills remaining slots in the same order without duplicates, and
  defines recurrence only across different session identifiers.
- **Review Finding 6 — ambiguous audit verb:** `resolved`. Task 6.3 and Design
  now say to classify writing and compliance gaps before consulting provisional
  injection wording; they no longer use the ambiguous phrase “code writing.”
- **Recommendation and focus challenge:** `passed`. The provisional set is
  C01, C02, C03, C05, and C06; C04 is provisionally rejected, Specs and Archive
  remain rejected, and direct Verify guidance is recorded as unsupported.
  Artifact rules explicitly supplement built-in Proposal, Design, and Tasks
  content. The audit includes technical-design and implementation-task balance
  plus focus-regression checks, so documentation/evidence salience cannot count
  as improvement when it displaces the artifact's primary purpose.
- **Privacy, evidence, and proof challenge:** `passed`. Only locally available
  sessions rooted exactly at this repository and inside the checkpoint-bounded
  time window are eligible. Other repositories, unrelated conversation,
  hidden reasoning, credentials, and non-output content are excluded. Durable
  records use minimum non-sensitive evidence, and historical observations may
  select candidates but never prove injection benefit.
- **Workflow-consumption challenge:** `passed`. The mapping now distinguishes
  explicit, conditional, and packet-only inputs across the selected workflows.
  Verify receives the Apply packet but explicitly consumes `contextFiles`; no
  Verify-specific guidance or Apply-guidance behavioral coverage is claimed.
- **Roadmap impact:** `no roadmap change`. The corrected plan still delivers
  roadmap item 8's project-neutral guidance outcome and keeps installation,
  external targets, global mutation, and successor work outside this change.
  The audit strengthens the existing proof sequence without changing item
  identity, outcome, dependencies, boundaries, or later-item relationships.
- **Archive applicability:** `passed`. `openspec-runtime-integration` is a new
  capability with no accepted-spec counterpart. Direct comparison with the
  prior reviewed delta preserves all twelve existing scenarios under
  `Project-neutral Governance Kit instruction inputs` and adds exactly
  `Session audit scope is frozen` and `Final mapping decision awaits session
  evidence`; no requirement identity or prior scenario is removed.
- **Evidence and acceptance preview:** Automated Evidence 1 and 2 remain
  supported by their recorded execution evidence. Automated Evidence 3 now
  includes the bounded diagnostic audit and remains pending controlled harness
  proof; Automated Evidence 4-6 remain pending. Human Acceptance 1-2 remain
  pending after Change Review. No audit result, candidate approval, improved
  behavior, review acceptance, or completion is inferred.
- **Validation and result:** `openspec status --json` reports complete planning;
  `openspec validate adopt-openspec-1-8 --strict`, scenario-preservation
  comparison, roadmap comparison, and `git diff --check` pass. Result `Stable`.
  Group 6 is the next planned execution outcome, but this review does not begin
  it or grant session-inspection authority.
