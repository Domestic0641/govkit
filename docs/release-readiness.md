# Prepare an OSGK release

Release publication is deliberately separate from candidate construction.
With no arguments, the command inspects canonical stable tags, prints the next
patch, minor, and major candidates, and asks which release type to prepare:

```sh
./osgk-release
```

On Windows, use `.\osgk-release.cmd`. Press Enter to select the displayed
minor version, or enter `patch`, `minor`, or `major`. For automation, pass
`--patch`, `--minor`, or `--major`; an explicit tag remains supported. From any
checkout, the command fetches the canonical default branch and builds one
deterministic candidate using that commit's own builder in a temporary detached
worktree (a separate checkout at the fetched commit). Your branch, `HEAD`,
index, working files and existing tags stay unchanged. Missing release tags may be added; a conflicting local
tag stops the command. The worktree is removed after the build, including on
build failure. Output paths remain relative to your current directory:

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
`--publish --yes --source <approved source commit>` (the full 40-hex commit
from that tuple). A missing source refuses before fetching. If the fetched
default branch has moved, `release-source-changed` reports both commits and
stops before building or changing GitHub. Review a new tuple rather than
substituting the new commit without approval.

The shared Node coordinator creates the draft, uploads only the reviewed
`osgk-release.tar.gz`, publishes it, requires immutable status,
and verifies the release and asset with GitHub CLI. A missing `--yes` performs
no release effect. Compare the published tag and digests to the reviewed tuple.

Only verification is retried when GitHub reports an unavailable attestation:
up to six calls per step, five seconds apart. A successful step is not repeated.
If retries run out, `published-verification-unresolved` means **published,
verification pending**, not verified; the command exits with code 2 and reports
the release tuple and both exact verification commands as argv arrays. Run only
those verification commands later—do not rerun publication or replace assets.
Other verification errors fail immediately. If the later verification commands
still fail, reconcile the failed or ambiguous publication through a separately
governed superseding version. Never replace or move a published release.

Candidate construction retains the exact canonical predecessor check and
compares the Pi-owned entry, implementation, guard, protocol and package
metadata. The candidate's single Kit manifest binds their committed bytes,
digests and modes. The staged asset must contain the exact forwarding entry,
compatible bundled protocol and same-checkout source; missing, drifted or
incompatible resources are refused. No independently tagged OSGK plugin or
staged install recommendation is prepared. Unchanged Pi surfaces still require
a coherent bundled asset; source preparation is not actual loading proof.

Ordinary consumers follow the [canonical bundled setup and transition](../.openspec-kit/docs/pi-integration-agent.md).
Only `.pi/extensions/osgk.ts` is Kit-owned outside the normal payload roots and
launcher exceptions; `.pi/settings.json` and unrelated resources remain
project-owned. Startup, native integration, trust and any legacy cutover need
their own qualified evidence and authority, not a successful bundle build.

Change Execute does not publish a stable release or modify repository settings.
