# Execution evidence

## Approval and scope

- **Approval:** The owner invoked `change-execute` for the sole active change,
  `preserve-change-archive-links`.
- **Mode and roadmap:** Change-driven execution; no roadmap item.
- **Starting checkpoint:** `main` at
  `6ddd1f0045c72855611840598d4e44151afe50b4`, with a clean index, worktree,
  and untracked set.
- **Execution-owned paths:** `.openspec-kit/standards/documentation.md`,
  `.agents/skills/change-complete/SKILL.md`, this task ledger, and this
  evidence record.
- **Excluded effects:** Accepted-spec synchronization, archive, roadmap work,
  generated `.codex/skills/` integration, project indexes, the four historical
  archived-link repairs, push, publication, deployment, and destructive
  recovery.

## Qualification and implementation

- `openspec.cmd list --json` identified this as the only active change.
- The archived predecessor `improve-feedback-routing-and-records` records a
  passing independent review, Human Acceptance 1 and 2, synchronized accepted
  specifications, and archive at
  `openspec/changes/archive/2026-07-29-improve-feedback-routing-and-records/`.
  Its completion result establishes the required baseline.
- The current generated `openspec-archive-change` integration was compared
  with the wrapper. It still owns artifact checks, task status, delta-sync
  assessment, archive destination, and the move. The updated completion skill
  adds only preflight link inventory, post-move rewrites and verification,
  evidence, and recoverable partial-failure handling.
- The documentation standard now states the general move rule once: preserve
  both inbound and outbound repository-local targets. The completion skill
  contains the archive-specific procedure and does not create a new guide,
  map, index entry, or copied upstream procedure.
- The procedure inventories supported inline and reference-style links and
  images; records source, literal destination, classification, target mapping,
  rewrite, and suffix; leaves external, protocol-relative, and fragment-only
  destinations unchanged; and stops before mutation for unresolved, ambiguous,
  unauthorized, colliding, affected unsupported, or inseparable effects.
- The procedure directs an agent to preserve an archived partial state after a
  successful upstream move followed by a rewrite or validation failure. It
  explicitly forbids a destructive move-back or a false completion claim.

## Automated Evidence 1: Archive preserves repository-local link targets

- **Result:** Passed using a temporary, upstream-archived fixture at
  `C:\tmp\archive-link-fixture-complete`.
- **Fixture and command:** `openspec.cmd init
  C:\tmp\archive-link-fixture-complete --tools none`,
  `openspec.cmd new change fixture --json`, and
  `openspec.cmd archive fixture --yes --json` created and archived the
  smallest real OpenSpec change fixture. It contains nested inline and
  reference-style link and image destinations, an encoded outbound path,
  angle brackets, titles, query and fragment suffixes, a fragment-only
  reference, and an external URL.
- **Classifications:** The outbound inline and reference destinations are
  repository-local; the local and nested destinations are internal; the
  fragment-only reference and external URL are unchanged classes. The fixture
  demonstrates the unchanged upstream move leaves outbound destinations one
  directory short, while internal destinations move with their sources.
- **Observation:** Rewriting only the four archived outbound destination texts
  from `../../../roadmaps/...` to `../../../../roadmaps/...` preserved the
  encoded path, angle brackets, titles, query, and fragment. Focused path
  resolution confirmed the two outbound destinations resolve to
  `C:\tmp\archive-link-fixture-complete\roadmaps\target file.md`; the local and nested
  destinations resolve inside the archived fixture tree.
- **Unsupported inputs:** The fixture included root-relative and inline-HTML
  destinations before the upstream archive move. Their text remained unchanged
  after the move, exercising the procedure's stop-class handling rather than
  attempting an unauthorized rewrite.
- **Limitation:** This is a representative workflow fixture, not a general
  Markdown parser conformance suite. Root-relative and inline-HTML forms are
  intentionally stop-classified rather than rewritten.

## Automated Evidence 2: Archive link failures remain guarded and recoverable

- **Result:** Passed static failure-path exercise.
- **Observation:** The pre-mutation procedure requires an unresolved
  repository-local target, ambiguous or unauthorized rewrite, archive-path
  collision, affected root-relative or inline-HTML syntax, or inseparable
  operational overlap to stop before any synchronization, archive, roadmap,
  or link mutation. A simulated post-move failure instead leaves the upstream
  archive at its archived path and requires the failed rewrite, intended
  target, and bounded recovery to be recorded.
- **Limitation:** The fixture archive itself succeeded; no destructive
  rollback was attempted because the required behavior is to preserve the
  archived state.

## Automated Evidence 3: The four historical repairs are exact

- **Result:** Passed read-only resolution check.
- **Observation:** In both
  `openspec/changes/archive/2026-07-26-add-change-delivery-actions/proposal.md`
  and `research.md`, the two current `../../../roadmaps/...` destinations
  resolve under nonexistent `openspec/roadmaps/`. The two planned
  `../../../../roadmaps/...` replacements resolve to the canonical roadmap and
  support brief under `roadmaps/`.
- **Boundary:** Neither archived record was edited. The completion procedure
  may make only the four proposal-authorized replacements after this change
  independently passes review and receives human acceptance.

## Automated Evidence 4: Completion composes upstream Archive

- **Result:** Passed.
- **Observation:** The delivered wrapper delegates archive discovery and move
  mechanics to the unchanged generated integration. Its added link-preservation
  steps match the delta requirement, documentation move rule, and distribution
  boundary. `.codex/skills/openspec-archive-change/` was not changed.
- **Limitation:** The installed upstream version reports `1.0` and was
  exercised at the current CLI version; future upstream changes require the
  prescribed re-check before completion work.

## Fresh-reader check

- **Reader task:** A context-isolated, read-only reader assessed the updated
  move guidance and the completion skill's archive-link and partial-failure
  passages as an agent completing a change.
- **Result:** The reader found the purpose, action, next step, and safety
  boundary clear. It recommended explicitly naming the actor and adding a
  short scan sequence. Both in-scope recommendations were applied: the skill
  now begins with “As the completing agent” and “inventory, classify, resolve,
  then mutate only when every affected target is proven.”
- **Limitations:** The reader assessed only the supplied passages and direct
  context. It did not assess repository-wide terminology or workflow
  correctness.

## Validation

- **Commands:** `openspec.cmd validate preserve-change-archive-links --strict`,
  `openspec.cmd validate --all --strict`, focused fixture and historical-link
  path-resolution checks, and `git diff --check`.
- **Result:** The named change is valid; all 10 current OpenSpec items passed;
  every focused repository-local target resolved after its planned rewrite;
  `git diff --check` passed.
- **Review status:** Pending fresh independent `change-review`.
- **Human acceptance:** Pending Human Acceptance 1 after that review.
