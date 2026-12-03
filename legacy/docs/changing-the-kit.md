# Changing the kit

This page is for a maintainer of this repository, where the kit is both the
project and the thing that governs it. It says how to test an edited kit, what
to do when a defect in the governing kit turns up mid-change, how to revert a
merged kit change that breaks governance, and how the cutover from v1 is
undone.

## Which copy governs

When the primary checkout of the repository holds a v2 kit, governance runs
that copy, on its default branch. (When the primary checkout holds a v1 kit,
each worktree runs its own.) The `osgk` wrapper and the
`.pi/extensions/osgk-session.js` file resolve that copy even when a session
works in a linked change worktree, so editing `.openspec-kit/` in a change
worktree never changes the rules that govern that change. If the primary
checkout is on another branch or has uncommitted changes in `.openspec-kit/`,
`./osgk` prints a warning on standard error.

## Testing the edited copy

Run the edited copy by path, never through `./osgk`:

- `node .openspec-kit/bin/check-all.mjs --changed` runs only the check groups
  that cover the files you changed, in parallel; use it while you work. Add
  `--list` to see the selection first. A kit file with no entry in
  `bin/check-map.json` runs every checker, so add the entry with the file.
  `node .openspec-kit/bin/check-all.mjs` with no selection runs every checker
  (about 6 minutes); the pre-integration check runs it at completion. Every
  group has a budget in `bin/check-limits.json`
  ([`docs/testing.md`](../../docs/testing.md#kit-check-limits-and-the-changed-files-run)).
- `node .openspec-kit/bin/osgk.mjs <command>` runs one command of the edited
  copy.
- `node .openspec-kit/bin/test-env.mjs build --source <project> --at <commit>
  --dest <folder>` builds a throwaway project that holds the edited kit, run
  from the edited copy. When the source already holds a kit, the throwaway
  project's copy is replaced by the edited one, and the source is never
  touched. [`test-environment.md`](test-environment.md) says how to check and
  reset it.
- `node .openspec-kit/bin/osgk.mjs agents-block check --entry-files` (run by the
  repository's pre-integration check) fails when the wrapper, the extension
  file or the rule block differs from the default branch, unless the change has
  been archived and the files regenerated from its own kit (`change.complete`
  does this right after `archive-change`, before its integration check).

## A defect in the governing kit found during a change

Do not fix it inside the change that found it. The rule is
`build.kit-fixes` in [`framework.md`](../framework.md); print it with
`./osgk rule build.kit-fixes`. In short:

1. Record the defect and take it to the owner.
2. Fix it in a separate small change and integrate that change first.
3. Bring the default branch into the change that found the defect.

A change whose own purpose is to replace the governing kit is the one
exception, and its plan names it.

## Reverting a merged kit change that breaks governance

1. Stop work that relies on the change. The owner decides to revert.
2. From a plain shell, or from a session in the primary checkout, run
   `git revert -m 1 <merge commit>` on the default branch and publish it with a
   plain `git push`. Governance's own integration cannot publish while the
   governing kit is broken.
3. Bring the primary checkout up to date and start a fresh session.
4. Fix the defect as a new change.

## Undoing the cutover from v1 to v2

The owner decides. A session in the primary checkout, which v2 governs, or the
owner in a plain shell, runs these steps:

1. List every merge on the default branch after the cutover merge. Revert each
   change merged after it first, newest first, or keep one only if it touches
   nothing the cutover changed. The list and the choice are the owner's.
2. Run `git revert -m 1 <cutover merge>` on the default branch and publish it
   with a plain `git push`.
3. Fast-forward the primary checkout, run `./osgk runtime prepare --approve` (it runs
   `npm ci`; without the flag it refuses) to restore v1's runtime, and start a fresh Pi session.
4. If the owner applied the replacement for `~/.pi/agent/AGENTS.md`, the owner
   restores the earlier copy.
5. Leave the `v1-final` tag and the `ideas` branch as they are. v1 reads
   neither.
