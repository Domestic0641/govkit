# Plan Review

## Preflight

- **Entry:** Automatic handoff from Change Initiate.
- **Target:** Standalone change `simplify-toolkit-setup-and-upgrade`.
- **Immutable base:** `1404070fc1584c7674c40e809f85d1f0e1bd2341`.
- **Working checkpoint:** `af4b640ed6bd87da97d922f4d6c377689e00b178`.
- **Coverage:** New. This is the first independent review baseline for a replacement-level architecture.
- **Rigor:** Deep. Release trust, current-state authority, migration, Git topology, platform behavior, deletion, and evidence interact; Copier, a small custom updater, and retention of bounded legacy recognition were credible alternatives.
- **Mode:** Automatic isolated Stage 1, as required for a new Deep Plan Review.
- **Reviewer configuration:** Owner selected `gpt-5.6-sol`, reasoning `medium`, in the current direction. The harness requested that pair. Independent actual runtime identity was unavailable.
- **Packet:** The reviewer received the checkpointed plan and deltas, five accepted specification baselines, directly applicable standards, the primary-evidence index, and exact challenge questions. Authoring conversation and unrelated history were excluded.
- **Structured state:** OpenSpec 1.8.0 reported every schema artifact complete; strict validation passed. Direct archive applicability remained an independent required check.

## Stage 1 result and Stage 2 dispositions

### Review Finding 1 — Delta archive applicability is incomplete

**Disposition:** Accept as blocking, plan correction. Direct comparison confirms that surviving accepted installation and distribution requirements still mandate source-derived payloads, the historical state schema, and old quickstart behavior. Strict validation does not resolve the contradiction. Change Update must explicitly remove or replace every displaced requirement and preserve only compatible safety, runtime, ownership, and documentation scenarios.

### Review Finding 2 — `AGENTS.md` overlap is too broad

**Disposition:** Accept as blocking, plan correction. Refusal must be granular to changed marker structure or managed-block bytes. Staged or unstaged edits confined to project-owned prefix/suffix content must be allowed and left untouched while preparation uses committed `HEAD`.

### Review Finding 3 — OpenSpec generation is unnecessarily unconditional

**Disposition:** Accept as blocking, plan correction. Setup remains required for installation. Upgrade regeneration must occur only when the incoming release changes declared integration inputs; otherwise the updater preserves project-owned generated content and performs only the least expensive applicable compatibility validation.

### Review Finding 4 — Installed per-file source mapping is redundant

**Disposition:** Accept as blocking, plan correction. Installed state needs destination, type, digest, and materially relevant mode. Canonical source-to-destination projection belongs in release and compatibility manifests only, unless implementation later demonstrates a required authorization fact and returns for plan correction.

### Review Finding 5 — Native release trust needs an approved-build binding

**Disposition:** Accept as blocking, plan correction. Acquisition must freeze the canonical host/repository and exact tag. Release qualification must bind source commit, candidate bundle digest, internal manifest digest, tag, and canonical repository before publication, then verify immutable status and native release/asset attestation against that approved tuple. This uses native GitHub integrity without inventing a signature system.

### Review Finding 6 — Remote topology and ambiguous effects are incomplete

**Disposition:** Accept as blocking, plan correction. The plan must define unambiguous repository/remote/base/head selection, reject conflicting topology and remote-ref collision, use contained callback-neutral Git and an explicit non-force refspec, bind `gh pr create` arguments exactly, and reconcile remote state after ambiguous push or PR results. Focused tests own these cases; no new composed journey is warranted.

### Review Finding 7 — The compatibility promise is not frozen

**Disposition:** Pending owner decision, plan correction. Execution cannot decide which currently supported installations become manual. The recommended bounded policy is: support every canonical published stable tag from `v0.3.0` through `v1.9.7` whose installed v1/v2 state records that tag's peeled source commit, plus any separately evidenced pre-tag v1 identity already accepted as supported; require planning-time mechanical inventory of those exact identities and projection classes. Untagged development commits and divergent/damaged installations are manual migration. Any identity that cannot be represented by current bytes must be named now as one finite adapter class or returned for an owner decision before the plan becomes stable.

## Protected-meaning correction packet

The proposed correction keeps the confirmed objective, one-change boundary, small Node updater, current-state authorization, deterministic transformation, PR-first UX, native GitHub distribution, strict managed drift, project-owned generated OpenSpec integration, bounded v1/v2 bridge, test consolidation, and deletion targets unchanged.

Before correction, the plan over-blocks project-owned `AGENTS.md` edits, regenerates OpenSpec on every transformation, duplicates per-file mapping in installed state, incompletely binds release and remote topology, leaves contradictory accepted requirements after archive, and permits execution to narrow migration support. After correction, each of those boundaries becomes exact as stated in Findings 1–7. Affected artifacts are proposal/design/tasks, the five existing capability deltas, this review record, and the compatibility research inventory. Evidence labels remain stable but their focused cases gain block-granular overlap, conditional integration, approved-build binding, topology reconciliation, and the frozen predecessor catalog.

These corrections reduce routine work and state while closing specification, trust, remote-effect, and migration ambiguity. They add no production scope, new service, dependency, package manager, generic framework, roadmap effect, publication, or external target action. The required sequence is owner confirmation, Change Update, bounded Plan Review re-entry, and amendment of the same unpublished `initiate:` working commit if publication safety remains valid.

## Acceptance preview and limitations

Automated Evidence 1–6 and Human Acceptance 1–3 remain unperformed future obligations. The proof portfolio is proportional only if the two platform journeys do not multiply into separate bootstrap/acquisition/release lifecycle suites. No native Windows run, release publication, repository-setting change, target mutation, push, or PR occurred in review.

Stage 1 was read-only and one-shot. Its result reported seven material findings and no lifecycle authority. The canonical repository currently exposes immutable-release capability but has it disabled. OpenSpec structural validation passed while archive applicability failed direct comparison; plan stability is blocked pending the exact owner decision above.

## Change Update return

The owner approved the complete Findings 1–7 correction packet. Change Update:

- explicitly replaces the surviving accepted requirements that conflicted with bundle distribution, minimal state, current-state migration, conditional integration, proportional evidence, and the new release route;
- makes active-checkout overlap granular to managed files, block bytes, and marker structure while permitting project-owned `AGENTS.md` prefix/suffix edits;
- makes OpenSpec setup mandatory for installation and upgrade regeneration conditional on changed declared integration inputs;
- removes canonical source mapping from installed per-file state;
- binds release acquisition/publication to the canonical repository and the reviewed source/tag/bundle/manifest tuple;
- binds remote, base, head, refspec, callback containment, collision refusal, and ambiguous-effect reconciliation; and
- freezes compatibility to the canonical `v0.3.0`–`v1.9.7` range plus accepted pre-tag installed sources `a893484a8bb4a88b427b722dde9ab64fd0b5aa12`, `92e7de84c4ecc36d3c4f617346e5fbc816edc1e8`, and `ea1847e349ae540bc2b724ea8c759840e93134f6`.

Implemented findings: Review Findings 1–7. The corrected proposal, design, five delta capabilities, tasks, research record, and this record return automatically to Plan Review. No implementation, publication, repository setting, or external target changed.

## Bounded Plan Review recheck

Preflight classified the owner-approved Change Update return as bounded with Deep-review findings already fixed; the required recheck uses context-integrated Focused rigor and does not dispatch another reviewer. The correction preserves the standalone objective and selected small-Node architecture while narrowing routine work and state.

- **Review Finding 1:** Resolved. OpenSpec 1.8.0 reports 20 added and 41 explicitly removed requirements. Direct comparison leaves only compatible accepted requirements for the human distribution boundary, canonical skill location, conservative temporary cleanup, exact OpenSpec admission, and their scenarios. Strict validation passes.
- **Review Finding 2:** Resolved. Design, installation requirements, and tasks now distinguish managed-block/marker overlap from staged or unstaged project-owned prefix/suffix edits.
- **Review Finding 3:** Resolved. Installation establishes integration; upgrade regenerates only for changed declared integration inputs and otherwise performs the cheapest applicable compatibility validation.
- **Review Finding 4:** Resolved. Installed files contain no canonical-source mapping; verified release and compatibility manifests own projection mapping.
- **Review Finding 5:** Resolved. Acquisition and publication bind the canonical repository and reviewed source/tag/bundle/manifest tuple, then compare native immutable-release evidence with that tuple.
- **Review Finding 6:** Resolved. The plan now owns exact repository/remote/base/head/refspec selection, collision and callback containment, and post-command reconciliation without force or automatic deletion.
- **Review Finding 7:** Resolved. The support policy freezes all canonical stable tags `v0.3.0`–`v1.9.7`, their exact peeled commits recorded in research, and the three accepted pre-tag installed sources. All contain the canonical distribution declaration. Mechanical compatibility generation remains implementation proof; failure for a promised class stops for a future owner decision rather than narrowing support or enabling generic archaeology.

No newly introduced or exposed material defect remains. Automated Evidence 1–6 are coherent with the corrected requirements and each has one owning proof. Human Acceptance 1–3 remain explicitly unperformed and separately authorized where they require real remote or publication effects. The plan is stable and Apply-ready, but Plan Review grants no execution authority.

## Windows parity Change Update return

After delivery review, native Windows use exposed `Review Finding 1`: release
guidance offered only a Bash wrapper, Windows lacked a first-class publication
entry point, and Human Acceptance depended on a stable release that completion
did not yet permit publishing. The owner required Windows parity with Linux for
release publication, installation, and upgrade machinery.

Change Update preserves the one-Node-engine, one-bundle architecture and exact
external-effect gates. It adds platform-native Bash and Windows entry points
with equivalent options, disclosure, approval, result, reconciliation, and
recovery contracts; permits the exact reviewed local candidate for pre-
publication Human Acceptance 1 and 2 without weakening normal immutable-release
acquisition; and retains stable publication plus post-publication verification
as Human Acceptance 3 under separate authority. Tasks 11.1–11.5 implement and
prove only this correction. The corrected plan returns automatically to bounded
Plan Review before execution resumes.

OpenSpec 1.8.0 still reports 20 explicit additions and 41 explicit removals
across the same five delta capabilities. Direct comparison confirms that this
correction changes only three existing added requirements and adds scenarios;
it neither weakens nor omits any accepted scenario or prior explicit removal.
`skip_specs` remains absent because the correction changes accepted behavior.
