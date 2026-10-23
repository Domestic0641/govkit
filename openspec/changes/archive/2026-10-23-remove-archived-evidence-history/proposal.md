# Proposal

## Why

Archived change records keep bulky run output: raw transcripts, captures,
JSON dumps and logs. The `main` tree at `a16deeb5` holds about 3,267 such
files (about 114 MB). The largest set is
`openspec/changes/archive/2026-10-10-confirm-governed-frame/` (about 1,700
files). The owner does not want them in the repository.

A history rewrite was planned first, then dropped (see Origin). Plan Review
found three problems with it:

- 34 GitHub releases (`v1.9.9` to `v2.3.5`) are immutable, so their tags
  cannot be moved or deleted.
- Those tags would keep the old history, evidence included, reachable.
- The release builder and accepted upgrade specs depend on the old tags and
  commit IDs.

The owner chose to clean the tree instead, with no rewrite.

## What Changes

1. **Remove scope A from the tree.** One ordinary commit on this change's
   branch deletes every scope-A file (design D1) from the tree. The compact
   Markdown records in archived changes (`evidence.md`, `findings.md`,
   `plan-review.md` and other `.md` files) stay, so archived changes still
   read. History, commit IDs, tags and releases are unchanged. The repository
   does not get smaller: old versions of the files stay in history.
2. **Bring the in-flight branches up to date with `main`, without rewriting
   anything** (design D3):
   - Leave `change/fix-confirmation-tool-error-status` unchanged. It already
     contains `main` and is in Change Complete.
   - Merge `main` into `change/scope-handoffs-and-number-sessions`. Stop for
     the owner on conflict.
   - Merge `main` into `change/session-memory-admission`. Stop for the owner on
     conflict.
   - Delete `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`
     and remove its worktree. It has no commits of its own.

   The main clone is already aligned (`main` = `origin/main`).
3. **One documentation note.** Add one sentence to `docs/testing.md`, next to
   its link to `…/2026-10-10-confirm-governed-frame/evidence/task25-direct-review.md`,
   saying that the linked `evaluation/` observations were removed from the
   tree and remain in git history at commit `a16deeb5`.

## Non-goals

- Rewriting history, or deleting, moving or recreating tags or GitHub
  releases.
- Reducing repository or clone size.
- Removing `.md` records from archived changes (scope B was declined).
- Removing evidence from active, unarchived changes on in-flight branches.
- Editing records, packets or roadmaps that cite removed paths. Those paths
  remain in history at their cited commits.
- Preventing future bulky evidence. This means no change to the
  `docs/testing.md` "Agent session evidence transport" guidance, and no ignore
  rules or tooling. The owner accepted this as a one-time cleanup: evidence
  from in-flight work, such as `session-memory-admission`'s `evidence/*.txt`,
  can still accumulate. Prevention, if wanted, is a separate improvement.
- Rebasing or pushing the published
  `change/proportional-fresh-context-review-routing`. Its owning lifecycle
  updates it when it resumes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None (`skip_specs: true`). Deleting archived run output from the current
tree changes no capability or accepted behaviour:

- No test, script or kit code reads the scope-A files. This was checked with
  `git grep` over code, tests and scripts.
- Release builds and upgrades read tags and commits, which are unchanged.
  `release-readiness` and `toolkit-upgrade` are therefore unchanged and
  compatible.
- `experiment-readiness` requires keeping the smallest authoritative
  observation for a decision-critical value. Archived experiments'
  observations stay retrievable at the commits their records cite, because
  history is unchanged.
- `live-behaviour-checks` already forbids committing raw run output.

No relied-upon checkpoint is rewritten, so nothing is waived.

## Impact

- Deletes scope-A paths under `openspec/changes/archive/**` and the whole
  `evaluation/` directory, including its `.md` files
  (`control-agents-block.md` and three `README.md`). These are the
  owner-confirmed scope A.
- Current-tree citations to removed paths stop resolving in the working tree.
  They still resolve in history. Examples:
  - `roadmaps/cli-agent-actions/architecture-brief.md` line 325
    (`evaluation/confirm-governed-frame/`);
  - `improvements/features/windows-paseo-workspaces-and-session-handoffs/evidence.md`
    line 49.
- `docs/testing.md` gets one added sentence.
- Two change branches get one merge commit each. No existing commit is
  rewritten. After this change merges, they are behind `main` by this change
  and pick it up through their normal lifecycle.
- The roadmap branch and its worktree are deleted.

## Origin and planning authority

- **Owner direction.** After `require-live-agent-behaviour-checks`, the owner
  asked what other test evidence should be cleansed. The owner said "lets drop
  ALL the evidence history from the repo. its not wanted.", moved from DIRECT
  to a governed change ("approve."), and confirmed the original rewrite meaning
  with "approve all." on 2026-10-23. That meaning was scope A, option (a),
  recreate `v2.3.5`, push gate, and rebase and align. The owner then said "ok"
  to backing up and resetting local `main` (backup
  `refs/backup/pre-align-local-main` at `482dea2e`). Source: Pi session
  `01a1698a-3ef1-706c-9739-535f627bb6d4`.
- **Correction.** Plan Review round 1 found the immutable-release and release
  dependency blockers (`plan-review.md` round 1). Presented with three options,
  the owner chose "option 1." on 2026-10-23: clean the tree without a rewrite,
  keep the branch alignment. This replaces the rewrite, tag and push-gate
  meaning. The scope-A definition and the branch-alignment instruction carry
  over unchanged.
- **Round 2 decisions.** Plan Review round 2 presented three questions:
  merge instead of rebase and skip the completing branch; a docs note; and
  one-time cleanup with no prevention. The owner replied "the roadmap branch
  can be deleted. otherise approve." on 2026-10-23. That approves the merges,
  the skip, option 2a (the docs note) and option 3a (one-time cleanup). It
  replaces the roadmap fast-forward with deletion of that branch and its
  worktree.
- **Roadmap relationship: standalone.** No active roadmap covers archived
  evidence. No roadmap status, link or sequencing is written.
- **Placement.** Branch `change/remove-archived-evidence-history` from `main`
  at `a16deeb5ba447ad93e958d01704a51b8cce9a0af`, Paseo workspace
  `wks_7c7c55bdc0140b03`. Publication policy is `balanced`.

### Improvement packet scan

All active packets under `improvements/` were inspected. None is used or
changed.

## Smallest complete outcome

| Baseline | Result | Verdict |
|---|---|---|
| Rewrite all history | Blocked by immutable releases. Kept tags retain the evidence. Breaks release builds. | Rejected (Plan Review round 1) |
| Delete scope A in one commit; merge `main` into the behind branches, skip the completing one, delete the roadmap branch | Clean tree, no commit rewritten | **Chosen** |
| Do nothing | Evidence stays in the tree | Rejected: owner wants it gone |

Retained complexity and its reason:
- the merges and the branch deletion, because the owner asked for every
  checkout aligned with `main`;
- the docs sentence, so a current guide does not lead readers to missing
  files.

## Evidence and Acceptance Plan

All records go in `evidence.md` in this change.

### Automated Evidence 1: Exact deletion

The D1 script is checked against the named cases in task 2.1. The D2
deletion commit's `git show --name-status --no-renames --format= <commit>`
lists only `D` entries. Every listed path is selected by D1, and every
D1-selected path in `a16deeb5`'s tree is listed. The record includes the
count and bytes.

### Automated Evidence 2: Nothing depends on the files

On the change tip:
- `./osgk-test` and `./osgk-test --integration`;
- `openspec validate --all --strict`;
- `git diff --check`.

All pass. The results are compared with the same run on `a16deeb5`, and any
difference is explained.

### Automated Evidence 3: Branch alignment

Per D3, record for each branch:
- the skip reason, the merge result or the deletion;
- the backup ref;
- the old and new tips;
- `git merge-base --is-ancestor main <branch>`, or `git worktree list`
  showing the roadmap worktree is gone;
- clean status.

Or record the stopped conflict.

### Human Acceptance 1

After Change Review, the owner accepts the result.

## Documentation Plan

- **Target:** `docs/testing.md`, the "Oversight boundaries" paragraph that
  links to `task25-direct-review.md` (around line 158).
- **Change:** add one sentence saying that the record's linked
  `evaluation/confirm-governed-frame/` observations were removed from the
  working tree by this change and remain in git history at commit
  `a16deeb5`.
- **Audience:** maintainers reading the testing guide.
- **Proof:** the sentence is present, its link targets resolve, and the
  section is otherwise unchanged.
- **Not changed:** the session evidence transport guidance (owner decision
  3a).
- **Agent behaviour:** `docs/testing.md` is read by agents. The sentence is a
  factual pointer that changes no procedure. No behaviour change is expected,
  so no live check runs.
