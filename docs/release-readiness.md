# Prepare and verify a supported source release

This project-owned procedure is for release maintainers and agents. It is not
an installation guide and is not included in the distributed Governance Kit.
Published tags, including `v0.3.0`, are immutable; every new release uses an
automatically calculated later tag that is displayed before mutation.

From a normal clean full clone with exact OpenSpec 1.8.0, run:

```sh
./osgk-release
```

For ordinary development feedback, run `./osgk-test`; it excludes repeated
clone/install/upgrade/worktree/recovery journeys and targets under 30 seconds
on the reference environment. Run `./osgk-test --integration` when changing
those heavyweight paths. Release preparation runs both tiers once before the
candidate tag is transferred from its disposable qualification clone.

The command discovers the latest canonical stable `vMAJOR.MINOR.PATCH` tag and
defaults to the next minor version. For canonical `v0.3.0`, it proposes
`v0.4.0`. Use exactly one of `--patch`, `--minor`, or `--major` to override the
bump policy. It displays the canonical base, policy, and exact candidate before
creating anything; malformed, missing, ambiguous, or conflicting version state
fails closed. It validates complete source history and clean state,
then runs these timed phases: OpenSpec version, strict accepted specifications,
strict active changes, the complete project test inventory, and diff integrity.
Each required test file is scheduled once. Successful phases produce concise
progress and elapsed time; a failure prints the phase, command diagnostics, and
elapsed time and creates no canonical effect.

## First invocation: prepare the candidate

When the calculated tag is absent locally and canonically, the command creates a
disposable normal full clone, detaches at the exact source, and runs all checks
there. It reports the intended tag, commit, tree, endpoint, and cleanup, then
stops for independent Change Review without creating a tag. Preparation does
not push, publish, deploy, create a package or GitHub Release, or grant
publication authority.

The source must remain a clean normal full clone. Dirty, shallow, partial,
ambiguous, mismatched, already-published, and conflicting-tag states fail
closed. If review changes the source or invalidates evidence, remove only the
repeat preparation at the reviewed replacement checkpoint, after confirming
that exact tag is still absent from the canonical endpoint. The canonical
endpoint is the configured authoritative remote's one
exact fetch-and-push repository URL.

## Repeat invocation: retain the publication gate

Only after Change Review reports the exact candidate stable and the owner
separately approves the named tag object, commit, tree, canonical endpoint,
non-force tag-only command, and permanent consequence should the maintainer run
the identical command again:

```sh
./osgk-release --publish
```

Use the same bump flag on both invocations when overriding the minor default,
for example `./osgk-release --patch --publish`. Publication mode revalidates
all identities, creates the annotated local tag only at this publication-ready
boundary, displays the exact publication facts,
and requires the immediate response `publish <the-displayed-candidate>` in a
terminal. Local candidate state is mechanical eligibility, never evidence of
review or approval. Without both external authority facts, stop without
entering the confirmation. The mode is explicit; local repository state never
selects publication.

The contained Git operation disables hooks and ambient configuration, uses
`--no-follow-tags`, and pushes only the exact tag ref. It compares canonical
refs after every push attempt—even when Git reports failure—so a possibly
accepted immutable effect is never reported as an ordinary no-effect failure.
It then verifies commit, tree, complete history, and clean
state from a fresh normal canonical clone and repeats the complete release
check inventory, including the tested installation, upgrade, and
`already-current` setup behavior. It never force-pushes, pushes a branch,
follows another tag, creates a GitHub Release, publishes a package, or deploys.
Final Human Acceptance remains required after canonical verification.

## Failures and recovery

Before a successful push, any failure leaves the canonical tag unchanged and
reports actionable diagnostics. Inspect the stated phase, correct the source
through its governed workflow, and prepare a replacement unpublished candidate
when necessary.

If the exact push succeeds but fresh canonical verification fails, the command
reports the successful canonical effect and failing phase. Never move or
delete the published tag. Preserve its identity and diagnostics, stop before
final acceptance, and govern a later superseding release tag.
