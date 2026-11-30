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

### Confirmed working-tree recognition limitation (W2, taken on by change `cross-platform-line-endings`)

The reviewed `fix-windows-upgrade-recognition-line-endings` change fixes upgrade
recognition by reading the exact committed base, without checking out files.
It deliberately leaves working-tree recognition unchanged. Its Windows focused
run at `6ad0922dbce731c66059502a4ec5e51835310a81` passed both targeted upgrade
cases but failed the `install` subtest of `preparation commits ignored managed
entries without adopting unrelated ignored files`: expected `recognized`,
received `managed-drift`. The fixture's merge writes `AGENTS.md` with CRLF
under `core.autocrlf=true`, while the filesystem reader compares exact bytes.

Plan Review reproduced this on Linux at `6051aa21` with command-local settings:

```sh
GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=true \
  node --test --test-name-pattern='preparation commits ignored managed entries' \
  tests/osgk-updater.test.mjs
```

The same default filesystem reader is used by
`.openspec-kit/lib/pi-bundled-source.mjs`, so a converted checkout can also
report `bundled-managed-drift`. That runtime consequence is supported by source
inspection; it is not a separate observed runtime failure. Installation and
filesystem recognition were not changed by the upgrade fix.

Evidence and scope decisions at the accepted checkpoint `cc531d12`:
[`findings.md`](https://github.com/Domestic0641/openspec-governance-kit/blob/cc531d12ab32f41471441416ed5277754e87f5ed/openspec/changes/fix-windows-upgrade-recognition-line-endings/findings.md)
(W2, Plan Review Rounds 2–3) and
[`evidence.md`](https://github.com/Domestic0641/openspec-governance-kit/blob/cc531d12ab32f41471441416ed5277754e87f5ed/openspec/changes/fix-windows-upgrade-recognition-line-endings/evidence.md)
(Automated Evidence 3, including the preserved Windows log and each unrelated
failure). These immutable references survive archive. They become remotely
readable when the accepted change history is published; until then they are
available in the local repository at that checkpoint.

This strengthens the existing line-ending proposal; it does not expand the
accepted upgrade fix or select a new normalization/hashing contract. Future
work must distinguish text equivalence from exact managed-byte integrity and
preserve genuine-drift detection. The `v2.3.0` release run separately decides
whether W2 blocks release. Recording W2 here grants no implementation, host,
release or roadmap authority. No new observation or Windows action was needed
for this enhancement.

## Exploration, ideas, and options

- **A. Give projects a line-ending policy.** With the owner's approval at
  install or upgrade, add a marked Kit block to the project's
  `.gitattributes`: LF for text, CRLF for `.cmd` and `.bat`. Existing files
  need a one-time `git add --renormalize .` commit, which touches many files
  once, so it must be previewed and approved separately. Projects that
  already have a policy keep it; the Kit only reports conflicts.
- **B. One shared tolerant reader** (taken on by change `cross-platform-line-endings`). Replace the scattered handling with one
  helper that normalizes CR LF to LF before parsing or comparing, and test
  every reader with both endings.
- **C. Catch mixed endings early** (taken on by change `cross-platform-line-endings`). Check governed files, especially accepted
  specs and change artifacts, for mixed endings before validation, archive or
  completion, and report the exact files with the fix.
- **D. Change users' global Git settings** (for example `core.autocrlf`).
  Rejected: the Kit does not change machine or global settings, and a global
  setting would affect unrelated repositories.
- **E. Documentation only.** Simple, but the recorded failures show the
  problem returns without a mechanism.

## Taken on elsewhere

- Change `cross-platform-line-endings` takes on option B (one shared
  tolerant reader and its test), option C (a mixed-ending check before
  validation, archive and completion), the W2 working-tree recognition
  limitation above, and the renormalization of the one CRLF file in this
  repository. It rejects options D and E.

The rest of this packet describes option A and two related gaps that the
change leaves open:

- **Other LF-only readers.** Plan Review of that change found Kit modules that
  split on LF alone and are outside its scope: `agent-action-runtime/render.mjs`,
  `template.mjs` (lines 134 and 150), `governance-family.mjs`, `integrate.mjs`,
  `branch-cleanup.mjs`, `session-handoff/snapshot.mjs` and
  `github-repository-policy.mjs`. They could later use the same shared helper.
- **Upgrade can write a mixed `AGENTS.md`.** Upgrade writes the LF managed block
  into the working-tree `AGENTS.md`. In a CR LF checkout the result mixes
  endings, and the change's tolerant recognition accepts it. Option A's policy
  prevents the CR LF checkout; a writer that keeps the file's ending would
  also fix it.

## Recommendation and likely value

Offer option A at install or upgrade, with a preview and owner approval,
including the separate renormalize commit. Projects that use the Kit would
then get a predictable line-ending policy instead of one that depends on
each user's Git settings. The priority is low while the owner is not using
OSGK on Windows. A plan for A should include real Windows runs on `rdp` or
`work-laptop`.

## Related proposals and roadmap fit

- The Windows path-length proposal,
  [`windows-paseo-workspaces-and-session-handoffs`](../../archive/2026-10-28-windows-paseo-workspaces-and-session-handoffs/disposition.md),
  was withdrawn by the owner on 2026-10-28. This proposal stays active on its
  own.
- No roadmap item covers line endings. The
  [action framework runtime roadmap](../../../roadmaps/archive/2026-11-30-action-framework/roadmap.md)
  builds the new readers named above, so its C1 and C2 plans should apply
  B's rule. A standalone change is the expected route for the rest.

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
