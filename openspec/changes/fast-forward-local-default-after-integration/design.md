# Design

## Context

`cleanupBranches` (`.openspec-kit/lib/branch-cleanup.mjs`) runs in three modes:

- **published**: `resolveIntegrationTopology` + `fetchDefault` give a verified
  remote default tip `target`;
- **inventory**: `--dry-run`;
- **local-only**: Completion's explicit `M`.

`integrate.mjs` calls it in published mode after verified publication. It does
this on both the new-merge path (line 175) and the already-integrated path
(line 152), passing the caller checkout as `protectedPaths`, and embeds the
result as `result.cleanup`. Change Complete's direct published route also runs
published cleanup. Nothing currently updates `refs/heads/<default>` locally.

## Goals / Non-Goals

**Goals:** after any verified OSGK publication, the local default equals the
published tip whenever that is a safe fast-forward. Otherwise the result says
exactly why it was left unchanged.

**Non-goals:** changing inventory or local-only behaviour, `integrate`'s
caller-checkout contract, picking up outside merges at session start, or any
recovery of diverged or dirty state.

## Decisions

### 1. One step, in `cleanupBranches`, published mode only

Add `advanceLocalDefault({root, primary, protectedPaths, defaultBranch, target, topology})`,
called once after the candidate loop and before the final status assignment.
Running after the loop keeps candidate containment checks bound to the same
`target` and makes it the last effect. It is skipped for `options.dryRun` and
`options.localOnly`, and `result.localDefault` is then
`{status:'not-applicable', before:null, after:null, reason:'inventory mode'|'local-only mode'}`.
`cleanupResult()` initialises `localDefault:null`, so early stops report null.

Procedure (each step either continues or returns `retained` with the quoted reason):

1. `before = rev-parse --verify --quiet refs/heads/<default>`. If it is absent,
   return `'local default branch absent'` (no branch creation).
2. If `before === target`, return `current`.
3. If `merge-base --is-ancestor before target` fails, return
   `'local default has commits not in published default'`.
4. Recheck `remoteTip(root, topology.remote, topology.ref) === target`, else
   `'default moved before local update'`.
5. Find the holder in fresh `worktrees(root)`, the tree whose `branch === defaultBranch`:
   - **None:** `git update-ref refs/heads/<default> <target> <before>`.
   - **Holder path ≠ `primary`:** `'default held by a non-primary worktree'`.
   - **Holder is in `protectedPaths`** (invoking or startup checkout):
     `'default held by the invoking checkout'`. This preserves `integrate`'s
     "Integration preserves checkout" guarantee.
   - **Holder is the primary checkout:** require
     `git -C primary status --porcelain --untracked-files=no` to be empty, else
     `'main checkout has uncommitted tracked changes'`. Require that none of
     `MERGE_HEAD`, `CHERRY_PICK_HEAD`, `REVERT_HEAD`, `rebase-merge`,
     `rebase-apply` or `BISECT_LOG` exists under
     `git -C primary rev-parse --git-dir`, else `'operation in progress in main checkout'`.
     Then run `git -C primary merge --ff-only --no-edit <target>`.
6. Verify: `refs/heads/<default>` equals `target`, and for the primary-holder
   case `git -C primary rev-parse HEAD` equals `target`. On success return
   `{status:'advanced', before, after:target, reason:'fast-forwarded to published default'}`.

If a Git command fails or verification disagrees, set
`localDefault = {status:'retained', before, after:<observed ref>, reason:<message>}`
and `result.status = 'partial'`, because the effect is uncertain. Ordinary
`retained` outcomes from steps 1–5 do not change `result.status`, matching how
retained candidates are treated.

Use the existing `git`/`out` helpers. `git(root,…)` already runs with
`LC_ALL=C`, and the `-C primary` form uses the same helper with `primary` as
the cwd. No new dependency.

**Rejected:** merging in the main checkout before pushing (it locks or switches
a checkout in use, and the separate-worktree merge already exists); a step in
each workflow (three copies that can drift); a Git hook or scheduled pull
(outside OSGK and unrelated to integration); putting the step in `integrate`
(this would break its caller contract and miss Change Complete's current route).

### 2. Inventory stays read-only (owner decision)

The entry sweep `--sweep --dry-run` keeps its "read-only except fetching"
contract. Outside merges are picked up at the next published cleanup. The owner
accepted this gap in favour of the smallest complete change.

### 3. Result shape

`localDefault` is an additive field on `osgk-branch-cleanup/v1` and needs no
schema bump. The human renderer in `.openspec-kit/bin/branch-cleanup.mjs`
(line 9) prints status and one line per candidate. Add one line after the
candidates when `localDefault` is non-null:
`local default: <status> — <reason>`.

### 4. Smallest complete proof

One new test in `tests/branch-cleanup.test.mjs` uses a temporary repository with
a bare remote, matching the existing fixture style: real Git, `--target` on a
neutral worktree, and fake `gh`/`paseo` on `PATH` only as needed. Each outcome
from the spec scenarios is a short step in that one test:

- unoccupied default behind → `advanced` (the ref equals the remote tip);
- primary holds default, clean with an untracked file → `advanced`, and the
  untracked file is preserved;
- already current → `current`;
- local commit on default → `retained` (local commits), ref unchanged;
- dirty tracked file in primary → `retained`, file content unchanged;
- `MERGE_HEAD` present → `retained` (operation in progress);
- primary is the invoking checkout (run cleanup with `cwd` = primary) →
  `retained` (invoking checkout);
- `--dry-run` → `not-applicable`, ref unchanged.

Advancing the remote between steps uses a second clone that pushes to the bare
remote. Published cleanup with no candidates (`--sweep`, empty eligible set)
needs no release file, which keeps the test independent of candidate removal.
The existing `default-branch-integration.test.mjs` suite must keep passing,
which shows that `integrate`'s embedded cleanup still works. No integrate-level
test is added, because the step lives entirely in cleanup.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/operations-and-handoffs.md`, "Assess and clean integrated residue", step 4 | Add one bullet: published cleanup then fast-forwards the local default to the verified tip under the Decision 1 conditions and reports `localDefault`; inventory and local-only make no local-default change. |
| Same file, "Clean integrated local state" | One sentence noting that a successful published completion leaves local default current or reports why not. |
| `CLEANUP_HELP` in `branch-cleanup.mjs` | One line: "Published mode also fast-forwards the local default when safe (see localDefault)." |

Run the same-context rewrite over the edited paragraphs. No other documents
describe local default currency (checked: `docs/`, `.openspec-kit/docs/governed-git-lineage.md`).

## Risks / Trade-offs

- **The main checkout moves under the owner.** This happens only by a clean
  fast-forward with no tracked changes and no operation in progress, which is
  what `git pull --ff-only` would do. Post-merge hooks in that checkout will run.
- **Concurrent movement.** `update-ref` with an old value and `merge --ff-only`
  are both atomic with respect to the ref. A race produces an uncertain
  `retained` result, never a lost commit.
- **Overlap with roadmap item 5.** That item edits `integrate.mjs` and the
  Change Complete standard. This change edits `branch-cleanup.mjs` and the
  shared cleanup section, so a rebase may be needed in Operations prose only.

## Migration Plan

None. The field is additive and the behaviour applies from the next published cleanup.
