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
- **Execute return:** The preservation check now compares normalized full text,
  headings, episodes, links, and checkpoint identities against immutable base
  `e147a3a`; the complete source suite passes 80/80 from the corrected tree.
- **Status:** Implemented; returns to bounded Change Review.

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
- **Execute return:** Versioned table-driven fixtures now exercise eight route,
  stop, classification, and nonpromotion cases plus three ownership,
  sanitization, conditional-destination, limitation, and no-side-effect packet
  cases. Evidence claims are limited to those deterministic cases.
- **Status:** Implemented; returns to bounded Change Review.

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
- **Owner decision and resolution:** The owner selected `update now` and
  directed phase-owned mechanical synchronization. Roadmap checkpoint
  `5db4384`, Change Update `ec253bd`, Plan Review `ed88ee2`, source-ready
  delivery `bd2807e`, and evidence successor `658e1b1` implement and prove the
  correction. The canonical roadmap now keeps item 11 Active, identifies
  Change Review as the next action, and assigns unambiguous Initiate/Execute
  transitions to their causing phases without separate Roadmap Develop work.
- **Status:** Resolved by bounded Change Review.

## Review Finding 4: improvement destination is unconditional

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** The skill conditions the official repository on supported Kit
  ownership, but the canonical template always proposes that destination.
- **Assessment/class:** Verified `local correction`; this affects ownership and
  external-write safety without changing the planned reporting outcome.
- **Disposition/route:** `accept`. Make the template destination conditional
  and cover project-local and unresolved cases in representative fixtures.
- **Execute return:** The canonical destination is now conditional and the
  project-local and unresolved fixture cases suppress the Kit repository.
- **Status:** Implemented; returns to bounded Change Review.

## Review Finding 5: Toolkit Sync advertises retired input

- **Source/checkpoint:** Isolated Stage 1 at `e39c4be`.
- **Evidence:** Runtime uses the reserved bootstrap probe, but direct CLI help
  still advertises `--source-change` and tests still pass `sourceChange`.
- **Assessment/class:** Verified `local correction`; implementation behavior is
  correct but interface/proof remains inconsistent.
- **Disposition/route:** `accept`. Remove the obsolete help and fixture input,
  then prove admission without any maintenance-change identity.
- **Execute return:** Direct CLI help and fixture inputs no longer expose
  `sourceChange`; bootstrap admission tests pass without maintenance-change
  identity.
- **Status:** Implemented; returns to bounded Change Review.

## Newly exposed follow-up: packaged recovery approval timing

- **Source:** Complete-suite validation of the consolidated correction.
- **Evidence:** The expanded payload made an existing fixed 15-second fixture
  approval arrive before the disclosed plan, yielding `ERR_USE_AFTER_CLOSE`.
- **Assessment/disposition:** Exact test-only `local correction`, newly exposed
  by the first correction and covered by the one permitted follow-up batch.
  Increase the fixture wait to 30 seconds; product approval behavior remains
  unchanged.
- **Resolution:** Focused packaged bootstrap tests pass 11/11 and the complete
  source suite passes 80/80. No further correction cycle is opened.

## Stage 1 configuration and limitations

- **Profile:** `stage-1-reviewer`; Codex; Producer `gpt-5.6-sol`/low; selected
  and requested reviewer `gpt-5.6-sol`/medium. Actual reviewer model/reasoning
  was not independently exposed.
- **Limitations:** The deleted tarball/disposable root could not be replayed;
  external publication absence cannot be proven from local refs alone. The
  reviewer made no writes and no acceptance judgment.

## Bounded Change Review return

- **Target:** Corrected source-ready `6f152f7` and replacement evidence
  successor `97fddd8`.
- **Coverage/mode:** `bounded`; context-integrated Stage 1 over every changed
  surface and invalidated proof. No second reviewer was dispatched.
- **Finding 1:** `resolved`. Immutable-base normalized history proof passes and
  the replacement complete suite passes 80/80.
- **Finding 2:** `resolved`. Eleven representative deterministic cases cover
  the promised route, stop, classification, nonpromotion, sanitization,
  conditional handoff, limitation, and no-effect outcomes.
- **Finding 4:** `resolved`. The canonical destination is conditional and
  non-Kit/unresolved cases do not target the Kit repository.
- **Finding 5:** `resolved`. No direct help or fixture caller uses the retired
  maintenance-change input; reserved-probe admission remains covered.
- **Follow-up timing defect:** `resolved`. The existing fixture now reaches the
  intended after-write recovery path; the complete package/bootstrap subset
  passes.
- **Finding 3:** Still `pending owner decision`; separable and unchanged.
- **Convergence:** The consolidated correction and one newly exposed follow-up
  are complete. No further correction cycle is available or needed.

## Final bounded Change Review return for Finding 3

- **Target:** Source-ready `bd2807e` and evidence successor `658e1b1`, against
  reviewed correction checkpoint `ed88ee2`.
- **Coverage/mode:** `bounded`; context-integrated Stage 1 and presiding Stage
  2 covered every changed source, documentation, fixture, task, evidence, and
  roadmap-dependency surface. No isolated reviewer was dispatched for this
  automatic bounded recheck.
- **Plan and behavior:** The implementation leaves the selected roadmap item
  Active without changing another item, advances its pointer to Change Review
  in the same delivery checkpoint, gives standalone changes no roadmap effect,
  and stops ambiguity for Roadmap Develop. Initiate and Complete ownership and
  strategic roadmap meaning remain unchanged.
- **Proof:** The focused suite passes 9/9, the complete source suite passes
  81/81, strict OpenSpec validation passes, all 42 tasks are complete, and the
  replacement package/disposable proof is internally consistent and bound to
  `bd2807e`.
- **Fresh reader:** Both advisory wording findings were implemented; no
  unresolved documentation finding remains.
- **External-state limitation:** `origin/main` now contains `bd2807e`. This
  workflow performed no push and the local evidence successor remains one
  commit ahead, but local Git cannot attribute the concurrent remote update.
  No tag contains the candidate, and no tarball publication or deployment was
  performed or observed.
- **Result:** Finding 3 is resolved. No material finding or separately
  preservable nonblocking opportunity remains. Change Review is stable and
  Human Acceptance 1–5 remain explicit owner decisions.
