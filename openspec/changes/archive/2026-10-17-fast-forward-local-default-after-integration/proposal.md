# Proposal

## Why

When OSGK publishes approved work, the remote default branch moves forward but
the owner's local default branch stays where it was. `integrate` builds and
pushes the merge in a temporary worktree and deliberately leaves the caller's
checkout alone (`default-branch-integration`, "Integration preserves checkout").
`branch-cleanup` then removes residue but never updates local `main`. After each
Improvement Capture, Roadmap Develop or Change Complete publication, the main
checkout therefore falls behind `origin/main`.

This happened twice on 2026-10-17. While this change was being initiated,
`isolate-direct-side-work` was published as `95b0d6ef` while the main checkout
at `/home/ubuntu/Dev/openspec-governance-kit` stayed at `c424fb5c`. The owner had
to approve a manual `git merge --ff-only` before a new workspace could branch
from the current tip.

**Core requirement (owner):** improvement and roadmap updates must not cause the
main checkout to fall behind. The same applies to every other OSGK publication.

## What Changes

1. **Cleanup advances local default after verified publication.** In published
   mode only, after cleanup has fetched and verified the remote default tip `T`,
   `./osgk branch-cleanup` brings the local default branch up to `T`, but only
   by a pure fast-forward (local default is an ancestor of `T`):
   - If no worktree holds the default branch, it moves the ref with
     `git update-ref refs/heads/<default> T <old>`, which fails if the ref has
     moved in the meantime.
   - If the primary (main) checkout holds it, has no uncommitted tracked
     changes, has no operation in progress and is not the invoking or startup
     checkout, it runs `git merge --ff-only --no-overwrite-ignore T` there.
   - Otherwise it leaves the local default unchanged and reports why: absent
     local branch, local commits not in `T`, uncommitted tracked changes, an
     operation in progress, untracked or ignored files in the way, held by a
     non-primary worktree, held by the invoking checkout, or default moved.
   - **Never blocking.** No outcome, including a failed or unverifiable update,
     changes the cleanup or integration status or exit code. The agent sees a
     one-line note and carries on.
2. **Additive result field.** `osgk-branch-cleanup/v1` gains `localDefault`:
   `{status: advanced|current|retained|not-applicable, before, after, reason}`.
   The schema version is unchanged.
3. **Documentation.** Operations' integrate and shared-cleanup passages and the
   `--help` text describe the new step and its non-blocking report.

Every route that publishes already runs published-mode cleanup afterwards:
`integrate` (Capture, Roadmap Develop, install/upgrade) and Change Complete's
direct published route. So the fix lives in one place and also keeps working
after roadmap item 5 moves Change Complete onto `integrate`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `default-branch-integration`: adds one requirement for fast-forwarding the
  local default after published cleanup, with its reporting. This changes
  accepted behaviour, so `skip_specs` does not apply.

## Impact

- Code: `.openspec-kit/lib/branch-cleanup.mjs` only. `integrate.mjs` is
  unchanged; it already embeds the cleanup result.
- Tests: focused cases in `tests/branch-cleanup.test.mjs`, one integrate-route
  test in `tests/default-branch-integration.test.mjs`, and one minimal live
  check of agent handling of a `retained` note (design Decision 5).
- Documentation: `.openspec-kit/standards/operations-and-handoffs.md`, plus the
  cleanup `--help` text.
- No Windows host action is planned.

## Non-goals and boundaries

- `--dry-run` (inventory) stays read-only apart from the existing fetch. The
  Capture/Roadmap entry sweep does not advance local `main`.
- `--local-only` mode is unchanged. It already requires local default to equal
  `M`, and it reports `localDefault.status: not-applicable`.
- `integrate` itself and its caller-checkout guarantee are unchanged.
- No reset, stash, force, branch switch, merge commit or rebase anywhere.
  Untracked and ignored files (such as `.osgk/` and `dist/`) never block the
  update and are never touched.
- Merges made outside OSGK (GitHub UI or by hand) are picked up at the next OSGK
  publication, not when a session starts. The owner accepted this gap.

## Authority, origin and boundaries

- **Owner objective:** "Initiate it now." in Pi session
  `01a14794-5c2b-73b3-ae6e-f7c8c8dd3d0b` (Paseo agent
  `79f0cea2-b106-4f73-8a9a-cce7ba7b6d26`), after discussion of local `main`
  falling behind.
- **Confirmation:** in that session the owner answered "I approve this." to the
  standalone route and scope, then "Continue, yes." to fast-forwarding local
  `main` to `95b0d6ef` and launching this planning session. In this session
  (Paseo agent `31d9f7af-c3a6-48e8-94b0-1fadad809c26`) the owner stated the core
  requirement above and answered "Approve" to narrowing the scope to option 2:
  no fast-forward during `--dry-run`, so the sweep requirement was dropped.
  During Plan Review round 1 the owner answered "Agree with both. Please
  continue." That answer accepted that a session using the main checkout may
  see clean files move forward (finding 4), and made a failed fast-forward a
  reported note that never blocks. The owner then approved ("Okay, I approve
  that.") adding an integrate-route test and one minimal live check, and
  directed that Change Execute run on GPT 6.1 low.
  Planning confirmation grants no implementation authority.
- **Roadmap relationship:** standalone, by informed owner decision.
  `direct-integration-and-clean-branches` has the matching goal, but none of its
  items advances local `main`. Item 1 (done) built `integrate` and
  `branch-cleanup` "without touching the operator's checkout". Item 5 (proposed)
  moves Change Complete onto `integrate` and edits `integrate` and the
  completion flow, while this change edits only `branch-cleanup`. The overlap is
  small, and whichever lands second may need a minor rebase. This change writes
  no roadmap status, item, pointer or link.
- **Base:** `main` at `95b0d6ef8c35160c82655f3608a5e01e83a1c5ac` (= `origin/main`).
- **Publication policy:** `balanced`, reused from `AGENTS.md`.

### Improvement packets

- **Scanned:** the five active packets. None concerns local default-branch
  currency, so none is used or changed.

### Accepted-owner reconciliation

Checked against `default-branch-integration`:

- "Integration preserves checkout and verifies the actual merge tree" is
  unchanged-compatible, because the invoking or startup checkout is excluded
  from the update (design Decision 1, step 5).
- "Local-only completion cleanup preserves its publication boundary" and
  "Local cleanup takes an explicit qualified default" are unchanged-compatible,
  because local-only reports `not-applicable` and makes no local-default change.
- "Cleanup requires current safe local and remote state" covers branch removal
  only. The new step adds no removal.
- "Qualified native cleanup and canonical release identity" (line 195,
  "Caller/primary paths SHALL remain protected") is unchanged-compatible. That
  protection is from removal, and the ADDED requirement states it is unchanged
  and that the clean fast-forward is the only primary effect.
- "Command results distinguish integration cleanup and uncertainty" is
  unchanged-compatible. `localDefault` is not a cleanup effect on residue, so a
  non-blocking `retained` report is truthful and is never represented as an
  advance.
- The capability Purpose ("without disturbing the operator checkout") is kept
  for the same reason as the first item.
