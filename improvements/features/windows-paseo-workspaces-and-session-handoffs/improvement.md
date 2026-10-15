# Windows support for Paseo workspaces, session handoffs and long paths

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Windows support for Paseo workspaces, session handoffs and long paths
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Kit's Paseo routes work on Linux but are unproven or blocked on Windows:

- **Workspace creation fails on long paths.** On Windows, Paseo's worktree
  root is longer than a normal checkout. Git then refused to check out two
  archived evidence files whose full paths reached 260 and 261 characters.
  No workspace was created and Change Initiate stopped.
- **Long paths make Windows development difficult more generally.** The
  owner reports recurring long-path errors outside Paseo. Only the Paseo
  failure is recorded in this repository.
- **Session handoffs are Linux-only.** The accepted and archived
  [`offer-paseo-session-handoffs`](../../../openspec/changes/archive/2026-10-15-offer-paseo-session-handoffs/proposal.md)
  change launches sessions only on Linux with a local Paseo host. Windows launch is one of its non-goals.

Desired outcome: an owner on a Windows host can create the Paseo workspace for
a change and use the same owner-approved session handoffs as on Linux, without
changing machine-wide settings. When something Windows-specific is missing,
the Kit fixes it within the repository where it safely can, or stops before
Paseo runs and gives the exact fix.

## Current understanding and evidence

Details and sources are in [evidence.md](evidence.md).

- **Original failure.** Git for Windows 2.52.0 with Paseo 0.8.0: `git worktree
  add` exited 128 with `Filename too long`. `core.longpaths` was unset. The
  same files fit under the shorter primary checkout.
- **No guard today.** Neither `.openspec-kit/bin/paseo-workspace.mjs` nor
  `.openspec-kit/standards/harness-workspaces.md` checks long-path support or
  path length.
- **Paths are long.** In this repository the longest tracked path
  is 198 characters, 613 paths exceed 150 and 92 exceed 160. Almost all are
  archived evidence. A Windows Paseo prefix such as
  `C:\Users\<user>\.paseo\worktrees\<id>\<slug>\` can be 70–100
  characters, depending on the user and change names. That pushes these paths
  past Windows' 260-character limit. A long change name costs twice for that
  change's own archived files: once in the worktree slug and again in the
  archive directory name.
- **What fixes what.** `core.longpaths=true` fixes Git's checkout failure.
  Node, and so Pi and the Kit's scripts, already handles long paths. Windows
  Explorer, `cmd` and some PowerShell 5.1 commands still need the machine-wide
  `LongPathsEnabled` setting, which the Kit must not change.
- **Session-handoff gaps on Windows.** The handoff helper on `main`
  refuses any platform other than Linux.
  It also runs the Paseo launcher directly and ignores the `cmd` invocation
  that `paseo-workspace.mjs` uses for Windows `.cmd` launchers, so removing
  the platform check alone would not make it work. The change's only Windows
  check (task 5.3) confirmed that Pi 1.2.0 loads the OSGK extension on `rdp`
  and `work-laptop`. Paseo workspace creation and session launch on Windows
  are untested.

## Exploration, ideas, and options

**Long-path setting.** The earlier packet proposed refusing and telling the
user to run `git config --global core.longpaths true`. Setting it with
`git config --local` is narrower: it changes only this repository, all its
worktrees share it, and it needs no administrator rights. A documentation-only
warning is simpler but leaves the failure to happen mid-checkout. Changing
`LongPathsEnabled` is out of bounds because it is a machine setting.

**Path length.** `core.longpaths` alone is not enough. It cannot help the first
clone before the setting exists, and other Windows tools still fail on long
paths. Options:

- shorten new evidence and archive names through guidance only;
- add a check that flags new tracked paths over a fixed budget;
- add a read-only diagnostic that reports the longest checkout path against
  the limit and whether machine-wide long-path support is on, and recommends
  user-level fixes such as a shorter clone or worktree folder; or
- rename existing archived evidence. This rewrites history and is rejected.

**Session handoffs.** Windows support means removing the Linux-only refusal,
starting the launcher the same way `paseo-workspace.mjs` does, and confirming
that Paseo reports Windows paths in a form the helper's directory check
accepts. It also means installing and verifying the contained `pi-reviewer`
profile on each Windows host. Only real runs on `rdp` and `work-laptop` can
prove it.

## Recommendation and likely value

Do these in order:

1. **Long-path readiness in the Windows preflight.** Before Paseo creates a
   worktree, check the effective `core.longpaths` value. If it is not true,
   set it with `git config --local core.longpaths true` as part of the
   already-approved workspace creation, or refuse with that exact command.
   Re-check the value from inside the new worktree, because a per-worktree
   setting could override it.
2. **Windows path-length readiness in general:**
   - a length budget for new paths, especially archived evidence and change
     names, keeping existing archived paths as they are;
   - a read-only diagnostic that reports the longest checkout path against
     the limit and whether machine-wide long-path support is on, and
     recommends user-level fixes such as a shorter clone or worktree folder;
     and
   - guidance on short evidence and change names.

   The Kit never changes the machine setting itself. The change plan chooses
   the budget and the smallest enforcement, and should first collect the
   other long-path errors seen in practice.
3. **Windows support for the session-handoff helper** delivered by the
   archived `offer-paseo-session-handoffs` change. Real runs of workspace creation,
   a lifecycle launch and a contained review launch on `rdp` and `work-laptop`
   belong in that future change plan, not in this capture.

All three can now be planned. Items 1 and 2 are independent of the helper;
item 3 needs real runs on `rdp` and `work-laptop`, which belong in its change
plan. This removes the observed failure first,
keeps checkouts usable in ordinary Windows tools, and then gives Windows hosts
the same handoffs Linux has.

## Related proposals and roadmap fit

- This packet consolidates the archived
  [`preflight-windows-paseo-worktree-paths`](../../archive/2026-10-15-preflight-windows-paseo-worktree-paths/improvement.md)
  bug. Its evidence is carried forward here. Its global `core.longpaths`
  remedy is replaced by the repository-local setting above.
- The accepted and archived [`offer-paseo-session-handoffs`](../../../openspec/changes/archive/2026-10-15-offer-paseo-session-handoffs/proposal.md)
  change is the base for item 3. This packet does not change it.
- Its proposal names a separate direction,
  `enable-agentless-windows-command-execution-via-paseo`, for remote Paseo
  hosts. No packet or roadmap item for it exists in this repository. Remote
  hosts stay out of scope here.
- No active roadmap item is a credible fit. The `cli-agent-actions`
  conditional "canonical target placement and workspace routing" item is about
  where work runs, not platform support. The
  `openspec-and-governed-workflows` Windows proof covers the OpenSpec runtime
  only. A standalone change is the expected route.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research: none
- Optional sanitized references: none

## Boundaries and limitations

- No Windows host actions were run for this capture. Windows behavior of
  Paseo and the helper beyond the observed failure is unverified.
- The Kit must not change machine or global settings: no `LongPathsEnabled`,
  registry, Group Policy or `git config --global` writes.
- Remote Paseo hosts, the Paseo MCP agent tools and renaming archived evidence
  are out of scope.
- Long-path errors outside Paseo are the owner's report; no details are
  recorded yet.
- Line endings (CRLF and LF) are a separate Windows parity problem with a
  separate packet.
- Path counts come from this repository on 2026-10-15. Consumer projects will
  differ.
- This packet grants no roadmap, change, implementation, Windows-host or
  publication authority, and it does not modify the archived
  `offer-paseo-session-handoffs` change.
