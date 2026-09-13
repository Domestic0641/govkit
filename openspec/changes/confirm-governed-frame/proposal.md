## Why

Governed agents repeatedly reconstruct the same target, authority, relationships,
and next-action context from prose. The CLI agent-actions roadmap therefore starts
with one everyday Codex-through-Paseo path that carries an inspectable qualified
frame across ordinary turns and governed commits without treating a footer, file,
or successful command as authority.

The planning feasibility probe used Codex 0.153.4 through Paseo 0.8.0. It showed
that a session-scoped structured file can be retrieved and updated by separate
tool processes across two real owner messages, including an owner instruction
that narrowed synthetic authority. It did not establish an arbitrary native
Codex state store, automatic invocation, compaction or fork recovery, or automatic
assistant-footer display. This change plans the smallest supported path warranted
by those results and keeps a native host integration as a reconsideration option.

The owner confirmed this protected meaning and the sequence to author, validate,
checkpoint, and hand the complete plan automatically to Plan Review by replying
“Ok I approve” after receiving the bounded design, intended paths, exclusions,
and lifecycle stop. That confirmation authorizes planning only and grants no
implementation or later-item authority.

## What Changes

- Add one owner-readable YAML action definition that assembles the prior session
  record, a small admitted observation set, and the canonical Governance
  confirmation and routing instructions for agent interpretation.
- Add a versioned frame, qualification-result, observation, and session-status
  contract. Authority, including later preauthorization and its conditions,
  remains distinct from outstanding decisions, blockers, recommended action, and
  control-return reason.
- Add a session-scoped runtime-file adapter for the supported Codex-through-Paseo
  path. The agent invokes frame confirmation at the start of every governed
  response and again before affected consequential work when intervening input
  or evidence changes applicability. Stored state remains only an inheritance
  candidate.
- Require every governed checkpoint to consume the confirmed frame and include
  its root-owned snapshot in the resulting commit. Git binds the commit to that
  file; the first slice adds no sidecar, trailer, note, or extra ref.
- Add a deterministic renderer for a visible confirmation header and
  control-return footer. Both receive agent-qualified meaning and fresh
  observations; neither is machine storage or a source of authority.
- **BREAKING:** Replace or revise the advisory Plan Review qualification pilot
  and its fixed catalog/report contract as needed to create one small shared
  fact catalog with consumer-specific selections. Preserve useful suppliers and
  Plan Review behavior, but do not preserve the pilot's v1 wire format merely
  for compatibility.
- Preserve current Question/Feedback/Direction behavior, operating modes,
  action-specific admission, independent review, installer/updater behavior, and
  non-pilot workflow entry points.
- Record the selected fallback, limits, recovery behavior, evidence basis, and
  reconsideration trigger in the change design and user documentation.

## Capabilities

### New Capabilities

- `agent-action-runtime`: Defines owner-readable action assembly, structured live
  continuity, governed checkpoint-frame association, and deterministic footer
  rendering for one supported agent-invoked path.

### Modified Capabilities

- `governance-action-qualification`: Replaces the fixed advisory pilot contract
  with a small shared fact catalog and explicit consumer selections while
  preserving the non-authorizing boundary and useful supplier behavior.
- `governed-work`: Makes a certified governed frame reusable input to a selected
  action, defines current-input requalification and session-status separation,
  and connects the canonical declaration/footer semantics to the supported
  rendered path without weakening lifecycle gates.

## Impact

Implementation is expected in the distributed `.openspec-kit/` CLI libraries,
configuration, schemas, documentation, and focused tests, with corresponding
`osgk` command dispatch and generated owner-readable catalog updates where the
existing generator owns them. The canonical Governance and managed `AGENTS.md`
kernel change only as needed to define frame-result reuse and the supported
invocation boundary. The distribution manifest and installation/upgrade tests
must prove the new payload is projected without changing existing consumer
content or global harness settings.

The live state is local, session-scoped, permission-restricted, and excluded from
Git. The durable project snapshot uses one project-owned root path outside the
managed distribution payload and is required input to governed checkpointing.
No production hook, Pi migration, Paseo plugin,
consumer-project mutation, transition-plan revision, broad rules migration,
telemetry, daemon, service, session archive, or multi-harness guarantee is in
scope.

## Evidence and Acceptance Plan

### Automated Evidence 1: Structured contracts reject unsafe or stale input

Focused deterministic checks will cover schema identity, malformed data,
unknown references, qualified absence versus unknown relationships, stale
record revisions, wrong repository/worktree/session bindings, exact repeat
behavior, and safe recovery diagnostics. Passing establishes only the
mechanical contract and failure behavior; the agent owns current-input notice.

### Automated Evidence 2: YAML drives bounded canonical context assembly

Focused checks will load the actual YAML action, invoke the admitted suppliers,
resolve the canonical Governance source by stable identity, preserve source and
freshness limitations, reject unsafe configuration, and verify that the complete
bounded bundle reaches the supported model context without preview or truncation.
No exact-prose test will stand in for semantic use.

### Automated Evidence 3: Governed commits contain their confirmed frame

A bounded temporary Git repository will prove that the checkpoint procedure
requires the confirmed frame, commits its exact root snapshot, preserves
failed-commit truth, and handles exact repeat verification. It will also show
that an inherited frame file identifies content but cannot authenticate that an
ordinary commit followed Governance, received review, or was accepted.

### Automated Evidence 4: Header and footer rendering preserve semantic boundaries

Focused renderer checks will combine authority, its projected sequence, fresh
workspace observations, the explicit confirmation result, and session status;
preserve required field order and exact machine-consumed
tokens; distinguish recommended, preauthorized, eligible, and active actions;
and reject contradictory or incomplete inputs. The renderer does not select a
route or prove display.

### Automated Evidence 5: Packaging and existing workflows remain compatible

Affected distribution, generated-catalog, installer/updater, documentation-link,
and governance-qualification checks will show that the new files are shipped and
that the retired pilot interface has an explicit migration result and Plan
Review and non-pilot lifecycle behavior remain usable. Broader suites run only
for the shared surfaces actually changed.

### Human Acceptance 1: The supported owner workflow reduces reconstruction

After independent Change Review, the owner will use one genuine governed
Codex-through-Paseo sequence starting from the ordinary user entry point. It
must show unchanged-frame inheritance, a material owner input that causes
targeted requalification, non-authorizing feedback without an incidental tracked
write, a truthful governed checkpoint, and the expected confirmation header and footer in the real
client. The owner will decide whether the interaction requires less repeated
context reconstruction and fewer corrective prompts without weakening authority
handling.

### Human Acceptance 2: Recovery and limits are understandable

The owner will inspect or exercise absent state, changed HEAD, resume or
compaction where the installed path exposes it, and one unsupported adoption
case. The expected result is a clear reconstruction or stop, no silent revival
of prior authority, and documentation that accurately states the supported
lifetime and recovery limits.

If the agent repeatedly omits retrieval or header/footer rendering, native host support
becomes available at materially lower cost, or the runtime file cannot isolate
ordinary presiding sessions, the selected path must be reconsidered through the
plan-change route rather than silently adding a hook, adapter, or second harness.
