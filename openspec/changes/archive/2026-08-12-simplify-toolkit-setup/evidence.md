# Delivery evidence — simplify-toolkit-setup

## Execution context

- **Immutable reviewed-plan base:** `be7edc71396b6fc5c78f2abe48322049a3fa9a6e`.
- **Runtime admission:** `node .openspec-kit/bin/openspec-preflight.mjs --change simplify-toolkit-setup` returned `ok: true`, OpenSpec 1.8.0, healthy Doctor, package-owned `spec-driven` schema/templates, and passing Status/Apply/Archive probes.
- **Implementation boundary:** repository-root `osgk`, direct-source coordinator, package retirement, current user and maintainer documentation, focused tests, this evidence, and the task ledger. Accepted specs, archived records, external targets, release effects, and Human Acceptance were not mutated.
- **Roadmap:** none; the change is standalone.

## Automated Evidence 1: Direct source qualification is exact and read-only

**Result: passed.** `node --test tests/osgk-bootstrap.test.mjs` exercised a
canonical clean full clone and refusals for dirty/untracked state, wrong and
ambiguous remote identity, shallow history, partial/promisor configuration,
missing predecessor objects, callback-capable configuration, submodule safety,
source/target equality, and nesting. Qualification sets `GIT_NO_LAZY_FETCH=1`
and rejects promisor state before commit/tree/predecessor traversal.

The tests compare source object counts and clean status before and after
qualification and verify target absence. No fetch, registry command, source
copy, source object growth, or compensating target inspection occurs. The
fixture uses a committed direct source with the canonical remote; it is
disposable and does not claim live-network coverage.

Bounded Change Review correction added source-first coordinator ordering and a
recording promisor upload-pack. A dirty source paired with an existing non-Git
sentinel target returns `source-not-clean` before target Git inspection, and
the promisor marker remains absent while source object counts remain stable.

## Automated Evidence 2: The root command produces every supported outcome

**Result: passed.** The focused bootstrap suite exercised create-and-install,
clean existing-project install, v2 recognized-current upgrade,
`already-current`, unsupported state, noninteractive cancellation, and the
actual repository-root command. It verified clean targets, expected commit
counts, no invented remote, exact source commit/tree, approval counts, and
unchanged `HEAD` for `already-current`.

The actual root optional-worktree scenario forwarded `--worktree-root` and
`--worktree-ref`, preserved the primary checkout at its original `HEAD`, kept
the registration, left the selected checkout clean, and created
`chore: upgrade OpenSpec Governance Kit` at that checkout's `HEAD`. The shared
Toolkit Sync suite separately verified replay, installed-state blobs, exact
path sets, parents/trees, v1 and v2 recognition, and cleanup ownership.

## Automated Evidence 3: Retained approval and failure safeguards still hold

**Result: passed.** Bootstrap and Toolkit Sync tests covered blanket-approval
refusal, missing explicit target, noninteractive refusal, both mutation gates,
unsupported classification, source/target drift, unsafe remotes and callbacks,
runtime preflight, terminal escaping, allowlisted failure ledgers,
after-write partial failure, missing successful checkpoint, and
non-destructive recovery choices. Product sentinel coverage proves bounded
target reads. The public failure projection excludes stack, environment,
credential, raw remote, and arbitrary error fields.

After Review Finding 4, a committed direct-source root-command fixture now
injects the representative failure immediately after installed-state write.
It observes a dirty target plus allowlisted completed operations, changed
paths, missing successful checkpoint, recovery choices, and no arbitrary
private fields. Project-creation cancellation and the recording no-contact
promisor case are also explicit coordinator tests.

## Automated Evidence 4: Package retirement and documentation are coherent

**Result: passed.** `.openspec-kit/bin/pack-osgk.mjs` and
`.openspec-kit/package/package.json` are absent. Current implementation,
configuration, tests, and user documentation contain no supported package,
bundle, tarball, or `npm exec` setup route. Explicit retirement wording and
negative assertions remain intentional; accepted specs and active/archived
OpenSpec records remain lifecycle/history exceptions until Change Complete
synchronizes the deltas.

The restricted documentation packet comprised `.openspec-kit/docs/getting-started.md`,
the installation and upgrade guides, and `docs/release-readiness.md`. Semantic
profile `fresh-reader` selected and requested `gpt-5.6-terra` with low
reasoning in a fresh read-only context; the host did not expose an independent
actual model/reasoning value. The reader correctly reconstructed prerequisites,
the explicit-target command, three routes plus `already-current`, approval and
source-refusal boundaries, checkpoint/recovery guarantees, and next steps.
Five bounded editorial recommendations were applied: outcome summary,
recognized-state definition, earlier refusal stop, owner/maintainer routing,
and release-checklist audience label. One recommendation to further hide
maintainer terminology was dispositioned as already satisfied by the focused
getting-started entry path. Limitation: this editorial check assessed only the
supplied passages; automated checks own links and CLI behavior.

## Validation record

- `node --test tests/osgk-bootstrap.test.mjs`: 11/11 passed after Feedback Item 1 correction, including deletion checkpoint and genuine-mismatch ledger coverage.
- `node --test tests/toolkit-sync.test.mjs`: 10/10 passed.
- `node --test tests/toolkit-documentation.test.mjs tests/first-usable-release.test.mjs tests/distribution-boundary.test.mjs`: 29/29 passed.
- `node --test tests/*.test.mjs`: 96/96 passed in 239.9 seconds after Feedback Item 1 correction; the prior 95/95 result remains evidence for the preceding reviewed checkpoint.
- `openspec validate --specs --strict --json`: passed; pre-existing informational long-requirement notices only.
- `openspec validate --changes --strict --json`: passed.
- `openspec validate simplify-toolkit-setup --strict --json`: passed.
- `openspec show simplify-toolkit-setup --json --deltas-only`: five `MODIFIED` requirements present. Direct comparison remains the stable Plan Review result: installation scenario counts 6→7, 6→6, and 10→10; upgrade counts 4→5 and 2→2, with no accepted scenario loss.
- `git diff --check`: passed.
- `skip_specs`: absent, correctly matching changed accepted behavior and required completion sync.

## Human Acceptance 1: The clone-and-run workflow is usable and safe

**Status: passed by explicit owner decision.** The owner exercised an absent
disposable project, a recognized-current disposable project, cancellation,
and safe unsupported-target refusal; the earlier failed upgrade also exposed
and proved the retained recovery path. After the readability correction, the
owner observed the operator-first upgrade plan and explicitly returned
`pass`. The acceptance target remained clean and unchanged after the
observation. Automation and the fresh-reader result did not substitute for
this owner decision.

### Acceptance observation 1

The owner invoked source `7da0d2d9c9216a7b8a33d47797537c104d326644`
against recognized-current disposable target
`/home/ubuntu/Dev/osgk-acceptance-new-project`, reviewed and approved plan
`550b22d5edeb92df9c26414c4b5cc224f1ac737e58be1d7569340a928923c74d`,
and observed `checkpoint-candidate-mismatch`. This observation is a failed
upgrade and does not count as acceptance. It exposed Feedback Item 1 in
`findings.md` and invalidated successful-upgrade and recovery-ledger claims.

After exact owner authorization, the target was restored cleanly to unchanged
checkpoint `3f76434c2439006a02cac3cbf3c38d56a26935bb`, tree
`bace53fcf4e0a25ee935475913b8a1b734eebff8`. No recovery commit was created.
The owner then reran the corrected source `992368cb651b7edeabe07b96091ba0a369ce5df3`.
The upgrade succeeded with checkpoint
`662da72849b81c670feffb9fe787ee15a7d1afdf` and exact parent `3f76434`; the
source and target were clean when inspected afterward.

### Acceptance observation 2

The owner exercised create, install, upgrade, cancellation, and unsupported-target
routes from corrected source `992368cb651b7edeabe07b96091ba0a369ce5df3`.
The operations were usable, but the owner could not understand the JSON-first
plans or cleanup ownership, so Human Acceptance 1 was not accepted. Feedback
Item 2 adds operator-first explanations while retaining canonical JSON as
secondary technical detail. A restricted `fresh-reader` check requested
`gpt-5.6-terra` with low reasoning in a fresh read-only context; the host did
not expose the actual model/reasoning. The reader found the passages
approval-ready and correctly reconstructed action, scope, cancellation,
partial-failure recovery, cleanup ownership, and next step. Its recommendations
to define kit-managed paths, describe the checkpoint as a target-repository
commit, distinguish retained temporary paths, and tighten the approval prompt
were applied. Limitation: the reader assessed only supplied terminal passages;
the owner separately judged the corrected presentation.

### Acceptance decision

The owner explicitly passed Human Acceptance 1 after observing the corrected
plain-language upgrade summary from source
`b03b6f57f26cd87a7f2db800d58c9fda678b55d0`, which contains readability
correction `c15d8c8b397f3bbac42fde59062f415f3a5edb95`. The installer process
exited, and `/home/ubuntu/Dev/osgk-acceptance-new-project` remained clean at
`662da72849b81c670feffb9fe787ee15a7d1afdf`. This completes Human Acceptance
without inferring acceptance from automated evidence.

Correction verification passed `node --test tests/osgk-bootstrap.test.mjs`
(12/12), `node --test tests/*.test.mjs` (97/97),
`openspec validate simplify-toolkit-setup --strict --json`, and
`git diff --check`.

## Completion result

**Result: passed.** Under the owner's explicit `complete` instruction,
`openspec archive simplify-toolkit-setup --json --yes` completed once without
warnings. It synchronized five modified requirements across
`toolkit-installation` and `toolkit-upgrade`, with zero additions, removals, or
renames, then moved the change transactionally to
`openspec/changes/archive/2026-08-12-simplify-toolkit-setup`.

Post-archive inspection confirmed that the active change path is absent, the
archive is complete, and accepted specifications no longer advertise package
construction or execution. Their remaining package, tarball, bundle, npm, and
registry wording explicitly rejects those retired routes rather than offering
them. The archived Markdown inventory requires no relocation rewrite. This
standalone change has no roadmap or successor effect. `openspec validate --all
--strict --json` passed; existing long-requirement notices remained
informational and were not archive warnings.
