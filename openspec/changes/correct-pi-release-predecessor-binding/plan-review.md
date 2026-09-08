# Plan Review

## Preflight

- **Entry:** Automatic handoff from owner-authorized Change Initiate.
- **Target:** First complete standalone plan at `f9888b3bb3ba803c22ab89a2ece1b2dc4f52bec0`, tree `ae8a2b081554ddcc88eb86cfd9f52f3260a63220`.
- **Immutable base:** `f202603fe6543ef4be9e60b02be73fff9154df23`.
- **Coverage / rigor:** `new`; Focused challenge. The plan is narrow and reversible, but it changes release-critical lineage input and failure behavior.
- **Stage 1 mode:** One isolated, read-only internal reviewer selected by the owner: `gpt-5.6-sol`, reasoning `medium`.
- **Runtime record:** Selected and requested values were `gpt-5.6-sol`, reasoning `medium`; the harness accepted that configuration. Independent actual runtime identity was not exposed and remains unavailable.
- **Packet:** Schema-reported proposal, design, task ledger, `skip_specs` classification, accepted `release-readiness` specification, current release scripts and focused tests, active-roadmap relationship, owner-confirmed outcome, checkpoint identities, and applicable standards.
- **Admission:** OpenSpec 1.8.0 reports planning complete, strict validation passes, all planned paths are inside the change root, no active roadmap or improvement packet applies, and the worktree was clean at review entry.
- **Review baseline:** None; this is the first review of this plan.
- **Review-entry provenance:** `automatic`.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1 — canonical predecessor identity is not bound across the bundle boundary

- **Source / confidence:** Isolated Stage 1 at `f9888b3`; high confidence. Manifestation depends on local tag and object state.
- **Concern:** The plan passes a canonical remote tag name to bundle validation but lets local Git resolve that name. A missing or divergent local tag can therefore fail unexpectedly or select a noncanonical predecessor object, contradicting the plan's rejection of local-tag lineage.
- **Evidence:** `suggestReleaseTags` reads remote object IDs and tag names but returns only the selected tag. `validatePiReleaseBinding` passes the predecessor string directly to local `git diff`. The currently matching local and remote `v1.10.1` state does not establish future provenance.
- **Disposition:** Accepted as blocking current plan correctness; response class `plan correction`.
- **Correction:** Define the predecessor as the canonical remote tag plus its peeled immutable source commit, verify that exact commit is locally available and that the local tag resolves to it before diffing, and fail with a specific coded diagnostic when the identity is absent or inconsistent. Keep canonical discovery in `osgk-release`; the bundle boundary consumes the explicit identity and performs no remote query.
- **Affected surfaces:** `proposal.md`, `design.md`, and `tasks.md`; planned `scripts/release.mjs`, `scripts/osgk-release-bundle.mjs`, and focused release tests.

### Review Finding 2 — lower-level rejection evidence is incomplete

- **Source / confidence:** Isolated Stage 1 at `f9888b3`; high confidence.
- **Concern:** The design requires a coded failure for missing or invalid predecessor input, but no evidence label or focused task explicitly covers those cases or the identity mismatch from Review Finding 1.
- **Evidence:** Automated Evidence 1 covers propagation, while tasks 1.2 and 1.4 introduce rejection behavior without matching negative-test obligations.
- **Disposition:** Accepted as blocking truthful proof; response class `plan correction`.
- **Correction:** Add focused expected results for omitted, malformed, unresolved, and locally mismatched predecessor identity. Each case must return the intended coded diagnostic before bundle creation or publication.
- **Affected surfaces:** `proposal.md`, `design.md`, and `tasks.md`; planned focused release tests.

## Protected meaning and correction authority

The standalone outcome remains unchanged: preserve the finite historical compatibility allowlist solely for updater migration support, make that ownership explicit, use the actual canonical predecessor for Pi validation, preserve unchanged Pi pins and the changed-Pi guard, and create no release or publication effect. The corrections bind the already approved canonical predecessor to immutable evidence and complete its planned failure proof. They add no capability, compatibility promise, operator input, external effect, or separate outcome.

The owner's approval of the actual canonical predecessor through the existing remote stable-tag selection path covers this necessary provenance correction. Stage 2 authorizes one Change Update over `proposal.md`, `design.md`, `tasks.md`, and this review record, followed automatically by bounded Plan Review. Implementation remains unauthorized.

## Evidence and acceptance preview

The evidence method remains proportionate: focused deterministic checks plus one non-publishing real command observation. The correction adds negative boundary cases but no proof apparatus or broad journey. Human Acceptance remains pending after delivery review and cannot be inferred from plan stability.

## Current result

### Bounded Change Update return

- **Implemented findings:** Review Findings 1 and 2.
- **Changed plan surfaces:** `proposal.md`, `design.md`, and `tasks.md`, plus this review record.
- **Direct effects:** The plan now carries the canonical remote tag with its peeled immutable commit, verifies exact local resolution before diffing, and fails before bundle creation for omitted, malformed, unresolved, or mismatched predecessor identities.
- **Preserved meaning:** The finite compatibility allowlist and its upgrade behavior, unchanged Pi pins, changed-Pi identity enforcement, supported operator entry point, `skip_specs` classification, no-new-operator-input boundary, and all external-effect exclusions remain unchanged.
- **Invalidated proof:** The initial predecessor-propagation and negative-boundary evidence descriptions are superseded. No implementation evidence exists yet.
- **Limitations:** The corrected behavior remains planned rather than implemented; actual remote tag parsing and local object verification require delivery evidence.

The corrected plan returns automatically to bounded Plan Review. Implementation remains unauthorized until that review establishes stability and the owner separately invokes execution.

### Bounded Plan Review recheck

- **Entry / coverage / rigor:** Automatic Change Update return; `bounded`; Verification; context-integrated. The isolated Stage 1 reviewer was not redispatched.
- **Completeness:** OpenSpec 1.8.0 reports all required planning artifacts complete. Specifications remain correctly skipped because the correction changes no accepted requirement or scenario.
- **Review Finding 1:** Resolved. The design now makes the canonical predecessor a remote-derived tag and peeled commit pair, requires exact local tag and object verification before diffing, and prohibits independent remote discovery or an unverified local diff base in the bundle module.
- **Review Finding 2:** Resolved. Automated Evidence 6 and task 2.5 explicitly cover omitted, malformed, unresolved, and local/remote-mismatched predecessor identities, coded diagnostics, and absence of bundle or publication effects.
- **Outcome and architecture:** The corrected plan still uses the smallest existing release boundary. It adds no state store, second tag-discovery path, new operator input, compatibility expansion, Pi identity change, or external effect.
- **Documentation:** The Documentation Plan keeps the supported operator procedure unchanged and requires implementation-time inspection rather than an unnecessary documentation edit.
- **Evidence method:** Focused deterministic checks and one local non-publishing command remain the cheapest faithful proof. Existing broader platform, updater, and publication evidence remains reusable unless delivery changes one of those boundaries.
- **Checks:** Strict OpenSpec validation and `git diff --check` pass. The current focused release baseline passes 8/8 tests; planned regression cases remain pending implementation and are not represented as observed evidence.
- **Limitations:** No implementation, new regression result, candidate bundle, Human Acceptance, or publication evidence exists yet. Independent actual reviewer runtime identity was unavailable.

## Stable result

The corrected complete plan is coherent, Apply-ready, and stable after one authorized within-outcome correction batch. Change Execute requires a separate owner invocation. Release creation, publication, Human Acceptance, completion, push, and all roadmap effects remain unauthorized.
