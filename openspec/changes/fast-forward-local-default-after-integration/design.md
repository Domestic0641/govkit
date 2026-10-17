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
5. Find the holder in fresh `worktrees(root)`, the tree whose `branch === defaultBranch`.
   Canonicalise its path with `realpathSync` (falling back to `resolve` if the
   path is missing) before comparing it with `primary` and `protectedPaths`,
   which are already realpaths.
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
     Then run `git -C primary merge --ff-only --no-overwrite-ignore --no-edit <target>`
     with `allowFailure`. If it exits non-zero and the ref, `HEAD` and
     `status --porcelain --untracked-files=no` all still equal their pre-merge
     values, return `'untracked or ignored files in the way in main checkout'`.
6. Verify: `refs/heads/<default>` equals `target`, and for the primary-holder
   case `git -C primary rev-parse HEAD` equals `target`. On success return
   `{status:'advanced', before, after:target, reason:'fast-forwarded to published default'}`.

**Never blocking (owner decision).** Wrap the whole procedure in `try/catch`. Any
other failure, or a verification mismatch, returns
`{status:'retained', before, after:<observed ref or null>, reason:'local default update failed or unverified: <message>; run git merge --ff-only <remote>/<default> when ready'}`.
No `localDefault` outcome ever sets `result.status`, so `integrate` status and
both exit codes are unchanged. This is safe because both update methods are
atomic with respect to the ref: the default ends at `before` or at `target`,
never at an unexpected commit, and publication and branch cleanup have already
finished.

**Not-applicable modes.** Set `result.localDefault` at the start of
`cleanupBranches`, before any validation:
`{status:'not-applicable', before:null, after:null, reason:'inventory mode'|'local-only mode'}`
for `dryRun`/`localOnly`, and `null` otherwise. A local-only run that stops on
its own validation therefore still reports `not-applicable`. A published run
that stops before the step leaves `null`.

**Accepted trade-off (owner decision, finding 4).** The main checkout
`/home/ubuntu/Dev/openspec-governance-kit` is a registered Paseo workspace, so
retaining whenever the primary is Paseo-held would never advance it. The step
therefore does not check Paseo membership for the primary. A session using the
main checkout may see its files move forward, but only when that checkout has no
uncommitted tracked changes, no operation in progress and no local commits.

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
`local default: <status> — <reason>`. For `retained`, the reason already ends
with the manual command where one applies.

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
- untracked file at a path the new remote commit adds → `retained` (files in
  the way), with ref, `HEAD` and the file unchanged;
- ignored file at a path the new remote commit adds → `retained` (files in the
  way), and the ignored file's content is unchanged;
- primary is the invoking checkout (run cleanup with `cwd` = primary) →
  `retained` (invoking checkout);
- default moved: push a further remote commit after `fetchDefault`, simulated
  through the existing fake-`git` wrapper by pushing on the first `ls-remote`
  after the fetch → `retained` (default moved);
- failed update: a fake-`git` wrapper makes `update-ref` exit non-zero →
  `retained` with the failure reason, and the cleanup `status` and exit code are
  identical to the same run without the failure;
- `--dry-run` → `not-applicable`, ref unchanged;
- `--local-only` with a mismatched integration tip → stopped run with
  `localDefault.status` `not-applicable`;
- human output (no `--json`) contains the `local default:` line.

Advancing the remote between steps uses a second clone that pushes to the bare
remote. Published cleanup with no candidates (`--sweep`, empty eligible set)
needs no release file, which keeps the test independent of candidate removal.
The existing `default-branch-integration.test.mjs` suite must keep passing,
which shows that `integrate`'s embedded cleanup still works. No integrate-level
test is added, because the step lives entirely in cleanup.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/operations-and-handoffs.md`, "Integrate approved work directly", the paragraph at lines 335–337 ("does not switch, stash, reset or advance the caller checkout. Neutral cleanup also protects…") | Keep the caller guarantee. Clarify that "protects" means protected from removal, and that the embedded published cleanup may fast-forward a clean, idle primary checkout that is not the caller. |
| Same file, "Assess and clean integrated residue", step 1 (line 359) | Add one clause: unlike published cleanup, inventory never changes the local default. |
| Same file, same section, step 4 | Add one bullet: published cleanup then fast-forwards the local default to the verified tip under the Decision 1 conditions (hooks in the main checkout run) and reports `localDefault`. A `retained` outcome is a note to pass on to the owner in the workflow handoff, never a stop. Inventory and local-only make no local-default change. |
| Same file, "Clean integrated local state" | One sentence: a successful published completion leaves the local default current, or reports why not without blocking. |
| `CLEANUP_HELP` in `branch-cleanup.mjs` | One line: "Published mode also fast-forwards the local default when safe (see localDefault; never blocks)." |

Run the same-context rewrite over the edited paragraphs. No other documents
describe local default currency (checked: `docs/`,
`.openspec-kit/docs/governed-git-lineage.md`, and the Operations passages above).

## Risks / Trade-offs

- **The main checkout moves under the owner or another session** (accepted by
  the owner). This happens only by a clean fast-forward with no tracked changes,
  no operation in progress and no local commits, which is what
  `git pull --ff-only` would do. Ignored files are never overwritten.
  Post-merge hooks in that checkout run, and the Operations text discloses this.
- **Concurrent movement.** `update-ref` with an old value and `merge --ff-only`
  are both atomic with respect to the ref. A race produces a non-blocking
  `retained` result, never a lost commit.
- **A missed note.** A `retained` outcome does not stop anything, so local
  `main` can stay behind until the next publication. The human line and the
  Operations handoff instruction make it visible.
- **Overlap with roadmap item 5.** That item edits `integrate.mjs` and the
  Change Complete standard. This change edits `branch-cleanup.mjs` and the
  shared cleanup section, so a rebase may be needed in Operations prose only.

## Migration Plan

None. The field is additive and the behaviour applies from the next published cleanup.
