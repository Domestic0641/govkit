# Prepare and verify a source release

This procedure is for release maintainers. Published tags are permanent. Every
release uses a new tag calculated by the release command.

## Before you start

Use a normal, clean, full clone with:

- an HTTPS `origin` URL with no credential in it;
- GitHub CLI (`gh`) installed with `--json` and `--active` listed by
  `gh auth status --help`; and
- OpenSpec 1.8.0.

Run:

```sh
./osgk-release
```

## Sign in

The command uses GitHub CLI for authentication. It does not support SSH, a Git
credential helper, or a token supplied directly to the release command.

Some operating-system packages contain an older GitHub CLI without the status
features this check needs. If the command reports
`authentication-github-cli-unsupported`, upgrade GitHub CLI and verify that
`gh auth status --help` lists both `--json` and `--active` before retrying.

If you are already signed in with one valid GitHub CLI account, the command
reuses that login. It accepts a token in your operating system credential store
or GitHub CLI's own `hosts.yml` when that file belongs to you and has mode
`600`. It rejects environment tokens, unrelated token files, and files that
another user can access.

If you are not signed in, the command explains that login will open a web
browser and save the token for future releases. It asks:

```text
Sign in now? [yes/no]:
```

Only `yes` starts `gh auth login`. The command continues only when GitHub CLI
uses the operating system credential store or its protected `hosts.yml`. It
also stops if the terminal is not interactive or GitHub CLI has more than one
saved account for the canonical host. Follow the displayed instruction and
rerun the command.

The command shows the selected host, account, HTTPS protocol, GitHub CLI route,
and endpoint fingerprint. It does not show the token or private repository URL.
Read access does not prove permission to create a tag.

## Choose and qualify the release

The command shows the next patch, minor, and major versions. It asks you to
choose one and defaults to minor. You may preselect the choice:

```sh
./osgk-release --patch
./osgk-release --minor
./osgk-release --major
```

The command checks the source, OpenSpec state, dependencies, the fast test
tier, and the release diff. It creates and checks the candidate tag in a
disposable clone. It does not automatically run the integration tier; run the
affected integration family while delivering a change that alters its named
risk boundary, or run `./osgk-test --integration` deliberately. No tag is
created locally or remotely during qualification.

If root `package.json` or `.openspec-kit/pi/package/extensions/**` changed from
the canonical predecessor, qualification also requires the Pi compatibility
protocol requirement and extension self-tag to identify the candidate, with
the exact install command derived from that tag. This check runs before
candidate-tag creation. Documentation and tests own no additional version; a
release with no Pi runtime/package change retains the previously reviewed Pi
tag.

If qualification fails, fix the reported problem through its governed workflow
and rerun the command. Do not publish evidence from a failed or stale candidate.

## Approve publication

After qualification, the command shows the exact tag, commit, tree, HTTPS
endpoint, push command, and permanent effect. Independent review and exact
owner publication authority must already exist.

The command asks:

```text
Publish now? [yes/no]:
```

Only `yes` authorizes that displayed publication. Any other answer cancels it.
The command rechecks the GitHub account and endpoint before pushing. It pushes
only the selected tag, never a branch or another tag.

## After publication

The command compares the canonical refs after every push attempt. It then uses
the same GitHub CLI account to verify the published tag, commit, and tree from
a fresh full clone. The focused release-critical profile has already run
against those exact qualified tree bytes before publication and is not
repeated after the push. Final Human Acceptance is still required.

If the push succeeded but verification failed, do not move or delete the tag.
Preserve the reported tag and failure details. Restore the same account without
switching identities. If the result cannot be verified safely, govern a later
superseding release.

## Qualify source-free setup

Before representing a candidate as supporting source-free setup, run the
focused acquisition and incoming-installer suites:

```sh
node --test tests/private-release-acquisition.test.mjs tests/osgk-bootstrap.test.mjs
```

Record whether Linux/macOS and Windows launcher observations were native or
emulated. The evidence must cover stable discovery, exact tag/commit/tree and
predecessor closure, unrelated-history exclusion, authentication and integrity
refusal, absent and clean installation, repository-bound upgrade,
`already-current`, incoming-installer failure, and safe and uncertain cleanup.
Fixture results prove the modeled protocol, not production private access or
credential scope. A private download, credential change, non-disposable
installation, push, publication, or deployment needs separate authority.

For ordinary development feedback, run `./osgk-test`. Run the affected
integration file after changing its clone, installation, upgrade, worktree,
recovery, archive, or release boundary. Run `./osgk-test --integration` when a
change spans those families or when you deliberately need complete integration
qualification.
