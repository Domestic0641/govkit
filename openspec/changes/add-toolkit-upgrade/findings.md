# Change Review findings

## Review context

- **Entry:** Automatic handoff from completed Change Execute.
- **Coverage:** Effectively new, whole-delivery review from stable-plan
  checkpoint `cd3388f0481f0116fd908a450f2ff8e966c41698` through delivery
  checkpoint `a7acbc610ef57385eb6e3adad798e1337c38242f`.
- **Stage 1:** One isolated read-only `stage-1-reviewer`, selected from current
  Codex Producer `gpt-5.6-sol` low to requested `gpt-5.6-sol` medium. The
  reviewer reported three material findings.

## Review Finding 1: Reconcile the v2 installed-state contract

- **Source/checkpoint:** Isolated Stage 1 at `a7acbc6`.
- **Concern:** The modified installation requirement says installed state
  contains only its enumerated fields and prohibits a per-file ownership
  inventory, while the upgrade requirement and implementation require v2
  `appliedFrom`, predecessor identity, source/target trees, operation paths,
  and managed-surface identities.
- **Evidence:** `specs/toolkit-installation/spec.md` under “Successful installed
  state is public, minimal, and written last”; `specs/toolkit-upgrade/spec.md`
  under “Upgrade accepts only a valid recognized current installation”; and
  `makeState` in `.openspec-kit/bin/toolkit-sync.mjs`.
- **Assessment:** Confirmed high-confidence normative contradiction. Strict
  validation is syntactic and does not resolve it. The v2 predecessor graph is
  settled protected meaning, but its privacy-safe installed representation
  must be made internally coherent.
- **Disposition:** `accept`; `plan correction`; no roadmap change. Change
  Update must reconcile the delta, design, tasks, and evidence without
  weakening privacy or predecessor proof, then return through Plan Review and
  Change Execute.
- **Resolution evidence:** The installation delta and design now expressly
  allow only the v2 graph's portable kit-operation identities while preserving
  product/private-data prohibitions. Plan Review repeated direct archive
  applicability and strict validation successfully.
- **Status:** Resolved at corrected delivery checkpoint `94dcc8f`.

## Review Finding 2: Preserve the failure ledger through the public CLI

- **Source/checkpoint:** Isolated Stage 1 at `a7acbc6`.
- **Concern:** Toolkit Sync attaches completed operations, changed paths,
  missing-successful-checkpoint status, and recovery choices to apply errors,
  but the `osgk` top-level catch emits only the error code and optional retained
  path.
- **Evidence:** `applyPlan` in `.openspec-kit/bin/toolkit-sync.mjs`; the final
  catch in `.openspec-kit/bin/osgk.mjs`; and the installation delta’s
  after-write failure/recovery requirements.
- **Assessment:** Confirmed implementation/proof gap. The primary interface can
  discard exactly the recovery information promised after a failed approved
  mutation. Existing packed-CLI tests do not exercise a controlled after-write
  failure.
- **Disposition:** `accept`; implementation-only correction within the approved
  plan; no roadmap change. The combined plan correction must add an exact
  allowlisted diagnostic contract and packed-CLI regression evidence before
  Change Execute implements it.
- **Resolution evidence:** `publicFailureDiagnostic` validates and projects
  only the named ledger fields. A packed executable under a real PTY reported
  the complete ledger after a controlled post-write failure and retained dirty
  target state for recovery; malformed-ledger and arbitrary-property checks
  pass.
- **Status:** Resolved at corrected delivery checkpoint `94dcc8f`.

## Review Finding 3: Reject submodules at the package trust boundary

- **Source/checkpoint:** Isolated Stage 1 at `a7acbc6`.
- **Concern:** The package contract requires submodule rejection, but neither
  packing nor acquired-source verification rejects `.gitmodules` or Git tree
  entries with mode `160000`.
- **Evidence:** Package/acquisition requirement in
  `specs/toolkit-installation/spec.md`; `packOsgk` in
  `.openspec-kit/bin/pack-osgk.mjs`; and `acquireSource` in
  `.openspec-kit/bin/osgk.mjs`.
- **Assessment:** Confirmed implementation/proof gap. The immutable acceptance
  artifact contains no observed submodule, so its recorded digest is not
  falsified, but future source packaging does not enforce the promised guard.
- **Disposition:** `accept`; implementation-only correction within the approved
  plan; no roadmap change. The combined plan correction must require pack-time
  and acquisition-time rejection across the release source and supported
  predecessor tips, with hostile-source regression tests.
- **Resolution evidence:** Packer and acquired-source validation reject
  `.gitmodules` and mode-`160000` entries across source and predecessor tips.
  Pack-time `.gitmodules`/gitlink fixtures and a hostile otherwise-valid bundle
  all fail closed before helper execution.
- **Status:** Resolved at corrected delivery checkpoint `94dcc8f`.

## Governing response

The three accepted findings form one correction batch. Finding 1 requires plan
correction; Findings 2 and 3 are exact within-plan implementation corrections
whose tasks and proof must be reconciled in the same plan update. No finding
changes roadmap item 10, adds messy migration, authorizes publication, or
invalidates the completed owner observations for unaffected terminal outcomes.
Route: Change Update → Plan Review → Change Execute → originating Change
Review. Human Acceptance remains pending and is not presented until the
corrected delivery returns stable.

## Bounded correction recheck

- **Entry/checkpoint:** Automatic return from Change Execute evidence
  checkpoint `94dcc8ff576a2cf07c672473bc52a29bf955d3c9`.
- **Coverage:** Bounded to Findings 1–3 and their dependent package/proof
  surfaces. Prior unaffected implementation and owner observations were not
  repeated.
- **Verification:** Exact OpenSpec 1.8.0 preflight is healthy; Status and
  Instructions report 61/61 tasks; all three focused correction tests pass;
  the complete recorded suite is 72/72; strict validation, package
  verification, archive applicability, and whitespace checks pass.
- **Stage 2 result:** All three accepted findings are resolved with no new
  material finding, roadmap effect, privacy expansion, messy-migration scope,
  or publication effect. Delivery is stable and acceptance-ready.
