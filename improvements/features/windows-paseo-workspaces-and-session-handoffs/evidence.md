# Evidence: Windows Paseo workspaces and session handoffs

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

### Original workspace failure

Carried forward from the archived
[`preflight-windows-paseo-worktree-paths`](../../archive/2026-10-15-preflight-windows-paseo-worktree-paths/improvement.md)
packet:

- Git for Windows 2.52.0 with Paseo 0.8.0. During Change Initiate, Paseo's
  `git worktree add` exited 128 with `Filename too long` for two archived
  evidence files.
- Their full paths under the Paseo worktree root were 260 and 261 characters.
  The same tracked files fit under the shorter primary checkout.
- `core.longpaths` was unset. The Kit's workspace helper had checked branch,
  checkpoint, inventory and placement, but not path feasibility. It then
  reported an unresolved result. A later read-only check found no Paseo
  workspace or registered change worktree, so no partial state remained.
- Git for Windows documents that `core.longpaths` enables long paths for Git
  operations but not for other Windows programs. See
  [Git for Windows long-path guidance](https://gitforwindows.org/git-cannot-create-a-file-or-directory-with-a-long-path.html).

### Current source on `main` (2026-10-15, at `5e43b143`)

- `.openspec-kit/bin/paseo-workspace.mjs` and
  `.openspec-kit/lib/governed-workspace.mjs` contain no `core.longpaths` or
  path-length check.
- `.openspec-kit/standards/harness-workspaces.md` does not mention long paths.
  It reviews the Paseo 0.11.2 command surface and says Windows `.cmd` launchers
  run through the native command processor. `paseo-workspace.mjs` does this
  when the resolved launcher's `invocation` is `cmd`.

### Repository path lengths

Measured with `git ls-files` at `5e43b143`:

| Paths longer than | Count |
| --- | ---: |
| 140 characters | 1195 |
| 150 characters | 613 |
| 160 characters | 92 |
| 170 characters | 4 |
| 190 characters | 1 |

- The longest is 198 characters:
  `openspec/changes/archive/2026-10-12-project-scoped-version-pinned-pi-extension/evidence/three-host/windows-remote-desktop/renewed/captures/native-session-<uuid>.json.gz`.
- Of the 613 paths over 150 characters, 608 are in three archived changes:
  `confirm-governed-frame` (301), `adopt-openspec-1-8` (211) and
  `project-scoped-version-pinned-pi-extension` (96), all under `evidence/`.
  Of the other 5, one is an archived experiment result and 4 are archived
  roadmap review-history files.
- The distributed payload (`.openspec-kit/` and `.agents/`) is short: its
  longest path is 86 characters.
- Windows' classic limit is 260 characters including the drive and the
  terminating null, so a full path can have at most 259 characters. With a
  75-character Paseo prefix, any repository path over 184 characters fails.
  With a 100-character prefix, all 92 paths over 160 characters fail.

### Session-handoff helper (`main` at `5e43b143`)

Inspected read-only:

- `.openspec-kit/lib/session-handoff/paseo.mjs` line 56 and `review.mjs`
  line 102 return a `linux-local-only` fallback on any other platform.
- Both start Paseo with `execFileSync(launcher.executable, …)` and do not use
  the launcher's `cmd` invocation. Since the April 2024 security releases
  (CVE-2024-27980), Node on Windows fails with `EINVAL` when it is asked to
  run a `.cmd` or `.bat` file without the `shell` option. A `.cmd` Paseo
  launcher would therefore fail even without the platform check. See the
  [Node.js April 2024 security release](https://nodejs.org/en/blog/vulnerability/april-2024-security-releases-2).
- The helper compares Paseo's reported session directory with the workspace
  directory using `realpath`. How Paseo reports Windows paths has not been
  checked.
- The contained `pi-reviewer` profile is a per-host Paseo custom provider. It
  has been installed and verified only on the Linux host.
- The archived change's
  [design](../../../openspec/changes/archive/2026-10-15-offer-paseo-session-handoffs/design.md)
  lists "Windows launch" as a non-goal. Task 5.3 ran Pi
  1.2.0 on `rdp` and `work-laptop` only to confirm that the OSGK extension
  loads, adds Governance context and lists no `osgk_isolated_review` tool.

## Provenance

The original failure was observed in a consumer project on a Windows host and
recorded in the earlier packet. The source, path and helper observations come
from read-only inspection on the Linux host on 2026-10-15. The owner's audit
supplied the long-path behavior of Node and Windows tools.

## Reproduction or comparison

Not reproduced for this capture. No Windows host actions were run.

## Limitations

- One observed failure does not prove which remedy works for every Windows
  tool.
- Paseo's Windows worktree root and whether its public interface exposes the
  root before creation are unverified.
- The helper findings come from reading the code, not from running it on
  Windows.
