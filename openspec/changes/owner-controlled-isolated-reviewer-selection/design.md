## Context

See `proposal.md` for motivation and `specs/governed-review/spec.md` for the
behavior contract. The current shared profile standard owns a single Codex
table that combines producer-derived lifecycle reviewer selection with a fixed
Fresh Reader choice. Shared review prose resolves producer configuration
before dispatch, and focused tests encode that ladder. Complete OpenSpec plans
are Markdown artifacts with no separate lifecycle-reviewer schema field.

The owner Direction settles the selection authority and precedence. Later
consumer inspection establishes that `.openspec-kit/bin/codex-current-config.mjs`
has no active operational consumer and fails inconsistently when Codex home
discovery is unavailable. Historical records remain historical without the
helper, and the existing `missing_codex_home` improvement retains the defect
evidence.

## Goals / Non-Goals

**Goals:**

- Keep one canonical lifecycle-reviewer selection procedure and supported-
  choice source.
- Let an owner place an optional, easily reviewed choice in an ordinary
  complete plan without changing upstream OpenSpec schema.
- Make lifecycle review consumers reference the shared owner and retain only
  their local Preflight, packet, dispatch, and record duties.
- Preserve exact provenance and selected/requested/actual separation.

**Non-Goals:**

- Redesign runtime configuration discovery.
- Create a generic worker framework, model broker, second ladder, or mandatory
  reviewer field for every plan.
- Change Fresh Reader triggers, packets, permissions, or comprehension scope.
- Reinterpret historical Paseo evidence or initiate roadmap Item 2.

## Review configuration

- **Isolated Stage 1 reviewer:** `gpt-5.6-sol`, reasoning `medium`

This explicit choice is approved with this plan and applies to eligible
isolated Plan Review and Change Review for this change while this checkpointed
plan remains controlling. It does not select a Fresh Reader and does not claim
the harness's actual runtime configuration.

## Decisions

### Put the optional owner choice in a clearly labeled design section

The smallest schema-compatible surface is an optional `Review configuration`
section in `design.md` with one labeled model/reasoning line. Design is already
an owner-reviewed part of the complete plan and naturally owns execution-time
configuration choices. The shared standard will define the label, scope, and
applicability; Plan Review will validate it against the active harness before
the plan is stable.

Alternatives rejected: `.openspec.yaml` is machine-oriented and would require
upstream-schema-adjacent configuration; proposal metadata obscures a technical
lifecycle choice; a new planning artifact or sidecar adds disproportionate
schema and ownership complexity.

### Split lifecycle choices from the unchanged Fresh Reader profile

The human-readable profile standard will list supported owner-selectable
lifecycle model/reasoning combinations and separately preserve Fresh Reader at
Terra low. It also owns precedence, lifetime, conflict handling, and truthful
records. The profile JSON is removed because no runtime consumer reads it; its
remaining content only duplicated the standard and tests.

Alternatives rejected: retaining the producer ladder beside owner precedence
creates two authorities; encoding precedence in each consumer duplicates the
rule; treating Fresh Reader as plan-configurable violates its separate role.

### Remove the unowned current-configuration helper

Active review selection does not need producer discovery. Consumer inspection
found only the helper's own tests and this change's documentation; no active
workflow invokes it. Remove the helper and its tests. Historical forensic
evidence remains in its owning records, while any future runtime-observability
capability requires its own reliable design rather than retaining this
inconsistent implementation.

### Validate twice and fail closed

Plan Review validates an optional plan choice against the then-active harness
so unsupported plans cannot become stable unnoticed. Dispatch validates again
because harness support can change. A current unsupported plan choice stops
for an owner decision; it never falls through to another implicit choice.

### Keep consumer edits thin

The profile standard remains the complete selection owner. Shared review
procedure states only its local packet-freeze and dispatch timing and links to
the owner for selection and evidence semantics. Plan Review, Change Review,
and Roadmap Review skills only link to that owner and retain lifecycle-specific
duties.

## Risks / Trade-offs

- **Markdown plan fields are not a typed upstream schema** → Use one exact,
  owner-readable label and focused structural tests; fail closed on ambiguous
  or multiple applicable declarations.
- **Supported harness choices can drift after approval** → Revalidate at
  dispatch and request a new supported owner decision.
- **Current Direction can conflict with frozen experiment conditions** → Treat
  the evidence contract as protected plan meaning and route correction before
  dispatch.
- **Removing the helper could erase historical evidence** → Preserve existing
  evidence records and the owning improvement; remove only executable and
  tests after proving no active operational consumer.
- **Fresh Reader configuration could be conflated with lifecycle selection** →
  Keep separate data fields, text, scenarios, and focused tests.

## Migration Plan

1. Replace the canonical producer/reviewer table with owner-choice precedence,
   supported Codex choices, plan-surface rules, and the separate unchanged
   Fresh Reader Terra-low configuration; remove redundant profile JSON.
2. Update shared review packet/evidence rules and thin lifecycle consumers.
3. Modify accepted governed-review behavior through its delta, update
   selection tests, preserve Fresh Reader tests at Terra low, and retain
   remove obsolete helper-specific tests.
4. Validate all required scenarios, distribution non-redundancy, strict
   OpenSpec behavior, and documentation comprehension.

Rollback is ordinary Git restoration to the reviewed-plan base before Human
Acceptance. No data migration or external deployment is involved.
