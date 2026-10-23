# Plan Review

## Round 1 (automatic entry from Change Initiate)

### Preflight

- **Entry:** automatic, from Change Initiate checkpoint `5d2f4a46`.
- **Placement:** branch `change/remove-archived-evidence-history`, base
  `a16deeb5`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/remove-archived-evidence-history`,
  clean.
- **Readiness:**
  - `isPlanningComplete: true`;
  - proposal, design and tasks are done;
  - specs are skipped (`skip_specs: true`);
  - strict validation passes.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  remove-archived-evidence-history --target-ref main --json` returned
  `passed`. No paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Deep, because the plan rewrites shared
  history destructively. **Mode:** isolated Stage 1.
- **Reviewer:** `pi-reviewer`, `claude-bridge/claude-opus-5-5` at `medium`,
  through the `stage-1-plan-review` role. Requested and observed match. Session
  `e057ea61-0879-4ad9-93e6-9c66731d892d`. Validation reported no problems.

### Stage 1 result

Seven findings (RF1 to RF7). The reviewer's full text is in the helper result
for session `e057ea61`. Each finding is summarized under its disposition
below.

### Stage 2 checks by the presiding session

- **RF1 confirmed.**
  - `scripts/osgk-release-bundle.mjs` hard-codes
    `SUPPORTED_COMPATIBILITY_TAGS` (`v0.3.0` to `v1.9.7`, 29 tags) and
    `SUPPORTED_PRETAG_SOURCES` (three commit IDs).
  - `supportedCompatibilityCatalog()` runs `rev-parse` on all of them.
  - Accepted specs `release-readiness` ("Release compatibility manifests are
    finite and current-state based") and `toolkit-upgrade` ("Supported v1 and
    v2 migration is finite and current-state based") require these exact
    identities.
- **RF2 confirmed** by a read-only GitHub API query on 2026-10-23 for
  `Domestic0641/openspec-governance-kit` (private).
  - There are 35 releases. `v1.9.9` to `v2.3.5` (34) are `immutable: true`.
    `v1.9.8` is not. Tags `v0.3.0` to `v1.9.7` have no release.
  - GitHub's immutable-releases documentation says: "Once an immutable
    release is published, its associated Git tag is locked to a specific
    commit, cannot be changed, and cannot be deleted while the release
    exists." It also says: "If you delete the immutable release, you can delete
    the tag, but you cannot reuse the same tag name."
  - So `v2.3.5` cannot be re-pointed. Keeping any of the 34 tags keeps old
    history, including scope A, reachable on origin and in any clone that
    fetches tags.
- **Branch protection:** `main` is not protected.
- **RF7 confirmed.** The `require-live-agent-behaviour-checks` worktree no
  longer exists.

### Dispositions

| Item | Disposition | Class | Route |
|---|---|---|---|
| RF1 | Accepted, blocking. Deleting `v0.3.0`–`v1.9.7` and rewriting the three pre-tag commits breaks release builds and v1 upgrade support, which accepted specs require. | Protected meaning | Owner decision, then Change Update |
| RF2 | Accepted, blocking. The confirmed tag outcome ("delete 63, recreate `v2.3.5`") is impossible. Any outcome that keeps immutable releases leaves the evidence reachable through their tags. | Protected meaning | Owner decision, then Change Update |
| RF3 | Accepted. D6 must force-update or delete and refetch changed local tags, and AE5 must check local tags. | Within meaning | Change Update after the decision |
| RF4 | Accepted. The scratch clone must drop non-branch refs explicitly, and the install refspecs must be exact. | Within meaning | Change Update after the decision |
| RF5 | Accepted. Owner Gate 1 records the named waiver. Each in-flight change's next phase requalifies on rewritten IDs. The owner confirms rewriting the published `proportional-fresh-context-review-routing`. | Within meaning, except the published-branch confirmation, which goes to the owner | Change Update after the decision |
| RF6 | Accepted. Impact must list the `cli-agent-actions` brief citation and the removed `evaluation/*.md` files. The `docs/testing.md` session-evidence transport guidance needs a decision. The experiment-readiness observation duty needs a check. | Within meaning, unless the docs decision widens scope | Change Update after the decision |
| RF7 | Accepted. Refresh D6 and add a missing-row rule to task 1.1. | Within meaning | Change Update after the decision |

### Owner decision required

The confirmed protected meaning cannot be delivered as confirmed. The plan
is **not stable**. No Change Update has been made. The decision packet is
in the session handoff for this round.

### Owner decision and Change Update

- **Owner:** "option 1." on 2026-10-23. This means cleaning the tree without
  a rewrite and keeping the branch alignment. The owner confirmed the
  protected-meaning correction in reply to the round 1 decision packet.
- **Effect on the findings:**
  - RF1 and RF2 are resolved by the new outcome: no tag, release or history
    effect.
  - RF3 and RF4 are moot, because there is no rewrite.
  - RF5: no relied-upon checkpoint is rewritten. The in-flight branches
    requalify on their next phase. The published
    `proportional-fresh-context-review-routing` is excluded.
  - RF6: Impact lists the citations and the `evaluation/*.md` files. The
    proposal records the experiment-readiness and docs decisions.
  - RF7: the design table lists the four existing worktrees only.
- **Update:** proposal, design and tasks were rewritten to the option 1
  meaning. The plan returns to Plan Review Preflight for round 2.

## Round 2 (Change Update return)

### Preflight

- **Checkpoint:** `59b630bd`, clean. Strict validation passes. Practice
  archive `passed`, with no paths.
- **Coverage:** `effectively new`, because the plan was replaced outright
  (rewrite → clean tree). **Rigor:** Focused. **Mode:** isolated Stage 1.
- **Reviewer:** `pi-reviewer`, `claude-bridge/claude-opus-5-5` at `medium`.
  Requested and observed match. Session
  `50786d93-c3f5-48a5-83e7-f9352e658c00`. Validation reported no problems.
- **First dispatch output:** the first dispatch's output was not captured.
  `paseo ls` showed no round 2 reviewer session, so no session had started.
  The single re-dispatch completed.

### Stage 2 checks by the presiding session

Branch state relative to `main` (`a16deeb5`):

| Branch | Contains `main` | Behind / ahead | Merge commits |
|---|---|---|---|
| `change/fix-confirmation-tool-error-status` | yes | 0 / 11 | 1 |
| `change/scope-handoffs-and-number-sessions` | no | 47 / 4 | 1 |
| `change/session-memory-admission` | no | 41 / 13 | 1 |
| `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs` | no | 43 / 0 | 0 |

`./osgk-test` (fast tier) and `./osgk-test --integration` (integration tier)
are the repository's runners.

### Dispositions

| Item | Disposition | Class | Route |
|---|---|---|---|
| RF1 | Accepted. A rebase onto unchanged `main` gives no evidence benefit, and it rewrites reviewed local checkpoints against `governed-git-lineage.md`. The proposed replacement is: fast-forward the roadmap branch; merge `main` into the two behind change branches. | Protected meaning (alignment method) | Owner decision |
| RF2 | Accepted (verified). The branch already contains `main` and is in Change Complete. Skip it. | Within meaning; part of the RF1 decision | Owner decision, together with RF1 |
| RF3 | Accepted. The `docs/testing.md` reader path ends at removed observations. A one-sentence note naming the commit where they remain is the smallest fix, but it adds a documentation edit. | Protected meaning (scope) | Owner decision |
| RF4 | Accepted. The non-goals "transport guidance unchanged, no prevention" were set by the presiding session, not by the owner. The result is a one-time removal that future lifecycle evidence can re-add. | Protected meaning | Owner decision |
| RF5 | Accepted. Use `./osgk-test` and `./osgk-test --integration`. | Within meaning | Change Update |

The plan is **not stable**. A decision packet has gone to the owner.

### Owner decision and Change Update

- **Owner:** "the roadmap branch can be deleted. otherise approve." on
  2026-10-23. This answers the round 2 questions:
  - RF1 and RF2 approved: merge `main` into the two behind branches and skip
    the completing branch;
  - the roadmap fast-forward is replaced by deleting the branch and its
    worktree;
  - RF3 option 2a: the docs note;
  - RF4 option 3a: one-time cleanup, no prevention.
- **Update:**
  - Proposal: What Changes, Non-goals, Impact, Origin, Evidence and
    Documentation Plan.
  - Design D3 and the new D4.
  - Tasks 1.1, 2.4, 2.5 and 3.1.
  - RF5 is applied: `./osgk-test` and `./osgk-test --integration`.
  - AE1 now checks the deletion commit only.
- The plan returns to Plan Review round 3.

## Round 3 (Change Update return)

### Preflight

- **Checkpoint:** `0cfda6a4`, clean. Strict validation passes. Practice
  archive `passed`, with no paths.
- **Coverage:** `bounded`. The return applies exact owner decisions to D3
  and D4 plus RF5. **Rigor:** Verification. **Mode:** context-integrated
  Stage 1 in the presiding session.

### Stage 1 and Stage 2

- **R3-1:** proposal Non-goals ("rebases it when it resumes") and the
  Smallest-outcome chosen row still said "rebase". Corrected mechanically to
  the approved merge, skip and delete meaning. Meaning is unchanged.
- Checked:
  - What Changes, D3, D4, tasks and the Evidence and Documentation Plans are
    coherent;
  - AE1 targets the deletion commit only;
  - the docs edit is owner-approved (2a) and scoped to one sentence, with a
    no-behaviour-change classification;
  - no existing commit is rewritten;
  - `skip_specs: true` still holds, because no accepted behaviour changes.
- Planning readiness: `isPlanningComplete: true`. All tasks are trackable
  and carry their settled realization.

### Acceptance preview

- **AE1:** exact deletion.
- **AE2:** `./osgk-test`, `./osgk-test --integration`, strict validation and
  `git diff --check`, compared with the baseline.
- **AE3:** branch alignment per D3.
- **Human Acceptance 1:** the owner accepts after Change Review.

None is inferred.

### Result

**Stable.** Execution authority: the owner's confirmed meaning ("approve
all."), as corrected by "option 1." and "the roadmap branch can be deleted.
otherise approve." (2026-10-23). Next: Change Execute in a fresh session.
