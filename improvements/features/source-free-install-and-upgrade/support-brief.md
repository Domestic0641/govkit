# Universal source-free setup — support brief

This brief supports the advisory `source-free-install-and-upgrade` improvement.
It explores a possible architecture but does not establish requirements,
approve a design, or authorize implementation or external effects.

## Preserve one setup result across all supported targets

The acquisition mechanism should lead to the existing target classifier rather
than inventing a second installer. From one verified incoming release, the
target state determines the result:

- **Absent path:** disclose creation, obtain approval, create the project, then
  install.
- **Existing clean Git project:** disclose and install into that exact root.
- **Recognized older installation:** disclose and upgrade from its verified
  predecessor state.
- **Recognized current installation:** return `already-current` without a
  mutation plan.
- **Damaged, ambiguous, partial, or unsupported state:** stop with actionable
  diagnostics and no guessed repair.

The installed entry point should eliminate an unnecessary choice: when invoked
from a recognized repository, its target is that repository's exact Git root.
If invocation occurs outside a recognized installation, it should stop or
route explicitly to bootstrap rather than guessing another directory.

## Keep acquisition separate from installation authority

The installed launcher is necessarily older than the release it acquires. It
should therefore remain small and stable. Its responsibility is limited to:

1. identify the intended target;
2. resolve one stable canonical release;
3. acquire that release into a newly owned temporary directory;
4. verify immutable identity and bundle integrity;
5. invoke the incoming installer; and
6. clean up only owned temporary material after the incoming command returns.

The incoming installer owns classification, compatibility, assessment,
disclosure, approval replay, managed writes, validation, checkpointing, and
failure reporting. This prevents a stale installed implementation from
silently deciding how a newer payload mutates the project.

## Replace full-history assumptions explicitly

The current source qualifier uses a full canonical clone to establish source
identity, commit and tree, tracked distribution paths, release evidence, and
predecessor object closure. A release bundle must provide equivalent evidence
for the claims the installer still needs. Planning should determine whether the
minimum sufficient bundle contains:

- the exact distributable payload;
- the incoming release's installer and target classifier;
- a canonical manifest of paths, modes, and content digests;
- release tag, commit, and tree identities;
- signed or otherwise reviewable integrity metadata;
- supported predecessor identities and the data needed to validate their
  installed projections; and
- compatibility metadata for the bootstrap/launcher protocol and OpenSpec
  runtime.

An ordinary GitHub source archive does not by itself carry annotated-tag object
identity or full predecessor history. If those facts remain required, the
release process must publish them in a verifiable bundle or the acquisition
layer must fetch the smallest additional immutable objects needed. Planning
must not weaken the existing claims merely to avoid a clone.

## Freeze latest before assessment

“Latest” is a discovery instruction, not a mutable execution identity. The
acquisition layer should resolve it once and display the selected stable tag,
commit, tree, and bundle identity. Assessment and apply must use those frozen
bytes. A newer release appearing after assessment must not silently replace the
approved source.

A future explicit version option may be useful for recovery or controlled
rollout, but it is not required to prove the first universal latest-stable
journey.

## Treat cleanup as part of the outcome

The acquisition layer should create a unique temporary directory, retain its
identity, reject links or unexpected entry types, and remove it only when it
can prove ownership and containment. Target changes follow the installer's
existing failure contract and must never be confused with disposable download
material.

If temporary cleanup cannot be proven safe, report the retained path and stop.
Do not recursively remove an unresolved path, the target repository, a source
checkout, a shared cache, or a user-supplied directory.

## Provide platform-appropriate entry points

The user experience should be direct on Linux, macOS, and Windows. Planning
should compare a small downloaded Node launcher, GitHub CLI release download,
PowerShell acquisition, and any other credible mechanism against these needs:

- no persistent source checkout;
- immutable release selection and verification before execution;
- no credential or token exposure;
- useful headless behavior;
- exact target disclosure;
- consistent approval and failure semantics; and
- a maintainable compatibility path when an installed launcher is old.

Avoid making one platform depend on unsafe shell interpolation or a package
manager that the supported runtime contract does not otherwise require.

## Prove the user's complete journey

Planning should start evidence from the operator's actual entry points, not
only from internal acquisition helpers. At minimum, exercise:

- new setup into an absent path;
- setup into an existing clean Git repository;
- direct upgrade from a recognized older installation while invoked inside the
  target repository;
- `already-current` from the same direct command;
- a wrong or unsupported invocation that stops before mutation;
- release resolution changing after assessment without changing the frozen
  approved source;
- interrupted download and failed verification;
- incoming installer failure with honest target-state retention; and
- successful and deliberately retained temporary cleanup outcomes.

The primary human check should confirm that a user can understand the selected
target and release, approve the intended effect, and complete installation or
upgrade without cloning or maintaining the Governance Kit source repository.
