# Durable agent session provenance support brief

This brief preserves the research and architecture reasoning behind the
advisory [improvement proposal](improvement.md). It is not a specification,
plan, implementation decision, infrastructure instruction, or authority to
collect agent sessions.

External sources were inspected on 2026-09-07. Upstream behavior may change;
future planning must requalify the versions and supported interfaces it will
use.

## Decision question

Can OSGK let a future authorized agent start with a governed Git checkpoint
and retrieve the exact retained observable Pi or Codex session state behind
it, while keeping raw sessions out of Git and avoiding a custom storage or
observability platform?

The decision is not whether agent telemetry is generally useful. It is whether
one narrow provenance association adds enough value beyond repository evidence
to justify an optional integration seam.

## What reconstruction can and cannot mean

The useful retained state may include native prompts, visible assistant
messages, tool requests and results, command output, persisted summaries,
model or harness metadata, and the native branch, entry, turn, or item
identifiers actually stored by the harness.

Reconstruction does not mean recovering hidden chain-of-thought,
provider-side transient state, unavailable tool state, sampling randomness,
deleted external resources, or an exact deterministic replay. A digest can
show that a retrieved archive matches the bytes originally recorded by the
adapter; it cannot prove that the harness captured every real-world condition
or that all archived content is true.

## Current OSGK seam

The canonical Operations checkpoint procedure already binds a governed run to
its workflow, target, session label, immutable base, expected tree, final Git
checkpoint, and predecessor or successor links. After execution begins,
`evidence.md` owns actual proof and later lifecycle results. Support records
are explicitly not transcripts or a parallel state system.

That architecture supports two conclusions:

1. The native archive belongs outside the repository under owner or project
   infrastructure.
2. The per-commit association should have one machine-readable owner rather
   than be copied into evidence, commit messages, notes, custom refs, and a
   database.

A future OSGK rule can invoke the adapter after checkpoint identity becomes
final and report success or failure in the ordinary handoff. The external
manifest remains the durable association. A project-level resolver profile is
enough for a later authorized agent to query it by commit.

## Pi interface assessment

Pi documentation describes native sessions as JSONL files. The header includes
a session UUID, timestamp, and working directory. Later entries have IDs and
parent IDs, producing a tree with one current leaf. The documented
SessionManager can:

- open a stored path or continue a recent session;
- return the session ID, file, directory, header, entries, leaf, branch, and
  tree;
- move to an earlier entry or create a branched session; and
- rebuild the current context from the selected branch.

Pi extensions can observe session start, switch, fork, tree navigation,
compaction, agent completion, and shutdown. A configurable session directory
and supported selection of a session file or ID make ordinary archival and
later opening plausible.

These are strong ingredients for an adapter, but they do not alone prove the
checkpoint boundary. If a Git commit is created by a tool during an active
agent turn, the adapter must establish whether the correct identifier is the
leaf before the tool call, the tool result entry, the later settled leaf, or
another supported entry. Multiple commits inside one turn also need distinct
points or an explicit limitation.

Primary sources:

- [Pi session file format and SessionManager API](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/docs/session.md)
- [Pi extension lifecycle and session events](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/docs/extensions.md)
- [Pi coding-agent CLI and native session options](https://github.com/badlogic/pi-mono/blob/main/packages/coding-agent/README.md)

Repository evidence currently includes a Pi 0.84.4 compatibility journey and
local Pi reports 0.84.4. That version observation qualifies this investigation
only; it is not a future compatibility floor.

## Codex interface assessment

Official OpenAI Hooks documentation currently defines common hook fields for
the Codex session ID, transcript path, working directory, event name, and
model. Turn-scoped events add a Codex turn ID. The documented events include
session start and end, user-prompt submission, tool use, compaction, stop,
interrupt, and subagent lifecycle. This is a supported place to export stable
identity without parsing transcript contents.

The same documentation warns that `transcript_path` is a convenience and that
the transcript format is not a stable hooks interface. A native snapshot may
still preserve source evidence, but OSGK must not define meaning by parsing an
undocumented rollout schema.

The app-server protocol provides a stronger supported retrieval surface for a
client that uses it. It can start, read, resume, and fork threads, list stored
turns, and return thread, session-root, and turn identities. A fork may name a
`lastTurnId`. Official documentation distinguishes a live session-tree root
from a forked thread ID, so an adapter must preserve rather than flatten that
difference.

Two limitations remain material:

- A commit can occur partway through a Codex turn, so a turn ID may not locate
  the precise observable point when later tool calls occur in the same turn.
  The experiment must determine whether a supported item, tool-use, or event
  identifier is necessary and available.
- Supported resume acts on a stored thread ID. The inspected documentation
  does not establish importing an arbitrary copied rollout into a new Codex
  installation. Native archival therefore preserves source evidence, while
  native resumption after machine loss remains unproved.

Primary OpenAI sources:

- [Codex Hooks](https://learn.chatgpt.com/docs/hooks)
- [Codex App Server](https://learn.chatgpt.com/docs/app-server)
- [Codex CLI](https://learn.chatgpt.com/docs/codex/cli)
- [Codex environment variables](https://learn.chatgpt.com/docs/config-file/environment-variables)

Local Codex reports version 0.153.4. That observation does not establish which
documented features every Codex surface or future version supports.

## Smallest architecture comparison

### A. Native archive and tiny manifest

```text
supported harness identity + native session
                  |
                  v
       owner/project VPS filesystem
          native object + digest
                  |
                  v
        one commit-keyed manifest
```

This is the recommended first surface. A plain filesystem and authenticated
transfer can retain the native source after the originating machine is lost.
The manifest closes the one gap that backup leaves: exact lookup from final
Git commit to harness session point.

The archive object should be opaque and immutable for the recorded digest. A
live session can continue after a commit, but later growth must not make the
meaning of the selected point ambiguous. The implementation experiment should
compare a content-addressed checkpoint snapshot with one safely append-only
native object plus a stable point ID; choose the cheaper approach only if it
preserves exact retrieval.

### B. Native archive plus Phoenix

OpenTelemetry represents operations as traces made of spans with IDs,
attributes, events, status, and parent relationships. OpenInference supplies
LLM-oriented semantic attributes such as `session.id`. Phoenix accepts OTLP,
groups traces into sessions, and offers programmatic and visual analysis.

Phoenix can be self-hosted with a persistent SQLite volume for a small
deployment or PostgreSQL for larger production use. It also supports access
controls and retention policies. Those capabilities become useful when owners
need repeated cross-session search, trace visualization, evaluations, or
normalized queries.

They do not improve the fidelity of the native source and are not required to
resolve an exact commit key. Instrumentation also makes a second sensitive
copy whose omissions and schema differ from the harness-native record.
Phoenix should therefore be an optional derived index reconsidered only after
the filesystem experiment demonstrates repeated search or visualization
burden.

Primary sources:

- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- [OpenTelemetry baggage and its security limitations](https://opentelemetry.io/docs/concepts/signals/baggage/)
- [OpenInference semantic conventions](https://github.com/Arize-ai/openinference/blob/main/spec/semantic_conventions.md)
- [Phoenix session grouping](https://arize.com/docs/phoenix/tracing/how-to-tracing/setup-tracing/setup-sessions)
- [Phoenix self-hosting](https://arize.com/docs/phoenix/self-hosting/deploying-phoenix)
- [Phoenix authentication](https://arize.com/docs/phoenix/deployment/authentication)
- [Phoenix retention](https://arize.com/docs/phoenix/settings/data-retention)

### C. Richer observability platform

Langfuse provides traces, observations, sessions, filtering, replay,
annotations, and evaluations. Its current self-hosted architecture includes
web and worker applications plus PostgreSQL, ClickHouse, Redis or Valkey, and
S3-compatible blob storage. Those dependencies may be justified for a broader
LLM observability program but not for one commit-to-object lookup.

Primary sources:

- [Langfuse sessions](https://langfuse.com/docs/observability/features/sessions)
- [Langfuse observability data model](https://langfuse.com/docs/observability/data-model)
- [Langfuse self-hosted architecture](https://langfuse.com/self-hosting)

No materially better platform was found that changes the minimum result. A
broader market survey would not resolve the remaining harness-identity
questions.

### D. Bespoke OSGK service

A custom service could centralize ingestion and lookup, but it would also need
authentication, authorization, storage, indexing, schema migration, retention,
deletion, backup, recovery, monitoring, and its own security lifecycle. Option
A supplies the required capability without those owners. Reject this option
unless a later demonstrated access or query need cannot be met through
ordinary files and a small manifest.

## Git mechanism assessment

### Commit messages and trailers

A trailer can record a session ID or opaque locator known before commit, but
the commit cannot contain its own resulting hash. It would also expose
provenance in every clone and would have to be rewritten when an amendable
working checkpoint changes. A session ID alone does not select a point.

Trailers may become a derived convenience if a later retrieval problem proves
their value. They should not own the mapping.

### Git notes and custom refs

Notes can be attached after a commit exists, and custom refs can carry an
external mapping. Both require explicit fetch, push, authorization,
synchronization, and loss or conflict handling outside normal branch history.
They solve no problem that the external manifest does not already solve.

### Committed manifests

A committed per-session manifest risks sensitive locators, creates repository
churn, and cannot naturally bind the commit containing it to its own hash. A
later commit containing the mapping would make lookup depend on locating a
successor and would duplicate external ownership.

### External commit index

The external manifest is the preferred source. It is written after checkpoint
identity is final, can preserve multiple checkpoints from one session, can
represent missing or refused capture without raw content, and remains under
the same infrastructure authority as the archive.

## Transfer, integrity, and access

Ordinary SSH/SFTP is sufficient for the first proof. Each environment should
use a dedicated credential limited to the intended archive namespace. Future
agents receive read access only when authorized. Server-side filesystem
permissions and owner/project directories provide the initial isolation
boundary; a larger multi-tenant authorization service is not justified.

`rclone` may simplify transfer from local machines and other VPSs. Its SFTP
documentation states that SFTP itself does not provide checksums. Remote hash
support depends on permitted shell access and compatible remote commands.
Therefore the adapter should calculate and store its own digest rather than
assume transport verification. If `rclone` is allowed remote shell access, its
shell type and command boundary must be configured deliberately.

Primary source:

- [rclone SFTP backend and checksum behavior](https://rclone.org/sftp/)

An HTTPS or API upload surface is unnecessary until an environment cannot use
authenticated file transfer or access policy requires it. Credentials,
hostnames, private paths, and raw locators remain outside Git.

## Privacy, retention, and duplication

Native sessions may reproduce nearly everything visible to the agent. The
archive policy must address:

- least-privilege write and read access;
- encrypted transport and, where the threat model requires it, encrypted disk
  or backup storage;
- separation between owners or projects;
- refusal or redaction before upload when policy prohibits retention;
- explicit retention and deletion, including backup expiry;
- integrity verification on retrieval; and
- incident handling for accidentally archived secrets.

Redacting the only native copy may reduce evidentiary fidelity. The owner must
choose between refusing the archive, retaining an access-restricted native
source, or producing a separately identified sanitized derivative. A sanitized
derivative must never be represented as the untouched native record.

OpenTelemetry or observability ingestion can multiply sensitive content across
collectors, databases, caches, object stores, exports, and backups. That is an
additional privacy cost, not a neutral lookup convenience.

## Failure semantics

| Condition | Default optional behavior | Explicit stronger evidence policy |
| --- | --- | --- |
| Store unreachable or transfer fails | Finish governed work; report no durable provenance | Do not claim evidence-complete success; preserve the commit |
| Native source disappeared | Record capture unavailable without guessing | Stop the evidence claim and require owner recovery or waiver |
| Precise point cannot be established | Record imprecise/unsupported; do not use timestamps | Fail the provenance requirement |
| Digest mismatch | Reject retrieved object | Fail closed pending owner-operated recovery |
| Unsupported harness | Continue without provenance | Fail qualification before claiming required capture |
| Policy prohibits content | Do not archive | Fail closed for capture; never override policy |

Failure must not cause automatic deletion, history rewriting, fabricated
mapping, or silent downgrade. A commit can exist while the workflow honestly
reports that optional session provenance is absent.

## Bounded experiment contract

The experiment should freeze these claims before results are known:

- **Decision:** whether a tiny common provenance contract and two narrow
  adapters are sufficient, or whether the opportunity should be narrowed or
  rejected.
- **Claim:** a fresh authorized agent can use a final Git commit and configured
  resolver to retrieve the exact retained observable Pi or Codex session point
  without timestamps or local source state.
- **Support:** both harnesses return supported session and precise-enough point
  identities; the archive digest verifies; raw session content is absent from
  Git.
- **Contradiction:** either harness cannot identify the applicable point,
  retrieval depends on transcript-schema parsing or timestamps, the archive
  cannot survive local loss, or the minimal security boundary is inadequate.
- **Inconclusive:** the proof exercises only session identity, only one commit,
  or no amendment/resume/local-loss case.
- **Stop:** do not add Phoenix, Langfuse, a service, or broader harness support
  merely to repair an unproved basic adapter.

The smallest scenario set is:

1. one governed Pi run and one governed Codex run;
2. multiple commits from one session;
3. continued session activity after a commit;
4. a resumed session;
5. a Pi tree branch and selected leaf;
6. a Codex commit followed by more work in the same turn, if supported;
7. an OSGK working commit amended through same-run review or correction;
8. publication of provenance only for the resulting final checkpoint;
9. retrieval by a fresh agent using only that commit and the resolver;
10. deletion of the originating local session directory;
11. unreachable archive and digest mismatch; and
12. inspection proving that Git contains no native transcript or sensitive
    infrastructure detail.

The result should report each harness as supported within tested conditions,
contradicted, or inconclusive. Feasibility alone does not prove useful value.
Before general adoption, one real retrospective, recovery, or review-gap
investigation should show that the native record materially improved the
future agent's work beyond existing repository evidence.

## Reconsideration conditions

Reconsider Phoenix or another normalized index only when repeated real use
shows that file-and-manifest retrieval is insufficient because owners need
cross-session search, filtering, visualization, evaluation, or collaborative
annotation.

Reconsider a richer service only when ordinary authenticated transfer or file
access cannot meet a demonstrated environment, scale, or authorization need.

Reconsider the common contract when Pi leaf semantics or Codex turn semantics
cannot express the selected checkpoint without hiding a material harness
difference. Preserve harness-specific point kinds rather than invent a false
universal checkpoint abstraction.

Reconsider roadmap placement only after the harness proof and a real-use value
signal. This proposal is not currently a dependency of the active CLI roadmap
or governed Git-lineage packet.
