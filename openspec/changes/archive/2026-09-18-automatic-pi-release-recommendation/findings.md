# Findings

Material input observed during Change Review, with disposition. This record
holds no plan change and grants no authority.

## Change Review Stage 1 source

- **Source:** Owner-supplied External Governed Work Packet, composed under
  Operations' external-advisory procedure.
- **Workflow:** Change Review Stage 1 for `automatic-pi-release-recommendation`.
- **Repository and checkpoint:** `Domestic0641/openspec-governance-kit` at
  `290020aae5ac3909aff84679f0ba852730146689`; base `55380a86…`.
- **Eligible work claimed:** read-only delivery assessment.
- **Local applicability check:** the repository, target, checkpoint, base, and
  two-commit delta resolve exactly. The packet claims no mutation and no
  authority. Local verification was repeated before disposition.
- **Source-preservation decision:** normal owning records are sufficient. This
  record and `evidence.md` preserve the packet's material findings, evidence,
  remedies, limitations, and routes; the complete packet is not retained
  separately because its material reasoning is captured and reconstructible
  from the cited repository state.

## Local verification (repeated at Stage 2)

- `openspec status --change automatic-pi-release-recommendation --json` →
  `isPlanningComplete: true`, `isComplete: true`.
- `openspec validate automatic-pi-release-recommendation --strict` → valid.
- `openspec show … --deltas-only` → one MODIFIED delta,
  `release-readiness`.
- `git diff --check` → clean.
- `node --test tests/osgk-release-bundle.test.mjs tests/pi-isolated-review.test.mjs`
  → 33 pass, 0 fail.
- `./osgk-test` → 19 pass, 0 fail (includes `documentation-target-review`).
- `./osgk-test --integration` → 102 pass, 0 fail.
- Trial success build from the reviewed checkpoint with predecessor `v1.12.0`
  and candidate `v1.13.0`: the bundle's protocol recommends
  `@v1.13.0` and its manifest entry hash equals the prepared protocol bytes.
- Repository and checkpoint identity, branch, cleanliness, and overlap
  confirmed; `change/enforce-paseo-governed-workspaces` shares no changed path.

## CR-S1-001: Human Acceptance 1 is lifecycle-circular as written

- **Source:** External Change Review Stage 1 at `290020aa…`; plan
  `proposal.md` Human Acceptance 1, `plan-review.md`, `evidence.md`.
- **Verified claim:** the acceptance asks the owner to prepare the next release
  from `main` after a Pi extension change. The delivered behavior exists only
  on the change branch before completion, and `v1.12.1` is already published,
  so no pre-completion release from `main` can exercise it.
- **Assessment:** plan defect. The protected acceptance wording cannot be
  performed before the gate it is a prerequisite for. A real candidate build
  from the delivered checkpoint also cannot exercise recommendation preparation
  because this delivery changes no Pi-owned surface relative to the published
  predecessor.
- **Disposition:** accept, blocking before acceptance. **Response class:** plan
  correction. **Route:** Change Update → Plan Review → Change Execute
  (verification only) → this Change Review. The corrected acceptance meaning
  requires owner confirmation before Change Update, because it changes
  protected plan meaning.
- **Proposed corrected meaning:** replace the impossible real-release
  observation with an explicit owner acceptance decision over the corrected
  bundle-level evidence, and record the real-release observation as deferred
  until a later release that changes the Pi extension.

## CR-S1-002: Automated Evidence 1 claims more than the delivered test observes

- **Source:** External Change Review Stage 1; `proposal.md` Automated Evidence 1,
  `tasks.md` task 2.1, `evidence.md`, `tests/osgk-release-bundle.test.mjs`.
- **Verified claim:** the delivered tests exercise the binding validation and
  the preparation helper separately against synthetic inputs, but no test
  performs a successful `buildReleaseBundle` and inspects the produced bundle
  and manifest.
- **Assessment:** evidence/implementation-completion gap, not a wiring defect.
  The approved task 2.1 and Automated Evidence 1 already promise bundle-level
  verification, so completing them is within the stable plan.
- **Feasibility evidence:** a trial success build from the reviewed checkpoint
  completed in about 1.3 seconds and produced a bundle whose protocol
  recommends the candidate with a matching manifest hash.
- **Disposition:** accept as a completion gap. **Response class:**
  implementation/evidence completion. **Route:** Change Execute under the
  approved plan. Add one bounded success-path test using the existing release
  apparatus; skip with an explicit environment reason when the host has no
  usable `tar`, because that prerequisite is undeclared and tracked by the
  active `make-windows-launcher-diagnostics-accurate` packet.

## CR-S1-003: Completed validation claims lack durable command/result evidence

- **Source:** External Change Review Stage 1; `tasks.md` tasks 4.1 and 4.2,
  `evidence.md`, `EXEC-CORRECTION-1`.
- **Verified claim:** the durable record omitted the exact commands and results
  for strict validation, `git diff --check`, documentation checks, and the Pi
  test family.
- **Assessment:** proof-record gap only; no conclusion that the checks were not
  run.
- **Disposition:** resolved locally in this review. Exact commands and results
  are recorded in the Change Review section of `evidence.md`; no plan or
  execution expansion is indicated.

## CR-S1-004: plan-review.md names the superseded provisional plan checkpoint

- **Source:** Local applicability check; `plan-review.md` names working plan
  checkpoint `17686b50…`, while the final amended plan checkpoint is
  `e5473e1e…`.
- **Assessment:** record inaccuracy, not a plan-meaning defect. Operations
  permits provisional working hashes to change through safe same-run amendment.
- **Disposition:** accept as a record correction. Apply the corrected final
  checkpoint reference in the same consolidated successor as CR-S1-001's plan
  wording; no meaning change.

## Evidence-label assessment (after local verification)

- **Automated Evidence 1:** inconclusive until CR-S1-002 is completed and then
  re-assessed; the trial build supports the claim but is not yet a retained test.
- **Automated Evidence 2:** supported; generation disagreement still fails.
- **Automated Evidence 3:** supported; the no-change path performs no
  preparation.
- **Human Acceptance 1:** pending and blocked by CR-S1-001.

## Correction return and re-assessment

- **Correction run:** successor `74a8e6bf…` (parent `290020aa…`, preserved
  because it is published and was externally reviewed) carries the
  owner-confirmed acceptance wording, the `plan-review.md` checkpoint
  correction, these review records, and the bounded success-path test.
- **CR-S1-001:** resolved. The corrected Human Acceptance 1 is performable
  before completion and no longer depends on the integrated change; the owner
  confirmed the corrected meaning ("Approve").
- **CR-S1-002:** resolved. `tests/osgk-release-bundle.test.mjs` now builds a
  complete candidate with a changed Pi surface and a stale source
  recommendation, then asserts the bundled protocol recommends the candidate
  and the written `release-manifest.json` hash matches the prepared protocol
  bytes. It skips only when the host has no usable `tar`.
- **CR-S1-003:** resolved by the recorded Change Review verification commands
  and results.
- **CR-S1-004:** corrected; `plan-review.md` now names the final plan
  checkpoint `e5473e1e…`.
- **Repeated verification at the successor:** focused 34/34, fast tier 19/19,
  integration tier 103/103; strict validation valid; `git diff --check` clean.
- **Evidence labels re-assessed:** Automated Evidence 1 is now supported by a
  retained bundle-level test; Automated Evidence 2 and 3 remain supported;
  Human Acceptance 1 is presented for the owner decision.
- **Stage 2 disposition:** no further correction. Delivery is acceptance-ready
  subject only to the owner's Human Acceptance 1 decision.

## Next steps

1. Owner confirms the corrected Human Acceptance 1 meaning (CR-S1-001).
2. Change Update carries the acceptance wording and the CR-S1-004 record
   correction; Plan Review re-enters.
3. Change Execute completes task 2.1 with the bounded success-path test and
   updates the evidence record; this Change Review re-enters for Stage 2.
