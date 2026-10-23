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
