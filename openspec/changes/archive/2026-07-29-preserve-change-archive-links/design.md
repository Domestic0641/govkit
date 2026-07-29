## Context

Upstream OpenSpec Archive moves an active change directory to
`openspec/changes/archive/YYYY-MM-DD-<name>/` without rewriting its contents.
That behavior correctly preserves change-local relative links because their
sources and targets move together. It does not preserve a relative link whose
target remains outside the moved tree: the archived source is one level
deeper, so the unchanged destination resolves somewhere else.

The archive commit for `add-change-delivery-actions` is direct evidence. Its
proposal and research record each contain two links to `roadmaps/`. Before the
move, `../../../roadmaps/...` reached the repository root. After the move, the
same text reaches `openspec/roadmaps/...`, which does not exist. The intended
targets still exist and `../../../../roadmaps/...` reaches them.

This is a standalone change with no roadmap relationship. It is planned while
`improve-feedback-routing-and-records` remains pending, but must not execute
until that change has passed review, acceptance, completion, and archive. Both
changes may alter completion and shared operational guidance.

## Goals / Non-Goals

**Goals:**

- Preserve repository-local Markdown link intent across change archive moves.
- Keep upstream Archive as the owner of the move.
- Make link effects visible and exact before mutation.
- Stop before archive when a repository-local destination is unresolved,
  ambiguous, or unauthorized.
- Verify the archived tree and report any post-move failure as a recoverable
  partial state.
- Repair the four known historical roadmap references under completion
  authority without rewriting other historical content.

**Non-Goals:**

- No custom Archive implementation or edit to generated `.codex/skills/`.
- No repository-wide archive rewrite or general broken-link cleanup.
- No link database, crawler service, Markdown renderer, or new runtime
  dependency.
- No change to external URLs, fragment-only links, image contents, link text,
  titles, or inline HTML. Markdown image destinations remain in scope when
  they use the supported inline or reference-definition forms.
- No strategic roadmap change or roadmap archive behavior.
- No implementation before `improve-feedback-routing-and-records` completes.

## Decisions

### Preserve destinations, not path strings

Completion will inventory every Markdown link and image destination under the
selected active change before archive, including inline destinations and
reference definitions. It classifies each destination as:

- a repository-local relative path;
- a fragment-only reference;
- an external or protocol-relative URL;
- a root-relative destination; or
- unsupported or ambiguous syntax, including a repository path embedded only
  in inline HTML.

Only repository-local relative paths are candidates for rewriting. Root-relative
destinations and inline HTML remain outside the rewrite contract; if either is
ambiguous or would become invalid because of the move, completion stops and
names the unsupported destination rather than guessing. URL-encoded path
segments are resolved as repository paths while their query or fragment
suffixes, optional angle-bracket wrapping, and link titles remain intact.

Each inventory entry records:

- the source file and literal destination;
- whether the target is inside or outside the moving change tree;
- the resolved pre-archive target;
- the source and target locations expected after archive;
- the planned post-archive destination text; and
- any query or fragment suffix that must remain attached.

For a target inside the change tree, both source and target map to their
corresponding archived locations. The link is changed only when needed to
resolve to that relocated target. For an outbound target, the target stays in
place and completion computes the relative destination from the archived
source location. This defines preservation by target identity rather than by
keeping the same number of `../` segments.

External URLs, protocol-relative URLs, and fragment-only references do not
represent repository-local path relationships and remain unchanged.

**Alternative considered:** Add one `../` to every relative link. Rejected
because it would break change-local links whose source and target move
together, and it would mishandle nested source files and non-file destinations.

### Plan rewrites before the move and apply them after upstream Archive

Completion resolves the archive destination, link inventory, and exact
post-archive rewrites before any mutation. Pre-archive unresolved links,
ambiguous destinations, destination collisions, or missing authority stop the
operation.

After those guards pass, completion invokes the installed upstream Archive
workflow unchanged. It then applies the precomputed link rewrites at the
archived paths and verifies the complete inventory. An overlap is unsafe only
when the operations standard finds that action-owned and concurrent edits or
proof dependencies cannot be separated reliably. This ordering avoids
temporarily making the active plan point from its old location using
post-archive paths.

If Archive succeeds but a rewrite or final link check fails, completion keeps
the archived state, records every successful and failed effect, and requests
only the bounded recovery needed. It does not move the change back
destructively or claim success.

**Alternative considered:** Rewrite active files before invoking Archive.
Rejected because an Archive failure would leave the still-active change with
destinations calculated for a location it never reached.

### Keep the wrapper delta smaller than upstream Archive

The generated `openspec-archive-change` integration continues to discover the
change, check artifacts and tasks, assess spec synchronization, create the
archive destination, and move the tree. `change-complete` adds only:

- the pre-archive link inventory and guard;
- calculation of post-archive repository-local destinations;
- application and verification of the exact archived rewrites;
- evidence and recoverable-failure reporting; and
- any separately authorized completion-owned link correction.

No upstream behavior is copied into a helper or custom move command. The
current upstream instructions are re-read during execution and review because
their behavior is version-sensitive.

### Repair historical records only during completion

Archived change records belong to `change-complete`, not to planning or
execution. The four known repairs therefore are not delivery tasks and are not
made while implementing the reusable behavior.

After this change has passed independent review and human acceptance,
completion receives these four exact project-owned link effects:

- In
  `openspec/changes/archive/2026-07-26-add-change-delivery-actions/proposal.md`,
  replace
  `../../../roadmaps/openspec-governance-kit-v1-roadmap.md` with
  `../../../../roadmaps/openspec-governance-kit-v1-roadmap.md`.
- In the same proposal, replace
  `../../../roadmaps/openspec-governance-kit-v1-brief.md` with
  `../../../../roadmaps/openspec-governance-kit-v1-brief.md`.
- In
  `openspec/changes/archive/2026-07-26-add-change-delivery-actions/research.md`,
  replace
  `../../../roadmaps/openspec-governance-kit-v1-roadmap.md` with
  `../../../../roadmaps/openspec-governance-kit-v1-roadmap.md`.
- In the same research record, replace
  `../../../roadmaps/openspec-governance-kit-v1-brief.md` with
  `../../../../roadmaps/openspec-governance-kit-v1-brief.md`.

Completion preserves link text, prose, decisions, labels, timestamps, and all
other historical content.

Completion verifies that all four replacements resolve to the canonical
roadmap or support brief and includes only those lines in the historical
repair diff. Discovery of another broken historical link is reported outside
this repair set rather than silently added.

**Alternative considered:** Repair the archived records during execution.
Rejected because that would bypass their lifecycle owner and mix reusable
implementation with completion-owned historical mutation.

### Requalify the accepted predecessor baseline before implementation

Execution begins only after `improve-feedback-routing-and-records` is accepted
and archived. It re-reads the resulting completion specification, lifecycle
skill, documentation and operations standards, evidence conventions, archive
evidence, current upstream Archive instructions, and Git state.

If that accepted result changes labels, canonical ownership, link rules,
checkpoint procedure, or completion behavior in a way that makes this plan
materially inaccurate, execution stops and routes the plan through
`change-update`. Ordinary wording or path adjustments that preserve this
outcome follow the accepted baseline without expanding scope.

## Documentation Plan

### Archive link-preservation procedure

- **Audience and lasting need:** Agents completing changes need to preserve
  repository-local destinations safely while composing upstream Archive.
- **Document and location:** `.agents/skills/change-complete/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** The accepted `change-completion` requirement and
  the directly related documentation move rule.
- **Proof:** Exercise the representative archive fixture, failure paths, and
  upstream responsibility comparison in Automated Evidence 1, Automated
  Evidence 2, and Automated Evidence 4.

### General move relationship rule

- **Audience and lasting need:** Agents moving durable documents need to know
  that both inbound and outbound relative links can be affected.
- **Document and location:**
  `.openspec-kit/standards/documentation.md`.
- **Action:** `UPDATE` only as needed to make the existing documentation
  neighborhood and move guidance explicitly cover outbound relative links.
- **References to update:** `change-complete` links to the canonical rule; no
  copied procedure in guides or maps.
- **Proof:** The final standard states the general relationship once, and the
  completion skill contains only archive-specific procedure.

### Observable completion behavior

- **Audience and lasting need:** Maintainers and reviewers need an accepted,
  testable contract for archive link guards, preservation, validation, and
  partial failure.
- **Document and location:**
  `openspec/specs/change-completion/spec.md`.
- **Action:** `UPDATE` through this change's delta specification.
- **References to update:** Completion skill and execution evidence.
- **Proof:** Strict OpenSpec validation and scenario-to-task/evidence mapping.

### Four historical delivery links

- **Audience and lasting need:** Maintainers tracing the delivery change need
  its roadmap and support-brief references to resolve after archive.
- **Document and location:**
  `openspec/changes/archive/2026-07-26-add-change-delivery-actions/proposal.md`
  and `research.md`.
- **Action:** `UPDATE` during authorized completion only.
- **References to update:** None; destination identity remains unchanged.
- **Proof:** Automated Evidence 3 plus the exact completion-owned diff and
  post-repair link resolution.

### Generated upstream integration and project indexes

- **Audience and lasting need:** Maintainers need the existing distinction
  between generated integration, reusable kit workflows, and lifecycle
  records.
- **Document and location:** `.codex/skills/openspec-archive-change/SKILL.md`,
  `README.md`, `docs/README.md`, and `docs/documentation-map.md`.
- **Action:** `NONE`.
- **Reason:** No owner, location, purpose, or entry point changes. These files
  are evidence dependencies only.

## Risks / Trade-offs

- **Markdown destinations can use inline, reference, image, encoded, titled,
  query, or fragment forms.** Use a Markdown-aware inventory for the supported
  forms, preserve formatting and suffixes, and stop on unsupported ambiguous
  syntax instead of relying on a broad text replacement.
- **A broad scan could turn into archive cleanup.** Inspect the selected change
  tree for the current archive and validate archived history read-only, but
  mutate only the current archive rewrites and four named historical links.
- **Post-move validation can fail after Archive succeeds.** Precompute every
  known effect, then use the existing recoverable partial-failure contract
  rather than destructive rollback.
- **The predecessor may change completion conventions.** Gate execution on its
  accepted archive and requalify before editing shared surfaces.
- **Instruction-only behavior can drift from upstream.** Re-read the installed
  upstream Archive instructions during execution and review, and keep the
  local delta explicit and small.

## Migration Plan

1. Wait for `improve-feedback-routing-and-records` to pass review, acceptance,
   completion, and archive.
2. Requalify the accepted completion, documentation, operations, evidence, and
   upstream Archive baseline; use `change-update` if the plan becomes
   materially inaccurate.
3. Add the accepted completion requirement and update only the canonical
   standard and completion procedure needed to implement it.
4. Exercise target preservation, guarded failure, exact historical repair
   resolution, upstream composition, strict validation, and distribution
   boundaries; record results in `evidence.md`.
5. After fresh independent review and human acceptance, use
   `change-complete preserve-change-archive-links` to synchronize the
   requirement, archive this change with link preservation, repair the four
   named historical links, validate the final state, and checkpoint the exact
   completion-owned paths.

Execution rollback is an ordinary Git revert of the implementation checkpoint.
If completion partially fails after archive, preserve the archived state and
follow the bounded recovery recorded by completion; do not move it back
destructively.

## Open Questions

None. The owner selected a standalone change sequenced after
`improve-feedback-routing-and-records`, and the observed archive commit and
current ownership contracts determine the preservation and repair approach.
