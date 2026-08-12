## Context

See `proposal.md` for the confirmed standalone objective. The canonical remote
has no tags; `main` has advanced beyond archived first-release work; current
owner guidance says clone and run the checkout; and accepted release-readiness
still requires retired package artifacts. Installation and upgrade already
trust an exact clean canonical full checkout, commit/tree, installed evidence,
and predecessor object closure.

Git refs are administratively mutable. Here, “immutable supported tag” means a
release contract: after canonical publication and support declaration, the tag
is never moved, force-updated, or deleted. Exact commit/tree remains independently
visible and authoritative if hosting administration violates that policy.

## Goals / Non-Goals

**Goals:**

- Add the smallest discoverable selector for supported source.
- Preserve one exact identity across selection, installation,
  already-current, upgrade, evidence, and compatibility.
- Separate released source from moving development without a stable branch.
- Give source maintainers and agents an executable project-owned release
  procedure while distributing only release-consumption guidance.
- Prove one initial real canonical release and make later releases repeat the
  same bounded process.

**Non-Goals:**

- A new agent skill, release CLI, package/tarball workflow, registry, GitHub
  Release requirement, service, updater, resolver, generated manifest, stable
  branch, or orchestration framework.
- Automatic release selection, publication, or compatibility inference.
- Treating tag names, annotations, or signatures as source qualification or
  compatibility evidence.
- Consolidating the existing Getting Started, installation, and upgrade guides
  as part of this release-identity correction.

## Decisions

### Use one annotated Git tag as the supported selector

Each supported release gets one human-readable annotated tag pointing to its
exact source commit. The annotation gives a native place for concise release
orientation; the name is the copyable selector. Execution derives the first
name from accepted durable history and stops for Change Update if more than one
materially credible identity remains.

Alternatives:

- **Lightweight tag:** mechanically smaller, but lacks a native release
  annotation. The extra tag object is proportionate and introduces no service.
- **GitHub Release:** useful for hosted assets but unnecessary for clone/select
  use and not a stronger trust primitive.
- **Mutable stable branch:** silently changes source identity.
- **Raw commit:** authoritative but unnecessarily difficult to discover and
  use.

### Keep commit and tree authoritative

The tag selects source for humans. `osgk` independently calculates and
validates commit/tree and does not trust tag name, version ordering, annotation,
or signature. Installed evidence and predecessor compatibility remain
commit/tree based. A tag-policy violation is detectable by comparing resolution
with recorded exact release evidence.

### Use a local candidate tag before irreversible publication

Change Execute may create an annotated tag only in a disposable or owned local
release clone after the source checkpoint exists. Until publication it is a
candidate, is not documented as supported, and may be discarded and recreated
if review requires a correction. Local candidate proof covers stable resolution,
detached checkout, source qualification, installation, already-current, and
upgrade without a remote effect.

The candidate tag points to the execution source checkpoint. Later review and
evidence records may use a linked successor commit without changing the tagged
source when no payload, behavior, or documented release content changes. Any
review correction that changes the tagged source or its evidence assumptions
invalidates the candidate and requires a replacement local tag plus repeated
affected proof before publication.

### Gate canonical publication after stable independent review

After Change Review reports the exact source stable, the agent presents the
tag, commit/tree, canonical remote, exact non-force push, permanent consequence,
prepublication evidence, and remaining limitations. Human Acceptance 1 is an
explicit release-operation decision, not inferred from plan, execution, or
review approval.

With exact approval, the agent verifies or creates the matching annotated tag
locally and pushes only:

```sh
git push origin refs/tags/<tag>:refs/tags/<tag>
```

It never uses force, pushes a branch, creates a GitHub Release, or publishes a
package. An existing conflicting remote ref, changed source, changed remote,
failed check, or ambiguous identity stops before push.

After the push, a fresh normal full canonical clone must resolve the same exact
tag, commit/tree, and required object closure and exercise `./osgk` against
disposable targets. Human Acceptance 2 decides whether that released journey
is satisfactory before Change Complete.

### Keep release creation project-owned and user consumption distributable

The exact maintainer/agent procedure belongs in `docs/release-readiness.md`,
routed by root `AGENTS.md` and `docs/README.md`. It is outside
`.openspec-kit/distribution.txt` and is not installed into consumer projects.
It is written as executable guidance for both maintainers and agents; a new
skill would duplicate a single-repository procedure.

Distributable `.openspec-kit/docs/getting-started.md` tells an ordinary user how
to clone, select the supported tag, and run `./osgk`. One focused
`.openspec-kit/docs/toolkit-setup.md` guide explains detailed qualification,
target classification, installation, recognized-current upgrade,
already-current, approval/replay, refusal/recovery, and exact source/predecessor
evidence. Accepted OpenSpec specifications remain the normative contracts.

### Replace obsolete package-era release requirements

The release-readiness delta explicitly modifies still-valid green-source,
disposable proof, and authority requirements; removes obsolete package evidence
and package-acquisition requirements with migrations; and adds exact source/tag
evidence. Package metadata and tarballs do not remain a second identity or
mandatory proof path.

## Documentation Plan

| Scope element | Audience and lasting need | Document and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Release preparation, local candidate, review gate, exact tag push, canonical verification, and failure stops | OSGK source maintainers and agents releasing this repository | `docs/release-readiness.md` | UPDATE | Root `AGENTS.md` only if its existing docs-index route is insufficient; `docs/README.md` | Executable command inspection, local candidate evidence, canonical proof, and Human Acceptance 1 |
| Supported source selection and development distinction | Ordinary installing/upgrading owners | `.openspec-kit/docs/getting-started.md` | UPDATE | `.openspec-kit/README.md`, root `README.md` | Documentation tests and Human Acceptance 2 |
| Detailed setup, tag/commit/tree, target classification, installation, upgrade, already-current, refusal, recovery, and predecessor evidence | Owners diagnosing setup | `.openspec-kit/docs/toolkit-setup.md` | CREATE by consolidating and retiring the two existing guides | Getting Started and kit/source indexes link | Focused contract inspection, link checks, detached-checkout, already-current, and upgrade tests |
| Accepted behavior | Implementers and reviewers | Accepted `release-readiness`, `toolkit-installation`, and `toolkit-upgrade` specs after completion | UPDATE | Change delta specs | Strict validation and direct archive applicability |

No distributable release-creation guide is added. The consolidated setup guide
is explanatory rather than a second normative behavior contract.

## Evidence Architecture

- **Automated Evidence 1–3** run before review with local refs and disposable
  targets. They establish mechanics, source safety, and contract coherence
  without remote mutation.
- **Change Review** independently challenges the exact source checkpoint and
  prepublication evidence. Any source-affecting correction invalidates the
  local candidate tag.
- **Human Acceptance 1** is the retained external-effect gate. It names the
  exact tag, commit/tree, remote, push, and irreversibility.
- **Automated Evidence 4** runs only after that authorized push from a fresh
  canonical clone. It establishes discoverability unavailable to local tests.
- **Human Acceptance 2** accepts or rejects the resulting released journey.

## Risks / Trade-offs

- **[Git refs are not physically immutable]** → Enforce a never-move/delete
  product contract, prohibit force push, and retain exact commit/tree evidence.
- **[Review changes a locally tagged candidate]** → Treat the tag as
  unpublished and unsupported, discard it locally, create a replacement at the
  corrected source, and repeat invalidated proof before requesting publication.
- **[A pushed tag exposes an unacceptable release]** → Require stable
  independent review, complete local proof, and explicit source/release
  approval before the irreversible push; run canonical verification
  immediately afterward and preserve failures without moving/deleting the tag.
- **[Historical release terminology conflicts]** → Derive one identity from
  accepted durable evidence and stop for Change Update on material ambiguity.
- **[Detached checkout exposes a branch assumption]** → Exercise current CLI
  first and change code only if the accepted exact-source behavior is not
  already implemented.
- **[Release instructions leak into installed projects]** → Keep creation and
  push procedure under project-owned `docs/`; distribute only selection and
  consumption guidance.
- **[Later-release wording becomes a resolver]** → Require exact owner-selected
  incoming tags and existing predecessor proof; add no latest-version logic.

## Migration Plan

1. Derive the first tag name from accepted release history and verify no local
   or canonical ref conflict.
2. Exercise current `osgk` from a detached local annotated candidate and make
   code changes only if existing exact-source behavior fails.
3. Replace package-era accepted requirements through complete delta operations;
   update the project-owned release procedure and minimum distributable
   selection language; add focused tests.
4. Create the local unpublished candidate tag at the exact execution source
   checkpoint and collect Automated Evidence 1–3.
5. Complete independent Change Review. Replace the local candidate and repeat
   invalidated proof after any source-affecting correction.
6. Present Human Acceptance 1. Only separate exact approval permits the one
   non-force canonical tag push.
7. Run Automated Evidence 4 from a fresh canonical clone and present Human
   Acceptance 2.
8. Invoke Change Complete only after final acceptance. No package, GitHub
   Release, branch push, or deployment is implied.

Before canonical publication, rollback is ordinary source correction plus local
candidate-tag deletion or replacement because the candidate is not supported.
After publication, the supported tag is never moved or deleted; a defect
requires a later corrected release tag and explicit documentation of the
superseding release.
