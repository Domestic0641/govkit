# Prepare an OSGK release

Release publication is deliberately separate from candidate construction.
With no arguments, the command inspects canonical stable tags, prints the next
patch, minor, and major candidates, and asks which release type to prepare:

```sh
./osgk-release
```

On Windows, use `.\osgk-release.cmd`. Press Enter to select the displayed
minor version, or enter `patch`, `minor`, or `major`. For automation, pass
`--patch`, `--minor`, or `--major`; an explicit tag remains supported. From a
clean reviewed source commit, the selected version builds one deterministic
candidate:

```sh
./osgk-release v2.0.0
```

On Windows, run the equivalent build wrapper:

```powershell
.\osgk-release.cmd v2.0.0
```

The result contains the updater, canonical distribution, current manifest,
and finite historical compatibility manifests. Record the reported canonical
repository, tag, source commit, bundle SHA-256, and manifest SHA-256 as the
reviewed release tuple. After interactive version selection, the command shows
that tuple and asks you to type `yes`; press Enter or type anything else to
keep the candidate local. Before showing that prompt, it requires the reported
source commit to exist in the canonical GitHub repository and otherwise tells
you to push that commit and retry. Rebuild and compare bytes before upload.

Run the focused test tier and the updater tests. Run native Windows evidence
when release, acquisition, extraction, launcher, Git worktree, or process
execution behavior changed; ordinary content-only releases do not require a
new manual Windows acceptance journey.

Publication requires separate explicit authority. After recording and
approving the reported tuple, either platform uses its same wrapper with
`--publish --yes`. The shared Node coordinator creates the draft, uploads only
the reviewed `osgk-release.tar.gz`, publishes it, requires immutable status,
and verifies the release and asset with GitHub CLI. A missing `--yes` performs
no release effect. Compare the published tag and digests to the reviewed tuple.
Never replace or move a published release; correct a failed or ambiguous
publication with a separately governed superseding version.

Candidate construction also compares the Pi-owned package/runtime surface with
the canonical predecessor. If that surface changed, construction requires the project compatibility protocol and the extension's
self-identity to name the same compatibility generation, and prepares the
candidate as the recommended install specification inside the built bundle. The
source checkout does not need to name the candidate in advance.

The compatibility generation does not have to equal the candidate release. It
changes only when a Pi runtime contract change should stop extensions from the
previous generation; an ordinary compatible extension release keeps the
generation and advances only the bundled recommendation. A release with no
Pi-owned change keeps the prior reviewed Pi package identity and recommendation.

Change Execute does not publish a stable release or modify repository settings.
