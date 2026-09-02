# Install or upgrade without a Governance Kit checkout

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Install or upgrade without a Governance Kit checkout
- **Classification:** `feature`
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

The supported setup command currently runs from a complete, clean clone of the
canonical Governance Kit repository. Users must obtain and retain that source
checkout before they can create a project, install into an existing project, or
upgrade a recognized installation. This burden makes setup harder and creates
opportunities to select the wrong target path or reuse an old source checkout.

One universal bootstrap command should acquire a verified stable release and
handle every supported target state. A repository that already has OSGK
installed should also expose a direct command that users run from that
repository to trigger the same upgrade flow. Neither journey should require a
persistent Governance Kit source clone.

## Current understanding and evidence

The existing repository-root `osgk` command already provides the core target
behavior:

- an absent target can be created and installed;
- an existing clean Git project can be installed;
- a recognized installation can be upgraded;
- the same incoming source reports `already-current`; and
- unsupported, damaged, ambiguous, or divergent state stops safely.

It also freezes source and target identities across assessment and approval,
discloses exact managed paths, uses the incoming installer implementation,
creates a scoped local checkpoint, and retains changed state after a failed
write for inspection. The missing capability is safe acquisition and disposal
of the incoming source.

A recent operator supplied `/home/ubuntu/dagster-etl` while the intended
repository was under another parent directory. Because the supplied path was
absent, the current command correctly followed its create-and-install contract,
but the result was an unintended second repository. A direct command executed
inside an installed repository can bind the target to that repository root and
remove this avoidable input burden. This example is intentionally generalized;
the packet preserves no private path or project identity.

The current source qualifier depends on a normal full Git clone, including
predecessor objects used to validate recognized installations. A download-only
design therefore needs an explicit release-bundle and predecessor-evidence
contract rather than silently replacing the clone with an ordinary source
archive.

## Exploration, ideas, and options

A documented temporary full clone would remove the persistent checkout and
could reuse the current qualifier, but it would still download the complete
source history and would not satisfy the intended lightweight bootstrap
experience.

A mutable `curl | sh` command would be short, but it would execute network
content before establishing an immutable release identity or giving the user a
chance to inspect it. It is not recommended.

Publishing the installer as an npm package could provide version resolution and
download infrastructure, but it would introduce a second package publication
and trust surface even though the Kit is not currently distributed through an
npm registry.

The preferable direction is one small acquisition layer backed by immutable
release artifacts. It should:

- resolve the highest stable annotated canonical release;
- freeze its tag, commit, tree, payload identity, and compatibility metadata;
- download a minimal installer and distributable payload into an owned
  temporary directory;
- verify the bundle before executing it;
- invoke the incoming release's installer for classification, assessment,
  approval, apply, validation, and checkpointing;
- retain diagnostics or changed target state under the existing failure
  contract; and
- remove only the temporary material whose ownership and identity it can prove.

For a new installation, the user invokes this acquisition layer externally and
supplies or confirms the target. For an installed repository, a small local
launcher discovers its own repository root and invokes the same acquisition
layer. The local launcher must not use the old installed payload as mutation
authority; it only locates the target, acquires and verifies the incoming
release, and hands control to that incoming installer.

The support brief records the target-state model, trust boundary, and design
questions that planning must settle.

## Recommendation and likely value

Plan one universal source-free setup capability with two entry points:

1. an external bootstrap entry point for absent paths and projects without an
   installation; and
2. a direct command in recognized installed repositories that defaults safely
   to the current repository root.

Both entry points should converge on the same verified release acquisition and
incoming-installer workflow. The incoming installer should retain the existing
create-and-install, install, upgrade, `already-current`, and safe-stop behavior.

This would shorten first installation, make routine upgrades discoverable,
avoid persistent source clones, reduce target-path mistakes, and keep one
security and cleanup contract across every supported setup scenario.

## Related proposals and roadmap fit

The active `messy-and-variant-upgrades` proposal addresses damaged, partial, or
divergent installations that the normal installer cannot safely recognize.
This proposal retains those stops and improves only supported normal setup
states, so it is complementary rather than duplicative.

The `reliable-release-authentication` bug concerns authenticated publication.
This feature may reuse reviewed GitHub credential or download primitives, but
public release acquisition and privileged publication must retain separate
permission boundaries.

No active roadmap objective currently owns this result.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing:
  [support brief](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This packet does not choose the final command spelling, artifact format,
signature system, hosting mechanism, or Windows distribution syntax. It does
not authorize a package registry, mutable remote execution, unattended target
mutation, automatic pushing, damaged-installation repair, credential changes,
or implementation. Planning must prove compatibility with predecessor-state
validation, public and private acquisition, offline failure, interruption,
temporary-path ownership, schema evolution, multiple platforms, and release
rollback or unavailability.
