# Cross-platform line endings

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Cross-platform line endings
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Text files end each line with LF on Linux and macOS, and with CR LF on
Windows. Git can convert between the two on checkout, so the same file can
have different bytes on different machines. Tools that compare text, hash
files or parse headers then disagree. The owner reports that line-ending
problems "come up time and time again" during Kit development.

Desired outcome: governed files behave the same on Windows and Linux. A project
using the Kit gets a predictable line-ending policy, the Kit's own readers
accept either ending, and mixed endings in governed files are caught before
they break validation or completion.

## Current understanding and evidence

Repeated problems recorded in this repository:

- **Mixed endings broke spec validation.** During completion of
  `streamline-governance-intake`, three accepted specs had LF headers and
  CRLF merged content, and OpenSpec validation failed. Recovery normalized only
  those files
  ([evidence](../../../openspec/changes/archive/2026-07-31-streamline-governance-intake/evidence.md#completion-recovery-diagnosis)).
- **Tests had to accept both endings.** `handle-windows-credential-pipe-disconnect`
  task 5.3 made documentation and policy assertions treat LF and CRLF as equal.
- **A Windows test expected LF and got CRLF.** Recorded in the native Windows
  run of `set-paseo-workspace-comparison-base`.
- **Release hashes differed.** Git archive applied the CRLF export rule to
  `osgk.cmd`, so archive bytes differed from Git blob hashes until the
  manifest accounted for it (`improve-governance-confirmation-performance-and-errors`).
- **Routine warnings.** Many evidence logs record expected "LF-to-CRLF"
  working-copy notices.

Current state on `main` (2026-10-15, at `73a756d9`):

- **This repository has a policy; projects using the Kit do not.** On
  2026-10-09 the owner approved `.gitattributes` (`* text=auto eol=lf`, with
  CRLF for `.cmd` and `.bat`) and a matching `.editorconfig`. That record says
  explicitly that it is "not … an installed-project root policy". Neither
  file is in `.openspec-kit/distribution.txt`, and the installer never writes
  either one into a project.
- **One file was never renormalized.** `git ls-files --eol` shows
  `improvements/archive/2026-08-17-documentation-architecture-management/support-brief.md`
  still stored with CRLF. 4700 text files are LF.
- **Tolerance is scattered.** Ten Kit modules handle CR LF on their own:
  `openspec-preflight.mjs`, `osgk-updater.mjs`,
  `generate-agent-action-catalog.mjs`, `governed-workspace.mjs`,
  `pi-bundled-source.mjs` and five `agent-action-runtime` modules. There is no shared helper or shared test.
- **The installer converts on Windows.** Its private Git environment sets
  `core.autocrlf=true` on Windows (`containedGitEnv` in `osgk-updater.mjs`),
  so installed files can arrive with CRLF. In a project with no line-ending
  policy, whether they are then committed as CRLF or LF depends on each
  user's Git settings. This is a likely source of mixed endings, not a
  proven one.

## Exploration, ideas, and options

- **A. Give projects a line-ending policy.** With the owner's approval at
  install or upgrade, add a marked Kit block to the project's
  `.gitattributes`: LF for text, CRLF for `.cmd` and `.bat`. Existing files
  need a one-time `git add --renormalize .` commit, which touches many files
  once, so it must be previewed and approved separately. Projects that
  already have a policy keep it; the Kit only reports conflicts.
- **B. One shared tolerant reader.** Replace the scattered handling with one
  helper that normalizes CR LF to LF before parsing or comparing, and test
  every reader with both endings.
- **C. Catch mixed endings early.** Check governed files, especially accepted
  specs and change artifacts, for mixed endings before validation, archive or
  completion, and report the exact files with the fix.
- **D. Change users' global Git settings** (for example `core.autocrlf`).
  Rejected: the Kit does not change machine or global settings, and a global
  setting would affect unrelated repositories.
- **E. Documentation only.** Simple, but the recorded failures show the
  problem returns without a mechanism.

## Recommendation and likely value

Do these in order:

1. **B and C first.** They are inside the Kit, need no change to projects, and
   stop the failures that broke validation and tests. Also renormalize the one
   CRLF file in this repository.
2. **Then A,** offered at install or upgrade with a preview and owner approval,
   including the separate renormalize commit.

This removes a recurring source of Windows-only failures and makes results the
same on every host. Real Windows runs, on `rdp` and `work-laptop`, belong in
the future change plan, not in this capture.

## Related proposals and roadmap fit

- [`windows-paseo-workspaces-and-session-handoffs`](../windows-paseo-workspaces-and-session-handoffs/improvement.md)
  covers the other Windows parity problem, path length. The two have
  different causes and fixes but could be planned together.
- No active roadmap item covers line endings. A standalone change is the
  expected route.

## Optional supporting material

- Detailed evidence: inline above
- Extended research: none
- Optional sanitized references: none

## Boundaries and limitations

- No Windows host actions were run for this capture.
- The installer's role in mixed endings is inferred from its code, not
  reproduced.
- The owner's wider experience of line-ending problems is not individually
  recorded.
- Adding a policy to a project and renormalizing its files are project
  changes that need that project owner's approval.
- This packet grants no roadmap, change, implementation, Windows-host or
  publication authority.
