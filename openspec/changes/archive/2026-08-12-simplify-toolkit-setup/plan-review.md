# Plan Review — simplify-toolkit-setup

## Preflight

- **Entry:** Automatic handoff from Change Initiate working commit
  `1b8789d44e182476d8a23b54987dc5d26736a4d8`, tree
  `0ddb61e242ce617b135eeead048a3160236f34ab`, immutable run base
  `ef447f27d07ce101e7870cc0c5f9527cb15f3c44`.
- **Target:** Complete standalone `spec-driven` plan for
  `simplify-toolkit-setup`; no active roadmap applies. The owner confirmed the
  clone-and-run protected meaning, accepted packaging losses, and planning →
  checkpoint → automatic Plan Review sequence by replying `agree. approve` on
  2026-08-12.
- **Scope:** New coverage. This is the first review of a replacement source
  trust boundary, retired portable release interface, retained target engine,
  two changed accepted capabilities, documentation migration, proof, and human
  acceptance.
- **Rigor/mode:** Deep challenge; automatic new Plan Review therefore used one
  isolated read-only Stage 1 composed with read-only OpenSpec Explore.
- **Profile:** `stage-1-reviewer`; Codex Producer
  `gpt-5.6-sol`/medium resolved by the current-config helper; selected and
  requested reviewer `gpt-5.6-sol`/high. The host did not independently expose
  actual model/reasoning inside the returned packet. No override or fallback.
- **Admission:** Exact OpenSpec 1.8.0 preflight passed with healthy Doctor,
  package-owned `spec-driven` schema/templates, complete Status paths, five
  `MODIFIED` deltas, strict validation, archive scenario-title applicability,
  clean working tree, and no `skip_specs` marker.
- **Evidence dependencies:** Accepted toolkit installation/upgrade specs,
  current coordinator/packer/Toolkit Sync/package surfaces, distribution and
  release-evidence contracts, focused bootstrap/documentation/release tests,
  and the archived packaging rationale. The current full clone contains v1
  predecessor `a893484a8bb4a88b427b722dde9ab64fd0b5aa12` as an ancestor of
  `HEAD`.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: Evidence obligations lack stable identities

- **Finding:** Proposal labels do not use the required stable numbered form,
  while tasks invent `Automated Evidence 1–4` and no numbered Human Acceptance
  identity exists.
- **Assessment:** Verified plan defect affecting evidence traceability,
  acceptance preview, review, and completion.
- **Disposition/class/route:** `accept`; exact `plan correction`. Number and
  reuse four Automated Evidence labels and one Human Acceptance label across
  proposal, tasks, and later evidence.

### Review Finding 2: No-argument default conflicts with root invocation

- **Finding:** Running documented `./osgk` from the source clone makes current
  directory equal the source, while the same plan correctly refuses a
  source-equal target.
- **Assessment:** Verified owner-visible usability contradiction.
- **Disposition/class/route:** `accept`; exact `plan correction`. Require an
  explicit target argument for the supported repository-root command. Preserve
  source-equality refusal and do not introduce another implicit default.

### Review Finding 3: Retained human safety observation was weakened

- **Finding:** The accepted terminal-outcome scenario requires owner
  observation of representative cancellation and safe failure, but the delta
  reduced observation to primary routes while claiming those safeguards remain.
- **Assessment:** Verified archive-applicability and acceptance defect.
- **Disposition/class/route:** `accept`; exact `plan correction`. Preserve
  hands-on representative cancellation and safe-failure observation in Human
  Acceptance 1 and the retained scenario.

### Review Finding 4: Pre-completion package-reference proof is impossible

- **Finding:** Accepted specs remain live package contracts until Change
  Complete synchronizes the deltas; active and archived records also
  intentionally discuss the package. Execution cannot honestly prove “no live
  package claim remains” across those surfaces.
- **Assessment:** Verified lifecycle-timing defect. The intended removal from
  supported implementation and user operation remains correct.
- **Disposition/class/route:** `accept`; exact `plan correction`. Scope
  execution proof to implementation, configuration, tests, and current user
  documentation, name accepted specs and active/archived records as intentional
  lifecycle/history exceptions, and require a distinct post-sync completion
  verification.

### Review Finding 5: Partial clones may lazily fetch objects

- **Finding:** A promisor/partial clone can lazily fetch during object traversal,
  contradicting the no-fetch and no-network claim unless rejected first.
- **Assessment:** Verified security and side-effect gap for a planned refused
  input. The current source is a full non-promisor clone.
- **Disposition/class/route:** `accept`; exact `plan correction`. Detect and
  reject partial/promisor configuration before predecessor/tree traversal,
  defensively disable lazy acquisition where supported, and prove no remote
  contact, source object growth, or target inspection.

### Review Finding 6: Optional-worktree public path lacks end-to-end proof

- **Finding:** Engine-layer worktree tests do not prove the changed root CLI
  forwards topology arguments and checkpoints/preserves the correct checkout.
- **Assessment:** Verified integration-proof gap for explicitly preserved
  public behavior.
- **Disposition/class/route:** `accept`; exact `plan correction`. Add one actual
  root-command optional-worktree scenario covering forwarding, replay,
  checkpoint location, primary checkout, registrations, and cleanup ownership.

### Review Finding 7: Material documentation rewrite lacks fresh-reader proof

- **Finding:** Exact-prose/link tests and owner acceptance do not replace the
  documentation standard's independent fresh-reader editorial check.
- **Assessment:** Verified documentation-evidence gap.
- **Disposition/class/route:** `accept`; exact `plan correction`. Add a
  restricted-packet fresh-reader task and evidence result, with comments and
  limitations dispositioned separately from Plan/Change Review and Human
  Acceptance.

## Simpler-complete alternative and retained decision

A thin auto-pack-and-run wrapper is more reversible and could retain portable
artifact readiness, but it preserves the self-referential package checkpoint,
npm staging, artifact output, and package verification that caused the owner to
waive the usability walkthrough. Keeping packaging as an optional second front
door also preserves dual documentation, code, and proof obligations. Given the
confirmed sole-maintainer objective and explicitly accepted losses,
clone-and-run remains the minimum sufficient complete outcome after the seven
corrections above.

## Correction packet

- **Protected meaning:** Unchanged. Retire portable npm packaging and make a
  qualified canonical clone plus one root command the supported front door;
  retain target classification, approval/replay, preservation, recognized
  v1/v2 upgrades, already-current, checkpoint, and recovery safeguards.
- **Authority:** The owner's exact confirmed planning result covers coherent
  same-outcome corrections within the existing plan and automatic return to
  Plan Review. No unresolved strategic choice or separate outcome remains.
- **Exact paths:** Existing `proposal.md`, `design.md`, `tasks.md`, both existing
  delta specs, and this `plan-review.md` record only.
- **Validation:** Fresh OpenSpec preflight and Status; strict validation;
  delta Show plus direct accepted-scenario comparison; focused label,
  documentation, lifecycle-exception, partial-clone, worktree, and task
  coherence inspection; `git diff --check`.
- **Return:** Change Update applies Findings 1–7 and returns automatically to
  bounded Plan Review. No implementation, roadmap, accepted-spec, target,
  package, external, acceptance, completion, push, publication, or release
  mutation is authorized.

## Stage 1 limitations

The reviewer was one-shot and read-only, inspected only the frozen plan and
named primary evidence, and made no implementation or acceptance judgment.
No implementation exists yet. Its authoring conversation was excluded; owner
intent came from the frozen packet and proposal.

## Change Update return and bounded recheck

- **Implemented findings:** Findings 1–7 are implemented in the existing
  proposal, design, tasks, and two delta specs. Stable evidence labels now
  match; the root command requires an explicit target; cancellation and safe
  failure remain in Human Acceptance; package-removal proof has exact
  lifecycle/history exceptions and a post-sync completion check;
  partial/promisor clones are rejected before traversal with no-lazy-fetch
  proof; the actual root optional-worktree path is covered; and the required
  restricted-packet fresh-reader check is planned.
- **Coverage/mode:** `bounded`, context-integrated Deep recheck. Exact changed
  paths, effects, prior findings, and evidence dependencies are known. This
  plan run already used its one isolated Stage 1; no second reviewer was
  dispatched.
- **Archive applicability:** Direct comparison of all five modified
  requirements found no accepted scenario missing: installation scenario
  counts are 6→7, 6→6, and 10→10; upgrade counts are 4→5 and 2→2. Added
  scenarios cover unsafe/incomplete source history without dropping retained
  behavior. `skip_specs` remains correctly absent.
- **Validation:** Fresh Status is planning-complete; strict OpenSpec validation
  passes; all four Automated Evidence labels and Human Acceptance 1 appear
  identically in proposal and tasks; focused lifecycle, target-default,
  partial-clone, worktree, fresh-reader, and acceptance checks pass; and
  `git diff --check` passes.
- **Simpler alternative:** Auto-pack-and-run and an optional retained package
  path remain less complete for the confirmed usability objective because
  both preserve the machinery and dual proof burden the owner explicitly
  chose to retire. No simpler complete alternative or unresolved material
  choice remains.
- **Result:** Stable and Apply-ready. Plan Review authorizes no implementation,
  target mutation, acceptance, completion, push, publication, or release.
