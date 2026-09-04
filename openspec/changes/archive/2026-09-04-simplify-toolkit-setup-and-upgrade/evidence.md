# Change Review Evidence

## Preflight

- **Entry:** Automatic handoff from completed Change Execute.
- **Target:** Standalone change `simplify-toolkit-setup-and-upgrade`.
- **Review baseline:** Published execution checkpoint `5c9e81c` and its stable
  reviewed plan.
- **Delivery checkpoint:** `c108ae3`, an unpublished consolidated successor.
- **Coverage:** Bounded. The four changed paths and their direct effects are
  known; protected plan meaning, release authority, and earlier Linux evidence
  are unchanged.
- **Stage 1 mode:** Context-integrated. The return contains only Windows-driven
  implementation corrections and dependent proof.
- **Evidence dependencies:** Native Windows runtime versions, the 13 focused
  tests, two deterministic candidate builds, the unchanged plan and deltas,
  and the clean checkpoint diff.
- **Limitations:** No release, remote branch, pull request, repository setting,
  immutable publication, or external target was changed. Human Acceptance 1–3
  remains unperformed.

## Verification report

| Dimension | Result |
| --- | --- |
| Completeness | Pass — OpenSpec reports 47 of 47 nested tasks complete. |
| Correctness | Pass — the Windows corrections satisfy deterministic packaging, contained Git, exact staging, compatibility, and platform-journey requirements. |
| Coherence | Pass — the small Node updater and bundle builder remain the single reviewed architecture; no retired history or credential machinery returned. |

Stage 1 found no critical issue, warning, or suggestion. The exact focused
command passed 13 of 13 tests without skips in 20.58 seconds after the first
bounded correction, and in 17.12 seconds after final archive correction.
Recognition completed in about 17 milliseconds. The platform journey completed
in about 6.75 seconds and exercised committed-base worktree preparation,
project-owned dirt preservation, managed-state refusal, and exact staging.

Two clean-source builds produced the same 31-manifest archive, bundle SHA-256
`e86d197fdbefca5547f22a72a943721054d580411e6af957d39642ae50fd283c`,
and manifest SHA-256
`e71cfb1d5f2fb6e05202702879aa8a944a51d3f5e7a978c4dae46d37f7642f09`.
This supports deterministic native Windows construction within the tested Node
24.20.0, Git for Windows 2.55.0, bsdtar 3.8.4, and Windows 11 Pro build 26100
conditions. It does not establish immutable release publication.

## Delta archive applicability

OpenSpec 1.8.0 reported 61 changed requirements across the five delta
capabilities: 20 explicit additions and 41 explicit removals, with no partial
`MODIFIED` operation. Direct comparison with the accepted specifications
confirms that each displaced source-checkout, historical-state, active-branch,
or old release requirement has an explicit removal reason and migration to the
new bundle, state, transformation, or proportional evidence contract. The
Windows correction changed no delta, accepted requirement, or scenario. Strict
validation passed, so the prior applicability result remains supported.

## Stage 2 disposition and acceptance status

Stage 2 accepts the bounded delivery with no correction. The initial native
failures were resolved at their owning boundaries without changing the stable
plan: tag availability was repaired by read-only fetch, contained Git now owns
an explicit platform line-ending policy, exact staging uses normalized staged
paths, compatibility generation avoids redundant Git startup, and deterministic
tar content is compressed through Node with a zero timestamp.

The delivery is implementation-complete and technically review-stable. It is
not acceptance-ready for Change Complete until the owner explicitly performs
or accepts Human Acceptance 1–3 from `implementation-evidence.md`. Publication
and repository-setting effects remain separately governed.

## Owner Windows-parity correction

After the initial review checkpoint, the owner attempted the documented release
command on native Windows. `node .\osgk-release` produced a JavaScript syntax
error because `osgk-release` is a Bash wrapper. Repository inspection confirmed
there is no Windows release wrapper and `gh release view` confirmed there is no
published release for the documented acquisition path. The owner then required
Windows parity with Linux across release publication, upgrade, and installation.

Stage 2 classified this as `Review Finding 1`, a blocking plan defect rather
than an implementation-only correction. It invalidates the prior acceptance-
ready statement but preserves the completed current-state engine, deterministic
bundle, compatibility catalog, Linux and Windows automated observations, and
all unrelated proof. Change Update corrected proposal, design, affected deltas,
tasks, and lifecycle records; no external effect occurred.

## Windows parity bounded Plan Review

Preflight compared published delivery/review checkpoint `35676e4` with forward
`update:` successor `641eb7b`. Coverage is bounded and Stage 1 is context-
integrated: the correction changes only platform entry points, exact local-
candidate admission, acceptance sequencing, documentation, and dependent proof.
The existing updater architecture, compatibility policy, transformation,
security boundaries, and publication authority are preserved.

Stage 1 found that a candidate path alone would be under-specified. The same
authorized correction was tightened before stability so candidate admission
requires the canonical repository, proposed tag, source commit, bundle digest,
and manifest digest, verifies containment before target inspection, labels the
source unpublished, and never falls back after mismatch. No further critical
issue, warning, or suggestion remains.

OpenSpec 1.8.0 reports every schema artifact complete, 47 of 52 nested tasks
complete, and five explicit parity tasks ready for Apply. Strict validation and
`git diff --check` pass. Direct archive-applicability comparison still reports
20 explicit additions and 41 explicit removals across the same five capability
deltas. Only existing added requirements and scenarios changed; no accepted
scenario or explicit removal was omitted, and `skip_specs` remains correctly
absent.

The plan is stable and Apply-ready. Change Execute is authorized only for tasks
11.1–11.5 under the owner's exact parity direction. It may add thin launchers,
candidate admission, documentation, focused parity tests, and evidence; it may
not publish a release, alter repository settings, push, open a pull request, or
mutate the Dagster ETL or new acceptance repositories.

## Windows parity execution

Execution checkpoint `c976103` adds managed root `osgk` and `osgk.cmd`
launchers, source-maintainer `osgk-release` and `osgk-release.cmd` launchers,
exact tuple-bound local-candidate admission, and one shared Node release
publication coordinator. The coordinator requires `--publish --yes` before any
release effect, uses GitHub CLI draft creation and publication, and then
requires immutable release status plus native release and asset verification.
No publication command was invoked during execution.

The focused native Windows portfolio passed 16 of 16 tests with no skips in
17.20 seconds, then passed again in 16.05 seconds after admitting only the two
managed root launcher exceptions. The tests cover launcher forwarding, full
candidate tuple validation, mismatch refusal before absent-target creation,
unchanged immutable-release acquisition, and the shared draft/publish/verify
command sequence. Strict path validation continues to reject every other root
path.

The real `.\osgk-release.cmd v2.0.0` entry point built a local unpublished
candidate from `c9761034460b3190649484f3cee2ae8b5a223765`. Its bundle SHA-256
is `a41f615b537df11e51933da8940a75889908ecc0161a63bdb99db9898480a464`;
its manifest SHA-256 is
`f5249a687cd6aef39a524764115c38d2bad944590649d86e26b4bb72c290c2c2`;
and it contains 31 compatibility manifests plus both managed root launchers.
The candidate remains at `dist/osgk-release.tar.gz` solely for the owner's
authorized Human Acceptance preparation. It has not been uploaded or
published.

Documentation was evaluated in context for platform symmetry, command order,
authority boundaries, mismatch behavior, and recovery. The Bash and PowerShell
paths now identify the same engine and separate local candidate acceptance from
stable publication. No Fresh Reader was selected because the remaining reader
risk is the planned real acceptance journey itself.

Affected Linux runtime proof remains pending. This Windows host has neither WSL
nor Docker, so execution did not represent Git for Windows or modeled tests as
a native Linux observation. Task 11.5 remains open until the same focused tests
and release candidate build pass on Linux. No release, repository setting,
remote branch, pull request, Dagster ETL repository, or new acceptance
repository changed.

## Release-tag suggestion correction

Owner direction restored the earlier semantic-version interaction within the
cross-platform release command. Invoking `osgk-release` or
`osgk-release.cmd` without a tag now reads canonical stable tags, reports the
next patch, minor, and major candidates, and prompts for one release type with
minor as the Enter-key default. The selected version prepares a candidate but
does not create a tag or publish a release. Explicit tags and non-interactive
`--patch`, `--minor`, and `--major` selection remain supported.

The first authorized publication attempt exposed that an unpushed candidate
source was reported only as `release-command-failed`. Read-only reconciliation
found no remote `v1.9.8` tag or release and confirmed valid GitHub CLI
authentication. The coordinator now queries the canonical GitHub repository
for the exact candidate source commit before presenting interactive
publication confirmation and again inside direct publication unless that same
check was already completed. A missing source stops before `gh release create`
with the commit, repository, and `git push` recovery instruction. Other GitHub
CLI failures retain stderr for actionable diagnosis. Focused tests prove the
missing-source path performs only one read-only API call and no release call.

Focused Node tests passed 5 of 5 on native Windows. They prove numeric semantic
version ordering, patch/minor/major calculation, prerelease exclusion, missing
and malformed baseline rejection, and unchanged launcher/publication behavior.
The native Windows wrapper observation resolved canonical `v1.9.7`, reported
patch `v1.9.8`, minor `v1.10.0`, and major `v2.0.0`, and displayed the exact
`Release type [patch/minor/major] (minor):` prompt. The observation was
cancelled at the prompt, so it created no candidate, tag, or release effect.
Affected Linux proof and Human Acceptance remain pending under task 11.5.

Dagster Human Acceptance verified the `v1.9.9` release and asset attestations,
recognized the existing installation, and retained an isolated upgrade branch
and worktree without changing the active checkout. Transformation then stopped
with `bundle-block-invalid`. The published archive's managed block hashes to
`c94f2e308752febbf45c1790a00056b3429f615a1e99c37a70f022ce380b570a`,
while its manifest declares
`e254ae370484f9bd02ed727d6bcd7bb9fed5915ab0b2572a20194cfe047c4634`.
The builder had trimmed the final newline only for the specialized block hash
while archiving and inventorying the original bytes. It now derives both
manifest entries from the same exact file bytes, with a regression assertion
that their digests are equal. Immutable `v1.9.9` remains preserved as invalid
acceptance evidence and requires a superseding release after review.

The superseding `v1.9.10` archive passed source-file verification but Dagster
post-transformation recognition stopped with `proposed-state-invalid` for
`AGENTS.md` managed-block content. This isolated the complete boundary defect:
the template file owns a final newline outside the end marker, while installed
state intentionally hashes only the marked block returned by
`splitManagedBlock`. The corrected builder again hashes that canonical marked
block; the updater now parses, verifies, and installs the marked block from the
archived template rather than treating the whole template file as the block.
Transformation, installation, and platform-journey fixtures now include the
real trailing newline and pass post-write recognition. Immutable `v1.9.10`
also remains preserved as invalid acceptance evidence and must be superseded.

Dagster preparation with `v1.9.11` then succeeded at base
`a74d86d49d584ef82a724a0baf7f3db2ba076dfd`, producing isolated branch
`osgk/upgrade-1.9.11-9ca781`, worktree
`C:\Users\millard1\AppData\Local\Temp\osgk-upgrade-QPV8b3`, and commit
`5aa2a8fdf1691c43ffb5acc25db93c9b693abf2e`. The active checkout remained on
`master` with no local file changes. Independent diff inspection nevertheless
found 50 additional whole-file changes disappear under
`--ignore-space-at-eol`: the Windows-built bundle had copied CRLF-smudged
worktree bytes rather than the committed Git bytes. The builder now derives
the distribution declaration, inventory digests, managed block, and staged
payload from the exact selected commit tree. This preserves canonical bytes
across Windows and Linux and extends dirty-scope checking to both managed root
launchers. `v1.9.11` remains valid for block transformation but is not accepted
because of the cross-platform line-ending churn; it must be superseded.

Dagster preparation with immutable `v1.9.12` succeeded from committed base
`a74d86d49d584ef82a724a0baf7f3db2ba076dfd`. It produced isolated branch
`osgk/upgrade-1.9.12-eb578a`, worktree
`C:\Users\millard1\AppData\Local\Temp\osgk-upgrade-Fd6Cs1`, and commit
`486ab5afc9c44bf63905afb65ea38cf6d1401133`, with exactly the 17 intended
changed paths. Independent comparison showed identical ordinary and
`--ignore-space-at-eol` numstats, proving no hidden line-ending-only churn.
The active Dagster checkout remained clean on `master`; no branch was pushed
and no pull request was created. This passes the objective Dagster preparation
observation. Explicit owner acceptance of the prepared result, the new-repo
installation observation, and affected native Linux proof remain pending.

The owner accepted the prepared Dagster result and authorized a real PR run.
The updater produced local commit
`0959f1e370712e44bebe41d436df72bebf5a669d` on branch
`osgk/upgrade-1.9.12-a5beef`, but stopped with `push-result-ambiguous` and a
null remote commit. Reconciliation confirmed that neither the remote branch
nor a PR existed. A dry-run using ordinary Git configuration succeeded; the
contained updater environment had intentionally removed global configuration
and therefore also removed GitHub CLI's registered credential helper. The
push now supplies only the narrow in-process `gh auth git-credential` helper,
retaining contained configuration, hook suppression, and the exact non-force
refspec. A second dry-run with those exact arguments succeeded, and failure
output now preserves push stderr for diagnosis. The real PR effect remains
pending and requires a superseding release containing this correction.

The `v1.9.13` real-PR retry pushed branch
`osgk/upgrade-1.9.13-81858e` at exact prepared commit
`cfe591242aaa60afcec26f11baf87a9aa784668d`, then falsely stopped with
`remote-branch-mismatch`: the push used the narrow credential helper, but the
contained `ls-remote` reconciliation did not. Read-only reconciliation proved
the exact remote branch existed and no PR did. Under the owner's existing
explicit `yes` authorization, recovery created and verified
`https://github.com/Domestic0641/dagster-etl/pull/3` with that head, open state,
and `master` base. The updater now supplies the same narrow helper to both push
and post-push inspection; focused tests require both exact command shapes.

The owner subsequently confirmed that the restored interaction must continue
through the former separate publication question. After an interactive release
type is selected and the candidate is built, both native wrappers now disclose
the exact tag, source commit, bundle digest, and manifest digest and require the
exact word `yes`, case-insensitively. Empty or different input preserves the
local candidate and performs no release effect. Non-interactive publication retains
the explicit `--publish --yes` contract. GitHub Release creation binds a newly
created tag to the candidate source commit through `--target`, rather than
requiring an already-published tag that the command itself never created.

## Final Linux and installation acceptance evidence

On native Linux at source commit
`d997ca8dd3cac35d63fecb5532ffcb4d3b385d8c`, the focused command
`node --test tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs`
passed 19 of 19 checks with no skips in about 1.02 seconds. This includes the
corrected contract that both the exact non-force push and its post-push
`ls-remote` reconciliation use the same contained GitHub CLI credential
helper. Two `./osgk-release v1.9.14` candidate builds were byte-identical with
31 compatibility manifests, bundle SHA-256
`ffc0f2d70224e3a8f3547d046125fdd1c9ceb541821e7f29af1d173ed47f236c`,
and manifest SHA-256
`a55287fe82da652760db5140d4ded99e184cbdf524d9537f902e0f21c619625a`.
No publication or remote mutation occurred during this Linux proof.

Human Acceptance 1 used a new representative Linux Git repository with one
empty committed baseline and no launcher. GitHub's native asset verification
accepted immutable `v1.9.13`, and its bundled updater prepared installation
commit `f328b4b4eb573e3da26365213508e59382eb523d` on isolated branch
`osgk/install-1.9.13-fda92d`. From that installed worktree, the managed
`./osgk` launcher accepted the exact reviewed `v1.9.14` candidate tuple and
prepared upgrade commit `91e0ab8969322672840e0d987cc2a9266817b8a0` on isolated branch
`osgk/upgrade-1.9.14-90c15a`. The upgrade changed only
`.openspec-kit/bin/osgk-updater.mjs` and `.openspec-kit/install-state.json`;
the representative repository's active `main` branch remained clean and
unchanged, and `--prepare` created no remote branch or pull request. The owner
explicitly accepted the target/release disclosure, branch result, and recovery
guidance as understandable and sufficient.

Together with the recorded native Windows checks, immutable release
publication, and accepted Dagster pull-request result, this completes task
11.5 within the tested conditions. Temporary Linux repositories and retained
worktrees are local observation material, not delivery content. Human
Acceptance does not authorize merge, further publication, repository-setting
changes, or mutation of another external target.

## Final bounded Change Review

Automatic Change Review used delivery checkpoint `eec52bc` and the prior
review-stable delivery as its baseline. Preflight classified the return as
bounded and context-integrated: only final Linux and Human Acceptance evidence
plus task 11.5 completion changed; implementation, specifications, design,
documentation, permissions, and protected plan meaning did not.

Stage 1 found no critical issue, warning, or suggestion. OpenSpec 1.8.0 reports
52 of 52 nested tasks complete, and strict validation passes. Direct
archive-applicability inspection still reports the previously reviewed 61
delta requirements—20 explicit additions and 41 explicit removals—with no
changed delta or accepted-spec assumption. The final evidence was independently
reconciled against immutable GitHub release `v1.9.13`, open Dagster pull request
3 at exact head `cfe591242aaa60afcec26f11baf87a9aa784668d`, the clean
representative repository, its retained installation and upgrade worktrees,
and the two-path Git diff. The recorded Linux focused test and deterministic
candidate results remain supported within their tested conditions.

Stage 2 accepts the bounded delivery with no correction. Human Acceptance 1–3
is explicit and supported by the representative install/upgrade journey, the
accepted Dagster result and ordinary pull request, and the separately
authorized immutable Windows publication route. The final `v1.9.14` candidate
is intentionally unpublished; publication, merge, repository-setting changes,
and further external mutation remain outside this review. The change is
technically stable and acceptance-ready for Change Complete.

## Review Finding 2: compatible-harness installation guidance

After acceptance, the owner identified that the root README mentioned Pi only
as optional and the installation guide did not tell users that Codex and Pi are
the compatible harnesses or how a Pi user installs the required separate
extension. Stage 2 accepted this as a blocking documentation omission within
the existing setup outcome and documentation plan. The correction adds concise
Codex/Pi orientation to the root and installed READMEs, adds an explicit Pi
extension section to canonical Getting Started, and mirrors the operational
check in installed upgrade guidance. It preserves the accepted boundary: the
project protocol owns the exact compatible versions, the read-only preflight
prints the pinned command, and OSGK never changes user-level Pi packages,
credentials, or trust automatically.

The producer evaluated the revised documentation in context from the human
front door through installation and installed use. A reader can identify the
two supported harnesses, distinguish Codex's repository-local workflow from
Pi's user-level extension, find the compatibility command before acting, and
see the package, credential, and trust boundaries. Focused documentation and
distribution tests passed 5 of 5, the test inventory and strict OpenSpec
validation passed, and `git diff --check` reported no error.

Automatic bounded Change Review inspected the four documentation entry points
and this evidence record against the accepted Pi distribution requirement and
documentation plan. Stage 1 found no critical issue, warning, or suggestion:
the root README identifies both compatible harnesses before setup, canonical
Getting Started owns the complete Pi extension installation sequence, and the
installed pages provide the local action and link without copying the
protocol-owned version. Stage 2 accepts the correction with no further change.
The prior automated evidence and Human Acceptance remain applicable because
the correction changes guidance only and introduces no runtime, package, trust,
credential, publication, or external-target effect. The delivery is again
technically stable and acceptance-ready for Change Complete.

## Review Finding 3: one canonical user installation route

A real Dagster missing-launcher recovery followed the canonical source Getting
Started page and invoked the downloaded updater with `install`. Because Dagster
already contained an older managed OSGK state, the updater correctly stopped
with `install-managed-collision`; the documented route had conflated fresh
installation with recovery of an existing installation. The owner also found
the split user procedures, compatible-harness orientation, and Pi extension
placement confusing.

Stage 2 accepts this as a blocking documentation-plan defect. The owner
directed one canonical user guide at
`.openspec-kit/docs/install-or-upgrade.md`, all prerequisites and Codex/Pi
compatibility in that guide, distinct install and upgrade/recovery scenarios,
post-install Getting Started guidance, maintainer-only `docs/`, and a concise
root README that routes each audience. The owner confirmed the complete
planning correction and Change Update → Plan Review → Change Execute → Change
Review sequence with `go`. Runtime behavior, specifications, prior platform
evidence, Human Acceptance, publication authority, and roadmap meaning remain
unchanged.

Bounded Plan Review at update checkpoint `ae41b3c` found no critical issue,
warning, or suggestion. The corrected plan is complete and Apply-ready with
four exact documentation tasks. It preserves the standalone setup/upgrade
outcome and accepted behavior while assigning one user audience and one job to
the canonical guide, keeping maintainer documentation separate, and making the
root README a router only. Correcting only the failed Dagster command was
rejected as insufficient because it would retain competing procedural owners
and the observed harness/extension confusion. Strict OpenSpec validation and
`git diff --check` pass; the unchanged delta specifications and prior archive-
applicability result remain valid. The owner's `go` also authorizes execution
of this exact corrected plan and its return to the originating Change Review.

## Canonical installation-guide execution

Execution adds `.openspec-kit/docs/install-or-upgrade.md` as the single user
procedure. It starts with the Git, Node, GitHub CLI, authentication, OpenSpec,
repository, Codex, and Pi prerequisites, then routes five visible target
states: new project, existing uninstalled project, ordinary installed upgrade,
missing/obsolete-launcher recovery, and refusal. Fresh targets use `install`;
existing installations use `upgrade`, including the exact external-bundle
command whose absence caused the Dagster failure. Bash and PowerShell examples
share the same verified release, `--prepare`, disclosure, remote-effect, and
recovery boundaries.

The root README is now a short user/maintainer router. Installed Getting
Started begins after installation; the installed README, Pi package guide, and
OpenSpec integration guide link to the canonical procedure. Maintainer
`docs/README.md` and `docs/toolkit-setup.md` state their source-maintenance
audience, and the competing `docs/getting-started.md` is removed. The existing
`.openspec-kit/` distribution declaration includes the new guide without a new
special-case entry.

The producer evaluated the complete path in context from the root README to a
chosen scenario and from an installed repository to first use. The audience,
prerequisites, decision points, commands, expected results, refusal boundaries,
and next actions are explicit without requiring knowledge from the prior
discussion. Focused documentation/distribution tests pass 6 of 6; repository
search finds release-download and updater install/upgrade commands only in the
canonical guide and no stale procedural link to the removed maintainer path.
The test inventory, strict OpenSpec validation, and `git diff --check` pass.

Automatic Change Review used execution checkpoint `14ccca4` and the stable
corrected plan at `b9d6157` as its baseline. Preflight classified the return as
bounded and context-integrated because it changes documentation organization,
links, one focused test owner, and evidence only; runtime behavior,
specifications, permissions, and external effects remain unchanged.

Stage 1 found no critical issue, warning, or suggestion. The canonical guide
contains the complete prerequisites and each distinct user scenario, including
the exact missing-launcher recovery that the Dagster observation disproved in
the former page. The root and installed READMEs route rather than duplicate;
installed Getting Started begins after installation; maintainer pages identify
their audience; the Pi and OpenSpec references resolve to the canonical user
owner; and the release bundle includes the new guide through the existing
distribution boundary. All 56 tasks are complete, 13 focused documentation,
distribution, and bundle checks pass, and strict OpenSpec validation and `git
diff --check` pass.

Stage 2 accepts the correction with no further change. Prior implementation,
platform, publication, and Human Acceptance evidence remains applicable. The
owner's documented information architecture and the real missing-launcher
recovery path are now satisfied, so the change is again technically stable and
acceptance-ready for Change Complete. No push, publication, external repository
mutation, package operation, or archive occurred.

## Review Finding 4: scenario-first installation structure

After the canonical-guide correction, the owner identified two remaining
usability defects: the prerequisites named exact OpenSpec 1.8.0 without giving
its installation command, and the procedure presented install and upgrade
steps as a flat sequence rather than grouping them by the reader's situation.
Stage 2 accepts this as a bounded implementation-only documentation correction
within the reviewed setup outcome and existing documentation plan.

The guide now gives the exact command
`npm install --global @fission-ai/openspec@1.8.0` and verifies the resulting
version. Its procedure has two primary branches: **Fresh or new installation**
for new or existing repositories without OSGK, and **Upgrade an existing
installation** for installed repositories. The upgrade branch puts the normal
installed-launcher route first because it is the expected path for most users,
then provides a clearly subordinate recovery route for a missing or obsolete
launcher. Shared bundle acquisition remains canonical in one place rather than
being copied.

The producer's in-context writing evaluation confirms that a reader can start
from their repository state, see the common upgrade path before the exceptional
one, install the exact prerequisite without outside knowledge, and avoid using
`install` against an existing managed installation. The focused documentation
test now fixes the command and hierarchy as observable requirements.

Automatic Change Review used execution checkpoint `b15af27` and classified
the return as bounded and context-integrated. Stage 1 found no critical issue,
warning, or suggestion. The preflight confirms package identity
`@fission-ai/openspec@1.8.0`; the guide gives that exact npm installation
command and requires the reported version to be `1.8.0`. The fresh/new and
existing-upgrade branches are visibly separate, while the upgrade branch puts
the installed launcher before the missing-launcher recovery path. All 56 tasks
remain complete, all 13 focused documentation, distribution, and release-bundle
checks pass, and strict OpenSpec validation and `git diff --check` pass.

Stage 2 accepts the correction with no further change. It changes documentation
structure and proof only, so prior runtime, Linux, Windows, release-publication,
and Human Acceptance evidence remains applicable. No package was installed and
no push, publication, external-target mutation, or archive occurred. The change
is technically stable and acceptance-ready for Change Complete.

## Review Finding 5: preview is optional

During the Dagster upgrade journey, the owner followed the primary documented
command and received a prepared result without a pull-request prompt. The
command included `--prepare`, whose contract intentionally prohibits push and
pull-request effects. Stage 2 accepts the resulting confusion as a blocking
documentation defect within the reviewed installation and upgrade outcome.

The guide now presents the normal interactive install and upgrade commands
without `--prepare`. Each primary path explains that the updater prepares the
isolated result, discloses the exact proposed remote effect, and asks once
before pushing and creating the pull request. A separate **Preview without
creating a pull request** section presents `--prepare` only for users who want
a local preview and explicitly states that preview mode never pushes or creates
a pull request. The headless safety boundary remains unchanged.

The producer's in-context writing evaluation confirms that the default path
now matches the ordinary end-to-end user goal, while the optional preview flag
and its stopping point are visible before use. No updater behavior, permission,
or external state changed.

Automatic Change Review used execution checkpoint `a069047` and classified
the return as bounded and context-integrated. Stage 1 found no critical issue,
warning, or suggestion: all three primary install/upgrade routes omit
`--prepare`, the common preview section defines the flag's no-push/no-PR
effect, and the interactive and headless boundaries remain explicit. All 56
tasks remain complete, all 13 focused documentation, distribution, and
release-bundle checks pass, and strict OpenSpec validation and `git diff
--check` pass.

Stage 2 accepts the correction with no further change. Prior implementation,
platform, publication, and Human Acceptance evidence remains applicable. The
change is technically stable and acceptance-ready for Change Complete.

## Change Complete

The owner explicitly accepted the latest review-stable delivery and directed
completion on 2026-09-04. Fresh OpenSpec 1.8.0 admission, Status, Apply and
Archive instructions, strict selected-change validation, direct delta
applicability comparison, overlap assessment, link inspection, and Git safety
checks passed. The latest scenario-first and preview-mode reviews preserve the
earlier Windows, Dagster, Linux, release-publication, and Human Acceptance
results without changing their behavior or risk.

The canonical OpenSpec archive transaction synchronized 20 added and 41
removed requirements across `distribution-boundary`,
`private-release-acquisition`, `release-readiness`, `toolkit-installation`, and
`toolkit-upgrade`, then moved the change to
`openspec/changes/archive/2026-09-04-simplify-toolkit-setup-and-upgrade`.
Post-archive strict validation passed for all active changes and accepted
specifications. The archive's relative and external links remain valid. The
five accepted specifications required only removal of the archive command's
extra trailing blank line so `git diff --check` could pass; no requirement or
scenario meaning changed. The change has no roadmap relationship or
completion-owned roadmap/link effect.

The owner's overlap disposition makes this accepted current-state architecture
canonical. The older rebase and Windows credential/bootstrap changes remain
active only for their separately authorized supersession dispositions and may
not overwrite these accepted specifications. The Pi change remains a separate
follow-up for reconciliation against this architecture. The untracked
`dist/osgk-release.tar.gz` was pre-existing unrelated dirt and was not staged.
