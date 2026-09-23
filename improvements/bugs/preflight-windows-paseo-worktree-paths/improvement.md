# Preflight Windows Paseo worktree paths

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Preflight Windows Paseo worktree paths
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

On Windows, Change Initiate passed its workspace checks and called Paseo. Git
then failed to check out two tracked files because their paths were too long
under the managed worktree root. The attempt left no usable workspace and
stopped initiation. The Kit should identify a predictable path-length risk
before creation and explain how to recover when it cannot predict the final
path. An uncertain failed create must still require fresh state verification
before another attempt.

## Current understanding and evidence

- In one observed Git for Windows 2.52.0 and Paseo 0.8.0 attempt, `git worktree
  add` exited 128 with `Filename too long` for two archived evidence files.
  Their full paths under the Paseo worktree root were 260 and 261 characters.
  The same tracked files fit under the shorter primary checkout.
- `core.longpaths` was unset in the source repository. Git for Windows documents
  that the option can enable certain Git operations on long paths, but that
  scripted Git commands and other Windows applications can still fail. See
  [Git for Windows long-path guidance](https://gitforwindows.org/git-cannot-create-a-file-or-directory-with-a-long-path.html).
- The installed Kit's workspace helper checked branch, checkpoint, inventory,
  and worktree placement before calling Paseo; it did not assess Windows path
  feasibility. After the failed call, the helper reported an unresolved result.
  A later read-only check found the canonical branch at its checkpoint, with
  no Paseo workspace or registered change worktree. These observations support
  a path-length checkout failure, not a profile or OpenSpec-plan defect.
- The current canonical Kit also has no long-path check in its workspace
  helper or harness-workspace guidance. Its newer branch-creation route does
  not by itself address checkout path length.

The actual Paseo-managed root was observed after the failed call. Whether the
public Paseo interface can expose that exact root before creation remains to
be established. One attempt does not prove which remedy will work across all
Windows tools.

## Exploration, ideas, and options

A documentation-only warning is simple but leaves the failure to appear during
checkout. Requiring `core.longpaths=true` everywhere is broader than the
observed need and would not cover other Windows programs. Automatically
changing Git or system configuration would add an unexpected local effect.

A bounded admission check can inspect the longest tracked paths, the relevant
Git configuration, and any worktree-root information available through Paseo's
public interface. If Paseo cannot reveal the exact root before creation, the
Kit should report the remaining risk rather than claim an exact prediction.
Guidance can identify a repository-local Git setting or a shorter managed root
when applicable. Before another create attempt, the existing branch,
checkpoint, occupancy, and one-shot reconciliation guards must still pass.

## Recommendation and likely value

Determine what worktree-root information Paseo exposes before creation. Then
add the smallest reliable Windows path check and failure guidance to the
existing workspace admission route. Test an over-limit tracked path with
long-path support disabled, a safe short-path case, and recovery after a failed
create. This should prevent avoidable failed initiations and make the remaining
limits clear before a repeated attempt.

## Related proposals and roadmap fit

No active Kit packet or open draft pull request duplicates this Windows
checkout failure. The active root-identity preflight packet concerns symlink
aliases, not file-path length. No active Kit roadmap objective owns this
bounded provisioning correction. The ETL change whose initiation exposed the
failure remains a separate project outcome.

## Optional supporting material

- Detailed evidence: inline above
- Extended research: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not authorize a Git setting change, a Paseo workspace retry,
implementation, roadmap adoption, publication, or progression of the affected
ETL change. It does not require administrator privileges or a Windows system
policy change. Future planning must verify the then-current Paseo interface,
Kit behavior, Git configuration, and path limits before choosing a guard.
