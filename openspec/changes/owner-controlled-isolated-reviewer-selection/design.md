## Context

See `proposal.md` for motivation and `specs/governed-review/spec.md` for the
behavior contract. The current shared profile standard owns a single Codex
table that combines producer-derived lifecycle reviewer selection with a fixed
Fresh Reader choice. Shared review prose resolves producer configuration
before dispatch, and focused tests encode that ladder. Complete OpenSpec plans
are Markdown artifacts with no separate lifecycle-reviewer schema field.

The owner Direction settles the selection authority and precedence. Local
inspection establishes that `.openspec-kit/bin/codex-current-config.mjs` also
has independent diagnostic and historical experiment-evidence value, including
an existing `missing_codex_home` improvement, so only its selection coupling is
obsolete.

## Goals / Non-Goals

**Goals:**

- Keep one canonical lifecycle-reviewer selection procedure and a declarative
  supported-choice source.
- Let an owner place an optional, easily reviewed choice in an ordinary
  complete plan without changing upstream OpenSpec schema.
- Make lifecycle review consumers reference the shared owner and retain only
  their local Preflight, packet, dispatch, and record duties.
- Preserve exact provenance and selected/requested/actual separation.

**Non-Goals:**

- Redesign runtime configuration discovery or remove its diagnostic consumers.
- Create a generic worker framework, model broker, second ladder, or mandatory
  reviewer field for every plan.
- Change Fresh Reader triggers, packets, permissions, or comprehension scope.
- Reinterpret historical Paseo evidence or initiate roadmap Item 2.

## Review configuration

- **Isolated Stage 1 reviewer:** `gpt-5.6-terra`, reasoning `medium`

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

The canonical profile data will list supported owner-selectable lifecycle
model/reasoning combinations and separately preserve Fresh Reader at Terra low.
The human-readable standard will own precedence, lifetime, conflict handling,
and truthful records. JSON will not duplicate the dispatch algorithm.

Alternatives rejected: retaining the producer ladder beside owner precedence
creates two authorities; encoding precedence in each consumer duplicates the
rule; treating Fresh Reader as plan-configurable violates its separate role.

### Preserve the current-configuration helper without reviewer coupling

Active review selection references to the helper will be removed. The helper
and its tests stay because runtime diagnostics, qualification forensics, and
the existing `detect-codex-config-in-happy` improvement remain valid consumers
or evidence contexts. Any distinct observability repair stays outside this
change.

### Validate twice and fail closed

Plan Review validates an optional plan choice against the then-active harness
so unsupported plans cannot become stable unnoticed. Dispatch validates again
because harness support can change. A current unsupported plan choice stops
for an owner decision; it never falls through to another implicit choice.

### Keep consumer edits thin

The profile standard and its declarative config remain the complete selection
owner. Shared review procedure states when to resolve and what packet/evidence
to preserve. Plan Review, Change Review, and Roadmap Review skills only link to
that owner and retain lifecycle-specific duties.

## Risks / Trade-offs

- **Markdown plan fields are not a typed upstream schema** → Use one exact,
  owner-readable label and focused structural tests; fail closed on ambiguous
  or multiple applicable declarations.
- **Supported harness choices can drift after approval** → Revalidate at
  dispatch and request a new supported owner decision.
- **Current Direction can conflict with frozen experiment conditions** → Treat
  the evidence contract as protected plan meaning and route correction before
  dispatch.
- **Removing producer selection could accidentally remove useful diagnostics**
  → Inspect every helper consumer and test producer independence explicitly.
- **Fresh Reader configuration could be conflated with lifecycle selection** →
  Keep separate data fields, text, scenarios, and focused tests.

## Migration Plan

1. Replace the canonical producer/reviewer table with owner-choice precedence,
   supported Codex choices, plan-surface rules, and the separate unchanged
   Fresh Reader Terra-low configuration.
2. Update shared review packet/evidence rules and thin lifecycle consumers.
3. Modify accepted governed-review behavior through its delta, update
   selection tests, preserve Fresh Reader tests at Terra low, and retain
   helper-specific diagnostics tests.
4. Validate all required scenarios, distribution non-redundancy, strict
   OpenSpec behavior, and documentation comprehension.

Rollback is ordinary Git restoration to the reviewed-plan base before Human
Acceptance. No data migration or external deployment is involved.
