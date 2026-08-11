# Plan review

## Review baseline and scope

- **Entry:** automatic from Change Initiate
- **Immutable initiating base:**
  `cff2d11f60370e010b3bffe6e003686d8b699f2b`
- **Separable concurrent predecessor:**
  `07772595daa00382f979f38ddf862b2195c7d4cd`
- **Initial plan checkpoint:**
  `60df98896409a1eb0e9c28dbfa4ed32edcd8a28c`
- **Coverage:** new
- **Rigor:** Focused challenge
- **Stage 1 mode:** isolated, read-only
- **Profile:** `stage-1-reviewer`
- **Producer:** Codex, `gpt-5.6-sol`, medium reasoning
- **Selected/requested reviewer:** Codex, `gpt-5.6-sol`, high reasoning
- **Actual reviewer:** Codex, `gpt-5.6-sol`, high reasoning; no override or
  fallback
- **Roadmap relationship:** standalone; no active roadmap and no roadmap effect

The plan changes one accepted `governed-review` requirement and the shared
checkpoint procedure. The separately active
`add-proportional-improvement-review` plan has distinct artifacts,
implementation surfaces, and accepted capability; possible broad README or
test-file contact is sequenceable and creates no current evidence overlap.

## Stage 1 findings and Stage 2 dispositions

### Review Finding 1: Publishing endpoints and refs are not defined

- **Source and checkpoint:** isolated Stage 1 at `60df988`.
- **Concern:** “Relevant configured publishing remote/ref” does not establish
  which endpoint and refs must be observed.
- **Evidence:** Git can use different fetch and push URLs, restricted fetch
  refspecs, branch-specific remotes, `pushRemote`, `remote.pushDefault`,
  multiple destinations, and publishing refs that contain rather than equal
  the predecessor. Automated Evidence 1 did not enumerate those topologies.
- **Assessment:** valid blocking plan defect; protected outcome is unchanged.
- **Disposition:** `accept`; corrected through Change Update after the owner
  selected the lean fail-closed design.
- **Required correction:** Define a conservative inspectable publishing-
  endpoint/ref algorithm and exact ambiguity cases; extend Automated Evidence
  1 to differing fetch/push endpoints, excluded refspecs, multiple remotes, and
  ancestor containment.
- **Roadmap effect:** none.

### Review Finding 2: Current refs cannot prove never-published history

- **Source and checkpoint:** isolated Stage 1 at `60df988`.
- **Concern:** The plan calls absence from freshly observed refs proof that the
  working commit is unpublished.
- **Evidence:** A publishing ref may have contained the commit and later moved
  or been deleted while another clone retains it. Current Git refs cannot prove
  the historical negative. The acknowledged publish-after-check race is a
  different limitation.
- **Assessment:** valid protected-meaning gap. The owner must choose between a
  practical current-ref safety claim and an architecture that supplies durable
  never-published proof or avoids branch-visible provisional commits.
- **Disposition:** `accept`; owner selected the recommended practical current-
  ref boundary and lean fail-closed design.
- **Recommended decision:** Preserve one-commit convergence and define the
  claim honestly as “not currently reachable from every declared, freshly
  observed publishing ref,” add a published-then-ref-moved limitation and
  scenario, and retain fast-forward-only Sync as defense in depth.
- **Alternative:** pursue a broader private/off-branch provisional-checkpoint
  architecture or eliminate amendment; either changes the confirmed checkpoint
  architecture and requires new protected meaning.
- **Owner decision:** Preserve one-commit convergence using the narrow current-
  ref claim, record that Git cannot prove historical non-publication, and avoid
  automatic race recovery because its routine and implementation overhead is
  disproportionate.
- **Roadmap effect:** none.

### Review Finding 3: Race recovery lacks lifecycle ownership

- **Source and checkpoint:** isolated Stage 1 at `60df988`.
- **Concern:** A race may occur while automatic Stage 2 is adding only a review
  record, but the plan does not assign the required successor owner, prefix,
  message, authority transfer, or postconditions.
- **Evidence:** Current rules finalize a published run and permit a successor
  for qualified remaining correction. A review-record-only race has no Change
  Update or Change Execute correction to own that successor under the frozen
  plan.
- **Assessment:** valid blocking plan defect; the recovery remains within the
  same reliability outcome.
- **Disposition:** `accept`; corrected by removing automatic successor recovery
  and requiring an exact stop report for separately qualified recovery.
- **Required correction:** Use one cheap post-amendment local observation,
  preserve the predecessor, provisional amendment, intended tree, and ref
  relationship, and stop without lifecycle transfer or ref mutation.
- **Roadmap effect:** none.

## Delta applicability and plan status

OpenSpec 1.8.0 reports one complete `MODIFIED governed-review` requirement.
Direct comparison preserves all nine accepted scenarios and adds four
publication-specific scenarios. Strict validation passes. No `skip_specs`
marker exists, which correctly matches the behavioral delta.

The owner resolved Review Finding 2 and approved the lean fail-closed
correction. Change Update revises the proposal, requirement, design, tasks, and
this record, then returns the complete plan to bounded Plan Review. No
implementation, Git configuration change, push, publication, or roadmap effect
is authorized.
