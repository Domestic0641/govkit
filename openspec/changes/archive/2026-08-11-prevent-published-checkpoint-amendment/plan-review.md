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
Direct comparison preserves all nine accepted scenarios and adds five
publication-specific scenarios. Strict validation passes. No `skip_specs`
marker exists, which correctly matches the behavioral delta.

The owner resolved Review Finding 2 and approved the lean fail-closed
correction. Change Update revises the proposal, requirement, design, tasks, and
this record, then returns the complete plan to bounded Plan Review. No
implementation, Git configuration change, push, publication, or roadmap effect
is authorized.

## Bounded recheck after Change Update

- **Prior review checkpoint:** `b51df8d8a682f5239dde2975017012d02fcbd592`
- **Correction checkpoint:** `c49c1d9042864c28b68b7e513157d95802eb8d9a`
- **Coverage:** bounded to the three accepted findings, the owner's
  risk/reward decision, delta applicability, and minimum sufficiency
- **Mode:** context-integrated; no new isolated reviewer was required

The corrected plan resolves all three findings:

1. It defines one supported common publishing topology, a deterministic remote
   precedence, ancestor containment across mapped remote-tracking branches,
   and explicit ambiguity cases that fail closed.
2. It limits the evidence claim to current reachability and expressly states
   that current refs cannot prove a commit was never published historically.
3. It removes automatic race recovery. A detected same-repository publication
   race now produces an exact state report and stop, with no implicit lifecycle
   owner, successor, ref movement, merge, reset, push, or history rewrite.

The owner's risk/reward objection is valid. The initial design overvalued
automatic recovery and did not compare its second network refresh, recovery
state machine, and additional mutation authority with the simpler safe result:
stop. The corrected plan uses one pre-amend refresh only when amendment is
actually contemplated, one cheap local post-check, conservative ambiguity
handling, and user-controlled fast-forward-only pull guidance. This is the
minimum sufficient design for preventing the known unsafe amendment and
automatic-merge failure without adding a helper, hook, controller, hidden
state, Git configuration mutation, or automatic recovery path.

OpenSpec reports one complete `MODIFIED governed-review` requirement with 14
scenarios: all nine accepted scenarios are preserved and five bounded
publication-safety scenarios are added. Preflight and strict validation pass;
the change has no roadmap effect and no unsequenceable overlap with the
separate improvement-review work.

**Bounded recheck result:** `Stable`. The plan is Apply-ready. Execution,
publication, Git configuration changes, and roadmap effects remain
unauthorized pending a separate owner instruction.

## Feedback Item 1: Improvement captures need durable local checkpoints

- **Source:** owner Direction after the prior stable result
- **Target:** `prevent-published-checkpoint-amendment` at `c49c1d9`
- **Correction-run base:** `0a66cea313d98d4ad850d86913a6dce91ec419e1`;
  its CLI-assistance packet commit is a separable predecessor with no changed-
  path or evidence overlap
- **Observation:** New and changed improvement proposals were left as
  working-tree changes rather than receiving an attributable commit
  checkpoint.
- **Assessment:** Valid within-change checkpoint-ownership correction. It
  extends the same shared Operations boundary to one adjacent governed local
  write without changing proposal promotion, lifecycle, or remote authority.
- **Disposition:** `accept`; the owner approved Update 2 after reviewing the
  exact protected meaning, paths, effects, non-effects, and return sequence.
- **Correction:** Require one local `improvement:` checkpoint after an approved
  packet passes fidelity and validation; use a new commit for every later
  approved enhancement; stop uncommitted on mismatch, failed validation, or
  inseparable overlap; preserve all remote and lifecycle gates.
- **Affected surfaces:** proposal, `governed-review` delta, design, tasks,
  Automated Evidence 5, Human Acceptance 1, Operations, Improvement Capture,
  its human guide, checkpoint history, overlap, permission, and external-effect
  claims.
- **Roadmap effect:** none.

This approved correction supersedes the prior Apply-ready result only for the
listed surfaces and returns automatically to bounded Plan Review. It does not
authorize implementation, branch creation, push, draft-PR submission,
publication, acceptance, completion, archive, or roadmap mutation.

### Review Finding 4: Commit authority and cross-change independence needed clarification

- **Source:** bounded context-integrated Plan Review of Feedback Item 1
- **Concern:** The first correction placed the commit after approval without
  requiring the confirmation to disclose that effect, and described the packet
  as reviewed even though the separate proportional-review plan is not yet
  implemented.
- **Assessment:** Valid blocking plan defect introduced by the correction. The
  approved outcome requires explicit authority for the local commit and must
  work independently of change delivery order.
- **Disposition:** `accept`; corrected within the owner's exact Update 2
  authority.
- **Correction:** Disclose the commit effect and proposed message before
  approval; define the checkpoint input as the settled, approved, fidelity-
  verified packet; compose with proportional review when present without
  depending on it; and stop uncommitted when Git, identity, or commit creation
  is unavailable.
- **Roadmap effect:** none.

The corrected delta now reports one complete `MODIFIED` requirement with all
14 prior scenarios and one distinct `ADDED` checkpoint requirement with six
scenarios. The added requirement has no accepted-spec counterpart to preserve;
it neither omits nor replaces the accepted improvement-reporting contract.
Strict validation and `git diff --check` pass. The evidence plan covers exact
authorization, new and enhanced packets, separable dirt, unsafe stops,
successor history, and absence of remote or lifecycle effects.

**Bounded recheck result:** `Stable`. The corrected plan is Apply-ready, but
execution and every remote or lifecycle effect remain unauthorized.
