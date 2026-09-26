## Why

Plan Review currently requires agents to reconstruct deterministic facts from
several authoritative sources, and direct project evidence shows that required
planning objects and reviewer-configuration conditions can be missed. Roadmap
Item 2 authorizes planning one small, reversible Level-1 capability that makes
those facts reusable and machine checked while leaving plan quality, authority,
and every consequential decision with agents and owners.

## What Changes

- Add shared deterministic qualification primitives and a neutral, versioned
  fact contract for the source groups allowed by Roadmap Item 2.
- Add an advisory `plan-review.preflight` policy and read-only report that
  accepts an explicit change identity, action, operation, and qualified-frame
  reference, then reports facts, provenance, unknowns, conflicts, and
  deterministic blockers.
- Define one plain-language, schema-validated fact-definition manifest and
  generate reproducible JSON plus one Markdown fact catalog and flow. Fact
  definitions remain lifecycle-neutral; later rule catalogs may serve one or
  several lifecycle phases, or a lifecycle procedure may own narrower rules.
- Reuse existing OpenSpec CLI commands, structured responses, and the OSGK
  preflight as authoritative suppliers. The implementation may invoke or
  thinly wrap those surfaces where appropriate but will not rebuild, fork, or
  compete with their command behavior.
- Add ordinary known-answer contract tests, documentation, evidence and
  acceptance obligations, and a lightweight contract for later naturally
  occurring shadow qualification.
- Keep the report advisory: it neither authorizes Plan Review nor changes the
  accepted Plan Review lifecycle gate.

## Capabilities

### New Capabilities

- `governance-action-qualification`: Versioned, read-only deterministic
  qualification facts and the first advisory `plan-review.preflight` policy,
  report, fact-definition manifest, and generated projections.

### Modified Capabilities

None. In particular, `plan-review` and `openspec-runtime-integration` retain
their accepted behavior; this change composes their authoritative surfaces but
does not replace them or make the new advisory report mandatory.

## Impact

- Affected implementation areas are expected to include new distributable
  qualification code and configuration, a thin report adapter, focused tests,
  generated reference material, and only the minimum entry-point links needed
  to make the capability discoverable.
- Existing OpenSpec CLI commands and the installed OSGK preflight remain
  canonical suppliers. No private OpenSpec runtime, copied command
  implementation, command remapping, general plan parser, lifecycle
  controller, persistent state, or mutation surface is introduced.
- The change is roadmap-driven by
  [`deterministic-governance-action-packets-roadmap.md`](../../../../roadmaps/archive/2026-09-12-deterministic-governance-action-packets/roadmap.md),
  Item 2. The roadmap retains strategy and source boundaries; this change owns
  the detailed field schema, derivations, failure behavior, implementation,
  documentation, and evidence for the first slice.
- The active `portable-behavioral-governance` and
  `operational-documentation-architecture` improvement packets provide
  advisory design evidence only. This plan does not adopt or disposition them.

## Confirmed Outcome and Boundaries

The owner confirmed a complete plan for a read-only advisory
`plan-review.preflight` report backed by shared neutral qualification
primitives and a versioned fact contract. The confirmation additionally
requires the plan to reuse or appropriately wrap existing OpenSpec CLI
commands rather than rebuilding them. The authorized sequence is planning,
validation, one `initiate:` checkpoint, and automatic Plan Review Preflight;
it grants no implementation authority.

The first slice may read only explicit caller inputs, existing OSGK preflight
results, OpenSpec structured Status and Apply-instruction facts, required
planning-object presence and narrow structural checks, and explicit
reviewer-configuration presence and supported-value checks. It excludes
substantive plan quality, evidence sufficiency, protected-meaning
interpretation, lifecycle or authority inference, Git and roadmap
interpretation, Stage 1 or Stage 2 decisions, execution approval, mutation,
other lifecycle policies, persistence, and orchestration.

## Evidence and Acceptance Plan

### Automated Evidence 1: Reported OpenSpec facts match authoritative structured output

For every admitted Status and Apply Instructions field, compare the report
with the exact structured response from the same invocation. The expected
result is field-for-field equality, including opaque nested values and full
artifact paths, with no filesystem or planning-prose reconstruction. This
proves parity only for the OpenSpec facts the report exposes.

### Automated Evidence 2: OSGK preflight facts and failures are composed without reimplementation

Exercise successful and failing existing OSGK preflight cases. The expected
result is exact preservation of its runtime, health, schema, template,
identity, and diagnostic outputs, plus source inspection showing the adapter
invokes the existing preflight instead of recreating its rules or adding a
fallback.

### Automated Evidence 3: Existing Plan Review Preflight behavior remains authoritative and unchanged

Run the existing Plan Review, reviewer-profile, and lifecycle ownership checks
with and without an available report. The expected result is that Plan Review
still enters, selects review mode and rigor, resolves reviewer configuration,
assesses the plan, routes corrections, and stops under its existing contracts;
no report result becomes a gate, finding, disposition, or authority decision.

### Automated Evidence 4: New structural rules produce exact known-answer results

Exercise every admitted rule across applicable valid, missing, malformed,
conflicting, unsupported, unknown, deterministic-blocker, optional reviewer,
and false-authority cases with a frozen clock. The expected result is the exact
v1 field, class, value, source, diagnostic, count, attention flag, and exit
behavior defined by the design, with no guessed value.

### Automated Evidence 5: Qualification is advisory, read-only, and bounded to one policy

Compare repository and relevant external state before and after success and
failure paths and inspect the dependency boundary. The expected result is no
mutation, persistence, reviewer dispatch, lifecycle transition, other-policy
fallback, or semantic verdict, and an advisory limitation in every report.

### Automated Evidence 6: Manifest and generated projections have one reproducible owner

Validate the source manifest, regenerate JSON and Markdown twice, introduce
controlled manual drift, and inspect source anchors. The expected result is
byte-identical clean generation, rejection of drift and owner mismatch, and no
copied complete canonical procedure or programmable rule language.

### Automated Evidence 7: The installed entry path is usable and the repository remains valid

Run one safe representative invocation from the documented installed-user
entry point, then strict OpenSpec validation, focused link and structure
checks, distribution synchronization, the proportionate project test tier,
and `git diff --check`. The expected result is an explainable missing-object or
invalid-reviewer-configuration report, intact distribution and rollback
paths, and passing repository validation.

### Human Acceptance 1: The human fact surfaces are understandable without claiming authority

After independent Change Review, the owner inspects the usage guide and
generated fact catalog, using one safe representative report only as supporting
evidence. The owner decides whether those surfaces explain each fact's meaning,
provenance, rationale, limitations, and structural outcomes while leaving
lifecycle-specific use, plan quality, and authority to their owning workflows.
This acceptance does not
retain, promote, or make any field mandatory; Roadmap Item 3 owns that later
decision.

## Claims Deliberately Not Established by Delivery

Automated Evidence 1 and 2 prove parity only for the deterministic facts
delegated to existing OpenSpec and OSGK suppliers. Automated Evidence 3 proves
non-regression of the governing workflow. Automated Evidence 4–7 prove the new
implementation's correctness, safety, reproducibility, and integration. None
proves that the CLI is superior to Plan Review, reduces burden, prevents more
errors overall, or deserves promotion to a gate.

Those value claims require later naturally occurring shadow evidence under the
recorded qualification contract. Roadmap Item 3 owns the decision to retain,
refine, promote, or remove the capability.
