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

## Independent review

- **Reviewed checkpoint:** `9610544bfb12bafa18655bff5defbac0e3906960`.
- **Upstream Verify — completeness:** Passed. All 18 tasks are complete, the
  one added requirement is present in the delivered completion procedure, and
  the execution evidence covers all four planned automated checks.
- **Upstream Verify — correctness:** Passed. The procedure covers all seven
  specified scenarios: outbound and internal target mapping, unchanged
  non-repository destinations, affected unsupported syntax, unresolved
  pre-archive destinations, post-move failure, and exact historical repair.
  Independent path resolution reproduced the representative fixture results
  and confirmed the four current historical links fail while their exact
  proposed replacements resolve.
- **Upstream Verify — coherence:** Passed. The change keeps synchronization,
  archive destination, and move mechanics with the installed upstream skills.
  The generated `.codex/skills/openspec-archive-change/` integration is
  unchanged, and the implementation checkpoint contains only the four
  execution-owned paths.
- **Standards assessment:** Architecture, coding, change-boundary,
  documentation placement, operations, failure recovery, distribution, and
  Git-scope checks passed. Strict validation passed for the named change and
  all 10 current OpenSpec items, and the implementation checkpoint passes
  `git diff --check`.
- **Documentation audit:** The rewritten move rule serves maintainers who move
  durable documents; its purpose and required target-preservation action are
  clear, and it points to the archive-specific skill instead of copying that
  procedure. The new completion passage serves the completing agent; it names
  the actor, gives the inventory-to-mutation sequence, defines each necessary
  destination class, states every stop and recovery boundary before action,
  and leaves upstream lifecycle mechanics with their canonical owners. The
  passages are concise, correctly placed, discoverable through existing
  workflow routing, and need no new guide, map, or index entry.
- **Finding:** Blocking
  [Review Finding 1](findings.md#review-finding-1-evidence-labels-do-not-use-the-required-stable-form)
  records that the proposal uses `AE-1` through `AE-4` and `HA-1` rather than
  the full stable labels required by the testing and evidence standard. The
  evidence file uses the full labels, so the plan and result do not share the
  mandatory identifiers.
- **Overall result:** Failed independent review because of Review Finding 1.
  The implementation behavior itself passed; a planning-only `change-update`
  must reconcile the evidence and acceptance labels before fresh review.
- **Limitations:** This is an instruction-driven workflow rather than an
  executable parser. Review independently inspected the complete procedure,
  the real upstream-archived fixture, the current upstream Archive
  instructions, and path-resolution results; it did not claim general
  Markdown parser conformance.
- **Human acceptance readiness:** Not ready. Do not request or record Human
  Acceptance 1 until the blocking finding is corrected and freshly reviewed.

## Planning correction for Review Finding 1

- **Authority:** The owner instructed, “fix the headings and walk me through
  the acceptance needed.”
- **Disposition:** Plan-only correction embedded in review.
- **Correction:** `proposal.md` now uses the full stable headings `Automated
  Evidence 1` through `Automated Evidence 4` and `Human Acceptance 1`.
  `design.md` and `tasks.md` use the same full references.
- **Outcome boundary:** The evidence claims, expected results, acceptance
  observation, requirement, implementation, scope, risk, and documentation
  plan are unchanged. No implementation file was edited.
- **Concurrent work:** Unrelated modifications appeared in the roadmap and
  support brief after the clean starting check. Both target files remain at
  their existing paths, so the edits do not affect stable-label reconciliation
  or the reviewed link-target identity claim. The concurrent work was
  separately checkpointed at `c232d887dc50d2573177a288e3e2a4747b31067c`
  and is not part of this update.
- **Review status:** Pending fresh independent re-check of Review Finding 1 and
  the requirements, paths, validation, and acceptance readiness affected by
  the correction.

## Fresh independent re-review

- **Reviewed correction checkpoint:**
  `eca4d41d1becba14e661f531cd8ac31e344a9394`.
- **Scope:** Review Finding 1, the stable-label mapping across proposal,
  design, tasks, and evidence, and the requirement, implementation, validation,
  and acceptance readiness that the correction could affect.
- **Result:** Passed. The proposal headings are `Automated Evidence 1` through
  `Automated Evidence 4` and `Human Acceptance 1`; design, tasks, and evidence
  use the same identifiers; no shorthand label remains in the corrected
  planning artifacts.
- **Unchanged surface:** The change-completion delta, completion skill,
  documentation standard, four evidence claims, acceptance observation,
  implementation behavior, scope, and risk are unchanged from execution
  checkpoint `9610544bfb12bafa18655bff5defbac0e3906960`. The prior passing
  completeness, correctness, coherence, standards, documentation, and
  path-resolution assessments remain valid.
- **Validation:** `openspec.cmd validate preserve-change-archive-links
  --strict` passed; `openspec.cmd validate --all --strict` passed all 10
  current items; focused label searches found all five full proposal headings
  and no shorthand labels; `git diff --check` passed.
- **Finding disposition:** Review Finding 1 is resolved.
- **Overall result:** Passed independent review. No blocking findings remain.
- **Human acceptance readiness:** Human Acceptance 1 is ready for the owner's
  explicit result and overall satisfaction decision.

## Human Acceptance 1: The archive link plan is understandable and safe

- **Actor and date:** Owner, 2026-07-29.
- **Observation presented:** The owner reviewed the combined preview covering
  the archive destination; outbound, internal, external, fragment-only, and
  unsupported link behavior; the four exact historical repairs; and
  recoverable post-move failure.
- **Expected result:** The owner can identify what moves, which links change,
  where each link leads afterward, and what happens if validation fails
  without calculating relative path depth.
- **Owner response:** “ok accepted.”
- **Result:** Passed.
- **Overall satisfaction:** Satisfied.
- **Limitation:** Acceptance confirms the reviewed plan and evidence; the
  actual synchronized archive, rewrites, historical repairs, and final
  validation remain completion work.
- **Completion authorization:** Not inferred from acceptance. Completion and
  archive require a separate `change-complete preserve-change-archive-links`
  invocation.

## Completion — specification synchronization and archive preflight

- **Authority:** The owner invoked `change-complete
  preserve-change-archive-links` after the recorded passing independent review
  and Human Acceptance 1.
- **Specification update:** Added the accepted `Change archive preserves
  repository-local link targets` requirement and all seven scenarios from this
  change's delta to `openspec/specs/change-completion/spec.md`. No existing
  requirement was modified, removed, renamed, or migrated.
- **Archive destination:**
  `openspec/changes/archive/2026-07-29-preserve-change-archive-links/` did
  not exist before mutation and is the resolved upstream Archive destination.
- **Link inventory:** The selected active tree has one supported Markdown
  destination: `evidence.md` links to
  `findings.md#review-finding-1-evidence-labels-do-not-use-the-required-stable-form`.
  It is fragment-only, so it remains unchanged. The archived source maps to
  `openspec/changes/archive/2026-07-29-preserve-change-archive-links/evidence.md`
  and its target maps to the matching archived `findings.md`; no rewrite is
  planned. No inline images, reference definitions, repository-local paths,
  root-relative destinations, external URLs, protocol-relative URLs, or inline
  HTML destinations were found.
- **Historical repair preflight:** The two links in each authorized archived
  delivery record currently resolve under nonexistent `openspec/roadmaps/`.
  The four precomputed `../../../../roadmaps/...` replacements resolve to the
  existing canonical roadmap and support brief. Only these four destinations
  are planned for repair.
- **Guard result:** Passed. The worktree was clean, no archive collision or
  inseparable overlap was present, and no repository-local destination was
  unresolved or ambiguous.
- **First Archive attempt:** `openspec.cmd archive
  preserve-change-archive-links --yes --json` stopped before moving the
  change with `archive_spec_update_failed`: its built-in sync saw the already
  added requirement. The accepted-spec update remains in place; no archive or
  link mutation occurred. The bounded recovery is to invoke the same upstream
  Archive command with its documented `--skip-specs` option, then run strict
  validation separately.

## Completion — archive and authorized historical repairs

- **Archive:** `openspec.cmd archive preserve-change-archive-links --yes
  --skip-specs --json` moved the active change to
  `openspec/changes/archive/2026-07-29-preserve-change-archive-links/`.
  `--skip-specs` was necessary because this completion had already applied and
  verified the delta; the upstream command remained the owner of destination
  selection and the move.
- **Archived inventory result:** The fragment-only link in archived
  `evidence.md` still names the corresponding archived `findings.md` fragment,
  so no current-change rewrite was needed. The complete inventory therefore
  resolves to the intended archived target.
- **Historical repairs:** Rewrote only the four authorized destinations in
  `openspec/changes/archive/2026-07-26-add-change-delivery-actions/proposal.md`
  and `research.md` from `../../../roadmaps/...` to
  `../../../../roadmaps/...`. Each now resolves to the existing canonical
  roadmap or support brief; no other historical content changed.
- **Roadmap effect:** None. This is a change-driven completion with no roadmap
  item.

## Completion — final validation

- **Commands:** `openspec.cmd validate --all --strict`; focused archived-tree
  existence and fragment-target checks; focused resolution of all four
  historical `../../../../roadmaps/...` destinations; `git diff --check`; and
  review of the completion-owned diff.
- **Result:** Passed. All nine current OpenSpec items passed strict validation;
  the active change no longer exists and the archived tree exists at its
  declared path; the fragment-only destination reaches the archived
  `findings.md`; all four repaired historical destinations reach their
  canonical existing roadmap or support-brief targets; and `git diff --check`
  reported no whitespace errors.
- **Limitations:** This completion has no repository-local relative-path
  rewrite in its own archived tree because its only destination is
  fragment-only. The representative fixture evidence remains the proof for
  outbound and encoded-path rewrite behavior.

## Completion — checkpoint

- **Result:** The completion-owned specification update, archived change,
  four authorized historical-link repairs, and this evidence record were
  reviewed and checkpointed together with the message `complete: archive
  preserve change archive links`. The concurrent roadmap edit and the active
  `add-toolkit-installation` change remained unstaged and are unrelated to
  this completion.
- **Post-checkpoint repository-wide validation limitation:** A concurrent,
  untracked `add-toolkit-installation` change appeared after this completion's
  focused validation. `openspec.cmd validate --all --strict` then passed all
  nine accepted specifications but failed that unrelated incomplete change
  because it has no delta specification. The completed archive, its accepted
  specification, focused link checks, and `git diff --check` remain passing;
  this completion did not edit or absorb the new change.
