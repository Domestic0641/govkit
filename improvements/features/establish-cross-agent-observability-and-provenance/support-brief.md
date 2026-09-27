# Cross-agent observability and provenance support brief

This brief develops the advisory improvement proposal
[establish-cross-agent-observability-and-provenance](improvement.md). It is not
a specification, implementation plan, service-deployment instruction, or
authority to collect agent telemetry or archive session content.

The proposal deliberately expands and renames the existing active
`durable-agent-session-provenance` opportunity into a broader architecture.
Its substantive research is incorporated here rather than independently
archived or left as a competing active packet.

## Decision question

Can OSGK define one portable observability and provenance substrate that lets
owners understand agent activity across harnesses, models, platforms, governed
targets, and Git checkpoints while retaining optional exact native-session
lookup and avoiding a bespoke OSGK observability service?

The narrower predecessor question was whether a finalized Git checkpoint could
resolve to the exact retained observable Pi or Codex session point. That
remains part of this decision, but the project now also needs cross-session
usage, latency, platform, model, tool, and workflow analysis.

## Architectural principles

### OSGK owns meaning and correlation, not the telemetry backend

Harnesses and providers already expose different combinations of usage,
session, tool, and lifecycle information. Existing observability infrastructure
can collect traces, metrics, logs, or structured events.

OSGK's unique value is the project meaning those systems do not know:

- governed target;
- lifecycle workflow and phase;
- roadmap context;
- repository/worktree/workspace identity;
- checkpoint identity;
- native agent-session relationships;
- control-return context where useful; and
- the relationship between ordinary telemetry and later review-grade evidence.

The distributed kit should standardize that correlation contract while leaving
storage, visualization, retention, and backend selection to the owner/project.

### Observability, provenance, evidence, and review are separate planes

Use four conceptual planes:

    OBSERVATION
      sessions / turns / models / tools / tokens / durations / failures

    PROVENANCE
      repository / workspace / governed target / workflow / Git / native session

    EVIDENCE
      selected sanitized immutable primary session records

    REVIEW
      governed and independent semantic assessment

This improvement owns Observation and Provenance.

The separate `standardize-agent-session-evidence-and-review` proposal owns
Evidence and Review.

The planes share identity but should not collapse into one service.

### Many-to-many relationships are normal

Do not design around one-session-one-commit assumptions.

One native session can:

- create several commits;
- continue after a commit;
- create no commit;
- be resumed later;
- fork or branch;
- spawn subagents;
- switch governed activities; and
- include planning, explanation, review, or operation with no mutation.

One final checkpoint can reflect work from several sessions:

- planner;
- executor;
- reviewer;
- remediation executor;
- external advisor; and
- owner-operated evidence session.

The normalized model must preserve those relationships.

### Routine observability is metadata-first

Project-wide monitoring becomes safer and cheaper if it does not require prompt
or response content.

The default useful signal is structured metadata:

- identity;
- resource use;
- timing;
- tools;
- errors;
- project relationships;
- Git relationships; and
- harness/runtime facts.

Content capture is a separate diagnostic or evidence decision.

### Native provenance remains optional and exact

A trace or dashboard may identify a session without preserving the native source.

When durable provenance is enabled, a future authorized agent should be able to
start with a finalized governed Git checkpoint and resolve the exact retained
observable native session point without timestamps or guesswork.

That narrow requirement from the predecessor proposal remains intact.

## Candidate identity model

A useful logical model is:

    project
      repository
        worktree/workspace
          harness-native session
            agent/subagent
              turn
                model invocation
                tool invocation
          governed activity
            target
            lifecycle/workflow
            checkpoint

These entities need stable relationships, not necessarily globally unique
human-readable names.

### Project and repository

Reuse stable repository/project identity already available from Git or project
configuration where possible.

Do not expose private infrastructure identifiers merely to make dashboards
friendlier.

### Worktree and workspace

OSGK frequently relies on canonical workspace placement. Observability should
be able to distinguish two active worktrees of the same repository without
publishing a private absolute path.

A later design should prove the smallest stable non-sensitive discriminator.

### Native session

Preserve the harness-supported session or thread identity.

If OSGK introduces a governed-run or correlation ID, it remains distinct from
the native session ID rather than pretending all harnesses share one concept.

### Agent and subagent

Record parent/child lineage when supported.

If the governing workflow knows a semantic role such as planner, executor,
reviewer, investigation agent, or external advisor, it may record that role
explicitly.

Do not infer role solely from model name.

### Turn

Use harness-supported turn identity where available.

A turn is not automatically a Git, lifecycle, or evidence unit.

### Governed activity

Connect a span of agent work to OSGK meaning such as target, workflow, roadmap
item, and later checkpoint.

A single session may contain more than one governed activity.

## Candidate telemetry model

Prefer standard semantic conventions for common facts. Add OSGK-specific
attributes only where the project concept is not represented elsewhere.

### Generic facts that should normally remain standard

- trace/session/span identifiers;
- provider and model;
- input/output/cached/reasoning tokens when exposed;
- tool name and result/error status;
- span duration and timestamp;
- platform/host facts where safely represented;
- repository/Git facts where a standard representation exists; and
- service/application identity.

### Candidate OSGK-specific facts

Potential attributes include:

- `osgk.project`
- `osgk.target`
- `osgk.target_kind`
- `osgk.lifecycle_phase`
- `osgk.workflow`
- `osgk.roadmap`
- `osgk.roadmap_item`
- `osgk.harness`
- `osgk.platform`
- `osgk.native_session_id`
- `osgk.root_session_id`
- `osgk.parent_session_id`
- `osgk.subagent_role`, only when actually known
- `osgk.worktree_identity`
- `osgk.workspace_identity`
- `osgk.checkpoint`
- `osgk.checkpoint_kind`
- `osgk.control_return_reason`

Each candidate must earn its place by answering a concrete project question.

Do not create a large semantic taxonomy merely because a dashboard could show it.

### Authority telemetry

Do not emit complete natural-language authority grants by default.

Authority may contain sensitive owner direction and is a normative Governance
record, not routine telemetry.

If aggregate observability later needs a coarse authority state, planning must
prove the minimum safe representation and ensure it does not become a competing
authority source.

## Candidate event relationships

A conceptual session might produce:

    session.start
      harness / model / platform / repository / workspace

    governed.activity.start
      target / lifecycle / workflow / roadmap item

    model call(s)
      usage / duration / provider facts

    tool call(s)
      tool identity / duration / result

    checkpoint.finalized
      Git commit / checkpoint kind

    provenance.capture
      optional archive result / session point

    governed.activity.end
      result / control return

    session.end

This is illustrative.

Do not force every harness to emit the same custom event names when standard
telemetry can express equivalent relationships.

## Cross-project questions the architecture should support

### Resource and budget

Within the accuracy of provider/runtime data:

- input tokens by week or month;
- cached-input share;
- output and reasoning usage;
- usage by model and reasoning level;
- usage by target, roadmap item, lifecycle phase, harness, or platform;
- tool-call counts;
- session and turn duration;
- model/tool latency;
- failed-call counts;
- provider-reported cost when available; and
- separately modeled cost with pricing provenance.

Historical modeled cost should not silently change when current pricing changes.

### Workflow efficiency

Potential questions include:

- How many sessions were needed for one accepted change?
- How many review/correction cycles occurred?
- How much work was planning, execution, review, remediation, advisory, or
  evidence production?
- How often did a frame need amendment or requalification?
- How much time was spent in lifecycle admission or other agent actions?
- How often were sessions resumed, compacted, or abandoned?
- Did a simplification reduce model/tool calls or wall time?

These are descriptive observations. Causal conclusions require appropriately
controlled evidence.

### Platform and harness behaviour

Potential questions include:

- Did Windows sessions show more placement or authentication failures?
- Is one agent action materially slower on one platform?
- Does Pi resumption need more recovery than Codex resumption?
- Which tool families fail most frequently?
- Are local/VPS/managed environments materially different?

Do not report a failure "rate" without a defined denominator and population.

### Model strategy

Potential questions include:

- Which models are actually used for planning, execution, and review?
- How does usage differ by reasoning level?
- How much remediation follows each executor class?
- Does an apparently cheaper executor remain cheaper after review/remediation?
- How much expensive-model usage is thinking versus doing?

These are useful operational correlations, not automatic model rankings.

## Durable native-session provenance

This section carries forward the predecessor proposal's core architecture.

### Why telemetry alone is insufficient

A trace may identify session X as related to commit Y without retaining the
native source required to inspect, resume, branch, or preserve the exact
observable harness record.

Therefore exact native provenance remains an optional complementary capability.

### Ownership boundary

- The harness owns creation and interpretation of the native session.
- Owner/project infrastructure owns archive storage, retention, deletion,
  access control, backup, and recovery.
- A thin harness adapter captures supported native identity and, when enabled,
  retains the native source.
- OSGK owns the checkpoint-to-provenance association contract and the rule for
  later authorized resolution.

### External manifest model

A durable provenance record may need:

- schema version;
- non-sensitive project/repository discriminator;
- finalized Git commit;
- harness and relevant harness version;
- native session/thread identifier;
- native point kind and identifier;
- opaque archive object locator;
- native format/version when known;
- content digest;
- capture result; and
- creation time.

The locator should not expose credentials, hostnames, or private paths in Git.

### One source of truth

Do not establish competing authoritative mappings in commit trailers, Git notes,
custom refs, `evidence.md`, telemetry databases, and a separate provenance
database simultaneously.

A backend may index or display the association. One configured provenance
record owns archive resolution.

### Finalized checkpoints only

A working checkpoint that remains safely amendable has provisional identity.

Create durable commit-to-session provenance only when the checkpoint becomes a
final durable reliance boundary under OSGK checkpoint rules.

A later design may prove a safe provisional association, but it must remain
clearly non-durable.

## Pi-specific inherited research

The predecessor packet identified Pi sessions as JSONL trees with entry and
parent relationships and a selected leaf. Documented session APIs and extension
events make session-plus-leaf provenance plausible.

The bounded proof must still establish:

- which leaf or entry represents a commit created during an active turn;
- how multiple commits from one turn are represented;
- how resumed sessions are associated;
- how branch/tree navigation changes the selected native point; and
- whether archival plus supported re-opening remains valid after local state is
  removed.

Do not flatten Pi's tree semantics into a generic "turn" if that loses fidelity.

## Codex-specific inherited research

The predecessor packet identified supported Codex session/thread and turn
identity surfaces while noting that transcript internals are not a stable API.

The bounded proof must still establish:

- whether a turn ID is precise enough when a commit occurs partway through a
  turn and later activity continues;
- whether a finer supported item/event identity is needed;
- how thread/session-root distinctions should be preserved;
- what can be resumed from supported stored-thread state;
- what archival can preserve after local machine loss; and
- which data can be retained without turning a private rollout schema into an
  OSGK contract.

Do not compensate for unsupported native identity by guessing from timestamps.

## Archive, transfer, integrity, and failure semantics

The predecessor proposal's small-storage architecture remains a valid first
proof for native provenance.

A project-controlled filesystem reached through authenticated transfer may be
sufficient initially. A later backend may use object storage or another service
if real scale or access needs justify it.

The adapter should compute and retain its own cryptographic digest.

Default optional behaviour:

| Condition | Default result |
| --- | --- |
| Archive unavailable | Governed work may finish; report no durable provenance |
| Native source missing | Report capture unavailable; do not guess |
| Native point imprecise | Mark unsupported/inconclusive |
| Digest mismatch | Reject retrieved object |
| Harness unsupported | Continue without optional provenance |
| Policy prohibits content | Do not archive |

Where a project explicitly requires provenance as evidence, the same failures
block an evidence-complete success claim but do not erase or rewrite the Git
checkpoint.

## Privacy and security

Native sessions can reproduce nearly everything visible to the agent.

Any archive policy must address:

- least-privilege write/read access;
- encrypted transport;
- storage/backup encryption where the threat model requires it;
- owner/project isolation;
- retention and deletion;
- backup expiry;
- integrity verification;
- incident response for accidentally retained secrets; and
- refusal when policy prohibits retention.

Observability ingestion can also multiply sensitive data across collectors,
databases, caches, exports, and backups.

That is why metadata-first telemetry and selective content promotion should be
the default architecture.

## Backend options

### OpenTelemetry-compatible collection

A standards-compatible transport is attractive because it avoids coupling OSGK
to one backend and can carry traces, metrics, logs, and GenAI-oriented
attributes where supported.

The later change should requalify current semantic conventions and harness
support rather than freezing 2026 provider details into the improvement packet.

### Phoenix

Phoenix can provide normalized traces, sessions, visualization, and
programmatic analysis. It may be useful if repeated real use demonstrates a
need for trace inspection or evaluation.

It should not become mandatory merely to solve checkpoint lookup.

### Langfuse

Langfuse provides agent-oriented traces, observations, sessions, usage/cost
tracking, filtering, replay, and evaluation. It may be a strong backend
candidate for a project-wide observability deployment.

It is still an implementation choice, not an OSGK contract.

### Grafana/Tempo/Prometheus or equivalent

A project already operating a general observability stack may prefer to reuse
it.

The OSGK contract should remain compatible with such a choice.

### No persistent backend

A smaller project may only export structured telemetry locally or retain
periodic summaries.

That should remain valid if it satisfies the owner's actual needs.

## Relationship to the separate evidence standard

This improvement should expose a stable seam from an observed session to its
native source identity and objective run facts.

The evidence standard then performs the expensive/sensitive work:

    select decision-bearing session
      -> locate native source
      -> freeze exact cutoff
      -> sanitize
      -> create canonical JSONL
      -> create archival + readable projections
      -> integrity manifest
      -> governed review
      -> independent review when required

The evidence method must not depend on one telemetry backend.

Conversely, ordinary observability should never need to generate full review
artifacts for every session.

## Bounded proof contract

A first implementation proof should remain deliberately small.

### Decision

Determine whether one portable OSGK correlation contract plus narrow Codex/Pi
integration can support useful cross-agent observability and exact optional
checkpoint-to-native-session provenance without requiring a custom OSGK
service.

### Support

The proof supports further work if:

- both selected harnesses expose stable-enough session identity;
- project/repository/target correlation is preserved;
- token/tool/timing facts reconcile with their available authoritative sources;
- at least one finalized checkpoint correlates to the originating session;
- native provenance can resolve the exact retained source for supported cases;
- normal telemetry does not require prompt/response publication; and
- the same session identity can be handed to the separate evidence-promotion
  method.

### Contradiction

Narrow or reject the approach if:

- stable identity requires parsing undocumented transcript internals;
- cross-harness normalization hides material semantics;
- routine telemetry materially slows ordinary work;
- useful project queries require invasive content capture;
- the provenance association depends on timestamp guessing;
- privacy boundaries cannot be made acceptable; or
- a backend becomes an undeclared mandatory service.

### Scenario set

At minimum:

1. one governed Codex session;
2. one governed Pi session;
3. multiple agent turns;
4. model/tool/usage/timing capture;
5. one session producing multiple commits;
6. continued activity after a commit;
7. one resumed session;
8. Pi branch/leaf selection;
9. a Codex same-turn commit/continued-activity case if supported;
10. amendment of a working checkpoint before finalization;
11. final checkpoint correlation;
12. fresh-agent native-session resolution by final commit;
13. deliberate loss of local source state;
14. unavailable archive;
15. integrity mismatch; and
16. inspection proving that Git contains no raw session or sensitive locator.

Each harness result may be supported, contradicted, or inconclusive.

Do not add a larger observability service merely to rescue an inconclusive
native adapter.

## Evidence and acceptance shape for a later plan

Potential stable obligations:

### Automated Evidence: identity correlation

A supported run can correlate session, repository, governed target, runtime
context, and finalized checkpoint.

### Automated Evidence: resource accounting

Usage, tool, error, and timing facts reconcile with the selected harness's
available authoritative source within stated limitations.

### Automated Evidence: backend neutrality

The OSGK identity/correlation data can be exported or collected without one
mandatory observability product.

### Automated Evidence: native provenance

A final checkpoint resolves to the precise retained native session point under
the supported harness conditions.

### Automated Evidence: privacy

Routine metadata excludes configured content/sensitive fields, and raw native
sessions remain outside Git.

### Automated Evidence: evidence-promotion seam

The selected session can be handed to the separate evidence pipeline without
creating a competing identity.

### Human Acceptance: usefulness

The owner can answer at least one real project-management, optimization, or
investigation question that was materially difficult before.

### Human Acceptance: recoverability

A future authorized agent can use a final checkpoint to retrieve useful native
source evidence without timestamps or local source state.

### Human Acceptance: proportionality

The capability does not impose unacceptable setup, maintenance, latency,
privacy, or infrastructure burden.

## Portfolio relationship to the predecessor proposal

The predecessor `durable-agent-session-provenance` packet is not rejected or
archived by this capture.

This intake treats the broader proposal as an **enhancement/rename of that one
active identity**. Its validated research and architecture are incorporated
here, and the narrower active path is replaced by the expanded active packet on
this intake branch.

The expanded observability/provenance proposal becomes the one active owner of:

- commit-to-native-session association;
- Pi/Codex provenance research;
- the external manifest concept;
- archive/integrity/privacy semantics;
- the bounded native-provenance proof; and
- the broader cross-agent telemetry/correlation opportunity.

This replacement does not adopt the proposal into a roadmap or change and does
not constitute an archive/disposition decision under the owning lifecycle. It
only avoids two competing active improvement identities for one combined
opportunity.

## Likely sequencing if a roadmap is later justified

Illustrative only:

1. define portable identity/correlation contract;
2. integrate Codex metadata/session identity;
3. integrate Pi metadata/session identity;
4. correlate finalized Git checkpoints;
5. prove durable native-session provenance;
6. expose evidence-promotion seam;
7. prove cross-agent operational queries;
8. add optional behavioural canaries only if repeated value is demonstrated.

Stop earlier if the owner value is satisfied without the later items.

## Stop conditions

Stop or narrow the design if:

- supported harness interfaces cannot expose stable-enough identities;
- useful telemetry requires invasive prompt/content capture;
- cross-agent normalization loses important truth;
- adapter maintenance exceeds demonstrated owner value;
- privacy risk cannot be bounded;
- the backend becomes a mandatory service;
- native provenance requires brittle parsing of unstable private formats;
- instrumentation materially slows ordinary agent work; or
- ordinary repository/session evidence answers the important question more
  cheaply.

The existence of telemetry infrastructure is not evidence that every possible
signal should be collected.
