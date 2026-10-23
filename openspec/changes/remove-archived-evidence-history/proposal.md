# Proposal

## Why

The repository pack is 53 MiB. Most of it is bulky run output kept in
archived change records: raw transcripts, captures, JSON dumps and logs. The
tip tree alone holds about 3,267 such files (about 114 MB). The largest is
`openspec/changes/archive/2026-10-10-confirm-governed-frame/` (about 1,700
files). Older versions in history add more. The owner does not want this
evidence history. Deleting the files in a new commit would leave every old
version in history, so the repository would not get smaller. Only a history
rewrite removes them.

## What Changes

1. **Remove scope A from every commit.** A filter rewrite of `main` and every
   other branch removes the bulky evidence files (scope A, defined exactly in
   design D1). The compact Markdown records (`evidence.md`, `findings.md`,
   `plan-review.md` and any other `.md`) stay, so archived changes still read.
   Commit history, authors, dates and messages stay. Commit IDs change.
2. **Tags: start fresh.** Delete the 63 `v*` release tags older than
   `v2.3.5`. Recreate only `v2.3.5`, on the rewritten equivalent of its
   current commit, because `scripts/release.mjs` uses the highest remote
   `vX.Y.Z` tag as its release baseline and fails with no tag at all.
3. **Push gate.** The force-push of the rewritten branches and the tag
   deletion and recreation on origin run only after a separate owner go-ahead,
   given after the owner has seen the verified result.
4. **Align every checkout.** After the push, every local checkout and branch
   is brought up to date with the new `main`. A backup ref is made first for
   each branch touched. The four unpushed branches are rebased onto the new
   `main`, and any rebase conflict that needs judgment stops for the owner.

## Non-goals

- Removing the `.md` summaries (scope B was declined).
- Removing evidence from **active** (unarchived) changes on in-flight
  branches. Their evidence is still in use by pending reviews.
- Editing archived records, packets or roadmaps that cite removed paths or
  old commit IDs. Those citations are left dangling as accepted.
- Recreating any release tag other than `v2.3.5`, or keeping historical
  release compatibility.
- Adding new ignore rules or tooling to prevent future bulky evidence. The
  accepted `live-behaviour-checks` rule already forbids committing raw run
  output.
- Installing software. `git filter-repo` is not installed, so the rewrite
  uses `git filter-branch`, which is already available.
- Garbage collection on GitHub, and other clones on other machines (see
  Risks).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. This is a one-time repository maintenance operation
and changes no capability or behaviour contract. No accepted spec requires
keeping raw run output. `live-behaviour-checks` "compact per-run record" and
`experiment-readiness` provenance retention already say raw transcripts are
not retained. The operations standard's "Preserve relied-upon checkpoints"
rule is not changed: the owner **waives** it for this operation only (see
Origin), and that waiver is recorded as waived, not passed.

## Impact

- Every commit ID in `main` and all branches from the first commit touching
  scope A onward. That is nearly all of `main`, since the oldest evidence is
  from August.
- Origin refs `main`, `change/proportional-fresh-context-review-routing`,
  `change/require-live-agent-behaviour-checks`,
  `archive/change/collect-agent-session-telemetry`, this change's branch if
  published, and all 64 tags.
- The local main clone `/home/ubuntu/Dev/openspec-governance-kit`, its six
  linked worktrees and all its local branches.
- Commit IDs and paths cited in archived records, packets and roadmaps stop
  resolving. Example: `improvements/features/windows-paseo-workspaces-and-session-handoffs/evidence.md`
  line 49 names a removed `.json.gz` capture.
- `v2.3.5` points at a new commit with the same files minus scope A. Anyone
  holding the old commit ID for it keeps a stale ID.

## Risks

- **Stale clones.** Any clone not in the alignment list, such as one on a
  Windows host, still holds old history. Pulling or pushing from it without
  a reset would merge old history back in. The evidence records a reset
  runbook for the owner. This change runs nothing on Windows hosts.
- **Old objects on GitHub** stay reachable by ID until GitHub garbage-collects
  them. That is outside this change's control.
- **Branch protection** on `main` could reject the force-push. That stops the
  push for an owner decision; there is no workaround.
- **This change's own branch is rewritten too.** Its planning commits contain
  no scope-A paths, so their trees are unchanged, but their IDs change. The
  executor continues on the rewritten branch.

## Origin and planning authority

- **Owner direction.** After the accepted `require-live-agent-behaviour-checks`
  removed its own live evidence, the owner asked "what other test evidence
  should be cleansed from git", then said "lets drop ALL the evidence history
  from the repo. its not wanted." Worried about breaking checkouts and
  branches, the owner moved from DIRECT to a governed change ("approve.").
  The owner then answered the protected-meaning questions:
  - scope **A**;
  - "i dont need historical release comptability we can start fresh", refined
    to option **(a)**: filter, drop the old tags;
  - recreate only the immediate past tag `v2.3.5`;
  - push gate "ok";
  - "i want everything up to date and aligend with main once we hve cleaned up
    the extraneous evidence", with rebasing of the four unpushed branches.

  The owner confirmed all of this with "approve all." on 2026-10-23, then said
  "ok" to backing up and resetting local `main` to `origin/main` (backup
  `refs/backup/pre-align-local-main` at `482dea2e`). Source: Pi session
  `01a1698a-3ef1-706c-9739-535f627bb6d4`.
- **Relied-upon-checkpoint waiver.** By confirming the rewrite of `main` and
  all branches, the owner waived the operations standard's relied-upon
  checkpoint rule for this operation. It is recorded as **waived**.
- **Roadmap relationship: standalone.** No active roadmap covers repository
  history or size. `cli-agent-actions` and
  `owner-configured-models-toward-automated-lifecycle-handoffs` are unrelated.
  No roadmap status, link or sequencing is written.
- **Dependency.** Change Complete for `require-live-agent-behaviour-checks`
  has merged. `origin/main` is `a16deeb5`.
- **Placement.** Branch `change/remove-archived-evidence-history` from `main`
  at `a16deeb5ba447ad93e958d01704a51b8cce9a0af`, Paseo workspace
  `wks_7c7c55bdc0140b03`, worktree
  `/home/ubuntu/.paseo/worktrees/2zzjpg1o/remove-archived-evidence-history`.
  Publication policy is `balanced` (recorded in `AGENTS.md`).

### Improvement packet scan

All active packets under `improvements/` were inspected. None is used or
changed. None proposes removing evidence history.
`windows-paseo-workspaces-and-session-handoffs/evidence.md` cites a removed
path and is left as a dangling citation (Impact).

## Smallest complete outcome

| Baseline | Result | Verdict |
|---|---|---|
| Delete commit, no rewrite | Clean tree, IDs kept, repository still ~53 MiB with evidence in history | Rejected: the owner wants the history gone |
| Rewrite `main` only | Other branches keep the objects and reintroduce them on merge | Rejected: incomplete |
| New single-root history | Smallest, but loses all log and blame | Rejected: owner chose (a) |
| Filter `main` and all branches, drop old tags, keep `v2.3.5`, align checkouts | Meets the goal | **Chosen** |

- **Removed:** retagging all 64 releases (owner declined), scope B, installing
  `git filter-repo`, and prevention tooling.
- **Retained complexity and its reason:**
  - recreating `v2.3.5`, because the release command needs a baseline tag;
  - rebasing the four branches, because the owner asked for every checkout
    aligned with `main`;
  - keeping a backup mirror, because the rewrite is otherwise irreversible;
  - the push gate, which the owner chose.

## Evidence and Acceptance Plan

All records go in `evidence.md` in this change.

### Automated Evidence 1: Dry-run inventory

Before rewriting, list every distinct scope-A path across all refs in scope,
with blob count and total bytes, grouped by top directory. The list must also
confirm that no path outside D1 matches, especially
`.openspec-kit/docs/generated/governance-actions.html` and any active change's
evidence. Record the summary and the full list's location.

### Automated Evidence 2: Rewrite verification

For every rewritten ref:

- the commit count is unchanged;
- authors, committers, dates and messages are unchanged;
- `git diff --name-only <old> <new>` lists only scope-A paths.

Across the scratch repository, `git rev-list --objects --all` lists no
scope-A path. The old→new map covers every rewritten commit. The repository
size before and after `gc` is recorded.

### Automated Evidence 3: New main still works

On the rewritten `main` tip, the full test inventory (`node --test` over
`scripts/test-inventory.mjs` as in `docs/testing.md`), strict OpenSpec
validation (`openspec validate --all --strict`) pass. The before and after results are compared, and any difference is
explained.

### Automated Evidence 4: Release baseline

After the push, `git ls-remote --tags origin` lists exactly one `v*` tag,
`v2.3.5`. It points at the mapped commit, whose tree equals the old `v2.3.5`
tree minus scope A. `suggestReleaseTags()` from `scripts/release.mjs` returns
base `v2.3.5`.

### Automated Evidence 5: Alignment

For every checkout in D6, record before and after state:
- the backup ref;
- the branch tip;
- the relationship to the new `main` (`git merge-base --is-ancestor`);
- a clean status.

Also record that no local ref outside `refs/backup/` and the stash still
reaches a scope-A blob.

### Owner Gate 1: Push go-ahead

Before any push, the owner sees AE1 and AE2 and gives an explicit go-ahead.
Without it, nothing is pushed and nothing is aligned.

### Human Acceptance 1

After Change Review, the owner accepts the result. Deleting the backup mirror
and backup refs, and the final local `gc`, need a separate owner instruction
at or after acceptance.

## Documentation Plan

No documentation change. The operation changes no capability, procedure or
documented behaviour. It modifies no documentation or instructions that
influence agent behaviour, so no live behaviour check applies. The reset
runbook for other clones is an evidence record, not project documentation.
