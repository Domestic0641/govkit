# Prepare and verify a supported source release

This project-owned procedure is for release maintainers and agents. It is not
an installation guide and is not included in the distributed Governance Kit.
Published tags, including `v0.3.0`, are immutable; every new release uses an
automatically calculated later tag that is displayed before mutation.

From a normal clean full clone with exact OpenSpec 1.8.0, run one command:

```sh
./osgk-release
```

## Prepare authentication first

Before expensive qualification, the command resolves the canonical remote and
selects exactly one contained authentication route. Supported routes are a
non-interactive SSH identity, one directly configured non-shell Git credential
helper, one applicable `GH_TOKEN` or `GITHUB_TOKEN` paired with
`GITHUB_ACTOR`, or the active GitHub CLI account for the canonical host. The
command never logs in, switches accounts, creates or uploads an SSH key,
changes token scopes, runs `gh auth setup-git`, or persists Git configuration.

Prepare only the intended route before invoking the command. In an attended
terminal, use the route's ordinary login or account-selection command outside
the release invocation, then retry. In headless automation, supply one
least-privilege environment token and its non-secret `GITHUB_ACTOR` identity,
or a preconfigured batch-capable SSH identity. Multiple matching helpers,
tokens, accounts, or route types fail closed; remove the unintended choices
instead of relying on precedence or automatic account switching.

The command reports only the selected host, account, protocol, route type, and
a stable endpoint fingerprint. It uses the exact credential-free repository
endpoint transiently for Git and displays it again only at immediate
publication approval. Credentials, helper output, and private repository URLs
do not enter routine diagnostics or durable evidence. A successful read-only
access check proves repository access, not permission to create a tag; stable
review, exact owner authority, and `Publish now? [yes/no]:` remain mandatory.

For ordinary development feedback, run `./osgk-test`; it excludes repeated
clone/install/upgrade/worktree/recovery journeys and targets under 30 seconds
on the reference environment. Run `./osgk-test --integration` when changing
those heavyweight paths. Release preparation runs both tiers once before the
candidate tag is transferred from its disposable qualification clone.

The command first displays the exact patch, minor, and major outcomes, then
asks which to use and defaults to minor. For canonical `v0.3.0`, it shows
patch `v0.3.1`, minor `v0.4.0`, and major `v1.0.0`. A bump flag may preselect
the answer for automation. It displays the selected exact candidate before
creating anything; malformed, missing, ambiguous, or conflicting version state
fails closed. Before expensive qualification, it requires the root README, Kit
README, Getting Started, and Toolkit Setup to retain automatic highest-stable-
tag selection, so a release never requires version stamping in documentation.
It validates complete source history and clean state,
then runs these timed phases: OpenSpec version, strict accepted specifications,
strict active changes, exact Pi package runtime dependency installation without
scripts or a package lock, the complete project test inventory, and
release-delta diff integrity against the resolved predecessor tag.
Each required test file is scheduled once. Successful phases produce concise
progress and elapsed time; a failure prints the phase, command diagnostics, and
elapsed time and creates no canonical effect.

## Qualify the candidate

When the calculated tag is absent locally and canonically, the command creates a
disposable normal full clone, detaches at the exact source, and runs all checks
there. It reports the intended tag, commit, tree, endpoint, and cleanup before
the publication decision. Qualification does not push, publish, deploy, create
a package or GitHub Release, or grant
publication authority.

The source must remain a clean normal full clone. Dirty, shallow, partial,
ambiguous, mismatched, already-published, and conflicting-tag states fail
closed. If review changes the source or invalidates evidence, decline
publication and rerun the command at the reviewed replacement checkpoint. The
canonical endpoint is the configured authoritative remote's one
exact fetch-and-push repository URL.

## Publication decision in the same invocation

After checks, the same invocation displays the exact tag object, commit, tree,
canonical endpoint, non-force tag-only command, and permanent consequence. It
asks whether to publish. The tag exists only in the disposable qualification
clone at this point. Answering `yes` transfers the tag locally and publishes
it; `no`, blank input, or any other response removes the clone and leaves local
and canonical tags unchanged. The command revalidates all identities,
and asks `Publish now? [yes/no]:` in a terminal. Local candidate state is
mechanical eligibility, never evidence of
review or approval. Without both external authority facts, stop without
entering the confirmation. A stale unpublished local candidate is disclosed
and replaced only after exact publication confirmation; local repository state
never selects publication.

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
final acceptance, and govern a later superseding release tag. The same rule
applies if authentication expires after the push: preserve the immutable
effect, restore the already selected account and route without switching to a
replacement identity, and perform verification through a governed superseding
release if the original result cannot be established safely.
