# Prepare an OSGK release

Release publication is deliberately separate from candidate construction.
From a clean reviewed source commit, build one deterministic candidate:

```sh
./osgk-release v2.0.0
```

The result contains the updater, canonical distribution, current manifest,
and finite historical compatibility manifests. Record the reported canonical
repository, tag, source commit, bundle SHA-256, and manifest SHA-256 as the
reviewed release tuple. Rebuild and compare bytes before upload.

Run the focused test tier and the updater tests. Run native Windows evidence
when release, acquisition, extraction, launcher, Git worktree, or process
execution behavior changed; ordinary content-only releases do not require a
new manual Windows acceptance journey.

Publication requires separate explicit authority. Create a draft GitHub
Release for the reviewed tag, upload only the reviewed
`osgk-release.tar.gz`, verify the asset and release with GitHub CLI, and enable
immutable release status. Compare the published tag and digests to the
reviewed tuple. Never replace or move a published release; correct a failed
release with a superseding version.

Change Execute does not publish a stable release or modify repository settings.
