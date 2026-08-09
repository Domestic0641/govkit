## Context

See [proposal.md](proposal.md) for motivation. Review routing is currently
distributed across the shared review standard and three workflow skills, with
exceptions that permit a human request to turn a bounded recheck into another
isolated pass. Model selection is similarly split between prose and selector
configuration. The installed exact-version preflight assumes its named change
already exists, while Change Initiate must run it before creating that change.

This repository distributes both `.openspec-kit/` and matching `osgk-*` skill
payloads. Generated `openspec-*` skills are upstream-owned integration and are
not implementation targets. Changes must preserve distribution parity and the
current OpenSpec 1.8.0 structured-contract policy.

## Goals / Non-Goals

**Goals:**

- Make bounded review routing mechanically unambiguous across Roadmap
  Develop, Plan Review, and Change Review.
- Give every supported harness one readable, deterministic source for reviewer
  and reader configuration.
- Keep automatic independent review inside the active harness and provide an
  honest manual handoff when internal subagents are unavailable.
- Admit a not-yet-created change without waiving exact-version and schema
  checks, then restore the full change-specific preflight immediately.
- Produce focused behavioral evidence for routing, selection, dispatch, and
  both preflight modes.

**Non-Goals:**

- Automatically choosing or upgrading the producer model from inferred change
  complexity.
- Defining Pi model names before Pi has an authoritative supported ladder.
- Changing Stage 2 disposition, owner acceptance, implementation authority, or
  roadmap strategy.
- Adding security hardening unrelated to these workflow contracts.
- Modifying generated `openspec-*` integration.

## Decisions

### 1. Boundedness is an absolute dispatch boundary

The shared governed-review standard will own the invariant: bounded Stage 1 is
always performed by the presiding context and never dispatches an isolated
reviewer. Roadmap Develop, Plan Review, and Change Review will consume that
rule and remove their human-request exceptions. Tests will cover all three
entry points so parallel behavior cannot drift.

A user can obtain fresh context by manually opening a fresh session and
invoking the eligible review workflow. That session becomes the presiding
context for the bounded review; it does not dispatch yet another reviewer.
This preserves user control without introducing a recursive “independence”
switch.

Alternative considered: send a bounded correction back through an isolated
Stage 1 or Stage 2 entry. This was rejected because it recreates repeated
independent reviews and gives Stage 2 a findings-producing responsibility it
does not have.

### 2. Automatic isolation is harness-native only

The shared isolated-agent standard will require automatic isolated Stage 1 to
use the active harness's internal subagent mechanism. Shelling out to Codex,
Pi, or another agent CLI is not an implementation of that contract. When
internal subagents are unavailable, the presiding workflow freezes and returns
the exact reviewer packet, stops, and later validates any manually returned
review before Stage 2.

Alternative considered: permit cross-harness CLI launch when it appears to
provide a fresh context. This was rejected because the active harness cannot
reliably enforce the declared subagent identity, lifecycle, or one-shot packet
contract across that boundary.

### 3. Resolve Producer only when automatic Preflight selects isolation

Producer configuration is an input to isolated reviewer selection, not a
universal governance or mutation-state field. The canonical pre-mutation
declaration therefore remains unchanged. Human entry and context-integrated
Stage 1 do not resolve or record a Producer for reviewer selection.

Automatic review is immediate continuation from the completed mutation in the
same presiding workflow. After Preflight classifies the target and selects
isolated Stage 1, that workflow resolves its current harness, model, and
reasoning and treats them operationally as the Producer for the immediately
preceding mutation handoff. It then selects the reviewer and freezes that value
in the one-shot packet. Detailed `selected`, `requested`, and `actual` reviewer
values live in evidence.

Alternative considered: snapshot Producer at every mutation declaration and
carry it through every handoff. This was rejected because only automatic
isolated review consumes the value, while universal capture broadens the
declaration, duplicates guidance, and records unused state on human and
context-integrated paths. Historical attribution could be more exact if a host
changes configuration between mutation completion and Preflight, but the
governed automatic-entry invariant makes that a low-probability risk and an
explicitly conflicting current value still fails closed.

### 3.1. Codex exposes current configuration for isolated Preflight

The distributable kit will add one read-only Codex helper. It resolves the
active `CODEX_THREAD_ID` against the current Codex state root, feature-detects
the matching rollout JSONL record, and reads only effective `turn_context`
model, reasoning-effort, and timestamp fields plus configuration transitions
that may diagnose a switch. Its structured output identifies the current
effective configuration, source kind, transition history, and whether the
current result is complete enough for selection. It never emits the thread id, source
path, prompt or response content, reasoning content, credentials, token
counts, or unrelated event metadata.

Only automatic Preflight that has selected isolated Stage 1 calls the helper,
immediately before profile selection and packet freeze. The current effective
configuration is the selection input. Earlier transitions are diagnostic and
do not create a mixed-producer selection state merely because the same thread
previously used another configuration. Human and context-integrated paths do
not invoke the helper for reviewer selection.

The Codex rollout format is host-private rather than a stable OpenAI API. The
helper therefore feature-detects required fields, rejects missing, ambiguous,
malformed, or unsupported state, and provides no silent static-config
fallback. When it cannot identify a supported current Producer, Review stops
before mapping and asks the owner for an exact supported model and reasoning
row. The supplied answer is recorded as owner-provided, selected-only, and
non-actual; it never rewrites helper diagnostics or claims recovered runtime
truth. Mapping resumes only after an unambiguous supported answer. The helper
grants no review, mutation, or model-selection authority.

Alternative considered: read only `config.toml`. This was rejected because a
thread override or mid-run model switch can make static defaults differ from
the active effective configuration.

### 4. The relevant standard owns a readable selection table

The Codex producer/reviewer/reader table in the governed-review delta will be
implemented once in the isolated-agent profile standard. Workflow skills and
guides will reference it rather than repeat rows. The existing structured
profile data may retain semantic role contracts and validation metadata, but
it will not contain a second model-selection algorithm.

The mapping increases reasoning by one supported step within the producer's
model family, caps at `xhigh`, and never selects `max`. It does not escalate
from Luna or Terra to Sol. At `xhigh`, the reviewer keeps the producer model
and reasoning. Fresh documentation readers are always Terra/low; this is a
fixed comprehension profile, not an intelligence-ranking claim or a
producer-relative downgrade. A future harness such as Pi adds its own complete
table before automated selection is enabled.

Alternative considered: a nested JSON ladder with relative offsets. This was
rejected because it is harder for an owner to audit and can silently produce
unintended cross-family movement at boundaries.

### 5. New changes use bootstrap then ordinary admission

The preflight utility will gain an explicit new-change admission mode, invoked
with a proposed change name and schema. It will run the global executable,
exact-version, Doctor, root, command, schema, template, and applicable
structured-contract checks, but it will not call Status or change-scoped
Instructions. Supported read-only discovery will reject an already-used name.
The utility will not duplicate OpenSpec's name parser; the upstream scaffold
operation remains authoritative for syntax and must fail without artifact
writes when the name is invalid.

Structured-contract validation occurs at the probe boundary and validates both
required-field presence and the container or scalar type consumed by the
preflight. A wrong-typed value fails as `contract_mismatch` with its exact
contract path before downstream selection, iteration, or property access can
turn it into a generic preflight error.

After this succeeds, Change Initiate may create only the standard scaffold and
must immediately invoke the existing change-specific preflight before any
planning artifact is written. For a clear new change, it then resumes the
schema-reported complete-plan artifact cadence from upstream Propose without
repeating Propose's scaffold step; an approved item-by-item route instead uses
Continue from the admitted scaffold. Existing-change admission remains
unchanged for all later mutations. Focused fixtures will prove that bootstrap
admission does not call change-dependent commands and that ordinary admission
follows the scaffold.

Alternative considered: let Status failure mean “new change” or waive
preflight until after scaffolding. Both were rejected because they blur a
contract failure with expected state and make admission non-deterministic.

### 6. Documentation and distribution surfaces are updated by ownership

Implementation will use this surface plan:

| Concern | Update | No change |
|---|---|---|
| Shared routing and profiles | Restore the Governance declaration, update isolated/review/Operations standards, affected distributed `osgk-*` workflows, installed-user and documentation guidance, and focused tests | Generated `openspec-*` skills |
| Roadmap/Plan/Change parity | The three owning workflow skills and their accepted behavioral tests | Roadmap strategy content |
| New-change admission | Preflight utility, compatibility contract/config where required, Change Initiate, integration guide, focused preflight tests | Runtime version pin |
| Lifecycle evidence | Change findings/evidence and task checkpoint records | Main accepted specs before completion/archive |

Source-maintainer documentation will change only where it describes a
modified interface or ownership boundary. Distribution manifest parity will
be verified rather than expanded implicitly.

### 7. Evidence is labeled before execution

Execution will collect these minimum evidence classes:

- **Automated Evidence 1 — bounded routing:** representative Roadmap Develop, Plan Review, and
  Change Review tests prove bounded paths never dispatch and complete paths
  retain proportional isolation.
- **Automated Evidence 2 — dispatch boundary:** tests prove internal-subagent-only automatic
  review, forbid external CLI launch, and verify the manual frozen-packet stop.
- **Automated Evidence 3 — selection table:** all twelve Codex rows resolve exactly, no row uses
  `max`, every reader is Terra/low, and each `xhigh` row stays in-family.
- **Automated Evidence 4 — isolated Preflight selection:** automatic isolated
  and non-isolated controls cover conditional current-configuration lookup,
  packet identity, selected/requested/actual mismatch evidence, and
  Codex-helper current/switch/failure/privacy fixtures.
- **Automated Evidence 5 — two-stage preflight:** nonexistent-change bootstrap, wrong-version
  failure, existing-name rejection, invalid-name scaffold failure without
  artifact writes, scaffold-followed-by-normal-admission, and ordinary
  existing-change checks pass focused fixtures.
- **Automated Evidence 6 — package integrity:** strict OpenSpec validation, distribution parity,
  lint/static checks, and scoped diff inspection pass.
- **Human Acceptance 1 — owner acceptance:** the owner confirms the table and representative
  workflow wording are understandable and match the intended review policy.

## Risks / Trade-offs

- **[A harness reports incomplete current configuration]** → Use a clearly
  marked selected value when available and stop isolated reviewer selection
  when no complete authoritative row can be identified.
- **[Codex changes its private rollout record]** → Feature-detect only the
  required thread/model/effort/timestamp fields and fail closed with a
  structured diagnostic instead of guessing or falling back silently.
- **[A configuration helper exposes session content]** → Parse an allowlist of
  scalar configuration fields and exercise prompt, reasoning, credential,
  token, path, and unrelated-metadata privacy canaries.
- **[Manual reviewer output does not match the frozen packet]** → Validate
  identity, baseline, and response shape before Stage 2; otherwise keep the
  workflow stopped.
- **[Table prose and executable behavior drift]** → Treat the table as the
  authority and add exhaustive row tests plus references rather than copies.
- **[Bootstrap mode accidentally becomes a weaker general preflight]** → Limit
  it to an unused name, permit only scaffold creation, and require ordinary
  admission immediately afterward.
- **[Removing explicit-isolation exceptions surprises existing users]** → Add
  the manual fresh-session route to each user-facing workflow and migration
  guidance.

## Migration Plan

1. Add bootstrap admission and its tests first so subsequent Change Initiate
   runs no longer need a scaffold waiver.
2. Centralize the model table and conditional Preflight lookup, then update
   shared review and harness dispatch contracts.
3. Apply the shared bounded invariant consistently to Roadmap Develop, Plan
   Review, and Change Review and update representative tests.
4. Refresh installed-user and maintainer guidance, evidence artifacts, and
   distribution parity.
5. Run focused and full validation before Change Review.

Rollback is a single change revert. If bootstrap admission must be rolled back
independently, Change Initiate must stop before scaffolding rather than restore
the approved one-time waiver used to create this planning change.
