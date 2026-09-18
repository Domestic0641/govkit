# Plan Review

## Plan Review Preflight

- **Entry provenance:** Human. The owner reported "review passed" and directed
  execution.
- **Target:** Complete spec-driven plan for `automatic-pi-release-recommendation`.
- **Roadmap relationship:** Standalone, change-driven. No active roadmap owns Pi
  packaging or release versioning; the owner declined the
  `make-release-preparation-self-contained` packet, which stays active.
- **Immutable run base:** `55380a863b84deaf49575ead698fb85b9ace8a4c`.
- **Working plan checkpoint:** `17686b50187177ad15a4091956bde99d613afdbd`
  (parent `55380a86…`), clean.
- **Bound branch and workspace:** `change/automatic-pi-release-recommendation`
  in `/home/ubuntu/Dev/openspec-governance-kit`.
- **Prior plan-review baseline:** None.
- **Changed paths:** `.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`,
  and the full-path `release-readiness` delta.
- **Direct effects:** Candidate construction keeps the compatibility-generation
  agreement check but no longer requires the source recommendation to name the
  candidate; when Pi-owned surfaces changed, the release builder stamps the
  candidate into the bundled protocol and updates that file's manifest hash;
  releases without a Pi change preserve the recommendation.
- **Preserved claims:** The runtime compatibility guard, protocol schema,
  compatibility-generation semantics, compatibility preflight, installer,
  distribution boundary, and publication authority are unchanged.
- **Invalidated claims:** The requirement that a stale source recommendation
  must fail candidate construction is replaced.
- **Evidence dependencies:** The accepted `release-readiness` requirement and
  scenarios; `scripts/osgk-release-bundle.mjs`; `tests/osgk-release-bundle.test.mjs`;
  `docs/release-readiness.md`; OpenSpec 1.8.0 status, show, and strict
  validation.
- **Overlap:** No active change modifies the release builder. The declined
  packet remains unchanged and out of scope.
- **Limitations and uncertainty:** The bundle/manifest hash consistency after
  stamping is proved by focused tests; the real-use acceptance depends on the
  next release that includes a Pi extension change.

## Complete-plan Readiness Result

**Result: ready.** OpenSpec 1.8.0 reports all four schema-required artifacts
complete with `isPlanningComplete: true`. The Documentation Plan appears once in
`design.md`; the Evidence and Acceptance Plan appears once in `proposal.md` with
sequential labels `Automated Evidence 1`–`3` and `Human Acceptance 1`. All
CLI-tracked checkboxes are delivery-only.

The single delta reconciles against one accepted requirement owner:
`release-readiness` / `changed Pi surfaces bind compatibility and recommended
release consistently` (MODIFIED) retains all six accepted scenario names, with
reworked outcome text where the automatic recommendation changes the result;
the compatibility-generation disagreement scenario is unchanged. Strict
validation passes and `git diff --check` passes.

## Coverage and Rigor

- **Coverage: New.** No prior independently reviewed plan checkpoint exists.
- **Scope:** One release-builder behavior plus its spec, tests, and guidance.
- **Risk:** Release tooling is safety-critical. The compatibility-generation
  gate stays, and the bundle/manifest consistency is explicitly tested.
- **Complexity:** One binding check change and one staged-file preparation step.
- **Uncertainty:** Low; the prepared file's hash relationship is directly
  testable.
- **Reversibility:** Fully reversible source change.
- **Invalidated claims:** The stale-recommendation stop is replaced; every other
  release-readiness behavior is preserved.
- **Credible alternatives:** Keep the manual source binding (current pain),
  remove the binding check entirely (loses the generation gate), or prepare the
  binding in an isolated release commit (declined packet).
- **Direct provability:** The existing focused release family builds bundles
  from a temporary repository, so the new behavior is directly provable.
- **Rigor: Focused challenge.**
- **Stage 1 mode:** Context-integrated. Entry is human and the owner supplied
  the review result; no isolated reviewer was dispatched.

## Stage 2 Assessment

- **Owner review input:** The owner reported the review passed. Recorded as
  owner review input; it creates no additional scope.
- **Assessment:** No blocking finding and no correction. The plan is coherent,
  proportionate, and exact; protected plan meaning is unchanged from the
  confirmed Option 1 outcome.
- **Minimum-sufficiency reconciliation:** The baseline (keep the generation
  agreement, prepare the recommendation in the bundle) is the smallest complete
  result. Removing the check entirely would ship potentially incompatible
  Kit/extension pairs; the isolated-release-commit approach was declined.
- **Route:** No Change Update required.

## Evidence and Acceptance Preview

- **Automated Evidence 1:** Pending execution — stale source recommendation plus
  a Pi surface change builds, and the bundle recommends the candidate with a
  matching manifest hash.
- **Automated Evidence 2:** Pending execution — generation disagreement still
  fails with `pi-release-binding-mismatch`.
- **Automated Evidence 3:** Pending execution — a release without a Pi change
  preserves the recommendation.
- **Human Acceptance 1:** Pending — the next release with a Pi extension change
  needs no manual binding edit; if no such release occurs, the limitation is
  recorded.

## Stability Decision

**Stable.** The plan is complete, Apply-ready, coherent, and proportionate; the
delta is exact and strict validation passes. Owner review is recorded, and the
owner's instruction to execute supplies the Change Execute authority.

## Limitations

- The source checkout's recommendation remains the last released value by
  design; the bundle carries the candidate.
- Publication authority is unchanged and separate.
- Repository publication policy is `balanced`; this stage performed no remote
  action.
