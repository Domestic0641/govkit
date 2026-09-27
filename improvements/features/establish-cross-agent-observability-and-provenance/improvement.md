# Establish cross-agent observability and provenance

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, telemetry collection, native-session archival, backend
deployment, experiment, publication, acceptance, or other lifecycle authority.

- **Title:** Establish cross-agent observability and provenance
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

OSGK increasingly governs work performed by multiple agent harnesses, models,
reasoning levels, platforms, workspaces, sessions, and subagents. The repository
already preserves strong Git and lifecycle evidence, but the agent activity
behind that evidence is difficult to observe as one coherent system.

Today an owner can usually reconstruct what changed in Git and which governed
workflow produced a checkpoint. It is substantially harder to answer questions
such as:

- which native agent session, turn, or branch produced a particular checkpoint;
- which harness, model, reasoning level, platform, and workspace performed the
  work;
- how many turns, model calls, tool calls, failed calls, resumptions, or
  compactions were involved;
- how many input, cached-input, output, and reasoning tokens were consumed;
- how much time was spent in model inference, tool work, agent actions,
  lifecycle admission, governance, review, and evidence work;
- whether Windows, Linux, Codex, Pi, or another supported environment exhibits
  materially different failure or latency patterns;
- how much of a change's cost came from planning, execution, review,
  remediation, external advice, or evidence collection;
- whether a session was fresh, resumed, forked, branched, compacted, or
  delegated to subagents;
- which finalized Git checkpoints correspond to which retained native session
  points;
- whether a future authorized agent can recover the native observable session
  behind a checkpoint after the originating machine or local session state is
  lost; and
- whether an OSGK optimization actually reduces token use, latency, failure
  burden, or review cost across later work.

The active durable-agent-session-provenance proposal identified a narrower
version of this problem: mapping a finalized governed Git checkpoint to the
exact retained observable Pi or Codex session point that produced it. Its
research established a credible thin integration seam, but intentionally kept
general observability out of scope.

Subsequent governed-frame work exposed the value of a broader view. The same
session records used for provenance also contain objective usage, timing,
tooling, platform, and session relationships that can help OSGK understand and
optimize ordinary governed work. The project now has a recurring need for
cross-session analysis rather than only one commit-to-session lookup.

The desired outcome is:

> An OSGK project can consistently observe agent work across supported
> harnesses and platforms, correlate resource use and agent activity with
> governed targets and finalized Git checkpoints, and optionally resolve a
> checkpoint to its retained native session point, without making distributed
> OSGK own a bespoke observability service or transcript archive.

This capability is the shared substrate for later session-evidence promotion,
but it does not itself decide whether observed agent behaviour was semantically
correct.

## Current understanding and evidence

### OSGK already owns durable project meaning

Existing Governance records repository identity, governed target, workflow,
authority, lifecycle position, worktree or workspace facts, checkpoints,
review findings, acceptance, and control-return information.

Generic agent observability usually lacks those relationships. This means the
valuable OSGK contribution is not another generic tracing system; it is a
portable correlation layer that connects standard agent/runtime telemetry to
governed project meaning and Git history.

### Harnesses already own native session state

Pi and Codex already retain native session or thread state and expose supported
identifiers or lifecycle surfaces. The inherited durable-session research found
that Pi has a comparatively explicit persisted session tree with entry and leaf
identities, while Codex exposes supported session/thread and turn identities
through hooks or app-server surfaces even though transcript internals are not a
stable API.

Those harness-native records may contain prompts, assistant messages, tool
requests and results, compaction state, branch/turn identity, usage, and other
observable evidence. They remain harness-owned formats. OSGK should not turn a
private transcript schema into a distributed contract.

### Finalized Git checkpoints remain the durable repository-side key

The existing durable-session proposal correctly identified a finalized governed
checkpoint as the natural durable Git-side lookup key. A session may produce
multiple commits, continue after a commit, branch, resume, or produce no commit.
A working commit may also be amended before it becomes an immutable review or
reliance boundary.

Therefore the observability model must support many-to-many relationships
between sessions, turns, governed work, and commits rather than imposing one
commit per turn or one session per commit.

### Resource and performance evidence is already useful

Recent governed-frame observations distinguished whole-turn wall time from
individual CLI-action time, tool-call counts, failed attempts, input tokens,
cached input, output tokens, and modeled usage. That distinction materially
changed the diagnosis of governance overhead.

This is evidence that routine operational telemetry can improve OSGK design
without every session becoming an experiment.

### The project now needs both aggregation and exact provenance

The narrow durable-session proposal remains valid, but its earlier boundary
that general observability is outside the problem is now too restrictive.

Commit-to-session provenance should become one component of the same identity
and correlation architecture used for project-wide usage and performance
analysis. The native archive can remain external and optional; the correlation
model should not remain separate.

## Exploration, ideas, and options

### Option 1 — Keep provenance and observability separate

Retain durable-agent-session-provenance as one feature and solve usage,
platform, token, and latency monitoring independently.

This minimizes change to the existing proposal but duplicates session
identities, commit relationships, adapter logic, privacy analysis, and project
configuration. It also makes later evidence promotion reconcile multiple
competing sources of truth.

### Option 2 — Build an OSGK observability service

Create an OSGK-owned service for telemetry ingestion, transcript storage,
querying, dashboards, authentication, indexing, retention, backup, and
checkpoint lookup.

This would provide strong integration but introduces substantial service,
security, privacy, operational, and migration ownership without evidence that
existing observability infrastructure is insufficient.

### Option 3 — Standardize one observability vendor

Require an existing platform such as Langfuse, Phoenix, or a
Grafana/OpenTelemetry stack.

This avoids building a service but couples distributed OSGK to one product and
deployment model. Different owners may have different privacy, scale, and
infrastructure requirements.

### Option 4 — Own a portable correlation contract over standard telemetry

Use standard telemetry where supported, preferably OpenTelemetry-compatible
signals, and add only the OSGK-specific attributes and relationships required
to connect agent activity with governed project meaning and Git checkpoints.

Let owner or project infrastructure choose the collector, backend, storage,
retention, and visualization.

Use a separate optional native-session archive/resolver for exact provenance.

This is the recommended architecture.

## Recommendation and likely value

Adopt Option 4 as the target architecture and absorb the active
durable-agent-session-provenance opportunity into it.

OSGK should own:

- the minimum project/session/agent identity model;
- OSGK-specific correlation attributes;
- harness adapter expectations;
- checkpoint-to-session association rules;
- provenance failure semantics;
- privacy/content boundaries;
- project-facing configuration and guidance;
- the evidence-promotion seam used by the separate agent-session evidence
  standard; and
- the rule that observability data is descriptive rather than a source of
  semantic governance authority.

OSGK should not own:

- a mandatory telemetry database;
- hosted dashboards;
- a custom tracing protocol;
- a universal transcript service;
- provider billing infrastructure;
- general log aggregation;
- one required observability vendor;
- semantic scoring as infrastructure; or
- a repository-wide requirement to retain all agent content.

## Proposed architecture

The conceptual data path is:

    supported agent harness
        |
        | standard telemetry + OSGK correlation attributes
        v
    project-selected collection/export path
        |
        +--> observability backend or local export
        |      sessions / turns / models / tokens / latency / tools / errors
        |      governed targets / workflows / Git relationships
        |
        +--> optional durable provenance resolver
               finalized checkpoint <-> retained native session point

A later evidence capability may use this substrate:

    observed session
        |
        | selected because it is decision-bearing
        v
    native source lookup / exact cutoff
        |
        v
    separate session-evidence promotion and review process

Ordinary observability must not require evidence promotion, and evidence
promotion must remain possible even when a project has not deployed a rich
observability backend.

## Identity and correlation model

A candidate relationship hierarchy is:

    project
      repository
        worktree / workspace
          native session
            agent / subagent
              turn
                model invocation
                tool invocation
            governed activity
              target
              workflow / lifecycle phase
              checkpoint(s)

The model must support:

- one session producing multiple commits;
- one commit receiving contributions from multiple sessions, such as executor,
  reviewer, remediation executor, and external advisor;
- sessions that produce no commit;
- sessions that continue after a commit;
- Pi branching or tree navigation;
- Codex thread/turn distinctions;
- resumed sessions;
- subagent fan-out; and
- ordinary questions or analysis that remain part of a governed target but
  produce no repository mutation.

Do not force artificial checkpointing merely to simplify telemetry.

## Candidate OSGK telemetry vocabulary

Use existing standard attributes wherever they faithfully represent the fact.
Add OSGK-specific names only for project concepts not represented elsewhere.

Candidate OSGK attributes include:

- osgk.project
- osgk.target
- osgk.target_kind
- osgk.lifecycle_phase
- osgk.workflow
- osgk.roadmap
- osgk.roadmap_item
- osgk.harness
- osgk.platform
- osgk.native_session_id
- osgk.root_session_id
- osgk.parent_session_id
- osgk.subagent_role, only when actually known
- osgk.worktree_identity
- osgk.workspace_identity
- osgk.checkpoint
- osgk.checkpoint_kind
- osgk.control_return_reason

Git/repository, model, token, trace, span, duration, error, tool, and provider
facts should remain in standard namespaces where suitable.

Do not standardize a field merely because it could someday be interesting.
Every retained field should answer a concrete operational, provenance,
optimization, or evidence question.

## Continuous observability

The default useful layer is metadata, not full transcripts.

Projects should be able to aggregate questions such as:

### Resource use

- token use by project, change, roadmap item, model, harness, platform, or
  lifecycle phase;
- cached-token ratio;
- output-token ratio;
- reasoning-token use when exposed;
- session and turn duration;
- model-call and tool-call counts;
- compaction frequency;
- failed-call counts; and
- provider-reported or separately modeled cost.

### Workflow efficiency

- turns and sessions required before a finalized checkpoint;
- planning/execution/review/remediation proportions;
- review-cycle counts;
- authority amendments and target requalifications;
- external-advisor usage;
- evidence-production burden;
- session resumption frequency; and
- time spent in particular agent actions.

### Platform and harness behaviour

- Windows versus Linux latency or failures;
- Codex versus Pi behaviour;
- local versus VPS or managed workspace behaviour;
- placement or session-binding problems;
- authentication failures;
- tool-availability differences; and
- action-specific performance differences.

### Model strategy

- planning versus execution model usage;
- token use by model and reasoning level;
- latency by model and reasoning level;
- remediation burden after different executors;
- reviewer findings correlated with executor context; and
- resource use for comparable categories of work.

These are observational relationships. They do not independently prove causal
model superiority, reliability, or semantic correctness.

## Durable native-session provenance

The existing durable-agent-session-provenance proposal is absorbed into this
feature.

### Ownership boundary

- The harness owns creation and interpretation of its native session.
- Owner/project infrastructure owns archive storage, access, retention,
  deletion, backup, and recovery.
- A thin harness adapter captures supported native identity and, when enabled,
  retains the native source.
- OSGK owns the rule that associates a finalized governed checkpoint with that
  external provenance and exposes the relationship to later authorized agents.

### Final checkpoint lookup

When durable provenance is enabled, one durable external record should map a
finalized governed checkpoint to the precise-enough native session point.

Candidate fields include:

- manifest schema version;
- non-sensitive project/repository discriminator;
- finalized Git commit;
- harness and relevant harness version;
- native session/thread identifier;
- point kind and identifier, such as Pi leaf or Codex turn;
- opaque archive object locator;
- native format/version when known;
- content digest;
- capture result; and
- creation time.

If ordinary telemetry already exposes stable session or turn identity, reuse
that identity. Do not create a second independent identifier.

The external provenance mapping remains authoritative for archive resolution
when a backend trace alone is not sufficient to locate the retained native
source.

### Failure semantics

Optional durable provenance should normally be nonblocking.

If storage is unavailable, export fails, the native source is gone, precise
point identity is unavailable, integrity fails, or the harness is unsupported,
governed work may still complete but must not claim durable provenance.

Where a project explicitly requires provenance as evidence, the failure blocks
an evidence-complete success claim without rewriting or deleting the Git
checkpoint.

Never fabricate a mapping, guess from timestamps, silently downgrade the
requirement, or rewrite history to repair provenance.

## Privacy and content boundaries

### Metadata by default

Ordinary observability should default to low-risk structured metadata:

- identifiers;
- models;
- reasoning level where observable;
- token usage;
- durations;
- tool names;
- result/error classes;
- project and target relationships;
- repository/worktree identity; and
- checkpoint relationships.

### Content is separate

Prompt text, assistant content, repository content, tool arguments, tool
outputs, private paths, environment values, credentials, personal information,
and proprietary data have materially higher risk.

They should not be required for default telemetry.

A project may enable richer diagnostic content under its own privacy and
retention policy, but that choice is not a distributed OSGK default.

### Native archives are sensitive

Native sessions can contain nearly everything visible to the agent. Durable
archival requires least privilege, encrypted transport, appropriate
owner/project isolation, explicit retention/deletion, backup handling, and
integrity verification.

If policy prohibits retention, fail closed for archive creation. Do not weaken
privacy in order to satisfy provenance.

### Git remains selective

Do not commit ordinary telemetry or raw native transcripts to Git.

Only deliberately promoted sanitized evidence belongs in repository history,
through the separate evidence/review standard.

## Backend neutrality

The OSGK contract should work with:

- an OpenTelemetry collector and a general trace/metrics backend;
- an agent-oriented observability backend such as Langfuse or Phoenix;
- project-specific infrastructure;
- local/exported telemetry with no persistent service; or
- another future standards-compatible backend.

OSGK may provide examples or tested adapters. It should not make one backend a
governance dependency.

## Relationship to evidence and testing

Observability is not testing.

Telemetry tells OSGK what happened structurally and operationally. It may
identify a session worth investigating, preserve resource facts, or supply the
identity needed to retrieve native evidence.

The separate standardize-agent-session-evidence-and-review improvement owns:

- when real-agent observation is decision-bearing;
- how planned observation sessions are dispatched;
- how a selected session is frozen and sanitized;
- how repository-readable primary evidence is generated;
- how objective run facts are recorded;
- how the governed agent reviews the evidence;
- how an independent reviewer challenges that assessment; and
- why semantic compliance must not be delegated to a brittle mechanical
  scorer.

The intended dependency is:

    observability/provenance
        |
        | optional preferred source
        v
    evidence promotion
        |
        v
    agent-session evidence and review

The evidence method must remain usable before or without the full observability
substrate.

## Bounded proof before general adoption

Do not implement the whole architecture at once.

A credible initial proof should use:

- one OSGK repository;
- Codex and one second harness, preferably Pi;
- at least two distinct environments where practical;
- metadata-only routine telemetry;
- one governed target;
- stable session/target/repository correlation;
- observable tokens, tool counts, and timings;
- one session producing multiple observable actions;
- at least one finalized checkpoint;
- optional durable native-session capture;
- fresh-agent resolution of the native session from the final commit; and
- one session handed to the separate evidence-promotion method.

The proof should determine whether a later authorized agent can answer, without
manual transcript archaeology:

1. what native session performed the work;
2. which harness, model, reasoning level, platform, and workspace were used;
3. which governed target/workflow the work belonged to;
4. how many turns/model/tool calls occurred;
5. what token and timing totals are supportable;
6. which checkpoint or checkpoints resulted;
7. where the retained native session lives when capture is enabled; and
8. which exact source session can be promoted to review-grade evidence.

## Durable-provenance proof inherited from the superseded proposal

The existing bounded Pi/Codex provenance questions remain material and should
be carried forward:

- multiple commits from one session;
- continued work after a commit;
- resume;
- Pi branch selection and leaf identity;
- Codex turn granularity, including a commit followed by later activity in the
  same turn when observable;
- working-checkpoint amendment before finalization;
- publication of provenance only for the finalized checkpoint;
- fresh-agent lookup by final commit;
- deliberate loss of originating local session state;
- unreachable archive;
- digest mismatch;
- unsupported harness behaviour; and
- confirmation that raw native content and private infrastructure details are
  absent from Git.

A harness result may be supported, contradicted, or inconclusive. Do not add a
larger service merely to repair an unproved basic adapter.

## Evidence and acceptance direction

A later planning artifact should distinguish at least these claims.

### Automated Evidence 1: portable identity correlation

A supported harness run emits enough stable identity to correlate agent
activity with repository, governed target, harness/model/platform, and
resulting checkpoint.

### Automated Evidence 2: trustworthy resource accounting

Token, tool, error, and timing totals reconcile with the authoritative sources
available for the selected harness within stated limitations.

### Automated Evidence 3: backend independence

The OSGK correlation model can be collected or exported without making one
observability backend a distributed dependency.

### Automated Evidence 4: checkpoint-to-session provenance

When enabled, a finalized checkpoint resolves to the retained native session
point through the approved external provenance mechanism.

### Automated Evidence 5: privacy boundary

Default telemetry excludes configured sensitive content, and Git contains no
raw native transcript or private archive locator.

### Automated Evidence 6: evidence-promotion seam

A selected observed session can be identified and handed to the separate
session-evidence process without creating another competing session identity.

### Human Acceptance 1: owner usefulness

The owner can answer materially useful project-management, optimization, or
investigation questions that previously required manual reconstruction.

### Human Acceptance 2: provenance usefulness

A future authorized agent can use a finalized checkpoint to retrieve the
relevant retained native source without timestamps or guesswork.

### Human Acceptance 3: proportionality

Routine observability and optional provenance do not impose unacceptable
latency, maintenance, privacy, infrastructure, or cognitive burden on ordinary
governed work.

## Relationship to the existing durable-agent-session-provenance packet

This proposal is an **enhancement and scope expansion of the existing active
`durable-agent-session-provenance` packet**, not a competing second active
idea and not an archival disposition.

The existing packet's problem was valid; it is not being rejected. The broader
opportunity shows that commit-to-session lookup is naturally one component of
the same identity and correlation substrate used for cross-agent observability.

This packet carries forward its:

- harness ownership boundary;
- finalized-commit lookup model;
- external manifest approach;
- Pi and Codex interface research;
- raw-session privacy and storage model;
- archive integrity requirements;
- failure semantics;
- no-timestamp-guessing rule;
- bounded experiment; and
- caution against prematurely adding Phoenix, Langfuse, or an OSGK-owned
  service solely for provenance.

The intended intake effect is therefore to replace the narrower active packet
with this broader active packet, preserving the predecessor's substantive
research inside the expanded proposal/support brief. This is an improvement
capture enhancement/rename, not a lifecycle adoption or archive disposition.

No independent future roadmap or OpenSpec change should be created for the
narrower identity unless later evidence shows that native provenance must be
delivered independently from this broader architecture.

## Related proposals and roadmap fit

The separate standardize-agent-session-evidence-and-review proposal is a
complementary consumer of this substrate, not part of this proposal's semantic
review responsibility.

Model-evaluation improvements can consume observability/evidence but do not own
the platform.

The active cli-agent-actions roadmap is an important source of real agent
activity and may become an early consumer. This proposal must not silently
become a prerequisite for that roadmap without an explicit roadmap decision.

If implementation requires several sequenced cross-harness outcomes, Roadmap
Develop is likely appropriate. If bounded research shows that only a small
portable metadata contract and provenance adapter are needed, one coherent
change may be sufficient.

## Optional supporting material

- Detailed architecture, inherited provenance research, candidate telemetry
  model, backend comparison, security considerations, and bounded proof:
  [support-brief.md](support-brief.md)
- Precursor research is incorporated into this expanded packet from the
  existing active `durable-agent-session-provenance` proposal.

## Boundaries and limitations

This packet does not authorize:

- telemetry collection;
- OpenTelemetry deployment;
- a collector or backend;
- Langfuse, Phoenix, Grafana, or another service;
- prompt/response capture;
- transcript archival;
- hooks or extensions;
- VPS/storage changes;
- durable provenance implementation;
- evidence promotion;
- model comparison;
- dashboards;
- behavioural canaries;
- roadmap adoption;
- an OpenSpec change; or
- any mutation outside this improvement-capture publication.

It does not require every harness to expose identical native events.

It does not treat observability data as semantic proof or a new source of
Governance authority.

It does not recover hidden reasoning or guarantee deterministic replay.

It does not make estimated token cost equivalent to observed provider billing.

It does not require native-session archival for ordinary governed work.

It does not replace normal Git evidence, lifecycle review, Human Acceptance,
or owner judgment.
