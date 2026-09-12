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
  path. It binds state to the repository/worktree, Codex thread, Paseo agent, and
  agent-supplied current-input reference; detects stale revisions; and never
  treats stored state as perpetual permission.
- Add a root-owned governed-frame snapshot and explicit checkpoint association
  that bind a commit to the frame governing its effects without embedding the
  commit's unknown SHA in its own tree or treating inherited file presence as
  authenticated governance.
- Add a deterministic footer renderer that receives the current frame, fresh
  workspace observations, and agent-supplied session disposition. The supported
  integration requires the agent to invoke it and place its exact output in the
  assistant response.
- Extend the existing neutral fact catalog only with the minimum Git, worktree,
  runtime, and current-input bindings needed by this action. Authority and
  semantic readiness remain agent determinations.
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

- `governance-action-qualification`: Expands the reusable neutral fact substrate
  with the small observable binding subset needed by frame confirmation while
  preserving its non-authorizing boundary and existing Plan Review policy.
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
managed distribution payload. No production hook, Pi migration, Paseo plugin,
consumer-project mutation, transition-plan revision, broad rules migration,
telemetry, daemon, service, session archive, or multi-harness guarantee is in
scope.

## Evidence and Acceptance Plan

### Automated Evidence 1: Structured contracts reject unsafe or stale input

Focused deterministic checks will cover schema identity, malformed data,
unknown references, qualified absence versus unknown relationships, stale
record revisions, wrong repository/worktree/session/current-input bindings,
exact repeat behavior, and safe recovery diagnostics. Passing establishes only
the mechanical contract and failure behavior.

### Automated Evidence 2: YAML drives bounded canonical context assembly

Focused checks will load the actual YAML action, invoke the admitted suppliers,
resolve the canonical Governance source by stable identity, preserve source and
freshness limitations, reject unsafe configuration, and verify that the complete
bounded bundle reaches the supported model context without preview or truncation.
No exact-prose test will stand in for semantic use.

### Automated Evidence 3: Governed checkpoint association is truthful

A bounded temporary Git repository will prove frame-blob association, wrong or
stale frame rejection, ordinary inherited-file distinction, failed-commit
behavior, and exact idempotent recheck. It will not claim that a Git marker
authenticates semantic permission, review, or acceptance.

### Automated Evidence 4: Footer rendering preserves semantic boundaries

Focused renderer checks will combine authority, fresh workspace observations,
and session status; preserve required field order and exact machine-consumed
tokens; distinguish recommended, preauthorized, eligible, and active actions;
and reject contradictory or incomplete inputs. The renderer does not select a
route or prove display.

### Automated Evidence 5: Packaging and existing workflows remain compatible

Affected distribution, generated-catalog, installer/updater, documentation-link,
and governance-qualification checks will show that the new files are shipped and
that existing Plan Review qualification and non-pilot lifecycle paths retain
their accepted behavior. Broader suites run only for the shared surfaces actually
changed.

### Human Acceptance 1: The supported owner workflow reduces reconstruction

After independent Change Review, the owner will use one genuine governed
Codex-through-Paseo sequence starting from the ordinary user entry point. It
must show unchanged-frame inheritance, a material owner input that causes
targeted requalification, non-authorizing feedback without an incidental tracked
write, a truthful governed checkpoint, and the expected footer in the real
client. The owner will decide whether the interaction requires less repeated
context reconstruction and fewer corrective prompts without weakening authority
handling.

### Human Acceptance 2: Recovery and limits are understandable

The owner will inspect or exercise absent state, changed HEAD, resume or
compaction where the installed path exposes it, and one unsupported adoption
case. The expected result is a clear reconstruction or stop, no silent revival
of prior authority, and documentation that accurately states the supported
lifetime and recovery limits.

If the agent repeatedly omits retrieval or footer rendering, native host support
becomes available at materially lower cost, or the runtime file cannot isolate
ordinary presiding sessions, the selected path must be reconsidered through the
plan-change route rather than silently adding a hook, adapter, or second harness.
