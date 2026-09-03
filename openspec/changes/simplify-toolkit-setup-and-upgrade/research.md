# Architecture research and proof-of-fit evidence

This support record preserves the evidence that selected the plan. It is planning evidence, not implementation proof or production authority.

## Repository baseline and observed failure pattern

The baseline is canonical `main` commit `1404070fc1584c7674c40e809f85d1f0e1bd2341` on 2026-09-03.

The current core setup, upgrade, acquisition, authentication, bootstrap, and release implementation contains approximately 1,991 lines across these twelve directly relevant files:

- `.openspec-kit/bin/toolkit-sync.mjs`: 694;
- `.openspec-kit/bin/osgk.mjs`: 347;
- `.openspec-kit/bin/osgk-upgrade.mjs`: 32;
- `.openspec-kit/bin/private-release-acquisition.mjs`: 214;
- `.openspec-kit/lib/release-auth.mjs`: 192;
- `.openspec-kit/lib/release-credential-responder.mjs`: 17;
- `osgk-bootstrap`: 52;
- `osgk-bootstrap.ps1`: 56;
- `osgk-release`: 47;
- `scripts/release.mjs`: 337; and
- two source release-authentication forwarding modules totaling 3 lines.

Five overlapping integration families contain another 1,537 lines and 92 declared test cases:

- `tests/osgk-bootstrap.test.mjs`: 131 lines / 12 cases;
- `tests/private-release-acquisition.test.mjs`: 150 / 15;
- `tests/release-command.test.mjs`: 376 / 28;
- `tests/toolkit-sync.test.mjs`: 384 / 14; and
- `tests/first-usable-release.test.mjs`: 496 / 23.

These are bounded counts, not a claim that every line will disappear. They omit documentation assertions and adjacent fixtures, so they are a conservative baseline for the machinery directly in question.

The complete `handle-windows-credential-pipe-disconnect` record shows successive native Windows failures in PowerShell argument parsing, execution policy, credential transport and rejection handling, npm command-script discovery, extensionless fixtures, direct npm spawning, symlink privilege, POSIX-only launchers, CRLF assumptions, filesystem path canonicalization, early bootstrap module closure, and target assessment. The assessment then spent several minutes walking up to 10,000 first-parent commits with repeated Git subprocesses. Whole-tree batching caused `ENOBUFS`; path-limited batching corrected that failure but still took 18,630 ms against the clean Dagster repository.

The earlier `upgrade-current-head-after-rebase` change demonstrates the conceptual cost of checkpoint authorization: a content-preserving rebase required a new candidate-search and gap-proof algorithm even though current managed bytes were unchanged. Its successful Dagster result is valid historical evidence, but it also shows why arrival history should not remain steady-state authority.

The source-free installation change replaced a persistent checkout with minimal authenticated Git acquisition but retained annotated-tag, predecessor-object, source-qualification, incoming-installer, and replay machinery. The proportional-test packet later recorded composed bootstrap journeys of roughly 451 and 455 seconds and found overlapping wrapper/engine proof. The objective-hierarchy packet supplies the controlling interpretation: integrity and evidence are subordinate means and must be reconsidered when their machinery overwhelms the user outcome.

## Current state already available for migration

V2 state records its schema, exact source commit/tree, applied-from commit, predecessor public identity, public-plan digest, operation paths, managed blob identities, runtime, custom skills, selected tools and roots, generated integration, managed-block status, validation, and topology. Its `managedIdentities` are derived from paths changed by the operation rather than necessarily every currently managed file. Deleted paths occur in `operationPaths` rather than the identity map.

V1 state records at least its schema, exact source commit, target baseline, and public-plan identity; canonical release evidence supplies known v1 source and result identities. Both formats therefore identify a historical OSGK source commit even when they do not contain a complete future current-state manifest.

For OSGK-owned distributed files, historical source trees can mechanically produce complete expected path/digest/mode inventories. The canonical managed block can be derived from the source template, and projected `osgk-*` paths can be mapped from canonical skill content. Generated `openspec-*` integration should not be carried into the new OSGK-owned inventory because the accepted distribution model already calls it upstream/project-owned.

The preferred bridge is therefore finite compatibility manifests keyed by historical source identity. V1/v2 installations whose source identity is cataloged can be validated from current managed bytes without target-history archaeology. Development-era source identities whose installed result cannot be reconstructed mechanically may use one isolated legacy adapter only while explicitly supported, or require manual migration.

The owner-approved support policy freezes the published stable range at planning baseline: `v0.3.0`, `v0.4.0`, `v0.5.0`, `v1.0.0`, `v1.0.1`, `v1.1.0`, `v1.2.0`, `v1.3.0`, `v1.4.0`, `v1.5.0`, `v1.5.1`, `v1.5.2`, `v1.5.3`, `v1.5.4`, `v1.6.0`, `v1.6.1`, `v1.6.2`, `v1.7.0`, `v1.8.0`, `v1.8.1`, `v1.8.2`, `v1.9.0`, `v1.9.1`, `v1.9.2`, `v1.9.3`, `v1.9.4`, `v1.9.5`, `v1.9.6`, and `v1.9.7`. Each annotated tag's peeled commit is the compatibility key when a valid v1/v2 state records it. Accepted pre-tag installed sources are Finance v1 `a893484a8bb4a88b427b722dde9ab64fd0b5aa12`, first usable v2 `92e7de84c4ecc36d3c4f617346e5fbc816edc1e8`, and final Finance-upgrade v2 `ea1847e349ae540bc2b724ea8c759840e93134f6`. This policy does not promise automatic migration for any other untagged development commit, malformed state, or locally divergent managed bytes.

The exact published tag-to-source inventory observed from canonical refs is:

```text
v0.3.0=e91fd322836160efe0289f0bc6161e911a910ea3
v0.4.0=aff16e647c0a0c5af7165a9cd8add653d253a820
v0.5.0=37e9a8071fcc63dc34c478cf13bd8de9f6dd96fc
v1.0.0=8fcd0071df0d823d9da77511fa5bb901d49b1132
v1.0.1=411ab9a412cb5eeecbed787c765bd0e9e08340d4
v1.1.0=9f3e57d37fde4152db6332923cdf5b1ba4073a04
v1.2.0=8d08d86de1621c889a338c041158efc67a01a239
v1.3.0=9a0bc6d047a9d3c2925e0334e041f486cb76a406
v1.4.0=2898e1867d8b5f4edcba52e93c29f2eb2ff802b6
v1.5.0=521bfcbaefd198ee3dbadc4ceb6f2d05ad2d4308
v1.5.1=b3a13c15ebb60530342063ec85233f2bd3867fe4
v1.5.2=50d04901b9af6b5432f8eda43bce15e692d6b5d2
v1.5.3=1f683ee455ed6aecdb15f3d5ffa4b62aa7a7697d
v1.5.4=58ed6476395e1da60b1c905e1cde624e5752691c
v1.6.0=d15d11087e04cec8f02f467600ed5e36d42d75d2
v1.6.1=c75178db9ebbc48327ce48045b4da2242d705200
v1.6.2=c75178db9ebbc48327ce48045b4da2242d705200
v1.7.0=17b2e98f590e5ed217767415c3b40fcd35893d64
v1.8.0=31e04270b54cd4b4196dc033d7d0379dd530485e
v1.8.1=54d562a3b04fbfb6b504488d883c9847f4d33a79
v1.8.2=daa3818140cf1ec2d84bc5eef94b1cec4c269aac
v1.9.0=fa0ea168551858519c14e0129c0c57f4624c29e6
v1.9.1=a057eadc47f29d2f4502589ddb38395446dd9900
v1.9.2=e46bc837b55767640939916fc1d0a3d828dd83dc
v1.9.3=19afc21de9aa8b18481ea2523ef9f429a8394966
v1.9.4=6f644d6787ebeb3bf8ca8aa9cdfb87428aed4b11
v1.9.5=6198e3b026d4fbaeb948188c2084865fa56858d0
v1.9.6=d59ccbb6e2f62884f7dfbc71cb8b2b26b82e5f6f
v1.9.7=0499088e102ebedab94ceda04dfd541f43b30d89
```

The list freezes identity and support policy; it does not claim that compatibility manifests have already been generated. That mechanical implementation proof remains Task 1 and must return to planning if any promised class cannot be represented without target history.

## Copier proof-of-fit

### Frozen question and threshold

The experiment asked whether current Copier could delete substantially more OSGK updater and test complexity than its dependency and OSGK-specific adapter would add. Adoption required straightforward existing-repository use, strict pre-mutation refusal of OSGK-managed drift, substantial production and test deletion, and only small remaining glue for partial `AGENTS.md`, OpenSpec, release acquisition, Git/PR orchestration, and migration.

One setup correction was made before a decision-bearing run: the first fixture incorrectly placed copied content under an extra `template/` directory. The corrected fixture, cases, release, and threshold remained unchanged.

### Method

The spike used Copier 9.18.1 through `uvx` and two tagged versions of a local Git template. It exercised:

- `.openspec-kit/` and one representative `.agents/skills/osgk-sample/` skill;
- adoption into a nonempty existing Git repository;
- v1-to-v2 update;
- managed-file addition, replacement, and deletion;
- independently committed project content;
- independently changed project prefix and suffix around an OSGK block in `AGENTS.md`, kept deliberately outside Copier;
- a deliberately committed modification to an OSGK-owned file;
- preparation in a linked worktree on a dedicated branch; and
- the runtime/dependency implications visible during installation and execution.

The first `uvx` invocation installed 21 Python packages. The installed environment already had Python and `uv`; that is not representative of every OSGK target. Copier's current official installation contract requires Python 3.10+, Git 2.27+, and installation through pipx, uv, pip, Conda, or Homebrew.

### Results

Existing-repository adoption succeeded and added Copier's answers file plus the fully owned surfaces without changing pre-existing project files. In the isolated worktree, clean v1-to-v2 update correctly replaced the owned file and skill, added a new owned file, removed the retired owned file, and preserved independently changed `PROJECT.md` and `AGENTS.md` because they were outside Copier's template scope.

The strict-drift case failed the OSGK threshold. Given a committed local change from `owned-v1` to `locally-modified-managed-content`, Copier update with rejection-file conflict handling replaced the managed file with `owned-v2` and emitted `.openspec-kit/owned.txt.rej`. It did not refuse before mutation. This matches Copier's documented goal of reapplying project evolution through a smart update diff and representing unresolved updates through inline or rejection-file conflicts. Copier also requires a clean destination for its normal update route and records template answers/identity in `.copier-answers.yml`.

### Net-maintainability assessment

Copier would replace the straightforward generation of full-file additions, replacements, and removals. OSGK would still need custom code for:

- strict current-state manifest verification before Copier runs;
- complete compatibility manifests and v1/v2 migration selection;
- partial-block ownership in `AGENTS.md`;
- the project-owned OpenSpec integration boundary;
- exact GitHub Release acquisition and verification;
- active-checkout overlap rules;
- isolated worktree/branch creation and preservation;
- validation, exact staging, and commit verification;
- remote-effect confirmation, push, and pull-request creation; and
- OSGK-specific diagnostics and cleanup.

That means Copier mainly replaces a small managed-file copy/remove loop while adding Python 3.10+, a 21-package observed environment, template/answers semantics, another version compatibility relationship, and conflict behavior that OSGK must preempt. Existing Copier update tests would not replace OSGK's boundary, migration, Git, release, block, or end-to-end tests.

**Decision: reject Copier for production.** It is mature and active, and the spike proves useful clean-template behavior, but it does not produce a net maintainability win for OSGK's strict ownership model. Do not expand the adapter to make it fit.

## Cruft verification

The canonical `cruft/cruft` repository is not archived, but its latest published release is 2.16.0 from 2024-12-25 and its default branch last received a push on that date. Its model adds `.cruft.json`, installs through a Python package manager, uses Cookiecutter expansion, updates projects through template commits and diffs, and offers skip patterns for files that are poor update fits. It can link an existing project, but that does not provide OSGK's strict current-state manifest, partial-block ownership, release acquisition, Git isolation/PR route, or migration semantics.

**Decision: reject Cruft as foundational infrastructure.** It has weaker current maintenance evidence than Copier, retains Python/Cookiecutter burden, and offers no material OSGK glue or test reduction beyond the capability Copier already failed to justify. No prototype is warranted.

## Native GitHub capabilities

Current GitHub CLI provides the exact primitives the smaller design needs:

- `gh release view` returns release tag, assets, draft/prerelease flags, and `isImmutable`;
- `gh release download` downloads named assets from an exact or latest release;
- `gh release verify` validates the release's GitHub-signed attestation and reports attested asset digests; and
- `gh release verify-asset` verifies that a local downloaded asset originated from the release.

GitHub immutable releases lock the associated tag and all release assets after publication and automatically create a signed release attestation. GitHub recommends assembling assets on a draft and publishing only when complete. The canonical repository exposes the immutable-release setting but currently reports `enabled: false`; enabling it is an explicit future release-configuration effect, not an action taken during planning.

These native capabilities eliminate the need for the copied Bash/PowerShell tag-object-to-blob traversal and the private credential-pipe route. The updater still validates its internal manifest and paths because release authenticity does not establish safe target transformation.

## Sources and applicability

- [Copier installation](https://copier.readthedocs.io/en/stable/) establishes the current Python/Git/tool-install prerequisites.
- [Copier updating](https://copier.readthedocs.io/en/stable/updating/) establishes clean-repository expectations, three-way update behavior, conflict outputs, deletion handling, and recovery complexity.
- [Copier releases](https://github.com/copier-org/copier/releases) and GitHub repository metadata established active maintenance and current 9.18.1 release selection at the experiment date.
- [Cruft canonical repository](https://github.com/cruft/cruft) establishes its installation, Cookiecutter model, existing-project linking, update behavior, and current repository/release history.
- [GitHub immutable releases](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/supply-chain-security/immutable-releases) establishes tag/asset locking and native release attestations.
- [GitHub CLI release download](https://cli.github.com/manual/gh_release_download), [release verification](https://cli.github.com/manual/gh_release_verify), and [release creation](https://cli.github.com/manual/gh_release_create) establish the supported acquisition, attestation, and draft-to-immutable publication primitives.

The external sources establish upstream behavior. The local spike establishes Copier's applicability to the representative OSGK ownership cases. Neither substitutes for future production implementation evidence.
