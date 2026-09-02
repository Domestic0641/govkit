# Plan Review: install-or-upgrade-without-checkout

## Review frame

- **Entry:** Automatic handoff from Change Initiate.
- **Immutable run base:** `06bf419d9c509f8e5455892d96c295d5d4800f19`.
- **Reviewed plan:** `21707c2a58e8064c232ae272f905dea72ddc7401`.
- **Roadmap correction:** `bd37e92` reconciles operation-level read
  containment before this plan correction.
- **Coverage and rigor:** New plan; Adversarial premise review.
- **Reviewer selection:** Owner Direction selected `gpt-5.6-sol`, reasoning
  `medium`; the isolated harness requested that pair. Actual runtime identity
  was unavailable from an independent source.

## Stage 1 and Stage 2

The isolated read-only reviewer returned five blocking findings and found no
simpler complete alternative. A temporary full clone violates the confirmed
burden reduction, a source archive loses accepted Git identities, and a new
release artifact adds publication scope. The minimal Git route with an early
feasibility stop remains the preferred boundary.

1. **Review Finding 1 — accepted.** The initial deltas left accepted full-clone,
   no-fetch, and full-clone-remedy requirements unchanged. Change Update adds
   complete modified requirements for installation source admission, bootstrap
   coordination, and upgrade assessment while preserving unaffected scenarios.
2. **Review Finding 2 — accepted.** The initial Documentation Plan named a
   nonexistent distributable Toolkit Setup page. Correction restores root
   `docs/toolkit-setup.md` as the detailed guide and keeps
   `.openspec-kit/docs/getting-started.md` as concise installed orientation.
3. **Review Finding 3 — accepted.** The initial proof plan used generic labels.
   Correction defines and reuses four numbered Automated Evidence claims and
   three numbered Human Acceptance claims with methods, expected outcomes,
   timing, authority, and limitations.
4. **Review Finding 4 — accepted after owner decision.** The owner selected the
   smaller operation-level boundary: users authenticate independently through
   GitHub CLI, while acquisition exposes only allowlisted read operations and
   treats no broader account permission as write authority or publication
   approval. Roadmap Develop preserved this at `bd37e92`.
5. **Review Finding 5 — accepted.** Correction limits the old launcher to
   structural discovery of its containing Git root; only the verified incoming
   installer may classify recognized, current, damaged, or unsupported state.

## Correction route and acceptance preview

- The original plan commit has dependent unrelated work, so it cannot be
  amended. Change Update creates one linked consolidated successor and returns
  it automatically to Plan Review.
- Automated Evidence 1–4 and Human Acceptance 1–3 remain outstanding. Earlier
  Item 1 and installer evidence applies only to unchanged claims under its
  recorded conditions.
- Private downloads, credential changes, native-platform observations outside
  current fixtures, publication, and non-disposable installation require
  separate authority where applicable.
- Review and correction grant no implementation, authentication, download,
  installation, publication, push, deployment, acceptance, completion, or
  archive authority.

## Bounded recheck

- **Entry:** Automatic return from Change Update at consolidated successor
  `bfe16ec`.
- **Coverage and rigor:** Bounded Focused recheck in the presiding context; no
  second isolated reviewer was dispatched.
- **Result:** Stable. All five accepted findings are corrected without changing
  the confirmed outcome or adding a release artifact, publication channel, old
  launcher authority, or credential-permission requirement.
- **Archive applicability:** OpenSpec 1.8.0 reports 16 deltas. Direct comparison
  confirms that all five modified requirements retain their complete accepted
  scenario sets and explicitly replace the conflicting source assumptions.
- **Validation:** Structured Status reports planning complete; strict OpenSpec
  validation and `git diff --check` pass. Documentation paths and the seven
  stable proof labels agree across proposal, design, tasks, and specifications.
- **Acceptance preview:** Automated Evidence 1–4 and Human Acceptance 1–3 are
  coherent and outstanding. Plan stability supplies no implementation or
  acceptance authority.
