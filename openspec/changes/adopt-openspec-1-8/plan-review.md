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
