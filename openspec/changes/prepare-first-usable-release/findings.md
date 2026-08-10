# Change Review findings — prepare-first-usable-release

## Review Finding 1: committed green-suite proof fails

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`, reviewing source-ready
  `bec9952`.
- **Evidence:** `tests/first-usable-release.test.mjs` compares the archive with
  `HEAD`, which after commit is the shortened active record. The test therefore
  fails and invalidates Automated Evidence 6–8 and the candidate package.
- **Assessment/class:** Verified; `local correction` within the approved
  delivery. Protected outcome and roadmap meaning are unchanged.
- **Disposition/route:** `accept`. Change Execute must compare with immutable
  pre-migration base `e147a3a`, add normalized body/episode/checkpoint proof,
  rerun the full suite, create a replacement source-ready checkpoint, and
  rebuild the candidate.
- **Status:** Open for the authorized consolidated Execute correction.

## Review Finding 2: scenario-level fixtures are incomplete

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** The focused fixture primarily asserts prose presence and does
  not execute the representative route, stop, classification, sanitization,
  packet, or side-effect cases promised by Automated Evidence 2–5.
- **Assessment/class:** Verified proof gap; `local correction`. Normative
  behavior appears coherent, but task/evidence completion is not yet truthful.
- **Disposition/route:** `accept`. Add table-driven observable fixtures for
  roadmap admission, informed/uninformed standalone routing, review
  nonpromotion, OPERATE/BUILD/CHANGE, ownership classification, sanitization,
  conditional handoff, and before/after no-effect checks. Narrow claims to the
  exact exercised behavior.
- **Status:** Open for the authorized consolidated Execute correction.

## Review Finding 3: roadmap-facing current state is stale

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** The active roadmap review baseline still says Change Execute is
  underway and names only `e147a3a`; the canonical roadmap pointer still says
  execution may be invoked after planning correction, while delivery is now in
  Change Review.
- **Assessment/class:** Verified `strategic correction` limited to roadmap-layer
  current baseline and next-action facts. Item identity, status `Active`,
  objective, sequence, dependencies, outcome, and boundaries remain unchanged.
- **Disposition/route:** `pending owner decision`. Recommend `update now`
  through Roadmap Develop, or `defer/skip` and record standalone divergence
  with no roadmap lifecycle effect. Change Review has no roadmap-write
  authority.
- **Status:** Pending after separable delivery corrections return.

## Review Finding 4: improvement destination is unconditional

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** The skill conditions the official repository on supported Kit
  ownership, but the canonical template always proposes that destination.
- **Assessment/class:** Verified `local correction`; this affects ownership and
  external-write safety without changing the planned reporting outcome.
- **Disposition/route:** `accept`. Make the template destination conditional
  and cover project-local and unresolved cases in representative fixtures.
- **Status:** Open for the authorized consolidated Execute correction.

## Review Finding 5: Toolkit Sync advertises retired input

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** Runtime uses the reserved bootstrap probe, but direct CLI help
  still advertises `--source-change` and tests still pass `sourceChange`.
- **Assessment/class:** Verified `local correction`; implementation behavior is
  correct but interface/proof remains inconsistent.
- **Disposition/route:** `accept`. Remove the obsolete help and fixture input,
  then prove admission without any maintenance-change identity.
- **Status:** Open for the authorized consolidated Execute correction.

## Stage 1 configuration and limitations

- **Profile:** `stage-1-reviewer`; Codex; Producer `gpt-5.6-sol`/low; selected
  and requested reviewer `gpt-5.6-sol`/medium. Actual reviewer model/reasoning
  was not independently exposed.
- **Limitations:** The deleted tarball/disposable root could not be replayed;
  external publication absence cannot be proven from local refs alone. The
  reviewer made no writes and no acceptance judgment.
