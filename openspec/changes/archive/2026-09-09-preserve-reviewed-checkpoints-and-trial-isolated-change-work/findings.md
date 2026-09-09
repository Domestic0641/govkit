# Change Review Findings

## CR7-01: Lifecycle consumers omit required lineage invocation timing

- **Source:** External owner-operated Change Review Stage 1 at published
  checkpoint `3a21423039907a3d057d2b1d018a7eff070e3543`.
- **Assessment:** Confirmed blocking implementation underdelivery. Initiate,
  Plan Review, Update, Change Review, and Completion link Operations but do not
  consistently state when their lifecycle invokes it. Completion also lacks an
  ordered **A** -> **C** -> **M** integration and cleanup path.
- **Disposition:** Accepted. Add only lifecycle timing, inputs, consequences,
  authority, and stops; keep all common Git commands and predicates in
  Operations.
- **Resolution:** Corrected delivery `80b572f` adds the required lifecycle-local
  invocation to all five affected consumers and an ordered Completion path from
  **A** through **C**, **M**, integration verification, and cleanup. Focused
  checks prove invocation timing and absence of copied shared mechanics.
- **Route/status:** Resolved by bounded Change Review.

## CR7-02: Managed kernel weakened latest-frame selection

- **Source:** Same external Stage 1 packet.
- **Assessment:** Confirmed blocking regression. Removing `latest` from the
  managed kernel weakens Governance's current-frame selector and was not needed
  for Item 7.
- **Disposition:** Accepted. Restore `latest visible governed frame` in both
  synchronized copies without broader rewriting.
- **Resolution:** Corrected delivery `80b572f` restores `latest visible governed
  frame` in both byte-identical 450-word managed copies.
- **Route/status:** Resolved by bounded Change Review.

## CR7-03: Plan Review delta carries contradictory first-plan scenarios

- **Source:** Same external Stage 1 packet; confirmed against the accepted and
  delta Plan Review specifications.
- **Assessment:** Confirmed protected-plan/specification defect. The stale
  generic scenario conflicts with the specific Verification-tier rule.
- **Disposition:** Accepted. Preserve the required scenario name but narrow its
  condition to higher-rigor first plans, eliminating the conflict while
  preserving the reviewed specific behavior and archive applicability.
- **Authority:** Owner approved the exact correction and Change Update -> Plan
  Review -> Change Execute -> Change Review sequence.
- **Route/status:** Change Update applied the plan correction; bounded Plan
  Review confirmed the corrected scenario is coherent and archive-applicable.
  Resolved in the plan; delivery remediation remains open under `CR7-01`,
  `CR7-02`, and `CR7-04`.

## CR7-04: Thin-consumer and exact-checkpoint evidence is incomplete

- **Source:** Same external Stage 1 packet.
- **Assessment:** Confirmed blocking proof defect. The focused test proves link
  presence but not lifecycle invocation, and the evidence record elevates that
  result while leaving final checks prospective.
- **Disposition:** Accepted. Strengthen the affected focused assertions, correct
  the claim, and record final results against the successor delivery checkpoint.
- **Resolution:** Corrected delivery `80b572f` strengthens the focused assertion,
  corrects the original evidence classification, and supplies terminal checks
  bound to the exact clean checkpoint.
- **Route/status:** Resolved by bounded Change Review.

## Combined impact

The accepted correction preserves the shared Operations architecture and adds
no registry, helper, controller, framework, permission, external effect, or
roadmap change. Existing Git fixture results remain reusable because their code
basis and assumptions do not change. Acceptance is blocked until all four
findings resolve and the two planned Human Acceptance observations are
presented after technical stability.

## Bounded Plan Review return

- **Baseline:** `b36580407e8a2015fec3563a1c2aae91aa273909`, the linked
  plan-correction successor to published delivery `3a21423`.
- **Coverage/rigor:** `bounded`; Focused; context-integrated Stage 1. Only the
  corrected Plan Review scenario, four remediation tasks, and their direct
  evidence consequences changed.
- **Archive applicability:** Passed. The `MODIFIED` requirement retains all
  nine accepted scenario names; `First complete plan arrives` now has a
  higher-rigor condition consistent with the existing simple and higher-rigor
  scenarios. Strict OpenSpec validation passes.
- **Minimum sufficiency:** The plan retains common Git mechanics in Operations
  and adds only lifecycle-local timing plus focused proof. No registry, helper,
  framework, new permission, external effect, or roadmap change is introduced.
- **Result:** Stable corrected plan. The owner-approved sequence supplies
  authority to continue to Change Execute remediation and then return here.

## Bounded delivery review return

- **Baseline:** Corrected delivery
  `80b572fcec6d48c8028a1af13cdd009f0382f880`; clean bound branch.
- **Coverage/rigor:** `bounded`; Focused; context-integrated Stage 1. The review
  repeated lifecycle invocation, managed-kernel fidelity, Plan Review scenario
  coherence, task state, and terminal validation. Unaffected Git-mechanics
  evidence was reused under its recorded conditions.
- **Upstream Verify result:** Completeness passes at 36/36 CLI-tracked tasks.
  The changed requirements and scenarios map to Operations, the lifecycle
  invocations, Governance, the owner guide, and focused fixtures. Delivery now
  follows the reviewed shared-owner design without added infrastructure.
- **Validation:** All 229 repository tests pass. Strict OpenSpec validation,
  generated governance-qualification projection check, documentation links,
  exact changed-path inspection, clean status, and `git diff --check` pass at
  the exact delivery checkpoint.
- **Stage 2 result:** `CR7-01` through `CR7-04` are resolved. No new finding,
  roadmap effect, or remaining technical correction exists. The confirmed
  outcome is demonstrated within the recorded Git and harness limitations.
- **Acceptance status:** Technical review is stable. Human Acceptance 1 and 2
  remain pending and must be decided explicitly by the owner.

## Owner walkthrough findings CR7-05 through CR7-10

- **CR7-05 — State-model defect:** Accepted. Remove the flat branch
  disposition enumeration. Git and OpenSpec remain live truth; persist only the
  initial binding, relied-upon checkpoints, consequential results, and exact
  recovery exceptions.
- **CR7-06 — Harness composition defect:** Accepted. Keep universal Git rules
  in Operations and isolated-review semantics with their current owners; add a
  narrow workspace/session adapter owner that explains nested and concurrent
  Codex, Pi, and Paseo use.
- **CR7-07 — Composition clarity defect:** Accepted. Replace overly abstract
  prose with simple general language while retaining pinned inputs, unchanged
  canonical refs, evidence-only meaning, and safe cleanup/retention.
- **CR7-08 — Completion reference defect:** Accepted. Split the broad
  publication/closure section into precise anchors and link Change Complete
  directly to integration, cleanup, and recovery mechanics.
- **CR7-09 — Publication-policy defect:** Accepted. Define repository-level
  ownership, distinguish recommendation from a default, and require a bounded
  decision when no policy exists without treating policy as credentials or
  authority.
- **CR7-10 — Owner-journey defect:** Accepted. Document what happens after
  Change Initiate, when the current session may continue, when a fresh session
  is required, what configuration can improve the transfer, and how Paseo may
  host Codex or Pi.
- **Authority and route:** The owner approved this complete correction batch
  and the existing Change Update -> Plan Review -> Change Execute -> originating
  Change Review route. No roadmap change, registry, database, controller, or
  automatic external effect is authorized.

## Owner-walkthrough bounded delivery review

- **Baseline:** `e7cd727`, the exact clean delivery successor to stable
  corrected plan `4fc085f`.
- **Coverage/rigor:** `bounded`; Focused; context-integrated Stage 1. Review
  covered every path changed by tasks 8.1 through 8.7 and their direct links,
  specifications, tests, and evidence.
- **Upstream Verify:** CLI Status reports 43/43 tasks complete. Requirements and
  scenarios map to Operations, the harness-workspace standard, the owner guide,
  thin Execute/Complete links, and focused structural and Git fixtures.
- **Validation:** Strict OpenSpec validation, focused 11/11 tests, complete
  231/231 tests, live documentation links, distribution coverage, exact-scope
  inspection, clean status, and `git diff --check` pass.
- **Stage 2 result:** `CR7-05` through `CR7-10` are resolved. The correction
  removes unnecessary state tracking, preserves isolated-review ownership,
  describes nested/concurrent harness use and the actual owner journey,
  simplifies composition, qualifies repository publication policy, and gives
  Completion exact mechanics links. No new technical finding or roadmap effect
  remains.
- **Acceptance status:** Technical review is stable. Human Acceptance 1 and 2
  remain pending; neither is inferred from automated proof.

## Publication-policy discovery finding

- **CR7-11 — Undefined policy-location defect:** Accepted. The phrase
  "existing project-owned policy or configuration surface" names no
  deterministic discovery or storage location and incorrectly assumes an
  installed project already has one. Use a `Repository publication policy`
  declaration in the project-owned portion of root `AGENTS.md`. When it is
  absent at Change Initiate—including for the first governed change after
  installation—ask for the owner's policy preference for the current change
  and separately whether to persist it there. A declined write leaves the
  choice change-scoped, so a later Change Initiate asks again while no
  declaration exists. This requires no installation flag or hidden state.
  Neither selection nor persistence supplies credentials or unlisted
  external-effect authority.
- **Authority and route:** The owner directed this addition during originating
  Change Review. Apply it through Change Update -> Plan Review -> Change
  Execute -> originating Change Review. Human Acceptance, publication,
  completion, integration, cleanup, archive, and roadmap effects remain
  unauthorized.

## Publication-policy discovery Plan Review

- **Baseline:** `1f0341b`, the consolidated absence-driven plan successor to
  reviewed delivery `d976645` and the initial correction checkpoint `1de63a1`.
- **Coverage/rigor:** `bounded`; Focused; context-integrated Stage 1. Review
  covered the declaration location, Change Initiate timing, persistence choice,
  repeated prompting after declined persistence, and authority boundaries.
- **Minimum sufficiency:** Absence of the named declaration is the only trigger.
  It naturally covers the first governed change after installation and avoids
  an installation flag, registry, or hidden record. A declined write requires
  a later Change Initiate to ask again because no standing preference exists.
- **Archive applicability:** Passed. The modified publication requirement
  retains its accepted scenarios and adds two complete scenarios for absent
  declaration and declined persistence. OpenSpec 1.8.0 strict validation and
  `git diff --check` pass.
- **Result:** Stable corrected plan. Continue through the owner-directed
  Change Execute remediation and return to the originating Change Review.

## Publication-policy discovery delivery review

- **Baseline:** Exact clean delivery checkpoint `c440342`.
- **Coverage/rigor:** `bounded`; Focused; context-integrated Stage 1. Review
  repeated only policy-location, Change Initiate prompt timing, persistence and
  non-persistence behavior, guide clarity, and focused structural proof.
- **Stage 2 result:** `CR7-11` is resolved. Operations names the exact durable
  declaration and syntax; Change Initiate asks both questions whenever it is
  absent; the guide explains the first-change experience and later repeat; no
  installer flag, hidden state, credentials, publication, or broadened
  authority was introduced.
- **Validation:** All 47 tasks are complete. Focused tests pass 12/12, the
  complete suite passes 232/232, generated qualification projections and
  strict OpenSpec validation pass, and `git diff --check` is clean.
- **Acceptance status:** Technical review is stable. Human Acceptance 1 and 2
  remain pending and are not inferred from this correction.

## External re-review finding CR7-12

- **CR7-12 — Permissive Change Initiate timing assertion:** Accepted. The
  implementation and specification correctly require lineage binding before
  the first protected plan write, but the focused assertion also accepted the
  incorrect word `after`. Narrow the assertion to the required `before`
  wording; no implementation, specification, architecture, or roadmap change
  is needed.
- **Authority and route:** The owner approved the exact proof correction and
  bounded Change Execute -> originating Change Review route. Human Acceptance,
  completion, integration, cleanup, archive, and roadmap effects remain
  unauthorized.

## CR7-12 bounded delivery review

- **Baseline:** Exact clean delivery successor `bd8d811` to published review
  checkpoint `fb4ba47`.
- **Coverage/rigor:** `bounded`; Focused; context-integrated Stage 1. Only the
  corrected assertion and its evidence claims were rechecked.
- **Stage 2 result:** `CR7-12` is resolved. The test now accepts only `before
  the first protected plan write`, matching both Change Initiate and its
  changed specification.
- **Validation:** Focused tests pass 12/12, the complete suite passes 232/232,
  generated qualification projection checks and strict OpenSpec validation
  pass, and `git diff --check` is clean.
- **Acceptance status:** Technical review is stable. Human Acceptance 2 passed
  after the guide walkthrough by explicit owner response `accept HA2`. Human
  Acceptance 1 was explicitly waived because ordinary post-integration
  behavior cannot be observed while the change remains unintegrated. The
  waiver is not a pass and does not infer completion.

## CR7-13: Item 5C accepted Plan Review scenarios would be lost at archive

- **Source:** Item 7 completion guard after local completion of roadmap Item
  5C, comparing Item 7's `MODIFIED` Plan Review delta with accepted checkpoint
  `e6ba60d`.
- **Assessment:** Confirmed blocking archive-applicability defect. Item 7's
  reviewed delta predates Item 5C and omitted Item 5C's producer-boundary
  reconciliation paragraphs and four scenarios. Archiving it unchanged would
  silently remove accepted behavior.
- **Disposition:** Correct within the existing Item 7 plan. Preserve every
  currently accepted Item 5C paragraph and scenario while retaining Item 7's
  reviewed checkpoint-lineage wording. This changes no delivered runtime or
  owner-visible outcome; it restores the intended cumulative accepted-spec
  effect.
- **Result:** Resolved through Change Update. Direct scenario inventory now
  matches all 11 accepted scenario names, Item 7's lineage wording remains,
  and strict selected-change validation passes. The bounded Plan Review return
  records final stability separately.
