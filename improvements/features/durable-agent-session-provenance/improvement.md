# Associate governed Git checkpoints with durable agent sessions

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Associate governed Git checkpoints with durable agent sessions
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit preserves substantial repository and workflow provenance,
including governed-run identity, target, immutable baseline, Git checkpoints,
session labels, lineage, and later-agent evidence. A later authorized agent can
usually reconstruct what changed and why, but cannot necessarily locate the
native Pi or Codex session state that produced one checkpoint.

This affects owners and maintainers investigating defects, review gaps,
agent behavior, or recovery after an originating environment is lost. Native
harness sessions may contain useful observable evidence such as prompts, tool
interactions, command output, compaction state, and branch or turn identity.
They do not expose hidden reasoning, provider-side transient state, model
randomness, or every condition needed to replay an execution exactly.

The desired outcome is:

> An owner may opt into durable native-session capture outside Git, and a
> future authorized agent can use a finalized governed Git checkpoint to
> retrieve the exact retained observable Pi or Codex session point associated
> with it.

The repository must not become a transcript archive, and distributed OSGK
must remain neutral by default.

## Current understanding and evidence

Current Operations already records the run, workflow, target, review baseline,
session label, immutable base, expected working or final tree, checkpoint
message, and predecessor or successor links. It keeps durable evidence with
its existing owner and rejects transcripts, hidden state, and universal
registries. That provides a natural seam for one optional provenance rule; it
does not justify making OSGK own session storage or observability.

Native storage plus ordinary backup preserves evidence, but it does not by
itself provide deterministic lookup from a Git commit to the applicable native
session point. Session identity alone is also insufficient when one session
produces several commits, continues after a commit, or contains branches.

Pi currently has the clearer native boundary. Its documented JSONL sessions
form trees through entry `id` and `parentId` values. Its SessionManager exposes
the persisted file, session ID, current leaf, entries, branch, and tree, while
extensions can observe session and agent lifecycle events. These interfaces
make session-plus-leaf provenance plausible. A bounded experiment must still
establish which leaf is correct when a commit occurs within an active turn.

Current official Codex documentation gives hooks a session ID, transcript
path, model, and working directory, with a turn ID on turn-scoped events. It
also states that the transcript format is not a stable hooks interface. The
Codex app-server supports stored-thread reads and resume, identifies thread and
session roots, lists turns, and can fork through a named turn. Supported IDs
and event boundaries should therefore be authoritative; a copied transcript
may be retained as native source evidence without making its internal schema a
Governance Kit contract. The available documentation does not establish that
an arbitrarily relocated rollout can be resumed, and a turn ID may be too
coarse for a commit made partway through a turn.

External research and detailed source limitations are preserved in
[support-brief.md](support-brief.md). This evidence establishes a credible
thin integration seam, not outcome value or implementation readiness.

## Exploration, ideas, and options

The smallest-complete challenge produced these credible choices:

1. **Use native storage and backup with no OSGK change.** This protects the
   source record but leaves commit-to-session-point lookup implicit and prone
   to timestamp matching or guesswork.
2. **Add a native archive and tiny external manifest.** An owner- or
   project-operated store retains native evidence and one machine-readable
   record maps a finalized Git commit to the harness session point and archive
   object. This closes the observed gap with ordinary infrastructure.
3. **Add Phoenix through OpenTelemetry and OpenInference.** Phoenix can group,
   query, and visualize normalized traces and sessions. It creates another
   sensitive representation and adds a service that exact commit lookup does
   not need.
4. **Use a richer observability platform such as Langfuse.** Session replay,
   filtering, and evaluation may help a larger observability program, but its
   service and storage dependencies are disproportionate to this opportunity.
5. **Build an OSGK session service.** This would make OSGK own storage,
   authentication, indexing, retention, backup, and recovery without evidence
   that existing infrastructure is insufficient.

Git trailers, notes, custom refs, and committed session manifests were also
considered. Trailers and committed manifests cannot naturally include the
hash of the commit containing them, and amendment makes provisional hashes
brittle. Notes and custom refs add synchronization and publication behavior.
All four would duplicate the external manifest if treated as another source
of truth.

## Recommendation and likely value

Capture option 2 as the smallest credible architecture, then prove it before
general implementation.

### Keep one narrow ownership boundary

- The harness owns creation and interpretation of its native session.
- Owner or project infrastructure owns archive storage, access, isolation,
  retention, deletion, backups, and recovery.
- A thin Pi or Codex adapter copies native evidence and publishes stable
  provenance through supported harness interfaces.
- OSGK owns only the rule that associates a finalized governed checkpoint
  with that external provenance and tells a later authorized agent how to
  resolve it.

OSGK should not own universal telemetry, transcript storage, a database,
session registry, observability service, provider logging, backup
infrastructure, or retention policy.

### Use a final commit as the lookup key

When durable capture is enabled, one external manifest is the durable source
of the commit-to-session association. The Git commit identifies the record;
project or owner configuration identifies the resolver. A conceptual record
contains only the fields proved necessary by the experiment:

- manifest schema version;
- a non-sensitive repository or project discriminator;
- final Git commit;
- harness and relevant harness version;
- native session or thread ID;
- point kind and identifier, such as a Pi leaf or Codex turn;
- opaque archive object locator;
- native-record format or version when known;
- content digest; and
- capture result and creation time.

Do not standardize a finer Codex item identifier or any optional field until
the bounded experiment shows it is needed and supported.

Record only finalized durable checkpoints. A working commit that remains safe
to amend has provisional identity and should not create a durable mapping. If
checkpoint policy preserves a working checkpoint as an immutable review or
reliance boundary, it becomes eligible once that identity is final. This keeps
the provenance correct through same-run amendment and consolidated-successor
behavior.

### Keep configuration smaller than a policy taxonomy

Distributed OSGK should leave capture disabled. An owner or project may select
one durable provenance profile outside the repository transcript boundary.
The profile supplies the resolver and adapter configuration. A separate
project evidence policy may require capture for a particular environment; a
three-state universal OSGK setting is not justified yet.

Ordinary durable capture should be nonblocking. If storage is unavailable,
export fails, the source disappears, point identity is imprecise, integrity
fails, the adapter is unsupported, or policy prohibits archiving, governed
work may finish but must not claim durable session provenance. Where a project
explicitly requires this evidence, failure prevents an evidence-complete
success claim; it does not erase an existing commit or authorize history
rewriting. Policy-prohibited material fails closed for archive creation.

### Use ordinary secure storage first

The initial archive should be a project- or owner-controlled VPS filesystem
reached through SSH/SFTP, optionally using `rclone` as a transfer convenience.
Use restrictive filesystem permissions, isolated project or owner namespaces,
dedicated least-privilege credentials, encrypted transport, explicit
retention and backup, and an independently recorded cryptographic digest.
Storage or backup encryption should follow the owner's threat model rather
than require a custom security platform.

Raw sessions can contain prompts, repository content, commands, output,
private paths, credentials, personal information, proprietary material, and
external tool responses. The adapter must minimize metadata, avoid placing
credentials or private infrastructure details in Git, and refuse material
that policy prohibits archiving. A normalized trace creates another sensitive
copy and needs its own later justification.

### Run one bounded proof before planning a general capability

A later separately authorized experiment should cover one Pi run and one
Codex run, multiple commits from one session, continued work after a commit,
resume, Pi branch selection, Codex turn granularity, working-commit amendment,
fresh-agent retrieval by final Git commit, deliberate loss of local sessions,
unavailable storage, integrity failure, and confirmation that Git contains no
raw transcript.

The result is supported only if a fresh agent can retrieve the exact retained
observable session branch or turn associated with the selected commit without
timestamps or guesswork. An inconclusive harness result should narrow or
reject that adapter rather than trigger a larger service.

This capability could materially shorten future provenance investigations and
environment-loss recovery. Actual owner value remains a hypothesis until a
real retrospective, recovery, or review-gap investigation uses the retrieved
record.

## Related proposals and roadmap fit

The active
[`governed-change-git-lineage`](../../archive/2026-09-15-governed-change-git-lineage/improvement.md)
packet and completed Item 7 of the archived
[`deterministic-governance-action-packets`](../../../roadmaps/archive/2026-09-12-deterministic-governance-action-packets/roadmap.md)
roadmap are complementary. They address durable Git lineage, reviewed
checkpoint identity, and isolated change work. They do not own native harness
archives or commit-to-session lookup, so enhancing that packet would combine
two independently deferrable outcomes.

Archived evidence-led development, experiment, and Pi-compatibility work
supports proportional evidence, harness qualification, and external evidence
ownership. It does not establish demand for session archival or make this
proposal a prerequisite for the current CLI roadmap.

The active [`cli-agent-actions`](../../../roadmaps/cli-agent-actions/roadmap.md)
roadmap keeps durable external session archival outside its live frame-continuity
objective. No current roadmap adoption is recommended. Roadmap Develop or Change
Initiate becomes credible only after both initial harnesses expose a supported
precise-enough point, retrieval survives local-state loss, privacy and failure
semantics are acceptable, and a real investigation demonstrates useful value.
If the work then requires several sequenced outcomes, use Roadmap Develop;
otherwise one coherent standalone change may be sufficient.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, architecture, alternatives, security, and experiment:
  [support-brief.md](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This packet does not authorize a roadmap, OpenSpec change, adapter, hook,
service, tracing deployment, VPS change, data collection, archive operation,
push, pull request, or implementation.

It does not claim recovery of hidden reasoning or unavailable internal state,
exact replay of nondeterministic execution, stable parsing of Codex rollout
JSONL, or supported Codex resumption from an arbitrary archived file. Pi leaf
timing and Codex within-turn identity remain empirical questions.

No raw session, credential, private path, owner hostname, sensitive archive
locator, or proprietary content belongs in this repository. Future planning
must retain the ordinary evidence/privacy architecture and use one external
manifest as the source of truth rather than duplicate provenance across Git
mechanisms.
