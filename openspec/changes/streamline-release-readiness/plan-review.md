# Plan Review: streamline release readiness

## Preflight

- **Entry provenance:** automatic from Change Initiate checkpoint `44e2ffb`.
- **Target/mode:** standalone change-driven `streamline-release-readiness`; no
  active roadmap applies.
- **Coverage/rigor:** `new`; Focused challenge. The command is bounded but
  coordinates an irreversible tag publication and must prove that lower
  latency comes from deduplication rather than omitted evidence.
- **Stage 1:** one isolated read-only reviewer. Producer Codex
  `gpt-5.6-sol` low; requested and actual reviewer `gpt-5.6-sol` medium; no
  fallback, follow-up, or mutation.
- **Overlap:** concurrent `simplify-improvement-organization` records and
  checkpoints are unrelated. Review targeted immutable plan checkpoint
  `44e2ffb`.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: Active predecessor and accepted-base conflict

- **Severity/claim:** high. `stabilize-release-architecture` changes the same
  capability but is published and not yet archived; the new additive delta is
  not archive-applicable against the older accepted package-era baseline.
- **Stage 2 assessment:** verified.
- **Disposition:** accept; plan correction. Declare exact dependency on
  completion/archive of `stabilize-release-architecture`, rebase the delta on
  its accepted result, and reconcile its earlier no-release-CLI boundary with
  the owner's later explicit direction.

### Review Finding 2: Exact tag push can follow additional tags

- **Severity/claim:** high. Ambient `push.followTags=true` can add reachable
  annotated tags to an explicit refspec push; hooks and endpoint ambiguity also
  remain uncontrolled.
- **Stage 2 assessment:** verified by the isolated disposable Git reproduction.
- **Disposition:** accept; plan correction. Require argv-based contained Git,
  `--no-follow-tags`, hooks disabled, exact effective endpoint validation, and
  before/after canonical-ref comparison. Test an extra annotated tag,
  `push.followTags=true`, and a pre-push hook.

### Review Finding 3: Publication authority has no executable source of truth

- **Severity/claim:** high. The one-argument command cannot reliably infer
  exact review and owner approval from generic editable records.
- **Stage 2 assessment:** verified. A machine-verifiable approval schema would
  add unnecessary state and maintenance. The simpler complete design keeps
  governance authority external and makes the same command's publication mode
  mechanical after exact approval.
- **Recommendation:** `./osgk-release <tag>` prepares and stops;
  `./osgk-release <tag> --publish` revalidates and performs only the approved
  contained push plus canonical verification. Owner decision pending.

### Review Finding 4: Post-push verification failure is unspecified

- **Severity/claim:** high. A successful irreversible push followed by clone or
  behavior failure cannot satisfy the generic promise of no canonical effect.
- **Stage 2 assessment:** verified.
- **Disposition:** accept; plan correction. Record the exact successful remote
  effect, preserve the immutable tag, retain diagnostics/cleanup state, stop
  before acceptance, and require a separately governed superseding release.

### Review Finding 5: Evidence and acceptance plan is incomplete

- **Severity/claim:** medium. Design bullets do not provide the required stable
  labels, expected and negative results, timing, and limitations.
- **Stage 2 assessment:** verified.
- **Disposition:** accept; plan correction. Put complete Automated Evidence and
  Human Acceptance sections in the proposal and map tasks to each terminal
  status. Distinguish publication permission from usability/final satisfaction.

### Review Finding 6: Simpler complete alternative is missing

- **Severity/claim:** medium. The plan did not compare preparation-only and
  explicit-mode variants with hidden state-derived orchestration.
- **Stage 2 assessment:** verified. Preparation-only minimizes authority risk
  but does not fully satisfy the owner's request for a single release command;
  an explicit `--publish` mode preserves that usability without approval
  inference.
- **Disposition:** combined with Finding 3; pending the same owner decision.

## Current result and route

The plan is not stable. Findings 1, 2, 4, and 5 have exact within-outcome
corrections. Findings 3 and 6 leave one owner decision: approve the recommended
explicit publication mode or require a more complex durable machine-verifiable
approval record. Confirmation authorizes Change Update -> bounded Plan Review
only; it grants no implementation, tag, push, publication, or acceptance.

## Owner decision and Change Update

- **Decision:** The owner approved one resumable
  `./osgk-release <explicit-tag>` command. The first invocation prepares and
  stops; after independent review and external exact approval, the identical
  command is invoked again, revalidates, displays the exact effect, and asks
  for immediate confirmation. No `--publish` mode or machine approval record
  is used.
- **Implemented corrections:** Findings 1–6. The plan now declares its
  predecessor dependency, contained push controls, external authority
  boundary, immutable post-push failure handling, complete evidence/acceptance
  labels, and simpler-alternative comparison.
- **Return route:** automatic bounded Plan Review.

## Bounded Plan Review recheck

- **Coverage/mode:** bounded, context-integrated Stage 1; no reviewer
  redispatch. The owner outcome and command identity remain stable.
- **Findings 2–6:** resolved coherently. The plan now uses one resumable command
  with external authority and immediate confirmation, contains Git ref effects,
  defines immutable partial-success recovery, supplies complete evidence and
  acceptance labels, and records the simpler-alternative comparison.
- **Finding 1:** dependency is now explicit but not yet satisfied.
  `stabilize-release-architecture` remains active and unarchived, so this delta
  cannot yet be compared against its intended accepted base. Current strict
  validation passes, but archive applicability remains blocked rather than
  falsely reported as passing.
- **Current result:** corrected plan is coherent but not stable/Apply-ready
  until the predecessor is accepted, completed, and archived and this delta is
  rebased and re-reviewed. No implementation authority is requested or implied.

### Dependency resolution and stable result

- Concurrent Change Complete archived `stabilize-release-architecture` at
  `80384b3`, synchronized its Git-native release requirements into the accepted
  `release-readiness` specification, and removed the active predecessor.
- Direct comparison now finds both new requirements additive against that
  accepted base: they preserve local-candidate, independent-review, exact
  authority, immutable-tag, canonical verification, source identity, and setup
  scenarios while adding the single-command and performance contract.
- OpenSpec 1.8.0 reports two ADDED requirements with eight scenarios. Strict
  accepted-spec and all-change validation pass. Archive applicability passes.
- All six findings are resolved, no new material finding remains, and the plan
  is coherent, complete, Apply-ready, and `stable`. Change Execute requires a
  separate explicit owner invocation; stability grants no implementation or
  publication authority.

## Owner-directed performance correction

- **Source:** During bounded delivery review, the owner rejected the roughly
  3.5-minute repository-wide suite and directed that tiering be completed
  inside this change.
- **Protected meaning changed:** ordinary feedback becomes a fast default
  suite targeting under 30 seconds; heavyweight setup journeys move to an
  explicit integration tier; release qualification composes each tier once
  plus one real candidate journey.
- **Protected meaning preserved:** every named release risk remains proved;
  immutable-tag, authority, contained-push, recovery, OpenSpec, distribution,
  documentation, and acceptance controls remain intact.
- **Class/route:** accepted plan correction with no roadmap effect. Change
  Update returns to bounded Plan Review, then execution resumes under the
  owner's current direction and returns to Change Review.

## Owner-approved automatic version correction

- **Source:** During Human Acceptance walkthrough, the owner rejected manual
  release-version selection and approved the automatic-minor-default policy.
- **Changed protected meaning:** `./osgk-release` discovers the latest
  unambiguous canonical stable semantic-version tag and calculates the next
  minor candidate by default. Mutually exclusive `--patch`, `--minor`, and
  `--major` flags select another deterministic bump; positional tags are
  removed.
- **Preserved protected meaning:** the exact candidate is displayed before
  mutation; unsafe version state fails closed; independent review, separate
  exact publication authority and confirmation, immutable tags, canonical
  verification, and final acceptance remain unchanged.
- **Affected plan paths:** proposal, design, delta specification, tasks, this
  review record, and directly dependent evidence/findings. The delta remains
  behavior-changing (`skip_specs` is false); no roadmap applies.
- **Invalidated evidence:** the positional-tag interface and usability proof.
  Test-tier timing, contained publication, and immutable recovery evidence are
  preserved except where argument selection directly changes focused cases.
- **Return route:** bounded Plan Review, then Change Execute and originating
  Change Review under the owner's approved sequence if stable.

## Owner-approved final one-command correction

- **Source:** The owner rejected both manual version selection and a second
  publication invocation, then required one command that shows the concrete
  patch/minor/major versions, asks for the selection, and asks whether to
  publish.
- **Changed meaning:** one interactive process owns selection, qualification,
  and the final publication decision. The tag remains confined to a disposable
  clone until exact publication confirmation; declining creates no new state.
- **Preserved meaning:** complete checks, exact identity and endpoint,
  independent review/authority warning, immediate exact confirmation,
  contained tag-only push, reconciliation, immutable recovery, fresh canonical
  verification, and final Human Acceptance.
- **Bounded Plan Review:** stable. The single process removes hidden lifecycle
  mechanics without merging qualification evidence with publication authority.
  Focused execution and bounded Change Review are authorized; no publication
  authority is granted by this correction.
