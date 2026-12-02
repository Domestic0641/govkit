## Why

A delivery review cannot start when the delivery's diff from its plan commit is larger than 1 MiB. `osgk reviewer-dispatch` refuses with "records-unwritten (blocked): the diff from … cannot be made". The cause is the dispatch module's own git helper, which runs `spawnSync` without `maxBuffer`, so Node's 1 MiB default cuts the output off and the helper returns null. Change `decision-point-tests` is stopped at its delivery review by this: its diff is 1,985,116 bytes, mostly live-run transcripts. The fix has to merge first (rule build.kit-fixes).

## What Changes

- The git calls in `.openspec-kit/bin/lib/dispatch.mjs` get `maxBuffer: 1 << 28`, the same limit as the shared helper in `git-store.mjs`. That covers the module's `git` helper and the `cat-file blob` read of idea files.
- One kit check produces git output over 1 MiB through the dispatch module and confirms that the full diff is written.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The fix restores the intended behaviour of isolated review dispatch; no accepted requirement changes.

## Impact

- Code: `.openspec-kit/bin/lib/dispatch.mjs`; one check in the kit's check suite.
- Unblocks: the delivery review of change `decision-point-tests`.
- Out of scope: leaving bulky evidence out of the reviewer's diff; the kit's other `spawnSync` calls without `maxBuffer`.
