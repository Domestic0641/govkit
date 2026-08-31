# Plan Review

## Preflight

- **Entry provenance:** Automatic handoff from Change Initiate
- **Immutable base:** `0ad26a8f2a57b8b2fbea48792dc8d968ec353bf3`
- **Working plan checkpoint:** `010fca0159bb0561a4be4185da7218f481535315`
- **Target:** Standalone change
  `support-windows-openspec-preflight-command-resolution`
- **Coverage:** `new`; no prior independent plan-review baseline exists
- **Rigor:** Focused challenge because the change is narrow and reversible but
  Windows command quoting, executable identity, and evidence proportionality
  contain bounded security and compatibility risks
- **Stage 1 mode:** Isolated, read-only
- **Reviewer selection source:** Owner Direction, 2026-08-31
- **Selected and requested runtime:** `gpt-5.6-sol`, reasoning `medium`
- **Actual runtime:** Unavailable; the harness exposed no independent runtime
  identity
- **OpenSpec admission:** 1.8.0 existing-change preflight passed; Status
  reported every schema artifact complete and strict validation passed
- **Changed paths:** Complete plan under
  `openspec/changes/support-windows-openspec-preflight-command-resolution/`
  and intact adoption of the source improvement packet under
  `improvements/archive/2026-08-31-support-windows-openspec-preflight-command-resolution/`
- **Review baseline:** Accepted
  `openspec/specs/openspec-runtime-integration/spec.md` plus the immutable base
- **Limitations:** No Windows command was executed during Stage 1. One managed
  OpenSpec 1.8.0 environment cannot establish universal Windows, Node.js, or
  package-manager compatibility.

## Stage 1 Findings and Stage 2 Assessment

### Review Finding 1: Windows invocation contract and proof are unresolved

- **Stage 1 outcome:** High-severity finding. The plan leaves the central
  security-sensitive `.cmd` invocation choice to Apply while claiming literal
  metacharacter transfer that synthetic platform selection cannot prove.
- **Primary evidence:** `design.md` command-script decision, tasks 1.3 and 2.2,
  Automated Evidence 2, current preflight source, and Node.js child-process
  documentation. Node.js documents that `.cmd` requires a shell or direct
  `cmd.exe` invocation and that `spawn`/`execFile` argument arrays with
  `shell: true` are not escaped and can permit injection.
- **Affected surfaces:** Modified requirement, design, tasks, focused proof,
  and final Windows observation.
- **Stage 2 assessment:** Accepted as blocking. Apply may not select this
  consequential trust boundary or rely on a synthetic test for a real
  `cmd.exe` parsing claim.
- **Minimum correction proposed:** Specify direct `ComSpec`/`cmd.exe`
  invocation for supported `.cmd` launchers, disable autorun and delayed
  expansion, quote the resolved launcher path, and fail closed on unsupported
  command-script paths or dynamic argument tokens instead of implementing a
  general shell-escaping framework. Replace the literal-metacharacter claim
  with one tiny Windows round-trip of the exact supported token/path contract
  in the already required final laptop session, immediately followed by the
  ordinary preflight run.
- **Consequence:** Protected plan correction requires owner confirmation, then
  Change Update and bounded Plan Review return.
- **Limitation:** Review establishes the decision/proof gap, not that safe
  Windows invocation is impossible.

### Review Finding 2: New package-identity invariant exceeds the objective

- **Stage 1 outcome:** High-severity finding. The delta changes accepted
  executable identity to executable and package identity throughout, but the
  current package lookup walks upward from the launcher and a standard npm
  `.cmd` launcher need not reside inside the package tree.
- **Affected surfaces:** Proposal, modified requirement, design, source,
  focused tests, and evidence claims.
- **Stage 2 assessment:** Accepted as blocking and unnecessary scope. Defining
  an authoritative launcher-to-package derivation would broaden the portability
  fix and conflict with the rejection of npm-layout guessing.
- **Minimum correction proposed:** Retain the accepted before/after executable
  identity invariant and existing best-effort package reporting; remove the new
  package-identity-throughout promise.
- **Consequence:** The plan becomes smaller and the ordinary npm launcher can
  satisfy its stated contract.
- **Limitation:** An unusual installation layout may allow package discovery,
  but cannot support the general normative claim.

### Review Finding 3: Live diagnostics and durable sanitization are conflated

- **Stage 1 outcome:** Medium-severity finding. The accepted requirement keeps
  canonical executable-path diagnostics while the design also calls the live
  command identity sanitized.
- **Affected surfaces:** Modified requirement, diagnostic design, task 1.4,
  Automated Evidence 2, and Human Acceptance 1.
- **Stage 2 assessment:** Accepted as blocking ambiguity because either
  interpretation can violate an accepted runtime diagnostic or repository
  privacy boundary.
- **Minimum correction proposed:** Live structured diagnostics retain all
  accepted known executable-path facts. Durable repository evidence retains
  only sanitized basename/type, contract stage, status/error code, and result
  class.
- **Consequence:** Runtime troubleshooting stays actionable without preserving
  private work-laptop paths.

## Independent Checks

### Simpler complete alternative

The accepted correction is the credible simpler complete alternative: change
only native Windows path/suffix resolution, one restricted direct `cmd.exe`
adapter, optional process-output normalization, the existing focused test
module, one VPS smoke, and two consecutive observations in the already
required final laptop session. No general adapter framework, package-layout
derivation, proof venue, validator, scorer, experiment, environment matrix, or
broad-suite repetition is warranted.

### Archive applicability

Passed at OpenSpec 1.8.0. Show reported one complete `MODIFIED` requirement.
Every accepted scenario remains present; five Windows-specific scenarios are
added. No accepted scenario is omitted or implicitly replaced.

### Evidence proportionality

The portfolio is proportional except for the synthetic literal-metacharacter
claim. The proposed correction removes that overclaim and uses one tiny real
round-trip in the existing laptop session. Every remaining check protects a
named resolution, invocation, failure, isolation, accepted-contract, payload,
or real-use risk. No additional venue or apparatus is justified.

### Owner readability

The artifacts clearly explain the blocker, scope boundary, non-goals,
authority, laptop obligation, evidence limits, and sequence. The findings are
substantive design gaps, not style defects.

## Current Result

The owner approved the complete Stage 2 correction on 2026-08-31. Change Update
applied Review Findings 1–3 to the proposal, modified requirement, design, and
tasks without changing the standalone outcome, roadmap relationship, or
external-machine authority. The correction returns automatically to bounded
Plan Review; this record does not declare the corrected plan stable or
authorize execution.

## Bounded Review Return

- **Entry provenance:** Automatic return from the owner-approved Change Update
- **Prior checkpoint:** `fea51c9d87797232b6e54bddf20786dda63a79fc`
- **Corrected checkpoint:** `0f884c27311f711a829df58741fd6a5c8c9c9e21`
  before this record-only amendment
- **Coverage:** `bounded`; only the proposal, modified requirement, design,
  tasks, and this review record changed under the exact confirmed correction
- **Stage 1 mode:** Context-integrated bounded recheck; no second isolated
  reviewer was dispatched
- **OpenSpec admission:** Exact-version existing-change preflight passed,
  Status reported every artifact complete, and strict validation passed
- **Archive applicability:** Passed. OpenSpec Show reported the same one
  complete `MODIFIED` requirement, every accepted scenario remains present,
  and the added scenarios express only the corrected Windows behavior and
  diagnostic/evidence boundary.

### Review Finding 1 resolution

Resolved. The requirement, design, and tasks now specify direct
`ComSpec`/`cmd.exe` invocation with `/d /s /v:off /c`, cmd's outer-quote form,
a closed fixed-flag set, dynamic identifiers matching
`^[a-z][a-z0-9-]*$`, and fail-closed rejection of unsupported paths or tokens.
The prior synthetic literal-metacharacter claim is removed. A tiny disposable
round-trip of the exact supported contract now precedes the ordinary preflight
in the same already required final laptop session.

### Review Finding 2 resolution

Resolved. The corrected plan retains the accepted before/after executable
identity invariant and existing best-effort package reporting. It no longer
requires a new launcher-to-package derivation or package-identity invariant.

### Review Finding 3 resolution

Resolved. Live structured diagnostics retain every accepted known path fact.
Durable repository evidence retains only sanitized basename/type, contract
stage, status or error code, and result class.

### Evidence and acceptance preview

- **Automated Evidence 1:** Applicable and proportionate for deterministic
  Windows suffix and explicit-path behavior.
- **Automated Evidence 2:** Applicable and proportionate for the closed
  serialization/rejection boundary and failure normalization.
- **Automated Evidence 3:** Applicable and proportionate for existing admission
  contracts and one real non-Windows path.
- **Automated Evidence 4:** Applicable and proportionate for strict structure,
  archive applicability, diff integrity, and only affected payload or
  documentation checks.
- **Human Acceptance 1:** Applicable after delivery and independent Change
  Review. One authorized laptop session supplies the smallest faithful argument
  boundary and ordinary-use observations without persistent apparatus.
- **Human Acceptance 2:** Applicable after independent Change Review. It asks
  the owner to assess actual evidence proportionality rather than infer it from
  planned test count.

No planned evidence is treated as observed or accepted. Laptop access and
machine changes remain unauthorized until separately qualified execution.

## Stable Result

The corrected complete plan is Apply-ready and stable. It preserves the
confirmed standalone outcome, uses the credible simpler complete design,
contains no roadmap effect, and requires separately qualified Change Execute
authority before any implementation or external-machine action.
