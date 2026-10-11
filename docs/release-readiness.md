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

Candidate construction retains the exact canonical predecessor check and
compares the Pi-owned entry, implementation, guard, protocol and package
metadata. The candidate's single Kit manifest binds their committed bytes,
digests and modes. The staged asset must contain the exact forwarding entry,
compatible bundled protocol and same-checkout source; missing, drifted or
incompatible resources are refused. No independently tagged OSGK plugin or
staged install recommendation is prepared. Unchanged Pi surfaces still require
a coherent bundled asset; source preparation is not actual loading proof.

Ordinary consumers follow the [canonical bundled setup and transition](../.openspec-kit/docs/install-or-upgrade.md#configure-the-pi-extension).
Only `.pi/extensions/osgk.ts` is Kit-owned outside the normal payload roots and
launcher exceptions; `.pi/settings.json` and unrelated resources remain
project-owned. Startup, native integration, trust and any legacy cutover need
their own qualified evidence and authority, not a successful bundle build.

Change Execute does not publish a stable release or modify repository settings.
