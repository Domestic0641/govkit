## Context

See `proposal.md` for the outcome and evidence basis. The current CLI has a
read-only Plan Review qualification report backed by a manifest and structured
suppliers, but no general semantic-action definition or live frame transport.
Governance begins continuity from visible conversation state and durable
records. Codex 0.153.4 runs through Paseo 0.8.0 in the owner's daily path; the
installed Codex thread metadata accepts Git fields but no arbitrary frame
object. Pi 0.84.4 exposes richer extension persistence, but changing the daily
harness is not justified by the planning probe.

The probe established one narrower fact: a permission-restricted local record
could be read and updated by separate CLI processes across two actual owner
messages under matching Codex-thread and Paseo-agent bindings. Agent invocation,
current-input interpretation, response placement, resume, compaction, and fork
remain semantic or delivery obligations to prove during execution.

## Goals / Non-Goals

**Goals:**

- Deliver one complete Codex-through-Paseo, agent-invoked frame-confirmation
  path whose definitions and records are inspectable.
- Keep one semantic frame contract across live session continuity and governed
  commit snapshots while giving those representations different lifetimes and
  provenance.
- Reuse canonical Governance and the minimum neutral observation substrate.
- Make failure, recovery, unsupported adoption, and reconsideration explicit.

**Non-Goals:**

- Automatic host enforcement, a Pi or Paseo extension, or simultaneous
  multi-harness support.
- A daemon, database, global cache, event ledger, transcript parser or archive,
  generic invalidation engine, workflow graph, or arbitrary action runtime.
- Migration of all rule bodies, modes, Question/Feedback/Direction semantics,
  lifecycle actions, or the preserved Initiate-to-Review plan.

## Decisions

### 1. Use a shared core with one file-backed Codex/Paseo adapter

The core owns schemas, YAML loading, supplier/rule resolution, result
validation, checkpoint association, and footer rendering. The first adapter
owns only session identity, local storage, revision control, and the invocation
inputs exposed to the agent.

Store records under the repository's Git common directory in an OSGK runtime
subdirectory, partitioned by a digest of canonical worktree path, Codex thread,
and Paseo agent. This keeps conversational state untracked and prevents another
worktree from inheriting it unless an explicit adoption operation validates and
rebinds the record. Use user-only directory and file permissions. Store no raw
prompt or transcript; retain only an agent-supplied bounded input reference or
digest and the structured determination needed for continuity.

Alternatives: Codex thread metadata is rejected because its installed schema
has no arbitrary state field. Pi-native persistence is deferred because it
changes the selected everyday harness. A Paseo plugin or Codex hook could make
invocation more automatic, but neither route was locally proved and each adds a
new installed/trusted integration surface.

Reconsider when agent invocation or footer placement repeatedly fails in real
use, session isolation proves inadequate, or a native host API can provide the
same route with less ongoing burden. Reconsideration returns through plan
review; it does not silently add another adapter.

### 2. Use one versioned envelope with explicit semantic partitions

The envelope contains:

- binding and revision metadata;
- a governed frame: target, active action, authority, qualified relationships,
  and validity dependencies;
- observation references and qualification provenance;
- a semantic result identifying inherited and requalified determinations,
  contradictions, and candidate versus admitted action; and
- session status: outstanding decisions, blockers, recommended next action,
  and control-return reason.

Relationships use explicit `unknown`, `absent`, or qualified identities. Null
does not carry both meanings. Authority includes current scope, later
preauthorization, retained gates, exclusions, conditions, pauses, revocations,
and exact evidence references. Schema validity confirms shape only. Updates use
compare-and-swap revision semantics and preserve exact previous state on
failure.

Alternatives: one flat record is rejected because it promotes temporary status
into authority. Separate continuation permission is rejected because later
permission already belongs in authority. Storing semantic conclusions in the
fact catalog is rejected because suppliers cannot prove their truth.

### 3. Make YAML an assembly contract rather than a workflow language

One `governance.confirm-frame` definition names the input/result schema,
admitted fact definitions, canonical Governance rule reference, context order,
permitted read-only session effects, and failure route. The loader accepts a
small safe YAML subset and resolves only registered identities and
project-contained canonical paths. It provides no arbitrary commands,
conditions, templating language, routing graph, or dynamic imports.

The initial fact set is limited to repository/common-directory identity,
canonical worktree identity, branch and HEAD, worktree changes, Codex/Paseo
runtime and session bindings, current-input reference, and the latest verified
frame-snapshot association when present. Existing neutral suppliers are reused
where their derivation fits; the existing Plan Review report remains unchanged.

The canonical instruction unit is the current Governance confirmation and
routing contract resolved by stable source identity. The generated bundle
includes full source content or a supported exact file reference that the model
actually reads; execution evidence must distinguish complete source resolution
from model-context delivery.

### 4. Separate live records from commit snapshots

The durable snapshot path is `.osgk/governed-frame.yaml`, a project-owned path
outside `.openspec-kit/` distribution. Before an authorized checkpoint, the
agent supplies the frame that governed the pending effects. Code validates the
snapshot and relevant bindings; the existing workflow creates the scoped
commit; code then records or verifies an association between the new commit and
the snapshot blob without attempting to write the new commit SHA into its own
tree.

The association uses an untracked, Git-common-directory record keyed by commit
and snapshot blob plus a stable commit trailer produced by the governed
checkpoint. The trailer is an observable marker, not semantic authentication.
Verification requires both the expected trailer and exact blob relationship;
review and owner acceptance remain separate records. Ordinary commits that
inherit the file without that relationship are reported as unverified.

Alternatives: self-naming the commit is impossible without a successor commit.
Git notes or a new ref create separate synchronization and publication
lifecycles. Per-change snapshots conflict with the owner's root-owned frame
decision. A commit per conversational update would checkpoint incomplete work.

### 5. Render, then require explicit agent placement

The renderer consumes a validated current frame, freshly observed workspace
state, and agent-supplied disposition. It checks contradictions, renders the
canonical field order and status distinctions, and returns exact text plus
input identities. The action instructions require the supported agent to place
that text at the end of its assistant response.

This claim is deliberately narrower than automatic display. A host hook or TUI
status line is not an assistant response. Human Acceptance observes the actual
Paseo client. Repeated omission is evidence that the design fails its burden
objective, not a documentation issue to waive casually.

### 6. Preserve installed-project ownership

New runtime code, schemas, YAML, and user guidance live inside the distributable
`.openspec-kit/` payload, with the `osgk` launchers composing the accepted
updater rather than replacing it. The distribution manifest, generated views,
and relevant installer/updater tests change coherently. Installation creates no
global hooks, Pi extensions, credentials, telemetry, or project frame snapshot.
The project-root snapshot is created only by an authorized governed checkpoint.

## Risks / Trade-offs

- **Agent invocation remains fallible** → Make invocation and exact response
  placement part of the supported contract and real-use acceptance; stop for
  redesign if burden remains high.
- **Thread or agent identifiers may be absent outside Paseo** → Fail with an
  unsupported-adapter diagnostic; do not fall back to a shared worktree file.
- **Runtime files can outlive their useful authority** → Require current-input
  semantic confirmation, revision and binding checks, explicit adoption, and
  changed-Git reconciliation before reliance.
- **Dirty work may not match the last durable snapshot** → Preserve the dirty
  observation and require reconstruction or stop; never let a commit snapshot
  erase uncommitted history.
- **Commit trailers can be copied** → Treat them only as one checked binding and
  retain semantic provenance, independent review, and acceptance separately.
- **Canonical Governance content may be large** → Verify the exact bounded
  source and actual model delivery; do not replace it with an incomplete local
  paraphrase merely to reduce size.
- **Qualification tests could become a second conformance suite** → Add focused
  cases to the existing governance-qualification and project test inventory,
  reuse established temporary-Git setup, and keep genuine semantic behavior in
  bounded real use rather than a scorer.

## Migration Plan

1. Add the contracts, action definition, neutral facts, storage adapter,
   checkpoint association, renderer, CLI dispatch, and focused tests behind the
   single explicit action; existing workflows retain direct entry.
2. Update canonical Governance and thin consumers only where needed to describe
   result reuse and the supported invocation duty.
3. Update distribution, installation, and owner documentation without enabling
   hooks or creating session state during installation.
4. Exercise the focused mechanics, then one genuine governed source-repository
   sequence through the current Codex/Paseo client. Record supported,
   contradicted, and inconclusive observations separately.
5. Roll back by removing the new explicit action and adapter files before any
   later roadmap item depends on them. Existing direct workflows remain the
   safe fallback throughout.

## Documentation Plan

- Update `.openspec-kit/README.md` and the project documentation map with the
  supported action, everyday entry, lifetime, recovery, and limitations.
- Add one focused runtime/action reference under `.openspec-kit/docs/`; keep
  canonical authority and routing meaning linked to Governance.
- Update generated fact documentation only through its existing generator and
  record new stable IDs and freshness limits there.
- Update installation and upgrade guidance only if owners must understand new
  distributed files or local runtime cleanup; do not document unimplemented
  hooks or multi-harness behavior.
- Update `docs/testing.md` and the executable test inventory only if the existing
  governance-qualification group's purpose, apparatus, or trigger materially
  changes.
- Keep feasibility results and execution observations in this change's normal
  proposal, design, and later `evidence.md`; create no separate research product
  or transcript archive.
