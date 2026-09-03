# Implementation evidence

## Delivered architecture

Checkpoint `5d4a9d1` replaces the history-heavy setup path with one Node updater
and one deterministic release-bundle builder. Routine recognition reads the v3
state, its managed regular files, relevant modes, and the marked `AGENTS.md`
block. It invokes no Git history operation. Installation, upgrade, v1/v2
migration, local preparation, and PR publication use the same manifest and
transformation.

The compatibility generator mechanically resolved all 29 promised tags from
`v0.3.0` through `v1.9.7` and the three accepted pre-tag sources into 31 unique
source manifests. Two complete generations were identical. Every identity is
representable from current managed bytes, projected skill roots, and the
managed block; no legacy ancestry adapter is required.

## Size and test baseline

The first checkpoint deleted 4,100 lines and added 956, a net deletion of
3,144 lines. The production updater is 455 lines and the release builder is
157 lines at that checkpoint. Removed production includes the 694-line
`toolkit-sync.mjs`, 347-line coordinator, 214-line private acquisition module,
337-line release coordinator, credential transport, fingerprint/evidence
configuration, and both copied bootstrap launchers.

The five former lifecycle suites contained 1,537 lines. Their replacement
updater and bundle suites contained 135 lines at the checkpoint, a 91.2%
reduction. There is one complete Linux updater journey and no generalized new
harness. The unrelated OpenSpec archive transaction remains in the integration
tier because it proves a different capability.

## Automated results

- `node --test tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs`:
  13/13 passed in under 2 seconds after acquisition and publication contract
  cases were added.
- `./osgk-test --integration`: 17/17 passed in 7.69 seconds.
- `./osgk-test`: 160/160 passed in 21.13 seconds with declared development
  dependencies installed.
- Linux current-state recognition in the focused fixture completed in about
  12.6 milliseconds; the whole Linux worktree preparation journey completed in
  about 232 milliseconds. Static inspection confirms the updater contains no
  `rev-list`, `merge-base`, first-parent, predecessor, or `cat-file` operation.
  Historical `cat-file --batch` exists only in the release-time compatibility
  generator.
- Two `./osgk-release v2.0.0` candidate builds produced identical bundle digest
  `269e2beba73bde2da37cc6f17b3c76608242922ee7adab5dd207e06cfa7c8f2c`
  and manifest digest
  `4693f79c9e695631393e05fcae90256fe33e49e97e1cae756a9561297a00a99c`.
  This was qualification evidence only; nothing was published.

The first full-tier attempt lacked the declared Pi development dependency in
the execution worktree. After a local `npm install --ignore-scripts`, the full
tier passed. The generated dependency tree and lock file were removed and are
not delivery content.

## Native Windows gate

Native Windows remains unobserved for this delivery. Modeled Windows command
resolution and restricted `.cmd` execution continue to pass through the shared
OpenSpec process boundary, and the updater adds no PowerShell, credential-pipe,
symlink, or source-canonicalization subsystem. These facts do not substitute
for the planned native journey.

The representative updater journey is now platform-neutral and local-only; it
has no Windows skip and performs no network operation. The exact prerequisites,
commands, expected results, evidence fields, prohibitions, and return ownership
are frozen in [windows-handoff.md](windows-handoff.md). Tasks 4.3, 8.3, 8.4,
and 10.1 remain open until that native result is incorporated.

On a clean native Windows candidate checkout with Node 20+, Git, tar, GitHub
CLI 2.99+, OpenSpec 1.8.0, and installed development dependencies, run:

```powershell
node --test tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs
node scripts/osgk-release-bundle.mjs v2.0.0 "$env:TEMP\osgk-candidate.tar.gz"
```

Then exercise the documented external install against a disposable GitHub
repository and run `node .openspec-kit/bin/osgk-updater.mjs upgrade --prepare`
from the installed repository. Record recognition time, exact branch/worktree
result, unchanged active checkout, and any Windows-specific failure. Do not
publish a stable OSGK release or use a non-disposable target under this gate.

## Human acceptance after review

1. Inspect one prepared ordinary upgrade PR and confirm its diff changes only
   disclosed OSGK-owned paths and the marked `AGENTS.md` block.
2. Decline the publication prompt and confirm the prepared local branch remains
   while no remote branch or PR exists.
3. Separately qualify and authorize an immutable release publication using the
   reviewed repository/tag/source/bundle/manifest tuple. Publication and
   repository-setting changes remain outside this Change Execute delivery.
