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
2. **Align the in-flight branches with `main`.** The four unpushed local
   branches are rebased onto `main`, each with a backup ref first:
   - `change/fix-confirmation-tool-error-status`;
   - `change/scope-handoffs-and-number-sessions`;
   - `change/session-memory-admission`;
   - `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`.

   A rebase conflict stops that branch for the owner. The main clone is
   already aligned (`main` = `origin/main`).

## Non-goals

- Rewriting history, or deleting, moving or recreating tags or GitHub
  releases.
- Reducing repository or clone size.
- Removing `.md` records from archived changes (scope B was declined).
- Removing evidence from active, unarchived changes on in-flight branches.
- Editing records, packets or roadmaps that cite removed paths. Those paths
  remain in history at their cited commits.
- Changing the `docs/testing.md` "Agent session evidence transport" guidance,
  or adding ignore rules or tooling to prevent future bulky evidence.
- Rebasing or pushing the published
  `change/proportional-fresh-context-review-routing`. Its owning lifecycle
  rebases it when it resumes.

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
- The four in-flight branches get new commit IDs for their own unpushed
  commits. Their next lifecycle phase requalifies against the rebased tip.
  None of these branches is published, so no relied-upon checkpoint changes.
- After this change merges, those branches are one commit behind `main`
  again. They pick that commit up through their normal rebase.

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
| Delete scope A in one commit and rebase the four branches | Clean tree, nothing breaks | **Chosen** |
| Do nothing | Evidence stays in the tree | Rejected: owner wants it gone |

Retained complexity: the branch rebases, because the owner asked for every
checkout aligned with `main`.

## Evidence and Acceptance Plan

All records go in `evidence.md` in this change.

### Automated Evidence 1: Exact deletion

The D1 script is checked against the named cases in task 2.1. The deleting
commit's `git diff --name-status --no-renames a16deeb5..HEAD`, excluding this
change's own directory, lists only `D` entries. Every listed path is selected
by D1, and every D1-selected path in `a16deeb5`'s tree is listed. The record
includes the count and bytes.

### Automated Evidence 2: Nothing depends on the files

On the change tip:
- the full test inventory (`node --test` over `scripts/test-inventory.mjs`);
- `openspec validate --all --strict`;
- `git diff --check`.

All pass. The results are compared with the same run on `a16deeb5`, and any
difference is explained.

### Automated Evidence 3: Branch alignment

For each of the four branches, record:
- the backup ref;
- the old and new tips;
- `git merge-base --is-ancestor main <branch>`;
- clean worktree status.

Or record the stopped conflict.

### Human Acceptance 1

After Change Review, the owner accepts the result.

## Documentation Plan

No documentation change. The change alters no capability, procedure or
documented behaviour. It modifies no documentation or instructions that
influence agent behaviour, so no live behaviour check applies.
