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

## Native Windows result

Native Windows 11 Pro 10.0.26100 (build 26100) at the execution successor to
`5c9e81c` used Node 24.20.0, Git for Windows 2.55.0, bsdtar 3.8.4, GitHub CLI
2.99.0, and OpenSpec 1.8.0. The exact
focused command passed 13 of 13 tests with no skips in 20.58 seconds. Current-
state recognition completed in about 17 milliseconds, and the representative
local-only platform journey completed in about 6.75 seconds. It created the
upgrade in a linked worktree at the committed base, preserved the dirty
project-owned file, refused a genuinely dirty installed-state record, and
committed only the proposed managed update.

The first native run exposed three bounded platform defects. The checkout
lacked the promised `v1.5.0` tag until a read-only tag refresh; contained Git
ignored the checkout's Windows line-ending policy and falsely reported managed
overlap; and BSD tar rejected GNU-only archive flags and produced variable gzip
headers. The delivery now resolves all tag commits in one Git process, caches
only an identical resolved compatibility catalog, fixes contained
`core.autocrlf` by platform, discloses the normalized staged set, supplies
platform-specific deterministic tar ownership flags with a sorted file list,
and applies zero-timestamp gzip compression through Node. The final focused
rerun passed all 13 tests in 17.12 seconds.

Two final `v2.0.0` candidate builds each contained 31 compatibility manifests,
shared manifest digest
`e71cfb1d5f2fb6e05202702879aa8a944a51d3f5e7a978c4dae46d37f7642f09`,
and shared bundle SHA-256
`e86d197fdbefca5547f22a72a943721054d580411e6af957d39642ae50fd283c`.
The two named temporary archives and locally installed development dependency
artifacts were removed after observation. No release, remote branch, pull
request, repository setting, or external target changed.

The execution evidence was evaluated in context for logical order, clear
claims, stable command meaning, and separation of observed results from limits.
No correction remained. A Fresh Reader was not warranted because this is a
bounded evidence record, not new owner guidance or a permission-heavy route.

## Human acceptance after review

1. Inspect one prepared ordinary upgrade PR and confirm its diff changes only
   disclosed OSGK-owned paths and the marked `AGENTS.md` block.
2. Decline the publication prompt and confirm the prepared local branch remains
   while no remote branch or PR exists.
3. Separately qualify and authorize an immutable release publication using the
   reviewed repository/tag/source/bundle/manifest tuple. Publication and
   repository-setting changes remain outside this Change Execute delivery.
