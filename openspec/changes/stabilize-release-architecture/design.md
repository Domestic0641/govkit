## Context

See `proposal.md` for motivation and the confirmed standalone objective. The
repository currently has a canonical Git remote and no tags. Its archived V1
roadmap and `prepare-first-usable-release` change identify the first usable
release candidate and exact immutable source checkpoint, but explicitly left
tagging and release push unauthorized. Current owner guidance subsequently
simplified setup to a clone-and-run flow and now says no package or tag identity
is implied.

The product's operative identity is already stronger and more precise than a
version label: `osgk` qualifies a clean canonical full checkout, records its
exact commit and tree, rejects incomplete history and unsafe Git behavior, and
uses exact installed source and predecessor evidence for already-current and
upgrade decisions. Release selection must compose with that architecture rather
than replace it.

Git refs are administratively mutable. In this design, “immutable release tag”
means an accepted product contract and release-maintainer invariant: a tag that
has been documented as supported is never force-moved or deleted. The exact
commit/tree remains independently visible and authoritative if hosting or ref
administration violates that policy.

## Goals / Non-Goals

**Goals:**

- Add the smallest discoverable human-facing selector for supported source.
- Preserve one exact source identity model across release selection,
  installation, already-current detection, upgrade, and evidence.
- Make released source and moving development visibly different without a
  release branch or service.
- Make the first supported selector derive from accepted durable release
  history and make later release selection repeat the same model.
- Keep the normal full clone and complete predecessor object graph required by
  recognized-current upgrade.

**Non-Goals:**

- Creating, signing, pushing, publishing, or protecting a real tag during this
  change.
- Defining a new release version, release cadence, support-duration policy, or
  generalized compatibility matrix.
- Reintroducing the retired package/tarball acquisition architecture or adding
  a package registry, GitHub Release requirement, service, updater, resolver,
  manifest, stable branch, or orchestration framework.
- Treating tag names or signatures as compatibility, integrity, or source
  qualification evidence.

## Decisions

### Use one annotated Git tag as the supported release selector

Each supported release gets one human-readable annotated tag pointing to its
accepted source commit. The tag annotation provides a native place for concise
release identity and source-checkpoint orientation, while the tag name remains
the copyable selector used by owners. The implementation will derive the first
concrete tag name from accepted version terminology and validate that it does
not conflict with another durable product identity; it will not invent a new
version merely to complete this plan.

Alternatives considered:

- **Lightweight tag:** one fewer Git object, but it carries no release
  annotation and gives maintainers less durable native orientation. Its small
  mechanical saving does not outweigh the ambiguity for the first explicit
  product release identity.
- **GitHub Release:** discoverable on one host and useful for downloadable
  assets, but unnecessary for clone-and-select use and not a stronger source
  trust primitive. It remains an optional separately authorized future effect.
- **Mutable stable branch:** easy to clone but silently changes identity as it
  advances, reproducing the problem this change solves.
- **Raw commit only:** remains the trust identity but is needlessly difficult
  for humans to discover, remember, and select.

### Keep commit and tree authoritative

Documentation presents the tag as a selector whose resolved commit/tree is the
source identity. `osgk` continues to calculate and validate those facts itself;
it does not trust a tag name, annotation, version ordering, or signature to
qualify source or target state. Installed evidence remains unchanged unless a
focused implementation inspection finds wording that falsely describes the
selected source.

This prevents a human-oriented release label from becoming a parallel security
or compatibility system. It also means an administrative tag-policy violation
is detectable by comparing the resolved object with the documented exact
release evidence.

### Keep full-clone selection explicit and branch-neutral

Getting Started uses a normal canonical clone followed by an explicit fetch-
free selection of the documented tag from the clone's existing refs and then
the existing cleanliness/runtime checks. A detached `HEAD` is the natural
result and must remain acceptable because source qualification is commit-based,
not branch-based. Execution will first prove this with the existing CLI before
changing code; if it already works, only documentation and regression evidence
change.

The guide does not recommend repairing, fetching into, or retagging a refused
checkout. A missing documented tag in a purported normal canonical clone is a
source acquisition failure, not permission for the utility to contact the
remote or widen its behavior.

### Model later releases as exact incoming checkpoints

A later supported tag selects its own exact incoming commit/tree. The existing
recognized-current route decides compatibility from installed committed
evidence and predecessor object closure contained by that incoming source. No
semantic-version ordering or tag-name comparison decides whether upgrade is
valid. Equal incoming and installed commit/tree remains `already-current`.

### Separate contract/documentation delivery from release operations

This change establishes behavior, guidance, tests, and maintainership rules. It
does not create the real tag because the final accepted implementation commit
does not exist until after execution, independent review, explicit acceptance,
and completion. Any later tag creation and push therefore requires separately
qualified authority against that final exact checkpoint.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Supported release selection and development distinction | Ordinary installing/upgrading owners need a copyable safe start | `.openspec-kit/docs/getting-started.md` | UPDATE | `.openspec-kit/README.md`, root `README.md` | Documentation tests plus Human Acceptance 1 from a fresh full clone |
| Exact tag/commit/tree and later-upgrade relationship | Owners diagnosing upgrade and maintainers preserving source identity | `.openspec-kit/docs/toolkit-upgrade.md` and, only if needed, `.openspec-kit/docs/toolkit-installation.md` | UPDATE | Getting Started links | Focused contract inspection and tagged-checkout upgrade tests |
| Maintainer release identity and immutable-tag rule | Release maintainers need to know what checkpoint is supported and what operations remain separate | `docs/release-readiness.md` | UPDATE | `docs/README.md` and root `README.md` where necessary | Focused release-readiness/documentation tests and Human Acceptance 2 |
| Accepted behavior | Implementers and reviewers need durable release-selection contracts | `openspec/specs/release-readiness/spec.md`, `openspec/specs/toolkit-installation/spec.md`, and `openspec/specs/toolkit-upgrade/spec.md` after accepted completion | UPDATE | Change delta specs | Strict OpenSpec validation and scenario-to-evidence mapping |

No new standalone release guide is planned: Getting Started owns ordinary
selection, release readiness owns maintainer checks, and the focused install
and upgrade guides own their existing contracts.

## Evidence Architecture

- **Automated Evidence 1** uses only disposable local Git refs and commits to
  prove a supported selector remains fixed while a development branch moves.
- **Automated Evidence 2** first exercises the real current `./osgk` path from
  a detached annotated-tag checkout, then adds code only if observed behavior
  contradicts the accepted branch-neutral design. It reuses the existing
  source, installation, already-current, and upgrade suites for regression
  coverage.
- **Automated Evidence 3** checks entry-point consistency and exclusion of
  package/registry assumptions. It avoids brittle exact-prose snapshots where
  behavior-oriented assertions are sufficient.
- **Human Acceptance 1** covers fresh-reader selection and comprehension that
  automation cannot establish. **Human Acceptance 2** owns the proportionality
  judgment after independent review.

## Risks / Trade-offs

- **[Git cannot make refs physically immutable]** → State the never-move/delete
  support invariant, keep exact commit/tree authoritative, and leave optional
  host-side protection or signing outside the required architecture.
- **[Historical `0.3.0`, V0.1, and current no-tag language conflict]** → Derive
  one concrete selector from accepted release evidence during execution and
  reconcile every owner-facing surface together; stop for Change Update if
  evidence supports more than one materially credible identity.
- **[A detached tag checkout could expose an accidental branch assumption]** →
  exercise the real CLI first and make the smallest correction only if the
  accepted exact-source contract is not already implemented.
- **[Documentation could imply that any tag is trusted]** → Repeatedly state
  that only the documented supported selector is orientation and exact
  commit/tree plus existing qualification remain authoritative.
- **[Later-release language could become a version resolver]** → Define only
  exact owner-selected incoming checkpoints and existing predecessor proof;
  add no ordering, discovery API, or automatic latest selection.
- **[Planning could accidentally authorize a release]** → Keep tag creation,
  remote push, GitHub Release, package publication, and deployment explicitly
  outside tasks and require a later exact owner-authorized operation.

## Migration Plan

1. Determine the one concrete first supported tag name from accepted durable
   release history and verify there is no conflicting current ref or product
   identity. If evidence is materially ambiguous, stop for Change Update.
2. Exercise the existing CLI from a disposable annotated-tag checkout and map
   affected claims before modifying product code.
3. Update the three behavior contracts and the minimum owner/maintainer
   documentation neighborhood, keeping exact commit/tree qualification intact.
4. Add or update focused tests for stable selection, detached checkout,
   already-current, later supported upgrade, and truthful documentation.
5. Record evidence and complete independent review and human acceptance through
   the normal lifecycle. Do not create or push a supported tag in execution.

Rollback before release publication is an ordinary revert of the accepted
implementation checkpoint. Because this change creates no external ref or
published artifact, it requires no consumer migration or remote cleanup.
